import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

import { LANDMARK_PRESETS } from './modules/config.js';
import { createEnvironment } from './modules/environment.js';
import { buildDormitories } from './modules/dorms.js';
import { buildStageAndSports } from './modules/stageComplex.js';
import { buildLandmarksAndRoads } from './modules/landmarks.js';
import { createCyclingWorld } from './modules/cyclingWorld.js';
import { createArtStyleManager, STYLE_ORDER, STYLE_LABELS } from './modules/artStyle.js';
import { createParallaxBackground } from './modules/parallaxBackground.js';
import { createUI } from './modules/ui.js';
import { runRobotQA } from './modules/robotTest.js';

const canvas = document.getElementById('app-canvas');
const uiRoot = document.getElementById('ui-root');

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  powerPreference: 'high-performance',
  preserveDrawingBuffer: true
});

function detectSoftwareWebGL(gl) {
  try {
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const unmasked = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '') : '';
    const basic = String(gl.getParameter(gl.RENDERER) || '');
    return /swiftshader|llvmpipe|software|mesa offscreen|microsoft basic/i.test(`${unmasked} ${basic}`);
  } catch {
    return false;
  }
}

const isSoftwareGPU = detectSoftwareWebGL(renderer.getContext());
renderer.setPixelRatio(isSoftwareGPU ? 1 : Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  52,
  window.innerWidth / window.innerHeight,
  0.2,
  1600
);
camera.position.set(-54, 4.5, 104);

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.07;
controls.maxPolarAngle = Math.PI * 0.488;
controls.minDistance = 4;
controls.maxDistance = 460;
controls.target.set(-54, 1.5, 86);
controls.enabled = false;

// Stylized Art Style & Retina/HiDPI Render Pipeline (default: Cel-shaded)
const urlParamsInit = new URLSearchParams(window.location.search);
const dprOverride = urlParamsInit.get('dpr') ? Number(urlParamsInit.get('dpr')) : null;
const styleManager = createArtStyleManager(scene, renderer, camera, {
  isSoftwareGPU,
  dprOverride,
  maxDpr: 2.5
});
const parallaxBg = createParallaxBackground(scene);
let horizonInstancedMeshes = [];

// Application State
const state = {
  cameraMode: 'bike3p', // 'bike3p' | 'bike1p' | 'orbit'
  activePreset: 'cycle',
  timeOfDay: 'day',
  weather: 'dry',
  stageVisible: true,
  lotusVisible: false,
  hudHidden: false,
  artStyle: 'cel' // 'cel' | 'pixel' | 'vector' | 'real'
};

// Keyboard state
const keys = Object.create(null);

// Smooth camera transition & 3P mouse orbit offset
let bikeYawOffset = 0;
let bikePitchOffset = 0.06;
let isDraggingBikeCam = false;
let lastPointerX = 0;
let lastPointerY = 0;
let orbitLerp = null;

// Subsystems populated during boot
let env = null;
let dorms = null;
let stage = null;
let landmarks = null;
let cycling = null;
const allColliders = [];

const ui = createUI(uiRoot, {
  onCameraMode: (mode) => setCameraMode(mode),
  onPreset: (id) => applyPreset(id),
  onTimeOfDay: (mode) => setTimeOfDay(mode, false),
  onWeather: (w) => setWeather(w, false),
  onToggleStage: () => setStageVisible(!state.stageVisible),
  onToggleLotus: () => setLotusVisible(!state.lotusVisible),
  onCycleStyle: () => {
    const next = cycleArtStyle();
    ui.showToast(`Phong cách: ${STYLE_LABELS[next]} (Phím V)`, 1800);
  },
  onBell: () => {
    if (cycling) {
      cycling.ringBell();
      ui.showToast('🔔 Kính coong! Chuông xe đạp KTX', 1400);
    }
  },
  onDockAction: () => triggerDockAction(),
  onPhoto: () => capturePhoto(),
  onRunQA: () => executeRobotQA(true)
});

function nightFactorFor(mode) {
  if (mode === 'night') return 1.0;
  if (mode === 'bluehour') return 0.72;
  if (mode === 'sunset') return 0.30;
  return 0.0;
}

function syncHorizonRings(style) {
  const show3DRings = style === 'real';
  for (const m of horizonInstancedMeshes) {
    m.visible = show3DRings;
  }
}

function setArtStyle(style) {
  const valid = STYLE_ORDER.includes(style) ? style : 'cel';
  state.artStyle = valid;
  styleManager.setStyle(valid);
  parallaxBg.setStyle(valid);
  syncHorizonRings(valid);
  parallaxBg.update(1.2, camera);
  renderer.shadowMap.needsUpdate = true;
  ui.syncActiveButtons(state);
  return valid;
}

function cycleArtStyle() {
  const idx = STYLE_ORDER.indexOf(state.artStyle);
  const next = STYLE_ORDER[(idx + 1) % STYLE_ORDER.length];
  return setArtStyle(next);
}

function syncLightingModules(mode) {
  const nf = nightFactorFor(mode);
  if (dorms) dorms.setNightEmission(nf);
  if (stage) stage.setNightLights(nf);
  if (landmarks) landmarks.setNightLights(nf);
  styleManager.setNightFactor(nf);
  parallaxBg.setTimeOfDay(mode);
}

function setTimeOfDay(mode, immediate = false) {
  state.timeOfDay = mode;
  if (env) env.setTimeOfDay(mode, immediate);
  syncLightingModules(mode);
  renderer.shadowMap.needsUpdate = true;
  ui.syncActiveButtons(state);
}

function setWeather(w, immediate = false) {
  state.weather = w;
  if (env) env.setWeather(w, immediate);
  if (landmarks) {
    landmarks.setRainWetness(w === 'dry' ? 0.0 : 1.0);
  }
  ui.syncActiveButtons(state);
}

function setStageVisible(v) {
  state.stageVisible = Boolean(v);
  if (stage) stage.setStageVisible(state.stageVisible);
  if (cycling) cycling.setStageCrowdVisible(state.stageVisible);
  renderer.shadowMap.needsUpdate = true;
  ui.syncActiveButtons(state);
}

function setLotusVisible(v) {
  state.lotusVisible = Boolean(v);
  if (landmarks) landmarks.setLotusVisible(state.lotusVisible);
  renderer.shadowMap.needsUpdate = true;
  ui.syncActiveButtons(state);
}

function setCameraMode(mode) {
  state.cameraMode = mode;
  orbitLerp = null;
  if (mode === 'orbit') {
    controls.enabled = true;
    if (cycling) {
      cycling.setViewMode('thirdPerson');
      // Place orbit camera nicely above current bike if switching directly from bike mode
      if (state.activePreset === 'cycle') {
        const bp = cycling.bikeRoot.position;
        camera.position.set(bp.x + 18, bp.y + 14, bp.z + 22);
        controls.target.set(bp.x, bp.y + 2, bp.z - 6);
        controls.update();
      }
    }
  } else {
    controls.enabled = false;
    state.activePreset = 'cycle';
    if (cycling) {
      cycling.setViewMode(mode === 'bike1p' ? 'firstPerson' : 'thirdPerson');
    }
  }
  ui.syncActiveButtons(state);
}

function applyPreset(id, instant = false) {
  const preset = LANDMARK_PRESETS.find((p) => p.id === id);
  if (!preset) return;
  state.activePreset = preset.id;

  if (preset.mode === 'bike') {
    if (cycling) {
      cycling.bikeRoot.position.set(preset.x, preset.y || 0, preset.z);
      cycling.bikeRoot.rotation.y = preset.yaw || 0;
    }
    bikeYawOffset = 0;
    bikePitchOffset = 0.06;
    setCameraMode(state.cameraMode === 'bike1p' ? 'bike1p' : 'bike3p');
    if (instant) snapBikeCamera();
  } else {
    state.cameraMode = 'orbit';
    controls.enabled = true;
    if (cycling) cycling.setViewMode('thirdPerson');
    const goalPos = new THREE.Vector3(...preset.pos);
    const goalTarget = new THREE.Vector3(...preset.target);
    if (instant) {
      orbitLerp = null;
      camera.position.copy(goalPos);
      controls.target.copy(goalTarget);
      controls.update();
    } else {
      orbitLerp = {
        startPos: camera.position.clone(),
        startTarget: controls.target.clone(),
        goalPos,
        goalTarget,
        t: 0
      };
    }
  }
  ui.syncActiveButtons(state);
}

function triggerDockAction() {
  if (!cycling) return;
  const res = cycling.dockOrUndock();
  if (res && res.message) {
    ui.showToast(res.message, 3200);
  }
}

function capturePhoto() {
  renderOnce();
  const dataUrl = canvas.toDataURL('image/png');
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = `KTX_KhuB_3D_${state.activePreset}_${state.timeOfDay}.png`;
  a.click();
  ui.showToast('📷 Đã lưu ảnh PNG độ phân giải cao!', 2200);
}

function snapBikeCamera() {
  if (!cycling) return;
  const bp = cycling.bikeRoot.position;
  const yaw = cycling.bikeRoot.rotation.y;
  const fwdX = -Math.sin(yaw);
  const fwdZ = -Math.cos(yaw);

  if (state.cameraMode === 'bike1p') {
    camera.position.set(bp.x - fwdX * 0.14, bp.y + 1.54, bp.z - fwdZ * 0.14);
    camera.lookAt(bp.x + fwdX * 18, bp.y + 1.28, bp.z + fwdZ * 18);
  } else {
    const camYaw = yaw + bikeYawOffset;
    const bx = -Math.sin(camYaw);
    const bz = -Math.cos(camYaw);
    const dist = 5.4;
    const camY = bp.y + 2.38 + bikePitchOffset * 4.0;
    camera.position.set(bp.x - bx * dist, camY, bp.z - bz * dist);
    smoothLookAt.set(bp.x + fwdX * 6.5, bp.y + 0.88, bp.z + fwdZ * 6.5);
    camera.lookAt(smoothLookAt);
  }
}

const desiredCamPos = new THREE.Vector3();
const desiredLookAt = new THREE.Vector3();
const smoothLookAt = new THREE.Vector3(-54, 0.9, 89);
const focusPos = new THREE.Vector3();

function updateCamera(dt) {
  if (state.cameraMode === 'orbit') {
    if (orbitLerp) {
      orbitLerp.t = Math.min(1, orbitLerp.t + dt * 2.2);
      const ease = 1 - Math.pow(1 - orbitLerp.t, 3);
      camera.position.lerpVectors(orbitLerp.startPos, orbitLerp.goalPos, ease);
      controls.target.lerpVectors(orbitLerp.startTarget, orbitLerp.goalTarget, ease);
      if (orbitLerp.t >= 1) orbitLerp = null;
    }
    controls.update();
    focusPos.copy(controls.target);
    return;
  }

  if (!cycling) return;
  const bp = cycling.bikeRoot.position;
  const yaw = cycling.bikeRoot.rotation.y;
  const fwdX = -Math.sin(yaw);
  const fwdZ = -Math.cos(yaw);

  if (state.cameraMode === 'bike1p') {
    desiredCamPos.set(bp.x - fwdX * 0.14, bp.y + 1.54, bp.z - fwdZ * 0.14);
    desiredLookAt.set(bp.x + fwdX * 18.0, bp.y + 1.28, bp.z + fwdZ * 18.0);
    camera.position.lerp(desiredCamPos, Math.min(1, dt * 22));
    smoothLookAt.lerp(desiredLookAt, Math.min(1, dt * 22));
    camera.lookAt(smoothLookAt);
  } else {
    // Gently recenter yaw drag when pedaling forward
    if (!isDraggingBikeCam && Math.abs(bikeYawOffset) > 0.001) {
      const tel = cycling.getTelemetry();
      if (Math.abs(tel.speedMs) > 0.8) {
        bikeYawOffset *= Math.exp(-3.2 * dt);
      }
    }
    const camYaw = yaw + bikeYawOffset;
    const bx = -Math.sin(camYaw);
    const bz = -Math.cos(camYaw);
    const dist = 5.4;
    const camY = Math.max(1.2, bp.y + 2.38 + bikePitchOffset * 4.5);
    desiredCamPos.set(bp.x - bx * dist, camY, bp.z - bz * dist);
    desiredLookAt.set(bp.x + fwdX * 6.5, bp.y + 0.88, bp.z + fwdZ * 6.5);
    const alpha = 1 - Math.exp(-8.5 * dt);
    camera.position.lerp(desiredCamPos, alpha);
    smoothLookAt.lerp(desiredLookAt, alpha);
    camera.lookAt(smoothLookAt);
  }
  focusPos.copy(bp);
}

function renderOnce() {
  styleManager.render();
}

async function executeRobotQA(showModal = false) {
  if (!cycling || !env) return null;
  const report = await runRobotQA({
    env,
    cycling,
    renderer,
    allColliders,
    setTimeOfDay,
    setWeather,
    setStageVisible,
    setLotusVisible,
    setStyle: setArtStyle,
    renderOnce,
    getAppState: () => ({ ...state })
  });
  if (showModal) ui.showQAReport(report);
  console.log('[KTX Robot QA]', report);
  return report;
}

// Mouse drag look-around in 3P cycling mode
canvas.addEventListener('pointerdown', (e) => {
  if (state.cameraMode === 'bike3p' && e.button === 0) {
    isDraggingBikeCam = true;
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;
  }
});
window.addEventListener('pointermove', (e) => {
  if (!isDraggingBikeCam) return;
  const dx = e.clientX - lastPointerX;
  const dy = e.clientY - lastPointerY;
  lastPointerX = e.clientX;
  lastPointerY = e.clientY;
  bikeYawOffset -= dx * 0.005;
  bikePitchOffset = Math.max(-0.18, Math.min(0.45, bikePitchOffset + dy * 0.003));
});
window.addEventListener('pointerup', () => {
  isDraggingBikeCam = false;
});

// Keyboard shortcuts
window.addEventListener('keydown', (e) => {
  keys[e.code] = true;
  keys[e.key] = true;

  if (e.repeat) return;
  const k = e.key.toLowerCase();

  if (k === 'c') {
    const order = ['bike3p', 'bike1p', 'orbit'];
    const next = order[(order.indexOf(state.cameraMode) + 1) % order.length];
    setCameraMode(next);
  } else if (k === 'e') {
    triggerDockAction();
  } else if (k === 'b' && cycling) {
    cycling.ringBell();
    ui.showToast('🔔 Kính coong!', 1200);
  } else if (k === 'n') {
    const times = ['day', 'sunset', 'bluehour', 'night'];
    setTimeOfDay(times[(times.indexOf(state.timeOfDay) + 1) % times.length]);
  } else if (k === 'r') {
    const weathers = ['dry', 'rain', 'flood'];
    setWeather(weathers[(weathers.indexOf(state.weather) + 1) % weathers.length]);
  } else if (k === 't') {
    setStageVisible(!state.stageVisible);
  } else if (k === 'l') {
    setLotusVisible(!state.lotusVisible);
  } else if (k === 'v') {
    const next = cycleArtStyle();
    ui.showToast(`Phong cách: ${STYLE_LABELS[next]} (Phím V)`, 1800);
  } else if (k === 'p') {
    capturePhoto();
  } else if (k === 'h') {
    state.hudHidden = !state.hudHidden;
    document.body.classList.toggle('hud-hidden', state.hudHidden);
  } else if (k >= '1' && k <= '6') {
    const idx = Number(k) - 1;
    if (LANDMARK_PRESETS[idx]) applyPreset(LANDMARK_PRESETS[idx].id);
  }
});

window.addEventListener('keyup', (e) => {
  keys[e.code] = false;
  keys[e.key] = false;
});

window.addEventListener('resize', () => {
  const w = window.innerWidth;
  const h = window.innerHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  styleManager.resize(w, h);
});

async function boot() {
  const params = new URLSearchParams(window.location.search);
  const staticMode = params.get('static') === '1';

  let resolveTexturesLoaded = null;
  let texturesPending = 0;
  const texturesReadyPromise = new Promise((resolve) => {
    resolveTexturesLoaded = resolve;
  });

  const loadingManager = new THREE.LoadingManager(
    () => {
      if (resolveTexturesLoaded) resolveTexturesLoaded();
    },
    (_url, loaded, total) => {
      texturesPending = Math.max(0, total - loaded);
    }
  );
  const texLoader = new THREE.TextureLoader(loadingManager);
  const gltfLoader = new GLTFLoader(loadingManager);

  ui.setProgress(15, 'Agent 1 · Khởi tạo bầu trời PBR, IBL & Thời tiết...');
  env = createEnvironment(scene, renderer, camera);
  env.setWetnessCallback((wet) => {
    if (landmarks) landmarks.setRainWetness(wet);
  });

  ui.setProgress(35, 'Agent 2 · Dựng 23 tòa KTX Khu B (BA–BE) chuẩn ảnh thực tế...');
  dorms = buildDormitories(scene, texLoader);
  allColliders.push(...dorms.colliders);

  ui.setProgress(52, 'Agent 3 · Dựng Sân Khấu Đa Năng 130×76m & Khu Thể Thao B5...');
  stage = buildStageAndSports(scene, texLoader);
  allColliders.push(...stage.colliders);

  ui.setProgress(70, 'Agent 4 · Dựng Công Viên Cột Cờ, Hồ Bán Nguyệt, Cổng Chính & 74 Cây 3D...');
  landmarks = await buildLandmarksAndRoads(scene, texLoader, gltfLoader);
  allColliders.push(...landmarks.colliders);

  ui.setProgress(88, 'Agent 5 · Lắp đặt 10 Trạm Xe Đạp KTX, Xe Điện & Sinh Viên...');
  cycling = await createCyclingWorld(scene, gltfLoader, allColliders);

  // Locate distant horizon ring InstancedMeshes inside CampusCourtyardGrounds
  // so stylized parallax layers replace them cleanly without duplication
  const grounds = scene.getObjectByName('CampusCourtyardGrounds');
  if (grounds) {
    grounds.traverse((obj) => {
      if (obj.isInstancedMesh) horizonInstancedMeshes.push(obj);
    });
  }

  // Adaptive shadow optimization for software/low-end GPUs (real GPUs keep full 2048px live shadows)
  if ((isSoftwareGPU || staticMode) && env && env.sunLight) {
    env.sunLight.shadow.mapSize.set(staticMode ? 2048 : 1024, staticMode ? 2048 : 1024);
    if (env.sunLight.shadow.map) {
      env.sunLight.shadow.map.dispose();
      env.sunLight.shadow.map = null;
    }
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.needsUpdate = true;
  }

  // Apply URL query parameters if provided (?preset=&time=&weather=&lotus=&stage=&style=&hud=&qa=1&static=1&dpr=)
  const initTime = params.get('time') || 'day';
  const initWeather = params.get('weather') || 'dry';
  const initStage = params.has('stage') ? params.get('stage') !== '0' : true;
  const initLotus = params.get('lotus') === '1';
  const initStyle = params.get('style') || 'cel';
  const initPreset = params.get('preset') || 'cycle';
  const initHudHidden = params.get('hud') === '0';
  const autoRunQA = params.get('qa') === '1';

  setTimeOfDay(initTime, true);
  setWeather(initWeather, true);
  setStageVisible(initStage);
  setLotusVisible(initLotus);
  setArtStyle(initStyle);
  applyPreset(initPreset, true);
  if (initHudHidden) {
    state.hudHidden = true;
    document.body.classList.add('hud-hidden');
  }

  // Wait up to 4s for all 2K WebP textures to finish decoding before crisp static/first render
  if (texturesPending > 0 || staticMode) {
    await Promise.race([
      texturesReadyPromise,
      new Promise((r) => setTimeout(r, 4000))
    ]);
  }

  // Sync camera/env/traffic/flags/parallax cleanly and render initial frame
  const isInitNight = state.timeOfDay === 'night' || state.timeOfDay === 'bluehour';
  cycling.update(0.016, 1.2, {}, isInitNight);
  updateCamera(0.016);
  env.update(0.016, 1.2, focusPos);
  landmarks.update(1.2);
  parallaxBg.update(1.2, camera);
  ui.updateTelemetry(cycling.getTelemetry());
  renderer.shadowMap.needsUpdate = true;
  renderOnce();

  ui.setProgress(100, 'Sẵn sàng khám phá KTX Khu B ĐHQG-HCM!');
  ui.hideLoader();

  // Expose debug & automated QA API
  window.__runRobotQA = () => executeRobotQA(false);
  window.__app = {
    scene,
    camera,
    renderer,
    controls,
    isSoftwareGPU,
    staticMode,
    getState: () => ({ ...state }),
    getRenderInfo: () => styleManager.getInfo(),
    setStyle: setArtStyle,
    cycleStyle: cycleArtStyle,
    setTimeOfDay,
    setWeather,
    setStageVisible,
    setLotusVisible,
    setCameraMode,
    applyPreset,
    setHudHidden: (v) => {
      state.hudHidden = Boolean(v);
      document.body.classList.toggle('hud-hidden', state.hudHidden);
    },
    getTelemetry: () => cycling.getTelemetry(),
    teleportToStation: (i) => {
      const st = cycling.teleportToStation(i);
      snapBikeCamera();
      return st;
    },
    dockOrUndock: () => cycling.dockOrUndock(),
    setOrbitCamera: (pos, target) => {
      state.cameraMode = 'orbit';
      controls.enabled = true;
      orbitLerp = null;
      camera.position.set(pos[0], pos[1], pos[2]);
      controls.target.set(target[0], target[1], target[2]);
      controls.update();
      ui.syncActiveButtons(state);
    },
    runRobotQA: () => executeRobotQA(false),
    renderOnce
  };

  if (autoRunQA) {
    await executeRobotQA(true);
  }

  if (staticMode) {
    // On-demand rendering mode: re-render cleanly whenever the user interacts or resizes,
    // keeping CPU/GPU 100% idle for razor-sharp screenshot capture & QA inspection.
    const requestStaticRender = () => {
      const isNight = state.timeOfDay === 'night' || state.timeOfDay === 'bluehour';
      cycling.update(0.016, 1.2, {}, isNight);
      updateCamera(0.016);
      env.update(0.016, 1.2, focusPos);
      landmarks.update(1.2);
      parallaxBg.update(1.2, camera);
      renderer.shadowMap.needsUpdate = true;
      renderOnce();
    };
    controls.addEventListener('change', requestStaticRender);
    window.addEventListener('resize', requestStaticRender);
    uiRoot.addEventListener('click', () => setTimeout(requestStaticRender, 30));
    return;
  }

  let lastTime = performance.now();
  let elapsed = 0;
  let hudAccum = 0;
  let frameCount = 0;

  function scheduleNext(renderMs) {
    if (isSoftwareGPU || renderMs > 55) {
      const delay = Math.min(420, Math.max(120, Math.round(renderMs * 1.5)));
      setTimeout(() => requestAnimationFrame(animate), delay);
    } else {
      requestAnimationFrame(animate);
    }
  }

  function animate(now) {
    const t0 = performance.now();
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;
    elapsed += dt;
    frameCount++;

    const isNight = state.timeOfDay === 'night' || state.timeOfDay === 'bluehour';
    const bikeKeys = state.cameraMode === 'orbit' ? {} : keys;

    cycling.update(dt, elapsed, bikeKeys, isNight);
    updateCamera(dt);
    env.update(dt, elapsed, focusPos);
    landmarks.update(elapsed);
    parallaxBg.update(elapsed, camera);

    if (isSoftwareGPU && frameCount % 4 === 0) {
      renderer.shadowMap.needsUpdate = true;
    }

    hudAccum += dt;
    if (hudAccum >= 0.1) {
      hudAccum = 0;
      ui.updateTelemetry(cycling.getTelemetry());
    }

    renderOnce();
    const renderMs = performance.now() - t0;
    scheduleNext(renderMs);
  }

  scheduleNext(isSoftwareGPU ? 120 : 0);
}

boot().catch((err) => {
  console.error('[KTX 3D Boot Error]', err);
  const st = document.getElementById('loader-status');
  if (st) st.textContent = `Lỗi khởi tạo 3D: ${err?.message || err}`;
});
