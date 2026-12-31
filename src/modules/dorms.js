import * as THREE from 'three';
import { ROAD_CORRIDORS, texUrl } from './config.js';

/**
 * KTX Khu B DHQG-HCM — All 5 Dormitory Clusters (BA, BB, BC, BD, BE)
 * 1:1 calibrated from #flycam-khub-congchinh & campus_builder.gd, with strict
 * zero-encroachment verification against ROAD_CORRIDORS in config.js.
 *
 * @param {THREE.Scene} scene
 * @param {THREE.TextureLoader} [texLoader]
 * @returns {{ group: THREE.Group, colliders: Array<{xMin:number, xMax:number, zMin:number, zMax:number, name:string}>, setNightEmission: (v: number) => void }}
 */
export function buildDormitories(scene, texLoader = new THREE.TextureLoader()) {
  const group = new THREE.Group();
  group.name = 'Dormitories_BA_BE';

  const colliders = [];
  const dormWindowMats = [];
  const lobbyGlowMats = [];

  // ---------------------------------------------------------------------------
  // 1. Load & Configure Textures (SRGB + 16x Anisotropy + RepeatWrapping)
  // ---------------------------------------------------------------------------
  const loadDormTex = (name) => {
    const tex = texLoader.load(texUrl(name));
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 16;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  };

  const texLouver   = loadDormTex('dorm_louver_albedo');
  const texEndwall  = loadDormTex('dorm_endwall_albedo');
  const texBd2Cyan  = loadDormTex('dorm_bd2_cyan_albedo');
  const texDayCream = loadDormTex('dorm_day_albedo');
  const texNightEmi = loadDormTex('dorm_night_emission');

  // ---------------------------------------------------------------------------
  // 2. PBR Material Palette (1:1 Saigon Daylight Calibration)
  // ---------------------------------------------------------------------------
  const makeStdMat = (r, g, b, roughness = 0.72, metalness = 0.04) =>
    new THREE.MeshStandardMaterial({
      color: new THREE.Color().setRGB(r, g, b, THREE.SRGBColorSpace),
      roughness,
      metalness
    });

  const makeLouverMat = (r, g, b, mapTex = texLouver, withEmission = true) => {
    const mat = new THREE.MeshStandardMaterial({
      color: new THREE.Color().setRGB(r, g, b, THREE.SRGBColorSpace),
      map: mapTex,
      roughness: 0.74,
      metalness: 0.04
    });
    if (withEmission) {
      mat.emissive = new THREE.Color(0xffffff);
      mat.emissiveMap = texNightEmi;
      mat.emissiveIntensity = 0.0;
      dormWindowMats.push(mat);
    }
    return mat;
  };

  // Louvered long-face residential materials
  const mLouverWhite  = makeLouverMat(0.94, 0.95, 0.97, texLouver, true);
  const mLouverGrey   = makeLouverMat(0.80, 0.85, 0.88, texLouver, true);
  const mLouverSage   = makeLouverMat(0.76, 0.82, 0.72, texLouver, true);
  const mLouverCyan   = makeLouverMat(0.24, 0.78, 0.92, texLouver, true);
  const mLouverRed    = makeLouverMat(0.88, 0.24, 0.30, texLouver, true);
  const mLouverYellow = makeLouverMat(0.96, 0.90, 0.24, texLouver, true);
  const mLouverTeal   = makeLouverMat(0.22, 0.58, 0.72, texLouver, true);

  // Clean painted stucco gable end-wall materials (single central stair slit, no fake balconies)
  const mEndWhite = makeLouverMat(0.94, 0.95, 0.97, texEndwall, false);
  const mEndGrey  = makeLouverMat(0.78, 0.83, 0.87, texEndwall, false);
  const mEndSage  = makeLouverMat(0.75, 0.81, 0.71, texEndwall, false);
  const mEndCyan  = makeLouverMat(0.24, 0.78, 0.92, texEndwall, false);

  // BB2 warm cream/ivory residential balcony material
  const mCream = makeLouverMat(0.94, 0.90, 0.80, texDayCream, true);

  // Exact BD_D02 cyan+yellow signature tower material
  const mBd2 = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0xffffff),
    map: texBd2Cyan,
    emissive: new THREE.Color(0xffffff),
    emissiveMap: texNightEmi,
    emissiveIntensity: 0.0,
    roughness: 0.70,
    metalness: 0.04
  });
  dormWindowMats.push(mBd2);

  // Architectural trim, podium, roof, and structural materials
  const mTealBase    = makeStdMat(0.09, 0.30, 0.40, 0.56, 0.06);
  const mNavyBase    = makeStdMat(0.09, 0.22, 0.48, 0.52, 0.08);
  const mBrownBase   = makeStdMat(0.24, 0.22, 0.20, 0.62, 0.04);
  const mMintPodium  = makeStdMat(0.62, 0.86, 0.84, 0.55, 0.05);
  const mCreamBase   = makeStdMat(0.84, 0.74, 0.62, 0.64, 0.03);
  const mOchreBase   = makeStdMat(0.86, 0.76, 0.58, 0.66, 0.03);
  const mYellowCore  = makeStdMat(0.92, 0.88, 0.20, 0.62, 0.04);
  const mPeachRoof   = makeStdMat(0.88, 0.62, 0.44, 0.74, 0.02);
  const mTerracotta  = makeStdMat(0.76, 0.36, 0.24, 0.78, 0.02);
  const mRoofBlue    = makeStdMat(0.50, 0.74, 0.90, 0.62, 0.12);
  const mCobaltRoof  = makeStdMat(0.05, 0.42, 0.84, 0.50, 0.14);
  const mWhiteRoof   = makeStdMat(0.92, 0.94, 0.96, 0.68, 0.03);
  const mGraniteDark = makeStdMat(0.24, 0.27, 0.32, 0.50, 0.08);
  const mCyanBooth   = makeStdMat(0.08, 0.62, 0.84, 0.36, 0.20);
  const mSteelDark   = makeStdMat(0.22, 0.26, 0.30, 0.38, 0.72);
  const mConcrete    = makeStdMat(0.78, 0.79, 0.78, 0.86, 0.02);
  const mCourtLine   = makeStdMat(0.95, 0.96, 0.97, 0.76, 0.01);

  // Polished Stainless Steel Inox Water Tank material
  const mInox = new THREE.MeshStandardMaterial({
    color: new THREE.Color().setRGB(0.86, 0.89, 0.92, THREE.SRGBColorSpace),
    metalness: 0.88,
    roughness: 0.20
  });

  // Ground-floor commercial / colonnade recessed lobby glass
  const mLobbyGlass = new THREE.MeshStandardMaterial({
    color: new THREE.Color().setRGB(0.14, 0.24, 0.32, THREE.SRGBColorSpace),
    roughness: 0.16,
    metalness: 0.45,
    emissive: new THREE.Color().setRGB(1.0, 0.86, 0.58, THREE.SRGBColorSpace),
    emissiveIntensity: 0.0
  });
  lobbyGlowMats.push(mLobbyGlass);

  // ---------------------------------------------------------------------------
  // 3. Geometry & Collider Helpers
  // ---------------------------------------------------------------------------
  const addBox = (parent, x, y, z, w, h, d, mat, rotY = 0, cast = true, receive = true) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    if (rotY !== 0) mesh.rotation.y = rotY;
    mesh.castShadow = cast;
    mesh.receiveShadow = receive;
    parent.add(mesh);
    return mesh;
  };

  /**
   * Scales UVs per face on a standard BoxGeometry (24 vertices = 6 faces × 4 verts)
   * so long balcony faces snap to integer bays & floors and gable ends always show
   * one centered stair-window slit without stretching.
   */
  const scaleBoxFaceUV = (geom, faceIdx, repeatU, repeatV) => {
    const uv = geom.attributes.uv;
    const base = faceIdx * 4;
    for (let i = 0; i < 4; i++) {
      uv.setXY(base + i, uv.getX(base + i) * repeatU, uv.getY(base + i) * repeatV);
    }
    uv.needsUpdate = true;
  };

  /**
   * Oriented architectural slab using a 6-material BoxGeometry array:
   * [mEnd (+X), mEnd (-X), mTop (+Y), mTop (-Y), mLong (+Z), mLong (-Z)]
   * Ensures long North/South faces display crisp louvered balconies while East/West
   * gable ends display clean painted stucco with a single centered stair slit.
   */
  const addOrientedSlab = (
    parent,
    x,
    y,
    z,
    lenX,
    depZ,
    h,
    rotY,
    mLong,
    mEnd,
    mTop = mWhiteRoof,
    baysPerTile = 10,
    floorsPerTile = 12
  ) => {
    const geom = new THREE.BoxGeometry(lenX, h, depZ);
    const floors = Math.max(1, Math.round(h / 3.1));
    const bays = Math.max(1, Math.round(lenX / 3.1));
    const repU = bays / baysPerTile;
    const repV = floors / floorsPerTile;
    const endRepV = floors / 12;

    // +X / -X gable end-walls: keep 1 centered stair-window column (U=1)
    scaleBoxFaceUV(geom, 0, 1, endRepV);
    scaleBoxFaceUV(geom, 1, 1, endRepV);
    // +Z / -Z long balcony facades: exact integer bay & floor repeat
    scaleBoxFaceUV(geom, 4, repU, repV);
    scaleBoxFaceUV(geom, 5, repU, repV);

    const mesh = new THREE.Mesh(geom, [mEnd, mEnd, mTop, mTop, mLong, mLong]);
    mesh.position.set(x, y, z);
    if (rotY !== 0) mesh.rotation.y = rotY;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };

  /**
   * 3 Horizontal Metallic Silver Cylindrical Inox Water Tanks on dark steel cradles
   * atop a terracotta roof pad (signature of BB1, BB2, and BD_D02).
   */
  const sharedTankCyl = new THREE.CylinderGeometry(0.76, 0.76, 2.7, 18);
  const sharedTankCap = new THREE.SphereGeometry(0.76, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.5);
  const sharedTankNeck = new THREE.CylinderGeometry(0.20, 0.20, 0.22, 10);
  const sharedCradleBar = new THREE.BoxGeometry(1.16, 0.56, 0.16);
  const sharedCradleCross = new THREE.BoxGeometry(0.14, 0.14, 1.85);

  const addInoxTanks = (parent, x, y, z, rotY = 0) => {
    const holder = new THREE.Group();
    holder.position.set(x, y, z);
    if (rotY !== 0) holder.rotation.y = rotY;
    parent.add(holder);

    // Terracotta concrete rooftop pad beneath the 3 tanks
    addBox(holder, 0, 0.10, 0, 8.6, 0.20, 3.8, mTerracotta, 0, true, true);

    for (const offset of [-2.6, 0.0, 2.6]) {
      // Horizontal stainless steel tank barrel (axis along Z)
      const cyl = new THREE.Mesh(sharedTankCyl, mInox);
      cyl.position.set(offset, 1.18, 0);
      cyl.rotation.x = Math.PI * 0.5;
      cyl.castShadow = true;
      cyl.receiveShadow = true;
      holder.add(cyl);

      // Domed stainless steel end caps (+Z and -Z)
      for (const sgn of [-1, 1]) {
        const cap = new THREE.Mesh(sharedTankCap, mInox);
        cap.position.set(offset, 1.18, sgn * 1.35);
        cap.rotation.x = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        cap.scale.set(1, 0.42, 1);
        cap.castShadow = true;
        cap.receiveShadow = true;
        holder.add(cap);
      }

      // Top inspection hatch lid
      const neck = new THREE.Mesh(sharedTankNeck, mInox);
      neck.position.set(offset, 1.98, 0);
      neck.castShadow = true;
      holder.add(neck);

      // Dark steel saddle cradles + longitudinal tie beams
      for (const cz of [-0.82, 0.82]) {
        const leg = new THREE.Mesh(sharedCradleBar, mSteelDark);
        leg.position.set(offset, 0.48, cz);
        leg.castShadow = true;
        leg.receiveShadow = true;
        holder.add(leg);
      }
      for (const cx of [-0.42, 0.42]) {
        const rail = new THREE.Mesh(sharedCradleCross, mSteelDark);
        rail.position.set(offset + cx, 0.28, 0);
        rail.castShadow = true;
        holder.add(rail);
      }
    }
    return holder;
  };

  /**
   * Registers an axis-aligned building footprint collider and validates against ROAD_CORRIDORS.
   */
  const registerCollider = (xMin, xMax, zMin, zMax, name) => {
    for (const road of ROAD_CORRIDORS) {
      const overlaps =
        xMin < road.xMax && xMax > road.xMin && zMin < road.zMax && zMax > road.zMin;
      if (overlaps) {
        console.warn(
          `[dorms.js] Collider "${name}" [${xMin.toFixed(1)}, ${xMax.toFixed(1)}] x [${zMin.toFixed(1)}, ${zMax.toFixed(1)}] overlaps road "${road.name}"!`
        );
      }
    }
    colliders.push({ xMin, xMax, zMin, zMax, name });
  };

  // ---------------------------------------------------------------------------
  // 4. Verified Architectural Archetype Builders
  // ---------------------------------------------------------------------------

  // ARCHETYPE 1: Slender E-W Boulevard White Slab (BA1/BA2, BC1-3, BD3-4)
  const buildEwSlab = (name, tx, tz, lenX, depZ, floors, hasTealBase) => {
    const hTot = floors * 3.10;
    const podH = 6.0;
    const bh = hTot - podH;
    const podW = hasTealBase ? lenX + 0.6 : lenX;
    const podD = hasTealBase ? depZ + 0.6 : depZ;

    if (hasTealBase) {
      addBox(group, tx, podH * 0.5, tz, podW, podH, podD, mTealBase);
      // Recessed ground-floor shaded arcade glazing on South & North fronts
      addBox(group, tx, 2.2, tz + podD * 0.5 + 0.03, lenX - 4.0, 2.8, 0.10, mLobbyGlass);
      addBox(group, tx, 2.2, tz - podD * 0.5 - 0.03, lenX - 4.0, 2.8, 0.10, mLobbyGlass);
    } else {
      addBox(group, tx, podH * 0.5, tz, podW, podH, podD, mEndWhite);
    }

    addOrientedSlab(group, tx, podH + bh * 0.5, tz, lenX, depZ, bh, 0, mLouverWhite, mEndWhite, mWhiteRoof);

    // 12F dark-teal cornice + light-blue sloped metal roof rim + terracotta elevator penthouse
    addBox(group, tx, hTot - 0.9, tz, lenX + 0.45, 1.8, depZ + 0.45, mTealBase);
    addBox(group, tx, hTot + 0.35, tz, lenX + 0.8, 0.65, depZ + 0.8, mRoofBlue);
    addBox(group, tx, hTot + 2.0, tz, 9.0, 2.8, 7.2, mTerracotta);

    registerCollider(tx - podW * 0.5, tx + podW * 0.5, tz - podD * 0.5, tz + podD * 0.5, name);
  };

  // ARCHETYPE 2: Yellow-Core Twin-Slab (BA3-5, BB3, BB5, and 10F cyan BB4)
  const buildYellowTwin = (name, tx, tz, rotY, floors, isCyan) => {
    const holder = new THREE.Group();
    holder.name = name;
    holder.position.set(tx, 0, tz);
    holder.rotation.y = rotY;
    group.add(holder);

    const hTot = floors * 3.10;
    const podH = 6.0;
    const bh = hTot - podH;
    const wMat = isCyan ? mLouverCyan : mLouverWhite;
    const eMat = isCyan ? mEndCyan : mEndWhite;
    const bMat = isCyan ? mNavyBase : mTealBase;

    // 2F continuous dark-teal / navy podium (62.4m × 16.0m)
    addBox(holder, 0, podH * 0.5, 0, 62.4, podH, 16.0, bMat);

    // Left & Right louvered residential wings (each 25.5m × 15.2m)
    for (const wx of [-18.2, 18.2]) {
      addOrientedSlab(holder, wx, podH + bh * 0.5, 0, 25.5, 15.2, bh, 0, wMat, eMat, mWhiteRoof);
      addBox(holder, wx, hTot - 0.85, 0, 25.9, 1.7, 15.7, isCyan ? mCobaltRoof : bMat);
      addBox(holder, wx, hTot + 0.25, 0, 25.0, 0.45, 14.6, mWhiteRoof);
    }

    // Projecting Bright-Yellow Central Core (11.6m × 18.0m, +2.3m taller than wings, peach roof)
    const coreH = bh + 2.3;
    addBox(holder, 0, podH + coreH * 0.5, 0.8, 11.6, coreH, 18.0, mYellowCore);
    // Ground-floor dark entrance portal on the projecting core
    addBox(holder, 0, 2.5, 9.85, 6.2, 4.2, 0.16, mLobbyGlass);
    // Recessed horizontal stair windows along the projecting front face
    for (let fl = 0; fl < floors - 2; fl++) {
      const fy = podH + 1.6 + fl * 3.10;
      addBox(holder, 0, fy, 9.88, 4.8, 1.35, 0.14, mGraniteDark);
    }
    addBox(holder, 0, hTot + 2.55, 0.8, 10.8, 0.45, 17.2, mPeachRoof);

    // Compute exact rotated world-space AABB for collider (handles 0 and ±PI/2 cleanly)
    const localPts = [
      [-31.2, -8.2],
      [ 31.2, -8.2],
      [-31.2,  8.0],
      [ 31.2,  8.0],
      [ -5.8,  9.8],
      [  5.8,  9.8]
    ];
    const c = Math.cos(rotY);
    const s = Math.sin(rotY);
    let xMin = Infinity, xMax = -Infinity, zMin = Infinity, zMax = -Infinity;
    for (const [lx, lz] of localPts) {
      const wx = tx + lx * c + lz * s;
      const wz = tz - lx * s + lz * c;
      if (wx < xMin) xMin = wx;
      if (wx > xMax) xMax = wx;
      if (wz < zMin) zMin = wz;
      if (wz > zMax) zMax = wz;
    }
    registerCollider(xMin, xMax, zMin, zMax, name);
  };

  // ARCHETYPE 3: H-Shaped Twin-Slab Tower (BC 14F Sage-Green & BD 12F Pale Blue-Grey)
  const buildHTower = (name, tx, tz, floors, isSage) => {
    const hTot = floors * 3.10;
    const podH = 6.0;
    const bh = hTot - podH;
    const lMat = isSage ? mLouverSage : mLouverGrey;
    const eMat = isSage ? mEndSage : mEndGrey;
    const bMat = isSage ? mBrownBase : mTealBase;
    const rMat = isSage ? mWhiteRoof : mRoofBlue;

    // 2 parallel N-S slabs (52m long × 13.4m wide, rotated 90° so gable ends face N/S)
    for (const sx of [-12.2, 12.2]) {
      addBox(group, tx + sx, podH * 0.5, tz, 14.0, podH, 52.4, bMat);
      addOrientedSlab(group, tx + sx, podH + bh * 0.5, tz, 52.0, 13.4, bh, Math.PI * 0.5, lMat, eMat, rMat);
      addBox(group, tx + sx, hTot + 0.25, tz, 13.8, 0.50, 52.4, rMat);
    }

    // Recessed central linking core + terracotta rooftop elevator penthouse
    addOrientedSlab(group, tx, hTot * 0.5, tz, 13.0, 16.0, hTot - 0.6, 0, lMat, eMat, mPeachRoof);
    addBox(group, tx, hTot + 1.6, tz, 14.5, 2.8, 13.5, mPeachRoof);

    registerCollider(tx - 19.2, tx + 19.2, tz - 26.2, tz + 26.2, name);
  };

  // ARCHETYPE 4: 16F Symmetrical Open-V Gull-Wing Polychrome BE Hero
  const buildBeGullwing = (tx, tz) => {
    const floors = 16;
    const hTot = floors * 3.10; // 49.6m
    const podH = 6.4;
    const bh = hTot - podH;

    // 2F Warm Beige Colonnade Podium facing South (+Z) with 3D colonnade piers & recessed lobby
    addBox(group, tx, podH * 0.5, tz + 1.4, 30.0, podH, 21.8, mOchreBase);
    addBox(group, tx, podH - 0.55, tz + 13.2, 30.4, 1.1, 2.6, mOchreBase); // Deep colonnade fascia
    addBox(group, tx, 2.8, tz + 12.35, 26.0, 5.2, 0.25, mLobbyGlass);      // Recessed glazed lobby
    for (let px = -13.5; px <= 13.5; px += 4.5) {
      addBox(group, tx + px, (podH - 1.0) * 0.5, tz + 13.9, 0.95, podH - 1.0, 0.95, mOchreBase);
    }

    // Central 2-bay Teal-Blue Spine
    addOrientedSlab(group, tx, podH + bh * 0.5, tz, 11.0, 21.0, bh, 0, mLouverTeal, mEndCyan, mRoofBlue);
    addBox(group, tx, hTot - 1.0, tz, 11.6, 2.0, 21.6, mCobaltRoof);
    addBox(group, tx, hTot + 0.3, tz, 11.2, 0.55, 21.2, mRoofBlue);
    addBox(group, tx, hTot + 1.8, tz, 8.6, 2.5, 8.6, mCobaltRoof);

    // Symmetrical Left (-1) & Right (+1) Angled Open-V Swept Gull-Wings (±11° = ±0.19 rad facing South)
    // Color stripes from center outward: Teal (spine) -> Coral-Red -> Cyan -> Yellow -> Cyan end-cap
    for (const sgn of [-1, 1]) {
      const wing = new THREE.Group();
      wing.position.set(tx + sgn * 5.2, 0, tz);
      wing.rotation.y = -sgn * 0.19; // Sweeps forward toward South (+Z)
      group.add(wing);

      // Segment 1 (Inner 3 bays): Coral-Red / Crimson (16.6m)
      addBox(wing, sgn * 8.2, podH * 0.5, 0, 17.0, podH, 20.4, mNavyBase);
      addOrientedSlab(wing, sgn * 8.2, podH + bh * 0.5, 0, 16.6, 19.6, bh, 0, mLouverRed, mLouverRed, mRoofBlue);

      // Segment 2 (Mid 3 bays): Bright Cyan / Sky-Blue (15.2m)
      addBox(wing, sgn * 23.8, podH * 0.5, 0, 15.6, podH, 20.4, mNavyBase);
      addOrientedSlab(wing, sgn * 23.8, podH + bh * 0.5, 0, 15.2, 19.6, bh, 0, mLouverCyan, mEndCyan, mRoofBlue);

      // Segment 3 (1-bay Vertical Accent Stripe): Bright Yellow (4.2m) + navy base
      addBox(wing, sgn * 33.4, podH * 0.5, 0, 4.4, podH, 20.4, mNavyBase);
      addOrientedSlab(wing, sgn * 33.4, podH + bh * 0.5, 0, 4.2, 20.0, bh, 0, mLouverYellow, mYellowCore, mRoofBlue);

      // Segment 4 (Outer End-Cap): Bright Cyan (4.8m) with clean cyan stucco outer gable end
      addBox(wing, sgn * 37.8, podH * 0.5, 0, 5.2, podH, 20.4, mNavyBase);
      addOrientedSlab(wing, sgn * 37.8, podH + bh * 0.5, 0, 4.8, 19.8, bh, 0, mLouverCyan, mEndCyan, mRoofBlue);

      // Continuous 16F Cobalt-Blue Top Cornice & Light-Blue Flat Roof
      addBox(wing, sgn * 20.4, hTot - 1.0, 0, 41.2, 2.0, 20.6, mCobaltRoof);
      addBox(wing, sgn * 20.4, hTot + 0.3, 0, 40.6, 0.55, 20.0, mRoofBlue);
    }

    // Tight 3-part AABB colliders (Center Colonnade + West Wing + East Wing) so the V-forecourt stays navigable
    registerCollider(tx - 15.2, tx + 15.2, tz - 10.8, tz + 14.4, 'BE_Hero_Core');
    registerCollider(tx - 46.8, tx - 14.0, tz - 10.6, tz + 17.8, 'BE_Hero_WestWing');
    registerCollider(tx + 14.0, tx + 46.8, tz - 10.6, tz + 17.8, 'BE_Hero_EastWing');
  };

  // ARCHETYPE 5: 16F White Open-V Boomerang Tower (NW & NE flanking BE)
  const buildWhiteV = (name, tx, tz, yawFace) => {
    const holder = new THREE.Group();
    holder.name = name;
    holder.position.set(tx, 0, tz);
    holder.rotation.y = yawFace;
    group.add(holder);

    const hTot = 16 * 3.10; // 49.6m
    const podH = 6.2;
    const bh = hTot - podH;

    let xMin = Infinity, xMax = -Infinity, zMin = Infinity, zMax = -Infinity;
    const cosY = Math.cos(yawFace);
    const sinY = Math.sin(yawFace);

    for (const sgn of [-1, 1]) {
      const w = new THREE.Group();
      const wingRot = -sgn * 0.28;
      w.rotation.y = wingRot;
      holder.add(w);

      addBox(w, sgn * 14.5, podH * 0.5, 0, 29.5, podH, 17.5, mGraniteDark);
      addOrientedSlab(w, sgn * 14.5, podH + bh * 0.5, 0, 29.0, 16.8, bh, 0, mLouverWhite, mEndWhite, mWhiteRoof);
      addBox(w, sgn * 14.5, hTot - 0.65, 0, 29.4, 1.3, 17.2, mGraniteDark);
      addBox(w, sgn * 14.5, hTot + 0.25, 0, 28.6, 0.45, 16.4, mWhiteRoof);

      // Accumulate exact world-space AABB corners of this wing
      const cw = Math.cos(wingRot);
      const sw = Math.sin(wingRot);
      const xStart = sgn > 0 ? -0.25 : -29.25;
      const xEnd   = sgn > 0 ?  29.25 :  0.25;
      for (const lx of [xStart, xEnd]) {
        for (const lz of [-8.75, 8.75]) {
          // Wing local -> holder local
          const hx = lx * cw + lz * sw;
          const hz = -lx * sw + lz * cw;
          // Holder local -> world
          const wx = tx + hx * cosY + hz * sinY;
          const wz = tz - hx * sinY + hz * cosY;
          if (wx < xMin) xMin = wx;
          if (wx > xMax) xMax = wx;
          if (wz < zMin) zMin = wz;
          if (wz > zMax) zMax = wz;
        }
      }
    }

    // Central rooftop elevator core
    addBox(holder, 0, hTot + 1.5, 0, 11.0, 2.6, 11.0, mEndWhite);

    registerCollider(xMin, xMax, zMin, zMax, name);
  };

  // ===========================================================================
  // 5. PLACE ALL 5 VERIFIED CLUSTERS (ZERO ENCROACHMENT INTO ROAD_CORRIDORS!)
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // CLUSTER BA — West Front (5 Buildings, all 12F + Mint Podium + Sports Court)
  // Note: BA1/BA2/Mint Podium sit cleanly north of South Cross (zMin=68.5) and
  // west of West Avenue (xMin=-65.5), aligned directly behind Bike Station ST02.
  // ---------------------------------------------------------------------------
  buildEwSlab('BA1_WhiteSlab_South', -92.0, 59.5, 32.0, 14.5, 12, false);
  buildEwSlab('BA2_WhiteSlab_North', -92.0, 32.5, 32.0, 14.5, 12, false);

  // Iconic 2F Mint-Green Commercial Podium linking BA1 & BA2 along West Avenue
  addBox(group, -79.0, 0.35, 46.0, 11.9, 0.70, 42.1, mGraniteDark); // Raised granite plinth
  addBox(group, -79.0, 3.25, 46.0, 11.5, 5.7, 41.5, mMintPodium);
  addBox(group, -79.0, 6.22, 46.0, 11.9, 0.38, 42.0, mWhiteRoof); // Crisp cornice parapet
  // Articulated 2F storefront glazing & vertical aluminum mullions facing West Avenue (+X)
  addBox(group, -73.20, 2.05, 46.0, 0.16, 2.75, 36.4, mLobbyGlass);
  addBox(group, -73.20, 4.82, 46.0, 0.16, 1.48, 36.4, mLobbyGlass);
  addBox(group, -72.72, 3.68, 46.0, 1.15, 0.24, 38.4, mWhiteRoof); // Cantilevered rain canopy
  for (let mz = 28.0; mz <= 64.0; mz += 4.5) {
    addBox(group, -73.12, 3.25, mz, 0.24, 5.5, 0.26, mWhiteRoof);
  }
  registerCollider(-84.75, -73.25, 25.25, 66.75, 'BA_MintPodium');

  // BA3: Inner-East 12F Yellow-Core Twin-Slab (N-S, yellow core projecting East toward West Ave)
  buildYellowTwin('BA3_YellowTwin_InnerEast', -92.0, -14.0, Math.PI * 0.5, 12, false);

  // BA4 & BA5: Outer SW & NW 12F E-W Yellow-Core Twin-Slabs (BA4 shifted to z=57 to clear South Cross!)
  buildYellowTwin('BA4_YellowTwin_SW', -162.0, 57.0, 0.0, 12, false);
  buildYellowTwin('BA5_YellowTwin_NW', -162.0, -8.0, 0.0, 12, false);

  // Terracotta Outdoor Sports Court between BA4 & BA5 (flat receiveShadow only, navigable)
  addBox(group, -162.0, 0.08, 25.0, 38.4, 0.16, 26.4, mConcrete, 0, false, true);
  addBox(group, -162.0, 0.17, 25.0, 36.0, 0.06, 24.0, mTerracotta, 0, false, true);
  // Crisp white court boundary & center lines
  addBox(group, -162.0, 0.205, 14.5, 32.0, 0.02, 0.18, mCourtLine, 0, false, true);
  addBox(group, -162.0, 0.205, 35.5, 32.0, 0.02, 0.18, mCourtLine, 0, false, true);
  addBox(group, -178.0, 0.205, 25.0, 0.18, 0.02, 21.2, mCourtLine, 0, false, true);
  addBox(group, -146.0, 0.205, 25.0, 0.18, 0.02, 21.2, mCourtLine, 0, false, true);
  addBox(group, -162.0, 0.205, 25.0, 0.18, 0.02, 21.2, mCourtLine, 0, false, true);

  // ---------------------------------------------------------------------------
  // CLUSTER BB — East Front (5 Buildings)
  // Note: BB1 sits cleanly south of South Cross (zMax=83.5) at z=98.5 right beside
  // Cổng Chính, while BB4 sits at z=94.0 — zero encroachment into South Cross or Outer Blvd!
  // ---------------------------------------------------------------------------

  // BB1 (Front-West Boulevard Corner Tower: 12F white + 2F teal + blue roof rim + terracotta deck + 3 Inox tanks)
  const bb1X = 92.0, bb1Z = 98.5;
  addBox(group, bb1X, 3.1, bb1Z, 27.2, 6.2, 27.2, mTealBase);
  addBox(group, bb1X - 13.64, 2.3, bb1Z, 0.12, 3.2, 18.0, mLobbyGlass); // West boulevard entrance glazing
  addOrientedSlab(group, bb1X, 6.2 + 15.5, bb1Z, 26.4, 26.0, 31.0, 0, mLouverWhite, mEndWhite, mPeachRoof);
  addBox(group, bb1X, 36.4, bb1Z, 27.0, 1.8, 26.6, mTealBase);
  addBox(group, bb1X, 37.6, bb1Z, 28.0, 0.7, 27.6, mRoofBlue);       // Light-blue metal roof rim
  addBox(group, bb1X, 38.05, bb1Z, 19.5, 0.4, 19.0, mPeachRoof);     // Terracotta inner roof deck
  addInoxTanks(group, bb1X, 38.25, bb1Z, 0);
  registerCollider(bb1X - 13.6, bb1X + 13.6, bb1Z - 13.6, bb1Z + 13.6, 'BB1_WhiteCorner');

  // BB2 (Second Boulevard Tower — BQL_BB: 12F warm cream/ivory + terracotta roof + cream penthouse + 3 Inox tanks)
  const bb2X = 92.0, bb2Z = 38.0;
  addBox(group, bb2X, 3.0, bb2Z, 26.6, 6.0, 26.6, mCreamBase);
  addBox(group, bb2X - 13.34, 2.2, bb2Z, 0.12, 3.0, 17.5, mLobbyGlass);
  addOrientedSlab(group, bb2X, 6.0 + 15.5, bb2Z, 26.0, 26.0, 31.0, 0, mCream, mCream, mPeachRoof, 8, 12);
  addBox(group, bb2X, 37.4, bb2Z, 26.4, 0.8, 26.4, mPeachRoof);
  addBox(group, bb2X + 4.0, 39.0, bb2Z - 2.0, 8.0, 2.8, 7.0, mCreamBase); // Cream stair penthouse
  addInoxTanks(group, bb2X - 4.0, 37.8, bb2Z + 1.0, 0);
  registerCollider(bb2X - 13.3, bb2X + 13.3, bb2Z - 13.3, bb2Z + 13.3, 'BB2_CreamTower');

  // BB3 (Inner-West 12F Yellow-Core Twin-Slab facing West toward East Ave)
  buildYellowTwin('BB3_YellowTwin_InnerWest', 94.0, -18.0, -Math.PI * 0.5, 12, false);

  // BB5 (Outer-East 12F Yellow-Core Twin-Slab facing West)
  buildYellowTwin('BB5_YellowTwin_OuterEast', 162.0, 14.0, -Math.PI * 0.5, 12, false);

  // BB4 (SE Perimeter 10F Bright Cyan+Yellow Twin-Slab — visibly 2F shorter! z=94 clears South Cross)
  buildYellowTwin('BB4_CyanTwin_10F', 160.0, 94.0, 0.0, 10, true);

  // ---------------------------------------------------------------------------
  // CLUSTER BC — West North (3× 12F E-W White Slabs + 2× 14F Sage-Green H-Towers)
  // Note: BC3 shifted slightly south from -238 to -233.5 so zMin=-241.05 clears North Cross (zMax=-242.5)
  // ---------------------------------------------------------------------------
  buildEwSlab('BC1_WhiteSlab', -94.0, -148.0, 32.0, 14.5, 12, true);
  buildEwSlab('BC2_WhiteSlab', -94.0, -198.0, 32.0, 14.5, 12, true);
  buildEwSlab('BC3_WhiteSlab', -94.0, -233.5, 32.0, 14.5, 12, true);

  // 2F White Commercial Connector Podium linking BC2 & BC3
  addBox(group, -94.0, 3.0, -215.75, 22.0, 6.0, 21.0, mEndWhite);
  registerCollider(-105.0, -83.0, -226.25, -205.25, 'BC_RearPodium');

  // 2× 14F Sage-Green H-Shaped Twin-Slab Towers (visibly 2F = 6.2m taller!)
  buildHTower('BC_H1_Sage14F', -166.0, -154.0, 14, true);
  buildHTower('BC_H2_Sage14F', -166.0, -224.0, 14, true);

  // ---------------------------------------------------------------------------
  // CLUSTER BD — East North (Exact BD_D02 + 2× 12F E-W White Slabs + 2× 12F Blue-Grey H-Towers)
  // Note: BD_D02 shifted slightly north to -152.5 to clear Mid Cross (zMin=-137.5),
  // and BD4 shifted slightly south to -233.5 to clear North Cross (zMax=-242.5).
  // ---------------------------------------------------------------------------
  const bd2X = 92.0, bd2Z = -152.5;
  addBox(group, bd2X, 3.2, bd2Z, 27.0, 6.4, 27.0, mNavyBase);
  addBox(group, bd2X - 13.54, 2.3, bd2Z, 0.12, 3.2, 18.0, mLobbyGlass);
  // 10F residential shaft mapped 1:1 with exact dorm_bd2_cyan_albedo (cyan+yellow accent tower)
  const bd2Shaft = new THREE.Mesh(
    new THREE.BoxGeometry(26.4, 28.8, 26.4),
    [mBd2, mBd2, mCobaltRoof, mCobaltRoof, mBd2, mBd2]
  );
  bd2Shaft.position.set(bd2X, 6.4 + 14.4, bd2Z);
  bd2Shaft.castShadow = true;
  bd2Shaft.receiveShadow = true;
  group.add(bd2Shaft);
  addBox(group, bd2X, 36.2, bd2Z, 27.0, 2.0, 27.0, mCobaltRoof);
  addBox(group, bd2X, 37.5, bd2Z, 27.2, 0.6, 27.2, mCobaltRoof);
  addBox(group, bd2X, 38.0, bd2Z, 13.0, 0.4, 10.0, mPeachRoof);
  addInoxTanks(group, bd2X, 38.2, bd2Z, 0);
  registerCollider(bd2X - 13.5, bd2X + 13.5, bd2Z - 13.5, bd2Z + 13.5, 'BD_D02_CyanHero');

  buildEwSlab('BD3_WhiteSlab', 94.0, -198.0, 32.0, 14.5, 12, true);
  buildEwSlab('BD4_WhiteSlab', 94.0, -233.5, 32.0, 14.5, 12, true);

  // 2× 12F Pale Blue-Grey H-Shaped Twin-Slab Towers
  buildHTower('BD_H1_BlueGrey12F', 166.0, -154.0, 12, false);
  buildHTower('BD_H2_BlueGrey12F', 166.0, -224.0, 12, false);

  // ---------------------------------------------------------------------------
  // CLUSTER BE — Center North (16F Polychrome Gull-Wing Hero + 2× 16F White Open-V + Bike Shelter)
  // ---------------------------------------------------------------------------
  buildBeGullwing(0.0, -386.0);
  buildWhiteV('BE_NW_WhiteBoomerang16F', -96.0, -338.0,  0.38);
  buildWhiteV('BE_NE_WhiteBoomerang16F',  96.0, -338.0, -0.38);

  // Cyan-Blue Corrugated Bike Parking Shelter behind BE_NW (grounded with steel posts & concrete pad)
  const shX = -135.5, shZ = -332.0;
  addBox(group, shX, 0.05, shZ, 18.6, 0.10, 34.6, mConcrete, 0, false, true);
  addBox(group, shX, 2.55, shZ, 18.0, 0.35, 34.0, mCyanBooth, 0, true, true);
  const postGeom = new THREE.CylinderGeometry(0.11, 0.13, 2.5, 8);
  for (const px of [-7.6, 0.0, 7.6]) {
    for (const pz of [-15.0, -7.5, 0.0, 7.5, 15.0]) {
      const post = new THREE.Mesh(postGeom, mSteelDark);
      post.position.set(shX + px, 1.3, shZ + pz);
      post.castShadow = true;
      post.receiveShadow = true;
      group.add(post);
    }
  }
  registerCollider(shX - 9.0, shX + 9.0, shZ - 17.0, shZ + 17.0, 'BE_CyanBikeShelter');

  // Attach entire dormitory complex to the scene
  if (scene) {
    scene.add(group);
  }

  // ---------------------------------------------------------------------------
  // 6. Night Emission Controller
  // ---------------------------------------------------------------------------
  function setNightEmission(v) {
    const val = Math.max(0, Number(v) || 0);
    for (const mat of dormWindowMats) {
      mat.emissiveIntensity = val;
    }
    for (const mat of lobbyGlowMats) {
      mat.emissiveIntensity = val * 0.48;
    }
  }

  return { group, colliders, setNightEmission };
}
