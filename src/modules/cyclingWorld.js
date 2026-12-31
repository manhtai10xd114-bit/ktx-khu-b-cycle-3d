import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  BIKE_STATIONS,
  LANDMARK_PRESETS,
  ROAD_CORRIDORS,
  modelUrl,
  getBridgeY,
  getBridgeHalfWidth
} from './config.js';

const DOCK_INTERACT_RADIUS = 8.5;
const BIKE_WHEEL_RADIUS = 0.34;
const BIKE_COLLISION_RADIUS = 0.72;
const WORLD_BOUNDS = { xMin: -192, xMax: 192, zMin: -396, zMax: 162 };

// ---------------------------------------------------------------------------
// Utility helpers
// ---------------------------------------------------------------------------

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function shortestAngleDiff(from, to) {
  let diff = ((to - from + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return diff;
}

function isKeyPressed(keys, codes) {
  if (!keys) return false;
  if (keys instanceof Set) {
    for (let i = 0; i < codes.length; i++) {
      if (keys.has(codes[i])) return true;
    }
    return false;
  }
  if (keys instanceof Map) {
    for (let i = 0; i < codes.length; i++) {
      if (keys.get(codes[i])) return true;
    }
    return false;
  }
  for (let i = 0; i < codes.length; i++) {
    if (keys[codes[i]]) return true;
  }
  return false;
}

/**
 * Normalizes any AABB collider object into { minX, maxX, minZ, maxZ }.
 * Supports { minX, maxX, minZ, maxZ }, { xMin, xMax, zMin, zMax },
 * THREE.Box3 ({ min, max }), and center/half-extent variants.
 */
function extractAABB(c) {
  if (!c) return null;
  if (typeof c.minX === 'number' && typeof c.maxX === 'number') {
    return { minX: c.minX, maxX: c.maxX, minZ: c.minZ, maxZ: c.maxZ };
  }
  if (typeof c.xMin === 'number' && typeof c.xMax === 'number') {
    return { minX: c.xMin, maxX: c.xMax, minZ: c.zMin, maxZ: c.zMax };
  }
  if (c.min && c.max && typeof c.min.x === 'number') {
    return { minX: c.min.x, maxX: c.max.x, minZ: c.min.z, maxZ: c.max.z };
  }
  if (typeof c.x === 'number' && typeof c.z === 'number') {
    const hx = typeof c.hx === 'number' ? c.hx : (typeof c.w === 'number' ? c.w * 0.5 : 0);
    const hz = typeof c.hz === 'number' ? c.hz : (typeof c.d === 'number' ? c.d * 0.5 : 0);
    if (hx > 0 && hz > 0) {
      return { minX: c.x - hx, maxX: c.x + hx, minZ: c.z - hz, maxZ: c.z + hz };
    }
  }
  if (typeof c.cx === 'number' && typeof c.cz === 'number') {
    const hx = typeof c.hw === 'number' ? c.hw : (typeof c.w === 'number' ? c.w * 0.5 : 0);
    const hz = typeof c.hd === 'number' ? c.hd : (typeof c.d === 'number' ? c.d * 0.5 : 0);
    if (hx > 0 && hz > 0) {
      return { minX: c.cx - hx, maxX: c.cx + hx, minZ: c.cz - hz, maxZ: c.cz + hz };
    }
  }
  return null;
}

function overlapsRoadCorridor(minX, maxX, minZ, maxZ) {
  for (let i = 0; i < ROAD_CORRIDORS.length; i++) {
    const r = ROAD_CORRIDORS[i];
    if (maxX > r.xMin && minX < r.xMax && maxZ > r.zMin && minZ < r.zMax) {
      return true;
    }
  }
  return false;
}

/**
 * Smooth ground elevation matching Hồ Bán Nguyệt pedestrian/cycling arch bridge
 * (`getBridgeY` & `getBridgeHalfWidth` from config.js) and flat Y=0 elsewhere.
 */
function sampleRideGroundY(x, z) {
  const dz = Math.abs(z + 324.0);
  if (dz > 32.0) return 0.0;
  const hw = getBridgeHalfWidth(z) + 0.35;
  if (Math.abs(x) > hw) return 0.0;
  if (dz <= 28.0) {
    return getBridgeY(z);
  }
  const rampT = 1.0 - (dz - 28.0) / 4.0;
  const smooth = rampT * rampT * (3.0 - 2.0 * rampT);
  return getBridgeY(z) * smooth;
}

/**
 * Helper to create a smooth cylindrical strut/tube between two 3D points.
 */
function createTubeMesh(p1, p2, radius, material, radialSegments = 10) {
  const dir = new THREE.Vector3().subVectors(p2, p1);
  const len = dir.length();
  const geo = new THREE.CylinderGeometry(radius, radius, len, radialSegments, 1, false);
  const mesh = new THREE.Mesh(geo, material);
  mesh.position.addVectors(p1, p2).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/**
 * Builds a sleek rounded-corner horizontal polyline path with quadratic arcs
 * for smooth campus shuttle & traffic loops strictly inside ROAD_CORRIDORS.
 */
function buildRoundedLoopPath(waypoints, cornerRadius = 6.5) {
  const pts = [];
  const n = waypoints.length;
  for (let i = 0; i < n; i++) {
    const prev = waypoints[(i - 1 + n) % n];
    const curr = waypoints[i];
    const next = waypoints[(i + 1) % n];

    const vIn = new THREE.Vector2(curr[0] - prev[0], curr[1] - prev[1]);
    const vOut = new THREE.Vector2(next[0] - curr[0], next[1] - curr[1]);
    const lenIn = vIn.length();
    const lenOut = vOut.length();
    const r = Math.min(cornerRadius, lenIn * 0.35, lenOut * 0.35);

    vIn.normalize();
    vOut.normalize();

    const pStart = new THREE.Vector2(curr[0] - vIn.x * r, curr[1] - vIn.y * r);
    const pCtrl = new THREE.Vector2(curr[0], curr[1]);
    const pEnd = new THREE.Vector2(curr[0] + vOut.x * r, curr[1] + vOut.y * r);

    const steps = 6;
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const omt = 1 - t;
      const x = omt * omt * pStart.x + 2 * omt * t * pCtrl.x + t * t * pEnd.x;
      const z = omt * omt * pStart.y + 2 * omt * t * pCtrl.y + t * t * pEnd.y;
      pts.push(new THREE.Vector2(x, z));
    }
  }

  const segLengths = [];
  let totalLength = 0;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    const d = a.distanceTo(b);
    segLengths.push(d);
    totalLength += d;
  }

  return { pts, segLengths, totalLength };
}

function sampleLoopPath(loop, dist) {
  const { pts, segLengths, totalLength } = loop;
  let d = ((dist % totalLength) + totalLength) % totalLength;
  for (let i = 0; i < pts.length; i++) {
    const segLen = segLengths[i];
    if (d <= segLen || i === pts.length - 1) {
      const a = pts[i];
      const b = pts[(i + 1) % pts.length];
      const t = segLen > 1e-5 ? d / segLen : 0;
      const x = lerp(a.x, b.x, t);
      const z = lerp(a.y, b.y, t);
      const dx = b.x - a.x;
      const dz = b.y - a.y;
      const yaw = Math.atan2(-dx, -dz); // local -Z is forward
      return { x, z, yaw, dirX: dx / (segLen || 1), dirZ: dz / (segLen || 1) };
    }
    d -= segLen;
  }
  return { x: pts[0].x, z: pts[0].y, yaw: 0, dirX: 0, dirZ: -1 };
}

// ---------------------------------------------------------------------------
// Procedural Canvas Textures (Kiosk Signs & Bus LED Destination Boards)
// ---------------------------------------------------------------------------

function createStationKioskTexture(station, allStations) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  // Background metallic dark-slate panel
  const bgGrad = ctx.createLinearGradient(0, 0, 0, 1024);
  bgGrad.addColorStop(0, '#0b1e33');
  bgGrad.addColorStop(0.24, '#0f2942');
  bgGrad.addColorStop(1, '#091827');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 512, 1024);

  // Header brand banner
  const headGrad = ctx.createLinearGradient(0, 0, 512, 195);
  headGrad.addColorStop(0, '#00a8e8');
  headGrad.addColorStop(1, '#0068a8');
  ctx.fillStyle = headGrad;
  ctx.fillRect(16, 16, 480, 180);

  // Decorative accent stripe
  ctx.fillStyle = '#ff7a1a';
  ctx.fillRect(16, 196, 480, 10);

  // Header text
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 26px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('KTX KHU B · ĐHQG-HCM', 36, 60);

  ctx.fillStyle = '#d9f4ff';
  ctx.font = '600 22px "Segoe UI", Arial, sans-serif';
  ctx.fillText('TRẠM XE ĐẠP CÔNG CỘNG', 36, 94);

  // Large Station ID badge
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.roundRect(36, 114, 152, 64, 12);
  ctx.fill();
  ctx.fillStyle = '#0068a8';
  ctx.font = '900 42px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(station.id, 112, 161);

  // Dock count pill
  ctx.fillStyle = 'rgba(0, 20, 42, 0.35)';
  ctx.beginPath();
  ctx.roundRect(204, 118, 272, 56, 12);
  ctx.fill();
  ctx.fillStyle = '#8ef9c3';
  ctx.font = 'bold 22px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`${station.docks} KHÓA · MIỄN PHÍ SV`, 340, 153);

  // Station Vietnamese title card
  ctx.fillStyle = '#122f4b';
  ctx.beginPath();
  ctx.roundRect(24, 224, 464, 92, 14);
  ctx.fill();
  ctx.strokeStyle = '#256fa3';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 24px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'center';
  const cleanTitle = station.name.replace(/^Trạm \d+\s*·\s*/, '');
  ctx.fillText(cleanTitle, 256, 265);
  ctx.fillStyle = '#7dd3fc';
  ctx.font = '600 18px "Segoe UI", Arial, sans-serif';
  ctx.fillText(`MÃ TRẠM ${station.id}  •  MỞ CỬA 24/7`, 256, 298);

  // Campus schematic map container
  const mapX = 28;
  const mapY = 336;
  const mapW = 456;
  const mapH = 446;
  ctx.fillStyle = '#071726';
  ctx.beginPath();
  ctx.roundRect(mapX, mapY, mapW, mapH, 16);
  ctx.fill();
  ctx.strokeStyle = '#1e5078';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Map coordinate mapper (X in [-90, 90], Z in [-330, 145])
  const toMapX = (wx) => mapX + mapW * 0.5 + (wx / 190) * (mapW - 60);
  const toMapY = (wz) => mapY + 34 + ((wz + 325) / 475) * (mapH - 68);

  // Draw road corridors on schematic map
  ctx.strokeStyle = '#1f4d73';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  // West & East Avenues
  ctx.beginPath();
  ctx.moveTo(toMapX(-58), toMapY(-290));
  ctx.lineTo(toMapX(-58), toMapY(136));
  ctx.moveTo(toMapX(58), toMapY(-290));
  ctx.lineTo(toMapX(58), toMapY(136));
  // Cross streets
  [-250, -130, 76, 136].forEach((cz) => {
    ctx.moveTo(toMapX(-88), toMapY(cz));
    ctx.lineTo(toMapX(88), toMapY(cz));
  });
  ctx.stroke();

  // Highlight Công viên Cột Cờ circle & Hồ Bán Nguyệt crescent
  ctx.fillStyle = 'rgba(34, 197, 94, 0.25)';
  ctx.beginPath();
  ctx.arc(toMapX(0), toMapY(-190), 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#4ade80';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = 'rgba(14, 165, 233, 0.35)';
  ctx.beginPath();
  ctx.ellipse(toMapX(0), toMapY(-312), 44, 16, 0, 0, Math.PI * 2);
  ctx.fill();

  // Sports field rectangle
  ctx.fillStyle = 'rgba(22, 163, 74, 0.22)';
  ctx.fillRect(toMapX(-32), toMapY(-90), toMapX(32) - toMapX(-32), toMapY(28) - toMapY(-90));
  ctx.strokeStyle = 'rgba(248, 113, 113, 0.65)';
  ctx.lineWidth = 2;
  ctx.strokeRect(toMapX(-32), toMapY(-90), toMapX(32) - toMapX(-32), toMapY(28) - toMapY(-90));

  // Map labels
  ctx.fillStyle = '#94a3b8';
  ctx.font = 'bold 13px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('HỒ BÁN NGUYỆT', toMapX(0), toMapY(-310) + 4);
  ctx.fillText('CV CỘT CỜ', toMapX(0), toMapY(-186));
  ctx.fillText('KHU THỂ THAO', toMapX(0), toMapY(-30));
  ctx.fillText('CỔNG CHÍNH', toMapX(0), toMapY(122));

  // Plot all 10 stations on the schematic map
  allStations.forEach((st) => {
    const sx = toMapX(st.x);
    const sy = toMapY(st.z);
    const isSelf = st.id === station.id;

    if (isSelf) {
      ctx.fillStyle = 'rgba(255, 138, 0, 0.28)';
      ctx.beginPath();
      ctx.arc(sx, sy, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ff9f1c';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(sx, sy, 14, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.fillStyle = isSelf ? '#ff7a1a' : '#00d4ff';
    ctx.beginPath();
    ctx.arc(sx, sy, isSelf ? 8 : 5.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = isSelf ? '#fff3c4' : '#cbd5e1';
    ctx.font = isSelf ? 'bold 14px "Segoe UI", Arial, sans-serif' : '600 11px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = sx < mapX + mapW * 0.5 ? 'right' : 'left';
    const labelOffset = sx < mapX + mapW * 0.5 ? -11 : 11;
    ctx.fillText(st.id, sx + labelOffset, sy + 4);
  });

  // Footer QR + Instructions panel
  ctx.fillStyle = '#0f2c46';
  ctx.beginPath();
  ctx.roundRect(24, 804, 464, 194, 16);
  ctx.fill();
  ctx.strokeStyle = '#00a8e8';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Crisp procedural QR block
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.roundRect(42, 824, 148, 148, 10);
  ctx.fill();

  const qrSize = 11;
  const cell = 11;
  const qx0 = 56;
  const qy0 = 838;
  ctx.fillStyle = '#081826';
  const seed = parseInt(station.id.replace(/\D/g, ''), 10) || 1;
  for (let r = 0; r < qrSize; r++) {
    for (let c = 0; c < qrSize; c++) {
      const inCorner =
        (r < 3 && c < 3) ||
        (r < 3 && c >= qrSize - 3) ||
        (r >= qrSize - 3 && c < 3);
      const hash = ((r * 17 + c * 31 + seed * 13) ^ (r * c + 7)) % 5;
      if (inCorner || hash < 2) {
        ctx.fillRect(qx0 + c * cell, qy0 + r * cell, cell - 1, cell - 1);
      }
    }
  }

  ctx.textAlign = 'left';
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 21px "Segoe UI", Arial, sans-serif';
  ctx.fillText('HƯỚNG DẪN MƯỢN / TRẢ', 210, 858);

  ctx.fillStyle = '#e2e8f0';
  ctx.font = '600 18px "Segoe UI", Arial, sans-serif';
  ctx.fillText('1. Đạp vào vùng trạm ≤ 8.5m', 210, 894);
  ctx.fillText('2. Nhấn phím [E] để Check-in', 210, 924);
  ctx.fillText('3. Nhận trạm đích mới 1–10', 210, 954);

  ctx.fillStyle = '#4ade80';
  ctx.font = 'bold 17px "Segoe UI", Arial, sans-serif';
  ctx.fillText('● ĐÈN XANH: TRẠM SẴN SÀNG', 210, 984);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 16;
  tex.needsUpdate = true;
  return tex;
}

function createBusDestinationTexture(routeLabel) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#071018';
  ctx.fillRect(0, 0, 512, 96);
  ctx.fillStyle = '#34d399';
  ctx.font = 'bold 34px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(routeLabel, 256, 44);
  ctx.fillStyle = '#fde047';
  ctx.font = 'bold 22px "Segoe UI", Arial, sans-serif';
  ctx.fillText('XE BUÝT ĐIỆN XANH · ĐHQG-HCM', 256, 78);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 16;
  tex.needsUpdate = true;
  return tex;
}

// ---------------------------------------------------------------------------
// Detailed 3D Public Bicycle Builder (Rideable & Parked Shared Design)
// ---------------------------------------------------------------------------

function createSharedBikeMaterials() {
  return {
    tire: new THREE.MeshStandardMaterial({ color: 0x181b20, roughness: 0.86, metalness: 0.05 }),
    rim: new THREE.MeshStandardMaterial({ color: 0xd5dde5, roughness: 0.24, metalness: 0.86 }),
    spoke: new THREE.MeshStandardMaterial({ color: 0xc2ccd6, roughness: 0.28, metalness: 0.9 }),
    chrome: new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.18, metalness: 0.92 }),
    darkSteel: new THREE.MeshStandardMaterial({ color: 0x26313c, roughness: 0.42, metalness: 0.72 }),
    saddle: new THREE.MeshStandardMaterial({ color: 0x1e2126, roughness: 0.74, metalness: 0.08 }),
    grip: new THREE.MeshStandardMaterial({ color: 0x1c2026, roughness: 0.9, metalness: 0.02 }),
    reflector: new THREE.MeshStandardMaterial({
      color: 0xff8c1a,
      emissive: 0xff5500,
      emissiveIntensity: 0.25,
      roughness: 0.25,
      metalness: 0.1
    }),
    frameCyan: new THREE.MeshStandardMaterial({ color: 0x00a8e8, roughness: 0.24, metalness: 0.42 }),
    frameOrange: new THREE.MeshStandardMaterial({ color: 0xff6b2b, roughness: 0.26, metalness: 0.38 }),
    basket: new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.48, metalness: 0.65 }),
    headlightOn: new THREE.MeshStandardMaterial({
      color: 0xfff8e1,
      emissive: 0xffe4a0,
      emissiveIntensity: 0.9,
      roughness: 0.15,
      metalness: 0.1
    }),
    taillightOn: new THREE.MeshStandardMaterial({
      color: 0xff2a38,
      emissive: 0xff1624,
      emissiveIntensity: 0.85,
      roughness: 0.2,
      metalness: 0.1
    })
  };
}

function createSharedBikeGeometries() {
  const tireGeo = new THREE.TorusGeometry(0.312, 0.03, 12, 32);
  tireGeo.rotateY(Math.PI * 0.5);

  const rimGeo = new THREE.TorusGeometry(0.282, 0.013, 8, 28);
  rimGeo.rotateY(Math.PI * 0.5);

  const hubGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.09, 10);
  hubGeo.rotateZ(Math.PI * 0.5);

  const discGeo = new THREE.CylinderGeometry(0.075, 0.075, 0.005, 16);
  discGeo.rotateZ(Math.PI * 0.5);

  const spokeParts = [];
  for (let i = 0; i < 10; i++) {
    const g = new THREE.CylinderGeometry(0.0028, 0.0028, 0.55, 5);
    g.rotateX((i / 10) * Math.PI);
    spokeParts.push(g);
  }
  const spokeGeo = mergeGeometries(spokeParts, false);
  spokeParts.forEach((g) => g.dispose());

  const fenderGeo = new THREE.TorusGeometry(0.355, 0.021, 8, 18, Math.PI * 0.68);
  fenderGeo.rotateY(Math.PI * 0.5);

  return { tireGeo, rimGeo, hubGeo, discGeo, spokeGeo, fenderGeo };
}

function buildSpokedWheel(geos, mats, _spokeCount = 10, withDisc = true) {
  const wheel = new THREE.Group();

  const tire = new THREE.Mesh(geos.tireGeo, mats.tire);
  tire.castShadow = true;
  tire.receiveShadow = true;
  wheel.add(tire);

  const rim = new THREE.Mesh(geos.rimGeo, mats.rim);
  rim.castShadow = false;
  rim.receiveShadow = true;
  wheel.add(rim);

  const hub = new THREE.Mesh(geos.hubGeo, mats.chrome);
  wheel.add(hub);

  if (withDisc) {
    const disc = new THREE.Mesh(geos.discGeo, mats.rim);
    disc.position.x = -0.038;
    wheel.add(disc);
  }

  const spokes = new THREE.Mesh(geos.spokeGeo, mats.spoke);
  wheel.add(spokes);

  if (withDisc) {
    const refl = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.024, 0.06), mats.reflector);
    refl.position.set(0, 0.21, 0);
    wheel.add(refl);
  }

  return wheel;
}

/**
 * Constructs a detailed, tubular, non-boxy 3D KTX public bicycle.
 * Forward direction is local -Z; tires rest cleanly on local Y = 0.
 */
function buildDetailedBicycle(geos, mats, options = {}) {
  const {
    frameMat = mats.frameCyan,
    detailed = true,
    headlightMat = mats.headlightOn,
    taillightMat = mats.taillightOn
  } = options;

  const root = new THREE.Group();
  const leanGroup = new THREE.Group();
  root.add(leanGroup);

  // Frame key coordinates (real city-bike geometry, wheelbase = 1.08m)
  const BB = new THREE.Vector3(0, 0.30, 0.06);
  const SC = new THREE.Vector3(0, 0.78, 0.20);
  const HTB = new THREE.Vector3(0, 0.67, -0.39);
  const HTT = new THREE.Vector3(0, 0.87, -0.34);
  const RAL = new THREE.Vector3(-0.056, BIKE_WHEEL_RADIUS, 0.54);
  const RAR = new THREE.Vector3(0.056, BIKE_WHEEL_RADIUS, 0.54);
  const BBL = new THREE.Vector3(-0.032, 0.30, 0.06);
  const BBR = new THREE.Vector3(0.032, 0.30, 0.06);
  const SCL = new THREE.Vector3(-0.022, 0.76, 0.195);
  const SCR = new THREE.Vector3(0.022, 0.76, 0.195);

  // Diamond / city-bike tubular frame
  leanGroup.add(createTubeMesh(BB, SC, 0.019, frameMat));
  leanGroup.add(createTubeMesh(BB, HTB, 0.022, frameMat));
  leanGroup.add(createTubeMesh(SC, HTT, 0.017, frameMat));
  leanGroup.add(createTubeMesh(HTB, HTT, 0.024, frameMat, 12));
  leanGroup.add(createTubeMesh(BBL, RAL, 0.011, frameMat, 8));
  leanGroup.add(createTubeMesh(BBR, RAR, 0.011, frameMat, 8));
  leanGroup.add(createTubeMesh(SCL, RAL, 0.01, frameMat, 8));
  leanGroup.add(createTubeMesh(SCR, RAR, 0.01, frameMat, 8));

  // Bottom bracket shell
  const bbShell = new THREE.Mesh(
    new THREE.CylinderGeometry(0.028, 0.028, 0.085, 12),
    mats.darkSteel
  );
  bbShell.rotation.z = Math.PI * 0.5;
  bbShell.position.copy(BB);
  leanGroup.add(bbShell);

  // Seatpost & ergonomic sculpted saddle
  const seatTop = new THREE.Vector3(0, 0.93, 0.245);
  leanGroup.add(createTubeMesh(SC, seatTop, 0.014, mats.chrome, 10));

  const saddleGroup = new THREE.Group();
  saddleGroup.position.set(0, 0.955, 0.25);
  const saddleMain = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 10), mats.saddle);
  saddleMain.scale.set(0.95, 0.34, 1.35);
  saddleMain.castShadow = true;
  saddleGroup.add(saddleMain);
  const saddleNose = new THREE.Mesh(new THREE.ConeGeometry(0.048, 0.14, 10), mats.saddle);
  saddleNose.rotation.x = -Math.PI * 0.5;
  saddleNose.scale.set(1.0, 1.0, 0.55);
  saddleNose.position.set(0, -0.005, -0.115);
  saddleGroup.add(saddleNose);
  leanGroup.add(saddleGroup);

  // Rear wheel + mudguard fender
  const rearWheel = buildSpokedWheel(geos, mats, detailed ? 12 : 8, detailed);
  rearWheel.position.set(0, BIKE_WHEEL_RADIUS, 0.54);
  leanGroup.add(rearWheel);

  const rearFender = new THREE.Mesh(geos.fenderGeo, mats.darkSteel);
  rearFender.position.set(0, BIKE_WHEEL_RADIUS, 0.54);
  rearFender.rotation.x = -0.58;
  leanGroup.add(rearFender);

  // Rear carrier & red LED taillight
  leanGroup.add(
    createTubeMesh(
      new THREE.Vector3(-0.075, 0.72, 0.25),
      new THREE.Vector3(-0.075, 0.72, 0.66),
      0.007,
      mats.darkSteel,
      6
    )
  );
  leanGroup.add(
    createTubeMesh(
      new THREE.Vector3(0.075, 0.72, 0.25),
      new THREE.Vector3(0.075, 0.72, 0.66),
      0.007,
      mats.darkSteel,
      6
    )
  );
  leanGroup.add(
    createTubeMesh(
      new THREE.Vector3(-0.075, 0.72, 0.66),
      new THREE.Vector3(0.075, 0.72, 0.66),
      0.007,
      mats.darkSteel,
      6
    )
  );
  const taillight = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.032, 0.025), taillightMat);
  taillight.position.set(0, 0.72, 0.675);
  leanGroup.add(taillight);

  // Rotating Crankset & Pedals
  const crankGroup = new THREE.Group();
  crankGroup.position.copy(BB);
  leanGroup.add(crankGroup);

  const chainring = new THREE.Mesh(
    new THREE.CylinderGeometry(0.088, 0.088, 0.012, 20),
    mats.chrome
  );
  chainring.rotation.z = Math.PI * 0.5;
  chainring.position.x = 0.056;
  crankGroup.add(chainring);

  // Chain guard bar along right side
  leanGroup.add(
    createTubeMesh(
      new THREE.Vector3(0.064, 0.36, 0.08),
      new THREE.Vector3(0.064, 0.36, 0.52),
      0.014,
      mats.darkSteel,
      8
    )
  );

  // Left & Right Crank Arms + Counter-rotating pedals
  const leftCrank = createTubeMesh(
    new THREE.Vector3(-0.058, 0, 0),
    new THREE.Vector3(-0.058, -0.165, 0),
    0.009,
    mats.chrome,
    8
  );
  crankGroup.add(leftCrank);

  const rightCrank = createTubeMesh(
    new THREE.Vector3(0.062, 0, 0),
    new THREE.Vector3(0.062, 0.165, 0),
    0.009,
    mats.chrome,
    8
  );
  crankGroup.add(rightCrank);

  const pedalGeo = new THREE.BoxGeometry(0.095, 0.02, 0.068);
  const leftPedal = new THREE.Mesh(pedalGeo, mats.grip);
  leftPedal.position.set(-0.115, -0.165, 0);
  crankGroup.add(leftPedal);

  const rightPedal = new THREE.Mesh(pedalGeo, mats.grip);
  rightPedal.position.set(0.118, 0.165, 0);
  crankGroup.add(rightPedal);

  // Steerable Front Fork + Handlebars + Basket + LED Headlight
  const frontSteerGroup = new THREE.Group();
  frontSteerGroup.position.set(0, 0, -0.44);
  leanGroup.add(frontSteerGroup);

  const frontWheel = buildSpokedWheel(geos, mats, detailed ? 12 : 8, detailed);
  frontWheel.position.set(0, BIKE_WHEEL_RADIUS, -0.10);
  frontSteerGroup.add(frontWheel);

  const frontFender = new THREE.Mesh(geos.fenderGeo, mats.darkSteel);
  frontFender.position.set(0, BIKE_WHEEL_RADIUS, -0.10);
  frontFender.rotation.x = -0.35;
  frontSteerGroup.add(frontFender);

  // Fork crown & twin tapered blades
  const forkCrownL = new THREE.Vector3(-0.044, 0.68, 0.04);
  const forkCrownR = new THREE.Vector3(0.044, 0.68, 0.04);
  const forkTipL = new THREE.Vector3(-0.056, BIKE_WHEEL_RADIUS, -0.10);
  const forkTipR = new THREE.Vector3(0.056, BIKE_WHEEL_RADIUS, -0.10);
  frontSteerGroup.add(createTubeMesh(forkCrownL, forkCrownR, 0.017, frameMat, 8));
  frontSteerGroup.add(createTubeMesh(forkCrownL, forkTipL, 0.013, frameMat, 8));
  frontSteerGroup.add(createTubeMesh(forkCrownR, forkTipR, 0.013, frameMat, 8));

  // Chrome steering stem
  const stemBase = new THREE.Vector3(0, 0.87, 0.095);
  const stemTop = new THREE.Vector3(0, 1.055, 0.065);
  frontSteerGroup.add(createTubeMesh(stemBase, stemTop, 0.014, mats.chrome, 10));

  // Swept curved silver handlebars via CatmullRomCurve3 TubeGeometry
  const barCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.31, 1.06, 0.145),
    new THREE.Vector3(-0.18, 1.065, 0.075),
    new THREE.Vector3(0.0, 1.055, 0.065),
    new THREE.Vector3(0.18, 1.065, 0.075),
    new THREE.Vector3(0.31, 1.06, 0.145)
  ]);
  const barMesh = new THREE.Mesh(new THREE.TubeGeometry(barCurve, 22, 0.012, 8, false), mats.chrome);
  barMesh.castShadow = true;
  frontSteerGroup.add(barMesh);

  // Rubber handlebar grips
  const leftGrip = createTubeMesh(
    new THREE.Vector3(-0.22, 1.062, 0.098),
    new THREE.Vector3(-0.315, 1.06, 0.148),
    0.0175,
    mats.grip,
    10
  );
  const rightGrip = createTubeMesh(
    new THREE.Vector3(0.22, 1.062, 0.098),
    new THREE.Vector3(0.315, 1.06, 0.148),
    0.0175,
    mats.grip,
    10
  );
  frontSteerGroup.add(leftGrip, rightGrip);

  // Tiny chrome bicycle bell on right handlebar
  const bellGroup = new THREE.Group();
  bellGroup.position.set(0.185, 1.088, 0.082);
  const bellDome = new THREE.Mesh(
    new THREE.SphereGeometry(0.024, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55),
    mats.chrome
  );
  bellGroup.add(bellDome);
  const bellLever = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.008, 0.028), mats.darkSteel);
  bellLever.position.set(-0.022, 0.004, 0.012);
  bellGroup.add(bellLever);
  frontSteerGroup.add(bellGroup);

  // Front wire basket (signature public-bike basket)
  const basketGroup = new THREE.Group();
  basketGroup.position.set(0, 0.87, -0.11);
  frontSteerGroup.add(basketGroup);

  const bW = 0.31;
  const bD = 0.22;
  const bH = 0.21;
  // Support struts from fork to basket
  basketGroup.add(
    createTubeMesh(
      new THREE.Vector3(-0.08, -0.12, 0.10),
      new THREE.Vector3(-0.11, -0.09, -0.04),
      0.006,
      mats.darkSteel,
      6
    )
  );
  basketGroup.add(
    createTubeMesh(
      new THREE.Vector3(0.08, -0.12, 0.10),
      new THREE.Vector3(0.11, -0.09, -0.04),
      0.006,
      mats.darkSteel,
      6
    )
  );
  // Top & bottom perimeter wire rims
  const rimLevels = [
    { y: bH * 0.5, scale: 1.0 },
    { y: 0.0, scale: 0.92 },
    { y: -bH * 0.5, scale: 0.84 }
  ];
  rimLevels.forEach(({ y, scale }) => {
    const hw = bW * 0.5 * scale;
    const hd = bD * 0.5 * scale;
    const c1 = new THREE.Vector3(-hw, y, -hd);
    const c2 = new THREE.Vector3(hw, y, -hd);
    const c3 = new THREE.Vector3(hw, y, hd);
    const c4 = new THREE.Vector3(-hw, y, hd);
    basketGroup.add(createTubeMesh(c1, c2, 0.0055, mats.basket, 6));
    basketGroup.add(createTubeMesh(c2, c3, 0.0055, mats.basket, 6));
    basketGroup.add(createTubeMesh(c3, c4, 0.0055, mats.basket, 6));
    basketGroup.add(createTubeMesh(c4, c1, 0.0055, mats.basket, 6));
  });
  // Vertical basket ribs
  const ribCorners = [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
    [0, -1],
    [0, 1],
    [-1, 0],
    [1, 0]
  ];
  ribCorners.forEach(([sx, sz]) => {
    const topP = new THREE.Vector3(sx * bW * 0.5, bH * 0.5, sz * bD * 0.5);
    const botP = new THREE.Vector3(sx * bW * 0.42, -bH * 0.5, sz * bD * 0.42);
    basketGroup.add(createTubeMesh(botP, topP, 0.0045, mats.basket, 5));
  });
  // Basket floor tray
  const floorTray = new THREE.Mesh(new THREE.BoxGeometry(bW * 0.84, 0.008, bD * 0.84), mats.basket);
  floorTray.position.y = -bH * 0.5;
  basketGroup.add(floorTray);

  // Warm LED Headlight housing & glowing lens under basket
  const lampGroup = new THREE.Group();
  lampGroup.position.set(0, 0.72, -0.22);
  frontSteerGroup.add(lampGroup);

  const lampBody = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.025, 0.068, 12), mats.chrome);
  lampBody.rotation.x = Math.PI * 0.5;
  lampGroup.add(lampBody);

  const lampLens = new THREE.Mesh(new THREE.CircleGeometry(0.028, 12), headlightMat);
  lampLens.position.z = -0.035;
  lampLens.rotation.y = Math.PI;
  lampGroup.add(lampLens);

  return {
    root,
    leanGroup,
    frontSteerGroup,
    frontWheel,
    rearWheel,
    crankGroup,
    leftPedal,
    rightPedal,
    bellLever,
    lampGroup
  };
}

// ---------------------------------------------------------------------------
// 10 Architectural KTX Public Bicycle Docking Stations
// ---------------------------------------------------------------------------

function computeSafeStationSpawn(st) {
  // Compute a clean road/curbside spawn ~5.2m from station center, inside 8.5m dock range
  // and cleanly clear of the station rack & buildings.
  const absYaw = Math.abs(st.yaw);
  if (Math.abs(absYaw - Math.PI * 0.5) < 0.2) {
    // Stations along West Avenue (X = -58) or East Avenue (X = +58)
    let roadX = st.x;
    if (st.x < -58) roadX = -64.2; // West side of West Ave -> right edge of West Ave
    else if (st.x < 0) roadX = -49.8; // East side of West Ave
    else if (st.x < 58) roadX = 49.8;
    else roadX = 64.2; // East side of East Ave
    return {
      x: roadX,
      y: 0,
      z: st.z,
      yaw: st.x < 0 ? 0.0 : Math.PI
    };
  }
  if (st.id === 'ST01') {
    return { x: -49.5, y: 0, z: st.z, yaw: 0.0 };
  }
  if (st.id === 'ST09') {
    return { x: st.x, y: 0, z: st.z + 5.2, yaw: -Math.PI * 0.5 };
  }
  if (st.id === 'ST10') {
    return { x: st.x, y: 0, z: st.z + 5.0, yaw: Math.PI * 0.5 };
  }
  return { x: st.x, y: 0, z: st.z + 5.2, yaw: 0.0 };
}

function buildDockingStations(scene, colliders, bikeGeos, bikeMats) {
  const stationsGroup = new THREE.Group();
  stationsGroup.name = 'KTXBikeStationsGroup';
  scene.add(stationsGroup);

  const concreteMat = new THREE.MeshStandardMaterial({
    color: 0xd0d7de,
    roughness: 0.85,
    metalness: 0.05
  });
  const trimCyanMat = new THREE.MeshStandardMaterial({
    color: 0x00a8e8,
    roughness: 0.35,
    metalness: 0.25
  });
  const steelMat = new THREE.MeshStandardMaterial({
    color: 0x263238,
    roughness: 0.32,
    metalness: 0.78
  });
  const stainlessMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    roughness: 0.22,
    metalness: 0.88
  });
  const canopyGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xbfe9ff,
    roughness: 0.14,
    metalness: 0.05,
    transmission: 0.45,
    transparent: true,
    opacity: 0.62
  });
  const canopyStripMat = new THREE.MeshStandardMaterial({
    color: 0xfff7e6,
    emissive: 0xffe4ad,
    emissiveIntensity: 0.45,
    roughness: 0.2
  });

  const kioskSideMat = new THREE.MeshStandardMaterial({
    color: 0x162436,
    roughness: 0.35,
    metalness: 0.72
  });

  const stations = [];

  BIKE_STATIONS.forEach((cfg, index) => {
    const group = new THREE.Group();
    group.name = `BikeStation_${cfg.id}`;
    group.position.set(cfg.x, 0, cfg.z);
    group.rotation.y = cfg.yaw;
    stationsGroup.add(group);

    // 1. Concrete architectural plinth (7.4m x 2.3m x 0.08m) - receiveShadow only
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(7.4, 0.08, 2.3), concreteMat);
    plinth.position.set(0, 0.04, 0);
    plinth.castShadow = false;
    plinth.receiveShadow = true;
    group.add(plinth);

    const safetyEdge = new THREE.Mesh(new THREE.BoxGeometry(7.44, 0.03, 0.08), trimCyanMat);
    safetyEdge.position.set(0, 0.075, 1.13);
    safetyEdge.receiveShadow = true;
    group.add(safetyEdge);

    // 2. Dark-grey architectural steel dock spine rail & stanchions
    const railStart = -2.1;
    const railEnd = 3.3;
    const railLen = railEnd - railStart;
    const railCenterX = (railStart + railEnd) * 0.5;

    const spineRail = new THREE.Mesh(new THREE.BoxGeometry(railLen, 0.14, 0.18), steelMat);
    spineRail.position.set(railCenterX, 0.52, -0.78);
    spineRail.castShadow = true;
    spineRail.receiveShadow = true;
    group.add(spineRail);

    const lowerBar = new THREE.Mesh(new THREE.BoxGeometry(railLen, 0.05, 0.08), stainlessMat);
    lowerBar.position.set(railCenterX, 0.22, -0.78);
    lowerBar.castShadow = true;
    group.add(lowerBar);

    [-2.0, -0.2, 1.5, 3.2].forEach((px) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.052, 0.58, 10), steelMat);
      post.position.set(px, 0.34, -0.78);
      post.castShadow = true;
      post.receiveShadow = true;
      group.add(post);
    });

    // Sleek cantilevered glass rain canopy (back pillars + curved awning)
    [-2.0, 0.6, 3.2].forEach((px) => {
      const canopyPost = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 2.38, 10), steelMat);
      canopyPost.position.set(px, 1.24, -0.96);
      canopyPost.castShadow = true;
      canopyPost.receiveShadow = true;
      group.add(canopyPost);

      const arm = createTubeMesh(
        new THREE.Vector3(px, 2.38, -0.96),
        new THREE.Vector3(px, 2.52, 0.92),
        0.036,
        steelMat,
        8
      );
      group.add(arm);
    });

    const canopyGlass = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.035, 1.92), canopyGlassMat);
    canopyGlass.position.set(0.6, 2.48, -0.02);
    canopyGlass.rotation.x = -0.07;
    canopyGlass.castShadow = false;
    canopyGlass.receiveShadow = false;
    group.add(canopyGlass);

    const canopyLedStrip = new THREE.Mesh(new THREE.BoxGeometry(5.3, 0.028, 0.06), canopyStripMat);
    canopyLedStrip.position.set(0.6, 2.39, -0.82);
    group.add(canopyLedStrip);

    // 3. Individual wheel slots + glowing green dock LEDs
    const slotCount = 6;
    const dockLedMat = new THREE.MeshStandardMaterial({
      color: 0x00ff88,
      emissive: 0x00e676,
      emissiveIntensity: 1.2,
      roughness: 0.2
    });
    const dockLeds = [];

    for (let s = 0; s < slotCount; s++) {
      const sx = railStart + 0.42 + s * ((railLen - 0.84) / (slotCount - 1));

      // Dock lock reader head
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.22, 0.24), steelMat);
      head.position.set(sx, 0.56, -0.72);
      head.castShadow = true;
      group.add(head);

      // Glowing green dock LED strip
      const led = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.026, 0.03), dockLedMat);
      led.position.set(sx, 0.64, -0.595);
      group.add(led);
      dockLeds.push(led);

      // U-shaped steel front wheel slot guides
      const slotL = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.16, 0.52), stainlessMat);
      slotL.position.set(sx - 0.055, 0.16, -0.45);
      slotL.castShadow = true;
      const slotR = slotL.clone();
      slotR.position.x = sx + 0.055;
      group.add(slotL, slotR);
    }

    // 4. Illuminated KTX Bike-Share Kiosk Totem Sign (left end of plinth)
    const kioskTex = createStationKioskTexture(cfg, BIKE_STATIONS);
    const kioskFaceMat = new THREE.MeshStandardMaterial({
      map: kioskTex,
      emissiveMap: kioskTex,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.35,
      roughness: 0.28,
      metalness: 0.08
    });

    const kioskGroup = new THREE.Group();
    kioskGroup.position.set(-3.08, 0.08, -0.15);
    group.add(kioskGroup);

    const kioskBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.84, 2.34, 0.22),
      [kioskSideMat, kioskSideMat, kioskSideMat, kioskSideMat, kioskFaceMat, kioskFaceMat]
    );
    kioskBody.position.y = 1.17;
    kioskBody.castShadow = true;
    kioskBody.receiveShadow = true;
    kioskGroup.add(kioskBody);

    // Kiosk metallic frame pillars & solar cap
    [-0.43, 0.43].forEach((kx) => {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 2.38, 10), stainlessMat);
      col.position.set(kx, 1.19, 0);
      col.castShadow = true;
      kioskGroup.add(col);
    });
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.09, 0.32), trimCyanMat);
    cap.position.set(0, 2.40, 0);
    cap.castShadow = true;
    kioskGroup.add(cap);

    // 5. 3 Parked Detailed 3D Public Bicycles per station (30 parked bikes total)
    const parkedSlots = [0, 2, 4];
    parkedSlots.forEach((slotIdx, bIdx) => {
      const sx = railStart + 0.42 + slotIdx * ((railLen - 0.84) / (slotCount - 1));
      const frameMat = bIdx % 2 === 0 ? bikeMats.frameCyan : bikeMats.frameOrange;
      const parked = buildDetailedBicycle(bikeGeos, bikeMats, {
        frameMat,
        detailed: false
      });
      // Front wheel slotted neatly into dock at z ≈ -0.45, rear extending toward +Z
      parked.root.position.set(sx, 0.08, 0.14);
      parked.frontSteerGroup.rotation.y = (bIdx % 2 === 0 ? 1 : -1) * 0.05;
      parked.root.traverse((obj) => {
        if (obj.isMesh) obj.castShadow = false;
      });
      group.add(parked.root);
    });

    // 6. Active Mission Destination Beacon Ring + Soft Vertical Light Pillar
    const beaconRingMat = new THREE.MeshBasicMaterial({
      color: 0x00f5d4,
      transparent: true,
      opacity: 0.78,
      side: THREE.DoubleSide
    });
    const beaconRing = new THREE.Mesh(new THREE.RingGeometry(3.8, 4.35, 40), beaconRingMat);
    beaconRing.rotation.x = -Math.PI * 0.5;
    beaconRing.position.set(0, 0.12, 0.3);
    beaconRing.visible = false;
    group.add(beaconRing);

    const beaconPillarMat = new THREE.MeshBasicMaterial({
      color: 0x00e5ff,
      transparent: true,
      opacity: 0.16,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const beaconPillar = new THREE.Mesh(
      new THREE.CylinderGeometry(1.15, 2.2, 16, 24, 1, true),
      beaconPillarMat
    );
    beaconPillar.position.set(0, 8.1, 0);
    beaconPillar.visible = false;
    group.add(beaconPillar);

    // Register compact rack AABB collider only if completely clear of ROAD_CORRIDORS
    const cosY = Math.abs(Math.cos(cfg.yaw));
    const sinY = Math.abs(Math.sin(cfg.yaw));
    const halfW = 3.55 * cosY + 0.95 * sinY;
    const halfD = 3.55 * sinY + 0.95 * cosY;
    const cMinX = cfg.x - halfW;
    const cMaxX = cfg.x + halfW;
    const cMinZ = cfg.z - halfD;
    const cMaxZ = cfg.z + halfD;
    if (Array.isArray(colliders) && !overlapsRoadCorridor(cMinX, cMaxX, cMinZ, cMaxZ)) {
      colliders.push({
        name: `BikeStation_${cfg.id}`,
        minX: cMinX,
        maxX: cMaxX,
        minZ: cMinZ,
        maxZ: cMaxZ
      });
    }

    stations.push({
      ...cfg,
      index,
      group,
      kioskFaceMat,
      dockLedMat,
      dockLeds,
      beaconRing,
      beaconPillar,
      canopyStripMat,
      spawnPos: computeSafeStationSpawn(cfg)
    });
  });

  return { stations, canopyStripMat };
}

// ---------------------------------------------------------------------------
// Articulated 3D Student Crowd (32 Students from human_0.glb .. human_5.glb)
// ---------------------------------------------------------------------------

function prepareHumanClone(template) {
  const clone = template.clone(true);
  clone.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });
  return {
    root: clone,
    upperBody: clone.getObjectByName('UpperBody') || null,
    leftLeg: clone.getObjectByName('LeftLeg') || null,
    rightLeg: clone.getObjectByName('RightLeg') || null,
    leftArm: clone.getObjectByName('LeftArm') || null,
    rightArm: clone.getObjectByName('RightArm') || null
  };
}

/**
 * Samples a point + heading along the red Tartan stadium oval around
 * the 130×76m Central Sports Complex (centered at X=0, Z=-32).
 */
function sampleTartanTrack(dist, laneOffset = 0) {
  const centerZ = -32.0;
  const straightHalf = 26.0; // straightaways Z in [-58, -6]
  const radius = 33.5 + laneOffset;
  const straightLen = straightHalf * 2;
  const arcLen = Math.PI * radius;
  const perimeter = 2 * straightLen + 2 * arcLen;

  let s = ((dist % perimeter) + perimeter) % perimeter;

  // Segment 1: East straightaway heading North (-Z)
  if (s < straightLen) {
    return {
      x: radius,
      z: centerZ + straightHalf - s,
      vx: 0,
      vz: -1
    };
  }
  s -= straightLen;

  // Segment 2: North semicircle (angle 0 -> PI around (0, centerZ - straightHalf))
  if (s < arcLen) {
    const theta = s / radius;
    return {
      x: Math.cos(theta) * radius,
      z: centerZ - straightHalf - Math.sin(theta) * radius,
      vx: -Math.sin(theta),
      vz: -Math.cos(theta)
    };
  }
  s -= arcLen;

  // Segment 3: West straightaway heading South (+Z)
  if (s < straightLen) {
    return {
      x: -radius,
      z: centerZ - straightHalf + s,
      vx: 0,
      vz: 1
    };
  }
  s -= straightLen;

  // Segment 4: South semicircle (angle PI -> 2*PI around (0, centerZ + straightHalf))
  const theta = s / radius;
  return {
    x: -Math.cos(theta) * radius,
    z: centerZ + straightHalf + Math.sin(theta) * radius,
    vx: Math.sin(theta),
    vz: Math.cos(theta)
  };
}

function buildStudentCrowd(scene, humanTemplates) {
  const crowdGroup = new THREE.Group();
  crowdGroup.name = 'ArticulatedStudentCrowd';
  scene.add(crowdGroup);

  const stageCrowdGroup = new THREE.Group();
  stageCrowdGroup.name = 'StageCrowdGroup';
  crowdGroup.add(stageCrowdGroup);

  const animatedStudents = [];

  // 1. 12 Students strolling around Công viên Cột Cờ outer ring (R = 20.6m, Z = -190)
  for (let i = 0; i < 12; i++) {
    const h = prepareHumanClone(humanTemplates[i % humanTemplates.length]);
    crowdGroup.add(h.root);
    const dir = i % 2 === 0 ? 1 : -1;
    const laneR = 20.6 + ((i % 3) - 1) * 0.85;
    animatedStudents.push({
      type: 'cotco',
      ...h,
      angle: (i / 12) * Math.PI * 2,
      radius: laneR,
      dir,
      speed: 1.1 + (i % 4) * 0.14,
      phase: i * 1.15
    });
  }

  // 2. 6 Stage Performers on Sân Khấu Đa Năng (Z ≈ -84.2, Y ≈ 1.15m, facing South +Z)
  const performerSlots = [
    { x: -6.2, z: -84.2, y: 1.15, style: 'dance' },
    { x: -3.7, z: -83.4, y: 1.15, style: 'wave' },
    { x: -1.2, z: -83.0, y: 1.15, style: 'sing' },
    { x: 1.2, z: -83.0, y: 1.15, style: 'sing' },
    { x: 3.7, z: -83.4, y: 1.15, style: 'wave' },
    { x: 6.2, z: -84.2, y: 1.15, style: 'dance' }
  ];
  performerSlots.forEach((slot, i) => {
    const h = prepareHumanClone(humanTemplates[(i + 1) % humanTemplates.length]);
    h.root.position.set(slot.x, slot.y, slot.z);
    h.root.rotation.y = 0.0; // Facing +Z toward amphitheater & camera
    stageCrowdGroup.add(h.root);
    animatedStudents.push({
      type: 'performer',
      ...h,
      baseX: slot.x,
      baseY: slot.y,
      baseZ: slot.z,
      style: slot.style,
      phase: i * 0.85
    });
  });

  // 3. 10 Amphitheater Spectators facing Stage (two curved arcs in Z in [-73, -64])
  for (let i = 0; i < 10; i++) {
    const row = i < 5 ? 0 : 1;
    const col = i % 5;
    const spread = (col - 2) * 3.4 + (row === 1 ? 1.1 : 0);
    const arcZ = row === 0 ? -72.0 + Math.abs(col - 2) * 0.75 : -66.2 + Math.abs(col - 2) * 0.85;
    const h = prepareHumanClone(humanTemplates[(i + 2) % humanTemplates.length]);
    h.root.position.set(spread, 0, arcZ);
    // Face North toward stage center (0, -85)
    h.root.rotation.y = Math.atan2(-spread, -85.0 - arcZ);
    stageCrowdGroup.add(h.root);
    animatedStudents.push({
      type: 'spectator',
      ...h,
      baseY: 0,
      phase: i * 0.93
    });
  }

  // 4. 4 Joggers on the Red Tartan Running Track
  for (let i = 0; i < 4; i++) {
    const h = prepareHumanClone(humanTemplates[(i + 3) % humanTemplates.length]);
    crowdGroup.add(h.root);
    animatedStudents.push({
      type: 'jogger',
      ...h,
      dist: i * 78.0,
      laneOffset: (i % 2 === 0 ? -0.9 : 0.9),
      speed: 2.85 + (i % 3) * 0.35,
      phase: i * 1.4
    });
  }

  return { crowdGroup, stageCrowdGroup, animatedStudents };
}

// ---------------------------------------------------------------------------
// 8 Sleek Campus Vehicles (2 Electric Shuttle Buses + 4 Cars + 2 Scooters)
// ---------------------------------------------------------------------------

function createVehicleMaterials() {
  return {
    tire: new THREE.MeshStandardMaterial({ color: 0x16191e, roughness: 0.86, metalness: 0.08 }),
    hub: new THREE.MeshStandardMaterial({ color: 0xdbe3ec, roughness: 0.22, metalness: 0.88 }),
    glass: new THREE.MeshPhysicalMaterial({
      color: 0x102336,
      roughness: 0.08,
      metalness: 0.55,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08
    }),
    darkTrim: new THREE.MeshStandardMaterial({ color: 0x1f2730, roughness: 0.55, metalness: 0.35 }),
    chrome: new THREE.MeshStandardMaterial({ color: 0xe6edf5, roughness: 0.16, metalness: 0.94 }),
    headlight: new THREE.MeshStandardMaterial({
      color: 0xfff9e6,
      emissive: 0xffe8b0,
      emissiveIntensity: 1.1,
      roughness: 0.15
    }),
    taillight: new THREE.MeshStandardMaterial({
      color: 0xff2233,
      emissive: 0xff1122,
      emissiveIntensity: 1.0,
      roughness: 0.2
    }),
    busGreen: new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.28, metalness: 0.24 }),
    busWhite: new THREE.MeshStandardMaterial({ color: 0xf4f7fa, roughness: 0.32, metalness: 0.12 }),
    busAccent: new THREE.MeshStandardMaterial({ color: 0x00a8e8, roughness: 0.3, metalness: 0.28 })
  };
}

function buildVehicleWheel(radius, width, mats) {
  const wheel = new THREE.Group();
  const tire = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, width, 20), mats.tire);
  tire.rotation.z = Math.PI * 0.5;
  tire.castShadow = true;
  wheel.add(tire);

  const rim = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.58, radius * 0.58, width + 0.015, 14),
    mats.hub
  );
  rim.rotation.z = Math.PI * 0.5;
  wheel.add(rim);

  const spokeBar = new THREE.Mesh(
    new THREE.BoxGeometry(width + 0.025, radius * 0.9, 0.05),
    mats.darkTrim
  );
  wheel.add(spokeBar);

  return wheel;
}

/**
 * Sleek rounded-profile Green KTX Electric Shuttle Bus (length 7.6m, forward -Z).
 */
function buildElectricShuttleBus(mats, routeLabel) {
  const group = new THREE.Group();
  const wheels = [];

  // Smooth aerodynamic side profile extruded along X (width 2.24m)
  const shape = new THREE.Shape();
  shape.moveTo(-3.65, 0.42);
  shape.lineTo(3.55, 0.42);
  shape.quadraticCurveTo(3.85, 0.45, 3.85, 0.85);
  shape.lineTo(3.82, 2.48);
  shape.quadraticCurveTo(3.76, 2.86, 3.32, 2.88);
  shape.lineTo(-3.25, 2.88);
  shape.quadraticCurveTo(-3.75, 2.85, -3.86, 2.22);
  shape.lineTo(-3.92, 0.95);
  shape.quadraticCurveTo(-3.92, 0.44, -3.65, 0.42);

  const extrudeGeo = new THREE.ExtrudeGeometry(shape, {
    depth: 2.04,
    bevelEnabled: true,
    bevelThickness: 0.14,
    bevelSize: 0.12,
    bevelSegments: 4
  });
  // Center extruded Z -> X, map shape X -> local Z (-Z = front)
  extrudeGeo.translate(0, 0, -1.02);
  extrudeGeo.rotateY(-Math.PI * 0.5);

  const bodyMesh = new THREE.Mesh(extrudeGeo, mats.busWhite);
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  group.add(bodyMesh);

  // Signature emerald-green eco lower livery band
  const lowerBand = new THREE.Mesh(new THREE.BoxGeometry(2.34, 0.94, 7.62), mats.busGreen);
  lowerBand.position.set(0, 0.92, 0.0);
  lowerBand.castShadow = true;
  lowerBand.receiveShadow = true;
  group.add(lowerBand);

  // Cyan stripe along flank
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.36, 0.11, 7.45), mats.busAccent);
  stripe.position.set(0, 1.42, 0.0);
  group.add(stripe);

  // Panoramic dark tinted windows
  const sideGlass = new THREE.Mesh(new THREE.BoxGeometry(2.35, 1.02, 6.75), mats.glass);
  sideGlass.position.set(0, 2.08, 0.12);
  group.add(sideGlass);

  const frontWindshield = new THREE.Mesh(new THREE.BoxGeometry(2.08, 1.24, 0.12), mats.glass);
  frontWindshield.position.set(0, 1.98, -3.88);
  frontWindshield.rotation.x = 0.14;
  group.add(frontWindshield);

  // Illuminated front LED destination display
  const destTex = createBusDestinationTexture(routeLabel);
  const destMat = new THREE.MeshStandardMaterial({
    map: destTex,
    emissiveMap: destTex,
    emissive: new THREE.Color(0xffffff),
    emissiveIntensity: 0.95,
    roughness: 0.25
  });
  const destBoard = new THREE.Mesh(new THREE.PlaneGeometry(1.62, 0.3), destMat);
  destBoard.position.set(0, 2.66, -3.87);
  destBoard.rotation.y = Math.PI;
  group.add(destBoard);

  // Rooftop electric battery/AC pod
  const acPod = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.24, 3.1), mats.busWhite);
  acPod.position.set(0, 3.08, -0.2);
  acPod.castShadow = true;
  group.add(acPod);

  // Front LED headlights & Rear LED taillight bar
  [-0.84, 0.84].forEach((lx) => {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.14, 0.08), mats.headlight);
    hl.position.set(lx, 0.78, -3.96);
    group.add(hl);

    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.16, 0.08), mats.taillight);
    tl.position.set(lx, 0.86, 3.88);
    group.add(tl);
  });

  // 4 Rotating wheels
  const wheelCoords = [
    [-1.14, 0.44, -2.35],
    [1.14, 0.44, -2.35],
    [-1.14, 0.44, 2.25],
    [1.14, 0.44, 2.25]
  ];
  wheelCoords.forEach(([wx, wy, wz]) => {
    const w = buildVehicleWheel(0.44, 0.28, mats);
    w.position.set(wx, wy, wz);
    group.add(w);
    wheels.push(w);
  });

  return { group, wheels, wheelRadius: 0.44, halfLength: 4.1 };
}

/**
 * Modern rounded-cabin aerodynamic sedan/hatchback (length 4.5m, forward -Z).
 */
function buildModernCar(mats, paintHex) {
  const group = new THREE.Group();
  const wheels = [];

  const paintMat = new THREE.MeshPhysicalMaterial({
    color: paintHex,
    roughness: 0.22,
    metalness: 0.42,
    clearcoat: 0.9,
    clearcoatRoughness: 0.12
  });

  // Sculpted fastback car side silhouette
  const shape = new THREE.Shape();
  shape.moveTo(-2.12, 0.34);
  shape.lineTo(2.08, 0.34);
  shape.quadraticCurveTo(2.24, 0.38, 2.22, 0.72);
  shape.lineTo(2.04, 1.02);
  shape.quadraticCurveTo(1.55, 1.48, 0.82, 1.52);
  shape.lineTo(-0.32, 1.52);
  shape.quadraticCurveTo(-0.88, 1.48, -1.24, 1.02);
  shape.lineTo(-1.98, 0.90);
  shape.quadraticCurveTo(-2.26, 0.82, -2.24, 0.50);
  shape.quadraticCurveTo(-2.24, 0.34, -2.12, 0.34);

  const bodyGeo = new THREE.ExtrudeGeometry(shape, {
    depth: 1.56,
    bevelEnabled: true,
    bevelThickness: 0.14,
    bevelSize: 0.09,
    bevelSegments: 4
  });
  bodyGeo.translate(0, 0, -0.78);
  bodyGeo.rotateY(-Math.PI * 0.5);

  const body = new THREE.Mesh(bodyGeo, paintMat);
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // Glossy curved greenhouse glass cabin
  const cabinShape = new THREE.Shape();
  cabinShape.moveTo(-1.12, 1.02);
  cabinShape.quadraticCurveTo(-0.78, 1.42, -0.26, 1.46);
  cabinShape.lineTo(0.76, 1.46);
  cabinShape.quadraticCurveTo(1.42, 1.42, 1.78, 1.02);
  cabinShape.closePath();

  const cabinGeo = new THREE.ExtrudeGeometry(cabinShape, {
    depth: 1.82,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.03,
    bevelSegments: 2
  });
  cabinGeo.translate(0, 0, -0.91);
  cabinGeo.rotateY(-Math.PI * 0.5);

  const cabinGlass = new THREE.Mesh(cabinGeo, mats.glass);
  group.add(cabinGlass);

  // Front grille & glowing headlights / taillights
  const grille = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.22, 0.08), mats.darkTrim);
  grille.position.set(0, 0.58, -2.26);
  group.add(grille);

  [-0.64, 0.64].forEach((lx) => {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.12, 0.09), mats.headlight);
    hl.position.set(lx, 0.68, -2.23);
    group.add(hl);

    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.12, 0.09), mats.taillight);
    tl.position.set(lx, 0.78, 2.24);
    group.add(tl);
  });

  // Side mirrors
  [-0.96, 0.96].forEach((mx) => {
    const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.09, 0.12), paintMat);
    mirror.position.set(mx, 1.06, -0.78);
    group.add(mirror);
  });

  // 4 Rotating alloy wheels
  const wheelCoords = [
    [-0.90, 0.34, -1.36],
    [0.90, 0.34, -1.36],
    [-0.90, 0.34, 1.32],
    [0.90, 0.34, 1.32]
  ];
  wheelCoords.forEach(([wx, wy, wz]) => {
    const w = buildVehicleWheel(0.34, 0.22, mats);
    w.position.set(wx, wy, wz);
    group.add(w);
    wheels.push(w);
  });

  return { group, wheels, wheelRadius: 0.34, halfLength: 2.35 };
}

/**
 * Sleek urban electric scooter with a seated student rider (forward -Z).
 */
function buildScooter(mats, bodyHex, riderTemplate) {
  const group = new THREE.Group();
  const wheels = [];

  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: bodyHex,
    roughness: 0.26,
    metalness: 0.25,
    clearcoat: 0.75
  });

  // Front leg-shield fairing
  const frontFairing = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.68, 0.26), bodyMat);
  frontFairing.position.set(0, 0.66, -0.52);
  frontFairing.rotation.x = 0.22;
  frontFairing.castShadow = true;
  group.add(frontFairing);

  // Step-through floorboard
  const floor = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.09, 0.72), mats.darkTrim);
  floor.position.set(0, 0.28, -0.06);
  floor.castShadow = true;
  group.add(floor);

  // Rear body fairing
  const rearBody = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.42, 0.88), bodyMat);
  rearBody.position.set(0, 0.56, 0.46);
  rearBody.castShadow = true;
  group.add(rearBody);

  // Sculpted seat
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.14, 0.78), mats.darkTrim);
  seat.position.set(0, 0.82, 0.40);
  seat.castShadow = true;
  group.add(seat);

  // Handlebars & steering head
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.16, 0.22), bodyMat);
  head.position.set(0, 1.06, -0.44);
  head.castShadow = true;
  group.add(head);

  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.72, 8), mats.chrome);
  bar.rotation.z = Math.PI * 0.5;
  bar.position.set(0, 1.06, -0.42);
  group.add(bar);

  // Round LED headlight & red taillight
  const hl = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.05, 14), mats.headlight);
  hl.rotation.x = Math.PI * 0.5;
  hl.position.set(0, 1.06, -0.56);
  group.add(hl);

  const tl = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.08, 0.05), mats.taillight);
  tl.position.set(0, 0.72, 0.91);
  group.add(tl);

  // Front & rear wheels
  const fw = buildVehicleWheel(0.24, 0.11, mats);
  fw.position.set(0, 0.24, -0.62);
  const rw = buildVehicleWheel(0.24, 0.12, mats);
  rw.position.set(0, 0.24, 0.64);
  group.add(fw, rw);
  wheels.push(fw, rw);

  // Seated student rider
  if (riderTemplate) {
    const rider = prepareHumanClone(riderTemplate);
    rider.root.position.set(0, 0.06, 0.28);
    rider.root.rotation.y = Math.PI; // Face forward -Z
    if (rider.upperBody) rider.upperBody.rotation.x = 0.12;
    if (rider.leftArm) {
      rider.leftArm.rotation.x = -0.88;
      rider.leftArm.rotation.z = -0.06;
    }
    if (rider.rightArm) {
      rider.rightArm.rotation.x = -0.88;
      rider.rightArm.rotation.z = 0.06;
    }
    if (rider.leftLeg) rider.leftLeg.rotation.x = -0.78;
    if (rider.rightLeg) rider.rightLeg.rotation.x = -0.78;
    group.add(rider.root);
  }

  return { group, wheels, wheelRadius: 0.24, halfLength: 1.05 };
}

function buildCampusTraffic(scene, humanTemplates) {
  const trafficGroup = new THREE.Group();
  trafficGroup.name = 'CampusTrafficGroup';
  scene.add(trafficGroup);

  const mats = createVehicleMaterials();

  // Strictly right-hand loops inside ROAD_CORRIDORS:
  // Inner Grand Loop: West Ave Northbound (X=-54) -> North Cross Eastbound (Z=-246) -> East Ave Southbound (X=+54) -> South Cross Westbound (Z=79)
  const innerCampusLoop = buildRoundedLoopPath(
    [
      [-54, 79],
      [-54, -246],
      [54, -246],
      [54, 79]
    ],
    7.5
  );

  // Outer Reverse Grand Loop: East Ave Northbound (X=+61) -> North Cross Westbound (Z=-254) -> West Ave Southbound (X=-61) -> South Cross Eastbound (Z=72)
  const outerCampusLoop = buildRoundedLoopPath(
    [
      [61, 72],
      [61, -254],
      [-61, -254],
      [-61, 72]
    ],
    7.5
  );

  // Central Core Loop (Scooter): West Ave Northbound (X=-54) -> Mid Cross Eastbound (Z=-126) -> East Ave Southbound (X=+54) -> South Cross Westbound (Z=79)
  const centralLoop = buildRoundedLoopPath(
    [
      [-54, 79],
      [-54, -126],
      [54, -126],
      [54, 79]
    ],
    7.0
  );

  const vehicles = [];

  // 1 & 2: Two Green KTX Electric Shuttle Buses
  const bus1 = buildElectricShuttleBus(mats, 'TUYẾN B1 · CỔNG B ↔ HỒ BÁN NGUYỆT');
  trafficGroup.add(bus1.group);
  vehicles.push({
    ...bus1,
    mode: 'loop',
    loop: innerCampusLoop,
    dist: 45,
    baseSpeed: 7.4,
    currentSpeed: 7.4
  });

  const bus2 = buildElectricShuttleBus(mats, 'TUYẾN B2 · CỤM BB ↔ CỤM BC/BD');
  trafficGroup.add(bus2.group);
  vehicles.push({
    ...bus2,
    mode: 'loop',
    loop: outerCampusLoop,
    dist: 240,
    baseSpeed: 7.1,
    currentSpeed: 7.1
  });

  // 3, 4, 5, 6: Four Modern Rounded-Cabin Cars
  const car1 = buildModernCar(mats, 0xf1f5f9); // Pearl White - Outer Blvd Eastbound Z = 140
  trafficGroup.add(car1.group);
  vehicles.push({
    ...car1,
    mode: 'blvd',
    z: 140.0,
    dir: 1,
    x: -140,
    xMin: -190,
    xMax: 190,
    baseSpeed: 12.0,
    currentSpeed: 12.0
  });

  const car2 = buildModernCar(mats, 0x1e3a5f); // Deep Navy - Outer Blvd Westbound Z = 132
  trafficGroup.add(car2.group);
  vehicles.push({
    ...car2,
    mode: 'blvd',
    z: 132.0,
    dir: -1,
    x: 110,
    xMin: -190,
    xMax: 190,
    baseSpeed: 12.6,
    currentSpeed: 12.6
  });

  const car3 = buildModernCar(mats, 0x94a3b8); // Metallic Silver - Inner Campus Loop
  trafficGroup.add(car3.group);
  vehicles.push({
    ...car3,
    mode: 'loop',
    loop: innerCampusLoop,
    dist: 420,
    baseSpeed: 9.2,
    currentSpeed: 9.2
  });

  const car4 = buildModernCar(mats, 0xb91c1c); // Crimson Red - Outer Campus Loop
  trafficGroup.add(car4.group);
  vehicles.push({
    ...car4,
    mode: 'loop',
    loop: outerCampusLoop,
    dist: 580,
    baseSpeed: 9.5,
    currentSpeed: 9.5
  });

  // 7 & 8: Two Sleek Scooters with Student Riders
  const scooter1 = buildScooter(mats, 0x0d9488, humanTemplates[2]);
  trafficGroup.add(scooter1.group);
  vehicles.push({
    ...scooter1,
    mode: 'loop',
    loop: centralLoop,
    dist: 170,
    baseSpeed: 8.4,
    currentSpeed: 8.4
  });

  const scooter2 = buildScooter(mats, 0xf8fafc, humanTemplates[4]);
  trafficGroup.add(scooter2.group);
  vehicles.push({
    ...scooter2,
    mode: 'blvd',
    z: 140.0,
    dir: 1,
    x: 42,
    xMin: -190,
    xMax: 190,
    baseSpeed: 9.4,
    currentSpeed: 9.4
  });

  return { trafficGroup, vehicles, vehicleMats: mats };
}

// ---------------------------------------------------------------------------
// 16 Animated Flapping White Pigeons over Công viên Cột Cờ & Hồ Bán Nguyệt
// ---------------------------------------------------------------------------

function buildPigeonFlock(scene) {
  const flockGroup = new THREE.Group();
  flockGroup.name = 'PigeonFlockGroup';
  scene.add(flockGroup);

  const whiteMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.55,
    metalness: 0.05
  });
  const wingTipMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.6,
    metalness: 0.05,
    side: THREE.DoubleSide
  });
  const beakMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    roughness: 0.5
  });

  const bodyGeo = new THREE.SphereGeometry(0.11, 10, 8);
  bodyGeo.scale(0.85, 0.78, 1.95);
  const headGeo = new THREE.SphereGeometry(0.06, 8, 8);
  const beakGeo = new THREE.ConeGeometry(0.018, 0.055, 6);
  beakGeo.rotateX(-Math.PI * 0.5);
  const tailGeo = new THREE.PlaneGeometry(0.14, 0.18);
  tailGeo.rotateX(-Math.PI * 0.45);

  // Tapered wing shape extending along +X from pivot at x=0
  const wingShape = new THREE.Shape();
  wingShape.moveTo(0, 0.08);
  wingShape.quadraticCurveTo(0.18, 0.13, 0.38, 0.02);
  wingShape.lineTo(0.42, -0.06);
  wingShape.quadraticCurveTo(0.20, -0.10, 0, -0.07);
  wingShape.closePath();
  const rightWingGeo = new THREE.ShapeGeometry(wingShape);
  rightWingGeo.rotateX(-Math.PI * 0.5);

  const leftWingGeo = rightWingGeo.clone();
  leftWingGeo.scale(-1, 1, 1);

  const pigeons = [];

  for (let i = 0; i < 16; i++) {
    const bird = new THREE.Group();

    const body = new THREE.Mesh(bodyGeo, whiteMat);
    bird.add(body);

    const head = new THREE.Mesh(headGeo, whiteMat);
    head.position.set(0, 0.05, -0.19);
    bird.add(head);

    const beak = new THREE.Mesh(beakGeo, beakMat);
    beak.position.set(0, 0.045, -0.26);
    bird.add(beak);

    const tail = new THREE.Mesh(tailGeo, wingTipMat);
    tail.position.set(0, 0.02, 0.23);
    bird.add(tail);

    const leftWing = new THREE.Group();
    leftWing.position.set(-0.07, 0.03, -0.02);
    leftWing.add(new THREE.Mesh(leftWingGeo, wingTipMat));
    bird.add(leftWing);

    const rightWing = new THREE.Group();
    rightWing.position.set(0.07, 0.03, -0.02);
    rightWing.add(new THREE.Mesh(rightWingGeo, wingTipMat));
    bird.add(rightWing);

    flockGroup.add(bird);

    // 8 pigeons over Công viên Cột Cờ (Z = -190), 8 over Hồ Bán Nguyệt (Z = -315)
    const isLakeFlock = i >= 8;
    const localIdx = i % 8;
    pigeons.push({
      root: bird,
      leftWing,
      rightWing,
      centerX: isLakeFlock ? (localIdx % 2 === 0 ? -6 : 6) : 0,
      centerZ: isLakeFlock ? -315.0 : -190.0,
      baseY: (isLakeFlock ? 11.5 : 13.5) + (localIdx % 4) * 2.1,
      radiusX: (isLakeFlock ? 22.0 : 16.5) + (localIdx % 3) * 4.5,
      radiusZ: (isLakeFlock ? 17.5 : 15.5) + ((localIdx + 1) % 3) * 3.8,
      angSpeed: (localIdx % 2 === 0 ? 1 : -1) * (0.24 + (localIdx % 4) * 0.045),
      angle: (localIdx / 8) * Math.PI * 2,
      flapFreq: 7.4 + (localIdx % 3) * 0.85,
      phase: i * 1.37
    });
  }

  return { flockGroup, pigeons };
}

// ---------------------------------------------------------------------------
// Synthesized WebAudio Bicycle Bell & Mission Chime
// ---------------------------------------------------------------------------

function createAudioSynth() {
  let ctx = null;

  function ensureCtx() {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!ctx) {
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playBellStrike(ac, startTime, decaySec, gainPeak) {
    const partials = [
      { freq: 2180, weight: 1.0 },
      { freq: 4385, weight: 0.45 },
      { freq: 6520, weight: 0.22 }
    ];
    partials.forEach(({ freq, weight }) => {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(gainPeak * weight, startTime + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + decaySec);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(startTime);
      osc.stop(startTime + decaySec + 0.03);
    });
  }

  function ringBell() {
    try {
      const ac = ensureCtx();
      if (!ac) return;
      const now = ac.currentTime;
      // Crisp dual metallic bicycle bell: ring-ring!
      playBellStrike(ac, now, 0.38, 0.16);
      playBellStrike(ac, now + 0.145, 0.62, 0.18);
    } catch {
      // Ignore WebAudio restrictions in headless/muted environments
    }
  }

  function playCheckInChime(isMissionComplete) {
    try {
      const ac = ensureCtx();
      if (!ac) return;
      const now = ac.currentTime;
      const notes = isMissionComplete ? [587.33, 783.99, 1046.5] : [523.25, 659.25];
      notes.forEach((freq, idx) => {
        const t = now + idx * 0.095;
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.linearRampToValueAtTime(0.14, t + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.38);
        osc.connect(gain);
        gain.connect(ac.destination);
        osc.start(t);
        osc.stop(t + 0.42);
      });
    } catch {
      // Ignore WebAudio restrictions
    }
  }

  return { ringBell, playCheckInChime };
}

// ---------------------------------------------------------------------------
// Main Public Export
// ---------------------------------------------------------------------------

export async function createCyclingWorld(scene, gltfLoader, colliders = []) {
  const safeColliders = Array.isArray(colliders) ? colliders : [];
  const audio = createAudioSynth();

  // 1. Load human_0.glb .. human_5.glb once in parallel
  const humanGltfs = await Promise.all(
    [0, 1, 2, 3, 4, 5].map((i) => gltfLoader.loadAsync(modelUrl(`human_${i}`)))
  );
  const humanTemplates = humanGltfs.map((g) => g.scene);

  // 2. Shared bike resources + 10 Architectural KTX Public Bicycle Stations
  const bikeGeos = createSharedBikeGeometries();
  const bikeMats = createSharedBikeMaterials();
  const { stations, canopyStripMat } = buildDockingStations(scene, safeColliders, bikeGeos, bikeMats);

  // 3. Rideable 3D KTX Public Bicycle (bikeRoot)
  const playerHeadlightMat = bikeMats.headlightOn.clone();
  const playerTaillightMat = bikeMats.taillightOn.clone();
  const playerBike = buildDetailedBicycle(bikeGeos, bikeMats, {
    frameMat: bikeMats.frameCyan,
    detailed: true,
    headlightMat: playerHeadlightMat,
    taillightMat: playerTaillightMat
  });

  const bikeRoot = playerBike.root;
  bikeRoot.name = 'PlayerKTXBicycle';
  const startPreset = LANDMARK_PRESETS[0] || { x: -54.0, y: 0, z: 96.0, yaw: 0.0 };
  bikeRoot.position.set(startPreset.x, startPreset.y || 0, startPreset.z);
  bikeRoot.rotation.y = startPreset.yaw || 0.0;
  bikeRoot.userData.firstPersonOffset = new THREE.Vector3(0, 1.56, -0.05);
  bikeRoot.userData.thirdPersonOffset = new THREE.Vector3(0, 2.35, 4.4);
  scene.add(bikeRoot);

  // Real bike LED headlight SpotLight + gentle wheel-glow PointLight for night cycling
  const headlightSpot = new THREE.SpotLight(0xfff1cc, 0, 42, 0.56, 0.65, 1.45);
  headlightSpot.position.set(0, 0.78, -0.26);
  headlightSpot.castShadow = false;
  const headlightTarget = new THREE.Object3D();
  headlightTarget.position.set(0, 0.1, -18.0);
  playerBike.frontSteerGroup.add(headlightSpot);
  playerBike.frontSteerGroup.add(headlightTarget);
  headlightSpot.target = headlightTarget;

  const headlightSpill = new THREE.PointLight(0xffecc0, 0, 7.5, 1.8);
  headlightSpill.position.set(0, 0.72, -0.35);
  playerBike.frontSteerGroup.add(headlightSpill);

  // 3rd-person cyclist cloned from human_0.glb onto the saddle
  const rider = prepareHumanClone(humanTemplates[0]);
  const riderMesh = rider.root;
  riderMesh.name = 'PlayerCyclistMesh';
  riderMesh.position.set(0, 0.14, 0.25);
  riderMesh.rotation.y = Math.PI; // human_0 faces +Z; flip to face bike forward (-Z)
  if (rider.upperBody) rider.upperBody.rotation.x = 0.24;
  if (rider.leftArm) {
    rider.leftArm.rotation.x = -0.94;
    rider.leftArm.rotation.z = -0.08;
  }
  if (rider.rightArm) {
    rider.rightArm.rotation.x = -0.94;
    rider.rightArm.rotation.z = 0.08;
  }
  playerBike.leanGroup.add(riderMesh);

  // 4. Articulated 32-Student Crowd, 8 Campus Vehicles & 16 Flapping White Pigeons
  const { stageCrowdGroup, animatedStudents } = buildStudentCrowd(scene, humanTemplates);
  const { vehicles, vehicleMats } = buildCampusTraffic(scene, humanTemplates);
  const { pigeons } = buildPigeonFlock(scene);

  // 5. Bicycle Physics, View Mode & Delivery Mission State
  let viewMode = 'thirdPerson';
  let speed = 0.0;
  let steerAngle = 0.0;
  let leanAngle = 0.0;
  let wheelAngle = 0.0;
  let crankAngle = 0.0;
  let totalDistanceM = 0.0;
  let internalElapsed = 0.0;
  let bellAnimTimer = 0.0;
  let isSprinting = false;
  let isBraking = false;

  const visitedStations = new Set();
  let completedTrips = 0;
  let isDocked = false;
  let dockedStationId = null;
  let targetStationIdx = 3; // Initial mission target: ST04 · Sân Khấu Đa Năng ĐHQG
  let lastEvent = 'Nhiệm vụ đầu tiên: Đạp đến Trạm 04 · Sân Khấu Đa Năng ĐHQG và nhấn [E]!';

  function pickNextTargetStation(excludeIdx) {
    const candidates = [];
    for (let i = 0; i < stations.length; i++) {
      if (i !== excludeIdx) candidates.push(i);
    }
    return candidates[Math.floor(Math.random() * candidates.length)];
  }

  function refreshStationBeacons() {
    stations.forEach((st, idx) => {
      const isTarget = idx === targetStationIdx;
      st.beaconRing.visible = isTarget;
      st.beaconPillar.visible = isTarget;
      if (isTarget) {
        st.dockLedMat.color.setHex(0xffb703);
        st.dockLedMat.emissive.setHex(0xff9f1c);
      } else {
        st.dockLedMat.color.setHex(0x00ff88);
        st.dockLedMat.emissive.setHex(0x00e676);
      }
    });
  }
  refreshStationBeacons();

  function setViewMode(mode) {
    viewMode = mode || 'thirdPerson';
    const isFP = viewMode === 'firstPerson' || viewMode === 'fp' || viewMode === '1st';
    riderMesh.visible = !isFP;
    return viewMode;
  }

  function getNearestStation() {
    let bestIdx = 0;
    let bestDist = Infinity;
    const bx = bikeRoot.position.x;
    const bz = bikeRoot.position.z;
    for (let i = 0; i < stations.length; i++) {
      const st = stations[i];
      const d = Math.hypot(bx - st.x, bz - st.z);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    }
    const station = stations[bestIdx];
    return {
      station,
      index: bestIdx,
      id: station.id,
      name: station.name,
      distance: bestDist,
      inRange: bestDist <= DOCK_INTERACT_RADIUS
    };
  }

  function teleportToStation(idx) {
    const safeIdx = ((Math.floor(idx) % stations.length) + stations.length) % stations.length;
    const st = stations[safeIdx];
    const sp = st.spawnPos;
    bikeRoot.position.set(sp.x, sampleRideGroundY(sp.x, sp.z), sp.z);
    bikeRoot.rotation.y = sp.yaw;
    speed = 0.0;
    steerAngle = 0.0;
    leanAngle = 0.0;
    playerBike.frontSteerGroup.rotation.y = 0.0;
    playerBike.leanGroup.rotation.z = 0.0;
    playerBike.leanGroup.rotation.x = 0.0;
    isDocked = false;
    dockedStationId = null;
    lastEvent = `Đã di chuyển đến ${st.name}`;
    return st;
  }

  function dockOrUndock() {
    const nearest = getNearestStation();
    if (!nearest.inRange) {
      lastEvent = `Cách ${nearest.id} ${nearest.distance.toFixed(1)}m — Hãy lại gần ≤ ${DOCK_INTERACT_RADIUS}m để Check-in!`;
      return {
        ok: false,
        action: 'too_far',
        station: nearest.station,
        matchedTarget: false,
        completedTrips,
        visitedCount: visitedStations.size,
        visitedStations: Array.from(visitedStations),
        targetStation: stations[targetStationIdx],
        isDocked,
        distance: nearest.distance,
        message: lastEvent
      };
    }

    const st = nearest.station;
    const matchedTarget = nearest.index === targetStationIdx;

    // If already docked at this exact non-target station, undock cleanly
    if (isDocked && dockedStationId === st.id && !matchedTarget) {
      isDocked = false;
      dockedStationId = null;
      lastEvent = `Đã mở khóa xe tại ${st.id}! Tiếp tục đạp đến ${stations[targetStationIdx].name}.`;
      audio.playCheckInChime(false);
      return {
        ok: true,
        action: 'undocked',
        station: st,
        matchedTarget: false,
        completedTrips,
        visitedCount: visitedStations.size,
        visitedStations: Array.from(visitedStations),
        targetStation: stations[targetStationIdx],
        isDocked,
        distance: nearest.distance,
        message: lastEvent
      };
    }

    // Check-in / return bicycle at this station
    visitedStations.add(st.id);
    speed = 0.0;
    isDocked = true;
    dockedStationId = st.id;

    if (matchedTarget) {
      completedTrips += 1;
      targetStationIdx = pickNextTargetStation(nearest.index);
      refreshStationBeacons();
      const nextTarget = stations[targetStationIdx];
      lastEvent = `Hoàn thành chuyến #${completedTrips} tại ${st.id}! Đích mới: ${nextTarget.name}`;
      audio.playCheckInChime(true);
    } else {
      const currTarget = stations[targetStationIdx];
      lastEvent = `Đã Check-in tại ${st.id} (${visitedStations.size}/${stations.length} trạm). Đích hiện tại: ${currTarget.id}`;
      audio.playCheckInChime(false);
    }

    return {
      ok: true,
      action: matchedTarget ? 'mission_complete' : 'checked_in',
      station: st,
      matchedTarget,
      completedTrips,
      visitedCount: visitedStations.size,
      visitedStations: Array.from(visitedStations),
      targetStation: stations[targetStationIdx],
      isDocked,
      distance: nearest.distance,
      message: lastEvent
    };
  }

  function ringBell() {
    bellAnimTimer = 0.32;
    audio.ringBell();
    return true;
  }

  function setStageCrowdVisible(v) {
    stageCrowdGroup.visible = Boolean(v);
    return stageCrowdGroup.visible;
  }

  function collidesAt(x, z) {
    const r = BIKE_COLLISION_RADIUS;
    for (let i = 0; i < safeColliders.length; i++) {
      const box = extractAABB(safeColliders[i]);
      if (!box) continue;
      if (x + r > box.minX && x - r < box.maxX && z + r > box.minZ && z - r < box.maxZ) {
        return true;
      }
    }
    return false;
  }

  function updateBicycle(dt, elapsed, keys, isNight) {
    const forward = isKeyPressed(keys, ['KeyW', 'ArrowUp', 'w', 'W', 'up']);
    const backward = isKeyPressed(keys, ['KeyS', 'ArrowDown', 's', 'S', 'down']);
    const turnLeft = isKeyPressed(keys, ['KeyA', 'ArrowLeft', 'a', 'A', 'left']);
    const turnRight = isKeyPressed(keys, ['KeyD', 'ArrowRight', 'd', 'D', 'right']);
    isSprinting = isKeyPressed(keys, ['ShiftLeft', 'ShiftRight', 'Shift', 'shift']);
    isBraking = isKeyPressed(keys, ['Space', ' ', 'space']);

    // Automatically release dock lock as soon as player starts pedaling
    if (isDocked && (forward || backward)) {
      isDocked = false;
      dockedStationId = null;
    }

    const maxSpeed = isSprinting ? 19.0 : 13.0;
    const accel = isSprinting ? 12.6 : 8.6;

    if (isBraking) {
      const decel = 24.0 * dt;
      if (Math.abs(speed) <= decel) speed = 0;
      else speed -= Math.sign(speed) * decel;
    } else if (forward) {
      if (speed < 0) speed += 18.0 * dt;
      else speed = Math.min(maxSpeed, speed + accel * dt);
    } else if (backward) {
      if (speed > 0.35) {
        speed = Math.max(0, speed - 16.5 * dt);
      } else {
        speed = Math.max(-3.6, speed - 5.2 * dt);
      }
    } else {
      // Smooth aerodynamic + tire rolling drag
      speed *= Math.exp(-0.88 * dt);
      const linDrag = 0.55 * dt;
      if (Math.abs(speed) <= linDrag) speed = 0;
      else speed -= Math.sign(speed) * linDrag;
    }

    // Smooth steering with speed-dependent sensitivity
    const steerInput = (turnLeft ? 1 : 0) - (turnRight ? 1 : 0);
    const speedRatio = clamp(Math.abs(speed) / 15.0, 0, 1);
    const maxSteer = lerp(0.54, 0.27, speedRatio);
    const targetSteer = steerInput * maxSteer;
    steerAngle = lerp(steerAngle, targetSteer, clamp(dt * 9.5, 0, 1));

    // Yaw turn kinematics (bike faces local -Z; left turn increases rotation.y)
    let yaw = bikeRoot.rotation.y;
    const absSpd = Math.abs(speed);
    if (absSpd > 0.08) {
      const dirSign = speed >= 0 ? 1 : -1;
      const turnRate = (steerAngle * clamp(absSpd, 0.9, 10.5) * 0.42) * dirSign;
      yaw += turnRate * dt;
    } else if (Math.abs(steerInput) > 0) {
      // Gentle in-place pivot when stationary for easy parking
      yaw += steerInput * 0.95 * dt;
    }
    bikeRoot.rotation.y = yaw;

    // Forward vector along local -Z
    const fwdX = -Math.sin(yaw);
    const fwdZ = -Math.cos(yaw);
    const stepX = fwdX * speed * dt;
    const stepZ = fwdZ * speed * dt;

    // Smooth AABB collision slide (resolve X and Z independently)
    let nextX = clamp(bikeRoot.position.x + stepX, WORLD_BOUNDS.xMin, WORLD_BOUNDS.xMax);
    let nextZ = bikeRoot.position.z;
    let blockedX = false;
    let blockedZ = false;

    if (collidesAt(nextX, nextZ)) {
      nextX = bikeRoot.position.x;
      blockedX = true;
    }

    const candZ = clamp(bikeRoot.position.z + stepZ, WORLD_BOUNDS.zMin, WORLD_BOUNDS.zMax);
    if (collidesAt(nextX, candZ)) {
      blockedZ = true;
    } else {
      nextZ = candZ;
    }

    const movedDist = Math.hypot(nextX - bikeRoot.position.x, nextZ - bikeRoot.position.z);
    totalDistanceM += movedDist;

    if (blockedX && blockedZ) {
      speed *= 0.25;
    } else if (blockedX || blockedZ) {
      speed *= 0.88;
    }

    bikeRoot.position.x = nextX;
    bikeRoot.position.z = nextZ;

    // Bridge elevation & gentle pitch slope matching Hồ Bán Nguyệt arch bridge
    const groundY = sampleRideGroundY(nextX, nextZ);
    bikeRoot.position.y = lerp(bikeRoot.position.y, groundY, clamp(dt * 18, 0, 1));
    const aheadY = sampleRideGroundY(nextX + fwdX * 1.2, nextZ + fwdZ * 1.2);
    const slopePitch = Math.atan2(aheadY - groundY, 1.2);
    playerBike.leanGroup.rotation.x = lerp(playerBike.leanGroup.rotation.x, slopePitch, clamp(dt * 10, 0, 1));

    // Handlebar steering & natural frame lean into turns
    playerBike.frontSteerGroup.rotation.y = steerAngle;
    const targetLean = steerAngle * clamp(speed / 11.5, -0.35, 1.0) * 0.38;
    leanAngle = lerp(leanAngle, targetLean, clamp(dt * 8.5, 0, 1));
    playerBike.leanGroup.rotation.z = leanAngle;

    // Rotating front & rear tires (forward -Z => negative rotation.x)
    const wheelDelta = (speed * dt) / BIKE_WHEEL_RADIUS;
    wheelAngle -= wheelDelta;
    playerBike.frontWheel.rotation.x = wheelAngle;
    playerBike.rearWheel.rotation.x = wheelAngle;

    // Rotating crankset, counter-rotating pedals & cyclist legs
    const pedalRate = forward || backward ? wheelDelta * 0.62 : wheelDelta * 0.14;
    crankAngle -= pedalRate;
    playerBike.crankGroup.rotation.x = crankAngle;
    playerBike.leftPedal.rotation.x = -crankAngle;
    playerBike.rightPedal.rotation.x = -crankAngle;

    if (rider.leftLeg && rider.rightLeg) {
      const legAmp = absSpd > 0.2 ? 0.38 : 0.05;
      rider.leftLeg.rotation.x = -0.52 + Math.sin(crankAngle) * legAmp;
      rider.rightLeg.rotation.x = -0.52 - Math.sin(crankAngle) * legAmp;
    }
    if (rider.upperBody) {
      rider.upperBody.rotation.x = 0.22 + (isSprinting ? 0.12 : 0.0) + Math.sin(elapsed * 2.5) * 0.015;
    }

    // Handlebar bell flick animation
    if (bellAnimTimer > 0) {
      bellAnimTimer = Math.max(0, bellAnimTimer - dt);
      playerBike.bellLever.rotation.y = Math.sin(bellAnimTimer * 48) * 0.45;
    } else {
      playerBike.bellLever.rotation.y = 0;
    }

    // Bike headlight SpotLight + taillight night boost
    const targetSpot = isNight ? 48.0 : 0.0;
    const targetSpill = isNight ? 3.8 : 0.0;
    headlightSpot.intensity = lerp(headlightSpot.intensity, targetSpot, clamp(dt * 4.5, 0, 1));
    headlightSpill.intensity = lerp(headlightSpill.intensity, targetSpill, clamp(dt * 4.5, 0, 1));
    headlightSpot.visible = headlightSpot.intensity > 0.05;
    headlightSpill.visible = headlightSpill.intensity > 0.05;
    playerHeadlightMat.emissiveIntensity = isNight ? 3.2 : 0.7;
    playerTaillightMat.emissiveIntensity = isNight ? (isBraking ? 3.8 : 2.2) : (isBraking ? 2.4 : 0.7);
  }

  function updateStations(elapsed, isNight) {
    const pulse = 0.5 + 0.5 * Math.sin(elapsed * 3.8);
    canopyStripMat.emissiveIntensity = isNight ? 2.4 : 0.3;

    for (let i = 0; i < stations.length; i++) {
      const st = stations[i];
      st.kioskFaceMat.emissiveIntensity = isNight ? 0.85 : 0.22;
      const isTarget = i === targetStationIdx;
      st.dockLedMat.emissiveIntensity = isTarget
        ? 1.4 + pulse * 1.4
        : isNight
          ? 2.1
          : 0.9;

      if (isTarget) {
        const s = 0.92 + pulse * 0.16;
        st.beaconRing.scale.set(s, s, 1);
        st.beaconRing.material.opacity = 0.45 + pulse * 0.42;
        st.beaconPillar.material.opacity = (isNight ? 0.22 : 0.11) + pulse * 0.08;
      }
    }
  }

  function updateStudents(dt, elapsed) {
    for (let i = 0; i < animatedStudents.length; i++) {
      const st = animatedStudents[i];

      if (st.type === 'cotco') {
        st.angle += (st.speed / st.radius) * st.dir * dt;
        const x = Math.cos(st.angle) * st.radius;
        const z = -190.0 + Math.sin(st.angle) * st.radius;
        const vx = -Math.sin(st.angle) * st.dir;
        const vz = Math.cos(st.angle) * st.dir;
        st.root.position.set(x, Math.abs(Math.sin(elapsed * 4.2 + st.phase)) * 0.032, z);
        st.root.rotation.y = Math.atan2(vx, vz);

        const swing = Math.sin(elapsed * 4.2 + st.phase);
        if (st.leftLeg) st.leftLeg.rotation.x = swing * 0.46;
        if (st.rightLeg) st.rightLeg.rotation.x = -swing * 0.46;
        if (st.leftArm) st.leftArm.rotation.x = -swing * 0.36;
        if (st.rightArm) st.rightArm.rotation.x = swing * 0.36;
      } else if (st.type === 'jogger') {
        st.dist += st.speed * dt;
        const sample = sampleTartanTrack(st.dist, st.laneOffset);
        const jogPhase = elapsed * 8.4 + st.phase;
        st.root.position.set(sample.x, Math.abs(Math.sin(jogPhase)) * 0.065, sample.z);
        st.root.rotation.y = Math.atan2(sample.vx, sample.vz);

        const swing = Math.sin(jogPhase);
        if (st.leftLeg) st.leftLeg.rotation.x = swing * 0.72;
        if (st.rightLeg) st.rightLeg.rotation.x = -swing * 0.72;
        if (st.leftArm) st.leftArm.rotation.x = -0.35 - swing * 0.62;
        if (st.rightArm) st.rightArm.rotation.x = -0.35 + swing * 0.62;
        if (st.upperBody) st.upperBody.rotation.x = 0.14;
      } else if (st.type === 'performer' && stageCrowdGroup.visible) {
        const beat = elapsed * 4.6 + st.phase;
        const bounce = Math.abs(Math.sin(beat)) * 0.045;
        st.root.position.set(
          st.baseX + Math.sin(beat * 0.5) * 0.16,
          st.baseY + bounce,
          st.baseZ
        );
        if (st.leftLeg) st.leftLeg.rotation.x = Math.sin(beat) * 0.18;
        if (st.rightLeg) st.rightLeg.rotation.x = -Math.sin(beat) * 0.18;
        if (st.leftArm) {
          st.leftArm.rotation.x = -0.58 + Math.sin(beat * 1.1) * 0.24;
          st.leftArm.rotation.z = -0.06;
        }
        if (st.rightArm) {
          st.rightArm.rotation.x = -0.32 + Math.cos(beat * 1.1) * 0.20;
          st.rightArm.rotation.z = 0.06;
        }
      } else if (st.type === 'spectator' && stageCrowdGroup.visible) {
        const cheer = elapsed * 3.2 + st.phase;
        const isCheering = Math.sin(st.phase * 3.7) > 0.25;
        st.root.position.y = st.baseY + (isCheering ? Math.max(0, Math.sin(cheer)) * 0.02 : 0);
        if (st.leftLeg) st.leftLeg.rotation.x = 0.0;
        if (st.rightLeg) st.rightLeg.rotation.x = 0.0;
        if (st.leftArm) {
          st.leftArm.rotation.x = isCheering ? -0.36 + Math.sin(cheer * 1.2) * 0.18 : -0.08;
          st.leftArm.rotation.z = -0.04;
        }
        if (st.rightArm) {
          st.rightArm.rotation.x = isCheering ? -0.28 + Math.cos(cheer * 1.2) * 0.16 : -0.06;
          st.rightArm.rotation.z = 0.04;
        }
      }
    }
  }

  function updateTraffic(dt, isNight) {
    vehicleMats.headlight.emissiveIntensity = isNight ? 3.4 : 0.75;
    vehicleMats.taillight.emissiveIntensity = isNight ? 2.8 : 0.7;

    const bx = bikeRoot.position.x;
    const bz = bikeRoot.position.z;

    for (let i = 0; i < vehicles.length; i++) {
      const v = vehicles[i];

      let pose;
      if (v.mode === 'loop') {
        pose = sampleLoopPath(v.loop, v.dist);
      } else {
        pose = {
          x: v.x,
          z: v.z,
          yaw: v.dir > 0 ? -Math.PI * 0.5 : Math.PI * 0.5,
          dirX: v.dir,
          dirZ: 0
        };
      }

      // Courteous campus yield: gently slow if cyclist is directly ahead in vehicle lane
      const dxBike = bx - pose.x;
      const dzBike = bz - pose.z;
      const aheadProj = dxBike * pose.dirX + dzBike * pose.dirZ;
      const lateralDist = Math.abs(-dxBike * pose.dirZ + dzBike * pose.dirX);
      const shouldYield = aheadProj > 0 && aheadProj < v.halfLength + 7.5 && lateralDist < 2.6;

      const targetSpd = shouldYield ? 0.0 : v.baseSpeed;
      v.currentSpeed = lerp(v.currentSpeed, targetSpd, clamp(dt * 4.5, 0, 1));

      const step = v.currentSpeed * dt;
      if (v.mode === 'loop') {
        v.dist += step;
        const nextPose = sampleLoopPath(v.loop, v.dist);
        v.group.position.set(nextPose.x, 0, nextPose.z);
        v.group.rotation.y += shortestAngleDiff(v.group.rotation.y, nextPose.yaw) * clamp(dt * 10, 0, 1);
      } else {
        v.x += v.dir * step;
        if (v.dir > 0 && v.x > v.xMax) v.x = v.xMin;
        if (v.dir < 0 && v.x < v.xMin) v.x = v.xMax;
        v.group.position.set(v.x, 0, v.z);
        v.group.rotation.y = pose.yaw;
      }

      const wSpin = step / v.wheelRadius;
      for (let w = 0; w < v.wheels.length; w++) {
        v.wheels[w].rotation.x -= wSpin;
      }
    }
  }

  function updatePigeons(dt, elapsed) {
    for (let i = 0; i < pigeons.length; i++) {
      const p = pigeons[i];
      p.angle += p.angSpeed * dt;

      const x = p.centerX + Math.cos(p.angle) * p.radiusX;
      const z = p.centerZ + Math.sin(p.angle) * p.radiusZ;
      const y = p.baseY + Math.sin(elapsed * 0.9 + p.phase) * 1.65;

      const vx = -Math.sin(p.angle) * p.radiusX * p.angSpeed;
      const vz = Math.cos(p.angle) * p.radiusZ * p.angSpeed;

      p.root.position.set(x, y, z);
      p.root.rotation.y = Math.atan2(-vx, -vz); // Pigeon forward is -Z
      p.root.rotation.z = clamp(-p.angSpeed * 1.15, -0.45, 0.45); // Graceful bank into circle

      // Natural alternating wing-flapping bursts and glides
      const glideGate = 0.32 + 0.68 * Math.max(0, Math.sin(elapsed * 1.15 + p.phase));
      const flap = Math.sin(elapsed * p.flapFreq + p.phase) * 0.78 * glideGate;
      p.leftWing.rotation.z = -flap;
      p.rightWing.rotation.z = flap;
    }
  }

  function update(dt, elapsed, keys, isNight = false) {
    const safeDt = clamp(Number.isFinite(dt) ? dt : 0.016, 0, 0.05);
    internalElapsed = Number.isFinite(elapsed) ? elapsed : internalElapsed + safeDt;

    updateBicycle(safeDt, internalElapsed, keys, Boolean(isNight));
    updateStations(internalElapsed, Boolean(isNight));
    updateStudents(safeDt, internalElapsed);
    updateTraffic(safeDt, Boolean(isNight));
    updatePigeons(safeDt, internalElapsed);
  }

  function getTelemetry() {
    const nearest = getNearestStation();
    const target = stations[targetStationIdx];
    const targetDist = Math.hypot(bikeRoot.position.x - target.x, bikeRoot.position.z - target.z);
    const headingDeg = (((-bikeRoot.rotation.y * 180) / Math.PI) % 360 + 360) % 360;

    return {
      speedMs: Number(speed.toFixed(2)),
      speedKmh: Number((Math.abs(speed) * 3.6).toFixed(1)),
      isSprinting,
      isBraking,
      isDocked,
      dockedStationId,
      viewMode,
      position: {
        x: Number(bikeRoot.position.x.toFixed(2)),
        y: Number(bikeRoot.position.y.toFixed(2)),
        z: Number(bikeRoot.position.z.toFixed(2))
      },
      yaw: Number(bikeRoot.rotation.y.toFixed(3)),
      headingDeg: Math.round(headingDeg),
      totalDistanceM: Math.round(totalDistanceM),
      nearestStation: {
        id: nearest.id,
        name: nearest.name,
        index: nearest.index,
        distance: Number(nearest.distance.toFixed(1)),
        inRange: nearest.inRange
      },
      targetStation: {
        id: target.id,
        name: target.name,
        index: target.index,
        x: target.x,
        z: target.z,
        distance: Number(targetDist.toFixed(1))
      },
      completedTrips,
      visitedCount: visitedStations.size,
      visitedStations: Array.from(visitedStations),
      totalStations: stations.length,
      studentCount: animatedStudents.length,
      vehicleCount: vehicles.length,
      pigeonCount: pigeons.length,
      lastEvent
    };
  }

  // Prime initial transforms for frame 0 (traffic, crowd, pigeons)
  updateStudents(0.016, 0);
  updateTraffic(0.016, false);
  updatePigeons(0.016, 0);

  return {
    bikeRoot,
    stations,
    setViewMode,
    teleportToStation,
    getNearestStation,
    dockOrUndock,
    ringBell,
    setStageCrowdVisible,
    update,
    getTelemetry
  };
}
