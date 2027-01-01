import { LANDMARK_PRESETS } from './config.js';

export function createUI(rootEl, handlers) {
  // Loading overlay
  const loader = document.createElement('div');
  loader.id = 'loading-overlay';
  loader.innerHTML = `
    <div class="loader-title">KTX Khu B ĐHQG-HCM 3D</div>
    <div class="loader-sub" id="loader-status">Đang khởi tạo 5 phân hệ kiến trúc & 10 trạm xe đạp...</div>
    <div class="loader-bar-wrap"><div class="loader-bar" id="loader-bar"></div></div>
  `;
  document.body.appendChild(loader);

  rootEl.innerHTML = `
    <div class="hud-top">
      <div class="hud-brand">
        <div class="hud-brand-title">
          <span class="hud-brand-dot"></span>
          <span>KTX Khu B ĐHQG-HCM · Đạp Xe 3D</span>
        </div>
        <div class="hud-brand-sub">
          23 tòa BA–BE · Sân Khấu Đa Năng 130×76m · Công Viên Cột Cờ · 10 Trạm Xe Đạp
        </div>
      </div>

      <div class="hud-mission-wrap">
        <div class="hud-pill-card">
          <div class="speed-box">
            <span class="speed-val" id="hud-speed">0</span>
            <span class="speed-unit">km/h</span>
          </div>
          <div class="mission-info">
            <div class="mission-label" id="hud-mission-label">Đích giao xe · 0/10 trạm</div>
            <div class="mission-target" id="hud-mission-target">Đang tải...</div>
            <div class="mission-meta" id="hud-mission-meta">Cách -- m · Phím B rung chuông · H ẩn HUD</div>
          </div>
        </div>
      </div>
    </div>

    <div class="hud-toast" id="hud-toast"></div>

    <div class="station-prompt" id="station-prompt">
      <span class="key-badge">E</span>
      <span id="station-prompt-text">Check-in / Mượn xe tại Trạm</span>
    </div>

    <div class="hud-bottom">
      <div class="hud-row" id="hud-row-main">
        <button class="hud-btn active" data-cam="bike3p" title="Đạp xe 3P (Phím C)">🚴 3P</button>
        <button class="hud-btn" data-cam="bike1p" title="Tay lái 1P (Phím C)">🚲 1P</button>
        <button class="hud-btn" data-cam="orbit" title="Flycam tự do (Phím C)">🛸 Fly</button>
        <div class="hud-divider"></div>
        ${LANDMARK_PRESETS.map(
          (p) =>
            `<button class="hud-btn" data-preset="${p.id}" title="Phím ${p.key}">${p.label}</button>`
        ).join('')}
        <div class="hud-divider"></div>
        <button class="hud-btn active" data-time="day" title="Ban ngày">☀️ Sáng</button>
        <button class="hud-btn" data-time="sunset" title="Hoàng hôn">🌇 Chiều</button>
        <button class="hud-btn" data-time="bluehour" title="Chạng vạng Xcons">🌆 Blue</button>
        <button class="hud-btn" data-time="night" title="Đêm đèn LED">🌙 Đêm</button>
        <div class="hud-divider"></div>
        <button class="hud-btn active" data-weather="dry" title="Khô ráo">🌤 Khô</button>
        <button class="hud-btn" data-weather="rain" title="Mưa Sài Gòn">🌧 Mưa</button>
        <button class="hud-btn" data-weather="flood" title="Ngập lụt 1.0m">🌊 Ngập 1m</button>
        <div class="hud-divider"></div>
        <button class="hud-btn accent-ok active" id="btn-stage" title="Bật/tắt Sân Khấu (T)">🎭</button>
        <button class="hud-btn accent-ok" id="btn-lotus" title="Bật/tắt Cầu Hoa Sen LED (L)">🪷</button>
        <button class="hud-btn accent-style active" id="btn-style" title="Đổi phong cách đồ họa Cel / Pixel / Vector / Thực tế (Phím V)">🎨 Cel</button>
        <button class="hud-btn" id="btn-bell" title="Rung chuông (B)">🔔</button>
        <button class="hud-btn" id="btn-photo" title="Chụp ảnh PNG (P)">📷</button>
        <button class="hud-btn accent-qa" id="btn-qa" title="Chạy Robot QA 10 trạm & 0 lấn đường">🤖 QA</button>
      </div>
    </div>

    <div class="qa-modal" id="qa-modal">
      <div class="qa-modal-header">
        <div class="qa-modal-title">🤖 Báo Cáo Robot QA Tự Động — KTX Khu B 3D</div>
        <button class="qa-close-btn" id="qa-close">Đóng</button>
      </div>
      <div class="qa-summary-grid" id="qa-summary"></div>
      <div class="qa-log" id="qa-log"></div>
    </div>
  `;

  const speedEl = rootEl.querySelector('#hud-speed');
  const missionLabelEl = rootEl.querySelector('#hud-mission-label');
  const missionTargetEl = rootEl.querySelector('#hud-mission-target');
  const missionMetaEl = rootEl.querySelector('#hud-mission-meta');
  const stationPromptEl = rootEl.querySelector('#station-prompt');
  const stationPromptTextEl = rootEl.querySelector('#station-prompt-text');
  const toastEl = rootEl.querySelector('#hud-toast');
  const qaModalEl = rootEl.querySelector('#qa-modal');
  const qaSummaryEl = rootEl.querySelector('#qa-summary');
  const qaLogEl = rootEl.querySelector('#qa-log');
  const btnStage = rootEl.querySelector('#btn-stage');
  const btnLotus = rootEl.querySelector('#btn-lotus');
  const btnStyle = rootEl.querySelector('#btn-style');

  const STYLE_SHORT = {
    cel: '🎨 Cel',
    pixel: '👾 Pixel',
    vector: '✏️ Vector',
    real: '📷 Thực'
  };

  let toastTimer = null;

  function showToast(msg, ms = 2600) {
    toastEl.textContent = msg;
    toastEl.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('visible'), ms);
  }

  function setProgress(pct, text) {
    const bar = document.getElementById('loader-bar');
    const st = document.getElementById('loader-status');
    if (bar) bar.style.width = `${Math.min(100, Math.max(5, pct))}%`;
    if (st && text) st.textContent = text;
  }

  function hideLoader() {
    loader.classList.add('done');
  }

  function syncActiveButtons(state) {
    rootEl.querySelectorAll('[data-cam]').forEach((b) => {
      b.classList.toggle('active', b.dataset.cam === state.cameraMode);
    });
    rootEl.querySelectorAll('[data-preset]').forEach((b) => {
      b.classList.toggle('active', b.dataset.preset === state.activePreset);
    });
    rootEl.querySelectorAll('[data-time]').forEach((b) => {
      b.classList.toggle('active', b.dataset.time === state.timeOfDay);
    });
    rootEl.querySelectorAll('[data-weather]').forEach((b) => {
      b.classList.toggle('active', b.dataset.weather === state.weather);
    });
    btnStage.classList.toggle('active', Boolean(state.stageVisible));
    btnLotus.classList.toggle('active', Boolean(state.lotusVisible));
    if (btnStyle && state.artStyle) {
      btnStyle.textContent = STYLE_SHORT[state.artStyle] || '🎨 Cel';
      btnStyle.classList.toggle('active', state.artStyle !== 'real');
    }
  }

  function updateTelemetry(t) {
    if (!t) return;
    speedEl.textContent = Math.round(t.speedKmh);
    missionLabelEl.textContent = `Nhiệm vụ giao xe · ${t.visitedCount}/${t.totalStations} trạm · ${t.completedTrips} chuyến`;
    missionTargetEl.textContent = t.targetStation.name;
    missionMetaEl.textContent = `Cách đích ${Math.round(t.targetStation.distance)}m · Đã đạp ${t.totalDistanceM}m`;

    if (t.nearestStation && t.nearestStation.inRange) {
      const verb = t.isDocked ? 'Mở khóa tiếp tục đạp' : 'Check-in / Trả xe';
      stationPromptTextEl.textContent = `${verb} tại ${t.nearestStation.name} (${t.nearestStation.distance}m)`;
      stationPromptEl.classList.add('visible');
    } else {
      stationPromptEl.classList.remove('visible');
    }
  }

  function showQAReport(report) {
    qaSummaryEl.innerHTML = `
      <div class="qa-stat">
        <div class="qa-stat-num ${report.stationsPassed === report.totalStations ? 'pass' : 'fail'}">${report.stationsPassed}/${report.totalStations}</div>
        <div class="qa-stat-lbl">Trạm xe đạp đạt</div>
      </div>
      <div class="qa-stat">
        <div class="qa-stat-num ${report.roadEncroachments === 0 ? 'pass' : 'fail'}">${report.roadEncroachments}</div>
        <div class="qa-stat-lbl">Vật cản lấn đường</div>
      </div>
      <div class="qa-stat">
        <div class="qa-stat-num ${report.errors.length === 0 ? 'pass' : 'fail'}">${report.errors.length}</div>
        <div class="qa-stat-lbl">Lỗi JS / Render</div>
      </div>
    `;
    qaLogEl.textContent = report.logs.join('\n');
    qaModalEl.classList.add('open');
  }

  // Bind UI clicks
  rootEl.querySelectorAll('[data-cam]').forEach((btn) => {
    btn.addEventListener('click', () => handlers.onCameraMode(btn.dataset.cam));
  });
  rootEl.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => handlers.onPreset(btn.dataset.preset));
  });
  rootEl.querySelectorAll('[data-time]').forEach((btn) => {
    btn.addEventListener('click', () => handlers.onTimeOfDay(btn.dataset.time));
  });
  rootEl.querySelectorAll('[data-weather]').forEach((btn) => {
    btn.addEventListener('click', () => handlers.onWeather(btn.dataset.weather));
  });
  btnStage.addEventListener('click', () => handlers.onToggleStage());
  btnLotus.addEventListener('click', () => handlers.onToggleLotus());
  if (btnStyle) btnStyle.addEventListener('click', () => handlers.onCycleStyle && handlers.onCycleStyle());
  rootEl.querySelector('#btn-bell').addEventListener('click', () => handlers.onBell());
  rootEl.querySelector('#btn-photo').addEventListener('click', () => handlers.onPhoto());
  rootEl.querySelector('#btn-qa').addEventListener('click', () => handlers.onRunQA());
  stationPromptEl.addEventListener('click', () => handlers.onDockAction());
  rootEl.querySelector('#qa-close').addEventListener('click', () => {
    qaModalEl.classList.remove('open');
  });

  const momoModalEl = rootEl.querySelector('#momo-modal');
  const btnMomo = rootEl.querySelector('#btn-momo');
  if (btnMomo && momoModalEl) {
    btnMomo.addEventListener('click', () => {
      qaModalEl.classList.remove('open');
      momoModalEl.classList.toggle('open');
    });
    rootEl.querySelector('#momo-close').addEventListener('click', () => {
      momoModalEl.classList.remove('open');
    });
    rootEl.querySelector('#momo-copy').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('0965733296');
        showToast('✅ Đã copy số MoMo: 0965733296', 2200);
      } catch {
        const range = document.createRange();
        const numEl = rootEl.querySelector('#momo-number');
        if (numEl) {
          range.selectNodeContents(numEl);
          const sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(range);
        }
        showToast('Hãy nhấn giữ để copy: 0965733296', 2600);
      }
    });
  }

  return {
    setProgress,
    hideLoader,
    syncActiveButtons,
    updateTelemetry,
    showToast,
    showQAReport
  };
}
