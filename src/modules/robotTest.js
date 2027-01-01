import { ROAD_CORRIDORS, BIKE_STATIONS } from './config.js';

function normalizeBox(c) {
  if (!c) return null;
  if (typeof c.minX === 'number' && typeof c.maxX === 'number') {
    return {
      name: c.name || 'unnamed',
      minX: c.minX,
      maxX: c.maxX,
      minZ: c.minZ,
      maxZ: c.maxZ,
      enabled: c.enabled !== false
    };
  }
  if (typeof c.xMin === 'number' && typeof c.xMax === 'number') {
    return {
      name: c.name || 'unnamed',
      minX: c.xMin,
      maxX: c.xMax,
      minZ: c.zMin,
      maxZ: c.zMax,
      enabled: c.enabled !== false
    };
  }
  return null;
}

function boxesOverlap(a, b) {
  return a.maxX > b.xMin && a.minX < b.xMax && a.maxZ > b.zMin && a.minZ < b.zMax;
}

/**
 * Automated Machine QA Robot (Modeled on Altan Tutar's Automated Station & World QA):
 * - Audits all building/landmark colliders against ROAD_CORRIDORS (must be 0 encroachments)
 * - Teleports & tests bike docking/check-in across ALL 10 KTX stations (ST01..ST10)
 * - Exercises all 4 lighting modes, 3 weather modes, and toggles with 0 runtime errors
 */
export async function runRobotQA(ctx) {
  const startedAt = performance.now();
  const logs = [];
  const errors = [];

  const savedBikePos = ctx.cycling.bikeRoot.position.clone();
  const savedBikeYaw = ctx.cycling.bikeRoot.rotation.y;
  const savedEnv = ctx.env.getState();
  const savedState = ctx.getAppState();

  // 1. Road Corridor Encroachment Audit
  const roadViolations = [];
  let auditedColliders = 0;
  for (const raw of ctx.allColliders) {
    const box = normalizeBox(raw);
    if (!box) continue;
    auditedColliders++;
    for (const road of ROAD_CORRIDORS) {
      if (boxesOverlap(box, road)) {
        roadViolations.push({ collider: box.name, road: road.name, box });
      }
    }
  }
  if (roadViolations.length === 0) {
    logs.push(`[PASS] Kiểm tra hành lang đường: 0/${auditedColliders} vật cản lấn lòng đường (6 tuyến đường chuẩn).`);
  } else {
    logs.push(`[FAIL] Phát hiện ${roadViolations.length} vật cản lấn lòng đường:`);
    for (const v of roadViolations.slice(0, 8)) {
      logs.push(`   - ${v.collider} lấn vào ${v.road}`);
    }
  }

  // 2. Automated Bicycle Station Check-In / Undock QA across ALL 10 Stations
  const stationResults = [];
  let stationsPassed = 0;
  for (let i = 0; i < BIKE_STATIONS.length; i++) {
    try {
      const st = ctx.cycling.teleportToStation(i);
      const res1 = ctx.cycling.dockOrUndock();
      const nearest = ctx.cycling.getNearestStation();
      const passed = Boolean(res1 && res1.ok && nearest.inRange);
      if (passed) stationsPassed++;
      stationResults.push({
        id: st.id,
        name: st.name,
        distance: Number(nearest.distance.toFixed(2)),
        action: res1?.action || 'error',
        pass: passed
      });
      logs.push(
        `[${passed ? 'PASS' : 'FAIL'}] ${st.id} (${st.name}): dist=${nearest.distance.toFixed(2)}m, action=${res1?.action}`
      );
    } catch (err) {
      errors.push(`Station ${i}: ${err?.message || String(err)}`);
      stationResults.push({ id: BIKE_STATIONS[i].id, pass: false, error: String(err) });
      logs.push(`[FAIL] ${BIKE_STATIONS[i].id}: Exception ${err?.message || err}`);
    }
  }

  // 3. Time-of-Day, Weather & Feature Toggle Verification
  const modes = ['day', 'sunset', 'bluehour', 'night'];
  const weathers = ['dry', 'rain', 'flood'];
  let modeChecksPassed = 0;
  const totalModeChecks = modes.length + weathers.length + 2;

  for (const m of modes) {
    try {
      ctx.setTimeOfDay(m, true);
      if (ctx.env) ctx.env.update(0.016, 0, ctx.cycling.bikeRoot.position);
      modeChecksPassed++;
    } catch (err) {
      errors.push(`TimeOfDay(${m}): ${err?.message || err}`);
    }
  }
  for (const w of weathers) {
    try {
      ctx.setWeather(w, true);
      if (ctx.env) ctx.env.update(0.016, 0, ctx.cycling.bikeRoot.position);
      modeChecksPassed++;
    } catch (err) {
      errors.push(`Weather(${w}): ${err?.message || err}`);
    }
  }
  try {
    ctx.setStageVisible(!savedState.stageVisible);
    ctx.setStageVisible(savedState.stageVisible);
    modeChecksPassed++;
  } catch (err) {
    errors.push(`StageToggle: ${err?.message || err}`);
  }
  try {
    ctx.setLotusVisible(!savedState.lotusVisible);
    ctx.setLotusVisible(savedState.lotusVisible);
    modeChecksPassed++;
  } catch (err) {
    errors.push(`LotusToggle: ${err?.message || err}`);
  }
  if (typeof ctx.setStyle === 'function') {
    const styles = ['cel', 'pixel', 'vector', 'real'];
    for (const s of styles) {
      try {
        ctx.setStyle(s);
        modeChecksPassed++;
      } catch (err) {
        errors.push(`Style(${s}): ${err?.message || err}`);
      }
    }
    ctx.setStyle(savedState.artStyle || 'cel');
  }

  logs.push(`[${modeChecksPassed === totalModeChecks + (typeof ctx.setStyle === 'function' ? 4 : 0) ? 'PASS' : 'FAIL'}] Kiểm tra 4 ánh sáng, 3 thời tiết, 2 công trình & ${typeof ctx.setStyle === 'function' ? '4 phong cách đồ họa' : 'toggles'}: ${modeChecksPassed}/${totalModeChecks + (typeof ctx.setStyle === 'function' ? 4 : 0)}.`);

  // Restore original state cleanly
  ctx.setTimeOfDay(savedEnv.timeOfDay || 'day', true);
  ctx.setWeather(savedEnv.weather || 'dry', true);
  ctx.cycling.bikeRoot.position.copy(savedBikePos);
  ctx.cycling.bikeRoot.rotation.y = savedBikeYaw;
  ctx.renderOnce();

  const renderInfo = ctx.renderer.info.render;
  const durationMs = Math.round(performance.now() - startedAt);
  const effectiveTotalChecks = totalModeChecks + (typeof ctx.setStyle === 'function' ? 4 : 0);
  const allPassed =
    roadViolations.length === 0 &&
    stationsPassed === BIKE_STATIONS.length &&
    modeChecksPassed === effectiveTotalChecks &&
    errors.length === 0;

  logs.push(
    `[INFO] Render stats: ${renderInfo.calls} draw calls, ${renderInfo.triangles.toLocaleString()} triangles (${durationMs} ms).`
  );

  return {
    passed: allPassed,
    durationMs,
    auditedColliders,
    roadEncroachments: roadViolations.length,
    roadViolations,
    stationsPassed,
    totalStations: BIKE_STATIONS.length,
    stationResults,
    modeChecksPassed,
    totalModeChecks: effectiveTotalChecks,
    drawCalls: renderInfo.calls,
    triangles: renderInfo.triangles,
    errors,
    logs
  };
}
