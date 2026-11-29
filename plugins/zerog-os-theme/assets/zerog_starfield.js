// === ZEROG STARFIELD ENGINE START ===
(function() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const CANVAS_ID = 'zerog-starfield-canvas';

  // 若已有旧实例先干净销毁
  try {
    if (window.__zerogStarfield && typeof window.__zerogStarfield.destroy === 'function') {
      window.__zerogStarfield.destroy();
    }
  } catch (_) {}

  const PALETTES = {
    gargantua: {
      lightMode: false,
      voidBg: '#040302',
      nebulaStops: [
        'rgba(242, 184, 75, 0.085)',
        'rgba(232, 218, 192, 0.045)',
        'rgba(108, 152, 255, 0.065)'
      ],
      colors: [
        [255, 244, 223],
        [245, 193, 86],
        [232, 218, 192],
        [118, 166, 255]
      ],
      weights: [0.42, 0.34, 0.12, 0.12],
      haloStops: [
        'rgba(255, 226, 168, 0.20)',
        'rgba(242, 184, 75, 0.09)',
        'rgba(118, 166, 255, 0)'
      ],
      lineRgb: '245, 193, 86',
      burstColors: [
        [255, 248, 228],
        [245, 193, 86],
        [255, 220, 148]
      ],
      rippleRgb: '245, 193, 86'
    },
    cherenkov: {
      lightMode: false,
      voidBg: '#02050a',
      nebulaStops: [
        'rgba(77, 136, 255, 0.115)',
        'rgba(56, 217, 245, 0.075)',
        'rgba(52, 229, 184, 0.045)'
      ],
      colors: [
        [77, 136, 255],
        [56, 217, 245],
        [238, 248, 255],
        [52, 229, 184]
      ],
      weights: [0.38, 0.30, 0.22, 0.10],
      haloStops: [
        'rgba(162, 218, 255, 0.22)',
        'rgba(56, 217, 245, 0.10)',
        'rgba(77, 136, 255, 0)'
      ],
      lineRgb: '56, 217, 245',
      burstColors: [
        [238, 248, 255],
        [56, 217, 245],
        [52, 229, 184]
      ],
      rippleRgb: '56, 217, 245'
    },
    alabaster: {
      lightMode: true,
      voidBg: '',
      nebulaStops: [
        'rgba(13, 122, 120, 0.055)',
        'rgba(29, 92, 120, 0.035)',
        'rgba(13, 122, 120, 0.020)'
      ],
      colors: [
        [13, 122, 120],
        [29, 92, 120],
        [28, 43, 48]
      ],
      weights: [0.46, 0.34, 0.20],
      haloStops: [
        'rgba(13, 122, 120, 0.13)',
        'rgba(29, 92, 120, 0.05)',
        'rgba(13, 122, 120, 0)'
      ],
      lineRgb: '13, 122, 120',
      burstColors: [
        [13, 122, 120],
        [29, 92, 120],
        [16, 152, 146]
      ],
      rippleRgb: '13, 122, 120'
    }
  };

  let canvas = null;
  let ctx = null;
  let nebulaCanvas = null;
  let skinObs = null;
  let rafId = 0;
  let active = false;
  let width = 0;
  let height = 0;
  let dpr = 1;

  // 鼠标交互状态
  let pointerX = -9999;
  let pointerY = -9999;
  let pointerActive = false;
  let lastPointerMoveTs = 0;
  let parX = 0;
  let parY = 0;

  // 5000 颗星 TypedArray 数据结构（零 GC，保证全局各区域基础繁星饱满清晰）
  const STAR_COUNT = 5000;
  const bx = new Float32Array(STAR_COUNT);
  const by = new Float32Array(STAR_COUNT);
  const goffX = new Float32Array(STAR_COUNT);
  const goffY = new Float32Array(STAR_COUNT);
  const gvX = new Float32Array(STAR_COUNT);
  const gvY = new Float32Array(STAR_COUNT);
  const starSize = new Float32Array(STAR_COUNT);
  const starBaseAlpha = new Float32Array(STAR_COUNT);
  const starTwinkleSpd = new Float32Array(STAR_COUNT);
  const starTwinklePh = new Float32Array(STAR_COUNT);
  const starDepth = new Float32Array(STAR_COUNT);
  const starColorPick = new Float32Array(STAR_COUNT);
  const starInBand = new Uint8Array(STAR_COUNT);
  let starsSeeded = false;

  // 点击点亮信标与爆闪星群
  const beacons = [];
  const burstStars = [];
  const MAX_BEACONS = 6;
  const MAX_BURST_STARS = 180;

  // 连线候选池（复用来避免分配）
  const litIdxPool = new Int32Array(260);
  const litXPool = new Float32Array(260);
  const litYPool = new Float32Array(260);
  const litNearPool = new Float32Array(260);

  let currentSkinKey = 'gargantua';
  let currentColorTable = [];
  let currentPalette = PALETTES.gargantua;

  function detectSkinKey() {
    try {
      const attr = document.documentElement && document.documentElement.getAttribute('data-zerog-skin');
      if (attr && Object.prototype.hasOwnProperty.call(PALETTES, attr)) {
        return attr;
      }
    } catch (_) {}
    return 'gargantua';
  }

  // 生成零 GC 颜色查找表：每个色系 × 21 档透明度（0.00 ~ 1.00）
  function rebuildColorTable(pal) {
    const table = [];
    const steps = 20;
    for (let c = 0; c < pal.colors.length; c++) {
      const rgb = pal.colors[c];
      const row = new Array(steps + 1);
      for (let s = 0; s <= steps; s++) {
        const a = (s / steps).toFixed(2);
        row[s] = 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',' + a + ')';
      }
      table.push(row);
    }
    return table;
  }

  function pickColorIndex(pal, randVal) {
    let acc = 0;
    for (let i = 0; i < pal.weights.length; i++) {
      acc += pal.weights[i];
      if (randVal <= acc) return i;
    }
    return pal.colors.length - 1;
  }

  function seedStars() {
    if (starsSeeded) return;
    starsSeeded = true;
    const gauss = () => (Math.random() + Math.random() + Math.random()) / 3 - 0.5;

    for (let i = 0; i < STAR_COUNT; i++) {
      const rBand = Math.random();
      if (rBand < 0.55) {
        // 右侧斜向双旋臂银河带（左下 -> 右上，全局清晰闪烁）
        starInBand[i] = 1;
        const arm = i % 5 === 0 ? 1 : 0;
        const t = Math.pow(Math.random(), 0.78);
        const cx = 0.05 + t * 0.98;
        const cy = 1.12 - 1.16 * cx + 0.06 * Math.sin(cx * 5.4) + (arm ? -0.11 : 0.02);
        const spread = (arm ? 0.16 : 0.27) * (0.55 + 0.65 * Math.sin(cx * Math.PI));
        let px = cx + gauss() * spread * 0.65;
        let py = cy + gauss() * spread;

        if (px < 0) px = Math.random() * 0.18;
        if (px > 1.02) px = 0.70 + Math.random() * 0.32;
        if (py < -0.02) py = Math.random() * 0.24;
        if (py > 1.02) py = 0.76 + Math.random() * 0.26;

        bx[i] = px;
        by[i] = py;
        const distCenter = Math.abs(py - (1.12 - 1.16 * px));
        const coreBoost = Math.max(0, 1 - distCenter * 4.0);
        starBaseAlpha[i] = 0.24 + coreBoost * 0.28 + Math.random() * 0.14;
      } else {
        // 全屏均匀散布繁星（基础可见，鼠标滑过与点击再瞬间高亮）
        starInBand[i] = 0;
        bx[i] = Math.random();
        by[i] = Math.random();
        starBaseAlpha[i] = 0.15 + Math.random() * 0.27;
      }

      const szRoll = Math.random();
      if (szRoll < 0.68) {
        starSize[i] = 0.8 + Math.random() * 0.45;
      } else if (szRoll < 0.94) {
        starSize[i] = 1.25 + Math.random() * 0.55;
      } else {
        starSize[i] = 1.85 + Math.random() * 0.75;
      }

      starTwinkleSpd[i] = 0.6 + Math.random() * 1.9;
      starTwinklePh[i] = Math.random() * Math.PI * 2;
      starDepth[i] = 0.30 + Math.random() * 0.70;
      starColorPick[i] = Math.random();
    }
  }

  function rebuildNebulaLayer() {
    if (!width || !height) return;
    if (!nebulaCanvas) {
      nebulaCanvas = document.createElement('canvas');
    }
    const scale = 0.5;
    const nw = Math.max(160, Math.floor(width * scale));
    const nh = Math.max(90, Math.floor(height * scale));
    nebulaCanvas.width = nw;
    nebulaCanvas.height = nh;

    const nctx = nebulaCanvas.getContext('2d');
    if (!nctx) return;
    nctx.clearRect(0, 0, nw, nh);

    const pal = currentPalette;
    if (!pal.lightMode && pal.voidBg) {
      nctx.fillStyle = pal.voidBg;
      nctx.fillRect(0, 0, nw, nh);
    }

    // 沿对角银河旋臂绘制柔和星云柔光带（只生成一次，渲染时 1 次 drawImage）
    const cloudPoints = [
      { x: 0.24, y: 0.88, rx: 0.24, ry: 0.10, rot: -0.62, stop: pal.nebulaStops[0] },
      { x: 0.46, y: 0.64, rx: 0.32, ry: 0.13, rot: -0.60, stop: pal.nebulaStops[2] },
      { x: 0.68, y: 0.40, rx: 0.34, ry: 0.15, rot: -0.58, stop: pal.nebulaStops[0] },
      { x: 0.86, y: 0.16, rx: 0.28, ry: 0.13, rot: -0.56, stop: pal.nebulaStops[1] },
      { x: 0.56, y: 0.48, rx: 0.26, ry: 0.11, rot: -0.64, stop: pal.nebulaStops[2] }
    ];

    for (let i = 0; i < cloudPoints.length; i++) {
      const cp = cloudPoints[i];
      nctx.save();
      nctx.translate(cp.x * nw, cp.y * nh);
      nctx.rotate(cp.rot);
      nctx.scale(1, cp.ry / cp.rx);
      const r = cp.rx * nw;
      const g = nctx.createRadialGradient(0, 0, 0, 0, 0, r);
      g.addColorStop(0, cp.stop);
      g.addColorStop(0.55, cp.stop.replace(/[\d.]+\)$/, '0.025)'));
      g.addColorStop(1, 'rgba(0,0,0,0)');
      nctx.fillStyle = g;
      nctx.beginPath();
      nctx.arc(0, 0, r, 0, Math.PI * 2);
      nctx.fill();
      nctx.restore();
    }
  }

  function applyPalette(skinKey) {
    currentSkinKey = Object.prototype.hasOwnProperty.call(PALETTES, skinKey) ? skinKey : 'gargantua';
    currentPalette = PALETTES[currentSkinKey];
    currentColorTable = rebuildColorTable(currentPalette);
    beacons.length = 0;
    burstStars.length = 0;
    rebuildNebulaLayer();
  }

  function spawnBurst(x, y) {
    if (!active) return;
    const now = performance.now();
    beacons.push({ x, y, birth: now, life: 2600 });
    if (beacons.length > MAX_BEACONS) beacons.shift();

    const pal = currentPalette;
    const count = 26;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.65;
      const speed = 0.16 + Math.random() * 0.72;
      const dist0 = 4 + Math.random() * 48;
      const cRgb = pal.burstColors[i % pal.burstColors.length];
      burstStars.push({
        x: x + Math.cos(angle) * dist0,
        y: y + Math.sin(angle) * dist0,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        r: 0.9 + Math.random() * 1.7,
        birth: now,
        life: 1450 + Math.random() * 950,
        phase: Math.random() * Math.PI * 2,
        rgb: cRgb,
        cross: i % 4 === 0
      });
    }
    while (burstStars.length > MAX_BURST_STARS) {
      burstStars.shift();
    }
  }

  function resize() {
    if (!canvas) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(window.innerWidth || 1280, 320);
    height = Math.max(window.innerHeight || 720, 240);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    rebuildNebulaLayer();
  }

  function onPointerMove(e) {
    pointerX = e.clientX;
    pointerY = e.clientY;
    pointerActive = true;
    lastPointerMoveTs = performance.now();
  }

  function onPointerLeave() {
    pointerActive = false;
  }

  function onPointerDown(e) {
    if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
    try {
      if (e.target && e.target.closest && e.target.closest('#zerog-orbital-dock')) return;
    } catch (_) {}
    pointerX = e.clientX;
    pointerY = e.clientY;
    pointerActive = true;
    lastPointerMoveTs = performance.now();
    spawnBurst(e.clientX, e.clientY);
  }

  let lastFrameTs = 0;

  function renderFrame(ts) {
    if (!active || !ctx || !canvas) return;

    if (document.hidden) {
      rafId = requestAnimationFrame(renderFrame);
      return;
    }

    const lowPower = window.__ZEROG_LOW_POWER === true;
    const isIdle = !pointerActive && beacons.length === 0 && burstStars.length === 0 && (ts - lastPointerMoveTs > 2500);
    const minDelta = lowPower ? (isIdle ? 65 : 30) : (isIdle ? 36 : 16);
    if (ts - lastFrameTs < minDelta) {
      rafId = requestAnimationFrame(renderFrame);
      return;
    }
    lastFrameTs = ts;

    const pal = currentPalette;
    const w = width;
    const h = height;

    // 1. 视差目标平滑跟踪（±20px）
    let parTX = 0;
    let parTY = 0;
    if (pointerActive && w > 0 && h > 0) {
      parTX = -((pointerX / w - 0.5) * 2) * 20;
      parTY = -((pointerY / h - 0.5) * 2) * 20;
    }
    parX += (parTX - parX) * 0.06;
    parY += (parTY - parY) * 0.06;

    // 清理过期点击信标
    for (let b = beacons.length - 1; b >= 0; b--) {
      if (ts - beacons[b].birth >= beacons[b].life) {
        beacons.splice(b, 1);
      }
    }

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    // 2. 贴入离屏预渲染深空与银河星云底图
    if (nebulaCanvas) {
      ctx.drawImage(nebulaCanvas, 0, 0, w, h);
    }

    // 3. 绘制鼠标与点击信标的局部聚光晕（Spotlight Halo）
    const R = 155;
    const RSq = R * R;

    if (pointerActive) {
      const grad = ctx.createRadialGradient(pointerX, pointerY, 0, pointerX, pointerY, R * 1.12);
      grad.addColorStop(0, pal.haloStops[0]);
      grad.addColorStop(0.48, pal.haloStops[1]);
      grad.addColorStop(1, pal.haloStops[2]);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(pointerX, pointerY, R * 1.12, 0, Math.PI * 2);
      ctx.fill();
    }

    for (let b = 0; b < beacons.length; b++) {
      const bc = beacons[b];
      const age = ts - bc.birth;
      const p = age / bc.life;
      const env = p < 0.12 ? p / 0.12 : Math.max(0, 1 - (p - 0.12) / 0.88);
      const bRad = 155;
      const bGrad = ctx.createRadialGradient(bc.x, bc.y, 0, bc.x, bc.y, bRad);
      bGrad.addColorStop(0, 'rgba(' + pal.rippleRgb + ',' + (0.18 * env).toFixed(3) + ')');
      bGrad.addColorStop(0.5, 'rgba(' + pal.rippleRgb + ',' + (0.07 * env).toFixed(3) + ')');
      bGrad.addColorStop(1, 'rgba(' + pal.rippleRgb + ',0)');
      ctx.fillStyle = bGrad;
      ctx.beginPath();
      ctx.arc(bc.x, bc.y, bRad, 0, Math.PI * 2);
      ctx.fill();

      // 极淡脉冲微光波纹
      if (p < 0.45) {
        const ringP = p / 0.45;
        const ringR = 14 + ringP * 115;
        const ringA = (1 - ringP) * 0.22;
        ctx.strokeStyle = 'rgba(' + pal.rippleRgb + ',' + ringA.toFixed(3) + ')';
        ctx.lineWidth = 0.75;
        ctx.beginPath();
        ctx.arc(bc.x, bc.y, ringR, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    // 4. 遍历 4200 颗星：闪烁 + 鼠标/信标点亮 + 微引力位移
    const timeSec = ts * 0.001;
    let litCount = 0;
    const beaconCount = beacons.length;
    const hasPointer = pointerActive;
    const colorCount = pal.colors.length;

    for (let i = 0; i < STAR_COUNT; i++) {
      const depth = starDepth[i];
      const ox = bx[i] * w + parX * depth;
      const oy = by[i] * h + parY * depth;

      let sx = ox + goffX[i];
      let sy = oy + goffY[i];

      let near = 0;
      if (hasPointer) {
        const dx = pointerX - sx;
        const dy = pointerY - sy;
        const d2 = dx * dx + dy * dy;
        if (d2 < RSq) {
          const dist = Math.sqrt(d2);
          near = 1 - dist / R;
          if (dist > 3) {
            const attract = 0.72 * near * near;
            gvX[i] += (dx / dist) * attract;
            gvY[i] += (dy / dist) * attract;
          }
        }
      }

      // 弹簧回弹与阻尼
      if (goffX[i] !== 0 || goffY[i] !== 0 || gvX[i] !== 0 || gvY[i] !== 0) {
        gvX[i] = (gvX[i] - goffX[i] * 0.025) * 0.90;
        gvY[i] = (gvY[i] - goffY[i] * 0.025) * 0.90;
        goffX[i] += gvX[i];
        goffY[i] += gvY[i];
        if (Math.abs(goffX[i]) < 0.02 && Math.abs(goffY[i]) < 0.02 && Math.abs(gvX[i]) < 0.02 && Math.abs(gvY[i]) < 0.02) {
          goffX[i] = 0;
          goffY[i] = 0;
          gvX[i] = 0;
          gvY[i] = 0;
        }
        sx = ox + goffX[i];
        sy = oy + goffY[i];
      }

      // 叠加点击信标点亮
      for (let b = 0; b < beaconCount; b++) {
        const bc = beacons[b];
        const bdx = bc.x - sx;
        const bdy = bc.y - sy;
        const bd2 = bdx * bdx + bdy * bdy;
        if (bd2 < 25600) {
          const bDist = Math.sqrt(bd2);
          const age = ts - bc.birth;
          const bp = age / bc.life;
          const bEnv = bp < 0.12 ? bp / 0.12 : Math.max(0, 1 - (bp - 0.12) / 0.88);
          const bNear = (1 - bDist / 160) * bEnv;
          if (bNear > near) near = bNear;
        }
      }

      // 闪烁呼吸因子
      const tw = 0.72 + 0.28 * Math.sin(timeSec * starTwinkleSpd[i] + starTwinklePh[i]);
      let alpha = starBaseAlpha[i] * tw;
      let sz = starSize[i];

      if (near > 0) {
        alpha = Math.min(1, alpha + near * 0.86);
        sz = sz * (1 + near * 1.12);
        if (!lowPower && near > 0.28 && litCount < 260) {
          litIdxPool[litCount] = i;
          litXPool[litCount] = sx;
          litYPool[litCount] = sy;
          litNearPool[litCount] = near;
          litCount++;
        }
      }

      if (alpha < 0.03) continue;

      const cIdx = pickColorIndex(pal, starColorPick[i]);
      if (near > 0.25 && !pal.lightMode) {
        // 聚光与点击点亮：颜色向纯星白提亮 58%
        const rgb = pal.colors[cIdx];
        const mix = Math.min(0.62, near * 0.65);
        const r = Math.round(rgb[0] + (255 - rgb[0]) * mix);
        const g = Math.round(rgb[1] + (255 - rgb[1]) * mix);
        const b = Math.round(rgb[2] + (255 - rgb[2]) * mix);
        ctx.fillStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + alpha.toFixed(2) + ')';
      } else {
        const step = Math.min(20, Math.max(1, Math.round(alpha * 20)));
        ctx.fillStyle = currentColorTable[cIdx][step];
      }

      if (sz <= 1.65 && near <= 0.15) {
        ctx.fillRect(sx - sz * 0.5, sy - sz * 0.5, sz, sz);
      } else {
        ctx.beginPath();
        ctx.arc(sx, sy, sz * 0.55, 0, Math.PI * 2);
        ctx.fill();

        // 被强点亮的高近邻大星附带精致十字微星芒
        if (near > 0.58 && sz > 1.75) {
          const armLen = sz * (1.8 + near * 1.4);
          ctx.strokeStyle = ctx.fillStyle;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(sx - armLen, sy);
          ctx.lineTo(sx + armLen, sy);
          ctx.moveTo(sx, sy - armLen);
          ctx.lineTo(sx, sy + armLen);
          ctx.stroke();
        }
      }
    }

    // 5. 聚光圈内星座微连线（低功耗模式 __ZEROG_LOW_POWER=true 时跳过）
    if (!lowPower && litCount > 1) {
      ctx.lineWidth = 0.65;
      const maxLinkSq = 2400;
      for (let a = 0; a < litCount; a++) {
        const ax = litXPool[a];
        const ay = litYPool[a];
        let links = 0;
        for (let b = a + 1; b < litCount && links < 3; b++) {
          const dx = ax - litXPool[b];
          const dy = ay - litYPool[b];
          const d2 = dx * dx + dy * dy;
          if (d2 < maxLinkSq) {
            const strength = Math.min(litNearPool[a], litNearPool[b]) * (1 - Math.sqrt(d2) / 49);
            if (strength > 0.06) {
              ctx.strokeStyle = 'rgba(' + pal.lineRgb + ',' + (strength * 0.42).toFixed(3) + ')';
              ctx.beginPath();
              ctx.moveTo(ax, ay);
              ctx.lineTo(litXPool[b], litYPool[b]);
              ctx.stroke();
              links++;
            }
          }
        }
      }
    }

    // 6. 点击原地迸发的闪烁小星星（失重向外飘散渐隐）
    for (let k = burstStars.length - 1; k >= 0; k--) {
      const bs = burstStars[k];
      const age = ts - bs.birth;
      if (age >= bs.life) {
        burstStars.splice(k, 1);
        continue;
      }
      bs.x += bs.vx;
      bs.y += bs.vy;
      bs.vx *= 0.985;
      bs.vy *= 0.985;

      const prog = age / bs.life;
      const fade = prog < 0.15 ? prog / 0.15 : 1 - (prog - 0.15) / 0.85;
      const twinkle = 0.55 + 0.45 * Math.sin(timeSec * 9.5 + bs.phase);
      const a = Math.max(0, Math.min(1, fade * twinkle));
      const rgbaStr = 'rgba(' + bs.rgb[0] + ',' + bs.rgb[1] + ',' + bs.rgb[2] + ',' + a.toFixed(2) + ')';

      ctx.fillStyle = rgbaStr;
      ctx.beginPath();
      ctx.arc(bs.x, bs.y, bs.r * (0.7 + 0.4 * fade), 0, Math.PI * 2);
      ctx.fill();

      if (bs.cross && a > 0.25) {
        const cr = bs.r * (2.6 + twinkle * 1.4);
        ctx.strokeStyle = rgbaStr;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(bs.x - cr, bs.y);
        ctx.lineTo(bs.x + cr, bs.y);
        ctx.moveTo(bs.x, bs.y - cr);
        ctx.lineTo(bs.x, bs.y + cr);
        ctx.stroke();
      }
    }

    ctx.restore();
    rafId = requestAnimationFrame(renderFrame);
  }

  function init() {
    if (active && canvas && canvas.isConnected) {
      applyPalette(detectSkinKey());
      return;
    }

    const host = document.body || document.documentElement;
    if (!host) return;

    seedStars();

    // 清理可能残余的同名节点
    const oldEl = document.getElementById(CANVAS_ID);
    if (oldEl) oldEl.remove();

    canvas = document.createElement('canvas');
    canvas.id = CANVAS_ID;
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;z-index:0;pointer-events:none;display:block;';
    host.insertBefore(canvas, host.firstChild);

    ctx = canvas.getContext('2d');
    width = Math.max(window.innerWidth || 1280, 320);
    height = Math.max(window.innerHeight || 720, 240);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);

    applyPalette(detectSkinKey());

    if (typeof MutationObserver === 'function' && document.documentElement) {
      if (skinObs) {
        try { skinObs.disconnect(); } catch (_) {}
      }
      skinObs = new MutationObserver(() => {
        const nextSkin = detectSkinKey();
        if (nextSkin !== currentSkinKey) {
          applyPalette(nextSkin);
        }
      });
      skinObs.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-zerog-skin']
      });
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });
    window.addEventListener('blur', onPointerLeave);
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('resize', resize, { passive: true });

    active = true;
    lastFrameTs = 0;
    rafId = requestAnimationFrame(renderFrame);
  }

  function destroy() {
    active = false;
    if (rafId) {
      try { cancelAnimationFrame(rafId); } catch (_) {}
      rafId = 0;
    }
    if (skinObs) {
      try { skinObs.disconnect(); } catch (_) {}
      skinObs = null;
    }
    try { window.removeEventListener('pointermove', onPointerMove); } catch (_) {}
    try { window.removeEventListener('pointerleave', onPointerLeave); } catch (_) {}
    try { window.removeEventListener('blur', onPointerLeave); } catch (_) {}
    try { window.removeEventListener('pointerdown', onPointerDown); } catch (_) {}
    try { window.removeEventListener('resize', resize); } catch (_) {}

    beacons.length = 0;
    burstStars.length = 0;
    pointerActive = false;

    try {
      const el = document.getElementById(CANVAS_ID);
      if (el) el.remove();
    } catch (_) {}

    canvas = null;
    ctx = null;
    nebulaCanvas = null;
  }

  function setLowPower(flag) {
    window.__ZEROG_LOW_POWER = !!flag;
  }

  window.__zerogStarfield = {
    init,
    destroy,
    setLowPower,
    burstAt: spawnBurst,
    isRunning: () => active
  };

  init();
})();
// === ZEROG STARFIELD ENGINE END ===
