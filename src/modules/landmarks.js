import * as THREE from 'three';
import {
  ROAD_CORRIDORS,
  BIKE_STATIONS,
  texUrl,
  modelUrl,
  getBridgeY,
  getBridgeHalfWidth
} from './config.js';

/**
 * Deterministic PRNG (Mulberry32) so tree placement, scale, and rotation
 * stay consistent across reloads.
 */
function createRng(seed = 2026) {
  let s = seed >>> 0;
  return function next() {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function isInsideRoadCorridor(x, z, margin = 0.0) {
  for (const r of ROAD_CORRIDORS) {
    if (
      x >= r.xMin - margin &&
      x <= r.xMax + margin &&
      z >= r.zMin - margin &&
      z <= r.zMax + margin
    ) {
      return true;
    }
  }
  return false;
}

function isNearBikeStation(x, z, minDist = 4.6) {
  const minDistSq = minDist * minDist;
  for (const st of BIKE_STATIONS) {
    const dx = x - st.x;
    const dz = z - st.z;
    if (dx * dx + dz * dz < minDistSq) {
      return true;
    }
  }
  return false;
}

function configureTexture(tex, { srgb = true, repeatX = 1, repeatY = 1, wrap = false } = {}) {
  if (!tex) return null;
  if (srgb) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.anisotropy = 16;
  if (wrap || repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.needsUpdate = true;
  return tex;
}

function loadTextureSafe(texLoader, name, opts = {}) {
  const tex = texLoader.load(texUrl(name));
  return configureTexture(tex, opts);
}

/**
 * Prepares a loaded GLTF scene for crisp shadows & foliage rendering.
 */
function prepareGltfPrototype(gltf, { isFoliage = false } = {}) {
  const root = gltf.scene;
  root.traverse((child) => {
    if (!child.isMesh) return;
    child.castShadow = true;
    child.receiveShadow = true;
    const mats = Array.isArray(child.material) ? child.material : [child.material];
    for (const m of mats) {
      if (!m) continue;
      if (m.map) {
        m.map.anisotropy = 16;
      }
      if (isFoliage) {
        if (m.transparent || m.alphaMap || (m.map && m.alphaTest > 0)) {
          m.alphaTest = Math.max(m.alphaTest || 0, 0.42);
          m.transparent = false;
          m.depthWrite = true;
        }
        m.side = THREE.DoubleSide;
      }
    }
  });
  return root;
}

/**
 * Builds a D-shaped semicircular solid arc ring (north-bulging from centerZ).
 * Winding verified: top face +Y, inner wall toward center, outer wall outward.
 */
function buildArcRingGeometry(centerX, centerZ, rIn, rOut, height, segs = 48, uvScale = 0.22) {
  const positions = [];
  const uvs = [];

  const pushTri = (a, b, c, ua, ub, uc) => {
    positions.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
    uvs.push(ua[0], ua[1], ub[0], ub[1], uc[0], uc[1]);
  };

  for (let i = 0; i < segs; i++) {
    const a0 = (Math.PI * i) / segs;
    const a1 = (Math.PI * (i + 1)) / segs;
    const c0 = Math.cos(a0);
    const s0 = Math.sin(a0);
    const c1 = Math.cos(a1);
    const s1 = Math.sin(a1);

    const p0 = [centerX + c0 * rIn, height, centerZ - s0 * rIn];
    const p1 = [centerX + c0 * rOut, height, centerZ - s0 * rOut];
    const p2 = [centerX + c1 * rOut, height, centerZ - s1 * rOut];
    const p3 = [centerX + c1 * rIn, height, centerZ - s1 * rIn];

    const b0 = [p0[0], 0, p0[2]];
    const b1 = [p1[0], 0, p1[2]];
    const b2 = [p2[0], 0, p2[2]];
    const b3 = [p3[0], 0, p3[2]];

    // Top surface (+Y normal)
    pushTri(
      p0, p1, p2,
      [p0[0] * uvScale, p0[2] * uvScale],
      [p1[0] * uvScale, p1[2] * uvScale],
      [p2[0] * uvScale, p2[2] * uvScale]
    );
    pushTri(
      p0, p2, p3,
      [p0[0] * uvScale, p0[2] * uvScale],
      [p2[0] * uvScale, p2[2] * uvScale],
      [p3[0] * uvScale, p3[2] * uvScale]
    );

    // Inner vertical wall (inward normal)
    const arcLen0 = a0 * rIn * uvScale;
    const arcLen1 = a1 * rIn * uvScale;
    const vh = height * uvScale;
    pushTri(b0, p0, b3, [arcLen0, 0], [arcLen0, vh], [arcLen1, 0]);
    pushTri(p0, p3, b3, [arcLen0, vh], [arcLen1, vh], [arcLen1, 0]);

    // Outer vertical wall (outward normal)
    const oLen0 = a0 * rOut * uvScale;
    const oLen1 = a1 * rOut * uvScale;
    pushTri(b1, b2, p1, [oLen0, 0], [oLen1, 0], [oLen0, vh]);
    pushTri(p1, b2, p2, [oLen0, vh], [oLen1, 0], [oLen1, vh]);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds a flat north-bulging semicircular fan disc at elevation y.
 * Winding verified: +Y normal.
 */
function buildSemicircleFanGeometry(centerX, centerZ, radius, y, segs = 48, uvScale = 0.03) {
  const positions = [];
  const uvs = [];
  const cUv = [0.5, 0.5];

  for (let i = 0; i < segs; i++) {
    const a0 = (Math.PI * i) / segs;
    const a1 = (Math.PI * (i + 1)) / segs;
    const x0 = centerX + Math.cos(a0) * radius;
    const z0 = centerZ - Math.sin(a0) * radius;
    const x1 = centerX + Math.cos(a1) * radius;
    const z1 = centerZ - Math.sin(a1) * radius;

    positions.push(centerX, y, centerZ, x0, y, z0, x1, y, z1);
    uvs.push(
      cUv[0], cUv[1],
      cUv[0] + Math.cos(a0) * radius * uvScale, cUv[1] + Math.sin(a0) * radius * uvScale,
      cUv[0] + Math.cos(a1) * radius * uvScale, cUv[1] + Math.sin(a1) * radius * uvScale
    );
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.computeVertexNormals();
  return geo;
}

/**
 * Creates a shimmering dark water ShaderMaterial for Hồ Bán Nguyệt
 * with dual-wave surface ripples, Fresnel highlights, and neon pink/cyan reflections.
 */
function createCrescentWaterMaterial() {
  const uniforms = {
    uTime: { value: 0 },
    uNight: { value: 0 },
    uDeepColor: { value: new THREE.Color(0x062030) },
    uShallowColor: { value: new THREE.Color(0x114c61) },
    uNeonPink: { value: new THREE.Color(0xff52bc) },
    uNeonCyan: { value: new THREE.Color(0x28f2d4) },
    uLotus: { value: 0.0 },
    uLakeCenter: { value: new THREE.Vector2(0.0, -302.9) }
  };

  const mat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: /* glsl */ `
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uNight;
      uniform float uLotus;
      uniform vec3 uDeepColor;
      uniform vec3 uShallowColor;
      uniform vec3 uNeonPink;
      uniform vec3 uNeonCyan;
      uniform vec2 uLakeCenter;
      varying vec3 vWorldPos;

      void main() {
        vec2 p = vWorldPos.xz;
        float t = uTime;

        // Fine realistic multi-frequency wind ripples
        float w1 = sin(p.x * 1.15 + t * 1.35) * cos(p.y * 0.95 - t * 1.10);
        float w2 = sin((p.x * 2.35 - p.y * 1.85) + t * 2.05) * 0.45;
        float w3 = cos((p.x * 4.10 + p.y * 3.40) - t * 2.65) * 0.20;

        vec3 N = normalize(vec3(
          cos(p.x * 1.15 + t * 1.35) * 0.045 + cos(p.x * 2.35 - p.y * 1.85 + t * 2.05) * 0.028,
          1.0,
          -sin(p.y * 0.95 - t * 1.10) * 0.045 - sin(p.x * 4.10 + p.y * 3.40 - t * 2.65) * 0.018
        ));

        vec3 V = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.6);

        float distEdge = clamp(length(p - uLakeCenter) / 41.5, 0.0, 1.0);
        float shoreAO = smoothstep(1.0, 0.86, distEdge);
        vec3 dayBase = mix(uDeepColor, uShallowColor, distEdge * 0.72) * (0.78 + 0.22 * shoreAO);
        vec3 nightBase = vec3(0.012, 0.032, 0.068) * (0.7 + 0.3 * shoreAO);
        vec3 baseCol = mix(dayBase, nightBase, clamp(uNight, 0.0, 1.0));

        // Crisp sky & BE facade reflection via Fresnel
        vec3 skyRefl = mix(vec3(0.46, 0.72, 0.92), vec3(0.04, 0.09, 0.20), clamp(uNight, 0.0, 1.0));
        vec3 col = mix(baseCol, skyRefl, clamp(fresnel * 0.68, 0.0, 0.78));

        // Subtle vertical architectural reflections of Polychrome BE & warm windows at night
        float beBand = smoothstep(-344.0, -310.0, p.y) * smoothstep(38.0, 6.0, abs(p.x));
        float rippleStr = 0.65 + 0.35 * sin(p.y * 2.6 + w1 * 3.2 + w2 * 2.4);
        float winColumns = pow(0.5 + 0.5 * sin(p.x * 1.45 + w3 * 1.8), 4.0);
        vec3 beNightRefl = vec3(0.42, 0.34, 0.20) * winColumns * beBand * rippleStr * 0.28 * uNight;
        col += beNightRefl;

        // Crisp specular sun/moon glints on micro-waves
        vec3 L = normalize(vec3(0.44, 0.76, 0.46));
        vec3 H = normalize(L + V);
        float spec = pow(max(dot(N, H), 0.0), 110.0);
        col += vec3(0.95, 0.97, 1.0) * spec * mix(0.65, 0.22, clamp(uNight, 0.0, 1.0));

        // Localized, refined pink/cyan reflection ONLY when Lotus Bridge is active
        if (uLotus > 0.01) {
          float dLotus = length(p - vec2(0.0, -324.0));
          float pinkGlow = exp(-(dLotus * dLotus) / (11.0 * 11.0)) * (0.72 + 0.28 * sin(p.y * 2.2 + w1 * 3.0));
          float bridgeBand = exp(-(p.x * p.x) / (7.2 * 7.2)) * smoothstep(-348.0, -334.0, p.y) * (1.0 - smoothstep(-308.0, -296.0, p.y));
          float cyanShimmer = bridgeBand * (0.68 + 0.32 * cos(p.y * 2.8 + w2 * 3.5));
          float neonGain = uLotus * mix(0.16, 0.88, clamp(uNight, 0.0, 1.0));
          col += uNeonPink * pinkGlow * 0.52 * neonGain;
          col += uNeonCyan * cyanShimmer * 0.36 * neonGain;
        }

        gl_FragColor = vec4(col, 1.0);
      }
    `
  });

  return { mat, uniforms };
}

/**
 * Builds the entire KTX Khu B Road Network, Công Viên Cột Cờ, Star Forecourt,
 * Hồ Bán Nguyệt (with toggleable Illuminated Lotus Bridge), Cổng Chính, and ~75 3D Trees.
 */
export async function buildLandmarksAndRoads(scene, texLoader, gltfLoader) {
  const group = new THREE.Group();
  group.name = 'LandmarksAndRoads';
  scene.add(group);

  const colliders = [];
  const registerCollider = (minX, maxX, minZ, maxZ, name) => {
    colliders.push({ minX, maxX, minZ, maxZ, name });
  };
  const registerBoxCollider = (x, z, sizeX, sizeZ, name) => {
    registerCollider(x - sizeX * 0.5, x + sizeX * 0.5, z - sizeZ * 0.5, z + sizeZ * 0.5, name);
  };
  const registerCircleCollider = (x, z, radius, name) => {
    registerCollider(x - radius, x + radius, z - radius, z + radius, name);
  };

  // Track lights & dynamic materials
  const avenueLights = [];
  const lotusLights = [];
  const wetMaterials = [];
  const flagEntries = [];
  let nightIntensity = 0.0;
  let lotusVisible = false;

  // ===========================================================================
  // 0. LOAD SHARED TEXTURES & PBR MATERIALS
  // ===========================================================================
  const asphaltAlbedo = loadTextureSafe(texLoader, 'asphalt_albedo', {
    srgb: true, repeatX: 78, repeatY: 78, wrap: true
  });
  const asphaltNormal = loadTextureSafe(texLoader, 'asphalt_normal', {
    srgb: false, repeatX: 78, repeatY: 78, wrap: true
  });
  const asphaltRough = loadTextureSafe(texLoader, 'asphalt_rough', {
    srgb: false, repeatX: 78, repeatY: 78, wrap: true
  });

  const asphaltMat = new THREE.MeshStandardMaterial({
    map: asphaltAlbedo,
    normalMap: asphaltNormal,
    color: new THREE.Color(0xb6bcc4),
    normalScale: new THREE.Vector2(0.16, 0.16),
    roughness: 0.94,
    metalness: 0.02,
    envMapIntensity: 0.65
  });

  const makeSidewalkMat = (repX, repY) => {
    const m = new THREE.MeshStandardMaterial({
      map: loadTextureSafe(texLoader, 'sidewalk_paver_albedo', {
        srgb: true, repeatX: repX, repeatY: repY, wrap: true
      }),
      roughness: 0.84,
      metalness: 0.02,
      envMapIntensity: 0.8
    });
    wetMaterials.push({ mat: m, dryRough: 0.84, wetRough: 0.28, dryEnv: 0.8, wetEnv: 1.45 });
    return m;
  };
  const sidewalkMat = makeSidewalkMat(22, 22);

  const parkGrassTex = loadTextureSafe(texLoader, 'grass_park_albedo', {
    srgb: true, repeatX: 2.6, repeatY: 2.7, wrap: true
  });
  const parkGrassMat = new THREE.MeshStandardMaterial({
    map: parkGrassTex,
    roughness: 0.92,
    metalness: 0.0
  });

  const lawnGreenMat = new THREE.MeshStandardMaterial({
    map: loadTextureSafe(texLoader, 'grass_park_albedo', {
      srgb: true, repeatX: 1.4, repeatY: 1.4, wrap: true
    }),
    color: new THREE.Color(0x529b40),
    roughness: 0.90,
    metalness: 0.0
  });

  const cotcoPlazaTex = loadTextureSafe(texLoader, 'cotco_plaza_albedo', { srgb: true });
  const cotcoPlazaMat = new THREE.MeshStandardMaterial({
    map: cotcoPlazaTex,
    roughness: 0.78,
    metalness: 0.02,
    envMapIntensity: 0.85
  });
  wetMaterials.push({ mat: cotcoPlazaMat, dryRough: 0.78, wetRough: 0.26, dryEnv: 0.85, wetEnv: 1.5 });

  const starPlazaTex = loadTextureSafe(texLoader, 'star_plaza_albedo', { srgb: true });
  const starPlazaMat = new THREE.MeshStandardMaterial({
    map: starPlazaTex,
    roughness: 0.74,
    metalness: 0.03,
    envMapIntensity: 0.85
  });
  wetMaterials.push({ mat: starPlazaMat, dryRough: 0.74, wetRough: 0.24, dryEnv: 0.85, wetEnv: 1.5 });

  const gateSignAlbedo = loadTextureSafe(texLoader, 'gate_sign_albedo', { srgb: true });
  const gateSignEmission = loadTextureSafe(texLoader, 'gate_sign_emission', { srgb: true });
  const gateSignMat = new THREE.MeshStandardMaterial({
    map: gateSignAlbedo,
    emissiveMap: gateSignEmission,
    emissive: new THREE.Color(0xffffff),
    emissiveIntensity: 0.12,
    roughness: 0.38,
    metalness: 0.08
  });

  const bridgeTileAlbedo = loadTextureSafe(texLoader, 'bridge_tile_albedo', {
    srgb: true, repeatX: 1, repeatY: 1, wrap: true
  });
  const bridgeTileNormal = loadTextureSafe(texLoader, 'bridge_tile_normal', {
    srgb: false, repeatX: 1, repeatY: 1, wrap: true
  });
  const bridgeTileRough = loadTextureSafe(texLoader, 'bridge_tile_rough', {
    srgb: false, repeatX: 1, repeatY: 1, wrap: true
  });
  const bridgeTileMat = new THREE.MeshStandardMaterial({
    map: bridgeTileAlbedo,
    normalMap: bridgeTileNormal,
    normalScale: new THREE.Vector2(0.45, 0.45),
    roughnessMap: bridgeTileRough,
    roughness: 0.30,
    metalness: 0.12,
    envMapIntensity: 1.15
  });
  wetMaterials.push({ mat: bridgeTileMat, dryRough: 0.30, wetRough: 0.12, dryEnv: 1.15, wetEnv: 1.85 });

  const yellowPaintMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0xdcb342),
    roughness: 0.72,
    metalness: 0.02,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -2
  });
  const whitePaintMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0xe3e6ea),
    roughness: 0.70,
    metalness: 0.02,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -2
  });
  const graniteDarkMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0x3c4450),
    roughness: 0.48,
    metalness: 0.10
  });
  const graniteLightMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0xd1cfc9),
    roughness: 0.70,
    metalness: 0.02
  });
  const gateGraniteMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0x61352b),
    roughness: 0.44,
    metalness: 0.08
  });
  const steelMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0xc2c8d0),
    roughness: 0.28,
    metalness: 0.80
  });
  const goldFinialMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0xe5bd4c),
    roughness: 0.24,
    metalness: 0.86
  });
  const solarPanelMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0x16294f),
    roughness: 0.18,
    metalness: 0.62,
    envMapIntensity: 1.3
  });
  const cobaltMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0x1452bd),
    roughness: 0.36,
    metalness: 0.32
  });
  const cyanBoothMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0x149ed6),
    roughness: 0.34,
    metalness: 0.22
  });
  const tintedGlassMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0x172b3a),
    roughness: 0.12,
    metalness: 0.55,
    envMapIntensity: 1.4
  });
  const redFlagMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0xdb1a1f),
    roughness: 0.62,
    metalness: 0.0,
    side: THREE.DoubleSide
  });

  const neonCyanMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0x6bf5dc),
    emissive: new THREE.Color(0x2ef5d1),
    emissiveIntensity: 0.25,
    roughness: 0.18,
    metalness: 0.1
  });
  const neonGoldMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0xf6d86e),
    emissive: new THREE.Color(0xffc448),
    emissiveIntensity: 0.12,
    roughness: 0.22,
    metalness: 0.1
  });

  // Helper mesh builders
  const addBox = (
    parent,
    [x, y, z],
    [w, h, d],
    mat,
    { rotY = 0, rotZ = 0, cast = true, receive = true } = {}
  ) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    if (rotY) mesh.rotation.y = rotY;
    if (rotZ) mesh.rotation.z = rotZ;
    mesh.castShadow = cast;
    mesh.receiveShadow = receive;
    parent.add(mesh);
    return mesh;
  };

  const addCyl = (
    parent,
    [x, y, z],
    rTop,
    rBot,
    h,
    mat,
    { segs = 16, cast = true, receive = true } = {}
  ) => {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, h, segs), mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = cast;
    mesh.receiveShadow = receive;
    parent.add(mesh);
    return mesh;
  };

  const addNightPointLight = (parent, [x, y, z], colorHex, baseIntensity, distance, targetList) => {
    const lt = new THREE.PointLight(colorHex, 0.0, distance, 1.35);
    lt.position.set(x, y, z);
    lt.castShadow = false;
    parent.add(lt);
    targetList.push({ light: lt, baseIntensity });
    return lt;
  };

  // ===========================================================================
  // 1. ROAD NETWORK & 4-WAY INTERSECTIONS (#flycam-khub-cotco exact match)
  // ===========================================================================
  const roadsGroup = new THREE.Group();
  roadsGroup.name = 'RoadNetwork';
  group.add(roadsGroup);

  // 1400x1400m asphalt ground plane
  const groundMesh = new THREE.Mesh(new THREE.PlaneGeometry(1400, 1400), asphaltMat);
  groundMesh.rotation.x = -Math.PI * 0.5;
  groundMesh.position.set(0, 0, -140);
  groundMesh.receiveShadow = true;
  groundMesh.castShadow = false;
  roadsGroup.add(groundMesh);

  // Helper to collect marking transforms into lean InstancedMeshes
  const yellowTransforms = [];
  const whiteTransforms = [];
  const dummy = new THREE.Object3D();

  const pushMarking = (arr, x, y, z, sx, sz) => {
    dummy.position.set(x, y, z);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(sx, 0.016, sz);
    dummy.updateMatrix();
    arr.push(dummy.matrix.clone());
  };

  const INTERSECTION_Z = [-250, -130, 76];
  const INTERSECTION_X = [-58, 58];
  const CROSS_BREAK = 7.4;

  // 1a. North-South Avenues (West X = -58, East X = +58): double yellow centerlines split around intersections
  const nsSegments = [
    [-305, -250 - CROSS_BREAK],
    [-250 + CROSS_BREAK, -130 - CROSS_BREAK],
    [-130 + CROSS_BREAK, 76 - CROSS_BREAK],
    [76 + CROSS_BREAK, 125]
  ];
  for (const ax of INTERSECTION_X) {
    for (const [z0, z1] of nsSegments) {
      const len = z1 - z0;
      const midZ = (z0 + z1) * 0.5;
      pushMarking(yellowTransforms, ax - 0.16, 0.011, midZ, 0.14, len);
      pushMarking(yellowTransforms, ax + 0.16, 0.011, midZ, 0.14, len);
    }
    // White dashed lane markings along West & East Avenues
    for (let z = -290; z <= 115; z += 11) {
      const nearInt = INTERSECTION_Z.some((iz) => Math.abs(z - iz) < 12.6);
      if (nearInt) continue;
      pushMarking(whiteTransforms, ax - 3.6, 0.011, z, 0.13, 4.4);
      pushMarking(whiteTransforms, ax + 3.6, 0.011, z, 0.13, 4.4);
    }
  }

  // 1b. Cross East-West Avenues (Z = -250, -130, 76, 136)
  for (const az of [-250, -130, 76, 136]) {
    const halfSpan = az === 136 ? 180 : 140;
    if (az === 136) {
      // Continuous Outer Blvd double yellow lines
      pushMarking(yellowTransforms, 0, 0.011, az - 0.16, halfSpan * 2, 0.14);
      pushMarking(yellowTransforms, 0, 0.011, az + 0.16, halfSpan * 2, 0.14);
    } else {
      const ewSegments = [
        [-halfSpan, -58 - CROSS_BREAK],
        [-58 + CROSS_BREAK, 58 - CROSS_BREAK],
        [58 + CROSS_BREAK, halfSpan]
      ];
      for (const [x0, x1] of ewSegments) {
        const len = x1 - x0;
        const midX = (x0 + x1) * 0.5;
        pushMarking(yellowTransforms, midX, 0.011, az - 0.16, len, 0.14);
        pushMarking(yellowTransforms, midX, 0.011, az + 0.16, len, 0.14);
      }
    }
    const dashMax = Math.floor(halfSpan * 0.9);
    for (let x = -dashMax; x <= dashMax; x += 11) {
      if (az !== 136 && INTERSECTION_X.some((ix) => Math.abs(x - ix) < 12.6)) continue;
      pushMarking(whiteTransforms, x, 0.011, az - 3.5, 4.4, 0.13);
      pushMarking(whiteTransforms, x, 0.011, az + 3.5, 4.4, 0.13);
    }
  }

  // 1c. All 6 Main 4-Way Intersections: Double-Yellow RingGeometry Mini-Roundabouts & Zebra Crosswalks
  const innerRingGeo = new THREE.RingGeometry(2.89, 3.03, 48);
  const outerRingGeo = new THREE.RingGeometry(3.17, 3.31, 48);
  innerRingGeo.rotateX(-Math.PI * 0.5);
  outerRingGeo.rotateX(-Math.PI * 0.5);

  for (const ix of INTERSECTION_X) {
    for (const iz of INTERSECTION_Z) {
      // Double-yellow painted mini-roundabout rings
      const rIn = new THREE.Mesh(innerRingGeo, yellowPaintMat);
      rIn.position.set(ix, 0.019, iz);
      rIn.receiveShadow = true;
      rIn.castShadow = false;
      roadsGroup.add(rIn);

      const rOut = new THREE.Mesh(outerRingGeo, yellowPaintMat);
      rOut.position.set(ix, 0.019, iz);
      rOut.receiveShadow = true;
      rOut.castShadow = false;
      roadsGroup.add(rOut);

      // 4 crisp zebra crosswalks framing each intersection
      for (let s = -4; s <= 4; s++) {
        const off = s * 1.15;
        pushMarking(whiteTransforms, ix + off, 0.014, iz - 9.8, 0.55, 3.6);
        pushMarking(whiteTransforms, ix + off, 0.014, iz + 9.8, 0.55, 3.6);
        pushMarking(whiteTransforms, ix - 9.8, 0.014, iz + off, 3.6, 0.55);
        pushMarking(whiteTransforms, ix + 9.8, 0.014, iz + off, 3.6, 0.55);
      }

      // Crisp stop bars outside crosswalks
      pushMarking(whiteTransforms, ix - 3.6, 0.014, iz - 12.6, 6.4, 0.34);
      pushMarking(whiteTransforms, ix + 3.6, 0.014, iz + 12.6, 6.4, 0.34);
      pushMarking(whiteTransforms, ix - 12.6, 0.014, iz + 3.6, 0.34, 6.4);
      pushMarking(whiteTransforms, ix + 12.6, 0.014, iz - 3.6, 0.34, 6.4);
    }
  }

  // Commit instanced road markings (2 draw calls total!)
  const unitBoxGeo = new THREE.BoxGeometry(1, 1, 1);
  const yellowInst = new THREE.InstancedMesh(unitBoxGeo, yellowPaintMat, yellowTransforms.length);
  yellowTransforms.forEach((m, i) => yellowInst.setMatrixAt(i, m));
  yellowInst.instanceMatrix.needsUpdate = true;
  yellowInst.receiveShadow = true;
  yellowInst.castShadow = false;
  roadsGroup.add(yellowInst);

  const whiteInst = new THREE.InstancedMesh(unitBoxGeo, whitePaintMat, whiteTransforms.length);
  whiteTransforms.forEach((m, i) => whiteInst.setMatrixAt(i, m));
  whiteInst.instanceMatrix.needsUpdate = true;
  whiteInst.receiveShadow = true;
  whiteInst.castShadow = false;
  roadsGroup.add(whiteInst);

  // ===========================================================================
  // SHARED STREET FURNITURE BUILDERS (Stone Benches & Solar Streetlamps)
  // ===========================================================================
  const furnitureGroup = new THREE.Group();
  furnitureGroup.name = 'StreetFurniture';
  group.add(furnitureGroup);

  const benchSeatGeo = new THREE.BoxGeometry(1.85, 0.10, 0.52);
  const benchLegGeo = new THREE.BoxGeometry(0.16, 0.44, 0.46);

  const addStoneBench = (x, y, z, rotY = 0) => {
    const holder = new THREE.Group();
    holder.position.set(x, y, z);
    holder.rotation.y = rotY;
    const seat = new THREE.Mesh(benchSeatGeo, graniteLightMat);
    seat.position.set(0, 0.44, 0);
    seat.castShadow = true;
    seat.receiveShadow = true;
    holder.add(seat);

    for (const lx of [-0.65, 0.65]) {
      const leg = new THREE.Mesh(benchLegGeo, graniteLightMat);
      leg.position.set(lx, 0.22, 0);
      leg.castShadow = true;
      leg.receiveShadow = true;
      holder.add(leg);
    }
    furnitureGroup.add(holder);
    registerBoxCollider(x, z, 1.2, 1.2, 'StoneBench');
  };

  const poleGeo = new THREE.CylinderGeometry(0.075, 0.11, 7.2, 10);
  const poleBaseGeo = new THREE.CylinderGeometry(0.16, 0.20, 0.35, 10);
  const lampHeadGeo = new THREE.BoxGeometry(1.15, 0.10, 0.28);
  const lampHousingGeo = new THREE.BoxGeometry(1.22, 0.08, 0.34);
  const pvPanelGeo = new THREE.BoxGeometry(0.95, 0.06, 0.62);

  const addSolarLamp = (x, y, z, rotY = 0) => {
    const holder = new THREE.Group();
    holder.position.set(x, y, z);
    holder.rotation.y = rotY;

    const base = new THREE.Mesh(poleBaseGeo, graniteDarkMat);
    base.position.set(0, 0.175, 0);
    base.castShadow = true;
    base.receiveShadow = true;
    holder.add(base);

    const pole = new THREE.Mesh(poleGeo, steelMat);
    pole.position.set(0, 3.6, 0);
    pole.castShadow = true;
    pole.receiveShadow = true;
    holder.add(pole);

    // Arm & LED luminaire extending along local +X
    const housing = new THREE.Mesh(lampHousingGeo, steelMat);
    housing.position.set(0.55, 7.20, 0);
    housing.castShadow = true;
    holder.add(housing);

    const led = new THREE.Mesh(lampHeadGeo, neonGoldMat);
    led.position.set(0.55, 7.12, 0);
    holder.add(led);

    // Tilted dark-blue PV solar panel atop mast
    const pv = new THREE.Mesh(pvPanelGeo, solarPanelMat);
    pv.position.set(0, 7.52, 0);
    pv.rotation.z = 0.28;
    pv.castShadow = true;
    holder.add(pv);

    furnitureGroup.add(holder);
    registerCircleCollider(x, z, 0.32, 'SolarLamp');
  };

  // ===========================================================================
  // 2. CÔNG VIÊN CỘT CỜ (Z = -190, X in [-49, 49], Z in [-241, -139])
  // ===========================================================================
  const cotCoGroup = new THREE.Group();
  cotCoGroup.name = 'CongVienCotCo';
  group.add(cotCoGroup);

  const cz = -190.0;

  // Perimeter interlocking paver platform (98m x 102m)
  addBox(cotCoGroup, [0, 0.10, cz], [98, 0.20, 102], sidewalkMat, { cast: false, receive: true });

  // Mottled park lawn bed (90m x 94m)
  addBox(cotCoGroup, [0, 0.13, cz], [90, 0.20, 94], parkGrassMat, { cast: false, receive: true });

  // 4 Primary Axial Paver Walkways (N-S, E-W) + 2 Secondary Cross-Walkways (X = ±31)
  const walkNSMat = makeSidewalkMat(1.2, 22);
  const walkEWMat = makeSidewalkMat(21, 1.2);
  const walkSecMat = makeSidewalkMat(0.85, 21);

  addBox(cotCoGroup, [0, 0.145, cz], [4.6, 0.20, 100], walkNSMat, { cast: false, receive: true });
  addBox(cotCoGroup, [0, 0.145, cz], [96, 0.20, 4.6], walkEWMat, { cast: false, receive: true });
  addBox(cotCoGroup, [-31, 0.145, cz], [3.2, 0.20, 94], walkSecMat, { cast: false, receive: true });
  addBox(cotCoGroup, [31, 0.145, cz], [3.2, 0.20, 94], walkSecMat, { cast: false, receive: true });

  // Central Circular Plaza (50m x 50m ultra-sharp textured disc)
  const plazaMesh = new THREE.Mesh(new THREE.PlaneGeometry(50, 50), cotcoPlazaMat);
  plazaMesh.rotation.x = -Math.PI * 0.5;
  plazaMesh.position.set(0, 0.258, cz);
  plazaMesh.receiveShadow = true;
  plazaMesh.castShadow = false;
  cotCoGroup.add(plazaMesh);

  // Raised 2-Tier Dark Charcoal Circular Flagpole Pedestal + Metallic Socket Cap at (0, -190)
  addCyl(cotCoGroup, [0, 0.44, cz], 2.55, 2.75, 0.40, graniteDarkMat, { segs: 36 });
  addCyl(cotCoGroup, [0, 0.72, cz], 1.65, 1.85, 0.22, graniteDarkMat, { segs: 36 });
  addCyl(cotCoGroup, [0, 0.88, cz], 0.36, 0.44, 0.14, steelMat, { segs: 20 });

  // Iconic 24m Tapered Stainless-Steel Flagpole Mast + Gold Finial + Waving Vietnamese Flag
  addCyl(cotCoGroup, [0, 12.9, cz], 0.085, 0.24, 24.0, steelMat, { segs: 16 });
  const finialMat = new THREE.MeshStandardMaterial({ color: 0xf5c842, metalness: 0.9, roughness: 0.22 });
  const finialMesh = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 12), finialMat);
  finialMesh.position.set(0, 25.05, cz);
  finialMesh.castShadow = true;
  cotCoGroup.add(finialMesh);

  let vnFlagTex = null;
  if (typeof document !== 'undefined') {
    const fc = document.createElement('canvas');
    fc.width = 512;
    fc.height = 342;
    const fctx = fc.getContext('2d');
    fctx.fillStyle = '#da251d';
    fctx.fillRect(0, 0, 512, 342);
    fctx.fillStyle = '#ffff00';
    fctx.beginPath();
    const cx = 256, cy = 171, outerR = 96, innerR = 37;
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI * 0.5 + (i * Math.PI) / 5;
      const r = i % 2 === 0 ? outerR : innerR;
      const px = cx + Math.cos(ang) * r;
      const py = cy + Math.sin(ang) * r;
      if (i === 0) fctx.moveTo(px, py);
      else fctx.lineTo(px, py);
    }
    fctx.closePath();
    fctx.fill();
    vnFlagTex = new THREE.CanvasTexture(fc);
    vnFlagTex.colorSpace = THREE.SRGBColorSpace;
    vnFlagTex.anisotropy = 8;
  }
  const vnFlagMat = new THREE.MeshStandardMaterial({
    map: vnFlagTex,
    color: vnFlagTex ? 0xffffff : 0xda251d,
    roughness: 0.58,
    metalness: 0.02,
    side: THREE.DoubleSide
  });
  const mainFlagGeo = new THREE.PlaneGeometry(3.8, 2.55, 12, 5);
  mainFlagGeo.translate(1.9, 0, 0);
  const mainFlagBase = new Float32Array(mainFlagGeo.attributes.position.array);
  const mainFlagMesh = new THREE.Mesh(mainFlagGeo, vnFlagMat);
  mainFlagMesh.position.set(0.10, 23.35, cz);
  mainFlagMesh.castShadow = true;
  cotCoGroup.add(mainFlagMesh);
  flagEntries.push({ mesh: mainFlagMesh, geo: mainFlagGeo, basePos: mainFlagBase, phase: 0.25, span: 3.8 });

  registerCircleCollider(0, cz, 2.85, 'CotCoPedestal');

  addNightPointLight(cotCoGroup, [0, 4.2, cz], 0xffe0a8, 26, 32, avenueLights);

  // White stone benches & solar streetlamps lining all 4 perimeter sidewalks of Công Viên Cột Cờ
  for (const sx of [-34, -14, 14, 34]) {
    addStoneBench(sx, 0.20, cz - 49.0, 0);
    addStoneBench(sx, 0.20, cz + 49.0, Math.PI);
    addSolarLamp(sx + 6.0, 0.20, cz - 50.0, Math.PI * 0.5);
    addSolarLamp(sx + 6.0, 0.20, cz + 50.0, -Math.PI * 0.5);
  }
  for (const sz of [-32, -12, 12, 32]) {
    addStoneBench(-47.2, 0.20, cz + sz, Math.PI * 0.5);
    addStoneBench(47.2, 0.20, cz + sz, -Math.PI * 0.5);
    addSolarLamp(-48.2, 0.20, cz + sz + 5.0, 0);
    addSolarLamp(48.2, 0.20, cz + sz + 5.0, Math.PI);
    if (Math.abs(sz) > 20) {
      addNightPointLight(cotCoGroup, [-52.0, 7.2, cz + sz], 0xffdc9e, 32, 36, avenueLights);
      addNightPointLight(cotCoGroup, [52.0, 7.2, cz + sz], 0xffdc9e, 32, 36, avenueLights);
    }
  }

  // Benches, solar lamps & soft night pools along central lot avenues (Z = -105..+35)
  for (const zb of [-105, -70, -35, 0, 35]) {
    addStoneBench(-46.0, 0.20, zb, Math.PI * 0.5);
    addStoneBench(46.0, 0.20, zb, -Math.PI * 0.5);
    addSolarLamp(-47.2, 0.20, zb + 8.0, 0);
    addSolarLamp(47.2, 0.20, zb + 8.0, Math.PI);
  }
  for (const zl of [-97, -27, 43]) {
    addNightPointLight(furnitureGroup, [-52.0, 7.2, zl], 0xffdc9e, 30, 36, avenueLights);
    addNightPointLight(furnitureGroup, [52.0, 7.2, zl], 0xffdc9e, 30, 36, avenueLights);
  }

  // ===========================================================================
  // 3. CEREMONIAL 5-POINTED STAR FORECOURT (Z = -282) & HỒ BÁN NGUYỆT (Z = -302.9)
  // ===========================================================================
  const crescentGroup = new THREE.Group();
  crescentGroup.name = 'StarForecourtAndHoBanNguyet';
  group.add(crescentGroup);

  // 3a. Coral-Pink Ceremonial Star Forecourt
  const starBaseMat = makeSidewalkMat(8.5, 6.2);
  addBox(crescentGroup, [0, 0.14, -282], [38, 0.28, 28], starBaseMat, { cast: false, receive: true });

  const starMesh = new THREE.Mesh(new THREE.PlaneGeometry(26, 26), starPlazaMat);
  starMesh.rotation.x = -Math.PI * 0.5;
  starMesh.position.set(0, 0.296, -282);
  starMesh.receiveShadow = true;
  starMesh.castShadow = false;
  crescentGroup.add(starMesh);

  // Central dark granite monument stele
  addBox(crescentGroup, [0, 0.44, -282], [1.5, 0.30, 1.5], graniteDarkMat);
  addBox(crescentGroup, [0, 1.45, -282], [1.1, 2.30, 1.1], graniteDarkMat);
  addBox(crescentGroup, [0, 2.72, -282], [0.85, 0.35, 0.85], graniteDarkMat);
  registerBoxCollider(0, -282, 1.6, 1.6, 'StarMonumentStele');

  // 2 Flanking square raised shrub planters (X = ±15.5, Z = -282)
  for (const sx of [-15.5, 15.5]) {
    addBox(crescentGroup, [sx, 0.42, -282], [4.2, 0.56, 4.2], graniteDarkMat);
    addBox(crescentGroup, [sx, 0.72, -282], [3.5, 0.22, 3.5], lawnGreenMat);
    registerBoxCollider(sx, -282, 4.3, 4.3, 'StarPlanter');
  }

  // 3b. D-Shaped Crescent Concrete Coping Rim (R=41.4..43), Outer Beige Promenade (R=43..48.2) & 4 Radial Spurs
  const lakeZ = -302.9;

  const promMat = makeSidewalkMat(1, 1);
  const promMesh = new THREE.Mesh(
    buildArcRingGeometry(0, lakeZ, 43.0, 48.2, 0.36, 48, 0.22),
    promMat
  );
  promMesh.receiveShadow = true;
  promMesh.castShadow = false;
  crescentGroup.add(promMesh);

  const rimMesh = new THREE.Mesh(
    buildArcRingGeometry(0, lakeZ, 41.4, 43.0, 0.52, 48, 0.25),
    graniteDarkMat
  );
  rimMesh.castShadow = true;
  rimMesh.receiveShadow = true;
  crescentGroup.add(rimMesh);

  // Straight southern coping chord along Z = -301.7
  addBox(crescentGroup, [0, 0.26, lakeZ + 1.2], [92.0, 0.52, 3.2], graniteDarkMat);

  // 4 Radial Promenade Spurs
  const spurMat = makeSidewalkMat(0.8, 2.8);
  for (const spA of [0.42, 1.15, 1.99, 2.72]) {
    const px = Math.cos(spA) * 52.0;
    const pz = lakeZ - Math.sin(spA) * 52.0;
    addBox(crescentGroup, [px, 0.16, pz], [3.2, 0.30, 12.0], spurMat, {
      rotY: spA - Math.PI * 0.5,
      cast: false,
      receive: true
    });
  }

  // Permanent Reflective Water Surface of Hồ Bán Nguyệt (always visible day & night!)
  const { mat: waterMat, uniforms: waterUniforms } = createCrescentWaterMaterial();
  const waterMesh = new THREE.Mesh(
    buildSemicircleFanGeometry(0, lakeZ, 41.5, 0.36, 64, 0.025),
    waterMat
  );
  waterMesh.name = 'CrescentWaterSurface';
  waterMesh.receiveShadow = false;
  waterMesh.castShadow = false;
  crescentGroup.add(waterMesh);

  // 3c. Toggleable Arched Glowing Lotus Bridge & Pavilion (toggled via L, cleanly north of Star Plaza!)
  const lotusBridgeGroup = new THREE.Group();
  lotusBridgeGroup.name = 'LotusBridgeGroup';
  lotusBridgeGroup.visible = false;
  crescentGroup.add(lotusBridgeGroup);

  // Clean granite south abutment ramp at Z = -295.4 (clears Star Plaza Z = -282 & stele completely!)
  addBox(lotusBridgeGroup, [0, 0.34, -295.2], [8.2, 0.48, 2.6], graniteDarkMat);

  // Arched glossy tiled pedestrian bridge (Z = -296.0 .. -352.0) using config.js getBridgeY/getBridgeHalfWidth
  const bridgeSteps = 44;
  const deckPos = [];
  const deckUvs = [];
  const fasciaPos = [];
  const railLeftPts = [];
  const railRightPts = [];
  const deckThickness = 0.42;

  for (let i = 0; i <= bridgeSteps; i++) {
    const f = i / bridgeSteps;
    const z = THREE.MathUtils.lerp(-296.0, -352.0, f);
    const y = getBridgeY(z);
    const hw = getBridgeHalfWidth(z);
    railLeftPts.push(new THREE.Vector3(-hw, y, z));
    railRightPts.push(new THREE.Vector3(hw, y, z));

    if (i < bridgeSteps) {
      const f2 = (i + 1) / bridgeSteps;
      const z2 = THREE.MathUtils.lerp(-296.0, -352.0, f2);
      const y2 = getBridgeY(z2);
      const hw2 = getBridgeHalfWidth(z2);

      // Top glossy tiled deck (+Y normal)
      deckPos.push(
        -hw, y, z, hw, y, z, hw2, y2, z2,
        -hw, y, z, hw2, y2, z2, -hw2, y2, z2
      );
      deckUvs.push(
        -hw * 0.45, f * 18.0,
        hw * 0.45, f * 18.0,
        hw2 * 0.45, f2 * 18.0,
        -hw * 0.45, f * 18.0,
        hw2 * 0.45, f2 * 18.0,
        -hw2 * 0.45, f2 * 18.0
      );

      // Solid bridge side fascia & underside soffit
      const yb = y - deckThickness;
      const yb2 = y2 - deckThickness;
      fasciaPos.push(
        -hw, yb, z, -hw, y, z, -hw2, y2, z2,
        -hw, yb, z, -hw2, y2, z2, -hw2, yb2, z2
      );
      fasciaPos.push(
        hw, y, z, hw, yb, z, hw2, yb2, z2,
        hw, y, z, hw2, yb2, z2, hw2, y2, z2
      );
      fasciaPos.push(
        -hw, yb, z, hw2, yb2, z2, hw, yb, z,
        -hw, yb, z, -hw2, yb2, z2, hw2, yb2, z2
      );
    }
  }

  const deckGeo = new THREE.BufferGeometry();
  deckGeo.setAttribute('position', new THREE.Float32BufferAttribute(deckPos, 3));
  deckGeo.setAttribute('uv', new THREE.Float32BufferAttribute(deckUvs, 2));
  deckGeo.computeVertexNormals();
  const deckMesh = new THREE.Mesh(deckGeo, bridgeTileMat);
  deckMesh.castShadow = true;
  deckMesh.receiveShadow = true;
  lotusBridgeGroup.add(deckMesh);

  const fasciaGeo = new THREE.BufferGeometry();
  fasciaGeo.setAttribute('position', new THREE.Float32BufferAttribute(fasciaPos, 3));
  fasciaGeo.computeVertexNormals();
  const fasciaMesh = new THREE.Mesh(fasciaGeo, graniteDarkMat);
  fasciaMesh.castShadow = true;
  fasciaMesh.receiveShadow = true;
  lotusBridgeGroup.add(fasciaMesh);

  // Glowing cyan multi-bar neon handrails + brushed-steel stanchion posts
  const postGeo = new THREE.CylinderGeometry(0.032, 0.036, 1.15, 6);
  for (const sidePts of [railLeftPts, railRightPts]) {
    for (const rh of [0.28, 0.62, 1.08]) {
      const shifted = sidePts.map((p) => new THREE.Vector3(p.x, p.y + rh, p.z));
      const curve = new THREE.CatmullRomCurve3(shifted);
      const rad = rh > 1.0 ? 0.062 : 0.028;
      const tubeMesh = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 52, rad, 8, false),
        neonCyanMat
      );
      tubeMesh.castShadow = false;
      lotusBridgeGroup.add(tubeMesh);
    }
    for (let i = 0; i < sidePts.length; i += 3) {
      const p = sidePts[i];
      const post = new THREE.Mesh(postGeo, steelMat);
      post.position.set(p.x, p.y + 0.58, p.z);
      post.castShadow = false;
      lotusBridgeGroup.add(post);
    }
  }

  // Pink & cyan night lights inside lotusBridgeGroup (centered at Z = -324)
  const lotusCenterY = getBridgeY(-324.0);
  const lotusPinkLight = addNightPointLight(
    lotusBridgeGroup,
    [0, lotusCenterY + 5.2, -324.0],
    0xff5cc7,
    58,
    44,
    lotusLights
  );
  addNightPointLight(
    lotusBridgeGroup,
    [0, getBridgeY(-304.0) + 2.6, -304.0],
    0x30f2d8,
    26,
    28,
    lotusLights
  );
  addNightPointLight(
    lotusBridgeGroup,
    [0, getBridgeY(-344.0) + 2.6, -344.0],
    0x30f2d8,
    26,
    28,
    lotusLights
  );

  // ===========================================================================
  // 4. CỔNG CHÍNH KTX KHU B (Z = +112)
  // ===========================================================================
  const gateGroup = new THREE.Group();
  gateGroup.name = 'CongChinhKTXKhuB';
  group.add(gateGroup);

  const gz = 112.0;

  // Twin manicured entrance lawn islands (X = ±22, Z = 99)
  const islandWalkMat = makeSidewalkMat(6.6, 5.2);
  for (const sx of [-22, 22]) {
    addBox(gateGroup, [sx, 0.12, 99], [30, 0.24, 24], islandWalkMat, { cast: false, receive: true });
    addBox(gateGroup, [sx, 0.16, 99], [26, 0.24, 20], lawnGreenMat, { cast: false, receive: true });
  }

  // Reddish-brown granite main sign wall
  addBox(gateGroup, [0, 1.85, gz], [17.8, 3.4, 1.1], gateGraniteMat);
  registerBoxCollider(0, gz, 18.0, 1.4, 'GateMainWall');

  // Crisp backlit gate sign facing South (+Z toward Outer Blvd)
  const signMesh = new THREE.Mesh(new THREE.PlaneGeometry(16.8, 3.0), gateSignMat);
  signMesh.position.set(0, 1.95, gz + 0.58);
  signMesh.castShadow = false;
  signMesh.receiveShadow = false;
  gateGroup.add(signMesh);

  // Cobalt 5-fin V-wing canopy + twin dark granite structural piers
  for (let k = 0; k < 5; k++) {
    const fy = 4.5 + k * 0.52;
    const fw = 35.6 - k * 0.7;
    const fd = 5.2 - k * 0.3;
    addBox(gateGroup, [0, fy, gz], [fw, 0.24, fd], cobaltMat);
  }
  for (const sx of [-12.2, 12.2]) {
    addBox(gateGroup, [sx, 3.4, gz], [1.1, 6.8, 2.2], graniteDarkMat);
    registerBoxCollider(sx, gz, 1.3, 2.4, 'GateCanopyPier');
  }

  // Twin cyan-roofed guard booths (X = ±29.5, Z = 110.5)
  for (const sx of [-29.5, 29.5]) {
    addBox(gateGroup, [sx, 1.6, gz - 1.5], [4.6, 3.2, 4.2], graniteLightMat);
    addBox(gateGroup, [sx, 2.1, gz - 1.5], [4.68, 1.05, 4.28], tintedGlassMat, { cast: false });
    addBox(gateGroup, [sx, 3.45, gz - 1.5], [6.2, 0.50, 5.8], cyanBoothMat);
    registerBoxCollider(sx, gz - 1.5, 5.0, 4.6, 'GateGuardBooth');
  }

  // Flagpole plinth & 5 tall silver flagpoles with 5 bright red waving flags (Z = 102)
  addBox(gateGroup, [0, 0.54, 102], [16.5, 1.08, 3.2], graniteDarkMat);
  registerBoxCollider(0, 102, 16.8, 3.5, 'GateFlagPlinth');

  const finialGeo = new THREE.SphereGeometry(0.10, 10, 8);
  for (let fi = -2; fi <= 2; fi++) {
    const fx = fi * 3.2;
    addCyl(gateGroup, [fx, 6.2, 102], 0.045, 0.08, 11.4, steelMat, { segs: 10 });

    const finial = new THREE.Mesh(finialGeo, goldFinialMat);
    finial.position.set(fx, 11.96, 102);
    finial.castShadow = true;
    gateGroup.add(finial);

    // Subdivided cloth mesh pinned at hoist edge (local x = 0..2.1)
    const flagGeo = new THREE.PlaneGeometry(2.1, 1.35, 14, 6);
    flagGeo.translate(1.05, 0, 0);
    const basePos = Float32Array.from(flagGeo.attributes.position.array);

    const flagMesh = new THREE.Mesh(flagGeo, redFlagMat);
    flagMesh.position.set(fx + 0.05, 10.95, 102);
    flagMesh.castShadow = true;
    flagMesh.receiveShadow = false;
    gateGroup.add(flagMesh);

    flagEntries.push({
      mesh: flagMesh,
      geo: flagGeo,
      basePos,
      phase: (fi + 2) * 0.78
    });
  }

  addNightPointLight(gateGroup, [0, 5.6, gz + 6.5], 0xffe0a8, 36, 36, avenueLights);

  // ===========================================================================
  // 5. ASYNC GLB LOADING: SHRUBS, LOTUS PAVILION, SHADE TREES & PHƯỢNG VĨ
  // ===========================================================================
  const loadGltfOptional = async (name) => {
    try {
      return await gltfLoader.loadAsync(modelUrl(name));
    } catch (err) {
      console.warn(`[landmarks] Could not load model "${name}":`, err);
      return null;
    }
  };

  const [shrubGltf, lotusGltf, shadeTreeGltf, flameTreeGltf] = await Promise.all([
    loadGltfOptional('ornamental_shrub'),
    loadGltfOptional('lotus_pavilion'),
    loadGltfOptional('tropical_tree'),
    loadGltfOptional('flame_tree')
  ]);

  // 5a. 20 Sculpted Trimmed Shrubs in 4 Symmetrical 5-Point Quincunx Quadrants (Công Viên Cột Cờ)
  if (shrubGltf) {
    const shrubProto = prepareGltfPrototype(shrubGltf, { isFoliage: true });
    const quincunxOffsets = [
      [15.2, 0.0],
      [13.4, -0.22],
      [13.4, 0.22],
      [17.1, -0.20],
      [17.1, 0.20]
    ];
    for (let q = 0; q < 4; q++) {
      const baseA = q * Math.PI * 0.5 + Math.PI * 0.25;
      for (let oi = 0; oi < quincunxOffsets.length; oi++) {
        const [r, da] = quincunxOffsets[oi];
        const sx = Math.cos(baseA + da) * r;
        const sz = cz + Math.sin(baseA + da) * r;
        const inst = shrubProto.clone(true);
        inst.position.set(sx, 0.24, sz);
        inst.rotation.y = baseA + oi * 1.1;
        inst.scale.set(1.15, 0.95, 1.15);
        cotCoGroup.add(inst);
        registerCircleCollider(sx, sz, 0.72, 'OrnamentalShrub');
      }
    }

    // Accent trimmed shrubs atop the 2 Star Forecourt flanking planters
    for (const sx of [-15.5, 15.5]) {
      const accent = shrubProto.clone(true);
      accent.position.set(sx, 0.80, -282);
      accent.scale.set(1.25, 1.05, 1.25);
      crescentGroup.add(accent);
    }
  }

  // 5b. Sculpted Lotus Pavilion Centerpiece inside lotusBridgeGroup (centered at Z = -324)
  const lotusEmissiveMats = [];
  if (lotusGltf) {
    const lotusProto = prepareGltfPrototype(lotusGltf, { isFoliage: false });
    lotusProto.position.set(0, lotusCenterY, -324.0);
    lotusProto.scale.setScalar(1.14);
    lotusProto.traverse((child) => {
      if (child.isMesh && child.material) {
        const mats = Array.isArray(child.material) ? child.material : [child.material];
        for (const m of mats) {
          if (m.emissive) {
            lotusEmissiveMats.push(m);
          }
        }
      }
    });
    lotusBridgeGroup.add(lotusProto);
  }

  // 5c. Campus Courtyard Lawns, Raised Dormitory Sidewalks & Granite Roadside Curbs
  // (Eliminates the endless flat grey asphalt sea outside the 6 actual road corridors!)
  const campusLandGroup = new THREE.Group();
  campusLandGroup.name = 'CampusCourtyardGrounds';
  group.add(campusLandGroup);

  const outerLawnMat = new THREE.MeshStandardMaterial({
    map: loadTextureSafe(texLoader, 'grass_park_albedo', {
      srgb: true, repeatX: 18, repeatY: 18, wrap: true
    }),
    color: new THREE.Color(0x6f9458),
    roughness: 0.94,
    metalness: 0.0
  });
  const blockSidewalkMat = makeSidewalkMat(14, 24);
  const curbMat = new THREE.MeshStandardMaterial({
    color: 0xc2c6cc,
    roughness: 0.78,
    metalness: 0.04
  });

  // Vast surrounding Thủ Đức green campus park base beyond roads (Y = -0.04 under asphalt? No, placed outside road corridors at Y = 0.04!)
  const lawnPads = [
    // West dorm blocks (BA south, BA/BC mid, BC north, Far West greenery)
    { x: -135, z: -26, w: 136, d: 186, mat: blockSidewalkMat, y: 0.06 },
    { x: -135, z: -26, w: 128, d: 178, mat: outerLawnMat, y: 0.085 },
    { x: -135, z: -190, w: 136, d: 102, mat: blockSidewalkMat, y: 0.06 },
    { x: -135, z: -190, w: 128, d: 94, mat: outerLawnMat, y: 0.085 },
    { x: -135, z: -332, w: 136, d: 146, mat: outerLawnMat, y: 0.06 },
    // East dorm blocks (BB south/front, BB/Sports B5 mid, BD north, Far East)
    { x: 135, z: 105, w: 136, d: 40, mat: blockSidewalkMat, y: 0.06 },
    { x: 135, z: -26, w: 136, d: 186, mat: blockSidewalkMat, y: 0.06 },
    { x: 135, z: -26, w: 128, d: 178, mat: outerLawnMat, y: 0.085 },
    { x: 135, z: -190, w: 136, d: 102, mat: blockSidewalkMat, y: 0.06 },
    { x: 135, z: -190, w: 128, d: 94, mat: outerLawnMat, y: 0.085 },
    { x: 135, z: -332, w: 136, d: 146, mat: outerLawnMat, y: 0.06 },
    // North BE landscaped campus park surrounding Hồ Bán Nguyệt & BE towers
    { x: 0, z: -342, w: 98, d: 158, mat: outerLawnMat, y: 0.05 },
    // Outer green perimeter framing (West/East/North/South beyond campus roads)
    { x: -390, z: -140, w: 370, d: 1100, mat: outerLawnMat, y: 0.04 },
    { x: 390, z: -140, w: 370, d: 1100, mat: outerLawnMat, y: 0.04 },
    { x: 0, z: -570, w: 1150, d: 310, mat: outerLawnMat, y: 0.04 },
    { x: 0, z: 320, w: 1150, d: 340, mat: outerLawnMat, y: 0.04 }
  ];
  for (const pad of lawnPads) {
    addBox(campusLandGroup, [pad.x, pad.y * 0.5, pad.z], [pad.w, pad.y, pad.d], pad.mat, {
      cast: false,
      receive: true
    });
  }

  // Crisp raised granite curbs edging West & East Avenues
  for (const cx of [-66.0, -50.0, 50.0, 66.0]) {
    addBox(campusLandGroup, [cx, 0.09, -26], [0.45, 0.18, 186], curbMat, { cast: false, receive: true });
    addBox(campusLandGroup, [cx, 0.09, -190], [0.45, 0.18, 102], curbMat, { cast: false, receive: true });
  }

  // 5d. 360° Distant Thủ Đức Rounded Tropical Treeline & Soft Urban Skyline Silhouette Ring
  const horizonRng = createRng(9090);
  const treeLineCount = 140;
  const distTreeGeo = new THREE.SphereGeometry(14.5, 10, 7, 0, Math.PI * 2, 0, Math.PI * 0.62);
  distTreeGeo.scale(1.25, 0.72, 1.25);
  const distTreeMat = new THREE.MeshStandardMaterial({
    color: 0x3b633c,
    roughness: 0.96,
    metalness: 0.0
  });
  const distTreesInst = new THREE.InstancedMesh(distTreeGeo, distTreeMat, treeLineCount);
  distTreesInst.castShadow = false;
  distTreesInst.receiveShadow = false;

  const skylineCount = 64;
  const skylineGeo = new THREE.BoxGeometry(1, 1, 1);
  skylineGeo.translate(0, 0.5, 0);
  const skylineMat = new THREE.MeshStandardMaterial({
    color: 0x8ea0b5,
    roughness: 0.88,
    metalness: 0.04
  });
  const skylineInst = new THREE.InstancedMesh(skylineGeo, skylineMat, skylineCount);
  skylineInst.castShadow = false;
  skylineInst.receiveShadow = false;

  const dDummy = new THREE.Object3D();
  for (let i = 0; i < treeLineCount; i++) {
    const ang = (i / treeLineCount) * Math.PI * 2 + (horizonRng() - 0.5) * 0.04;
    const rad = 390 + horizonRng() * 95;
    dDummy.position.set(Math.cos(ang) * rad, 0, -135 + Math.sin(ang) * rad);
    dDummy.rotation.set(0, horizonRng() * Math.PI * 2, 0);
    const s = 0.8 + horizonRng() * 0.95;
    dDummy.scale.set(s * 1.15, s * (0.75 + horizonRng() * 0.65), s * 1.15);
    dDummy.updateMatrix();
    distTreesInst.setMatrixAt(i, dDummy.matrix);
  }
  distTreesInst.instanceMatrix.needsUpdate = true;
  campusLandGroup.add(distTreesInst);

  for (let i = 0; i < skylineCount; i++) {
    const ang = (i / skylineCount) * Math.PI * 2 + (horizonRng() - 0.5) * 0.05;
    const rad = 485 + horizonRng() * 115;
    const w = 18 + horizonRng() * 34;
    const d = 16 + horizonRng() * 26;
    const h = 24 + horizonRng() * 64;
    dDummy.position.set(Math.cos(ang) * rad, 0, -135 + Math.sin(ang) * rad);
    dDummy.rotation.set(0, horizonRng() * Math.PI, 0);
    dDummy.scale.set(w, h, d);
    dDummy.updateMatrix();
    skylineInst.setMatrixAt(i, dDummy.matrix);
  }
  skylineInst.instanceMatrix.needsUpdate = true;
  campusLandGroup.add(skylineInst);

  // 5e. ~75 Sculpted 3D Broad-Canopy Shade Trees & Phượng Vĩ Flame Trees
  const treesGroup = new THREE.Group();
  treesGroup.name = 'CampusTrees';
  group.add(treesGroup);

  const shadeProto = shadeTreeGltf ? prepareGltfPrototype(shadeTreeGltf, { isFoliage: true }) : null;
  const flameProto = flameTreeGltf ? prepareGltfPrototype(flameTreeGltf, { isFoliage: true }) : null;

  if (shadeProto || flameProto) {
    const rng = createRng(2026);
    const treeSpecs = []; // { x, y, z, isFlame }

    // 1) Dense L-shaped shade tree groves inside Công Viên Cột Cờ outer lawn bays (20 trees)
    for (const tx of [-39, -24, -10, 10, 24, 39]) {
      treeSpecs.push({ x: tx, y: 0.16, z: -148, isFlame: false });
      treeSpecs.push({ x: tx, y: 0.16, z: -232, isFlame: false });
    }
    for (const tz of [-220, -206, -174, -160]) {
      treeSpecs.push({ x: -39, y: 0.16, z: tz, isFlame: false });
      treeSpecs.push({ x: 39, y: 0.16, z: tz, isFlame: false });
    }

    // 2) West & East Avenue shade trees + occasional red-orange Phượng Vĩ flame trees (22 trees)
    const avenueZs = [-285, -264, -236, -190, -144, -112, -75, -35, 5, 45, 88];
    for (const za of avenueZs) {
      // Shift two specific positions slightly along Z so ST05 (69.5, -76) & ST07 (-69.5, -190) stay wide open
      const zWest = za === -190 ? -180 : za;
      const zEast = za === -75 ? -66 : za;
      treeSpecs.push({ x: -68.0, y: 0.12, z: zWest, isFlame: Math.round(Math.abs(za)) % 7 === 0 });
      treeSpecs.push({ x: 68.0, y: 0.12, z: zEast, isFlame: Math.round(Math.abs(za)) % 5 === 0 });
    }

    // 3) Central athletic field north & south edges (12 trees)
    for (const gx of [-34, -20, -8, 8, 20, 34]) {
      treeSpecs.push({ x: gx, y: 0.15, z: -116, isFlame: false });
      treeSpecs.push({ x: gx, y: 0.15, z: 60, isFlame: false });
    }

    // 4) Hồ Bán Nguyệt crescent promenade outer ring (10 trees, incl. Phượng Vĩ accents)
    for (let i = 0; i < 12; i++) {
      const a = 0.16 + (Math.PI * 0.88 * i) / 11;
      if (Math.abs(Math.cos(a)) < 0.16) continue;
      treeSpecs.push({
        x: Math.cos(a) * 53.5,
        y: 0.16,
        z: lakeZ - Math.sin(a) * 53.5,
        isFlame: i % 5 === 0
      });
    }

    // 5) Cổng Chính entrance lawn islands & boulevard framing (10 trees)
    const gateTrees = [
      { x: -31, y: 0.16, z: 93, isFlame: false },
      { x: -13, y: 0.16, z: 93, isFlame: false },
      { x: -31, y: 0.16, z: 105, isFlame: false },
      { x: 13, y: 0.16, z: 93, isFlame: false },
      { x: 31, y: 0.16, z: 93, isFlame: false },
      { x: 31, y: 0.16, z: 105, isFlame: false },
      { x: -40, y: 0.12, z: 118, isFlame: true },
      { x: 40, y: 0.12, z: 118, isFlame: true },
      { x: -74, y: 0.12, z: 116, isFlame: false },
      { x: 74, y: 0.12, z: 116, isFlame: false }
    ];
    for (const gt of gateTrees) treeSpecs.push(gt);

    for (const spec of treeSpecs) {
      // Strictly guarantee zero encroachment into ROAD_CORRIDORS or BIKE_STATIONS
      if (isInsideRoadCorridor(spec.x, spec.z, 1.4)) continue;
      if (isNearBikeStation(spec.x, spec.z, 4.6)) continue;

      const proto = spec.isFlame && flameProto ? flameProto : shadeProto || flameProto;
      if (!proto) continue;

      const inst = proto.clone(true);
      inst.position.set(spec.x, spec.y, spec.z);
      inst.rotation.y = rng() * Math.PI * 2;
      const sc = 0.92 + rng() * 0.40;
      inst.scale.setScalar(sc);
      treesGroup.add(inst);

      registerCircleCollider(spec.x, spec.z, 0.55, spec.isFlame ? 'FlameTree' : 'ShadeTree');
    }
  }

  // ===========================================================================
  // 6. DYNAMIC STATE CONTROLS & FRAME UPDATE
  // ===========================================================================
  function applyLights() {
    const k = Math.max(0, nightIntensity);
    for (const entry of avenueLights) {
      const v = entry.baseIntensity * k;
      entry.light.intensity = v;
      entry.light.visible = v > 0.01;
    }
    const lotusMul = lotusVisible ? k : 0;
    for (const entry of lotusLights) {
      const v = entry.baseIntensity * lotusMul;
      entry.light.intensity = v;
      entry.light.visible = v > 0.01;
    }
    gateSignMat.emissiveIntensity = 0.14 + k * 1.85;
    neonCyanMat.emissiveIntensity = 0.35 + k * 3.60;
    neonGoldMat.emissiveIntensity = 0.16 + k * 2.80;
    for (const lm of lotusEmissiveMats) {
      lm.emissiveIntensity = 0.45 + k * 2.2;
    }
    waterUniforms.uNight.value = k;
    waterUniforms.uLotus.value = lotusVisible ? 1.0 : 0.0;
  }

  function setLotusVisible(v) {
    lotusVisible = Boolean(v);
    lotusBridgeGroup.visible = lotusVisible;
    applyLights();
  }

  function setNightLights(intensity) {
    nightIntensity = Math.max(0, Number(intensity) || 0);
    applyLights();
  }

  function setRainWetness(wet) {
    const w = THREE.MathUtils.clamp(Number(wet) || 0, 0, 1);
    asphaltMat.roughness = THREE.MathUtils.lerp(0.94, 0.16, w);
    asphaltMat.metalness = THREE.MathUtils.lerp(0.02, 0.24, w);
    asphaltMat.envMapIntensity = THREE.MathUtils.lerp(0.65, 1.95, w);
    const rShade = THREE.MathUtils.lerp(0.71, 0.48, w);
    const gShade = THREE.MathUtils.lerp(0.74, 0.50, w);
    const bShade = THREE.MathUtils.lerp(0.77, 0.53, w);
    asphaltMat.color.setRGB(rShade, gShade, bShade);

    for (const item of wetMaterials) {
      item.mat.roughness = THREE.MathUtils.lerp(item.dryRough, item.wetRough, w);
      item.mat.envMapIntensity = THREE.MathUtils.lerp(item.dryEnv, item.wetEnv, w);
    }
  }

  function update(t) {
    const time = Number(t) || 0;

    // Gentle travelling breeze wave on all Cổng Chính flags + 24m Cột Cờ Vietnamese flag
    for (let i = 0; i < flagEntries.length; i++) {
      const f = flagEntries[i];
      const posAttr = f.geo.attributes.position;
      const arr = posAttr.array;
      const base = f.basePos;
      const invSpan = 1.0 / (f.span || 2.1);
      for (let v = 0; v < arr.length; v += 3) {
        const bx = base[v];
        const by = base[v + 1];
        const u = bx * invSpan;
        const ripple =
          Math.sin(u * 4.8 - time * 4.2 + f.phase) * 0.14 +
          Math.sin(u * 9.2 - time * 6.4 + by * 1.4 + f.phase) * 0.045;
        arr[v + 2] = ripple * u;
      }
      posAttr.needsUpdate = true;
      f.mesh.rotation.y = Math.sin(time * 2.1 + f.phase) * 0.14;
    }

    // Always animate reflective ripples on Hồ Bán Nguyệt
    waterUniforms.uTime.value = time;
    if (lotusVisible && nightIntensity > 0.01) {
      const pulse = 0.92 + 0.08 * Math.sin(time * 2.4);
      lotusPinkLight.intensity = 58 * nightIntensity * pulse;
    }
  }

  // Initialize crisp daytime state
  applyLights();

  return {
    group,
    colliders,
    asphaltMat,
    setLotusVisible,
    setNightLights,
    setRainWetness,
    update
  };
}
