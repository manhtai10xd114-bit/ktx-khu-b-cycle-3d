/**
 * Shared 1:1 Coordinate System & Architectural Contract for all Specialist AI Agents.
 * Three.js Right-Handed Y-Up (1 unit = 1 meter):
 *  - X: East (+X) / West (-X)
 *  - Y: Vertical Elevation (0.0 = Asphalt Road)
 *  - Z: South (+Z = Cổng Chính) / North (-Z = Công viên Cột Cờ -> Hồ Bán Nguyệt -> Cụm BE)
 *
 * Road corridors (NO building may encroach into these clear road envelopes!):
 *  - West Avenue:  X in [-66, -50] (centerline X = -58)
 *  - East Avenue:  X in [+50, +66] (centerline X = +58)
 *  - North Cross:  Z in [-258, -242] (centerline Z = -250)
 *  - Mid Cross:    Z in [-138, -122] (centerline Z = -130)
 *  - South Cross:  Z in [+68, +84]   (centerline Z = +76)
 *  - Outer Blvd:   Z in [+126, +146] (centerline Z = +136)
 */

export const ROAD_CORRIDORS = [
  { name: 'West Avenue',  xMin: -65.5, xMax: -50.5, zMin: -295, zMax: 126 },
  { name: 'East Avenue',  xMin:  50.5, xMax:  65.5, zMin: -295, zMax: 126 },
  { name: 'North Cross',  xMin: -140,  xMax:  140,  zMin: -257.5, zMax: -242.5 },
  { name: 'Mid Cross',    xMin: -140,  xMax:  140,  zMin: -137.5, zMax: -122.5 },
  { name: 'South Cross',  xMin: -140,  xMax:  140,  zMin:   68.5, zMax:   83.5 },
  { name: 'Outer Blvd',   xMin: -200,  xMax:  200,  zMin:  127.0, zMax:  145.0 }
];

// 10 Real-World KTX Khu B Public Bicycle Docking Stations (Trạm Xe Đạp KTX — Boris-bike style!)
export const BIKE_STATIONS = [
  { id: 'ST01', name: 'Trạm 01 · Cổng Chính KTX Khu B',     x: -44.0, z:  106.0, yaw:  0.0,           docks: 8 },
  { id: 'ST02', name: 'Trạm 02 · Cụm BA (Sảnh Mint BA1–2)', x: -69.5, z:   58.0, yaw:  Math.PI * 0.5, docks: 8 },
  { id: 'ST03', name: 'Trạm 03 · Cụm BB (Sảnh BB1–BB2)',    x:  69.5, z:   54.0, yaw: -Math.PI * 0.5, docks: 8 },
  { id: 'ST04', name: 'Trạm 04 · Sân Khấu Đa Năng ĐHQG',    x: -44.5, z:  -58.0, yaw:  Math.PI * 0.5, docks: 10 },
  { id: 'ST05', name: 'Trạm 05 · Sân Thể Thao & B5',        x:  69.5, z:  -76.0, yaw: -Math.PI * 0.5, docks: 8 },
  { id: 'ST06', name: 'Trạm 06 · Công Viên Cột Cờ (Nam)',   x: -44.5, z: -148.0, yaw:  Math.PI * 0.5, docks: 8 },
  { id: 'ST07', name: 'Trạm 07 · Cụm BC (Hành lang C1–C4)', x: -69.5, z: -190.0, yaw:  Math.PI * 0.5, docks: 8 },
  { id: 'ST08', name: 'Trạm 08 · Cụm BD (Tháp Cyan D02)',   x:  69.5, z: -162.0, yaw: -Math.PI * 0.5, docks: 8 },
  { id: 'ST09', name: 'Trạm 09 · Quảng Trường Ngôi Sao',    x: -24.0, z: -264.0, yaw:  0.0,           docks: 10 },
  { id: 'ST10', name: 'Trạm 10 · Hồ Bán Nguyệt & Cụm BE',   x:  24.0, z: -298.0, yaw:  Math.PI,       docks: 10 }
];

export const LANDMARK_PRESETS = [
  { id: 'cycle',   key: '1', label: '🚴 Đạp xe',      mode: 'bike',   x: -54.0, y: 0,    z:   96.0, yaw: 0.0 },
  { id: 'stage',   key: '2', label: '🎭 Sân Khấu',    mode: 'orbit',  pos: [0, 6.8, -36],     target: [0, 4.8, -86] },
  { id: 'cotco',   key: '3', label: '🏛 Cột Cờ',      mode: 'orbit',  pos: [50, 52, -120],    target: [-2, 4, -192] },
  { id: 'congchinh', key: '4', label: '📸 Cổng Chính', mode: 'orbit',  pos: [0, 48, 206],      target: [0, 8, -110] },
  { id: 'starbe',  key: '5', label: '⭐ Hồ Bán Nguyệt', mode: 'orbit', pos: [40, 22, -254],    target: [0, 9, -330] },
  { id: 'sports',  key: '6', label: '🏟 Thể Thao',    mode: 'orbit',  pos: [58, 44, 24],      target: [0, 2, -32] }
];

export const TEX_EXT = '.webp';

export function texUrl(name) {
  return `./textures/${name}${TEX_EXT}`;
}

export function modelUrl(name) {
  return `./models/${name}.glb`;
}

export function getBridgeY(z) {
  const u = Math.max(-1, Math.min(1, (z + 324.0) / 28.0));
  return 0.56 + 2.05 * (1.0 - u * u);
}

export function getBridgeHalfWidth(z) {
  const d = Math.abs(z + 324.0);
  return 3.8 + 5.8 * Math.exp(-(d * d) / (12.5 * 12.5));
}
