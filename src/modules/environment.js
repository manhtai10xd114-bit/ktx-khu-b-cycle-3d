import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/**
 * Agent 1 — PBR Environment, Procedural Sky Dome, Dynamic Shadow Sun & Saigon Weather System.
 * Coordinates aligned with src/modules/config.js (1 unit = 1m, Y=0 asphalt road, +Z South / -Z North).
 */

const TIME_PRESETS = {
  day: {
    sunDir: new THREE.Vector3(0.46, 0.76, 0.45).normalize(),
    sunColor: new THREE.Color('#fff4df'),
    sunIntensity: 2.75,
    hemiSky: new THREE.Color('#9ed2ff'),
    hemiGround: new THREE.Color('#5a534a'),
    hemiIntensity: 0.56,
    fillColor: new THREE.Color('#96c2f5'),
    fillIntensity: 0.28,
    envIntensity: 0.26,
    fogColor: new THREE.Color('#c8dff2'),
    fogDensity: 0.00118,
    skyZenith: new THREE.Color('#1962bd'),
    skyMid: new THREE.Color('#5faee8'),
    skyHorizon: new THREE.Color('#cde4f7'),
    skyGround: new THREE.Color('#93a9bd'),
    sunDiscColor: new THREE.Color('#fffbe8'),
    sunGlowColor: new THREE.Color('#ffe5ad'),
    sunGlowPower: 14.0,
    sunDiscIntensity: 1.0,
    cloudLight: new THREE.Color('#ffffff'),
    cloudShadow: new THREE.Color('#9bb6d1'),
    cloudCoverage: 0.44,
    cloudDensity: 0.74,
    starIntensity: 0.0,
    ambientScale: 1.0,
    exposure: 1.02
  },
  sunset: {
    sunDir: new THREE.Vector3(-0.82, 0.20, -0.53).normalize(),
    sunColor: new THREE.Color('#ff8e3c'),
    sunIntensity: 2.30,
    hemiSky: new THREE.Color('#ff9f66'),
    hemiGround: new THREE.Color('#34263b'),
    hemiIntensity: 0.42,
    fillColor: new THREE.Color('#5d79be'),
    fillIntensity: 0.20,
    envIntensity: 0.24,
    fogColor: new THREE.Color('#d68b60'),
    fogDensity: 0.00138,
    skyZenith: new THREE.Color('#172b5e'),
    skyMid: new THREE.Color('#9c4c63'),
    skyHorizon: new THREE.Color('#ff883d'),
    skyGround: new THREE.Color('#473542'),
    sunDiscColor: new THREE.Color('#fff0b8'),
    sunGlowColor: new THREE.Color('#ff6b24'),
    sunGlowPower: 7.0,
    sunDiscIntensity: 1.35,
    cloudLight: new THREE.Color('#ffba72'),
    cloudShadow: new THREE.Color('#523d5e'),
    cloudCoverage: 0.50,
    cloudDensity: 0.78,
    starIntensity: 0.10,
    ambientScale: 0.68,
    exposure: 1.00
  },
  bluehour: {
    sunDir: new THREE.Vector3(-0.55, 0.26, -0.79).normalize(),
    sunColor: new THREE.Color('#7ca6db'),
    sunIntensity: 0.38,
    hemiSky: new THREE.Color('#466ea8'),
    hemiGround: new THREE.Color('#182030'),
    hemiIntensity: 0.30,
    fillColor: new THREE.Color('#4d73ab'),
    fillIntensity: 0.14,
    envIntensity: 0.13,
    fogColor: new THREE.Color('#1b2e4d'),
    fogDensity: 0.00168,
    skyZenith: new THREE.Color('#0c1830'),
    skyMid: new THREE.Color('#1e385c'),
    skyHorizon: new THREE.Color('#44648c'),
    skyGround: new THREE.Color('#141e2e'),
    sunDiscColor: new THREE.Color('#b6d2f2'),
    sunGlowColor: new THREE.Color('#5f86b8'),
    sunGlowPower: 6.5,
    sunDiscIntensity: 0.10,
    cloudLight: new THREE.Color('#5a799e'),
    cloudShadow: new THREE.Color('#19283e'),
    cloudCoverage: 0.68,
    cloudDensity: 0.84,
    starIntensity: 0.22,
    ambientScale: 0.32,
    exposure: 0.94
  },
  night: {
    sunDir: new THREE.Vector3(0.48, 0.68, -0.55).normalize(),
    sunColor: new THREE.Color('#6f91c7'),
    sunIntensity: 0.15,
    hemiSky: new THREE.Color('#162747'),
    hemiGround: new THREE.Color('#060910'),
    hemiIntensity: 0.12,
    fillColor: new THREE.Color('#1f365c'),
    fillIntensity: 0.05,
    envIntensity: 0.07,
    fogColor: new THREE.Color('#060d1c'),
    fogDensity: 0.00192,
    skyZenith: new THREE.Color('#02050e'),
    skyMid: new THREE.Color('#071024'),
    skyHorizon: new THREE.Color('#11203d'),
    skyGround: new THREE.Color('#050912'),
    sunDiscColor: new THREE.Color('#e8f2ff'),
    sunGlowColor: new THREE.Color('#4a6da6'),
    sunGlowPower: 18.0,
    sunDiscIntensity: 0.68,
    cloudLight: new THREE.Color('#192a47'),
    cloudShadow: new THREE.Color('#070d1a'),
    cloudCoverage: 0.28,
    cloudDensity: 0.44,
    starIntensity: 1.0,
    ambientScale: 0.12,
    exposure: 0.96
  }
};

const SKY_VERTEX_SHADER = /* glsl */ `
  varying vec3 vWorldDir;
  void main() {
    vWorldDir = position;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const SKY_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  varying vec3 vWorldDir;

  uniform float uTime;
  uniform vec3 uSunDir;
  uniform vec3 uSkyZenith;
  uniform vec3 uSkyMid;
  uniform vec3 uSkyHorizon;
  uniform vec3 uSkyGround;
  uniform vec3 uFogColor;
  uniform vec3 uSunDiscColor;
  uniform vec3 uSunGlowColor;
  uniform float uSunGlowPower;
  uniform float uSunDiscIntensity;
  uniform vec3 uCloudLight;
  uniform vec3 uCloudShadow;
  uniform float uCloudCoverage;
  uniform float uCloudDensity;
  uniform float uStarIntensity;
  uniform float uRainBlend;

  float hash21(vec2 p) {
    p = fract(p * vec2(234.34, 435.345));
    p += dot(p, p + 34.23);
    return fract(p.x * p.y);
  }

  float hash31(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }

  float valueNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.52;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += amp * valueNoise(p);
      p = rot * p * 2.03 + vec2(17.1, 31.7);
      amp *= 0.5;
    }
    return v;
  }

  float cloudField(vec2 uv, float coverage) {
    float n1 = fbm(uv);
    float n2 = fbm(uv * 2.15 + vec2(4.2, -2.7));
    float combined = n1 * 0.68 + n2 * 0.32;
    float threshold = 1.0 - coverage;
    return smoothstep(threshold - 0.16, threshold + 0.24, combined);
  }

  vec3 computeStars(vec3 dir) {
    if (uStarIntensity <= 0.005 || dir.y < 0.02) return vec3(0.0);
    vec3 scaled = dir * 230.0;
    vec3 cell = floor(scaled);
    vec3 local = fract(scaled) - 0.5;

    float rnd = hash31(cell);
    if (rnd < 0.962) return vec3(0.0);

    vec3 offset = vec3(
      hash31(cell + 13.7),
      hash31(cell + 29.3),
      hash31(cell + 51.1)
    ) - 0.5;
    float dist = length(local - offset * 0.55);
    float core = 1.0 - smoothstep(0.02, 0.24, dist);

    float twinkleFreq = 1.8 + hash31(cell + 71.9) * 4.4;
    float twinklePhase = hash31(cell + 97.3) * 62.8318;
    float twinkle = 0.62 + 0.38 * sin(uTime * twinkleFreq + twinklePhase);

    float mag = smoothstep(0.962, 1.0, rnd);
    float brightness = core * twinkle * (0.45 + 0.95 * mag);

    float temp = hash31(cell + 113.5);
    vec3 starTint = mix(vec3(0.76, 0.87, 1.0), vec3(1.0, 0.92, 0.78), temp);
    return starTint * brightness * uStarIntensity * smoothstep(0.02, 0.26, dir.y);
  }

  void main() {
    vec3 dir = normalize(vWorldDir);
    vec3 sunDir = normalize(uSunDir);

    // Base atmospheric vertical gradient
    float h = clamp(dir.y, 0.0, 1.0);
    vec3 skyCol = mix(uSkyHorizon, uSkyMid, smoothstep(0.0, 0.34, h));
    skyCol = mix(skyCol, uSkyZenith, pow(max(smoothstep(0.16, 1.0, h), 0.0001), 0.78));

    // Subtle rainstorm overcast desaturation/darkening of sky backdrop
    vec3 stormSky = mix(uFogColor * 0.82, uSkyZenith * 0.52 + vec3(0.07, 0.09, 0.12), smoothstep(0.0, 0.7, h));
    skyCol = mix(skyCol, stormSky, uRainBlend * 0.68);

    // Solar / Lunar Mie aureole & disc
    float sunCos = max(dot(dir, sunDir), 0.0001);
    float overcastVeil = 1.0 - uRainBlend * 0.82;
    float aureole = pow(sunCos, uSunGlowPower) * 0.42 + pow(sunCos, 88.0) * 0.55;
    skyCol += uSunGlowColor * aureole * (0.5 + 0.5 * uSunDiscIntensity) * overcastVeil * smoothstep(-0.08, 0.12, dir.y);

    float disc = smoothstep(0.9991, 0.99968, sunCos) * uSunDiscIntensity * overcastVeil;
    skyCol += uSunDiscColor * disc * 2.2;

    // Procedural multi-layered clouds
    float cloudAlpha = 0.0;
    if (dir.y > 0.005) {
      float invElev = 1.0 / (dir.y + 0.16);
      vec2 wind = vec2(uTime * 0.009, uTime * 0.0045) * (1.0 + uRainBlend * 0.9);
      vec2 uvMain = dir.xz * invElev * 0.68 + wind;
      vec2 uvHigh = dir.xz / (dir.y + 0.28) * 1.35 - wind * 0.65;

      float effCoverage = mix(uCloudCoverage, 0.88, uRainBlend);
      float cMain = cloudField(uvMain, effCoverage);
      float cHigh = cloudField(uvHigh, effCoverage * 0.78) * 0.45;
      float cTotal = clamp(cMain + cHigh * (1.0 - cMain * 0.65), 0.0, 1.0);

      // Directional self-shadowing toward sun
      float cShadowSample = cloudField(uvMain + sunDir.xz * 0.11, effCoverage);
      float lit = clamp(1.0 - (cShadowSample - cMain) * 1.45, 0.12, 1.0);
      float silverLining = pow(sunCos, 10.0) * (1.0 - cMain * 0.6) * 0.55 * overcastVeil;

      vec3 cLightCol = mix(uCloudLight, uFogColor * 0.76, uRainBlend * 0.65);
      vec3 cDarkCol = mix(uCloudShadow, uFogColor * 0.36, uRainBlend * 0.72);
      vec3 cloudColor = mix(cDarkCol, cLightCol, lit) + uSunGlowColor * silverLining;

      float horizonMask = smoothstep(0.01, 0.22, dir.y);
      cloudAlpha = cTotal * mix(uCloudDensity, 0.92, uRainBlend) * horizonMask;
      skyCol = mix(skyCol, cloudColor, cloudAlpha);
    }

    // Twinkling stars in night sky (occluded by clouds and rain)
    vec3 stars = computeStars(dir);
    skyCol += stars * (1.0 - cloudAlpha * 0.92) * (1.0 - uRainBlend * 0.85);

    // Horizon haze belt matching scene.fog seamlessly
    float horizonBand = exp(-abs(dir.y) * mix(10.5, 6.2, uRainBlend));
    skyCol = mix(skyCol, uFogColor, horizonBand * mix(0.62, 0.88, uRainBlend));

    // Below horizon ground skirt
    if (dir.y < 0.0) {
      float below = smoothstep(0.0, 0.22, -dir.y);
      skyCol = mix(skyCol, mix(uSkyGround, uFogColor * 0.72, 0.45), below);
    }

    gl_FragColor = vec4(skyCol, 1.0);
  }
`;

const FLOOD_VERTEX_SHADER = /* glsl */ `
  varying vec3 vWorldPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const FLOOD_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  varying vec3 vWorldPos;

  uniform float uTime;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uSkyZenith;
  uniform vec3 uSkyHorizon;
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  uniform float uAmbientScale;
  uniform float uRainStrength;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 41.3);
    return fract(p.x * p.y);
  }

  vec2 hash22(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.xx + p3.yz) * p3.zy);
  }

  float noise2(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
      mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  // Computes normal perturbation & visual highlight for staggered expanding raindrop rings
  vec3 rainRings(vec2 xz, float scale, float speed, float seedOffset) {
    vec2 p = xz * scale;
    vec2 cell = floor(p);
    vec2 f = fract(p);

    vec2 grad = vec2(0.0);
    float highlight = 0.0;

    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 neighbor = cell + vec2(float(i), float(j));
        vec2 rnd = hash22(neighbor + seedOffset);
        float cycle = fract(uTime * speed + rnd.x * 6.37);
        vec2 center = vec2(float(i), float(j)) + 0.18 + rnd * 0.64;
        vec2 delta = f - center;
        float dist = length(delta);

        float radius = cycle * 0.62;
        float ringDist = dist - radius;
        float width = 0.055;
        float envelope = exp(-(ringDist * ringDist) / (width * width)) * (1.0 - cycle) * smoothstep(0.0, 0.08, cycle);
        float wave = sin(ringDist * 42.0) * envelope;

        vec2 dir = delta / max(dist, 0.001);
        grad += dir * wave * 0.34;
        highlight += max(0.0, envelope * (1.0 - abs(ringDist) * 14.0));
      }
    }
    return vec3(grad, clamp(highlight, 0.0, 1.0));
  }

  void main() {
    vec2 xz = vWorldPos.xz;
    vec2 flow = vec2(0.32, 0.58) * uTime;

    // Multi-directional storm runoff wave ripples
    float w1 = sin(xz.x * 0.78 + xz.y * 0.52 - uTime * 2.1);
    float w2 = cos(xz.x * 1.35 - xz.y * 0.96 - uTime * 2.8);
    float w3 = sin(xz.x * 2.40 + xz.y * 2.10 - uTime * 3.9);
    float siltA = noise2(xz * 0.14 - flow * 0.25);
    float siltB = noise2(xz * 0.42 - flow * 0.52 + vec2(5.1, -3.4));

    vec2 waveGrad = vec2(
      0.045 * cos(xz.x * 0.78 + xz.y * 0.52 - uTime * 2.1)
      - 0.035 * sin(xz.x * 1.35 - xz.y * 0.96 - uTime * 2.8)
      + 0.024 * cos(xz.x * 2.40 + xz.y * 2.10 - uTime * 3.9),
      0.032 * cos(xz.x * 0.78 + xz.y * 0.52 - uTime * 2.1)
      + 0.028 * sin(xz.x * 1.35 - xz.y * 0.96 - uTime * 2.8)
      + 0.021 * cos(xz.x * 2.40 + xz.y * 2.10 - uTime * 3.9)
    );

    // Distance fade on high-frequency raindrop rings to prevent aliasing
    float camDist = length(cameraPosition - vWorldPos);
    float ringLod = 1.0 - smoothstep(45.0, 165.0, camDist);
    vec3 rings1 = rainRings(xz, 0.68, 0.85, 11.3);
    vec3 rings2 = rainRings(xz + vec2(7.3, 19.1), 1.18, 1.12, 47.9);
    vec2 ringGrad = (rings1.xy + rings2.xy * 0.75) * ringLod * uRainStrength;
    float ringRim = (rings1.z + rings2.z * 0.7) * ringLod * uRainStrength;

    vec3 N = normalize(vec3(-(waveGrad.x + ringGrad.x), 1.0, -(waveGrad.y + ringGrad.y)));
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L = normalize(uSunDir);

    // Turbid Saigon muddy-brown storm water albedo
    vec3 mudDark = vec3(0.18, 0.14, 0.09);
    vec3 mudMid  = vec3(0.31, 0.24, 0.15);
    vec3 mudSilt = vec3(0.39, 0.31, 0.20);
    float siltMix = clamp(siltA * 0.65 + siltB * 0.35 + (w1 + w2 + w3) * 0.04, 0.0, 1.0);
    vec3 baseWater = mix(mudDark, mudMid, smoothstep(0.18, 0.65, siltMix));
    baseWater = mix(baseWater, mudSilt, smoothstep(0.65, 0.95, siltMix) * 0.55);

    // Diffuse lighting on murky water body
    float ndl = max(dot(N, L), 0.0);
    vec3 waterBody = baseWater * (uAmbientScale * 0.65 + uSunColor * ndl * 0.42);

    // Schlick Fresnel sky reflection
    float ndv = max(dot(N, V), 0.0);
    float fresnel = 0.05 + 0.95 * pow(max(1.0 - ndv, 0.0001), 4.2);
    vec3 R = reflect(-V, N);
    float reflElev = clamp(R.y, 0.0001, 1.0);
    vec3 skyRefl = mix(uSkyHorizon, uSkyZenith, pow(reflElev, 0.65));
    skyRefl = mix(skyRefl, uFogColor * 0.85, 0.32);

    // Sun / moon glints on choppy wave crests
    vec3 H = normalize(L + V);
    float spec = pow(max(dot(N, H), 0.0001), 84.0) * (0.45 + 0.55 * uAmbientScale);
    vec3 specCol = uSunColor * spec * 1.15;

    // Subtle bright raindrop splash rings
    vec3 splashTint = mix(uSkyHorizon, vec3(0.85, 0.88, 0.92), 0.4) * (0.28 + 0.42 * uAmbientScale);

    vec3 color = mix(waterBody, skyRefl, fresnel * 0.86) + specCol + splashTint * ringRim * 0.42;

    // Exponential squared fog matching THREE.FogExp2
    float fogArg = camDist * uFogDensity;
    float fogFactor = 1.0 - exp(-(fogArg * fogArg));
    color = mix(color, uFogColor, clamp(fogFactor, 0.0, 1.0));

    // Slightly more translucent looking straight down, opaque reflective at grazing angles
    float alpha = mix(0.84, 0.96, fresnel);
    gl_FragColor = vec4(color, alpha);
  }
`;

/**
 * Creates the full PBR lighting, procedural sky dome, dynamic shadow sun,
 * PMREM IBL, and Saigon rain/flood weather system.
 *
 * @param {THREE.Scene} scene
 * @param {THREE.WebGLRenderer} renderer
 * @param {THREE.Camera} camera
 */
export function createEnvironment(scene, renderer, camera) {
  // 1. Renderer PBR & Shadow Map configuration
  if (renderer) {
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = TIME_PRESETS.day.exposure;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
  }

  // Subtle PMREM + RoomEnvironment IBL so glass, Inox tanks, bike metal & wet puddles reflect cleanly
  let envRT = null;
  if (renderer) {
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    pmremGenerator.compileEquirectangularShader();
    const roomEnv = new RoomEnvironment();
    envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    if ('environmentIntensity' in scene) {
      scene.environmentIntensity = TIME_PRESETS.day.envIntensity;
    }
    roomEnv.dispose();
    pmremGenerator.dispose();
  }

  // Atmospheric exponential fog
  const fog = new THREE.FogExp2(TIME_PRESETS.day.fogColor.getHex(), TIME_PRESETS.day.fogDensity);
  scene.fog = fog;

  // 2. Lights — 2048x2048 Directional Sun/Moon Shadow Light + Hemisphere + Soft Bounce Fill
  const sunLight = new THREE.DirectionalLight(TIME_PRESETS.day.sunColor.getHex(), TIME_PRESETS.day.sunIntensity);
  sunLight.name = 'PrimarySunLight';
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.left = -140;
  sunLight.shadow.camera.right = 140;
  sunLight.shadow.camera.top = 140;
  sunLight.shadow.camera.bottom = -140;
  sunLight.shadow.camera.near = 10;
  sunLight.shadow.camera.far = 520;
  sunLight.shadow.bias = -0.0004;
  sunLight.shadow.normalBias = 0.04;
  sunLight.shadow.camera.updateProjectionMatrix();
  sunLight.position.copy(TIME_PRESETS.day.sunDir).multiplyScalar(220);
  sunLight.target.position.set(0, 0, 0);
  scene.add(sunLight);
  scene.add(sunLight.target);

  const hemiLight = new THREE.HemisphereLight(
    TIME_PRESETS.day.hemiSky.getHex(),
    TIME_PRESETS.day.hemiGround.getHex(),
    TIME_PRESETS.day.hemiIntensity
  );
  hemiLight.name = 'SkyHemisphereLight';
  scene.add(hemiLight);

  // Subtle non-shadow sky bounce light opposite the sun to lift overly dark facade shadows
  const fillLight = new THREE.DirectionalLight(TIME_PRESETS.day.fillColor.getHex(), TIME_PRESETS.day.fillIntensity);
  fillLight.name = 'SkyBounceFillLight';
  fillLight.castShadow = false;
  fillLight.position.set(-120, 90, -120);
  scene.add(fillLight);

  // 3. Procedural Sky Dome (950m radius, BackSide, custom ShaderMaterial)
  const skyGeo = new THREE.SphereGeometry(950, 32, 20);
  const skyUniforms = {
    uTime: { value: 0 },
    uSunDir: { value: TIME_PRESETS.day.sunDir.clone() },
    uSkyZenith: { value: TIME_PRESETS.day.skyZenith.clone() },
    uSkyMid: { value: TIME_PRESETS.day.skyMid.clone() },
    uSkyHorizon: { value: TIME_PRESETS.day.skyHorizon.clone() },
    uSkyGround: { value: TIME_PRESETS.day.skyGround.clone() },
    uFogColor: { value: TIME_PRESETS.day.fogColor.clone() },
    uSunDiscColor: { value: TIME_PRESETS.day.sunDiscColor.clone() },
    uSunGlowColor: { value: TIME_PRESETS.day.sunGlowColor.clone() },
    uSunGlowPower: { value: TIME_PRESETS.day.sunGlowPower },
    uSunDiscIntensity: { value: TIME_PRESETS.day.sunDiscIntensity },
    uCloudLight: { value: TIME_PRESETS.day.cloudLight.clone() },
    uCloudShadow: { value: TIME_PRESETS.day.cloudShadow.clone() },
    uCloudCoverage: { value: TIME_PRESETS.day.cloudCoverage },
    uCloudDensity: { value: TIME_PRESETS.day.cloudDensity },
    uStarIntensity: { value: TIME_PRESETS.day.starIntensity },
    uRainBlend: { value: 0.0 }
  };

  const skyMat = new THREE.ShaderMaterial({
    vertexShader: SKY_VERTEX_SHADER,
    fragmentShader: SKY_FRAGMENT_SHADER,
    uniforms: skyUniforms,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false
  });

  const skyMesh = new THREE.Mesh(skyGeo, skyMat);
  skyMesh.name = 'ProceduralSkyDome';
  skyMesh.frustumCulled = false;
  skyMesh.renderOrder = -1000;
  scene.add(skyMesh);

  // 4. Weather: 1,200 Animated 3D Slanting Rain Streaks (THREE.LineSegments)
  const RAIN_COUNT = 1200;
  const RAIN_BOX_W = 116;
  const RAIN_BOX_H = 44;
  const RAIN_WIND_X = 3.8;
  const RAIN_WIND_Z = 1.9;

  const rainPositions = new Float32Array(RAIN_COUNT * 2 * 3);
  const rainColors = new Float32Array(RAIN_COUNT * 2 * 3);
  const rainOffX = new Float32Array(RAIN_COUNT);
  const rainOffY = new Float32Array(RAIN_COUNT);
  const rainOffZ = new Float32Array(RAIN_COUNT);
  const rainSpeed = new Float32Array(RAIN_COUNT);
  const rainLen = new Float32Array(RAIN_COUNT);

  for (let i = 0; i < RAIN_COUNT; i++) {
    rainOffX[i] = (Math.random() - 0.5) * RAIN_BOX_W;
    rainOffY[i] = Math.random() * RAIN_BOX_H;
    rainOffZ[i] = (Math.random() - 0.5) * RAIN_BOX_W;
    rainSpeed[i] = 25.0 + Math.random() * 11.0;
    rainLen[i] = 1.05 + Math.random() * 0.85;

    // Fade rain streak from subtle top tail to brighter bottom droplet tip
    const ci = i * 6;
    rainColors[ci] = 0.55;
    rainColors[ci + 1] = 0.62;
    rainColors[ci + 2] = 0.72;
    rainColors[ci + 3] = 0.90;
    rainColors[ci + 4] = 0.95;
    rainColors[ci + 5] = 1.0;
  }

  const rainGeo = new THREE.BufferGeometry();
  const rainPosAttr = new THREE.BufferAttribute(rainPositions, 3);
  rainPosAttr.setUsage(THREE.DynamicDrawUsage);
  rainGeo.setAttribute('position', rainPosAttr);
  rainGeo.setAttribute('color', new THREE.BufferAttribute(rainColors, 3));

  const rainMat = new THREE.LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.0,
    depthWrite: false
  });

  const rainMesh = new THREE.LineSegments(rainGeo, rainMat);
  rainMesh.name = 'SaigonMonsoonRain';
  rainMesh.frustumCulled = false;
  rainMesh.visible = false;
  scene.add(rainMesh);

  // 5. Weather: 900x900m Animated Turbid Reflective Floodwater Plane at Y = 1.00m
  const FLOOD_Y = 1.0;
  const floodGeo = new THREE.PlaneGeometry(900, 900, 1, 1);
  floodGeo.rotateX(-Math.PI / 2);

  const floodUniforms = {
    uTime: { value: 0 },
    uSunDir: { value: TIME_PRESETS.day.sunDir.clone() },
    uSunColor: { value: TIME_PRESETS.day.sunColor.clone() },
    uSkyZenith: { value: TIME_PRESETS.day.skyZenith.clone() },
    uSkyHorizon: { value: TIME_PRESETS.day.skyHorizon.clone() },
    uFogColor: { value: TIME_PRESETS.day.fogColor.clone() },
    uFogDensity: { value: TIME_PRESETS.day.fogDensity },
    uAmbientScale: { value: TIME_PRESETS.day.ambientScale },
    uRainStrength: { value: 1.0 }
  };

  const floodMat = new THREE.ShaderMaterial({
    vertexShader: FLOOD_VERTEX_SHADER,
    fragmentShader: FLOOD_FRAGMENT_SHADER,
    uniforms: floodUniforms,
    transparent: true,
    depthWrite: false
  });

  const floodMesh = new THREE.Mesh(floodGeo, floodMat);
  floodMesh.name = 'SaigonFloodWater';
  floodMesh.position.set(0, FLOOD_Y, -80);
  floodMesh.castShadow = false;
  floodMesh.receiveShadow = false;
  floodMesh.visible = false;
  floodMesh.renderOrder = 2;
  scene.add(floodMesh);

  // 6. State & Smooth Preset Interpolation
  const state = {
    timeOfDay: 'day',
    weather: 'dry',
    exposure: TIME_PRESETS.day.exposure,
    wetness: 0.0,
    rainBlend: 0.0,
    floodLevel: 0.0
  };

  // Working interpolated parameters
  const current = {
    sunDir: TIME_PRESETS.day.sunDir.clone(),
    sunColor: TIME_PRESETS.day.sunColor.clone(),
    sunIntensity: TIME_PRESETS.day.sunIntensity,
    hemiSky: TIME_PRESETS.day.hemiSky.clone(),
    hemiGround: TIME_PRESETS.day.hemiGround.clone(),
    hemiIntensity: TIME_PRESETS.day.hemiIntensity,
    fillColor: TIME_PRESETS.day.fillColor.clone(),
    fillIntensity: TIME_PRESETS.day.fillIntensity,
    envIntensity: TIME_PRESETS.day.envIntensity,
    fogColor: TIME_PRESETS.day.fogColor.clone(),
    fogDensity: TIME_PRESETS.day.fogDensity,
    skyZenith: TIME_PRESETS.day.skyZenith.clone(),
    skyMid: TIME_PRESETS.day.skyMid.clone(),
    skyHorizon: TIME_PRESETS.day.skyHorizon.clone(),
    skyGround: TIME_PRESETS.day.skyGround.clone(),
    sunDiscColor: TIME_PRESETS.day.sunDiscColor.clone(),
    sunGlowColor: TIME_PRESETS.day.sunGlowColor.clone(),
    sunGlowPower: TIME_PRESETS.day.sunGlowPower,
    sunDiscIntensity: TIME_PRESETS.day.sunDiscIntensity,
    cloudLight: TIME_PRESETS.day.cloudLight.clone(),
    cloudShadow: TIME_PRESETS.day.cloudShadow.clone(),
    cloudCoverage: TIME_PRESETS.day.cloudCoverage,
    cloudDensity: TIME_PRESETS.day.cloudDensity,
    starIntensity: TIME_PRESETS.day.starIntensity,
    ambientScale: TIME_PRESETS.day.ambientScale
  };

  const stormFogTint = new THREE.Color('#4a5869');
  const tmpFogColor = new THREE.Color();
  const tmpSunColor = new THREE.Color();
  const tmpFocus = new THREE.Vector3();

  let targetPreset = TIME_PRESETS.day;
  let targetRain = 0.0;
  let targetWetness = 0.0;
  let userExposureOverride = false;
  let internalElapsed = 0.0;
  let lastNotifiedWetness = -1;

  // Callback hooks for wet asphalt roughness boost / road puddle shaders
  const weatherCallbacks = new Set();

  function notifyWeatherCallbacks(force = false) {
    if (!force && Math.abs(state.wetness - lastNotifiedWetness) < 0.005) return;
    lastNotifiedWetness = state.wetness;

    const payload = {
      weather: state.weather,
      wetness: state.wetness,
      isRaining: state.weather === 'rain' || state.weather === 'flood',
      isFlooded: state.weather === 'flood',
      floodLevel: state.floodLevel,
      // Suggested roughness multiplier for asphalt/pavement (1.0 dry -> 0.28 slick wet)
      asphaltRoughnessScale: 1.0 - 0.72 * state.wetness,
      envMapBoost: 1.0 + 0.85 * state.wetness
    };

    scene.userData.wetness = state.wetness;
    scene.userData.weather = state.weather;
    scene.userData.asphaltRoughnessScale = payload.asphaltRoughnessScale;

    for (const cb of weatherCallbacks) {
      try {
        cb(payload);
      } catch (err) {
        console.warn('[environment] weather callback error:', err);
      }
    }
  }

  function applyAtmosphereToScene() {
    const rain = state.rainBlend;

    // Effective storm-modulated lighting & fog
    const stormDarken = state.timeOfDay === 'night' ? 0.25 : 0.56;
    stormFogTint.set(state.timeOfDay === 'night' ? '#09101c' : '#4d5d70');

    tmpFogColor.copy(current.fogColor).lerp(stormFogTint, rain * 0.62);
    fog.color.copy(tmpFogColor);
    fog.density = current.fogDensity + rain * 0.00125;

    tmpSunColor.copy(current.sunColor).lerp(stormFogTint, rain * 0.35);
    sunLight.color.copy(tmpSunColor);
    sunLight.intensity = current.sunIntensity * (1.0 - stormDarken * rain);

    hemiLight.color.copy(current.hemiSky).lerp(stormFogTint, rain * 0.45);
    hemiLight.groundColor.copy(current.hemiGround);
    hemiLight.intensity = current.hemiIntensity * (1.0 - 0.18 * rain);

    fillLight.color.copy(current.fillColor);
    fillLight.intensity = current.fillIntensity * (1.0 - 0.3 * rain);
    fillLight.position.set(-current.sunDir.x * 160, 85, -current.sunDir.z * 160);

    if ('environmentIntensity' in scene) {
      scene.environmentIntensity = current.envIntensity * (1.0 + 0.15 * state.wetness);
    }

    // Update Sky Dome uniforms
    skyUniforms.uSunDir.value.copy(current.sunDir);
    skyUniforms.uSkyZenith.value.copy(current.skyZenith);
    skyUniforms.uSkyMid.value.copy(current.skyMid);
    skyUniforms.uSkyHorizon.value.copy(current.skyHorizon);
    skyUniforms.uSkyGround.value.copy(current.skyGround);
    skyUniforms.uFogColor.value.copy(tmpFogColor);
    skyUniforms.uSunDiscColor.value.copy(current.sunDiscColor);
    skyUniforms.uSunGlowColor.value.copy(current.sunGlowColor);
    skyUniforms.uSunGlowPower.value = current.sunGlowPower;
    skyUniforms.uSunDiscIntensity.value = current.sunDiscIntensity;
    skyUniforms.uCloudLight.value.copy(current.cloudLight);
    skyUniforms.uCloudShadow.value.copy(current.cloudShadow);
    skyUniforms.uCloudCoverage.value = current.cloudCoverage;
    skyUniforms.uCloudDensity.value = current.cloudDensity;
    skyUniforms.uStarIntensity.value = current.starIntensity;
    skyUniforms.uRainBlend.value = rain;

    // Update Floodwater uniforms
    floodUniforms.uSunDir.value.copy(current.sunDir);
    floodUniforms.uSunColor.value.copy(tmpSunColor);
    floodUniforms.uSkyZenith.value.copy(current.skyZenith);
    floodUniforms.uSkyHorizon.value.copy(current.skyHorizon);
    floodUniforms.uFogColor.value.copy(tmpFogColor);
    floodUniforms.uFogDensity.value = fog.density;
    floodUniforms.uAmbientScale.value = current.ambientScale * (1.0 - 0.25 * rain);
    floodUniforms.uRainStrength.value = Math.max(0.25, rain);

    // Rain visibility & time-of-day opacity
    rainMesh.visible = rain > 0.015;
    if (rainMesh.visible) {
      const nightOpacityBoost = state.timeOfDay === 'night' ? 0.34 : 0.44;
      rainMat.opacity = rain * nightOpacityBoost;
    }
  }

  function snapToPreset(p) {
    current.sunDir.copy(p.sunDir);
    current.sunColor.copy(p.sunColor);
    current.sunIntensity = p.sunIntensity;
    current.hemiSky.copy(p.hemiSky);
    current.hemiGround.copy(p.hemiGround);
    current.hemiIntensity = p.hemiIntensity;
    current.fillColor.copy(p.fillColor);
    current.fillIntensity = p.fillIntensity;
    current.envIntensity = p.envIntensity;
    current.fogColor.copy(p.fogColor);
    current.fogDensity = p.fogDensity;
    current.skyZenith.copy(p.skyZenith);
    current.skyMid.copy(p.skyMid);
    current.skyHorizon.copy(p.skyHorizon);
    current.skyGround.copy(p.skyGround);
    current.sunDiscColor.copy(p.sunDiscColor);
    current.sunGlowColor.copy(p.sunGlowColor);
    current.sunGlowPower = p.sunGlowPower;
    current.sunDiscIntensity = p.sunDiscIntensity;
    current.cloudLight.copy(p.cloudLight);
    current.cloudShadow.copy(p.cloudShadow);
    current.cloudCoverage = p.cloudCoverage;
    current.cloudDensity = p.cloudDensity;
    current.starIntensity = p.starIntensity;
    current.ambientScale = p.ambientScale;
  }

  function setTimeOfDay(mode, immediate = false) {
    const key = typeof mode === 'string' ? mode.toLowerCase() : '';
    const preset = TIME_PRESETS[key];
    if (!preset) return;

    state.timeOfDay = key;
    targetPreset = preset;

    if (!userExposureOverride) {
      state.exposure = preset.exposure;
      if (renderer) renderer.toneMappingExposure = state.exposure;
    }

    if (immediate) {
      snapToPreset(preset);
    }
    applyAtmosphereToScene();
  }

  function setWeather(w, immediate = false) {
    const key = typeof w === 'string' ? w.toLowerCase() : '';
    if (key !== 'dry' && key !== 'rain' && key !== 'flood') return;

    state.weather = key;
    const isRainOrFlood = key === 'rain' || key === 'flood';
    const isFlood = key === 'flood';

    targetRain = isRainOrFlood ? 1.0 : 0.0;
    targetWetness = isRainOrFlood ? 1.0 : 0.0;

    if (immediate) {
      state.rainBlend = targetRain;
      state.wetness = targetWetness;
    }

    // Show floodwater sheet immediately at exact Y = 1.00m when flood mode is active
    floodMesh.visible = isFlood;
    floodMesh.position.y = FLOOD_Y;
    state.floodLevel = isFlood ? FLOOD_Y : 0.0;

    applyAtmosphereToScene();
    notifyWeatherCallbacks(true);
  }

  function setExposure(exp) {
    const numeric = Number(exp);
    if (!Number.isFinite(numeric)) return;
    const clamped = Math.max(0.25, Math.min(2.5, numeric));
    userExposureOverride = true;
    state.exposure = clamped;
    if (renderer) {
      renderer.toneMappingExposure = clamped;
    }
  }

  function onWeatherChange(callback) {
    if (typeof callback !== 'function') return () => {};
    weatherCallbacks.add(callback);
    // Fire immediately with current state so caller syncs on registration
    callback({
      weather: state.weather,
      wetness: state.wetness,
      isRaining: state.weather === 'rain' || state.weather === 'flood',
      isFlooded: state.weather === 'flood',
      floodLevel: state.floodLevel,
      asphaltRoughnessScale: 1.0 - 0.72 * state.wetness,
      envMapBoost: 1.0 + 0.85 * state.wetness
    });
    return () => weatherCallbacks.delete(callback);
  }

  function updateRainParticles(dt, fx, fy, fz) {
    if (!rainMesh.visible) return;

    const halfW = RAIN_BOX_W * 0.5;
    const baseY = Math.max(0.0, fy - 4.0);
    const maxY = baseY + RAIN_BOX_H;
    const slantX = RAIN_WIND_X * 0.048;
    const slantZ = RAIN_WIND_Z * 0.048;
    const arr = rainPosAttr.array;

    for (let i = 0; i < RAIN_COUNT; i++) {
      let ox = rainOffX[i] + RAIN_WIND_X * dt;
      let oy = rainOffY[i] - rainSpeed[i] * dt;
      let oz = rainOffZ[i] + RAIN_WIND_Z * dt;

      if (oy < 0) oy += RAIN_BOX_H;
      if (ox > halfW) ox -= RAIN_BOX_W;
      else if (ox < -halfW) ox += RAIN_BOX_W;
      if (oz > halfW) oz -= RAIN_BOX_W;
      else if (oz < -halfW) oz += RAIN_BOX_W;

      rainOffX[i] = ox;
      rainOffY[i] = oy;
      rainOffZ[i] = oz;

      // Wrap relative to moving focusPos so streaks smoothly populate around biker/flycam
      const wx = fx + ((((ox - fx) % RAIN_BOX_W) + RAIN_BOX_W + halfW) % RAIN_BOX_W) - halfW;
      const wz = fz + ((((oz - fz) % RAIN_BOX_W) + RAIN_BOX_W + halfW) % RAIN_BOX_W) - halfW;
      const wy = Math.min(maxY, baseY + oy);
      const len = rainLen[i];

      const idx = i * 6;
      // Top tail of slanting rain streak
      arr[idx] = wx - slantX * len;
      arr[idx + 1] = wy + len;
      arr[idx + 2] = wz - slantZ * len;
      // Bottom tip
      arr[idx + 3] = wx;
      arr[idx + 4] = wy;
      arr[idx + 5] = wz;
    }

    rainPosAttr.needsUpdate = true;
  }

  function update(dt, elapsed, focusPos) {
    const safeDt = Math.min(Math.max(Number.isFinite(dt) ? dt : 0.016, 0.001), 0.1);
    internalElapsed = Number.isFinite(elapsed) ? elapsed : internalElapsed + safeDt;

    // Smoothly interpolate preset atmosphere & weather blends
    const lerpFactor = 1.0 - Math.exp(-safeDt * 4.8);
    const weatherLerp = 1.0 - Math.exp(-safeDt * 3.5);

    current.sunDir.lerp(targetPreset.sunDir, lerpFactor).normalize();
    current.sunColor.lerp(targetPreset.sunColor, lerpFactor);
    current.sunIntensity = THREE.MathUtils.lerp(current.sunIntensity, targetPreset.sunIntensity, lerpFactor);
    current.hemiSky.lerp(targetPreset.hemiSky, lerpFactor);
    current.hemiGround.lerp(targetPreset.hemiGround, lerpFactor);
    current.hemiIntensity = THREE.MathUtils.lerp(current.hemiIntensity, targetPreset.hemiIntensity, lerpFactor);
    current.fillColor.lerp(targetPreset.fillColor, lerpFactor);
    current.fillIntensity = THREE.MathUtils.lerp(current.fillIntensity, targetPreset.fillIntensity, lerpFactor);
    current.envIntensity = THREE.MathUtils.lerp(current.envIntensity, targetPreset.envIntensity, lerpFactor);
    current.fogColor.lerp(targetPreset.fogColor, lerpFactor);
    current.fogDensity = THREE.MathUtils.lerp(current.fogDensity, targetPreset.fogDensity, lerpFactor);
    current.skyZenith.lerp(targetPreset.skyZenith, lerpFactor);
    current.skyMid.lerp(targetPreset.skyMid, lerpFactor);
    current.skyHorizon.lerp(targetPreset.skyHorizon, lerpFactor);
    current.skyGround.lerp(targetPreset.skyGround, lerpFactor);
    current.sunDiscColor.lerp(targetPreset.sunDiscColor, lerpFactor);
    current.sunGlowColor.lerp(targetPreset.sunGlowColor, lerpFactor);
    current.sunGlowPower = THREE.MathUtils.lerp(current.sunGlowPower, targetPreset.sunGlowPower, lerpFactor);
    current.sunDiscIntensity = THREE.MathUtils.lerp(current.sunDiscIntensity, targetPreset.sunDiscIntensity, lerpFactor);
    current.cloudLight.lerp(targetPreset.cloudLight, lerpFactor);
    current.cloudShadow.lerp(targetPreset.cloudShadow, lerpFactor);
    current.cloudCoverage = THREE.MathUtils.lerp(current.cloudCoverage, targetPreset.cloudCoverage, lerpFactor);
    current.cloudDensity = THREE.MathUtils.lerp(current.cloudDensity, targetPreset.cloudDensity, lerpFactor);
    current.starIntensity = THREE.MathUtils.lerp(current.starIntensity, targetPreset.starIntensity, lerpFactor);
    current.ambientScale = THREE.MathUtils.lerp(current.ambientScale, targetPreset.ambientScale, lerpFactor);

    state.rainBlend = THREE.MathUtils.lerp(state.rainBlend, targetRain, weatherLerp);
    state.wetness = THREE.MathUtils.lerp(state.wetness, targetWetness, weatherLerp);

    // Update shader clocks
    skyUniforms.uTime.value = internalElapsed;
    floodUniforms.uTime.value = internalElapsed;

    applyAtmosphereToScene();
    notifyWeatherCallbacks(false);

    // Resolve focus position (bike/rider or orbit target or camera fallback)
    if (focusPos && Number.isFinite(focusPos.x) && Number.isFinite(focusPos.z)) {
      tmpFocus.set(focusPos.x, Number.isFinite(focusPos.y) ? focusPos.y : 0, focusPos.z);
    } else if (camera) {
      tmpFocus.copy(camera.position);
    } else {
      tmpFocus.set(0, 0, 0);
    }

    // Keep sky dome centered on camera/focus horizontally so horizon is infinite
    if (camera) {
      skyMesh.position.set(camera.position.x, 0, camera.position.z);
    } else {
      skyMesh.position.set(tmpFocus.x, 0, tmpFocus.z);
    }

    // Snap directional shadow frustum target to 4m grid increments to prevent shadow swimming
    const snapX = Math.round(tmpFocus.x / 4) * 4;
    const snapZ = Math.round(tmpFocus.z / 4) * 4;
    sunLight.target.position.set(snapX, 0, snapZ);
    sunLight.position.set(
      snapX + current.sunDir.x * 220,
      Math.max(24, current.sunDir.y * 220),
      snapZ + current.sunDir.z * 220
    );
    sunLight.target.updateMatrixWorld();

    // Update 3D slanting rain streaks around focusPos
    updateRainParticles(safeDt, tmpFocus.x, tmpFocus.y, tmpFocus.z);
  }

  function getState() {
    return {
      timeOfDay: state.timeOfDay,
      weather: state.weather,
      exposure: state.exposure,
      wetness: state.wetness,
      rainBlend: state.rainBlend,
      floodLevel: state.floodLevel,
      isNight: state.timeOfDay === 'night',
      isBlueHour: state.timeOfDay === 'bluehour',
      streetLightsOn: state.timeOfDay === 'night' || state.timeOfDay === 'bluehour',
      isRaining: state.weather === 'rain' || state.weather === 'flood',
      isFlooded: state.weather === 'flood',
      sunDirection: current.sunDir.clone()
    };
  }

  function dispose() {
    skyGeo.dispose();
    skyMat.dispose();
    rainGeo.dispose();
    rainMat.dispose();
    floodGeo.dispose();
    floodMat.dispose();
    if (envRT) {
      envRT.dispose();
      envRT = null;
    }
    weatherCallbacks.clear();
  }

  // Initialize cleanly in default Saigon daylight & dry weather
  applyAtmosphereToScene();
  notifyWeatherCallbacks(true);

  return {
    setTimeOfDay,
    setWeather,
    setExposure,
    update,
    getState,
    onWeatherChange,
    setWetnessCallback: onWeatherChange,
    dispose,
    sunLight,
    hemiLight,
    floodMesh
  };
}
