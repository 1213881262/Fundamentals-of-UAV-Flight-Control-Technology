(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const NS = 'http://www.w3.org/2000/svg';
  const MONO = '"JetBrains Mono", ui-monospace, Menlo, Consolas, monospace';
  const PREFERS_REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function cssVar(name, fallback) {
    const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return value || fallback;
  }

  function palette() {
    return {
      accent: cssVar('--site-accent', '#4fe3c1'),
      fg: cssVar('--site-fg', '#dfe9f2'),
      muted: cssVar('--site-muted', '#93a4b5'),
      border: cssVar('--site-border', '#223040'),
      bg: cssVar('--site-bg', '#0a0f15'),
      amber: '#f0b45a',
      grid: 'rgba(140,170,200,0.14)',
      gridSoft: 'rgba(140,170,200,0.07)',
    };
  }

  function fitCanvas(canvas, height) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(240, Math.round(canvas.clientWidth || canvas.parentElement.clientWidth || 640));
    if (canvas.dataset.cw !== String(width) || canvas.dataset.ch !== String(height)) {
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.height = height + 'px';
      canvas.dataset.cw = String(width);
      canvas.dataset.ch = String(height);
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w: width, h: height };
  }

  function line(ctx, x1, y1, x2, y2, color, width = 1, dash = []) {
    ctx.save();
    ctx.beginPath();
    ctx.setLineDash(dash);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  }

  function label(ctx, text, x, y, options = {}) {
    const {
      color = '#93a4b5', size = 9.5, align = 'left', baseline = 'alphabetic', weight = '400',
    } = options;
    ctx.save();
    ctx.fillStyle = color;
    ctx.font = `${weight} ${size}px ${MONO}`;
    ctx.textAlign = align;
    ctx.textBaseline = baseline;
    ctx.fillText(text, x, y);
    ctx.restore();
  }

  function cleanNumber(value, digits = 2) {
    const text = value.toFixed(digits);
    return /^-0(\.0+)?$/.test(text) ? text.slice(1) : text;
  }

  function debounce(fn, wait = 120) {
    let timer = null;
    return () => {
      clearTimeout(timer);
      timer = setTimeout(fn, wait);
    };
  }

  /* =====================================================
     01 · PID step response
     ===================================================== */
  function initPID() {
    const canvas = $('pidCanvas');
    if (!canvas) return;

    const kp = $('pidKp');
    const ki = $('pidKi');
    const kd = $('pidKd');
    const disturb = $('pidDisturb');
    const reset = $('pidReset');
    const kpOut = $('pidKpOut');
    const kiOut = $('pidKiOut');
    const kdOut = $('pidKdOut');
    const disturbOut = $('pidDisturbOut');
    const metricRise = document.querySelector('[data-metric="rise"]');
    const metricOvershoot = document.querySelector('[data-metric="overshoot"]');
    const metricSettle = document.querySelector('[data-metric="settle"]');
    const metricSse = document.querySelector('[data-metric="sse"]');

    const DEFAULTS = { kp: 10, ki: 0.6, kd: 3, disturb: false };
    const chart = {
      dt: 0.002,
      duration: 3.4,
      stepTime: 0.3,
      target: 30,
      inertia: 0.4,
      damping: 0.1,
    };

    function read() {
      return {
        kp: Number(kp.value),
        ki: Number(ki.value),
        kd: Number(kd.value),
        disturb: disturb.checked,
      };
    }

    function simulate(state) {
      const { dt, duration, stepTime, target, inertia, damping } = chart;
      let theta = 0;
      let omega = 0;
      let integral = 0;
      let dState = 0;
      const data = [];

      for (let t = 0; t <= duration + dt / 2; t += dt) {
        const reference = t >= stepTime ? target : 0;
        const error = reference - theta;

        integral += state.ki * error * dt;
        integral = Math.max(-30, Math.min(30, integral));

        // filtered derivative on measurement (avoids setpoint kick)
        dState += (omega - dState) * Math.min(1, dt / 0.02);

        const control = state.kp * error + integral - state.kd * dState;
        let acceleration = control / inertia - (damping / inertia) * omega;
        if (state.disturb && t > 1.8) acceleration += 60;

        omega += acceleration * dt;
        theta += omega * dt;
        data.push({ t, theta });
      }
      return { data };
    }

    function metrics(data) {
      const { stepTime, target } = chart;
      let peak = -Infinity;
      data.forEach((point) => {
        if (point.t >= stepTime && point.theta > peak) peak = point.theta;
      });

      let rise = null;
      data.forEach((point) => {
        if (rise === null && point.t >= stepTime && point.theta >= target * 0.9) {
          rise = point.t - stepTime;
        }
      });

      let settle = null;
      data.forEach((point) => {
        if (point.t >= stepTime && Math.abs(point.theta - target) > target * 0.02) {
          settle = point.t - stepTime;
        }
      });

      const final = data[data.length - 1].theta;
      const overshoot = Math.max(0, ((peak - target) / target) * 100);

      return { rise, settle, final, overshoot, sse: target - final };
    }

    function draw() {
      const state = read();
      const sim = simulate(state);
      const result = metrics(sim.data);

      if (kpOut) kpOut.textContent = state.kp.toFixed(1);
      if (kiOut) kiOut.textContent = state.ki.toFixed(1);
      if (kdOut) kdOut.textContent = state.kd.toFixed(1);
      if (disturbOut) disturbOut.textContent = state.disturb ? '开' : '关';

      if (metricRise) metricRise.textContent = result.rise === null ? '未达到' : result.rise.toFixed(2) + ' s';
      if (metricOvershoot) metricOvershoot.textContent = result.overshoot.toFixed(1) + ' %';
      if (metricSettle) {
        metricSettle.textContent = result.settle === null || result.settle < 0.02
          ? '0.00 s'
          : result.settle > chart.duration - chart.stepTime - 0.01
            ? '> ' + (chart.duration - chart.stepTime).toFixed(1) + ' s'
            : result.settle.toFixed(2) + ' s';
      }
      if (metricSse) metricSse.textContent = (result.sse >= 0 ? '+' : '') + result.sse.toFixed(1) + '°';

      const { ctx, w, h } = fitCanvas(canvas, 300);
      const P = palette();
      const L = 46;
      const R = 16;
      const T = 20;
      const B = 30;
      const x0 = L;
      const x1 = w - R;
      const y0 = T;
      const y1 = h - B;
      const plotW = x1 - x0;
      const plotH = y1 - y0;

      ctx.clearRect(0, 0, w, h);

      let minTheta = 0;
      let maxTheta = chart.target;
      sim.data.forEach((point) => {
        if (point.theta < minTheta) minTheta = point.theta;
        if (point.theta > maxTheta) maxTheta = point.theta;
      });
      const yMax = Math.max(40, Math.ceil((maxTheta * 1.08) / 10) * 10);
      const yMin = Math.min(0, Math.floor((minTheta * 1.05) / 10) * 10);

      const X = (t) => x0 + (t / chart.duration) * plotW;
      const Y = (v) => y1 - ((v - yMin) / (yMax - yMin)) * plotH;

      // grid
      for (let i = 0; i <= 4; i += 1) {
        const y = y0 + (plotH * i) / 4;
        line(ctx, x0, y, x1, y, P.gridSoft);
        const value = yMax - ((yMax - yMin) * i) / 4;
        label(ctx, value.toFixed(0), x0 - 8, y, { color: P.muted, align: 'right', baseline: 'middle' });
      }
      for (let t = 0; t <= chart.duration + 0.001; t += 0.5) {
        const x = X(t);
        line(ctx, x, y0, x, y1, P.gridSoft);
        label(ctx, t.toFixed(1), x, y1 + 16, { color: P.muted, align: 'center' });
      }
      line(ctx, x0, y0, x0, y1, P.grid);
      line(ctx, x0, y1, x1, y1, P.grid);

      // ±2% band and target
      const bandTop = Y(chart.target * 1.02);
      const bandBottom = Y(chart.target * 0.98);
      ctx.fillStyle = 'rgba(79,227,193,0.07)';
      ctx.fillRect(x0, Math.min(bandTop, bandBottom), plotW, Math.abs(bandBottom - bandTop));
      line(ctx, x0, Y(chart.target), x1, Y(chart.target), P.muted, 1, [4, 5]);
      label(ctx, '目标 30°', x1 - 2, Y(chart.target) - 6, { color: P.muted, align: 'right', size: 9 });

      // step / disturbance markers
      line(ctx, X(chart.stepTime), y0, X(chart.stepTime), y1, P.border, 1, [2, 5]);
      label(ctx, '阶跃', X(chart.stepTime) + 4, y0 + 10, { color: P.muted, size: 8.5 });
      if (state.disturb) {
        line(ctx, X(1.8), y0, X(1.8), y1, P.amber, 1, [3, 5]);
        label(ctx, '风扰', X(1.8) + 4, y0 + 10, { color: P.amber, size: 8.5 });
      }

      // response curve
      ctx.save();
      ctx.beginPath();
      sim.data.forEach((point, index) => {
        const x = X(point.t);
        const y = Y(point.theta);
        if (index === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.strokeStyle = P.accent;
      ctx.lineWidth = 2.1;
      ctx.lineJoin = 'round';
      ctx.stroke();
      ctx.restore();

      // latest point
      const last = sim.data[sim.data.length - 1];
      ctx.beginPath();
      ctx.arc(X(last.t), Y(last.theta), 3.2, 0, Math.PI * 2);
      ctx.fillStyle = P.accent;
      ctx.fill();

      label(ctx, 'θ / °', x0, 11, { color: P.muted, size: 9 });
      label(ctx, 't / s', x1, h - 7, { color: P.muted, size: 9, align: 'right' });
    }

    [kp, ki, kd, disturb].forEach((input) => {
      input.addEventListener('input', draw);
      input.addEventListener('change', draw);
    });

    document.querySelectorAll('#pidDemo .chip-btn').forEach((button) => {
      button.addEventListener('click', () => {
        kp.value = button.dataset.kp;
        ki.value = button.dataset.ki;
        kd.value = button.dataset.kd;
        disturb.checked = button.dataset.disturb === '1';
        draw();
      });
    });

    if (reset) {
      reset.addEventListener('click', () => {
        kp.value = DEFAULTS.kp;
        ki.value = DEFAULTS.ki;
        kd.value = DEFAULTS.kd;
        disturb.checked = DEFAULTS.disturb;
        draw();
      });
    }

    window.addEventListener('resize', debounce(draw));
    draw();
  }

  /* =====================================================
     02 · Quad X mixer
     ===================================================== */
  function initMixer() {
    const svg = $('mixerSvg');
    const rotorLayer = $('mixerRotors');
    const bars = $('motorBars');
    if (!svg || !rotorLayer || !bars) return;

    const controls = {
      roll: $('mixRoll'),
      pitch: $('mixPitch'),
      yaw: $('mixYaw'),
      throttle: $('mixThr'),
    };
    const outputs = {
      roll: $('mixRollOut'),
      pitch: $('mixPitchOut'),
      yaw: $('mixYawOut'),
      throttle: $('mixThrOut'),
    };

    const motors = [
      { id: 'M1', cx: 208, cy: 72, ccw: true, sign: { roll: -1, pitch: -1, yaw: 1 } },
      { id: 'M2', cx: 72, cy: 208, ccw: true, sign: { roll: 1, pitch: 1, yaw: 1 } },
      { id: 'M3', cx: 72, cy: 72, ccw: false, sign: { roll: 1, pitch: -1, yaw: -1 } },
      { id: 'M4', cx: 208, cy: 208, ccw: false, sign: { roll: -1, pitch: 1, yaw: -1 } },
    ];

    const svgEl = (tag, attrs) => {
      const el = document.createElementNS(NS, tag);
      Object.keys(attrs).forEach((key) => el.setAttribute(key, attrs[key]));
      return el;
    };

    const polar = (cx, cy, r, deg) => {
      const rad = (deg * Math.PI) / 180;
      return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
    };

    function makeArc(cx, cy, r, startDeg, endDeg, color) {
      const [x0, y0] = polar(cx, cy, r, startDeg);
      const [x1, y1] = polar(cx, cy, r, endDeg);
      const large = Math.abs(endDeg - startDeg) > 180 ? 1 : 0;
      const sweep = endDeg > startDeg ? 1 : 0;
      const path = svgEl('path', {
        d: `M${x0.toFixed(2)} ${y0.toFixed(2)} A${r} ${r} 0 ${large} ${sweep} ${x1.toFixed(2)} ${y1.toFixed(2)}`,
        fill: 'none',
        stroke: color,
        'stroke-width': '1.2',
        'stroke-linecap': 'round',
      });

      const dir = endDeg > startDeg ? 1 : -1;
      const endRad = (endDeg * Math.PI) / 180;
      const tx = -Math.sin(endRad) * dir;
      const ty = Math.cos(endRad) * dir;
      const size = 4.2;
      const tipX = x1 + tx * size;
      const tipY = y1 + ty * size;
      const nx = -ty * size * 0.6;
      const ny = tx * size * 0.6;
      const arrow = svgEl('path', {
        d: `M${tipX.toFixed(2)} ${tipY.toFixed(2)} L${(x1 + nx).toFixed(2)} ${(y1 + ny).toFixed(2)} L${(x1 - nx).toFixed(2)} ${(y1 - ny).toFixed(2)} Z`,
        fill: color,
      });
      return [path, arrow];
    }

    motors.forEach((motor) => {
      const group = svgEl('g', {});
      const arc = motor.ccw
        ? makeArc(motor.cx, motor.cy, 37, 306, 234, 'var(--site-muted)')
        : makeArc(motor.cx, motor.cy, 37, 234, 306, 'var(--site-muted)');
      group.appendChild(arc[0]);
      group.appendChild(arc[1]);

      const disc = svgEl('circle', {
        cx: motor.cx,
        cy: motor.cy,
        r: 27,
        fill: motor.ccw ? 'var(--site-accent)' : 'var(--amber)',
        'fill-opacity': '0.16',
        stroke: 'var(--site-border)',
        'stroke-width': '1',
      });
      group.appendChild(disc);

      const labelEl = svgEl('text', {
        x: motor.cx,
        y: motor.cy + 3.5,
        'text-anchor': 'middle',
        'font-family': 'ui-monospace, monospace',
        'font-size': '9.5',
        fill: 'var(--site-fg)',
      });
      labelEl.textContent = motor.id;
      group.appendChild(labelEl);

      rotorLayer.appendChild(group);
      motor.disc = disc;
    });

    bars.innerHTML = motors.map((motor) => `
      <div class="motor-bar" data-motor="${motor.id}">
        <span>${motor.id}</span>
        <span class="bar-track"><span class="bar-fill"></span></span>
        <span class="bar-value">50%</span>
      </div>
    `).join('');

    const barElements = motors.map((motor) => ({
      root: bars.querySelector(`[data-motor="${motor.id}"]`),
      fill: bars.querySelector(`[data-motor="${motor.id}"] .bar-fill`),
      value: bars.querySelector(`[data-motor="${motor.id}"] .bar-value`),
    }));

    function update() {
      const roll = Number(controls.roll.value);
      const pitch = Number(controls.pitch.value);
      const yaw = Number(controls.yaw.value);
      const throttle = Number(controls.throttle.value);

      outputs.roll.textContent = String(roll);
      outputs.pitch.textContent = String(pitch);
      outputs.yaw.textContent = String(yaw);
      outputs.throttle.textContent = String(throttle);

      motors.forEach((motor, index) => {
        const raw = throttle
          + motor.sign.roll * roll
          + motor.sign.pitch * pitch
          + motor.sign.yaw * yaw;
        const clamped = Math.max(0, Math.min(100, raw));
        const saturated = raw < 0 || raw > 100;

        const fill = barElements[index].fill;
        const valueEl = barElements[index].value;
        const root = barElements[index].root;
        if (fill) fill.style.width = clamped + '%';
        if (valueEl) valueEl.textContent = Math.round(clamped) + '%';
        if (root) root.classList.toggle('saturated', saturated);

        if (motor.disc) {
          motor.disc.setAttribute('fill-opacity', (0.06 + (clamped / 100) * 0.55).toFixed(2));
          motor.disc.setAttribute('r', (25 + clamped * 0.045).toFixed(1));
        }
      });
    }

    Object.values(controls).forEach((input) => {
      input.addEventListener('input', update);
    });

    update();
  }

  /* =====================================================
     03 · Kalman altitude fusion
     ===================================================== */
  function initKalman() {
    const canvas = $('kfCanvas');
    if (!canvas) return;

    const qInput = $('kfQ');
    const rInput = $('kfR');
    const qOut = $('kfQOut');
    const rOut = $('kfROut');
    const toggle = $('kfToggle');
    const reset = $('kfReset');
    const altEl = $('kfAlt');
    const velEl = $('kfVel');
    const sigmaEl = $('kfSigma');

    const SIM_DT = 0.05;
    const SPEED = 2; // simulated seconds per real second

    const gaussian = () => {
      let u = 0;
      let v = 0;
      while (u === 0) u = Math.random();
      while (v === 0) v = Math.random();
      return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
    };

    const trueAltitude = (t) =>
      10 + 1.1 * Math.sin(t * 0.33) + 0.12 * Math.sin(t * 1.7);

    function makeSim() {
      return {
        t: 0,
        z: 10,
        v: 0,
        P: [[4, 0], [0, 0.25]],
        Q: Number(qInput.value),
        R: Number(rInput.value),
        hist: [],
        baro: [],
        lidar: [],
        steps: 0,
      };
    }

    function measurementUpdate(sim, measured, variance) {
      const S = sim.P[0][0] + variance;
      const k0 = sim.P[0][0] / S;
      const k1 = sim.P[1][0] / S;
      const innovation = measured - sim.z;
      sim.z += k0 * innovation;
      sim.v += k1 * innovation;

      const p00 = sim.P[0][0];
      const p01 = sim.P[0][1];
      const p10 = sim.P[1][0];
      const p11 = sim.P[1][1];
      sim.P = [
        [(1 - k0) * p00, (1 - k0) * p01],
        [p10 - k1 * p00, p11 - k1 * p01],
      ];
      const symmetric = (sim.P[0][1] + sim.P[1][0]) / 2;
      sim.P[0][1] = symmetric;
      sim.P[1][0] = symmetric;
    }

    function step(sim) {
      sim.t += SIM_DT;
      const truth = trueAltitude(sim.t);

      const baro = truth + 0.65 * gaussian() + 0.25 * Math.sin(sim.t * 0.09);
      sim.baro.push({ t: sim.t, z: baro });

      let lidar = null;
      if (sim.steps % 20 === 0) {
        lidar = truth + 0.12 * gaussian();
        sim.lidar.push({ t: sim.t, z: lidar });
      }

      // predict
      const p00 = sim.P[0][0];
      const p01 = sim.P[0][1];
      const p10 = sim.P[1][0];
      const p11 = sim.P[1][1];
      sim.z += sim.v * SIM_DT;

      const q = sim.Q;
      const dt2 = SIM_DT * SIM_DT;
      sim.P = [
        [p00 + SIM_DT * (p10 + p01) + dt2 * p11 + (q * dt2 * dt2) / 4, p01 + SIM_DT * p11 + (q * dt2 * SIM_DT) / 2],
        [p10 + SIM_DT * p11 + (q * dt2 * SIM_DT) / 2, p11 + q * dt2],
      ];

      // update with barometer every step
      measurementUpdate(sim, baro, 0.65 * 0.65 * sim.R);
      if (lidar !== null) measurementUpdate(sim, lidar, 0.12 * 0.12 * sim.R);

      sim.hist.push({
        t: sim.t,
        truth,
        est: sim.z,
        sigma: Math.sqrt(Math.max(sim.P[0][0], 1e-9)),
      });

      if (sim.hist.length > 1400) sim.hist.splice(0, 300);
      if (sim.baro.length > 1400) sim.baro.splice(0, 300);
      if (sim.lidar.length > 300) sim.lidar.splice(0, 60);
      sim.steps += 1;
    }

    function draw() {
      const { ctx, w, h } = fitCanvas(canvas, 300);
      const P = palette();
      const L = 46;
      const R = 16;
      const T = 20;
      const B = 30;
      const x0 = L;
      const x1 = w - R;
      const y0 = T;
      const y1 = h - B;
      const plotW = x1 - x0;
      const plotH = y1 - y0;
      const yMin = 7.5;
      const yMax = 12.5;

      const xMax = Math.max(sim.t, 8);
      const xMin = Math.max(0, xMax - 20);
      const X = (t) => x0 + ((t - xMin) / (xMax - xMin)) * plotW;
      const Y = (z) => y1 - ((z - yMin) / (yMax - yMin)) * plotH;

      ctx.clearRect(0, 0, w, h);

      // grid
      for (let value = 8; value <= 12; value += 1) {
        const y = Y(value);
        line(ctx, x0, y, x1, y, P.gridSoft);
        label(ctx, String(value), x0 - 8, y, { color: P.muted, align: 'right', baseline: 'middle' });
      }
      const tickStart = Math.ceil(xMin / 5) * 5;
      for (let t = tickStart; t <= xMax; t += 5) {
        const x = X(t);
        line(ctx, x, y0, x, y1, P.gridSoft);
        label(ctx, String(t), x, y1 + 16, { color: P.muted, align: 'center' });
      }
      line(ctx, x0, y0, x0, y1, P.grid);
      line(ctx, x0, y1, x1, y1, P.grid);

      label(ctx, 'h / m', x0, 11, { color: P.muted, size: 9 });
      label(ctx, 't / s', x1, h - 7, { color: P.muted, size: 9, align: 'right' });

      ctx.save();
      ctx.beginPath();
      ctx.rect(x0, y0, plotW, plotH);
      ctx.clip();

      const history = sim.hist.filter((point) => point.t >= xMin - 1);
      if (history.length > 1) {
        const clampZ = (value) => Math.max(yMin, Math.min(yMax, value));

        // uncertainty band (±2σ)
        ctx.beginPath();
        history.forEach((point, index) => {
          const x = X(point.t);
          const y = Y(clampZ(point.est + 2 * point.sigma));
          if (index === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        for (let i = history.length - 1; i >= 0; i -= 1) {
          const point = history[i];
          ctx.lineTo(X(point.t), Y(clampZ(point.est - 2 * point.sigma)));
        }
        ctx.closePath();
        ctx.fillStyle = 'rgba(79,227,193,0.10)';
        ctx.fill();

        // truth
        ctx.beginPath();
        history.forEach((point, index) => {
          const x = X(point.t);
          const y = Y(point.truth);
          if (index === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.strokeStyle = P.muted;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // baro samples
        ctx.globalAlpha = 0.45;
        ctx.fillStyle = P.muted;
        sim.baro.forEach((point, index) => {
          if (point.t < xMin || index % 2 !== 0) return;
          ctx.beginPath();
          ctx.arc(X(point.t), Y(point.z), 1.1, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.globalAlpha = 1;

        // lidar samples
        ctx.fillStyle = P.amber;
        sim.lidar.forEach((point) => {
          if (point.t < xMin) return;
          ctx.beginPath();
          ctx.arc(X(point.t), Y(point.z), 2.6, 0, Math.PI * 2);
          ctx.fill();
        });

        // estimate
        ctx.beginPath();
        history.forEach((point, index) => {
          const x = X(point.t);
          const y = Y(point.est);
          if (index === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.strokeStyle = P.accent;
        ctx.lineWidth = 1.9;
        ctx.lineJoin = 'round';
        ctx.stroke();

        // latest estimate
        const latest = history[history.length - 1];
        ctx.beginPath();
        ctx.arc(X(latest.t), Y(latest.est), 3.2, 0, Math.PI * 2);
        ctx.fillStyle = P.accent;
        ctx.fill();
      }
      ctx.restore();

      if (altEl) altEl.textContent = sim.z.toFixed(2) + ' m';
      if (velEl) velEl.textContent = (sim.v >= 0 ? '+' : '') + sim.v.toFixed(2) + ' m/s';
      if (sigmaEl) sigmaEl.textContent = (2 * Math.sqrt(Math.max(sim.P[0][0], 0))).toFixed(2) + ' m';
      if (qOut) qOut.textContent = sim.Q.toFixed(3);
      if (rOut) rOut.textContent = sim.R.toFixed(1);
    }

    let sim = makeSim();
    for (let i = 0; i < 200; i += 1) step(sim);

    let running = !PREFERS_REDUCED;
    let last = performance.now();
    let accumulator = 0;
    let needsDraw = true;

    if (toggle) {
      const syncToggle = () => {
        toggle.textContent = running ? '暂停' : '继续';
        toggle.setAttribute('aria-pressed', String(running));
      };
      syncToggle();
      toggle.addEventListener('click', () => {
        running = !running;
        syncToggle();
        needsDraw = true;
      });
    }

    if (reset) {
      reset.addEventListener('click', () => {
        sim = makeSim();
        for (let i = 0; i < 200; i += 1) step(sim);
        needsDraw = true;
      });
    }

    qInput.addEventListener('input', () => {
      sim.Q = Number(qInput.value);
      needsDraw = true;
    });
    rInput.addEventListener('input', () => {
      sim.R = Number(rInput.value);
      needsDraw = true;
    });

    window.addEventListener('resize', debounce(() => { needsDraw = true; }, 150));

    function frame(now) {
      const delta = Math.min(0.1, Math.max(0, (now - last) / 1000));
      last = now;

      if (running) {
        accumulator += delta * SPEED;
        let guard = 0;
        while (accumulator >= SIM_DT && guard < 24) {
          step(sim);
          accumulator -= SIM_DT;
          guard += 1;
        }
        needsDraw = true;
      }

      if (needsDraw) {
        draw();
        needsDraw = false;
      }
      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }

  /* =====================================================
     04 · Euler → rotation matrix / quaternion
     ===================================================== */
  function initRotation() {
    const canvas = $('rotCanvas');
    if (!canvas) return;

    const rollInput = $('rotRoll');
    const pitchInput = $('rotPitch');
    const yawInput = $('rotYaw');
    const rollOut = $('rotRollOut');
    const pitchOut = $('rotPitchOut');
    const yawOut = $('rotYawOut');
    const matrixEl = $('rotMatrix');
    const qW = $('qW');
    const qX = $('qX');
    const qY = $('qY');
    const qZ = $('qZ');

    if (matrixEl && !matrixEl.children.length) {
      matrixEl.innerHTML = Array.from({ length: 9 }, () => '<span></span>').join('');
    }
    const cells = matrixEl ? Array.from(matrixEl.children) : [];

    function compute() {
      const roll = (Number(rollInput.value) * Math.PI) / 180;
      const pitch = (Number(pitchInput.value) * Math.PI) / 180;
      const yaw = (Number(yawInput.value) * Math.PI) / 180;

      const cr = Math.cos(roll);
      const sr = Math.sin(roll);
      const cp = Math.cos(pitch);
      const sp = Math.sin(pitch);
      const cy = Math.cos(yaw);
      const sy = Math.sin(yaw);

      const m00 = cy * cp;
      const m01 = cy * sp * sr - sy * cr;
      const m02 = cy * sp * cr + sy * sr;
      const m10 = sy * cp;
      const m11 = sy * sp * sr + cy * cr;
      const m12 = sy * sp * cr - cy * sr;
      const m20 = -sp;
      const m21 = cp * sr;
      const m22 = cp * cr;

      // quaternion from rotation matrix
      const trace = m00 + m11 + m22;
      let w;
      let x;
      let y;
      let z;
      if (trace > 0) {
        const s = Math.sqrt(trace + 1) * 2;
        w = 0.25 * s;
        x = (m21 - m12) / s;
        y = (m02 - m20) / s;
        z = (m10 - m01) / s;
      } else if (m00 > m11 && m00 > m22) {
        const s = Math.sqrt(1 + m00 - m11 - m22) * 2;
        w = (m21 - m12) / s;
        x = 0.25 * s;
        y = (m01 + m10) / s;
        z = (m02 + m20) / s;
      } else if (m11 > m22) {
        const s = Math.sqrt(1 + m11 - m00 - m22) * 2;
        w = (m02 - m20) / s;
        x = (m01 + m10) / s;
        y = 0.25 * s;
        z = (m12 + m21) / s;
      } else {
        const s = Math.sqrt(1 + m22 - m00 - m11) * 2;
        w = (m10 - m01) / s;
        x = (m02 + m20) / s;
        y = (m12 + m21) / s;
        z = 0.25 * s;
      }
      if (w < 0) { w = -w; x = -x; y = -y; z = -z; }

      return { roll, pitch, yaw, m: [[m00, m01, m02], [m10, m11, m12], [m20, m21, m22]], q: { w, x, y, z } };
    }

    function draw() {
      const { roll, pitch, yaw, m, q } = compute();

      rollOut.textContent = Math.round((roll * 180) / Math.PI) + '°';
      pitchOut.textContent = Math.round((pitch * 180) / Math.PI) + '°';
      yawOut.textContent = Math.round((yaw * 180) / Math.PI) + '°';

      cells.forEach((cell, index) => {
        const row = Math.floor(index / 3);
        const col = index % 3;
        cell.textContent = cleanNumber(m[row][col], 2);
      });
      qW.textContent = cleanNumber(q.w, 3);
      qX.textContent = cleanNumber(q.x, 3);
      qY.textContent = cleanNumber(q.y, 3);
      qZ.textContent = cleanNumber(q.z, 3);

      const { ctx, w, h } = fitCanvas(canvas, 280);
      const P = palette();
      const cx = w / 2;
      const cy = h / 2 - 2;
      const scale = Math.min(w * 0.32, h * 0.31);
      const cosA = Math.cos(Math.PI / 6);
      const sinA = Math.sin(Math.PI / 6);

      const project = (vector) => {
        const [vx, vy, vz] = vector;
        const sx = (vx * cosA - vy * sinA) * scale;
        const sy = ((vx * sinA + vy * cosA) * 0.42 - vz * 0.82) * scale;
        return [cx + sx, cy + sy];
      };

      ctx.clearRect(0, 0, w, h);

      // ground grid circle
      ctx.save();
      ctx.beginPath();
      for (let deg = 0; deg <= 360; deg += 6) {
        const rad = (deg * Math.PI) / 180;
        const [x, y] = project([Math.cos(rad) * 1.05, Math.sin(rad) * 1.05, 0]);
        if (deg === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = P.gridSoft;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      const earthAxes = [
        { v: [1.1, 0, 0], name: 'X_E' },
        { v: [0, 1.1, 0], name: 'Y_E' },
        { v: [0, 0, 1.1], name: 'Z_E' },
      ];
      earthAxes.forEach((axis) => {
        const [x, y] = project(axis.v);
        line(ctx, cx, cy, x, y, P.grid, 1, [3, 5]);
        label(ctx, axis.name, x + 4, y - 3, { color: P.muted, size: 8.5 });
      });

      const arrow = (from, to, color, width) => {
        ctx.save();
        ctx.beginPath();
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.lineCap = 'round';
        ctx.moveTo(from[0], from[1]);
        ctx.lineTo(to[0], to[1]);
        ctx.stroke();

        const angle = Math.atan2(to[1] - from[1], to[0] - from[0]);
        const size = 5.5;
        ctx.beginPath();
        ctx.fillStyle = color;
        ctx.moveTo(to[0], to[1]);
        ctx.lineTo(
          to[0] - size * Math.cos(angle - 0.45),
          to[1] - size * Math.sin(angle - 0.45),
        );
        ctx.lineTo(
          to[0] - size * Math.cos(angle + 0.45),
          to[1] - size * Math.sin(angle + 0.45),
        );
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      };

      const bodyAxes = [
        { v: [m[0][0], m[1][0], m[2][0]], name: 'X_B', color: P.accent },
        { v: [m[0][1], m[1][1], m[2][1]], name: 'Y_B', color: P.amber },
        { v: [m[0][2], m[1][2], m[2][2]], name: 'Z_B', color: P.fg },
      ];
      bodyAxes.forEach((axis) => {
        const tip = project([
          axis.v[0] * 0.92,
          axis.v[1] * 0.92,
          axis.v[2] * 0.92,
        ]);
        arrow([cx, cy], tip, axis.color, 2);
        const [lx, ly] = project([
          axis.v[0] * 1.06,
          axis.v[1] * 1.06,
          axis.v[2] * 1.06,
        ]);
        label(ctx, axis.name, Math.min(w - 30, Math.max(6, lx)), Math.min(h - 6, Math.max(12, ly)), {
          color: axis.color,
          size: 9,
        });
      });

      ctx.beginPath();
      ctx.arc(cx, cy, 2.4, 0, Math.PI * 2);
      ctx.fillStyle = P.fg;
      ctx.fill();

      label(ctx, 'ZYX 欧拉角 · 轴测视图', 10, h - 8, { color: P.muted, size: 8.5 });
    }

    [rollInput, pitchInput, yawInput].forEach((input) => input.addEventListener('input', draw));
    window.addEventListener('resize', debounce(draw));
    draw();
  }

  /* =====================================================
     05 · First-order low-pass filter (Bode + phase)
     ===================================================== */
  function initFilter() {
    const canvas = $('filtCanvas');
    if (!canvas) return;

    const fcInput = $('filtFc');
    const fcOut = $('filtFcOut');
    const gainEl = $('filtGain');
    const phaseEl = $('filtPhase');
    const delayEl = $('filtDelay');
    const attenEl = $('filtAtten');

    const fMin = 10;
    const fMax = 1000;

    function draw() {
      const fc = Number(fcInput.value);
      if (fcOut) fcOut.textContent = fc + ' Hz';

      const gainAt = (f) => -10 * Math.log10(1 + (f / fc) ** 2);
      const phaseAt = (f) => (-Math.atan(f / fc) * 180) / Math.PI;

      if (gainEl) gainEl.textContent = gainAt(100).toFixed(1) + ' dB';
      if (phaseEl) phaseEl.textContent = phaseAt(100).toFixed(0) + '°';
      if (delayEl) delayEl.textContent = ((1000 / (2 * Math.PI * fc))).toFixed(2) + ' ms';
      if (attenEl) attenEl.textContent = Math.abs(gainAt(300)).toFixed(1) + ' dB';

      const { ctx, w, h } = fitCanvas(canvas, 340);
      const P = palette();
      const L = 48;
      const R = 16;
      const plotW = w - L - R;
      const magTop = 28;
      const magH = 128;
      const phaseTop = 200;
      const phaseH = 110;
      const x0 = L;
      const x1 = L + plotW;

      const X = (f) => L + (Math.log10(f / fMin) / Math.log10(fMax / fMin)) * plotW;
      const YM = (db) => magTop + ((5 - db) / 45) * magH;
      const YP = (deg) => phaseTop + (-deg / 90) * phaseH;

      ctx.clearRect(0, 0, w, h);

      // vibration band
      const vibStart = X(120);
      const vibEnd = X(500);
      ctx.fillStyle = 'rgba(240,180,90,0.08)';
      ctx.fillRect(vibStart, magTop, vibEnd - vibStart, magH);
      ctx.fillRect(vibStart, phaseTop, vibEnd - vibStart, phaseH);

      // magnitude grid
      [-40, -20, 0].forEach((db) => {
        const y = YM(db);
        line(ctx, x0, y, x1, y, P.gridSoft);
        label(ctx, db === 0 ? '0' : String(db), x0 - 8, y, { color: P.muted, align: 'right', baseline: 'middle' });
      });
      // phase grid
      [0, -30, -60, -90].forEach((deg) => {
        const y = YP(deg);
        line(ctx, x0, y, x1, y, P.gridSoft);
        label(ctx, String(deg), x0 - 8, y, { color: P.muted, align: 'right', baseline: 'middle' });
      });
      // frequency grid
      [10, 30, 100, 300, 1000].forEach((f) => {
        const x = X(f);
        line(ctx, x, magTop, x, magTop + magH, P.gridSoft);
        line(ctx, x, phaseTop, x, phaseTop + phaseH, P.gridSoft);
        label(ctx, f === 1000 ? '1k' : String(f), x, phaseTop + phaseH + 16, { color: P.muted, align: 'center' });
      });

      line(ctx, x0, magTop, x0, magTop + magH, P.grid);
      line(ctx, x0, phaseTop, x0, phaseTop + phaseH, P.grid);

      // titles
      label(ctx, '幅频响应 |H| / dB', x0, 17, { color: P.muted, size: 10 });
      label(ctx, '相频响应 ∠H / °', x0, 189, { color: P.muted, size: 10 });
      label(ctx, 'f / Hz', x1, h - 7, { color: P.muted, size: 9, align: 'right' });

      // cutoff line
      line(ctx, X(fc), magTop - 4, X(fc), phaseTop + phaseH, P.amber, 1, [4, 5]);
      label(ctx, 'fc ' + fc, Math.min(x1 - 4, X(fc) + 5), magTop + 10, { color: P.amber, size: 8.5 });

      // curves
      ctx.save();
      ctx.beginPath();
      for (let i = 0; i <= 240; i += 1) {
        const f = fMin * (fMax / fMin) ** (i / 240);
        const x = X(f);
        const y = YM(Math.max(-40, gainAt(f)));
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = P.accent;
      ctx.lineWidth = 2;
      ctx.lineJoin = 'round';
      ctx.stroke();

      ctx.beginPath();
      for (let i = 0; i <= 240; i += 1) {
        const f = fMin * (fMax / fMin) ** (i / 240);
        const x = X(f);
        const y = YP(phaseAt(f));
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();

      // -3 dB marker at cutoff
      const yCut = YM(gainAt(fc));
      ctx.beginPath();
      ctx.arc(X(fc), yCut, 3, 0, Math.PI * 2);
      ctx.fillStyle = P.amber;
      ctx.fill();
    }

    fcInput.addEventListener('input', draw);
    document.querySelectorAll('#filterDemo .chip-btn').forEach((button) => {
      button.addEventListener('click', () => {
        fcInput.value = button.dataset.fc;
        draw();
      });
    });
    window.addEventListener('resize', debounce(draw));
    draw();
  }

  function initHudFilter() {
    const input = $('hudFilter');
    const out = $('hudCount');
    const bodies = Array.from(document.querySelectorAll('[data-hud-rows]'));
    if (!input || !bodies.length) return;

    const groups = bodies.map((body) => {
      const rows = Array.from(body.querySelectorAll('tr'));
      rows.forEach((row) => { row.dataset.hud = row.textContent.toLowerCase(); });
      const empty = document.createElement('tr');
      const td = document.createElement('td');
      td.setAttribute('colspan', String(rows[0] ? rows[0].children.length : 3));
      td.className = 'hud-empty';
      td.textContent = '没有匹配的条目 —— 换个关键字，或回对应固件 tag 的源码里搜英文原文。';
      empty.appendChild(td);
      empty.hidden = true;
      body.appendChild(empty);
      return { rows, empty };
    });
    const total = groups.reduce((sum, group) => sum + group.rows.length, 0);

    const apply = () => {
      const q = input.value.trim().toLowerCase();
      let shown = 0;
      groups.forEach((group) => {
        let visible = 0;
        group.rows.forEach((row) => {
          const hit = !q || row.dataset.hud.includes(q);
          row.hidden = !hit;
          if (hit) visible += 1;
        });
        group.empty.hidden = visible !== 0;
        shown += visible;
      });
      if (out) out.textContent = q ? shown + ' / ' + total + ' 条' : total + ' 条';
    };

    input.addEventListener('input', apply);
    input.addEventListener('search', apply);
    input.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') { input.value = ''; apply(); }
    });
    apply();
  }

  /* ---------- Site-wide keyword search ---------- */
  function initSiteSearch() {
    const layer = $('siteSearch');
    const openBtn = $('searchOpen');
    const input = $('searchInput');
    const results = $('searchResults');
    const meta = $('searchMeta');
    const suggest = $('searchSuggest');
    if (!layer || !openBtn || !input || !results || !meta || !suggest) return;

    const sections = Array.from(document.querySelectorAll('#main .content-section'));
    if (!sections.length) return;

    const norm = (value) => value.replace(/\s+/g, ' ').trim();
    const entries = [];

    // Join text nodes while keeping a separator between glued tokens
    // (e.g. <code>EKF variance</code><span>ArduCopter/…</span> inside a table cell).
    const readText = (el) => {
      const WORD = /[A-Za-z0-9]/;
      const CJK = /[\u4e00-\u9fff]/;
      let out = '';
      const append = (segment) => {
        if (!segment) return;
        const tail = out.replace(/\s+$/, '');
        const head = segment.replace(/^\s+/, '');
        if (tail && head) {
          const before = tail.slice(-1);
          const after = head.charAt(0);
          if ((WORD.test(before) && (WORD.test(after) || CJK.test(after)))
            || (CJK.test(before) && WORD.test(after))) {
            out += ' ';
          }
        }
        out += segment;
      };
      const walk = (node) => {
        Array.from(node.childNodes).forEach((child) => {
          if (child.nodeType === 3) append(child.nodeValue);
          else if (child.nodeType === 1) {
            if (child.tagName === 'BR') { append(' '); return; }
            walk(child);
          }
        });
      };
      walk(el);
      return norm(out);
    };

    sections.forEach((section) => {
      const h2 = section.querySelector('h2');
      const index = section.querySelector('.section-index');
      const title = h2 ? norm(h2.textContent) : section.id;
      const number = index ? norm(index.textContent).split(' / ')[0] : '';
      const navLink = document.querySelector('.side-nav a[href="#' + section.id + '"]');
      const navText = navLink ? norm(navLink.textContent) : '';
      const shortName = navText ? navText.replace(/^(\d{2})(?=\S)/, '$1 · ') : '';
      const label = shortName || (number ? number + ' · ' : '') + title;
      let heading = title;

      Array.from(section.querySelectorAll('h2, h3, h4, p, li, tr, figcaption')).forEach((el) => {
        if (el.closest('.refs')) return;
        if (el.classList.contains('section-index')) return;
        if (el.classList.contains('hud-empty')) return;
        if (el.tagName === 'TR' && el.closest('thead')) return;
        if (el.closest('.hud-tools')) return;
        const text = readText(el);
        if (text.length < 2) return;
        if (el.tagName === 'H2' || el.tagName === 'H3' || el.tagName === 'H4') heading = text;
        entries.push({
          el,
          text,
          lower: text.toLowerCase(),
          heading,
          label,
          sectionTitle: title,
          order: entries.length,
        });
      });
    });

    const parseTerms = (query) => query.toLowerCase().split(/\s+/).filter(Boolean);
    const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const isMac = /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent);
    const macKey = openBtn.querySelector('kbd');
    if (isMac && macKey) macKey.textContent = '⌘ K';

    let hits = [];
    let active = -1;
    let lastFocus = null;

    function countOccurrences(haystack, needle) {
      let count = 0;
      let pos = 0;
      while (count < 8) {
        const idx = haystack.indexOf(needle, pos);
        if (idx < 0) break;
        count += 1;
        pos = idx + needle.length;
      }
      return count;
    }

    function search(query) {
      const terms = parseTerms(query);
      if (!terms.length) return [];
      const found = [];
      entries.forEach((entry) => {
        let score = 0;
        for (let i = 0; i < terms.length; i += 1) {
          const term = terms[i];
          const count = countOccurrences(entry.lower, term);
          if (!count) return;
          score += Math.min(count, 4) * 2;
          if (entry.heading.toLowerCase().indexOf(term) >= 0) score += 5;
          if (entry.label.toLowerCase().indexOf(term) >= 0) score += 3;
        }
        found.push({ entry, score });
      });
      found.sort((a, b) => b.score - a.score || a.entry.order - b.entry.order);
      return found.map((item) => item.entry);
    }

    function makeSnippet(entry, terms) {
      const text = entry.text;
      let first = -1;
      terms.forEach((term) => {
        const idx = entry.lower.indexOf(term);
        if (idx >= 0 && (first < 0 || idx < first)) first = idx;
      });
      if (first < 0) first = 0;
      let start = Math.max(0, first - 34);
      if (start > 0) {
        const space = text.indexOf(' ', start);
        if (space >= 0 && space < first) start = space + 1;
      }
      let end = Math.min(text.length, start + 130);
      if (end < text.length) {
        const space = text.lastIndexOf(' ', end);
        if (space > start + 40) end = space;
      }
      let out = text.slice(start, end).trim();
      if (start > 0) out = '…' + out;
      if (end < text.length) out = out + '…';
      return out;
    }

    function appendMarked(container, snippet, terms) {
      if (!terms.length) {
        container.textContent = snippet;
        return;
      }
      const re = new RegExp('(' + terms.map(escapeRegExp).join('|') + ')', 'gi');
      snippet.split(re).forEach((part) => {
        if (!part) return;
        const lower = part.toLowerCase();
        const hit = terms.some((term) => lower === term);
        if (hit) {
          const mark = document.createElement('mark');
          mark.textContent = part;
          container.appendChild(mark);
        } else {
          container.appendChild(document.createTextNode(part));
        }
      });
    }

    function setActive(next, scroll) {
      const options = Array.from(results.querySelectorAll('[role="option"]'));
      if (!options.length) return;
      active = Math.max(0, Math.min(next, options.length - 1));
      options.forEach((option, idx) => {
        const on = idx === active;
        option.classList.toggle('is-active', on);
        option.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      const current = options[active];
      input.setAttribute('aria-activedescendant', current.id);
      if (scroll) current.scrollIntoView({ block: 'nearest' });
    }

    function render() {
      const query = input.value.trim();
      const terms = parseTerms(query);
      results.textContent = '';
      hits = [];
      active = -1;
      input.removeAttribute('aria-activedescendant');

      if (!query) {
        meta.textContent = '输入关键字；多个词用空格分隔，全部命中才显示。';
        suggest.hidden = false;
        suggest.textContent = '';
        ['EKF variance', 'ARMING_CHECK', '振动', 'PID', 'GPS Rescue', 'MAV_SEVERITY'].forEach((word) => {
          const chip = document.createElement('button');
          chip.type = 'button';
          chip.className = 'search-chip';
          chip.textContent = word;
          chip.addEventListener('click', () => {
            input.value = word;
            render();
            input.focus({ preventScroll: true });
          });
          suggest.appendChild(chip);
        });
        return;
      }

      suggest.hidden = true;
      hits = search(query);
      if (!hits.length) {
        meta.textContent = '没有匹配 —— 试试英文原文、参数名或更短的关键字';
        const empty = document.createElement('li');
        empty.className = 'search-empty';
        empty.textContent = '没有找到与「' + query + '」相关的内容。';
        results.appendChild(empty);
        return;
      }

      meta.textContent = '共 ' + hits.length + ' 条'
        + (hits.length > 20 ? '，显示前 20 条' : '')
        + ' · ↑↓ 选择，Enter 跳转';

      hits.slice(0, 20).forEach((entry, idx) => {
        const item = document.createElement('li');
        item.className = 'search-item';
        item.id = 'search-opt-' + idx;
        item.setAttribute('role', 'option');
        item.setAttribute('aria-selected', 'false');
        item.dataset.idx = String(idx);

        const where = document.createElement('span');
        where.className = 'search-item-where';
        const sub = entry.heading && entry.heading !== entry.sectionTitle ? ' / ' + entry.heading : '';
        where.textContent = entry.label + sub;

        const body = document.createElement('span');
        body.className = 'search-item-text';
        appendMarked(body, makeSnippet(entry, terms), terms);

        item.appendChild(where);
        item.appendChild(body);
        results.appendChild(item);
      });
      setActive(0, false);
    }

    function ensureVisible(el) {
      const hiddenBox = el.closest('[hidden]');
      if (!hiddenBox) return;
      const hudFilter = document.getElementById('hudFilter');
      if (hudFilter && hiddenBox.closest('#gcs')) {
        hudFilter.value = '';
        hudFilter.dispatchEvent(new Event('input', { bubbles: true }));
      } else {
        hiddenBox.hidden = false;
      }
    }

    function forceReveal(el) {
      let node = el;
      while (node && node !== document.body) {
        if (node.classList && node.classList.contains('reveal')) node.classList.add('in');
        node = node.parentElement;
      }
    }

    function jump(entry) {
      if (!entry) return;
      close();
      const target = entry.el;
      ensureVisible(target);
      forceReveal(target);
      window.setTimeout(() => {
        target.scrollIntoView({ behavior: PREFERS_REDUCED ? 'auto' : 'smooth', block: 'center' });
        target.classList.add('search-hit');
        const previousTab = target.getAttribute('tabindex');
        target.setAttribute('tabindex', '-1');
        try { target.focus({ preventScroll: true }); } catch (error) { /* focus is optional */ }
        window.setTimeout(() => {
          target.classList.remove('search-hit');
          if (previousTab === null) target.removeAttribute('tabindex');
          else target.setAttribute('tabindex', previousTab);
        }, 2600);
      }, 60);
    }

    function open() {
      if (!layer.hidden) return;
      lastFocus = document.activeElement;
      layer.hidden = false;
      document.body.classList.add('search-lock');
      openBtn.setAttribute('aria-expanded', 'true');
      input.value = '';
      render();
      input.focus({ preventScroll: true });
    }

    function close() {
      if (layer.hidden) return;
      layer.hidden = true;
      document.body.classList.remove('search-lock');
      openBtn.setAttribute('aria-expanded', 'false');
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus({ preventScroll: true });
      lastFocus = null;
    }

    openBtn.addEventListener('click', open);
    layer.addEventListener('click', (event) => {
      if (event.target.closest('[data-search-close]')) close();
    });
    input.addEventListener('input', render);
    input.addEventListener('search', render);

    results.addEventListener('click', (event) => {
      const option = event.target.closest('[role="option"]');
      if (option) jump(hits[Number(option.dataset.idx)]);
    });

    layer.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActive(active + 1, true);
        return;
      }
      if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActive(active - 1, true);
        return;
      }
      if (event.key === 'Enter' && active >= 0) {
        const option = results.querySelectorAll('[role="option"]')[active];
        if (option) {
          event.preventDefault();
          jump(hits[Number(option.dataset.idx)]);
        }
        return;
      }
      if (event.key === 'Tab') {
        const focusables = Array.from(layer.querySelectorAll('button, input, [tabindex="0"]'));
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    document.addEventListener('keydown', (event) => {
      const target = event.target;
      const tag = target && target.tagName ? target.tagName.toLowerCase() : '';
      const typing = tag === 'input' || tag === 'textarea' || tag === 'select'
        || (target && target.isContentEditable);
      if ((event.ctrlKey || event.metaKey) && (event.key === 'k' || event.key === 'K')) {
        event.preventDefault();
        if (layer.hidden) open();
        else {
          input.focus({ preventScroll: true });
          input.select();
        }
        return;
      }
      if (event.key === '/' && !typing && layer.hidden) {
        event.preventDefault();
        open();
        return;
      }
      if (event.key === 'Escape' && !layer.hidden) {
        event.preventDefault();
        close();
      }
    });
  }

  initPID();
  initMixer();
  initKalman();
  initRotation();
  initFilter();
  initHudFilter();
  initSiteSearch();
})();
