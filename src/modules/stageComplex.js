import * as THREE from 'three';
import { texUrl } from './config.js';

/**
 * Agent 3 — Sân Khấu Đa Năng Mái Vòm ĐHQG-HCM, Khu Thể Thao 130×76m & Sân Đa Năng Khu B5.
 *
 * Coordinate contract (Three.js Right-Handed Y-Up, 1 unit = 1m):
 *  - Central complex strictly inside X in [-48, +48], Z in [-119, +65] (zero road encroachment).
 *  - Sân Đa Năng Khu B5 at X = +102, Z = -76 (46.3 × 40.6 m), completely clear of East Avenue & ST05.
 *
 * @param {THREE.Scene} scene
 * @param {THREE.TextureLoader} texLoader
 * @returns {{
 *   group: THREE.Group,
 *   colliders: Array<{ name: string, xMin: number, xMax: number, zMin: number, zMax: number, minX: number, maxX: number, minZ: number, maxZ: number, enabled: boolean }>,
 *   setStageVisible: (visible: boolean) => void,
 *   setNightLights: (intensity: number) => void
 * }}
 */
export function buildStageAndSports(scene, texLoader) {
  const loader = texLoader || new THREE.TextureLoader();

  const group = new THREE.Group();
  group.name = 'StageAndSportsComplex';
  scene.add(group);

  const colliders = [];
  const stageColliders = [];
  const dynamicLights = [];
  const emissiveControls = [];

  function registerCollider(name, xMin, xMax, zMin, zMax, isStageSpecific = true) {
    const entry = {
      name,
      xMin,
      xMax,
      zMin,
      zMax,
      minX: xMin,
      maxX: xMax,
      minZ: zMin,
      maxZ: zMax,
      enabled: true
    };
    colliders.push(entry);
    if (isStageSpecific) {
      stageColliders.push(entry);
    }
    return entry;
  }

  // ---------------------------------------------------------------------------
  // 1. CRISP 2K PBR TEXTURES (SRGBColorSpace for albedo/emission, anisotropy 16)
  // ---------------------------------------------------------------------------
  function loadSRGBTex(name, repeatX = 1, repeatY = 1, tiled = false) {
    const tex = loader.load(texUrl(name));
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 16;
    if (tiled || repeatX !== 1 || repeatY !== 1) {
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repeatX, repeatY);
    }
    return tex;
  }

  const texStageLedAlbedo = loadSRGBTex('stage_led_albedo');
  const texStageLedEmission = loadSRGBTex('stage_led_emission');
  const texKtxMonument = loadSRGBTex('ktx_monument_albedo');
  const texWcWoodAlbedo = loadSRGBTex('wc_wood_albedo');
  const texWcWoodEmission = loadSRGBTex('wc_wood_emission');
  const texMulticourt = loadSRGBTex('multicourt_albedo');
  const texFootballTurf = loadSRGBTex('football_turf_albedo');

  const texTartanStraight = loadSRGBTex('tartan_track_albedo', 1, 14, true);
  const texTartanSouth = loadSRGBTex('tartan_track_albedo', 1, 12, true);

  const texSidewalkOuter = loadSRGBTex('sidewalk_paver_albedo', 21, 40, true);
  const texSidewalkPlaza = loadSRGBTex('sidewalk_paver_albedo', 19, 38, true);
  const texSidewalkB5 = loadSRGBTex('sidewalk_paver_albedo', 10, 9, true);
  const texGrassField = loadSRGBTex('grass_field_albedo', 4, 8, true);

  // ---------------------------------------------------------------------------
  // 2. SHARED PBR ARCHITECTURAL MATERIALS
  // ---------------------------------------------------------------------------
  const matSidewalkOuter = new THREE.MeshStandardMaterial({
    map: texSidewalkOuter,
    roughness: 0.84,
    metalness: 0.02
  });
  const matSidewalkPlaza = new THREE.MeshStandardMaterial({
    map: texSidewalkPlaza,
    roughness: 0.80,
    metalness: 0.02
  });
  const matSidewalkB5 = new THREE.MeshStandardMaterial({
    map: texSidewalkB5,
    roughness: 0.82,
    metalness: 0.02
  });
  const matGrassField = new THREE.MeshStandardMaterial({
    map: texGrassField,
    roughness: 0.94,
    metalness: 0.0
  });

  const matGraniteLight = new THREE.MeshStandardMaterial({
    color: 0xd4d2cd,
    roughness: 0.68,
    metalness: 0.04
  });
  const matGraniteDark = new THREE.MeshStandardMaterial({
    color: 0x353b45,
    roughness: 0.46,
    metalness: 0.12
  });
  const matCharcoalMetal = new THREE.MeshStandardMaterial({
    color: 0x242830,
    roughness: 0.42,
    metalness: 0.55
  });
  const matSteel = new THREE.MeshStandardMaterial({
    color: 0xc2c8cf,
    roughness: 0.28,
    metalness: 0.82
  });
  const matWhitePaint = new THREE.MeshStandardMaterial({
    color: 0xeef0f2,
    roughness: 0.56,
    metalness: 0.04
  });
  const matWarmWood = new THREE.MeshStandardMaterial({
    color: 0xb07544,
    roughness: 0.66,
    metalness: 0.04
  });
  const matSolarPanel = new THREE.MeshStandardMaterial({
    color: 0x182848,
    roughness: 0.20,
    metalness: 0.62
  });
  const matHedge = new THREE.MeshStandardMaterial({
    color: 0x2f7329,
    roughness: 0.90,
    metalness: 0.0
  });
  const matFlower = new THREE.MeshStandardMaterial({
    color: 0xc23c46,
    roughness: 0.86,
    metalness: 0.0
  });
  const matFlowerAccent = new THREE.MeshStandardMaterial({
    color: 0xebb63e,
    roughness: 0.84,
    metalness: 0.0
  });

  const matPtfeCanopy = new THREE.MeshPhysicalMaterial({
    color: 0xf5f8fd,
    roughness: 0.38,
    metalness: 0.02,
    sheen: 0.35,
    sheenRoughness: 0.6,
    transparent: true,
    opacity: 0.91,
    side: THREE.DoubleSide,
    emissive: new THREE.Color(0x6d3fa8),
    emissiveIntensity: 0.0
  });
  emissiveControls.push({ mat: matPtfeCanopy, day: 0.0, night: 0.38 });

  const matStageLed = new THREE.MeshStandardMaterial({
    map: texStageLedAlbedo,
    emissive: new THREE.Color(0xffffff),
    emissiveMap: texStageLedEmission,
    emissiveIntensity: 0.55,
    roughness: 0.22,
    metalness: 0.08
  });
  emissiveControls.push({ mat: matStageLed, day: 0.55, night: 1.95 });

  const matKtxMonument = new THREE.MeshStandardMaterial({
    map: texKtxMonument,
    roughness: 0.34,
    metalness: 0.06
  });

  const matWcWood = new THREE.MeshStandardMaterial({
    map: texWcWoodAlbedo,
    emissive: new THREE.Color(0xffe4b5),
    emissiveMap: texWcWoodEmission,
    emissiveIntensity: 0.05,
    roughness: 0.60,
    metalness: 0.04
  });
  emissiveControls.push({ mat: matWcWood, day: 0.05, night: 1.65 });

  const matMulticourt = new THREE.MeshStandardMaterial({
    map: texMulticourt,
    roughness: 0.66,
    metalness: 0.03
  });
  const matFootballTurf = new THREE.MeshStandardMaterial({
    map: texFootballTurf,
    roughness: 0.88,
    metalness: 0.0
  });
  const matTartanStraight = new THREE.MeshStandardMaterial({
    map: texTartanStraight,
    roughness: 0.78,
    metalness: 0.02
  });
  const matTartanSouth = new THREE.MeshStandardMaterial({
    map: texTartanSouth,
    roughness: 0.78,
    metalness: 0.02
  });

  const matNeonGold = new THREE.MeshStandardMaterial({
    color: 0xf7d86b,
    emissive: new THREE.Color(0xffc342),
    emissiveIntensity: 0.25,
    roughness: 0.22
  });
  emissiveControls.push({ mat: matNeonGold, day: 0.25, night: 2.4 });

  const matNeonCyan = new THREE.MeshStandardMaterial({
    color: 0x6ef7e0,
    emissive: new THREE.Color(0x28f2d4),
    emissiveIntensity: 0.25,
    roughness: 0.20
  });
  emissiveControls.push({ mat: matNeonCyan, day: 0.25, night: 2.6 });

  const matNeonPink = new THREE.MeshStandardMaterial({
    color: 0xfc7ad2,
    emissive: new THREE.Color(0xff3db8),
    emissiveIntensity: 0.25,
    roughness: 0.20
  });
  emissiveControls.push({ mat: matNeonPink, day: 0.25, night: 2.5 });

  const matEvGreen = new THREE.MeshStandardMaterial({
    color: 0x24d17a,
    emissive: new THREE.Color(0x1ee880),
    emissiveIntensity: 0.65,
    roughness: 0.26
  });
  emissiveControls.push({ mat: matEvGreen, day: 0.65, night: 2.1 });

  const matFloodLamp = new THREE.MeshStandardMaterial({
    color: 0xf8f8ff,
    emissive: new THREE.Color(0xfff4d6),
    emissiveIntensity: 0.12,
    roughness: 0.22
  });
  emissiveControls.push({ mat: matFloodLamp, day: 0.12, night: 2.8 });

  const matSoffitWarm = new THREE.MeshStandardMaterial({
    color: 0xffe9c2,
    emissive: new THREE.Color(0xffcf82),
    emissiveIntensity: 0.08,
    roughness: 0.35
  });
  emissiveControls.push({ mat: matSoffitWarm, day: 0.08, night: 1.8 });

  const matHoopRim = new THREE.MeshStandardMaterial({
    color: 0xf25216,
    roughness: 0.32,
    metalness: 0.52
  });
  const matBackboardGlass = new THREE.MeshPhysicalMaterial({
    color: 0xd9f0fa,
    roughness: 0.08,
    metalness: 0.05,
    transparent: true,
    opacity: 0.44,
    reflectivity: 0.9,
    side: THREE.DoubleSide
  });
  const matNetMesh = new THREE.MeshStandardMaterial({
    color: 0xf4f6f8,
    roughness: 0.85,
    transparent: true,
    opacity: 0.48,
    side: THREE.DoubleSide
  });

  // ---------------------------------------------------------------------------
  // 3. GEOMETRY HELPERS (clean shadow discipline)
  // ---------------------------------------------------------------------------
  function addBox(parent, w, h, d, x, y, z, mat, opts = {}) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    if (opts.rotY) mesh.rotation.y = opts.rotY;
    if (opts.rotX) mesh.rotation.x = opts.rotX;
    if (opts.rotZ) mesh.rotation.z = opts.rotZ;
    mesh.castShadow = opts.castShadow !== undefined ? opts.castShadow : true;
    mesh.receiveShadow = opts.receiveShadow !== undefined ? opts.receiveShadow : true;
    parent.add(mesh);
    return mesh;
  }

  function addCylinder(parent, rTop, rBot, h, x, y, z, mat, opts = {}) {
    const segs = opts.segs || 16;
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, h, segs), mat);
    mesh.position.set(x, y, z);
    if (opts.rotX) mesh.rotation.x = opts.rotX;
    if (opts.rotY) mesh.rotation.y = opts.rotY;
    if (opts.rotZ) mesh.rotation.z = opts.rotZ;
    if (opts.scale) mesh.scale.set(opts.scale[0], opts.scale[1], opts.scale[2]);
    mesh.castShadow = opts.castShadow !== undefined ? opts.castShadow : true;
    mesh.receiveShadow = opts.receiveShadow !== undefined ? opts.receiveShadow : true;
    parent.add(mesh);
    return mesh;
  }

  function addStrutBetween(parent, pA, pB, radius, mat, segs = 6) {
    const dir = new THREE.Vector3().subVectors(pB, pA);
    const len = dir.length();
    if (len < 1e-4) return null;
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, len, segs), mat);
    mesh.position.copy(pA).addScaledVector(dir, 0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    mesh.castShadow = true;
    mesh.receiveShadow = false;
    parent.add(mesh);
    return mesh;
  }

  function addGroundPlane(parent, w, d, x, y, z, mat, rotY = 0) {
    const geo = new THREE.PlaneGeometry(w, d);
    geo.rotateX(-Math.PI / 2);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    if (rotY) mesh.rotation.y = rotY;
    mesh.castShadow = false;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }

  function registerLight(parent, x, y, z, colorHex, maxIntensity, distance, decay = 1.5) {
    const light = new THREE.PointLight(colorHex, 0, distance, decay);
    light.position.set(x, y, z);
    light.castShadow = false;
    light.visible = false;
    parent.add(light);
    dynamicLights.push({ light, maxIntensity });
    return light;
  }

  // Shared 3D Basketball Hoop Stanchion builder (used on both central multi-court & Khu B5)
  function buildBasketballHoop(parent, hx, hz, faceSign) {
    const hoop = new THREE.Group();
    hoop.position.set(hx, 0, hz);

    // Weighted padded base & anchor plinth
    addBox(hoop, 0.72, 0.65, 0.72, -faceSign * 0.15, 0.56, 0, matGraniteDark);
    // Main vertical steel mast
    addCylinder(hoop, 0.085, 0.105, 3.55, 0, 2.0, 0, matCharcoalMetal, { segs: 12 });
    // Cantilevered upper arm + angled gusset brace
    addBox(hoop, 1.68, 0.13, 0.13, faceSign * 0.84, 3.50, 0, matCharcoalMetal);
    addStrutBetween(
      hoop,
      new THREE.Vector3(0, 2.55, 0),
      new THREE.Vector3(faceSign * 1.12, 3.45, 0),
      0.045,
      matCharcoalMetal,
      8
    );

    // Tempered glass backboard (0.08 × 1.15 × 1.85 m)
    const bx = faceSign * 1.66;
    const by = 3.42;
    addBox(hoop, 0.06, 1.15, 1.85, bx, by, 0, matBackboardGlass, {
      castShadow: false,
      receiveShadow: false
    });
    // White perimeter frame around glass backboard
    addBox(hoop, 0.075, 0.055, 1.89, bx, by + 0.575, 0, matWhitePaint);
    addBox(hoop, 0.075, 0.055, 1.89, bx, by - 0.575, 0, matWhitePaint);
    addBox(hoop, 0.075, 1.15, 0.055, bx, by, -0.925, matWhitePaint);
    addBox(hoop, 0.075, 1.15, 0.055, bx, by, 0.925, matWhitePaint);
    // White shooter's square painted on front of backboard
    const fx = bx + faceSign * 0.038;
    addBox(hoop, 0.012, 0.035, 0.62, fx, by + 0.08, 0, matWhitePaint, { castShadow: false });
    addBox(hoop, 0.012, 0.035, 0.62, fx, by - 0.34, 0, matWhitePaint, { castShadow: false });
    addBox(hoop, 0.012, 0.45, 0.035, fx, by - 0.13, -0.295, matWhitePaint, { castShadow: false });
    addBox(hoop, 0.012, 0.45, 0.035, fx, by - 0.13, 0.295, matWhitePaint, { castShadow: false });

    // Orange steel rim bracket + torus hoop (regulation ~3.05m elevation)
    addBox(hoop, 0.16, 0.09, 0.14, bx + faceSign * 0.10, 3.05, 0, matHoopRim);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.23, 0.022, 10, 24), matHoopRim);
    rim.rotation.x = Math.PI / 2;
    rim.position.set(bx + faceSign * 0.36, 3.05, 0);
    rim.castShadow = true;
    hoop.add(rim);

    // Tapered white braided net
    const netGeo = new THREE.CylinderGeometry(0.225, 0.135, 0.44, 14, 1, true);
    const net = new THREE.Mesh(netGeo, matNetMesh);
    net.position.set(bx + faceSign * 0.36, 2.82, 0);
    net.castShadow = false;
    hoop.add(net);

    parent.add(hoop);
    return hoop;
  }

  // Shared Soccer Goal builder (FIFA full goal & raw field mini-goal)
  function buildSoccerGoal(parent, gx, gz, width, height, depth, faceSign, rotY = 0) {
    const goal = new THREE.Group();
    goal.position.set(gx, 0.26, gz);
    goal.rotation.y = rotY;

    const hw = width * 0.5;
    const postR = 0.06;
    const backX = -faceSign * depth;

    // Front uprights + crossbar
    addCylinder(goal, postR, postR, height, 0, height * 0.5, -hw, matWhitePaint, { segs: 10 });
    addCylinder(goal, postR, postR, height, 0, height * 0.5, hw, matWhitePaint, { segs: 10 });
    addCylinder(goal, postR, postR, width + postR * 2, 0, height, 0, matWhitePaint, {
      segs: 10,
      rotX: Math.PI / 2
    });

    // Rear support stanchions + ground base bar
    addStrutBetween(
      goal,
      new THREE.Vector3(0, height, -hw),
      new THREE.Vector3(backX, 0.05, -hw),
      0.035,
      matWhitePaint,
      8
    );
    addStrutBetween(
      goal,
      new THREE.Vector3(0, height, hw),
      new THREE.Vector3(backX, 0.05, hw),
      0.035,
      matWhitePaint,
      8
    );
    addCylinder(goal, 0.035, 0.035, width, backX, 0.05, 0, matWhitePaint, {
      segs: 8,
      rotX: Math.PI / 2
    });
    addCylinder(goal, 0.035, 0.035, depth, backX * 0.5, 0.05, -hw, matWhitePaint, {
      segs: 8,
      rotZ: Math.PI / 2
    });
    addCylinder(goal, 0.035, 0.035, depth, backX * 0.5, 0.05, hw, matWhitePaint, {
      segs: 8,
      rotZ: Math.PI / 2
    });

    // Translucent goal net back slope (from crossbar at x=0 down to rear base bar at x=backX)
    const slopeLen = Math.hypot(depth, height);
    const slopeAngle = Math.atan2(depth, height);
    const backNet = new THREE.Mesh(new THREE.PlaneGeometry(width, slopeLen), matNetMesh);
    backNet.position.set(backX * 0.5, height * 0.5, 0);
    backNet.rotation.order = 'YXZ';
    backNet.rotation.y = faceSign > 0 ? Math.PI / 2 : -Math.PI / 2;
    backNet.rotation.x = slopeAngle;
    backNet.castShadow = false;
    goal.add(backNet);

    parent.add(goal);
    return goal;
  }

  // ---------------------------------------------------------------------------
  // 4. OUTER CONCRETE SIDEWALK FRAME (X in [-48, +48], Z in [-119, +65])
  // ---------------------------------------------------------------------------
  addBox(group, 96.0, 0.20, 184.0, 0.0, 0.10, -27.0, matSidewalkOuter, {
    castShadow: false,
    receiveShadow: true
  });

  // ---------------------------------------------------------------------------
  // 5. RAW FIELD GROUP (Toggleable original mottled grass field, hidden by default)
  // ---------------------------------------------------------------------------
  const rawFieldGroup = new THREE.Group();
  rawFieldGroup.name = 'RawGrassField';
  rawFieldGroup.visible = false;
  group.add(rawFieldGroup);

  addBox(rawFieldGroup, 86.0, 0.20, 174.0, 0.0, 0.13, -27.0, matGrassField, {
    castShadow: false,
    receiveShadow: true
  });

  // 4 white mini-goals at Z = -68, +14 and X = -18, +18
  for (const gzGoal of [-68.0, 14.0]) {
    for (const gxGoal of [-18.0, 18.0]) {
      const faceZ = gzGoal < 0 ? 1 : -1;
      buildSoccerGoal(rawFieldGroup, gxGoal, gzGoal, 4.4, 2.2, 1.15, 1, faceZ > 0 ? -Math.PI / 2 : Math.PI / 2);
    }
  }

  // ---------------------------------------------------------------------------
  // 6. STAGE & SPORTS COMPLEX GROUP (Active by default, inside X[-48,48], Z[-119,65])
  // ---------------------------------------------------------------------------
  const stageGroup = new THREE.Group();
  stageGroup.name = 'SanKhauDaNangAndSports';
  stageGroup.visible = true;
  group.add(stageGroup);

  // Clean light-granite event plaza paving covering the 130×76m inner complex
  addBox(stageGroup, 86.0, 0.20, 174.0, 0.0, 0.13, -27.0, matSidewalkPlaza, {
    castShadow: false,
    receiveShadow: true
  });

  // ---------------------------------------------------------------------------
  // 6A. SÂN KHẤU ĐA NĂNG MÁI VÒM ĐHQG-HCM (Z = -86.0, facing South +Z)
  // ---------------------------------------------------------------------------
  const szStage = -86.0;

  // Elevated 24.4 × 12.4 × 1.4m granite stage deck + dark performance top cap
  addBox(stageGroup, 24.4, 1.40, 12.4, 0.0, 0.90, szStage, matGraniteLight);
  addBox(stageGroup, 24.0, 0.08, 12.0, 0.0, 1.62, szStage, matGraniteDark);
  // Subtle front fascia apron trim & glowing LED strip along front stage lip
  addBox(stageGroup, 24.46, 0.14, 0.10, 0.0, 1.54, szStage + 6.22, matGraniteDark);
  addBox(stageGroup, 23.6, 0.06, 0.06, 0.0, 1.42, szStage + 6.23, matNeonCyan, {
    castShadow: false,
    receiveShadow: false
  });
  // Side backstage access steps on West & East stage flanks
  for (const side of [-1, 1]) {
    for (let s = 0; s < 5; s++) {
      const sh = 0.26 * (s + 1);
      addBox(
        stageGroup,
        1.6,
        sh,
        0.34,
        side * 13.0,
        0.22 + sh * 0.5,
        szStage - 1.6 + s * 0.34,
        matGraniteLight
      );
    }
  }

  // Line-array speaker stacks & angled floor stage monitor wedges
  for (const sx of [-10.4, 10.4]) {
    addBox(stageGroup, 1.45, 2.45, 1.15, sx, 2.86, szStage + 4.4, matCharcoalMetal);
    // Triple speaker cabinet divider ribs + acoustic grille face
    addBox(stageGroup, 1.32, 2.25, 0.06, sx, 2.86, szStage + 4.98, matGraniteDark);
    for (const sy of [2.15, 2.86, 3.55]) {
      addBox(stageGroup, 1.48, 0.05, 1.18, sx, sy, szStage + 4.4, matSteel);
    }
  }
  for (const mx of [-5.0, -1.8, 1.8, 5.0]) {
    addBox(stageGroup, 0.85, 0.34, 0.52, mx, 1.82, szStage + 5.2, matCharcoalMetal, {
      rotX: -0.28
    });
  }

  // 4 Square Lattice Aluminum Truss Towers (1.2×1.2×8.6m at X = ±12.4, Z = -86 ± 5.2)
  function buildTrussTower(tx, tz, height) {
    const hw = 0.56;
    const baseY = 1.60;
    const nBays = 7;

    // Concrete/steel base plate on stage apron
    addBox(stageGroup, 1.32, 0.14, 1.32, tx, baseY - 0.04, tz, matGraniteDark);

    // 4 vertical main aluminum chords
    for (const cx of [-hw, hw]) {
      for (const cz of [-hw, hw]) {
        addCylinder(stageGroup, 0.055, 0.055, height, tx + cx, baseY + height * 0.5, tz + cz, matSteel, {
          segs: 8
        });
      }
    }

    // Horizontal frames + alternating diagonal lattice bracing across every bay
    for (let b = 0; b <= nBays; b++) {
      const by = baseY + (height * b) / nBays;
      addBox(stageGroup, hw * 2.0, 0.065, 0.065, tx, by, tz - hw, matSteel);
      addBox(stageGroup, hw * 2.0, 0.065, 0.065, tx, by, tz + hw, matSteel);
      addBox(stageGroup, 0.065, 0.065, hw * 2.0, tx - hw, by, tz, matSteel);
      addBox(stageGroup, 0.065, 0.065, hw * 2.0, tx + hw, by, tz, matSteel);

      if (b < nBays) {
        const y0 = by;
        const y1 = baseY + (height * (b + 1)) / nBays;
        const flip = b % 2 === 0 ? 1 : -1;
        // Front & back face diagonals
        addStrutBetween(
          stageGroup,
          new THREE.Vector3(tx - hw * flip, y0, tz + hw),
          new THREE.Vector3(tx + hw * flip, y1, tz + hw),
          0.026,
          matSteel,
          6
        );
        addStrutBetween(
          stageGroup,
          new THREE.Vector3(tx + hw * flip, y0, tz - hw),
          new THREE.Vector3(tx - hw * flip, y1, tz - hw),
          0.026,
          matSteel,
          6
        );
        // Left & right face diagonals
        addStrutBetween(
          stageGroup,
          new THREE.Vector3(tx - hw, y0, tz - hw * flip),
          new THREE.Vector3(tx - hw, y1, tz + hw * flip),
          0.026,
          matSteel,
          6
        );
        addStrutBetween(
          stageGroup,
          new THREE.Vector3(tx + hw, y0, tz + hw * flip),
          new THREE.Vector3(tx + hw, y1, tz - hw * flip),
          0.026,
          matSteel,
          6
        );
      }
    }
  }

  for (const sx of [-12.4, 12.4]) {
    for (const dz of [-5.2, 5.2]) {
      buildTrussTower(sx, szStage + dz, 8.6);
    }
  }

  // 5 Parabolic Arched Steel Trusses (TubeGeometry along CatmullRomCurve3, H = 8.5 -> 12.85m)
  const archZList = [szStage - 5.2, szStage - 2.6, szStage, szStage + 2.6, szStage + 5.2];
  const nArchSeg = 24;

  for (const az of archZList) {
    const outerPts = [];
    const innerPts = [];
    for (let i = 0; i <= nArchSeg; i++) {
      const u = (i / nArchSeg) * 2.0 - 1.0; // -1..+1
      const ax = u * 12.8;
      const ay = 8.5 + 4.35 * (1.0 - u * u);
      outerPts.push(new THREE.Vector3(ax, ay, az));
      innerPts.push(new THREE.Vector3(ax * 0.96, ay - 0.85, az));
    }

    const outerCurve = new THREE.CatmullRomCurve3(outerPts);
    const innerCurve = new THREE.CatmullRomCurve3(innerPts);

    const outerArch = new THREE.Mesh(new THREE.TubeGeometry(outerCurve, 36, 0.11, 10, false), matSteel);
    outerArch.castShadow = true;
    outerArch.receiveShadow = true;
    stageGroup.add(outerArch);

    const innerArch = new THREE.Mesh(new THREE.TubeGeometry(innerCurve, 36, 0.075, 8, false), matSteel);
    innerArch.castShadow = true;
    innerArch.receiveShadow = true;
    stageGroup.add(innerArch);

    // Web struts + Warren truss diagonals connecting outer & inner arch chords
    for (let i = 2; i < nArchSeg - 1; i += 2) {
      addStrutBetween(stageGroup, outerPts[i], innerPts[i], 0.036, matSteel, 6);
      if (i + 2 < nArchSeg) {
        addStrutBetween(stageGroup, outerPts[i], innerPts[i + 2], 0.028, matSteel, 6);
      }
    }
  }

  // Longitudinal steel purlins tying all 5 parabolic arches along Z
  for (const uPurlin of [-0.95, -0.62, -0.30, 0.0, 0.30, 0.62, 0.95]) {
    const px = uPurlin * 12.8;
    const py = 8.5 + 4.35 * (1.0 - uPurlin * uPurlin);
    addCylinder(stageGroup, 0.055, 0.055, 10.6, px, py - 0.04, szStage, matSteel, {
      segs: 8,
      rotX: Math.PI / 2
    });
  }

  // Translucent Curved White PTFE Membrane Canopy Shell spanning all 5 arches
  const roofPositions = [];
  const roofUVs = [];
  const roofIndices = [];
  const zBack = szStage - 5.45;
  const zFront = szStage + 5.45;
  const roofSteps = 32;

  for (let i = 0; i <= roofSteps; i++) {
    const t = i / roofSteps;
    const u = t * 2.0 - 1.0;
    const x = u * 12.95;
    const y = 8.64 + 4.35 * (1.0 - u * u);

    roofPositions.push(x, y, zBack);
    roofUVs.push(t, 0);

    roofPositions.push(x, y, zFront);
    roofUVs.push(t, 1);

    if (i < roofSteps) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      roofIndices.push(a, c, d, a, d, b);
    }
  }

  const roofGeo = new THREE.BufferGeometry();
  roofGeo.setAttribute('position', new THREE.Float32BufferAttribute(roofPositions, 3));
  roofGeo.setAttribute('uv', new THREE.Float32BufferAttribute(roofUVs, 2));
  roofGeo.setIndex(roofIndices);
  roofGeo.computeVertexNormals();

  const roofMesh = new THREE.Mesh(roofGeo, matPtfeCanopy);
  roofMesh.castShadow = true;
  roofMesh.receiveShadow = true;
  stageGroup.add(roofMesh);

  // ESE Lightning Rod (+15.85m apex above crown 12.85m)
  addCylinder(stageGroup, 0.022, 0.055, 3.0, 0.0, 14.35, szStage, matSteel, { segs: 10 });
  const eseHead = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 10), matSteel);
  eseHead.position.set(0.0, 15.65, szStage);
  eseHead.castShadow = true;
  stageGroup.add(eseHead);
  addCylinder(stageGroup, 0.008, 0.022, 0.30, 0.0, 15.80, szStage, matSteel, { segs: 8 });

  // Front Concert Lighting Rig (23.2m wide bar + 11 glowing colored LED pods)
  addBox(stageGroup, 23.2, 0.24, 0.24, 0.0, 8.65, szStage + 5.0, matSteel);
  for (let lxi = -5; lxi <= 5; lxi++) {
    const lx = lxi * 2.0;
    const mod = Math.abs(lxi) % 3;
    const podMat = mod === 0 ? matNeonGold : mod === 1 ? matNeonCyan : matNeonPink;
    // Fixture yoke & dark casing
    addBox(stageGroup, 0.48, 0.22, 0.36, lx, 8.48, szStage + 5.0, matCharcoalMetal);
    // Glowing front LED lens
    addBox(stageGroup, 0.38, 0.16, 0.08, lx, 8.38, szStage + 5.18, podMat, {
      castShadow: false,
      receiveShadow: false
    });
  }

  // Giant 17.2 × 6.4m 2K ĐHQG-HCM Stage LED Screen at rear of stage
  addBox(stageGroup, 17.8, 6.8, 0.65, 0.0, 5.0, szStage - 4.4, matCharcoalMetal);
  // Crisp metallic perimeter bezel
  addBox(stageGroup, 17.9, 0.16, 0.72, 0.0, 8.36, szStage - 4.38, matSteel);
  addBox(stageGroup, 17.9, 0.16, 0.72, 0.0, 1.64, szStage - 4.38, matSteel);
  const ledScreen = new THREE.Mesh(new THREE.PlaneGeometry(17.2, 6.4), matStageLed);
  ledScreen.position.set(0.0, 5.0, szStage - 4.04);
  ledScreen.castShadow = false;
  ledScreen.receiveShadow = false;
  stageGroup.add(ledScreen);

  // 3 Dedicated Stage PointLights (purple canopy wash, left cyan fill, right warm gold fill)
  registerLight(stageGroup, 0.0, 10.6, szStage + 0.5, 0xc26bff, 105, 36, 1.45);
  registerLight(stageGroup, -6.0, 7.4, szStage + 4.0, 0x47d6ff, 78, 30, 1.45);
  registerLight(stageGroup, 6.0, 7.4, szStage + 4.0, 0xffc770, 78, 30, 1.45);

  // Register solid collider for stage deck + 4 corner truss towers
  registerCollider('Stage Deck & Truss Towers', -13.1, 13.1, -92.5, -79.5, true);

  // ---------------------------------------------------------------------------
  // 6B. KHÁN ĐÀI 7 CẤP (Z = -78.8..-66.0, 7 stepped granite & teak tiers + grand stairs)
  // ---------------------------------------------------------------------------
  for (let stepI = 0; stepI < 7; stepI++) {
    const zTier = szStage + 7.2 + stepI * 1.85;
    const yTier = 1.48 - stepI * 0.18;
    const wTier = 24.8 + stepI * 1.1;

    // Full-width stepped granite riser
    addBox(stageGroup, wTier, yTier, 1.85, 0.0, yTier * 0.5, zTier, matGraniteLight);

    // Dark granite step nosing accent on the 4.6m central grand staircase
    addBox(stageGroup, 4.6, 0.04, 0.14, 0.0, yTier + 0.015, zTier + 0.86, matGraniteDark, {
      castShadow: false
    });

    // Warm teak-wood slatted seating benches on Left & Right wings (leaving 5.2m central staircase bay)
    const wingW = (wTier - 5.2) * 0.5;
    for (const side of [-1, 1]) {
      const wx = side * (2.6 + wingW * 0.5);
      addBox(stageGroup, wingW - 0.5, 0.10, 0.68, wx, yTier + 0.06, zTier, matWarmWood);
    }
  }

  // Sleek stainless handrails flanking the central grand staircase
  for (const hx of [-2.45, 2.45]) {
    addStrutBetween(
      stageGroup,
      new THREE.Vector3(hx, 2.38, szStage + 6.5),
      new THREE.Vector3(hx, 1.28, szStage + 19.1),
      0.035,
      matSteel,
      8
    );
    for (let p = 0; p < 4; p++) {
      const frac = p / 3;
      const pz = szStage + 6.5 + frac * 12.6;
      const pyBot = 1.48 - frac * 1.10;
      addCylinder(stageGroup, 0.028, 0.028, 0.90, hx, pyBot + 0.45, pz, matSteel, { segs: 8 });
    }
  }

  // ---------------------------------------------------------------------------
  // 6C. TWIN "KTX & ĐTĐH" LOGO MONUMENTS (X = ±19.5, Z = -67.5)
  // ---------------------------------------------------------------------------
  for (const sx of [-19.5, 19.5]) {
    const mz = -67.5;
    const monGroup = new THREE.Group();
    monGroup.position.set(sx, 0, mz);
    stageGroup.add(monGroup);

    // Elliptical manicured granite flowerbed + hedge border + vibrant coral floral mound
    addCylinder(monGroup, 5.55, 5.85, 0.28, 0, 0.28, 0, matGraniteLight, {
      segs: 28,
      scale: [1.05, 1.0, 0.88]
    });
    addCylinder(monGroup, 5.15, 5.35, 0.16, 0, 0.45, 0, matHedge, {
      segs: 28,
      scale: [1.05, 1.0, 0.88]
    });
    addCylinder(monGroup, 3.95, 4.25, 0.16, 0, 0.57, 0, matFlower, {
      segs: 24,
      scale: [1.05, 1.0, 0.88]
    });
    // Ornamental golden floral accent border clusters
    for (let f = 0; f < 10; f++) {
      const ang = (f / 10) * Math.PI * 2;
      const fx = Math.cos(ang) * 4.55;
      const fz = Math.sin(ang) * 3.85;
      const bush = new THREE.Mesh(new THREE.SphereGeometry(0.32, 8, 6), matFlowerAccent);
      bush.scale.set(1.2, 0.55, 1.2);
      bush.position.set(fx, 0.62, fz);
      bush.castShadow = true;
      monGroup.add(bush);
    }

    // White monumental pedestal + recessed plinth + 2K "KTX & ĐTĐH" graphic panels (front & rear)
    addBox(monGroup, 6.1, 0.32, 0.95, 0, 0.68, 0, matGraniteLight);
    addBox(monGroup, 5.8, 3.8, 0.65, 0, 2.38, 0, matWhitePaint);
    addBox(monGroup, 6.0, 0.14, 0.78, 0, 4.32, 0, matWhitePaint);

    const monFront = new THREE.Mesh(new THREE.PlaneGeometry(5.5, 3.6), matKtxMonument);
    monFront.position.set(0, 2.38, 0.34);
    monFront.castShadow = false;
    monFront.receiveShadow = true;
    monGroup.add(monFront);

    const monBack = new THREE.Mesh(new THREE.PlaneGeometry(5.5, 3.6), matKtxMonument);
    monBack.position.set(0, 2.38, -0.34);
    monBack.rotation.y = Math.PI;
    monBack.castShadow = false;
    monBack.receiveShadow = true;
    monGroup.add(monBack);

    // Graceful curved white steel ribbon arches (TubeGeometry along CatmullRomCurve3) behind monument
    const ribbonPts = [];
    const innerRibbonPts = [];
    for (let i = 0; i <= 18; i++) {
      const a = (Math.PI * i) / 18;
      ribbonPts.push(new THREE.Vector3(Math.cos(a) * 4.4, 0.35 + Math.sin(a) * 4.65, -2.55));
      innerRibbonPts.push(new THREE.Vector3(Math.cos(a) * 4.02, 0.35 + Math.sin(a) * 4.25, -2.35));
    }
    const ribbonOuter = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ribbonPts), 36, 0.16, 12, false),
      matWhitePaint
    );
    ribbonOuter.castShadow = true;
    ribbonOuter.receiveShadow = true;
    monGroup.add(ribbonOuter);

    const ribbonInner = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(innerRibbonPts), 32, 0.08, 10, false),
      matSteel
    );
    ribbonInner.castShadow = true;
    monGroup.add(ribbonInner);

    registerCollider(
      sx < 0 ? 'KTX Monument West' : 'KTX Monument East',
      sx - 5.9,
      sx + 5.9,
      mz - 5.2,
      mz + 5.2,
      true
    );
  }

  // ---------------------------------------------------------------------------
  // 6D. TWIN WOOD-SLAT WC PAVILIONS (WC-01 & WC-02 at X = ±26.2, Z = -83.5)
  // ---------------------------------------------------------------------------
  for (const sx of [-26.2, 26.2]) {
    const wz = -83.5;
    // Main dark charcoal architectural mass
    addBox(stageGroup, 10.8, 3.6, 6.8, sx, 1.95, wz, matGraniteDark);
    // Cantilevered overhanging roof canopy slab
    addBox(stageGroup, 11.8, 0.36, 7.8, sx, 3.92, wz + 0.4, matCharcoalMetal);
    // Warm recessed under-eave LED soffit trim
    addBox(stageGroup, 10.8, 0.06, 0.16, sx, 3.72, wz + 3.85, matSoffitWarm, {
      castShadow: false,
      receiveShadow: false
    });
    // Concrete entry apron step
    addBox(stageGroup, 11.2, 0.12, 1.2, sx, 0.28, wz + 3.9, matGraniteLight, {
      castShadow: false,
      receiveShadow: true
    });

    // Backlit wood-slat architectural front wall (wc_wood_albedo + wc_wood_emission)
    const wcFront = new THREE.Mesh(new THREE.PlaneGeometry(10.6, 3.5), matWcWood);
    wcFront.position.set(sx, 1.95, wz + 3.43);
    wcFront.castShadow = false;
    wcFront.receiveShadow = true;
    stageGroup.add(wcFront);

    // Subtle timber vertical framing mullions at edges
    for (const mx of [-5.32, 0.0, 5.32]) {
      addBox(stageGroup, 0.14, 3.56, 0.14, sx + mx, 1.95, wz + 3.45, matCharcoalMetal);
    }

    registerCollider(
      sx < 0 ? 'WC Pavilion West (WC-01)' : 'WC Pavilion East (WC-02)',
      sx - 5.6,
      sx + 5.6,
      wz - 3.6,
      wz + 3.7,
      true
    );
  }

  // ---------------------------------------------------------------------------
  // 6E. TWIN CANTILEVERED EV CHARGING STATIONS (EV-01 & EV-02 at X = ±32.5, Z = -73.0)
  // ---------------------------------------------------------------------------
  for (const sx of [-32.5, 32.5]) {
    const ez = -73.0;
    const sgn = Math.sign(sx); // -1 on West, +1 on East

    // 3 Rear structural steel columns placed OUTSIDE parking bays (per KS4 Rev 02)
    for (const dz of [-4.5, 0.0, 4.5]) {
      const colX = sx + sgn * 2.2;
      addCylinder(stageGroup, 0.11, 0.14, 3.2, colX, 1.75, ez + dz, matCharcoalMetal, { segs: 10 });
      addBox(stageGroup, 0.44, 0.22, 0.44, colX, 0.32, ez + dz, matGraniteDark);
      // Cantilevered steel roof rib reaching inward from rear column
      addBox(stageGroup, 4.6, 0.14, 0.14, sx, 3.20, ez + dz, matCharcoalMetal);
    }

    // Sleek white cantilevered Rockwool roof canopy + dark trim + rooftop solar strip
    addBox(stageGroup, 5.2, 0.22, 12.2, sx, 3.38, ez, matWhitePaint);
    addBox(stageGroup, 5.26, 0.08, 12.26, sx, 3.48, ez, matCharcoalMetal);
    addBox(stageGroup, 3.6, 0.06, 10.6, sx + sgn * 0.2, 3.53, ez, matSolarPanel);

    // 3 EV charging pedestals with glowing green indicator LED strips
    for (const dz of [-3.2, 0.0, 3.2]) {
      const px = sx + sgn * 1.8;
      addBox(stageGroup, 0.45, 1.50, 0.45, px, 0.96, ez + dz, matWhitePaint);
      addBox(stageGroup, 0.48, 0.10, 0.48, px, 1.72, ez + dz, matCharcoalMetal);
      // Glowing green status strip facing inward toward parking bay
      addBox(stageGroup, 0.06, 0.52, 0.24, sx + sgn * 1.55, 1.24, ez + dz, matEvGreen, {
        castShadow: false,
        receiveShadow: false
      });
    }

    // Subtle green EV parking bay striping on plaza surface
    for (const dz of [-4.8, -1.6, 1.6, 4.8]) {
      addBox(stageGroup, 4.4, 0.015, 0.10, sx - sgn * 0.2, 0.24, ez + dz, matEvGreen, {
        castShadow: false,
        receiveShadow: true
      });
    }

    registerCollider(
      sx < 0 ? 'EV Charging Station West (EV-01)' : 'EV Charging Station East (EV-02)',
      sx - 2.7,
      sx + 2.7,
      ez - 6.2,
      ez + 6.2,
      true
    );
  }

  // ---------------------------------------------------------------------------
  // 6F. EVENT PLAZA SPECTATOR STONE BENCHES (Z = -56.5, -52.5)
  // ---------------------------------------------------------------------------
  for (const bx of [-11.0, -6.5, 6.5, 11.0]) {
    for (const bz of [-56.5, -52.5]) {
      // Sculpted granite seat slab + recessed dark legs + warm teak top inlay
      addBox(stageGroup, 3.6, 0.22, 0.72, bx, 0.56, bz, matGraniteLight);
      addBox(stageGroup, 3.3, 0.05, 0.46, bx, 0.69, bz, matWarmWood);
      addBox(stageGroup, 0.42, 0.26, 0.54, bx - 1.25, 0.34, bz, matGraniteDark);
      addBox(stageGroup, 0.42, 0.26, 0.54, bx + 1.25, 0.34, bz, matGraniteDark);
    }
  }

  // ---------------------------------------------------------------------------
  // 6G. U-SHAPED 4-LANE RED TARTAN RUNNING TRACK (B = 4.8m wrapping both courts)
  // ---------------------------------------------------------------------------
  addGroundPlane(stageGroup, 4.8, 78.0, -31.2, 0.255, -8.0, matTartanStraight, 0.0); // West straight
  addGroundPlane(stageGroup, 4.8, 78.0, 31.2, 0.255, -8.0, matTartanStraight, 0.0);  // East straight
  addGroundPlane(stageGroup, 4.8, 67.2, 0.0, 0.258, 33.4, matTartanSouth, Math.PI / 2); // South straight

  // Crisp white granite track border curbing
  addBox(stageGroup, 0.16, 0.06, 82.8, -33.68, 0.26, -5.6, matWhitePaint, { castShadow: false });
  addBox(stageGroup, 0.16, 0.06, 82.8, 33.68, 0.26, -5.6, matWhitePaint, { castShadow: false });
  addBox(stageGroup, 67.5, 0.06, 0.16, 0.0, 0.26, 35.88, matWhitePaint, { castShadow: false });

  // ---------------------------------------------------------------------------
  // 6H. 50×29m BLUE ACRYLIC MULTI-SPORT COURT (Z = -29.0) + 2 BASKETBALL HOOPS
  // ---------------------------------------------------------------------------
  addGroundPlane(stageGroup, 50.0, 29.0, 0.0, 0.265, -29.0, matMulticourt);
  buildBasketballHoop(stageGroup, -22.8, -29.0, 1.0);
  buildBasketballHoop(stageGroup, 22.8, -29.0, -1.0);

  // ---------------------------------------------------------------------------
  // 6I. 50×29m FIFA STRIPED FOOTBALL FIELD (Z = +8.5) + 2 WHITE GOALS
  // ---------------------------------------------------------------------------
  addGroundPlane(stageGroup, 50.0, 29.0, 0.0, 0.265, 8.5, matFootballTurf);
  buildSoccerGoal(stageGroup, -22.8, 8.5, 5.2, 2.4, 1.6, 1.0);
  buildSoccerGoal(stageGroup, 22.8, 8.5, 5.2, 2.4, 1.6, -1.0);

  // ---------------------------------------------------------------------------
  // 6J. 8 STADIUM FLOODLIGHT MASTS (H = 14m) framing the sports courts
  // ---------------------------------------------------------------------------
  for (const fz of [-42.0, -14.0, 8.5, 28.0]) {
    for (const fx of [-36.5, 36.5]) {
      const inwardSign = fx < 0 ? 1 : -1;
      // Concrete pedestal footing + tapered galvanized steel mast
      addCylinder(stageGroup, 0.34, 0.42, 0.75, fx, 0.56, fz, matGraniteLight, { segs: 8 });
      addCylinder(stageGroup, 0.11, 0.22, 14.0, fx, 7.25, fz, matSteel, { segs: 10 });
      // Maintenance electrical cabinet near base
      addBox(stageGroup, 0.34, 0.72, 0.44, fx - inwardSign * 0.26, 1.35, fz, matGraniteDark);

      // Angled crossarm luminaire bank (4 high-output LED floodlights)
      const headGroup = new THREE.Group();
      headGroup.position.set(fx + inwardSign * 0.35, 14.25, fz);
      headGroup.rotation.z = inwardSign * 0.32;
      addBox(headGroup, 0.22, 0.65, 2.4, 0, 0, 0, matCharcoalMetal);
      for (const lz of [-0.84, -0.28, 0.28, 0.84]) {
        addBox(headGroup, 0.18, 0.42, 0.44, inwardSign * 0.12, 0, lz, matFloodLamp, {
          castShadow: false,
          receiveShadow: false
        });
      }
      stageGroup.add(headGroup);
    }
  }

  // 2 High-efficiency overhead sports floodlight PointLights (one per court, night-only)
  registerLight(stageGroup, 0.0, 13.5, -29.0, 0xf2f6ff, 145, 58, 1.38);
  registerLight(stageGroup, 0.0, 13.5, 8.5, 0xf2f6ff, 145, 58, 1.38);

  // ---------------------------------------------------------------------------
  // 7. SÂN ĐA NĂNG KHU B5 (46.3×40.6m at X = 102, Z = -76) — Always visible!
  // ---------------------------------------------------------------------------
  const b5Group = new THREE.Group();
  b5Group.name = 'SanDaNangKhuB5';
  group.add(b5Group);

  // Elevated concrete perimeter apron (46.3 × 40.6 m)
  addBox(b5Group, 46.3, 0.24, 40.6, 102.0, 0.12, -76.0, matSidewalkB5, {
    castShadow: false,
    receiveShadow: true
  });
  // Crisp blue/green acrylic multi-sport court (40 × 26 m)
  addGroundPlane(b5Group, 40.0, 26.0, 102.0, 0.26, -76.0, matMulticourt);
  // 2 detailed 3D basketball hoop stanchions
  buildBasketballHoop(b5Group, 84.0, -76.0, 1.0);
  buildBasketballHoop(b5Group, 120.0, -76.0, -1.0);

  // 4 corner court floodlight poles around Sân B5
  for (const bx of [80.8, 123.2]) {
    for (const bz of [-93.5, -58.5]) {
      const inX = bx < 102 ? 1 : -1;
      addCylinder(b5Group, 0.24, 0.30, 0.50, bx, 0.48, bz, matGraniteLight, { segs: 8 });
      addCylinder(b5Group, 0.09, 0.16, 10.5, bx, 5.45, bz, matSteel, { segs: 8 });
      addBox(b5Group, 0.22, 0.48, 1.35, bx + inX * 0.22, 10.75, bz, matCharcoalMetal);
      addBox(b5Group, 0.12, 0.36, 1.15, bx + inX * 0.36, 10.72, bz, matFloodLamp, {
        castShadow: false,
        receiveShadow: false
      });
    }
  }

  // Spectator stone benches along Sân B5 North & South aprons
  for (const bx of [94.0, 102.0, 110.0]) {
    for (const bz of [-92.5, -59.5]) {
      addBox(b5Group, 3.2, 0.20, 0.64, bx, 0.52, bz, matGraniteLight);
      addBox(b5Group, 0.36, 0.22, 0.48, bx - 1.1, 0.33, bz, matGraniteDark);
      addBox(b5Group, 0.36, 0.22, 0.48, bx + 1.1, 0.33, bz, matGraniteDark);
    }
  }

  // ---------------------------------------------------------------------------
  // 8. INTERACTIVE CONTROLLERS (setStageVisible & setNightLights)
  // ---------------------------------------------------------------------------
  let currentNightIntensity = 0;

  function applyLights() {
    const stageActive = stageGroup.visible;
    const t = Math.max(0, currentNightIntensity);
    for (const { light, maxIntensity } of dynamicLights) {
      const val = stageActive ? maxIntensity * t : 0;
      light.intensity = val;
      light.visible = val > 0.01;
    }
    for (const { mat, day, night } of emissiveControls) {
      mat.emissiveIntensity = day + (night - day) * t;
    }
  }

  function setStageVisible(visible) {
    const showStage = Boolean(visible);
    stageGroup.visible = showStage;
    rawFieldGroup.visible = !showStage;
    for (const col of stageColliders) {
      col.enabled = showStage;
    }
    applyLights();
  }

  function setNightLights(intensity) {
    currentNightIntensity = typeof intensity === 'number' && Number.isFinite(intensity) ? Math.max(0, intensity) : 0;
    applyLights();
  }

  // Initialize crisp Saigon daylight state
  setNightLights(0);

  return {
    group,
    colliders,
    setStageVisible,
    setNightLights
  };
}
