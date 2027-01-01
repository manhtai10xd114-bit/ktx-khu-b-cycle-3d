import * as THREE from 'three';

/**
 * Multi-layer 360° Parallax Scrolling Background tailored for KTX Khu B ĐHQG-HCM:
 *   Layer 0: Atmospheric Horizon Gradient Band (subtle depth wash)
 *   Layer 1: Drifting Clouds (wind-animated + slow camera yaw parallax: 0.06)
 *   Layer 2: Distant Mountains / Núi Châu Thới ridge (parallax: 0.16)
 *   Layer 3: Thủ Đức Skyline & Landmark 81 silhouette with lit windows at night (parallax: 0.30)
 *   Layer 4: Near Tropical Treeline silhouette (parallax: 0.54)
 *
 * Each layer is rendered onto a camera-centered cylinder with `depthWrite: false`,
 * `depthTest: true` (so real campus 3D buildings cleanly occlude it), and `fog: false`.
 */

const PALETTES = {
  day: {
    horizonWash: 'rgba(205, 228, 248, 0.34)',
    cloudTop: '#ffffff',
    cloudBottom: '#c9dcf0',
    cloudOutline: '#8fb1d4',
    mountainFar: '#7fa4c9',
    mountainHighlight: '#a1c0de',
    skylineMain: '#5d7c9e',
    skylineLight: '#84a3c2',
    skylineOutline: '#384e69',
    windowLit: '#d8eeff',
    treeFar: '#2f6e52',
    treeMid: '#3d8761',
    treeLight: '#59a675',
    treeOutline: '#1c4432'
  },
  sunset: {
    horizonWash: 'rgba(255, 160, 102, 0.32)',
    cloudTop: '#ffd1a1',
    cloudBottom: '#b06d80',
    cloudOutline: '#6b3e58',
    mountainFar: '#754d70',
    mountainHighlight: '#b06b79',
    skylineMain: '#47304f',
    skylineLight: '#7a4b68',
    skylineOutline: '#291a30',
    windowLit: '#ffd88a',
    treeFar: '#2e3345',
    treeMid: '#464152',
    treeLight: '#7a5256',
    treeOutline: '#1b1d29'
  },
  bluehour: {
    horizonWash: 'rgba(68, 100, 140, 0.36)',
    cloudTop: '#6b8ab5',
    cloudBottom: '#2d456b',
    cloudOutline: '#1b2d4a',
    mountainFar: '#294066',
    mountainHighlight: '#3f5f8c',
    skylineMain: '#1b2c4a',
    skylineLight: '#2c446b',
    skylineOutline: '#0f1b30',
    windowLit: '#ffd573',
    treeFar: '#122636',
    treeMid: '#1a3647',
    treeLight: '#2a4d60',
    treeOutline: '#09141d'
  },
  night: {
    horizonWash: 'rgba(18, 34, 66, 0.42)',
    cloudTop: '#243a63',
    cloudBottom: '#0f1b33',
    cloudOutline: '#091124',
    mountainFar: '#12203b',
    mountainHighlight: '#1e3357',
    skylineMain: '#0c162b',
    skylineLight: '#182947',
    skylineOutline: '#050a14',
    windowLit: '#ffe18f',
    treeFar: '#0a1924',
    treeMid: '#102430',
    treeLight: '#1a3642',
    treeOutline: '#040b10'
  }
};

function seededRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function drawSkyWash(ctx, w, h, pal, style) {
  ctx.clearRect(0, 0, w, h);
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0.0, 'rgba(255,255,255,0)');
  grad.addColorStop(0.45, pal.horizonWash);
  grad.addColorStop(1.0, pal.horizonWash);
  ctx.fillStyle = grad;
  if (style === 'pixel') {
    // Stepped atmospheric horizon bands for pixel art
    const bands = 6;
    for (let i = 0; i < bands; i++) {
      const a = (i / (bands - 1)) * 0.36;
      ctx.fillStyle = pal.horizonWash.replace(/[\d.]+\)$/, `${a.toFixed(2)})`);
      ctx.fillRect(0, Math.floor((h * i) / bands), w, Math.ceil(h / bands) + 1);
    }
  } else {
    ctx.fillRect(0, 0, w, h);
  }
}

function drawClouds(ctx, w, h, pal, style) {
  ctx.clearRect(0, 0, w, h);
  const rng = seededRng(1024);
  const count = 16;

  for (let i = 0; i < count; i++) {
    const cx = (i / count) * w + (rng() - 0.5) * (w / count) * 0.55;
    const cy = h * (0.22 + rng() * 0.36);
    const cw = 72 + rng() * 110;
    const ch = 22 + rng() * 28;

    const drawOne = (ox) => {
      if (style === 'pixel') {
        const px = 8;
        const bx = Math.round((cx + ox) / px) * px;
        const by = Math.round(cy / px) * px;
        const bw = Math.round(cw / px) * px;
        const bh = Math.round(ch / px) * px;
        ctx.fillStyle = pal.cloudBottom;
        ctx.fillRect(bx - bw / 2, by, bw, bh * 0.65);
        ctx.fillStyle = pal.cloudTop;
        ctx.fillRect(bx - bw * 0.36, by - bh * 0.45, bw * 0.72, bh * 0.58);
        ctx.fillRect(bx - bw * 0.2, by - bh * 0.85, bw * 0.4, bh * 0.42);
      } else if (style === 'vector') {
        // Minimalist geometric pill clouds
        ctx.fillStyle = pal.cloudTop;
        ctx.beginPath();
        ctx.roundRect(cx + ox - cw * 0.5, cy - ch * 0.32, cw, ch * 0.64, ch * 0.32);
        ctx.fill();
        ctx.fillStyle = pal.cloudBottom;
        ctx.beginPath();
        ctx.roundRect(cx + ox - cw * 0.45, cy + ch * 0.04, cw * 0.9, ch * 0.28, ch * 0.14);
        ctx.fill();
      } else {
        // Cel-shaded fluffy clouds: draw clean overlapping filled puffs with NO internal stroke rings
        ctx.save();
        ctx.fillStyle = pal.cloudBottom;
        ctx.beginPath();
        ctx.arc(cx + ox - cw * 0.28, cy + ch * 0.12, ch * 0.56, 0, Math.PI * 2);
        ctx.arc(cx + ox - cw * 0.02, cy - ch * 0.08, ch * 0.72, 0, Math.PI * 2);
        ctx.arc(cx + ox + cw * 0.26, cy + ch * 0.12, ch * 0.54, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(cx + ox - cw * 0.30, cy + ch * 0.12, cw * 0.58, ch * 0.52);

        // Bright lit top puffs shifted slightly up
        ctx.fillStyle = pal.cloudTop;
        ctx.beginPath();
        ctx.arc(cx + ox - cw * 0.28, cy + ch * 0.02, ch * 0.50, 0, Math.PI * 2);
        ctx.arc(cx + ox - cw * 0.02, cy - ch * 0.18, ch * 0.66, 0, Math.PI * 2);
        ctx.arc(cx + ox + cw * 0.26, cy + ch * 0.02, ch * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    drawOne(0);
    if (cx - cw < 0) drawOne(w);
    if (cx + cw > w) drawOne(-w);
  }
}

function drawMountains(ctx, w, h, pal, style) {
  ctx.clearRect(0, 0, w, h);
  const rng = seededRng(2048);
  const peaks = 18;
  const pts = [];

  for (let i = 0; i < peaks; i++) {
    const x = (i / peaks) * w;
    const ridgeH = 0.28 + rng() * 0.32;
    pts.push({ x, y: h * (1.0 - ridgeH) });
  }
  pts.push({ x: w, y: pts[0].y });

  if (style === 'pixel') {
    const step = 12;
    ctx.fillStyle = pal.mountainFar;
    for (let x = 0; x < w; x += step) {
      const t = (x / w) * peaks;
      const i0 = Math.floor(t) % peaks;
      const i1 = (i0 + 1) % peaks;
      const f = t - Math.floor(t);
      const y = pts[i0].y * (1 - f) + pts[i1].y * f;
      const py = Math.round(y / step) * step;
      ctx.fillRect(x, py, step, h - py);
      ctx.fillStyle = pal.mountainHighlight;
      ctx.fillRect(x, py, step, step);
      ctx.fillStyle = pal.mountainFar;
    }
    return;
  }

  ctx.beginPath();
  ctx.moveTo(0, h);
  ctx.lineTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1];
    const curr = pts[i];
    if (style === 'vector') {
      // Crisp geometric mountain facets
      ctx.lineTo(curr.x, curr.y);
    } else {
      const mx = (prev.x + curr.x) * 0.5;
      const my = (prev.y + curr.y) * 0.5;
      ctx.quadraticCurveTo(prev.x, prev.y, mx, my);
    }
  }
  ctx.lineTo(w, pts[0].y);
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fillStyle = pal.mountainFar;
  ctx.fill();

  // Lit rim / secondary ridge highlight
  ctx.strokeStyle = pal.mountainHighlight;
  ctx.lineWidth = style === 'cel' ? 3 : 2;
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1];
    const curr = pts[i];
    if (style === 'vector') ctx.lineTo(curr.x, curr.y);
    else ctx.quadraticCurveTo(prev.x, prev.y, (prev.x + curr.x) * 0.5, (prev.y + curr.y) * 0.5);
  }
  ctx.stroke();
}

function drawSkyline(ctx, w, h, pal, style, isNight) {
  ctx.clearRect(0, 0, w, h);
  const rng = seededRng(4096);
  const count = 44;
  let x = 0;

  // Include a subtle Landmark 81 spire silhouette near 18% around the horizon
  const landmarkIdx = 9;

  for (let i = 0; i < count; i++) {
    const bw = Math.round(28 + rng() * 44);
    const isLandmark = i === landmarkIdx;
    const bh = isLandmark
      ? Math.round(h * 0.78)
      : Math.round(h * (0.20 + rng() * 0.34));
    const bx = Math.round(x);
    const by = h - bh;

    if (isLandmark) {
      // Iconic bundled-tube tapered Landmark 81 silhouette
      const segs = 5;
      for (let s = 0; s < segs; s++) {
        const sw = bw * (1 - s * 0.16);
        const sh = bh * (0.45 + s * 0.14);
        ctx.fillStyle = s % 2 === 0 ? pal.skylineMain : pal.skylineLight;
        ctx.fillRect(bx + (bw - sw) * 0.5, h - sh, sw, sh);
      }
      // Spire
      ctx.fillStyle = pal.skylineLight;
      ctx.fillRect(bx + bw * 0.48, by - 22, 3, 24);
      if (isNight) {
        ctx.fillStyle = '#ff6b6b';
        ctx.fillRect(bx + bw * 0.47, by - 26, 5, 5);
      }
    } else {
      ctx.fillStyle = i % 2 === 0 ? pal.skylineMain : pal.skylineLight;
      ctx.fillRect(bx, by, bw, bh);
      // Slight sunlit side facet for depth
      ctx.fillStyle = pal.skylineLight;
      ctx.globalAlpha = 0.28;
      ctx.fillRect(bx + bw * 0.72, by, bw * 0.28, bh);
      ctx.globalAlpha = 1.0;
    }

    if (style === 'cel' && !isLandmark) {
      ctx.strokeStyle = pal.skylineOutline;
      ctx.lineWidth = 2;
      ctx.strokeRect(bx, by, bw, bh);
    }

    // Lit windows at dusk / bluehour / night (or subtle daylight glass glints)
    const winAlpha = isNight ? 0.85 : 0.24;
    ctx.fillStyle = pal.windowLit;
    ctx.globalAlpha = winAlpha;
    const cols = Math.max(2, Math.floor(bw / 11));
    const rows = Math.max(2, Math.floor(bh / 14));
    for (let r = 1; r < rows - 1; r++) {
      for (let c = 0; c < cols; c++) {
        if (rng() > (isNight ? 0.48 : 0.72)) continue;
        const wx = bx + 4 + c * 9;
        const wy = by + 6 + r * 12;
        if (wx + 5 < bx + bw) {
          ctx.fillRect(wx, wy, 4, 6);
        }
      }
    }
    ctx.globalAlpha = 1.0;

    x += bw + Math.round(rng() * 14);
    if (x > w) break;
  }
}

function drawTreeline(ctx, w, h, pal, style) {
  ctx.clearRect(0, 0, w, h);
  const rng = seededRng(8192);
  const count = 64;

  // Solid base lawn skirt along horizon bottom
  ctx.fillStyle = pal.treeFar;
  ctx.fillRect(0, h * 0.78, w, h * 0.22);

  for (let i = 0; i < count; i++) {
    const cx = (i / count) * w + (rng() - 0.5) * 18;
    const rad = 18 + rng() * 24;
    const cy = h * 0.78 - rad * (0.28 + rng() * 0.35);

    const drawBush = (ox) => {
      if (style === 'pixel') {
        const px = 6;
        const x = Math.round((cx + ox) / px) * px;
        const y = Math.round(cy / px) * px;
        const r = Math.round(rad / px) * px;
        ctx.fillStyle = pal.treeFar;
        ctx.fillRect(x - r, y, r * 2, h - y);
        ctx.fillStyle = pal.treeMid;
        ctx.fillRect(x - r * 0.8, y - r * 0.5, r * 1.6, r * 0.9);
        ctx.fillStyle = pal.treeLight;
        ctx.fillRect(x - r * 0.45, y - r * 0.7, r * 0.9, r * 0.4);
      } else {
        ctx.beginPath();
        ctx.arc(cx + ox, cy, rad, Math.PI, Math.PI * 2);
        ctx.lineTo(cx + ox + rad, h);
        ctx.lineTo(cx + ox - rad, h);
        ctx.closePath();
        ctx.fillStyle = i % 3 === 0 ? pal.treeFar : pal.treeMid;
        ctx.fill();
        // Top highlight crescent
        ctx.beginPath();
        ctx.arc(cx + ox - rad * 0.14, cy - rad * 0.08, rad * 0.74, Math.PI * 1.12, Math.PI * 1.88);
        ctx.strokeStyle = pal.treeLight;
        ctx.lineWidth = style === 'cel' ? 4 : 3;
        ctx.stroke();

        if (style === 'cel') {
          ctx.beginPath();
          ctx.arc(cx + ox, cy, rad, Math.PI, Math.PI * 2);
          ctx.strokeStyle = pal.treeOutline;
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      }
    };

    drawBush(0);
    if (cx - rad < 0) drawBush(w);
    if (cx + rad > w) drawBush(-w);
  }
}

function makeCanvasTexture(w, h) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return { canvas, ctx, tex };
}

/**
 * Builds the 5-layer camera-centered Parallax Scrolling Background.
 */
export function createParallaxBackground(scene) {
  const group = new THREE.Group();
  group.name = 'ParallaxBackgroundGroup';
  group.userData.noStyleSwap = true;
  scene.add(group);

  const layers = [
    {
      name: 'ParallaxLayer_SkyWash',
      radius: 890,
      height: 360,
      yOffset: 100,
      texW: 512,
      texH: 192,
      repeatX: 2,
      yawFactor: 0.0,
      posFactor: 0.0,
      driftSpeed: 0.0,
      renderOrder: -980,
      draw: (ctx, w, h, pal, style) => drawSkyWash(ctx, w, h, pal, style)
    },
    {
      name: 'ParallaxLayer_Clouds',
      radius: 830,
      height: 220,
      yOffset: 175,
      texW: 1024,
      texH: 192,
      repeatX: 2,
      yawFactor: 0.06,
      posFactor: 0.00008,
      driftSpeed: 0.0085,
      renderOrder: -970,
      draw: (ctx, w, h, pal, style) => drawClouds(ctx, w, h, pal, style)
    },
    {
      name: 'ParallaxLayer_Mountains',
      radius: 760,
      height: 155,
      yOffset: 64,
      texW: 1024,
      texH: 192,
      repeatX: 2,
      yawFactor: 0.16,
      posFactor: 0.00018,
      driftSpeed: 0.0,
      renderOrder: -960,
      draw: (ctx, w, h, pal, style) => drawMountains(ctx, w, h, pal, style)
    },
    {
      name: 'ParallaxLayer_Skyline',
      radius: 690,
      height: 135,
      yOffset: 54,
      texW: 1024,
      texH: 192,
      repeatX: 2,
      yawFactor: 0.30,
      posFactor: 0.00038,
      driftSpeed: 0.0,
      renderOrder: -950,
      draw: (ctx, w, h, pal, style, isNight) => drawSkyline(ctx, w, h, pal, style, isNight)
    },
    {
      name: 'ParallaxLayer_Treeline',
      radius: 625,
      height: 78,
      yOffset: 24,
      texW: 1024,
      texH: 128,
      repeatX: 3,
      yawFactor: 0.54,
      posFactor: 0.00068,
      driftSpeed: 0.0,
      renderOrder: -940,
      draw: (ctx, w, h, pal, style) => drawTreeline(ctx, w, h, pal, style)
    }
  ];

  const built = layers.map((cfg) => {
    const { canvas, ctx, tex } = makeCanvasTexture(cfg.texW, cfg.texH);
    tex.repeat.set(cfg.repeatX, 1);

    const geo = new THREE.CylinderGeometry(cfg.radius, cfg.radius, cfg.height, 48, 1, true);
    const mat = new THREE.MeshBasicMaterial({
      map: tex,
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      fog: false
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.name = cfg.name;
    mesh.userData.noStyleSwap = true;
    mesh.frustumCulled = false;
    mesh.renderOrder = cfg.renderOrder;
    group.add(mesh);

    return { cfg, canvas, ctx, tex, mesh };
  });

  let currentTime = 'day';
  let currentStyle = 'cel';
  let visible = true;

  function repaintAll() {
    const pal = PALETTES[currentTime] || PALETTES.day;
    const isNight = currentTime === 'night' || currentTime === 'bluehour';
    const isPixel = currentStyle === 'pixel';

    for (const item of built) {
      item.drawStyle = currentStyle;
      item.cfg.draw(item.ctx, item.cfg.texW, item.cfg.texH, pal, currentStyle, isNight);
      item.tex.minFilter = isPixel ? THREE.NearestFilter : THREE.LinearMipmapLinearFilter;
      item.tex.magFilter = isPixel ? THREE.NearestFilter : THREE.LinearFilter;
      item.tex.generateMipmaps = !isPixel;
      item.tex.needsUpdate = true;
    }
  }

  function setTimeOfDay(mode) {
    currentTime = PALETTES[mode] ? mode : 'day';
    repaintAll();
  }

  function setStyle(style) {
    currentStyle = style;
    // Show multi-layer stylized parallax in Cel, Pixel, Vector (and subtle in real)
    visible = true;
    group.visible = visible;
    for (const item of built) {
      // In 'real' photoreal mode, keep drifting clouds & sky wash subtle so 3D horizon rings lead
      if (style === 'real') {
        item.mesh.visible = item.cfg.name === 'ParallaxLayer_Clouds' || item.cfg.name === 'ParallaxLayer_Mountains';
        item.mesh.material.opacity = 0.25;
      } else {
        item.mesh.visible = true;
        item.mesh.material.opacity = 1.0;
      }
    }
    repaintAll();
  }

  const fwd = new THREE.Vector3();
  function update(elapsed, camera) {
    if (!visible || !camera) return;
    // Center cylinders on camera XZ so they never clip near campus buildings
    camera.getWorldDirection(fwd);
    const camYaw = Math.atan2(fwd.x, fwd.z);
    const normYaw = camYaw / (Math.PI * 2);

    for (const item of built) {
      item.mesh.position.set(camera.position.x, item.cfg.yOffset, camera.position.z);
      const drift = item.cfg.driftSpeed * elapsed;
      const posShift = (camera.position.x * 0.7 + camera.position.z * 0.3) * item.cfg.posFactor;
      item.tex.offset.x = (normYaw * item.cfg.yawFactor * item.cfg.repeatX + drift + posShift) % 1;
    }
  }

  repaintAll();

  return {
    group,
    setTimeOfDay,
    setStyle,
    update,
    dispose: () => {
      for (const item of built) {
        item.mesh.geometry.dispose();
        item.mesh.material.dispose();
        item.tex.dispose();
      }
      scene.remove(group);
    }
  };
}
