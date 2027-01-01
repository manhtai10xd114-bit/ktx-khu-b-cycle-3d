import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

export const STYLE_ORDER = ['cel', 'pixel', 'vector', 'real'];

export const STYLE_LABELS = {
  cel: '🎨 Cel-shaded',
  pixel: '👾 Pixel Art',
  vector: '✏️ Vector',
  real: '📷 Thực tế'
};

/**
 * 4-step quantized toon ramp (NearestFilter) for crisp anime/cel shading.
 */
function createToonGradientTexture(steps = [68, 128, 198, 255]) {
  const width = steps.length;
  const data = new Uint8Array(width * 4);
  for (let i = 0; i < width; i++) {
    const v = steps[i];
    data[i * 4 + 0] = v;
    data[i * 4 + 1] = v;
    data[i * 4 + 2] = v;
    data[i * 4 + 3] = 255;
  }
  const tex = new THREE.DataTexture(data, width, 1, THREE.RGBAFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Stylized Post Shader:
 * - Cel mode: crisp Sobel edge ink lines (luminance + depth-free derivative) + subtle vibrance boost
 * - Vector mode: ultra-clean delicate slate outlines + crisp flat-illustration tone
 * - Pixel mode: integer-grid pixelation + Bayer 4x4 ordered dither + modern retro palette quantization
 */
const StylizedScreenShader = {
  uniforms: {
    tDiffuse: { value: null },
    uResolution: { value: new THREE.Vector2(1280, 720) },
    uStyle: { value: 0 }, // 0=cel, 1=pixel, 2=vector
    uInkColor: { value: new THREE.Color('#182036') },
    uInkStrength: { value: 0.78 },
    uEdgeThreshold: { value: 0.14 },
    uSaturation: { value: 1.14 },
    uContrast: { value: 1.04 },
    uPixelScale: { value: 4.0 },
    uColorLevels: { value: 10.0 },
    uDitherStrength: { value: 0.045 },
    uNightFactor: { value: 0.0 }
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    precision highp float;
    uniform sampler2D tDiffuse;
    uniform vec2 uResolution;
    uniform int uStyle;
    uniform vec3 uInkColor;
    uniform float uInkStrength;
    uniform float uEdgeThreshold;
    uniform float uSaturation;
    uniform float uContrast;
    uniform float uPixelScale;
    uniform float uColorLevels;
    uniform float uDitherStrength;
    uniform float uNightFactor;

    varying vec2 vUv;

    float luma(vec3 c) {
      return dot(c, vec3(0.299, 0.587, 0.114));
    }

    vec3 adjustColor(vec3 col, float sat, float con) {
      float g = luma(col);
      col = mix(vec3(g), col, sat);
      col = (col - 0.5) * con + 0.5;
      return max(col, vec3(0.0));
    }

    // 4x4 Bayer matrix threshold in [-0.5, 0.5]
    float bayer4x4(vec2 p) {
      int x = int(mod(p.x, 4.0));
      int y = int(mod(p.y, 4.0));
      int idx = y * 4 + x;
      float m = 0.0;
      if (idx == 0) m = 0.0;
      else if (idx == 1) m = 8.0;
      else if (idx == 2) m = 2.0;
      else if (idx == 3) m = 10.0;
      else if (idx == 4) m = 12.0;
      else if (idx == 5) m = 4.0;
      else if (idx == 6) m = 14.0;
      else if (idx == 7) m = 6.0;
      else if (idx == 8) m = 3.0;
      else if (idx == 9) m = 11.0;
      else if (idx == 10) m = 1.0;
      else if (idx == 11) m = 9.0;
      else if (idx == 12) m = 15.0;
      else if (idx == 13) m = 7.0;
      else if (idx == 14) m = 13.0;
      else m = 5.0;
      return (m / 16.0) - 0.5;
    }

    float edgeSobel(vec2 uv, vec2 texel) {
      vec3 cTL = texture2D(tDiffuse, uv + texel * vec2(-1.0,  1.0)).rgb;
      vec3 cT  = texture2D(tDiffuse, uv + texel * vec2( 0.0,  1.0)).rgb;
      vec3 cTR = texture2D(tDiffuse, uv + texel * vec2( 1.0,  1.0)).rgb;
      vec3 cL  = texture2D(tDiffuse, uv + texel * vec2(-1.0,  0.0)).rgb;
      vec3 cR  = texture2D(tDiffuse, uv + texel * vec2( 1.0,  0.0)).rgb;
      vec3 cBL = texture2D(tDiffuse, uv + texel * vec2(-1.0, -1.0)).rgb;
      vec3 cB  = texture2D(tDiffuse, uv + texel * vec2( 0.0, -1.0)).rgb;
      vec3 cBR = texture2D(tDiffuse, uv + texel * vec2( 1.0, -1.0)).rgb;

      vec3 gx = -cTL - 2.0 * cL - cBL + cTR + 2.0 * cR + cBR;
      vec3 gy = -cTL - 2.0 * cT - cTR + cBL + 2.0 * cB + cBR;
      // Chromatic + luminance edge strength for clean architectural silhouettes
      float eLum = length(vec2(luma(gx), luma(gy)));
      float eChr = (length(gx) + length(gy)) * 0.28;
      return max(eLum, eChr);
    }

    void main() {
      vec2 texel = 1.0 / max(uResolution, vec2(1.0));
      vec3 col = texture2D(tDiffuse, vUv).rgb;

      if (uStyle == 0) {
        // Cel-shaded: crisp ink outlines + punchy anime color grading
        float e = edgeSobel(vUv, texel * 1.0);
        float edgeMask = smoothstep(uEdgeThreshold, uEdgeThreshold + 0.16, e);
        float effCon = mix(uContrast, 0.97, uNightFactor);
        col = adjustColor(col, uSaturation, effCon);
        // Subtle shadow lift at night so dorm facades & roofs never crush to pure #000000
        vec3 nightFloor = vec3(0.032, 0.052, 0.098) * uNightFactor;
        col = mix(col, max(col, nightFloor), uNightFactor * 0.78);
        float lum = luma(col);
        float bandLift = mix(0.98, 1.05, smoothstep(0.18, 0.82, lum));
        col *= bandLift;
        vec3 ink = mix(uInkColor, vec3(0.05, 0.08, 0.16), uNightFactor * 0.55);
        col = mix(col, ink, edgeMask * uInkStrength * (1.0 - uNightFactor * 0.42));
      } else if (uStyle == 2) {
        // Minimalist Vector: delicate thin architectural linework + airy pastel flatness
        float e = edgeSobel(vUv, texel * 0.85);
        float edgeMask = smoothstep(uEdgeThreshold, uEdgeThreshold + 0.18, e);
        col = adjustColor(col, uSaturation, uContrast);
        col = mix(col, pow(max(col, vec3(0.0001)), vec3(0.95)), 0.35);
        vec3 ink = mix(uInkColor, vec3(0.14, 0.22, 0.36), uNightFactor * 0.5);
        col = mix(col, ink, edgeMask * uInkStrength);
      } else if (uStyle == 1) {
        // Modern Pixel Art: nearest sample + Bayer dither + palette quantization
        vec2 pixelCoord = floor(vUv * uResolution);
        float b = bayer4x4(pixelCoord);
        vec3 dithered = col + b * uDitherStrength;
        vec3 quant = floor(max(dithered, vec3(0.0)) * uColorLevels + 0.5) / uColorLevels;
        // Very subtle crisp pixel outline on strong silhouette jumps
        float e = edgeSobel(vUv, texel);
        float edgeMask = smoothstep(uEdgeThreshold, uEdgeThreshold + 0.16, e);
        quant = adjustColor(quant, uSaturation, uContrast);
        col = mix(quant, uInkColor, edgeMask * uInkStrength);
      }

      gl_FragColor = vec4(col, 1.0);
    }
  `
};

/**
 * Fullscreen Nearest-Neighbor Blit for low-res Pixel Art RenderTarget.
 */
const PixelUpscaleShader = {
  uniforms: {
    tLowRes: { value: null },
    uLowResSize: { value: new THREE.Vector2(320, 180) },
    uInkColor: { value: new THREE.Color('#13192b') },
    uInkStrength: { value: 0.48 },
    uEdgeThreshold: { value: 0.16 },
    uColorLevels: { value: 11.0 },
    uDitherStrength: { value: 0.05 },
    uSaturation: { value: 1.22 },
    uContrast: { value: 1.06 }
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = vec4(position.xy, 0.0, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    precision highp float;
    uniform sampler2D tLowRes;
    uniform vec2 uLowResSize;
    uniform vec3 uInkColor;
    uniform float uInkStrength;
    uniform float uEdgeThreshold;
    uniform float uColorLevels;
    uniform float uDitherStrength;
    uniform float uSaturation;
    uniform float uContrast;

    varying vec2 vUv;

    float luma(vec3 c) {
      return dot(c, vec3(0.299, 0.587, 0.114));
    }

    float bayer4x4(vec2 p) {
      int x = int(mod(p.x, 4.0));
      int y = int(mod(p.y, 4.0));
      int idx = y * 4 + x;
      float m = 0.0;
      if (idx == 0) m = 0.0;
      else if (idx == 1) m = 8.0;
      else if (idx == 2) m = 2.0;
      else if (idx == 3) m = 10.0;
      else if (idx == 4) m = 12.0;
      else if (idx == 5) m = 4.0;
      else if (idx == 6) m = 14.0;
      else if (idx == 7) m = 6.0;
      else if (idx == 8) m = 3.0;
      else if (idx == 9) m = 11.0;
      else if (idx == 10) m = 1.0;
      else if (idx == 11) m = 9.0;
      else if (idx == 12) m = 15.0;
      else if (idx == 13) m = 7.0;
      else if (idx == 14) m = 13.0;
      else m = 5.0;
      return (m / 16.0) - 0.5;
    }

    vec3 linearToSRGBFast(vec3 c) {
      c = clamp(c, 0.0, 1.0);
      return mix(c * 12.92, 1.055 * pow(max(c, vec3(0.0001)), vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c));
    }

    void main() {
      // Snap strictly to texel center for razor-sharp square pixels
      vec2 grid = floor(vUv * uLowResSize);
      vec2 snappedUv = (grid + 0.5) / uLowResSize;
      vec2 texel = 1.0 / uLowResSize;

      vec3 col = texture2D(tLowRes, snappedUv).rgb;
      vec3 cR = texture2D(tLowRes, snappedUv + vec2(texel.x, 0.0)).rgb;
      vec3 cU = texture2D(tLowRes, snappedUv + vec2(0.0, texel.y)).rgb;
      vec3 cL = texture2D(tLowRes, snappedUv - vec2(texel.x, 0.0)).rgb;
      vec3 cD = texture2D(tLowRes, snappedUv - vec2(0.0, texel.y)).rgb;

      float edge = max(
        max(abs(luma(col) - luma(cR)), abs(luma(col) - luma(cU))),
        max(abs(luma(col) - luma(cL)), abs(luma(col) - luma(cD)))
      );
      float edgeMask = smoothstep(uEdgeThreshold, uEdgeThreshold + 0.14, edge);

      // Slight vibrancy & contrast before sRGB dithering
      float g = luma(col);
      col = mix(vec3(g), col, uSaturation);
      col = (col - 0.5) * uContrast + 0.5;

      // Convert to sRGB perceptually so palette quantization is crisp across shadows and sky
      vec3 srgb = linearToSRGBFast(col);
      float b = bayer4x4(grid);
      vec3 quant = floor(clamp(srgb + b * uDitherStrength, 0.0, 1.0) * uColorLevels + 0.5) / uColorLevels;

      vec3 finalCol = mix(quant, uInkColor, edgeMask * uInkStrength);
      gl_FragColor = vec4(finalCol, 1.0);
    }
  `
};

function isSignageMesh(mesh, mat) {
  const n = `${mesh.name || ''} ${mat.name || ''}`;
  if (/sign|logo|banner|screen|text|label|poster|flag|badge|plaque|board|decal/i.test(n)) return true;
  if (mat.transparent && mat.opacity > 0.1 && mat.map) return true;
  if (mat.alphaTest > 0) return true;
  return false;
}

function shouldSkipObject(obj) {
  if (!obj.isMesh) return true;
  if (obj.userData && obj.userData.noStyleSwap) return true;
  if (obj.isPoints || obj.isLine || obj.isLineSegments || obj.isSprite) return true;
  const name = obj.name || '';
  if (/ProceduralSkyDome|CrescentWaterSurface|SaigonFloodWater|ParallaxLayer/i.test(name)) return true;
  return false;
}

/**
 * Manages Cel-shaded, Modern Pixel Art, Minimalist Vector, and Original Photoreal PBR rendering,
 * plus Retina/HiDPI physical-pixel buffer sizing.
 */
export function createArtStyleManager(scene, renderer, camera, options = {}) {
  const isSoftwareGPU = Boolean(options.isSoftwareGPU);
  const dprOverride = options.dprOverride ? Number(options.dprOverride) : null;
  const maxDpr = options.maxDpr || 2.5;

  const toonGradient = createToonGradientTexture([106, 154, 208, 255]);
  const matCache = {
    cel: new WeakMap(),
    vector: new WeakMap()
  };

  let prepared = false;
  let currentStyle = 'cel';
  let nightFactor = 0.0;
  let currentDpr = 1;
  let pixelScale = 4;

  // Drawing buffer size in physical pixels
  const drawSize = new THREE.Vector2();

  function computeEffectiveDpr() {
    if (dprOverride && Number.isFinite(dprOverride) && dprOverride > 0) {
      return Math.min(dprOverride, 3);
    }
    if (isSoftwareGPU) return 1;
    return Math.min(window.devicePixelRatio || 1, maxDpr);
  }

  function applyHiDPI(cssW = window.innerWidth, cssH = window.innerHeight) {
    currentDpr = computeEffectiveDpr();
    renderer.setPixelRatio(currentDpr);
    renderer.setSize(cssW, cssH, false);
    renderer.getDrawingBufferSize(drawSize);
    return { width: drawSize.x, height: drawSize.y, dpr: currentDpr };
  }

  const initBuf = applyHiDPI(window.innerWidth, window.innerHeight);

  // Main EffectComposer (sized to physical drawing-buffer pixels for Retina sharpness)
  const rtSamples = !isSoftwareGPU && renderer.capabilities.isWebGL2 ? 4 : 0;
  const composerTarget = new THREE.WebGLRenderTarget(
    Math.max(1, initBuf.width),
    Math.max(1, initBuf.height),
    {
      type: isSoftwareGPU ? THREE.UnsignedByteType : THREE.HalfFloatType,
      samples: rtSamples
    }
  );
  const composer = new EffectComposer(renderer, composerTarget);
  composer.setPixelRatio(1); // We manually size to exact physical pixels via drawingBufferSize
  composer.setSize(Math.max(1, initBuf.width), Math.max(1, initBuf.height));

  const renderPass = new RenderPass(scene, camera);
  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(Math.max(1, initBuf.width), Math.max(1, initBuf.height)),
    0.32,
    0.42,
    0.92
  );
  const stylePass = new ShaderPass(StylizedScreenShader);
  const outputPass = new OutputPass();

  composer.addPass(renderPass);
  composer.addPass(bloomPass);
  composer.addPass(stylePass);
  composer.addPass(outputPass);

  // Low-res Pixel Art offscreen RenderTarget + Nearest-Neighbor fullscreen quad
  const pixelRT = new THREE.WebGLRenderTarget(320, 180, {
    minFilter: THREE.NearestFilter,
    magFilter: THREE.NearestFilter,
    format: THREE.RGBAFormat,
    type: THREE.UnsignedByteType,
    depthBuffer: true,
    generateMipmaps: false
  });
  const pixelScene = new THREE.Scene();
  const pixelCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const pixelQuadMat = new THREE.ShaderMaterial({
    uniforms: THREE.UniformsUtils.clone(PixelUpscaleShader.uniforms),
    vertexShader: PixelUpscaleShader.vertexShader,
    fragmentShader: PixelUpscaleShader.fragmentShader,
    depthTest: false,
    depthWrite: false
  });
  pixelQuadMat.uniforms.tLowRes.value = pixelRT.texture;
  const pixelQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), pixelQuadMat);
  pixelQuad.frustumCulled = false;
  pixelScene.add(pixelQuad);

  function updatePixelTargetSize(bufW, bufH) {
    // Choose an integer downscale so the low-res height sits crisply around 250–300 px
    // regardless of Retina/HiDPI density!
    pixelScale = Math.max(2, Math.min(8, Math.round(bufH / 270)));
    const lowW = Math.max(160, Math.floor(bufW / pixelScale));
    const lowH = Math.max(90, Math.floor(bufH / pixelScale));
    if (pixelRT.width !== lowW || pixelRT.height !== lowH) {
      pixelRT.setSize(lowW, lowH);
    }
    pixelQuadMat.uniforms.uLowResSize.value.set(lowW, lowH);
    stylePass.uniforms.uPixelScale.value = pixelScale;
  }

  function resize(cssW = window.innerWidth, cssH = window.innerHeight) {
    const buf = applyHiDPI(cssW, cssH);
    const w = Math.max(1, buf.width);
    const h = Math.max(1, buf.height);
    composer.setSize(w, h);
    bloomPass.resolution.set(w, h);
    stylePass.uniforms.uResolution.value.set(w, h);
    updatePixelTargetSize(w, h);
    return buf;
  }

  function convertToCel(mat) {
    if (!mat || mat.isShaderMaterial) return mat;
    if (matCache.cel.has(mat)) return matCache.cel.get(mat);

    const col = mat.color ? mat.color.clone() : new THREE.Color(0xffffff);
    // Lift saturation slightly so cel-shaded campus architecture reads vividly
    const hsl = { h: 0, s: 0, l: 0 };
    col.getHSL(hsl);
    if (hsl.s > 0.04) {
      col.setHSL(hsl.h, Math.min(1, hsl.s * 1.18), Math.min(0.95, hsl.l * 1.03));
    }

    const toon = new THREE.MeshToonMaterial({
      name: `cel_${mat.name || ''}`,
      color: col,
      map: mat.map || null,
      gradientMap: toonGradient,
      emissive: mat.emissive ? mat.emissive.clone() : new THREE.Color(0x000000),
      emissiveMap: mat.emissiveMap || null,
      emissiveIntensity: mat.emissiveIntensity ?? 1.0,
      transparent: Boolean(mat.transparent),
      opacity: mat.opacity ?? 1.0,
      alphaTest: mat.alphaTest ?? 0,
      side: mat.side ?? THREE.FrontSide,
      vertexColors: Boolean(mat.vertexColors),
      depthWrite: mat.depthWrite !== false,
      fog: mat.fog !== false
    });
    toon.userData.isStylizedClone = true;
    matCache.cel.set(mat, toon);
    return toon;
  }

  function convertToVector(mat, _mesh) {
    if (!mat || mat.isShaderMaterial) return mat;
    if (matCache.vector.has(mat)) return matCache.vector.get(mat);

    const col = mat.color ? mat.color.clone() : new THREE.Color(0xffffff);
    const hsl = { h: 0, s: 0, l: 0 };
    col.getHSL(hsl);
    // Minimalist vector palette: preserve true hue/value of textured assets (flag, grass, dorm windows)
    // while softly harmonizing solid materials into crisp flat editorial tones
    if (!mat.map) {
      const targetSat = hsl.s > 0.04 ? Math.min(0.84, hsl.s * 0.96 + 0.04) : hsl.s;
      const targetLum = Math.min(0.92, hsl.l * 0.94 + 0.04);
      col.setHSL(hsl.h, targetSat, targetLum);
    }

    const vecMat = new THREE.MeshLambertMaterial({
      name: `vec_${mat.name || ''}`,
      color: col,
      map: mat.map || null,
      emissive: mat.emissive ? mat.emissive.clone() : new THREE.Color(0x000000),
      emissiveMap: mat.emissiveMap || null,
      emissiveIntensity: mat.emissiveIntensity ?? 1.0,
      flatShading: true,
      transparent: Boolean(mat.transparent),
      opacity: mat.opacity ?? 1.0,
      alphaTest: mat.alphaTest ?? 0,
      side: mat.side ?? THREE.FrontSide,
      vertexColors: Boolean(mat.vertexColors),
      depthWrite: mat.depthWrite !== false,
      fog: mat.fog !== false
    });
    vecMat.userData.isStylizedClone = true;
    matCache.vector.set(mat, vecMat);
    return vecMat;
  }

  function prepareSceneMaterials() {
    if (prepared) return;
    scene.traverse((obj) => {
      if (shouldSkipObject(obj)) return;
      const mat = obj.material;
      if (!mat) return;
      if (Array.isArray(mat)) {
        if (mat.every((m) => !m || m.isShaderMaterial)) return;
        obj.userData.__origMat = mat;
      } else {
        if (mat.isShaderMaterial) return;
        obj.userData.__origMat = mat;
      }
    });
    prepared = true;
  }

  function applyMaterialsForStyle(style) {
    prepareSceneMaterials();
    scene.traverse((obj) => {
      const orig = obj.userData && obj.userData.__origMat;
      if (!orig) return;

      if (style === 'real') {
        obj.material = orig;
        return;
      }
      if (Array.isArray(orig)) {
        if (style === 'vector') {
          obj.material = orig.map((m) => convertToVector(m, obj));
        } else {
          obj.material = orig.map((m) => convertToCel(m));
        }
      } else {
        obj.material = style === 'vector' ? convertToVector(orig, obj) : convertToCel(orig);
      }
    });
  }

  function updatePassUniforms() {
    if (currentStyle === 'cel') {
      stylePass.enabled = true;
      stylePass.uniforms.uStyle.value = 0;
      stylePass.uniforms.uInkColor.value.set('#1a2238');
      stylePass.uniforms.uInkStrength.value = 0.58;
      stylePass.uniforms.uEdgeThreshold.value = 0.16;
      stylePass.uniforms.uSaturation.value = 1.14;
      stylePass.uniforms.uContrast.value = 1.03;
      stylePass.uniforms.uNightFactor.value = nightFactor;
      document.body.classList.remove('style-pixel');
    } else if (currentStyle === 'vector') {
      stylePass.enabled = true;
      stylePass.uniforms.uStyle.value = 2;
      stylePass.uniforms.uInkColor.value.set('#2c3e55');
      stylePass.uniforms.uInkStrength.value = 0.38;
      stylePass.uniforms.uEdgeThreshold.value = 0.15;
      stylePass.uniforms.uSaturation.value = 0.96;
      stylePass.uniforms.uContrast.value = 0.98;
      stylePass.uniforms.uNightFactor.value = nightFactor;
      document.body.classList.remove('style-pixel');
    } else if (currentStyle === 'pixel') {
      stylePass.enabled = false;
      document.body.classList.add('style-pixel');
    } else {
      stylePass.enabled = false;
      document.body.classList.remove('style-pixel');
    }

    // Bloom config per style & time of day
    if (currentStyle === 'real') {
      if (nightFactor >= 0.95) {
        bloomPass.enabled = true;
        bloomPass.strength = 0.62;
        bloomPass.radius = 0.52;
        bloomPass.threshold = 0.64;
      } else if (nightFactor >= 0.65) {
        bloomPass.enabled = true;
        bloomPass.strength = 0.40;
        bloomPass.radius = 0.46;
        bloomPass.threshold = 0.72;
      } else if (nightFactor >= 0.25) {
        bloomPass.enabled = true;
        bloomPass.strength = 0.22;
        bloomPass.radius = 0.40;
        bloomPass.threshold = 0.88;
      } else {
        bloomPass.enabled = false;
      }
    } else if (currentStyle === 'cel') {
      // Subtle stylized bloom only at dusk/night for LED signs
      if (nightFactor >= 0.65) {
        bloomPass.enabled = true;
        bloomPass.strength = nightFactor >= 0.95 ? 0.36 : 0.22;
        bloomPass.radius = 0.42;
        bloomPass.threshold = 0.78;
      } else {
        bloomPass.enabled = false;
      }
    } else {
      // Vector & Pixel stay super crisp with no bloom wash
      bloomPass.enabled = false;
    }

    document.body.dataset.artStyle = currentStyle;
  }

  function setStyle(style) {
    if (!STYLE_ORDER.includes(style)) style = 'cel';
    currentStyle = style;
    applyMaterialsForStyle(style);
    updatePassUniforms();
    return currentStyle;
  }

  function cycleStyle() {
    const idx = STYLE_ORDER.indexOf(currentStyle);
    const next = STYLE_ORDER[(idx + 1) % STYLE_ORDER.length];
    return setStyle(next);
  }

  function setNightFactor(nf) {
    nightFactor = Math.max(0, Math.min(1, nf));
    updatePassUniforms();
  }

  function render() {
    if (currentStyle === 'pixel') {
      const prevTarget = renderer.getRenderTarget();
      const prevTone = renderer.toneMapping;
      renderer.setRenderTarget(pixelRT);
      renderer.clear(true, true, true);
      renderer.render(scene, camera);
      renderer.setRenderTarget(prevTarget);
      // Blit low-res pixel RT with NearestFilter + Bayer dither + palette quantization
      pixelQuadMat.uniforms.tLowRes.value = pixelRT.texture;
      renderer.toneMapping = THREE.NoToneMapping;
      renderer.clear(true, true, true);
      renderer.render(pixelScene, pixelCam);
      renderer.toneMapping = prevTone;
      return;
    }

    if (currentStyle === 'real' && !bloomPass.enabled) {
      renderer.render(scene, camera);
      return;
    }

    composer.render();
  }

  function getInfo() {
    renderer.getDrawingBufferSize(drawSize);
    return {
      style: currentStyle,
      label: STYLE_LABELS[currentStyle],
      dpr: currentDpr,
      drawingBuffer: [drawSize.x, drawSize.y],
      pixelScale: currentStyle === 'pixel' ? pixelScale : 1,
      pixelTarget: currentStyle === 'pixel' ? [pixelRT.width, pixelRT.height] : null
    };
  }

  // Initial sizing
  resize(window.innerWidth, window.innerHeight);

  return {
    prepareSceneMaterials,
    setStyle,
    cycleStyle,
    getStyle: () => currentStyle,
    setNightFactor,
    resize,
    render,
    getInfo,
    STYLE_ORDER,
    STYLE_LABELS
  };
}
