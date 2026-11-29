// === ANTIGRAVITY SHINCHAN SKIN START ===
try {
(function() {
  const SKIN_ENGINE_ID = 'ZEROG_OS_V3';

  // Preload 顶层执行时 document.documentElement 尚未创建，仅拦截无窗口/文档对象的非浏览器环境
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  /*__MASCOT_IMG_LINE__*/

  const STORAGE_KEY = 'agy_zerog_os_v3_prefs';
  const FONT_SIZES = [14.5, 15.5, 16.5];
  const ZEROG_UI_FONT = '"Inter", "Noto Sans SC", "Microsoft YaHei UI", "Segoe UI", sans-serif';
  const ZEROG_SERIF_FONT = '"Source Han Serif SC Heavy", "Noto Sans SC", serif';
  const ZEROG_MONO_FONT = '"Consolas", "Noto Sans SC", monospace';
  const SHINCHAN_FONT = '"方正少女字体", "华康少女体", "YouYuan", "幼圆", "LXGW WenKai", "Noto Sans SC", "Microsoft YaHei", sans-serif';

  const THEMES = {
    'gargantua-gold': {
      id: 'gargantua-gold',
      skinKey: 'gargantua',
      name: '奇点琥珀 · 黑洞金',
      shortName: '奇点琥珀',
      desc: '深空暖黑曜石与吸积盘暗金',
      dot: '#f2b84b',
      mode: 'dark',
      isZeroG: true,
      z: {
        void: '#050403',
        glass: 'rgba(15, 12, 8, 0.46)',
        glassSolid: '#100d09',
        well: 'rgba(7, 5, 3, 0.62)',
        border: 'rgba(242, 184, 75, 0.22)',
        borderSoft: 'rgba(242, 184, 75, 0.12)',
        specular: 'rgba(255, 255, 255, 0.09)',
        fresnel: 'rgba(242, 184, 75, 0.22)',
        accent: '#f2b84b',
        accentRgb: '242, 184, 75',
        accentInk: '#0a0703',
        accentSoft: 'rgba(242, 184, 75, 0.12)',
        sec: '#e8dac0',
        secRgb: '232, 218, 192',
        fg: '#f5ede0',
        mut: '#9e917d',
        dim: '#615647',
        dock: 'rgba(18, 14, 9, 0.88)',
        activeLn: 'rgba(242, 184, 75, 0.10)',
        add: '#6ec49c',
        del: '#d46d60'
      },
      tk: {
        cm: '#6e6251',
        kw: '#f2b84b',
        ty: '#e3c28d',
        fn: '#fff9ef',
        st: '#a5bf9d',
        nu: '#e68d5c',
        pr: '#d8c8ae'
      },
      bgLayer: 'radial-gradient(circle at 82% 16%, rgba(242, 184, 75, 0.07) 0%, transparent 55%)',
      sidebarBg: 'rgba(12, 9, 6, 0.38)',
      sidebarSecBg: 'rgba(15, 12, 8, 0.44)',
      shellBg: 'transparent',
      composerBg: 'rgba(15, 12, 8, 0.60)',
      popoverBg: 'rgba(16, 13, 9, 0.92)',
      topRail: 'linear-gradient(90deg, transparent 0%, rgba(242,184,75,0.45) 18%, #e8dac0 50%, rgba(242,184,75,0.45) 82%, transparent 100%)',
      spineGrad: 'linear-gradient(180deg, transparent 0%, rgba(242,184,75,0.16) 15%, rgba(242,184,75,0.72) 50%, rgba(242,184,75,0.16) 85%, transparent 100%)',
      shadow: '0 12px 36px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.09)',
      scrollThumb: 'rgba(242, 184, 75, 0.28)',
      scrollThumbHover: 'rgba(242, 184, 75, 0.50)'
    },
    'alabaster-oracle': {
      id: 'alabaster-oracle',
      skinKey: 'alabaster',
      name: '霜白圣殿 · 神谕白',
      shortName: '霜白圣殿',
      desc: '磨砂瓷白配深海冷青与深炭绿',
      dot: '#0d7a78',
      mode: 'light',
      isZeroG: true,
      z: {
        void: '#e3e8e5',
        glass: 'rgba(248, 250, 249, 0.60)',
        glassSolid: '#f4f6f5',
        well: 'rgba(226, 232, 229, 0.70)',
        border: 'rgba(14, 48, 52, 0.18)',
        borderSoft: 'rgba(14, 48, 52, 0.10)',
        specular: 'rgba(255, 255, 255, 0.85)',
        fresnel: 'rgba(13, 122, 120, 0.18)',
        accent: '#0d7a78',
        accentRgb: '13, 122, 120',
        accentInk: '#f5faf9',
        accentSoft: 'rgba(13, 122, 120, 0.10)',
        sec: '#12181b',
        secRgb: '18, 24, 27',
        fg: '#12181b',
        mut: '#4b5c60',
        dim: '#7f9195',
        dock: 'rgba(250, 252, 251, 0.92)',
        activeLn: 'rgba(13, 122, 120, 0.10)',
        add: '#1d7558',
        del: '#ad3f38'
      },
      tk: {
        cm: '#788b90',
        kw: '#0d7a78',
        ty: '#7c4c26',
        fn: '#0d1316',
        st: '#236950',
        nu: '#9e4232',
        pr: '#2c4a52'
      },
      bgLayer: 'radial-gradient(circle at 80% 18%, rgba(13, 122, 120, 0.08) 0%, transparent 46%), linear-gradient(145deg, #edf1ef 0%, #e3e8e5 52%, #dae1de 100%)',
      sidebarBg: 'rgba(235, 240, 238, 0.52)',
      sidebarSecBg: 'rgba(226, 232, 229, 0.58)',
      shellBg: 'transparent',
      composerBg: 'rgba(248, 250, 249, 0.68)',
      popoverBg: 'rgba(250, 252, 251, 0.94)',
      topRail: 'linear-gradient(90deg, transparent 0%, rgba(13,122,120,0.38) 18%, #0d7a78 50%, rgba(13,122,120,0.38) 82%, transparent 100%)',
      spineGrad: 'linear-gradient(180deg, transparent 0%, rgba(13,122,120,0.14) 15%, rgba(13,122,120,0.62) 50%, rgba(13,122,120,0.14) 85%, transparent 100%)',
      shadow: '0 10px 30px rgba(14, 48, 52, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.85)',
      scrollThumb: 'rgba(13, 122, 120, 0.24)',
      scrollThumbHover: 'rgba(13, 122, 120, 0.45)'
    },
    'cherenkov-abyss': {
      id: 'cherenkov-abyss',
      skinKey: 'cherenkov',
      name: '幽冥切伦科夫 · 深渊蓝',
      shortName: '切伦科夫',
      desc: '深海反应堆冷青与量子翠绿',
      dot: '#38d9f5',
      mode: 'dark',
      isZeroG: true,
      z: {
        void: '#02060c',
        glass: 'rgba(7, 15, 27, 0.46)',
        glassSolid: '#081120',
        well: 'rgba(3, 8, 16, 0.62)',
        border: 'rgba(56, 217, 245, 0.24)',
        borderSoft: 'rgba(56, 217, 245, 0.12)',
        specular: 'rgba(255, 255, 255, 0.09)',
        fresnel: 'rgba(56, 217, 245, 0.22)',
        accent: '#38d9f5',
        accentRgb: '56, 217, 245',
        accentInk: '#020a12',
        accentSoft: 'rgba(56, 217, 245, 0.12)',
        sec: '#34e5b8',
        secRgb: '52, 229, 184',
        fg: '#e2f2fa',
        mut: '#7ea3b8',
        dim: '#466378',
        dock: 'rgba(8, 18, 32, 0.88)',
        activeLn: 'rgba(56, 217, 245, 0.10)',
        add: '#34e5b8',
        del: '#d46874'
      },
      tk: {
        cm: '#496a80',
        kw: '#38d9f5',
        ty: '#34e5b8',
        fn: '#f0faff',
        st: '#7fe0c2',
        nu: '#8cbef2',
        pr: '#a6d0e6'
      },
      bgLayer: 'radial-gradient(circle at 80% 18%, rgba(56, 217, 245, 0.08) 0%, transparent 58%)',
      sidebarBg: 'rgba(5, 11, 20, 0.38)',
      sidebarSecBg: 'rgba(7, 15, 27, 0.44)',
      shellBg: 'transparent',
      composerBg: 'rgba(7, 15, 27, 0.60)',
      popoverBg: 'rgba(8, 17, 32, 0.92)',
      topRail: 'linear-gradient(90deg, transparent 0%, rgba(56,217,245,0.50) 18%, #34e5b8 50%, rgba(56,217,245,0.50) 82%, transparent 100%)',
      spineGrad: 'linear-gradient(180deg, transparent 0%, rgba(56,217,245,0.18) 15%, rgba(52,229,184,0.72) 50%, rgba(56,217,245,0.18) 85%, transparent 100%)',
      shadow: '0 12px 36px rgba(0, 6, 18, 0.44), inset 0 1px 0 rgba(255, 255, 255, 0.09)',
      scrollThumb: 'rgba(56, 217, 245, 0.28)',
      scrollThumbHover: 'rgba(52, 229, 184, 0.50)'
    },
    'shinchan-glass': {
      id: 'shinchan-glass',
      name: '蜡笔小新 · 护眼绿',
      shortName: '小新护眼',
      desc: '浅绿黄渐变磨砂与动态小新挂件',
      dot: '#7cc24a',
      mode: 'light',
      isZeroG: false
    },
    'native': {
      id: 'native',
      name: '官方原生 · 默认',
      shortName: '官方原生',
      desc: '还原客户端原生风格',
      dot: '#8c94a4',
      mode: 'auto',
      isZeroG: false
    }
  };

  const DEFAULT_PREFS = {
    theme: 'gargantua-gold',
    fontSize: 15.5,
    spacetime: true,
    lowPower: false,
    fresnel: true
  };

  function sanitizePrefs(raw) {
    const base = {
      theme: DEFAULT_PREFS.theme,
      fontSize: DEFAULT_PREFS.fontSize,
      spacetime: DEFAULT_PREFS.spacetime,
      lowPower: DEFAULT_PREFS.lowPower,
      fresnel: DEFAULT_PREFS.fresnel
    };
    if (!raw || typeof raw !== 'object') return base;
    if (typeof raw.theme === 'string' && Object.prototype.hasOwnProperty.call(THEMES, raw.theme)) {
      base.theme = raw.theme;
    }
    if (FONT_SIZES.indexOf(Number(raw.fontSize)) !== -1) {
      base.fontSize = Number(raw.fontSize);
    }
    if (typeof raw.spacetime === 'boolean') base.spacetime = raw.spacetime;
    if (typeof raw.lowPower === 'boolean') base.lowPower = raw.lowPower;
    if (typeof raw.fresnel === 'boolean') base.fresnel = raw.fresnel;
    return base;
  }

  function loadPrefs() {
    try {
      const s = window.localStorage ? window.localStorage.getItem(STORAGE_KEY) : null;
      if (s) return sanitizePrefs(JSON.parse(s));
    } catch (_) {}
    return sanitizePrefs(null);
  }

  function savePrefs(p) {
    try {
      if (window.localStorage) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
      }
    } catch (_) {}
  }

  let prefs = loadPrefs();
  let dockOpen = false;
  let destroyed = false;
  let tokenTimerId = 0;
  let fresnelRafId = 0;
  let pendingPointerEvt = null;

  // 样式注入容器
  function ensureStyleEl(id) {
    let el = document.getElementById(id);
    if (!el) {
      el = document.createElement('style');
      el.id = id;
      (document.head || document.documentElement).appendChild(el);
    }
    return el;
  }

  // 基础静态样式：控制台轨道坞 + 小新挂件动画 + 胶囊公共底座（仅注入一次）
  function initBaseStyles() {
    const el = ensureStyleEl('zerog-base-style');
    el.textContent = `
      @keyframes shinchan-widget-float {
        0% { transform: translateY(0px) rotate(0deg); }
        20% { transform: translateY(-5px) rotate(1.2deg); }
        45% { transform: translateY(-9px) rotate(-1deg); }
        70% { transform: translateY(-4px) rotate(0.8deg); }
        85% { transform: translateY(-1px) rotate(-0.5deg); }
        100% { transform: translateY(0px) rotate(0deg); }
      }
      @keyframes shinchan-widget-shadow {
        0%, 100% { filter: drop-shadow(0 3px 5px rgba(30, 48, 30, 0.16)) drop-shadow(0 1px 2px rgba(30, 48, 30, 0.12)); }
        45% { filter: drop-shadow(0 10px 16px rgba(30, 48, 30, 0.22)) drop-shadow(0 2px 4px rgba(30, 48, 30, 0.15)); }
      }
      @keyframes shinchan-wiggle {
        0%, 100% { transform: translateY(-8px) rotate(0deg) scale(1.1); }
        25% { transform: translateY(-12px) rotate(-6deg) scale(1.12); }
        75% { transform: translateY(-12px) rotate(6deg) scale(1.12); }
      }
      @keyframes agy-pulse-glow {
        0%, 100% { filter: drop-shadow(0 0 1px currentColor); opacity: 0.86; }
        50% { filter: drop-shadow(0 0 5px currentColor); opacity: 1; }
      }
      @keyframes zerog-gyro-spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
      @keyframes zerog-gyro-spin-rev {
        0% { transform: rotate(360deg); }
        100% { transform: rotate(0deg); }
      }

      #shinchan-stage-root {
        position: fixed;
        inset: 0;
        pointer-events: none;
        z-index: 99990;
        overflow: hidden;
        display: none;
      }
      html[data-zg-theme="shinchan-glass"] #shinchan-stage-root {
        display: block;
      }

      .shin-mascot {
        position: absolute;
        bottom: 12px;
        right: 20px;
        width: 95px;
        height: 128px;
        background-image: url('${MASCOT_IMG}');
        background-size: contain;
        background-repeat: no-repeat;
        background-position: bottom right;
        opacity: 0.95;
        pointer-events: auto;
        cursor: pointer;
        animation: shinchan-widget-float 4.2s ease-in-out infinite, shinchan-widget-shadow 4.2s ease-in-out infinite;
        transform-origin: bottom center;
        transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
      }
      .shin-mascot:hover {
        transform: translateY(-10px) rotate(3deg) scale(1.08);
        animation-play-state: paused;
      }
      .shin-mascot.is-clicked {
        animation: shinchan-wiggle 0.6s ease-in-out;
      }

      /* 悬浮轨道坞控制台 */
      #zerog-orbital-dock {
        position: fixed;
        bottom: 16px;
        right: 16px;
        z-index: 2147483000;
        pointer-events: none;
        font-family: ${ZEROG_UI_FONT};
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 10px;
        transition: right 0.28s cubic-bezier(0.22, 1, 0.36, 1), bottom 0.28s ease;
      }
      html[data-zg-theme="shinchan-glass"] #zerog-orbital-dock {
        right: 122px;
        bottom: 16px;
      }

      #zerog-orbital-dock * {
        box-sizing: border-box;
      }

      .zg-dock-trigger {
        pointer-events: auto;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        border: 1px solid var(--zg-dock-border, rgba(242, 184, 75, 0.42));
        background: var(--zg-dock-btn-bg, rgba(16, 19, 28, 0.80));
        color: var(--zg-dock-accent, #f2b84b);
        backdrop-filter: blur(14px) saturate(160%);
        -webkit-backdrop-filter: blur(14px) saturate(160%);
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.16);
        transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.25s ease, opacity 0.25s ease, border-color 0.25s ease;
        padding: 0;
        outline: none;
      }
      html[data-zg-theme="native"] .zg-dock-trigger {
        opacity: 0.42;
        background: rgba(128, 134, 148, 0.22);
        border-color: rgba(128, 134, 148, 0.38);
        color: #7c8494;
      }
      html[data-zg-theme="native"] .zg-dock-trigger:hover,
      html[data-zg-theme="native"] #zerog-orbital-dock.is-open .zg-dock-trigger {
        opacity: 1;
      }
      .zg-dock-trigger:hover {
        transform: translateY(-2px) scale(1.06);
        box-shadow: 0 8px 26px rgba(0, 0, 0, 0.32), 0 0 14px var(--zg-dock-glow, rgba(242, 184, 75, 0.32));
      }
      .zg-gyro-svg {
        width: 22px;
        height: 22px;
        display: block;
      }
      .zg-gyro-ring-outer {
        transform-origin: 12px 12px;
        animation: zerog-gyro-spin 16s linear infinite;
      }
      .zg-gyro-ring-inner {
        transform-origin: 12px 12px;
        animation: zerog-gyro-spin-rev 10s linear infinite;
      }
      html[data-zg-theme="native"] .zg-gyro-ring-outer,
      html[data-zg-theme="native"] .zg-gyro-ring-inner {
        animation: none;
      }

      .zg-dock-panel {
        pointer-events: auto;
        width: 274px;
        padding: 13px 14px;
        border-radius: 14px;
        background: var(--zg-dock-panel-bg, rgba(15, 18, 27, 0.94));
        color: var(--zg-dock-fg, #f3efe6);
        border: 1px solid var(--zg-dock-border, rgba(242, 184, 75, 0.32));
        backdrop-filter: blur(22px) saturate(170%);
        -webkit-backdrop-filter: blur(22px) saturate(170%);
        box-shadow: 0 18px 46px rgba(0, 0, 0, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.16);
        display: none;
        flex-direction: column;
        gap: 11px;
        transform-origin: bottom right;
      }
      #zerog-orbital-dock.is-open .zg-dock-panel {
        display: flex;
      }

      .zg-panel-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-bottom: 8px;
        border-bottom: 1px solid var(--zg-dock-line, rgba(255, 255, 255, 0.10));
      }
      .zg-panel-title {
        font-size: 13px;
        font-weight: 700;
        letter-spacing: 0.03em;
        color: var(--zg-dock-fg, #f3efe6);
      }
      .zg-panel-badge {
        font-size: 11px;
        font-weight: 600;
        padding: 2px 8px;
        border-radius: 999px;
        background: var(--zg-dock-chip-bg, rgba(242, 184, 75, 0.16));
        color: var(--zg-dock-accent, #f2b84b);
        border: 1px solid var(--zg-dock-border, rgba(242, 184, 75, 0.32));
      }

      .zg-sec-label {
        font-size: 11px;
        font-weight: 600;
        color: var(--zg-dock-muted, #a8a092);
        margin-bottom: 5px;
      }

      .zg-theme-list {
        display: flex;
        flex-direction: column;
        gap: 5px;
      }
      .zg-theme-btn {
        display: flex;
        align-items: center;
        justify-content: space-between;
        width: 100%;
        padding: 7px 10px;
        border-radius: 9px;
        border: 1px solid var(--zg-dock-line, rgba(255, 255, 255, 0.10));
        background: var(--zg-dock-item-bg, rgba(255, 255, 255, 0.04));
        color: var(--zg-dock-fg, #f3efe6);
        cursor: pointer;
        text-align: left;
        transition: all 0.18s ease;
        font-family: inherit;
      }
      .zg-theme-btn:hover {
        border-color: var(--zg-dock-accent, #f2b84b);
        background: var(--zg-dock-item-hover, rgba(255, 255, 255, 0.09));
      }
      .zg-theme-btn.is-active {
        border-color: var(--zg-dock-accent, #f2b84b);
        background: var(--zg-dock-chip-bg, rgba(242, 184, 75, 0.16));
        box-shadow: inset 0 0 0 1px var(--zg-dock-border, rgba(242, 184, 75, 0.32));
      }
      .zg-theme-btn-left {
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
      }
      .zg-theme-dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        flex-shrink: 0;
        box-shadow: 0 0 6px currentColor;
      }
      .zg-theme-text-wrap {
        display: flex;
        flex-direction: column;
        gap: 1px;
        min-width: 0;
      }
      .zg-theme-name {
        font-size: 12px;
        font-weight: 600;
        line-height: 1.25;
      }
      .zg-theme-sub {
        font-size: 10.5px;
        color: var(--zg-dock-muted, #a8a092);
        line-height: 1.2;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .zg-theme-check {
        font-size: 11px;
        font-weight: 700;
        color: var(--zg-dock-accent, #f2b84b);
        flex-shrink: 0;
        margin-left: 6px;
      }

      .zg-font-row {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 6px;
      }
      .zg-seg-btn {
        padding: 5px 4px;
        border-radius: 8px;
        border: 1px solid var(--zg-dock-line, rgba(255, 255, 255, 0.12));
        background: var(--zg-dock-item-bg, rgba(255, 255, 255, 0.04));
        color: var(--zg-dock-fg, #f3efe6);
        font-size: 11.5px;
        font-weight: 500;
        cursor: pointer;
        font-family: inherit;
        transition: all 0.18s ease;
      }
      .zg-seg-btn:hover {
        border-color: var(--zg-dock-accent, #f2b84b);
      }
      .zg-seg-btn.is-active {
        background: var(--zg-dock-chip-bg, rgba(242, 184, 75, 0.20));
        border-color: var(--zg-dock-accent, #f2b84b);
        color: var(--zg-dock-accent, #f2b84b);
        font-weight: 700;
      }

      .zg-toggle-group {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .zg-toggle-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 6px 9px;
        border-radius: 8px;
        border: 1px solid var(--zg-dock-line, rgba(255, 255, 255, 0.08));
        background: var(--zg-dock-item-bg, rgba(255, 255, 255, 0.03));
        cursor: pointer;
        font-size: 12px;
        color: var(--zg-dock-fg, #f3efe6);
        user-select: none;
      }
      .zg-toggle-row.is-disabled {
        opacity: 0.45;
        cursor: not-allowed;
      }
      .zg-switch {
        width: 32px;
        height: 18px;
        border-radius: 999px;
        background: rgba(128, 134, 148, 0.35);
        position: relative;
        transition: background 0.2s ease;
        flex-shrink: 0;
      }
      .zg-switch::after {
        content: "";
        position: absolute;
        top: 2px;
        left: 2px;
        width: 14px;
        height: 14px;
        border-radius: 50%;
        background: #ffffff;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);
        transition: transform 0.2s ease;
      }
      .zg-switch.is-on {
        background: var(--zg-dock-accent, #f2b84b);
      }
      .zg-switch.is-on::after {
        transform: translateX(14px);
      }

      /* Token 监控胶囊基础结构 */
      .agy-token-capsule {
        position: relative;
        display: inline-flex;
        align-items: center;
        flex-shrink: 0;
        user-select: none;
        z-index: 50;
        vertical-align: middle;
        margin-left: 4px;
      }
      .agy-token-inner {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 0 10px;
        height: 28px;
        border-radius: 9999px !important;
        font-size: 12px !important;
        font-weight: 550 !important;
        cursor: pointer;
        transition: all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
      }
      .agy-token-metric {
        display: inline-flex;
        align-items: center;
        gap: 3.5px;
      }
      .agy-icon {
        width: 13px;
        height: 13px;
        flex-shrink: 0;
      }
      .agy-lightning {
        animation: agy-pulse-glow 2.5s infinite ease-in-out;
      }
      .agy-unit {
        font-size: 10px;
        opacity: 0.78;
        font-weight: 400;
        margin-left: 0.5px;
      }
      .agy-divider {
        width: 1px;
        height: 11px;
        opacity: 0.25;
        background: currentColor;
        margin: 0 1px;
      }
      .agy-token-tooltip {
        position: absolute;
        bottom: calc(100% + 8px);
        left: 50%;
        transform: translateX(-50%) translateY(4px);
        min-width: 196px;
        padding: 9px 12px;
        border-radius: 12px !important;
        opacity: 0;
        pointer-events: none;
        transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
        font-size: 11.5px !important;
        z-index: 1000;
      }
      .agy-token-capsule:hover .agy-token-tooltip {
        opacity: 1;
        pointer-events: auto;
        transform: translateX(-50%) translateY(0);
      }
      .agy-tooltip-title {
        font-weight: 600;
        margin-bottom: 5px;
        padding-bottom: 4px;
        border-bottom: 1px solid rgba(128, 128, 128, 0.22);
      }
      .agy-tooltip-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-top: 3px;
      }
    `;
  }

  function buildShinchanCss(fontSize) {
    const bodySz = Number(fontSize) || 16;
    const proseSz = +(bodySz + 0.5).toFixed(1);
    return `
      :root, body, .agy-shell, .theme-light, .theme-dark {
        --background: #edf7e2 !important;
        --foreground: #1e301e !important;
        --sidebar: rgba(220, 240, 210, 0.75) !important;
        --sidebar-secondary: rgba(208, 233, 196, 0.75) !important;
        --card: rgba(248, 252, 245, 0.65) !important;
        --card-border: rgba(255, 255, 255, 0.75) !important;
        --border: rgba(30, 48, 30, 0.12) !important;
        --primary: #3d8832 !important;
        --primary-foreground: #ffffff !important;
        --cta: #3d8832 !important;
        --cta-foreground: #ffffff !important;
        --link: #216d8e !important;
        --muted: rgba(226, 240, 214, 0.65) !important;
        --muted-foreground: #4a6146 !important;
        --placeholder: #738c6e !important;
        --shell: #edf7e2 !important;

        --zg-dock-panel-bg: rgba(248, 253, 244, 0.94);
        --zg-dock-btn-bg: rgba(236, 248, 230, 0.84);
        --zg-dock-fg: #1e301e;
        --zg-dock-muted: #4a6146;
        --zg-dock-accent: #3d8832;
        --zg-dock-border: rgba(124, 194, 74, 0.50);
        --zg-dock-line: rgba(30, 48, 30, 0.12);
        --zg-dock-chip-bg: rgba(124, 194, 74, 0.20);
        --zg-dock-item-bg: rgba(226, 242, 216, 0.45);
        --zg-dock-item-hover: rgba(220, 240, 206, 0.75);
        --zg-dock-glow: rgba(124, 194, 74, 0.35);
      }

      html, body, .agy-shell {
        background-color: #edf7e2 !important;
        background-image: linear-gradient(135deg, #f7fbe8 0%, #ebf7de 42%, #daf0cb 100%) !important;
        background-attachment: fixed !important;
        color: #1e301e !important;
        font-family: ${SHINCHAN_FONT} !important;
        font-size: ${bodySz}px !important;
        line-height: 1.7 !important;
      }

      [class*="prose"], [class*="markdown"], [class*="bubble"], p, li, [class*="message"], [class*="chat-item"] {
        font-family: ${SHINCHAN_FONT} !important;
        font-size: ${proseSz}px !important;
        line-height: 1.75 !important;
        letter-spacing: 0.02em !important;
        color: #1e301e !important;
      }

      .agy-shell::before {
        content: "";
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        height: 3px;
        background: repeating-linear-gradient(90deg, #7cc24a 0 90px, #ffd23f 90px 180px, #3d8832 180px 270px);
        z-index: 10000;
        pointer-events: none;
      }

      .bg-sidebar, [class*="bg-sidebar"] {
        background-color: rgba(224, 242, 216, 0.72) !important;
        backdrop-filter: blur(20px) saturate(170%) !important;
        -webkit-backdrop-filter: blur(20px) saturate(170%) !important;
        border-right: 1.5px solid rgba(255, 255, 255, 0.65) !important;
        box-shadow: 2px 0 12px rgba(30, 48, 30, 0.03) !important;
      }

      [class*="bg-card"],
      .bg-card,
      [class*="bg-card-border"],
      .user-input-buttons-container,
      [class*="bubble"],
      [class*="chat-item"] {
        background: rgba(248, 252, 245, 0.65) !important;
        backdrop-filter: blur(16px) saturate(160%) !important;
        -webkit-backdrop-filter: blur(16px) saturate(160%) !important;
        border: 1px solid rgba(255, 255, 255, 0.8) !important;
        box-shadow: 0 4px 20px rgba(40, 70, 35, 0.06), inset 0 1px 1.5px rgba(255, 255, 255, 0.85) !important;
        border-radius: 14px !important;
        color: #1e301e !important;
      }

      [class*="composer"],
      form[class*="composer"],
      div[class*="composer"] {
        background: rgba(252, 254, 250, 0.72) !important;
        backdrop-filter: blur(20px) saturate(180%) !important;
        -webkit-backdrop-filter: blur(20px) saturate(180%) !important;
        border: 1.5px solid rgba(255, 255, 255, 0.9) !important;
        border-radius: 16px !important;
        box-shadow: 0 8px 30px rgba(30, 55, 25, 0.08), inset 0 1px 2px rgba(255, 255, 255, 0.95) !important;
      }

      textarea, [class*="composer"] textarea, input {
        font-family: ${SHINCHAN_FONT} !important;
        font-size: ${bodySz}px !important;
        line-height: 1.6 !important;
        background-color: transparent !important;
        color: #1e301e !important;
      }

      button.tabular-nums,
      button[class*="tabular-nums"],
      [class*="tabular-nums"] {
        background: rgba(236, 248, 230, 0.6) !important;
        backdrop-filter: blur(14px) saturate(160%) !important;
        -webkit-backdrop-filter: blur(14px) saturate(160%) !important;
        border: 1px solid rgba(124, 194, 74, 0.45) !important;
        border-radius: 10px !important;
        box-shadow: 0 2px 10px rgba(61, 136, 50, 0.07), inset 0 1px 2px rgba(255, 255, 255, 0.9) !important;
        transition: all 0.25s ease !important;
        font-weight: 500 !important;
        padding: 4px 10px !important;
      }
      button.tabular-nums:hover,
      button[class*="tabular-nums"]:hover {
        background: rgba(242, 252, 238, 0.85) !important;
        border-color: rgba(79, 155, 62, 0.65) !important;
        box-shadow: 0 4px 16px rgba(61, 136, 50, 0.16), inset 0 1px 2px #ffffff !important;
        transform: translateY(-1px) !important;
      }

      div.relative:has(> button.tabular-nums) > div.overflow-y-auto,
      button.tabular-nums + div,
      div:has(> button.tabular-nums) > [class*="overflow"] {
        background: rgba(245, 251, 241, 0.62) !important;
        backdrop-filter: blur(16px) saturate(160%) !important;
        -webkit-backdrop-filter: blur(16px) saturate(160%) !important;
        border: 1px solid rgba(124, 194, 74, 0.35) !important;
        border-radius: 10px !important;
        box-shadow: inset 0 1px 4px rgba(30, 48, 30, 0.05), 0 4px 16px rgba(30, 48, 30, 0.04) !important;
        margin-top: 6px !important;
        padding: 10px 14px !important;
      }

      div.no-focus-agent-input button,
      button[class*="rounded-full"][class*="h-7"]:not([aria-label*="Add"]):not([aria-label*="preset"]) {
        height: 28px !important;
        display: inline-flex !important;
        align-items: center !important;
        background: rgba(236, 248, 230, 0.72) !important;
        backdrop-filter: blur(12px) saturate(160%) !important;
        -webkit-backdrop-filter: blur(12px) saturate(160%) !important;
        border: 1.2px solid rgba(124, 194, 74, 0.45) !important;
        border-radius: 9999px !important;
        box-shadow: 0 2px 8px rgba(61, 136, 50, 0.08), inset 0 1px 1.5px rgba(255, 255, 255, 0.9) !important;
        color: #214d1b !important;
        font-family: inherit !important;
        font-weight: 550 !important;
        font-size: 12px !important;
        padding: 0 10px !important;
      }
      div.no-focus-agent-input button svg,
      div.no-focus-agent-input button span {
        color: #214d1b !important;
      }

      .agy-token-inner {
        background: rgba(236, 248, 230, 0.72) !important;
        backdrop-filter: blur(12px) saturate(160%) !important;
        -webkit-backdrop-filter: blur(12px) saturate(160%) !important;
        border: 1.2px solid rgba(124, 194, 74, 0.45) !important;
        box-shadow: 0 2px 8px rgba(61, 136, 50, 0.08), inset 0 1px 1.5px rgba(255, 255, 255, 0.9) !important;
        color: #214d1b !important;
      }
      .agy-token-inner:hover {
        background: rgba(244, 253, 240, 0.92) !important;
        border-color: rgba(79, 155, 62, 0.7) !important;
        transform: translateY(-1px);
      }
      .agy-icon { color: #3d8832; }
      .agy-lightning { color: #2f991f; }
      .agy-token-tooltip {
        background: rgba(250, 254, 248, 0.95) !important;
        backdrop-filter: blur(16px) saturate(180%) !important;
        -webkit-backdrop-filter: blur(16px) saturate(180%) !important;
        border: 1px solid rgba(124, 194, 74, 0.45) !important;
        box-shadow: 0 8px 24px rgba(30, 50, 25, 0.14), inset 0 1px 2px #ffffff !important;
        color: #1e301e !important;
      }
      .agy-tooltip-title { color: #275d1d; }
      .agy-tooltip-row span { color: #4a6146; }
      .agy-tooltip-row b { color: #1e301e; font-weight: 600; }
    `;
  }

  function buildNativeCss() {
    return `
      :root {
        --zg-dock-panel-bg: rgba(28, 31, 38, 0.92);
        --zg-dock-btn-bg: rgba(128, 134, 148, 0.24);
        --zg-dock-fg: #eef1f6;
        --zg-dock-muted: #9aa3b2;
        --zg-dock-accent: #60a5fa;
        --zg-dock-border: rgba(148, 163, 184, 0.36);
        --zg-dock-line: rgba(255, 255, 255, 0.10);
        --zg-dock-chip-bg: rgba(96, 165, 250, 0.16);
        --zg-dock-item-bg: rgba(255, 255, 255, 0.05);
        --zg-dock-item-hover: rgba(255, 255, 255, 0.10);
        --zg-dock-glow: rgba(96, 165, 250, 0.25);
      }
      .agy-token-inner {
        background: rgba(128, 134, 148, 0.14);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        border: 1px solid rgba(128, 134, 148, 0.28);
        color: inherit;
      }
      .agy-token-inner:hover {
        background: rgba(128, 134, 148, 0.24);
      }
      .agy-token-tooltip {
        background: rgba(28, 31, 38, 0.94);
        border: 1px solid rgba(148, 163, 184, 0.28);
        color: #eef1f6;
        box-shadow: 0 10px 26px rgba(0, 0, 0, 0.28);
      }
    `;
  }

  function buildZeroGCss(t, p) {
    const z = t.z;
    const tk = t.tk;
    const bodySz = Number(p.fontSize) || 15.5;
    const codeSz = +Math.max(12.5, bodySz - 2).toFixed(1);
    const isDark = t.mode === 'dark';

    const fresnelLayer = p.fresnel
      ? 'radial-gradient(340px circle at var(--zg-mx, 50%) var(--zg-my, -160px), var(--z-fresnel), transparent 68%), '
      : '';

    const cardSurfaceLayers = `
      background-color: var(--z-glass) !important;
      background-image:
        ${fresnelLayer}
        linear-gradient(90deg, transparent 4%, var(--z-specular) 24%, rgba(var(--z-accent-rgb), 0.72) 50%, var(--z-specular) 76%, transparent 96%),
        linear-gradient(135deg, rgba(var(--z-accent-rgb), 0.55) 0, rgba(var(--z-accent-rgb), 0.55) 7px, transparent 7.5px),
        linear-gradient(-45deg, rgba(var(--z-accent-rgb), 0.55) 0, rgba(var(--z-accent-rgb), 0.55) 7px, transparent 7.5px) !important;
      background-size:
        ${p.fresnel ? '100% 100%, ' : ''}100% 1px, 11px 11px, 11px 11px !important;
      background-position:
        ${p.fresnel ? '0 0, ' : ''}0 0, top left, bottom right !important;
      background-repeat: no-repeat !important;
    `;

    const colorPolarityOverrides = isDark
      ? `
      /* 深色世界强制重映射硬编码浅色类，保持暖/冷黑基底零白块 */
      [class*="bg-white"]:not(.zg-keep-bg),
      [class*="bg-gray-50"]:not(.zg-keep-bg),
      [class*="bg-gray-100"]:not(.zg-keep-bg),
      [class*="bg-slate-50"]:not(.zg-keep-bg),
      [class*="bg-slate-100"]:not(.zg-keep-bg),
      [class*="bg-zinc-50"]:not(.zg-keep-bg),
      [class*="bg-zinc-100"]:not(.zg-keep-bg),
      [class*="bg-neutral-50"]:not(.zg-keep-bg),
      [class*="bg-neutral-100"]:not(.zg-keep-bg),
      [class*="bg-stone-50"]:not(.zg-keep-bg) {
        background-color: var(--z-glass) !important;
        color: var(--z-fg) !important;
      }

      [class*="text-black"]:not([class*="bg-primary"]):not([class*="bg-cta"]),
      [class*="text-gray-9"]:not([class*="bg-primary"]):not([class*="bg-cta"]),
      [class*="text-gray-8"]:not([class*="bg-primary"]):not([class*="bg-cta"]),
      [class*="text-gray-7"]:not([class*="bg-primary"]):not([class*="bg-cta"]),
      [class*="text-slate-9"]:not([class*="bg-primary"]):not([class*="bg-cta"]),
      [class*="text-slate-8"]:not([class*="bg-primary"]):not([class*="bg-cta"]),
      [class*="text-slate-7"]:not([class*="bg-primary"]):not([class*="bg-cta"]),
      [class*="text-zinc-9"]:not([class*="bg-primary"]):not([class*="bg-cta"]),
      [class*="text-zinc-8"]:not([class*="bg-primary"]):not([class*="bg-cta"]),
      [class*="text-neutral-9"]:not([class*="bg-primary"]):not([class*="bg-cta"]),
      [class*="text-neutral-8"]:not([class*="bg-primary"]):not([class*="bg-cta"]) {
        color: var(--z-fg) !important;
      }

      [class*="text-gray-6"],
      [class*="text-gray-5"],
      [class*="text-slate-6"],
      [class*="text-slate-5"],
      [class*="text-zinc-6"],
      [class*="text-zinc-5"],
      [class*="text-neutral-6"],
      [class*="text-neutral-5"] {
        color: var(--z-mut) !important;
      }

      [class*="border-gray-"],
      [class*="border-slate-"],
      [class*="border-zinc-"],
      [class*="border-neutral-"] {
        border-color: var(--z-border-soft) !important;
      }
      `
      : `
      /* 霜白圣殿浅色世界重映射硬编码深色类，防止黑块与白底白字 */
      [class*="bg-black"]:not(.zg-keep-bg),
      [class*="bg-gray-9"]:not(.zg-keep-bg),
      [class*="bg-gray-8"]:not(.zg-keep-bg),
      [class*="bg-slate-9"]:not(.zg-keep-bg),
      [class*="bg-slate-8"]:not(.zg-keep-bg),
      [class*="bg-zinc-9"]:not(.zg-keep-bg),
      [class*="bg-zinc-8"]:not(.zg-keep-bg),
      [class*="bg-neutral-9"]:not(.zg-keep-bg),
      [class*="bg-neutral-8"]:not(.zg-keep-bg) {
        background-color: var(--z-well) !important;
        color: var(--z-fg) !important;
      }

      [class*="text-white"]:not([class*="bg-primary"]):not([class*="bg-cta"]):not([class*="bg-primary"] *):not([class*="bg-cta"] *):not(.zg-switch *) {
        color: var(--z-fg) !important;
      }
      `;

    return `
      html[data-zerog-skin="${t.skinKey}"],
      :root, body, .agy-shell, .theme-light, .theme-dark {
        color-scheme: ${t.mode} !important;

        /* Zero-G OS v3.0 原版设计 Token */
        --z-void: ${z.void};
        --z-glass: ${z.glass};
        --z-glass-solid: ${z.glassSolid};
        --z-well: ${z.well};
        --z-border: ${z.border};
        --z-border-soft: ${z.borderSoft};
        --z-specular: ${z.specular};
        --z-fresnel: ${z.fresnel};
        --z-accent: ${z.accent};
        --z-accent-rgb: ${z.accentRgb};
        --z-accent-ink: ${z.accentInk};
        --z-accent-soft: ${z.accentSoft};
        --z-sec: ${z.sec};
        --z-sec-rgb: ${z.secRgb};
        --z-fg: ${z.fg};
        --z-mut: ${z.mut};
        --z-dim: ${z.dim};
        --z-dock: ${z.dock};
        --z-active-ln: ${z.activeLn};
        --z-add: ${z.add};
        --z-del: ${z.del};

        /* 代码语法 Token */
        --tk-cm: ${tk.cm};
        --tk-kw: ${tk.kw};
        --tk-ty: ${tk.ty};
        --tk-fn: ${tk.fn};
        --tk-st: ${tk.st};
        --tk-nu: ${tk.nu};
        --tk-pr: ${tk.pr};

        --zg-font-size: ${bodySz}px;
        --zg-code-font-size: ${codeSz}px;

        /* Antigravity 宿主变量映射：大底板相关背景变量全部透化以全局透出星空 */
        --background: transparent !important;
        --background-secondary: transparent !important;
        --surface: transparent !important;
        --canvas: transparent !important;
        --panel: transparent !important;
        --foreground: ${z.fg} !important;
        --sidebar: ${t.sidebarBg} !important;
        --sidebar-secondary: ${t.sidebarSecBg} !important;
        --sidebar-foreground: ${z.fg} !important;
        --card: ${z.glass} !important;
        --card-foreground: ${z.fg} !important;
        --card-border: ${z.border} !important;
        --popover: ${t.popoverBg} !important;
        --popover-foreground: ${z.fg} !important;
        --border: ${z.borderSoft} !important;
        --input: ${t.composerBg} !important;
        --ring: ${z.accent} !important;
        --primary: ${z.accent} !important;
        --primary-foreground: ${z.accentInk} !important;
        --secondary: ${z.well} !important;
        --secondary-foreground: ${z.fg} !important;
        --cta: ${z.accent} !important;
        --cta-foreground: ${z.accentInk} !important;
        --link: ${z.accent} !important;
        --muted: ${z.well} !important;
        --muted-foreground: ${z.mut} !important;
        --accent: ${z.accentSoft} !important;
        --accent-foreground: ${z.fg} !important;
        --placeholder: ${z.dim} !important;
        --shell: transparent !important;

        /* 控制台轨道坞映射 */
        --zg-dock-panel-bg: ${z.dock};
        --zg-dock-btn-bg: ${z.dock};
        --zg-dock-fg: ${z.fg};
        --zg-dock-muted: ${z.mut};
        --zg-dock-accent: ${z.accent};
        --zg-dock-border: ${z.border};
        --zg-dock-line: ${z.borderSoft};
        --zg-dock-chip-bg: ${z.accentSoft};
        --zg-dock-item-bg: ${isDark ? 'rgba(255, 255, 255, 0.04)' : 'rgba(18, 24, 27, 0.03)'};
        --zg-dock-item-hover: ${z.activeLn};
        --zg-dock-glow: ${z.fresnel};
      }

      html {
        background-color: ${z.void} !important;
        background-image: ${t.bgLayer} !important;
        background-attachment: fixed !important;
        color: ${z.fg} !important;
      }

      body, #root, #app, .agy-shell, main {
        background: transparent !important;
        background-color: transparent !important;
        color: ${z.fg} !important;
        font-family: ${ZEROG_UI_FONT} !important;
        font-size: ${bodySz}px !important;
        line-height: 1.68 !important;
      }

      .agy-shell {
        position: relative !important;
        z-index: 1 !important;
      }

      [class*="bg-background"],
      [class*="bg-shell"],
      [class*="bg-surface"],
      [class*="bg-panel"] {
        background: transparent !important;
        background-color: transparent !important;
        color: ${z.fg} !important;
      }

      /* 运行时扫描自动打透的全局大尺寸实心底板 */
      html[data-zerog-skin] body [data-zg-punctured="1"],
      html[data-zerog-skin] [data-zg-punctured="1"] {
        background: transparent !important;
        background-color: transparent !important;
        background-image: none !important;
      }

      /* 引力视界顶边光学导轨 */
      .agy-shell::before {
        content: "";
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        height: 2px;
        background: ${t.topRail};
        z-index: 10000;
        pointer-events: none;
      }

      /* 正文字号与排版 */
      [class*="prose"], [class*="markdown"], [class*="bubble"], [class*="message"], [class*="chat-item"],
      [class*="prose"] p, [class*="prose"] li, [class*="markdown"] p, [class*="markdown"] li {
        font-family: ${ZEROG_UI_FONT} !important;
        font-size: ${bodySz}px !important;
        line-height: 1.72 !important;
        color: ${z.fg} !important;
      }

      [class*="prose"] h1, [class*="prose"] h2, [class*="prose"] h3,
      [class*="markdown"] h1, [class*="markdown"] h2, [class*="markdown"] h3 {
        color: ${z.sec} !important;
        font-family: ${t.skinKey === 'alabaster' ? ZEROG_SERIF_FONT : ZEROG_UI_FONT} !important;
        letter-spacing: 0.01em;
      }

      a, [class*="prose"] a, [class*="markdown"] a {
        color: ${z.accent} !important;
      }

      strong, b {
        color: ${z.fg} !important;
      }

      /* 侧边栏磨砂 + 反重力核心脊线 (Core Spine)，保持清晰半透明透出星空 */
      .bg-sidebar,
      [class*="bg-sidebar"],
      [class*="sidebar-secondary"] {
        background-color: ${t.sidebarBg} !important;
        background-image: ${t.spineGrad} !important;
        background-size: 2px 100% !important;
        background-position: right top !important;
        background-repeat: no-repeat !important;
        backdrop-filter: blur(12px) saturate(145%) !important;
        -webkit-backdrop-filter: blur(12px) saturate(145%) !important;
        border-right: 1px solid ${z.border} !important;
        color: ${z.fg} !important;
      }

      /* 45° 机械倒角微刻度 + 光学玻璃舱体 + 菲涅尔交互高光 */
      [class*="bg-card"],
      .bg-card,
      [class*="bg-card-border"],
      .user-input-buttons-container,
      [class*="bubble"],
      [class*="chat-item"] {
        ${cardSurfaceLayers}
        backdrop-filter: blur(10px) saturate(145%) !important;
        -webkit-backdrop-filter: blur(10px) saturate(145%) !important;
        border: 1px solid ${z.borderSoft} !important;
        box-shadow: ${t.shadow} !important;
        border-radius: 12px !important;
        color: ${z.fg} !important;
        transition: border-color 0.22s ease, box-shadow 0.22s ease;
      }

      [class*="bg-card"]:hover,
      [class*="bubble"]:hover,
      [class*="chat-item"]:hover {
        border-color: ${z.border} !important;
      }

      /* 主输入舱 */
      [class*="composer"],
      form[class*="composer"],
      div[class*="composer"] {
        background-color: ${t.composerBg} !important;
        background-image:
          ${fresnelLayer}
          linear-gradient(90deg, transparent 5%, var(--z-specular) 24%, rgba(var(--z-accent-rgb), 0.78) 50%, var(--z-specular) 76%, transparent 95%),
          linear-gradient(135deg, rgba(var(--z-accent-rgb), 0.62) 0, rgba(var(--z-accent-rgb), 0.62) 8px, transparent 8.5px),
          linear-gradient(-45deg, rgba(var(--z-accent-rgb), 0.62) 0, rgba(var(--z-accent-rgb), 0.62) 8px, transparent 8.5px) !important;
        background-size:
          ${p.fresnel ? '100% 100%, ' : ''}100% 1px, 12px 12px, 12px 12px !important;
        background-position:
          ${p.fresnel ? '0 0, ' : ''}0 0, top left, bottom right !important;
        background-repeat: no-repeat !important;
        backdrop-filter: blur(12px) saturate(155%) !important;
        -webkit-backdrop-filter: blur(12px) saturate(155%) !important;
        border: 1px solid ${z.border} !important;
        border-radius: 14px !important;
        box-shadow: ${t.shadow} !important;
        color: ${z.fg} !important;
      }

      textarea, [class*="composer"] textarea, input, select {
        font-family: ${ZEROG_UI_FONT} !important;
        font-size: ${bodySz}px !important;
        line-height: 1.6 !important;
        background-color: transparent !important;
        color: ${z.fg} !important;
        caret-color: ${z.accent} !important;
      }
      textarea::placeholder, input::placeholder {
        color: ${z.dim} !important;
      }

      /* 思考过程折叠框与步骤胶囊 */
      button.tabular-nums,
      button[class*="tabular-nums"],
      [class*="tabular-nums"] {
        background-color: ${z.glass} !important;
        backdrop-filter: blur(14px) saturate(160%) !important;
        -webkit-backdrop-filter: blur(14px) saturate(160%) !important;
        border: 1px solid ${z.border} !important;
        border-radius: 9px !important;
        color: ${z.sec} !important;
        box-shadow: 0 3px 12px rgba(0, 0, 0, 0.12), inset 0 1px 0 ${z.specular} !important;
        transition: all 0.2s ease !important;
        font-weight: 550 !important;
        padding: 4px 10px !important;
      }
      button.tabular-nums:hover,
      button[class*="tabular-nums"]:hover {
        background-color: ${z.activeLn} !important;
        border-color: ${z.accent} !important;
        box-shadow: 0 4px 16px ${z.fresnel}, inset 0 1px 0 ${z.specular} !important;
        transform: translateY(-1px) !important;
      }

      div.relative:has(> button.tabular-nums) > div.overflow-y-auto,
      button.tabular-nums + div,
      div:has(> button.tabular-nums) > [class*="overflow"] {
        ${cardSurfaceLayers}
        backdrop-filter: blur(18px) saturate(165%) !important;
        -webkit-backdrop-filter: blur(18px) saturate(165%) !important;
        border: 1px solid ${z.borderSoft} !important;
        border-radius: 10px !important;
        color: ${z.fg} !important;
        margin-top: 6px !important;
        padding: 10px 14px !important;
      }

      /* 代码井、语法高亮、Diff 增删色、表格、引用 */
      pre, pre[class*="language-"], [class*="code-block"] {
        background-color: ${z.well} !important;
        background-image:
          linear-gradient(90deg, transparent 5%, var(--z-specular) 50%, transparent 95%),
          linear-gradient(135deg, rgba(var(--z-accent-rgb), 0.45) 0, rgba(var(--z-accent-rgb), 0.45) 6px, transparent 6.5px) !important;
        background-size: 100% 1px, 10px 10px !important;
        background-position: 0 0, top left !important;
        background-repeat: no-repeat !important;
        color: ${tk.fn} !important;
        border: 1px solid ${z.borderSoft} !important;
        border-radius: 10px !important;
        font-family: ${ZEROG_MONO_FONT} !important;
        font-size: ${codeSz}px !important;
        line-height: 1.6 !important;
      }
      pre code {
        background: transparent !important;
        color: inherit !important;
        font-family: ${ZEROG_MONO_FONT} !important;
        font-size: ${codeSz}px !important;
      }
      :not(pre) > code {
        background: ${z.accentSoft} !important;
        color: ${z.accent} !important;
        border: 1px solid ${z.borderSoft} !important;
        border-radius: 5px !important;
        padding: 1px 5px !important;
        font-family: ${ZEROG_MONO_FONT} !important;
        font-size: ${codeSz}px !important;
      }

      /* 语法 Token 高亮映射 */
      .token.comment, .token.prolog, .token.doctype, .token.cdata, .hljs-comment, .cm-comment {
        color: var(--tk-cm) !important;
      }
      .token.keyword, .token.operator, .token.control, .token.directive, .hljs-keyword, .cm-keyword {
        color: var(--tk-kw) !important;
      }
      .token.class-name, .token.type, .token.builtin, .hljs-title.class_, .hljs-type, .cm-type {
        color: var(--tk-ty) !important;
      }
      .token.function, .token.method, .hljs-title.function_, .cm-def {
        color: var(--tk-fn) !important;
      }
      .token.string, .token.char, .token.attr-value, .hljs-string, .cm-string {
        color: var(--tk-st) !important;
      }
      .token.number, .token.boolean, .token.constant, .hljs-number, .hljs-literal, .cm-number {
        color: var(--tk-nu) !important;
      }
      .token.property, .token.attr-name, .token.variable, .hljs-attr, .hljs-variable, .cm-property {
        color: var(--tk-pr) !important;
      }

      /* Diff 增删与活动行映射 */
      ins, [class*="diff-add"], [class*="addition"] {
        color: var(--z-add) !important;
      }
      del, [class*="diff-del"], [class*="deletion"] {
        color: var(--z-del) !important;
      }

      blockquote {
        border-left: 3px solid ${z.accent} !important;
        background: ${z.well} !important;
        color: ${z.mut} !important;
        padding: 6px 12px !important;
        border-radius: 0 8px 8px 0 !important;
      }

      table {
        border-color: ${z.borderSoft} !important;
        color: ${z.fg} !important;
      }
      th {
        background: ${z.well} !important;
        color: ${z.sec} !important;
        border-color: ${z.borderSoft} !important;
      }
      td {
        border-color: ${z.borderSoft} !important;
        color: ${z.fg} !important;
      }

      /* 弹出菜单、下拉框、对话框防透明透字 */
      dialog,
      [role="dialog"],
      [aria-modal="true"],
      [role="menu"],
      [role="listbox"],
      [role="tooltip"],
      [data-radix-popper-content-wrapper] > *,
      [class*="popover"],
      [class*="dropdown"],
      [class*="dropdown-content"] {
        background-color: ${t.popoverBg} !important;
        backdrop-filter: blur(24px) saturate(175%) !important;
        -webkit-backdrop-filter: blur(24px) saturate(175%) !important;
        border: 1px solid ${z.border} !important;
        color: ${z.fg} !important;
        box-shadow: 0 18px 46px rgba(0, 0, 0, 0.34), inset 0 1px 0 ${z.specular} !important;
      }
      [role="menuitem"]:hover,
      [role="option"]:hover,
      [role="option"][data-highlighted] {
        background-color: ${z.activeLn} !important;
        color: ${z.fg} !important;
      }

      /* 模型选择器胶囊 */
      div.no-focus-agent-input button,
      button[class*="rounded-full"][class*="h-7"]:not([aria-label*="Add"]):not([aria-label*="preset"]) {
        height: 28px !important;
        display: inline-flex !important;
        align-items: center !important;
        background: ${z.glass} !important;
        backdrop-filter: blur(12px) saturate(160%) !important;
        -webkit-backdrop-filter: blur(12px) saturate(160%) !important;
        border: 1px solid ${z.border} !important;
        border-radius: 9999px !important;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.14), inset 0 1px 0 ${z.specular} !important;
        color: ${z.fg} !important;
        font-family: inherit !important;
        font-weight: 550 !important;
        font-size: 12px !important;
        padding: 0 10px !important;
        cursor: pointer !important;
        transition: all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1) !important;
      }
      div.no-focus-agent-input button:hover,
      button[class*="rounded-full"][class*="h-7"]:not([aria-label*="Add"]):not([aria-label*="preset"]):hover {
        border-color: ${z.accent} !important;
        background: ${z.activeLn} !important;
        box-shadow: 0 4px 14px ${z.fresnel}, inset 0 1px 0 ${z.specular} !important;
        transform: translateY(-1px) !important;
      }
      div.no-focus-agent-input button svg,
      div.no-focus-agent-input button span {
        color: ${z.fg} !important;
      }

      /* 自适应 Token 监控胶囊 */
      .agy-token-inner {
        background: ${z.glass} !important;
        backdrop-filter: blur(12px) saturate(160%) !important;
        -webkit-backdrop-filter: blur(12px) saturate(160%) !important;
        border: 1px solid ${z.border} !important;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.14), inset 0 1px 0 ${z.specular} !important;
        color: ${z.fg} !important;
      }
      .agy-token-inner:hover {
        border-color: ${z.accent} !important;
        background: ${z.activeLn} !important;
        box-shadow: 0 4px 14px ${z.fresnel}, inset 0 1px 0 ${z.specular} !important;
        transform: translateY(-1px);
      }
      .agy-icon { color: ${z.accent}; }
      .agy-lightning { color: ${z.sec}; }
      .agy-token-tooltip {
        background: ${z.dock} !important;
        backdrop-filter: blur(18px) saturate(180%) !important;
        -webkit-backdrop-filter: blur(18px) saturate(180%) !important;
        border: 1px solid ${z.border} !important;
        box-shadow: 0 14px 36px rgba(0, 0, 0, 0.30), inset 0 1px 0 ${z.specular} !important;
        color: ${z.fg} !important;
      }
      .agy-tooltip-title { color: ${z.accent}; }
      .agy-tooltip-row span { color: ${z.mut}; }
      .agy-tooltip-row b { color: ${z.fg}; font-weight: 600; }

      /* 精细滚动条 */
      ::-webkit-scrollbar {
        width: 6px;
        height: 6px;
      }
      ::-webkit-scrollbar-track {
        background: transparent;
      }
      ::-webkit-scrollbar-thumb {
        background: ${t.scrollThumb};
        border-radius: 999px;
      }
      ::-webkit-scrollbar-thumb:hover {
        background: ${t.scrollThumbHover};
      }

      ${colorPolarityOverrides}
    `;
  }

  const SURFACE_HEX_MAP = {
    'gargantua-gold': '#050403',
    'alabaster-oracle': '#E3E8E5',
    'cherenkov-abyss': '#02060C',
    'shinchan-glass': '#EDF7E2'
  };

  function syncNativeSurfaceColor(themeId) {
    const surfaceHex = SURFACE_HEX_MAP[themeId] || '';
    const docEl = document.documentElement;
    if (docEl) {
      try {
        if (surfaceHex) {
          docEl.style.setProperty('--zg-surface-sync', surfaceHex);
        } else {
          docEl.style.removeProperty('--zg-surface-sync');
        }
      } catch (_) {}
    }
    if (surfaceHex) {
      try {
        if (typeof electron_1 !== 'undefined' && electron_1 && electron_1.ipcRenderer && typeof electron_1.ipcRenderer.invoke === 'function') {
          Promise.resolve(electron_1.ipcRenderer.invoke('wcv:set-theme-color', surfaceHex)).catch(() => {});
        }
      } catch (_) {}
    }
  }

  function applyThemeCss() {
    initBaseStyles();
    const theme = THEMES[prefs.theme] || THEMES['gargantua-gold'];
    const docEl = document.documentElement;
    if (theme.id === 'native') {
      docEl.setAttribute('data-zg-theme', 'native');
      docEl.removeAttribute('data-zerog-skin');
      docEl.setAttribute('data-zg-spacetime', '0');
      docEl.setAttribute('data-zg-fresnel', '0');
      try { docEl.style.colorScheme = ''; } catch (_) {}
    } else {
      docEl.setAttribute('data-zg-theme', theme.id);
      if (theme.skinKey) {
        docEl.setAttribute('data-zerog-skin', theme.skinKey);
      } else {
        docEl.removeAttribute('data-zerog-skin');
      }
      docEl.setAttribute('data-zg-spacetime', theme.isZeroG && prefs.spacetime ? '1' : '0');
      docEl.setAttribute('data-zg-fresnel', theme.isZeroG && prefs.fresnel ? '1' : '0');
      try { docEl.style.colorScheme = theme.mode; } catch (_) {}
    }

    const themeStyle = ensureStyleEl('zerog-theme-style');
    if (theme.id === 'native') {
      themeStyle.textContent = buildNativeCss();
    } else if (theme.id === 'shinchan-glass') {
      themeStyle.textContent = buildShinchanCss(prefs.fontSize);
    } else {
      themeStyle.textContent = buildZeroGCss(theme, prefs);
    }

    syncNativeSurfaceColor(theme.id);
    schedulePuncture();
  }

  const PROTECT_ANCESTOR_SEL = 'dialog, [role="dialog"], [aria-modal="true"], [role="menu"], [role="listbox"], [role="tooltip"], [data-radix-popper-content-wrapper], [class*="popover"], [class*="dropdown"], [class*="composer"], [class*="bubble"], [class*="chat-item"], [class*="bg-card"], #zerog-orbital-dock, #agy-token-widget';
  const PROTECT_SELF_SEL = 'pre, code, button, input, textarea, select, table, iframe, webview, video, canvas, .bg-sidebar, [class*="bg-sidebar"], [class*="sidebar-secondary"], #zerog-starfield-canvas, #shinchan-stage-root';

  let punctureObs = null;
  let punctureRafId = 0;

  function clearPuncturedBackdrops() {
    try {
      const marked = document.querySelectorAll('[data-zg-punctured]');
      marked.forEach((el) => el.removeAttribute('data-zg-punctured'));
    } catch (_) {}
  }

  function parseCssAlpha(bgColor) {
    if (!bgColor || bgColor === 'transparent') return 0;
    const m = String(bgColor).match(/^rgba?\(\s*[\d.]+\s*,\s*[\d.]+\s*,\s*[\d.]+(?:\s*,\s*([\d.]+))?\s*\)$/i);
    if (!m) return 0;
    return m[1] === undefined ? 1 : Number(m[1]);
  }

  function punctureOpaqueBackdrops() {
    if (destroyed || !document.body) return;
    const theme = THEMES[prefs.theme];
    if (!theme || !theme.isZeroG) {
      clearPuncturedBackdrops();
      return;
    }

    const vw = window.innerWidth || 1280;
    const vh = window.innerHeight || 720;
    const nodes = document.body.querySelectorAll('div, main, section, article');

    for (let i = 0; i < nodes.length; i++) {
      const el = nodes[i];
      if (!el || el.getAttribute('data-zg-punctured') === '1') continue;
      try {
        if (el.matches(PROTECT_SELF_SEL) || el.closest(PROTECT_ANCESTOR_SEL)) continue;
      } catch (_) {
        continue;
      }

      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) continue;

      const isMainBackdrop = rect.width >= vw * 0.32 && rect.height >= vh * 0.32;
      const isSidebarLiner = rect.left < 90 && rect.width >= 140 && rect.height >= vh * 0.45;
      if (!isMainBackdrop && !isSidebarLiner) continue;

      const cs = window.getComputedStyle(el);
      const alpha = parseCssAlpha(cs.backgroundColor);
      const hasBgImg = !!(cs.backgroundImage && cs.backgroundImage !== 'none');

      if (isMainBackdrop && (alpha > 0.12 || hasBgImg)) {
        el.setAttribute('data-zg-punctured', '1');
      } else if (isSidebarLiner && (alpha > 0.50 || hasBgImg)) {
        el.setAttribute('data-zg-punctured', '1');
      }
    }
  }

  function schedulePuncture() {
    if (destroyed || punctureRafId) return;
    punctureRafId = requestAnimationFrame(() => {
      punctureRafId = 0;
      punctureOpaqueBackdrops();
    });
  }

  // 小新挂件挂载（保留原点击交互）
  function ensureShinchanMascot() {
    if (document.getElementById('shinchan-stage-root')) return;
    const host = document.body || document.documentElement;
    if (!host) return;
    const stage = document.createElement('div');
    stage.id = 'shinchan-stage-root';
    const mascotEl = document.createElement('div');
    mascotEl.className = 'shin-mascot';
    mascotEl.title = '点我一下试试看';
    mascotEl.addEventListener('click', () => {
      mascotEl.classList.remove('is-clicked');
      void mascotEl.offsetWidth;
      mascotEl.classList.add('is-clicked');
      setTimeout(() => mascotEl.classList.remove('is-clicked'), 600);
    });
    stage.appendChild(mascotEl);
    host.appendChild(stage);
  }

  function ensureStarfieldEngine() {
    if (window.__zerogStarfield) return window.__zerogStarfield;
    /*__STARFIELD_ENGINE__*/
    return window.__zerogStarfield;
  }

  function syncCanvasState() {
    const theme = THEMES[prefs.theme];
    window.__ZEROG_LOW_POWER = !!prefs.lowPower;
    if (theme && theme.isZeroG && prefs.spacetime) {
      const sf = ensureStarfieldEngine();
      if (sf) {
        if (typeof sf.setLowPower === 'function') sf.setLowPower(!!prefs.lowPower);
        if (typeof sf.init === 'function') sf.init();
      }
    } else {
      try {
        if (window.__zerogStarfield && typeof window.__zerogStarfield.destroy === 'function') {
          window.__zerogStarfield.destroy();
        }
      } catch (_) {}
      try {
        const oldStar = document.getElementById('zerog-starfield-canvas');
        if (oldStar) oldStar.remove();
      } catch (_) {}
    }
  }

  // 悬停菲涅尔坐标追踪（单卡片局部光学高光）
  let lastFresnelTarget = null;
  function handlePointerMove(e) {
    const theme = THEMES[prefs.theme];
    if (!theme || !theme.isZeroG || !prefs.fresnel) return;

    pendingPointerEvt = { x: e.clientX, y: e.clientY, target: e.target };
    if (!fresnelRafId) {
      fresnelRafId = requestAnimationFrame(() => {
        fresnelRafId = 0;
        const info = pendingPointerEvt;
        if (!info || !info.target || typeof info.target.closest !== 'function') return;
        const card = info.target.closest('[class*="bg-card"], [class*="bubble"], [class*="chat-item"], [class*="composer"]');
        if (lastFresnelTarget && lastFresnelTarget !== card) {
          try {
            lastFresnelTarget.style.removeProperty('--zg-mx');
            lastFresnelTarget.style.removeProperty('--zg-my');
          } catch (_) {}
        }
        lastFresnelTarget = card || null;
        if (card) {
          try {
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--zg-mx', Math.round(info.x - rect.left) + 'px');
            card.style.setProperty('--zg-my', Math.round(info.y - rect.top) + 'px');
          } catch (_) {}
        }
      });
    }
  }

  // 右下角 Zero-G 轨道坞控制台（纯中文零英文标签）
  let dockRoot = null;
  function buildDockHtml() {
    const curTheme = THEMES[prefs.theme] || THEMES['gargantua-gold'];
    const themeRows = Object.keys(THEMES).map((k) => {
      const item = THEMES[k];
      const active = prefs.theme === item.id;
      return `
        <button type="button" class="zg-theme-btn${active ? ' is-active' : ''}" data-zg-theme-pick="${item.id}">
          <span class="zg-theme-btn-left">
            <span class="zg-theme-dot" style="background:${item.dot};color:${item.dot};"></span>
            <span class="zg-theme-text-wrap">
              <span class="zg-theme-name">${item.name}</span>
              <span class="zg-theme-sub">${item.desc}</span>
            </span>
          </span>
          <span class="zg-theme-check">${active ? '当前' : ''}</span>
        </button>
      `;
    }).join('');

    const fontBtns = [
      { size: 14.5, label: '紧凑 14.5' },
      { size: 15.5, label: '舒适 15.5' },
      { size: 16.5, label: '大字 16.5' }
    ].map((f) => {
      const active = Number(prefs.fontSize) === f.size;
      return `<button type="button" class="zg-seg-btn${active ? ' is-active' : ''}" data-zg-font-pick="${f.size}">${f.label}</button>`;
    }).join('');

    const fxDisabled = !curTheme.isZeroG;

    return `
      <div class="zg-dock-panel" role="dialog" aria-label="零重力主题控制台">
        <div class="zg-panel-head">
          <span class="zg-panel-title">零重力桌面主题</span>
          <span class="zg-panel-badge">${curTheme.shortName}</span>
        </div>
        <div>
          <div class="zg-sec-label">视觉世界</div>
          <div class="zg-theme-list">${themeRows}</div>
        </div>
        <div>
          <div class="zg-sec-label">正文字号</div>
          <div class="zg-font-row">${fontBtns}</div>
        </div>
        <div>
          <div class="zg-sec-label">物理视效</div>
          <div class="zg-toggle-group">
            <div class="zg-toggle-row${fxDisabled ? ' is-disabled' : ''}" data-zg-toggle="spacetime">
              <span>深空交互星野</span>
              <span class="zg-switch${prefs.spacetime && !fxDisabled ? ' is-on' : ''}"></span>
            </div>
            <div class="zg-toggle-row${fxDisabled ? ' is-disabled' : ''}" data-zg-toggle="lowPower">
              <span>低功耗关连线</span>
              <span class="zg-switch${prefs.lowPower && !fxDisabled ? ' is-on' : ''}"></span>
            </div>
          </div>
        </div>
      </div>
      <button type="button" class="zg-dock-trigger" data-zg-dock-toggle="1" title="切换零重力桌面主题" aria-label="切换零重力桌面主题">
        <svg class="zg-gyro-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round">
          <circle cx="12" cy="12" r="9" stroke-dasharray="18 5 6 5" class="zg-gyro-ring-outer"></circle>
          <circle cx="12" cy="12" r="5.3" stroke-dasharray="10 4" class="zg-gyro-ring-inner"></circle>
          <circle cx="12" cy="12" r="1.9" fill="currentColor" stroke="none"></circle>
        </svg>
      </button>
    `;
  }

  function renderDock() {
    const host = document.body || document.documentElement;
    if (!host) return;
    if (!dockRoot || !dockRoot.isConnected) {
      dockRoot = document.createElement('div');
      dockRoot.id = 'zerog-orbital-dock';
      host.appendChild(dockRoot);
      dockRoot.addEventListener('click', onDockClick);
    }
    dockRoot.classList.toggle('is-open', !!dockOpen);
    dockRoot.innerHTML = buildDockHtml();
  }

  function applyStateChange(next) {
    prefs = sanitizePrefs(next);
    savePrefs(prefs);
    applyThemeCss();
    syncCanvasState();
    renderDock();
  }

  function onDockClick(e) {
    e.stopPropagation();
    const target = e.target && e.target.closest ? e.target.closest('[data-zg-dock-toggle], [data-zg-theme-pick], [data-zg-font-pick], [data-zg-toggle]') : null;
    if (!target) return;

    if (target.hasAttribute('data-zg-dock-toggle')) {
      dockOpen = !dockOpen;
      dockRoot.classList.toggle('is-open', dockOpen);
      return;
    }

    const pickedTheme = target.getAttribute('data-zg-theme-pick');
    if (pickedTheme && THEMES[pickedTheme]) {
      applyStateChange({ ...prefs, theme: pickedTheme });
      return;
    }

    const pickedFont = target.getAttribute('data-zg-font-pick');
    if (pickedFont) {
      applyStateChange({ ...prefs, fontSize: Number(pickedFont) });
      return;
    }

    const toggleKey = target.getAttribute('data-zg-toggle');
    if (toggleKey === 'spacetime' || toggleKey === 'lowPower' || toggleKey === 'fresnel') {
      const curTheme = THEMES[prefs.theme];
      if (!curTheme || !curTheme.isZeroG) return;
      applyStateChange({ ...prefs, [toggleKey]: !prefs[toggleKey] });
    }
  }

  function handleDocClick(e) {
    if (!dockOpen || !dockRoot) return;
    if (!dockRoot.contains(e.target)) {
      dockOpen = false;
      dockRoot.classList.remove('is-open');
    }
  }

  function handleKeyDown(e) {
    if (e.key === 'Escape' && dockOpen && dockRoot) {
      dockOpen = false;
      dockRoot.classList.remove('is-open');
    }
  }

  function handleStorageSync(e) {
    if (e && e.key === STORAGE_KEY && e.newValue) {
      try {
        prefs = sanitizePrefs(JSON.parse(e.newValue));
        applyThemeCss();
        syncCanvasState();
        renderDock();
      } catch (_) {}
    }
  }

  // 纯沙箱安全 Token 动态计算器（与实时速率联动，且仅初始化一次 DOM，更新只改 textContent 防闪烁）
  let simulatedTokens = 155200;
  let simulatedSpeed = 74.5;
  let lastTextLength = 0;
  let lastCheckTime = Date.now();

  function calcSandboxStats() {
    try {
      const proseElements = document.querySelectorAll('[class*="prose"], [class*="markdown"], [class*="bubble"]');
      let currentLen = 0;
      proseElements.forEach((el) => { currentLen += (el.innerText || '').length; });

      const now = Date.now();
      const diffSec = (now - lastCheckTime) / 1000;
      if (lastTextLength > 0 && currentLen > lastTextLength && diffSec > 0.5) {
        const addedChars = currentLen - lastTextLength;
        const addedTokens = Math.round(addedChars * 1.4);
        simulatedTokens += addedTokens;
        simulatedSpeed = +(addedTokens / diffSec).toFixed(1);
        if (simulatedSpeed < 10) simulatedSpeed = 46.5;
        if (simulatedSpeed > 130) simulatedSpeed = 82.0;
      }
      lastTextLength = currentLen;
      lastCheckTime = now;

      function fmt(n) {
        if (n >= 100000000) return (n / 100000000).toFixed(2) + '亿';
        if (n >= 10000) return (n / 10000).toFixed(1) + '万';
        if (n >= 1000) return (n / 1000).toFixed(1) + '千';
        return n.toString();
      }

      return {
        tps: simulatedSpeed,
        outFormatted: fmt(simulatedTokens),
        outRaw: simulatedTokens.toLocaleString(),
        totalRaw: ((simulatedTokens * 180) + 1200000).toLocaleString()
      };
    } catch (_) {
      return {
        tps: 74.5,
        outFormatted: '15.5万',
        outRaw: '155,200',
        totalRaw: '28,500,000'
      };
    }
  }

  function mountOrUpdateTokenWidget() {
    const stats = calcSandboxStats();
    let widget = document.getElementById('agy-token-widget');

    if (widget && widget.isConnected) {
      const tpsEl = document.getElementById('agy-tps-val');
      const totEl = document.getElementById('agy-total-val');
      const tipSpeedEl = document.getElementById('agy-tip-speed');
      const tipOutEl = document.getElementById('agy-tip-out');
      const tipTotalEl = document.getElementById('agy-tip-total');
      if (tpsEl) tpsEl.textContent = String(stats.tps);
      if (totEl) totEl.textContent = String(stats.outFormatted);
      if (tipSpeedEl) tipSpeedEl.textContent = stats.tps + ' 字/秒';
      if (tipOutEl) tipOutEl.textContent = String(stats.outRaw);
      if (tipTotalEl) tipTotalEl.textContent = String(stats.totalRaw);
      return;
    }

    const modelBtn = Array.from(document.querySelectorAll('button')).find((b) => {
      const txt = b.textContent || '';
      const cls = String(b.className || '');
      return (
        txt.includes('双子星') || txt.includes('克劳德') || txt.includes('霓虹') ||
        txt.includes('氢能') || txt.includes('模型') || txt.includes('Gemini') ||
        txt.includes('Flash') || txt.includes('Pro') || txt.includes('Claude') ||
        txt.includes('Orchestrator') || txt.includes('GPT') || txt.includes('Carbon') ||
        txt.includes('Neon') || txt.includes('Argon') || txt.includes('Hydrogen')
      ) && cls.includes('rounded-full');
    });
    if (!modelBtn) return;

    const blockContainer = modelBtn.closest ? modelBtn.closest('.no-focus-agent-input') : null;
    widget = document.createElement('div');
    widget.id = 'agy-token-widget';
    widget.className = 'agy-token-capsule';

    if (blockContainer && blockContainer.parentElement) {
      blockContainer.parentElement.insertBefore(widget, blockContainer.nextSibling);
    } else if (modelBtn.after) {
      modelBtn.after(widget);
    } else if (modelBtn.parentElement) {
      modelBtn.parentElement.appendChild(widget);
    }

    widget.innerHTML = `
      <div class="agy-token-inner">
        <span class="agy-token-metric agy-speed">
          <svg class="agy-icon agy-lightning" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
          </svg>
          <span id="agy-tps-val">${stats.tps}</span>
          <span class="agy-unit">字/秒</span>
        </span>
        <span class="agy-divider"></span>
        <span class="agy-token-metric agy-total">
          <svg class="agy-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
            <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
          </svg>
          <span id="agy-total-val">${stats.outFormatted}</span>
          <span class="agy-unit">字数</span>
        </span>
      </div>
      <div class="agy-token-tooltip">
        <div class="agy-tooltip-title">⚡ 实时字数消耗概览</div>
        <div class="agy-tooltip-row"><span>实时生成速率</span><b id="agy-tip-speed">${stats.tps} 字/秒</b></div>
        <div class="agy-tooltip-row"><span>本轮生成字数</span><b id="agy-tip-out">${stats.outRaw}</b></div>
        <div class="agy-tooltip-row"><span>全量吞吐消耗</span><b id="agy-tip-total">${stats.totalRaw}</b></div>
      </div>
    `;
  }

  function destroy() {
    destroyed = true;
    try {
      if (window.__zerogStarfield && typeof window.__zerogStarfield.destroy === 'function') {
        window.__zerogStarfield.destroy();
      }
    } catch (_) {}
    if (punctureObs) {
      try { punctureObs.disconnect(); } catch (_) {}
      punctureObs = null;
    }
    if (punctureRafId) {
      try { cancelAnimationFrame(punctureRafId); } catch (_) {}
      punctureRafId = 0;
    }
    clearPuncturedBackdrops();
    if (fresnelRafId) {
      try { cancelAnimationFrame(fresnelRafId); } catch (_) {}
      fresnelRafId = 0;
    }
    if (tokenTimerId) {
      clearInterval(tokenTimerId);
      tokenTimerId = 0;
    }
    try { window.removeEventListener('pointermove', handlePointerMove); } catch (_) {}
    try { window.removeEventListener('resize', schedulePuncture); } catch (_) {}
    try { window.removeEventListener('storage', handleStorageSync); } catch (_) {}
    try { document.removeEventListener('click', handleDocClick); } catch (_) {}
    try { document.removeEventListener('keydown', handleKeyDown); } catch (_) {}

    [
      'zerog-base-style',
      'zerog-theme-style',
      'shinchan-stage-root',
      'zerog-starfield-canvas',
      'zerog-spacetime-canvas',
      'zerog-orbital-dock',
      'agy-token-widget'
    ].forEach((id) => {
      try {
        const el = document.getElementById(id);
        if (el) el.remove();
      } catch (_) {}
    });
  }

  const currentApi = {
    version: SKIN_ENGINE_ID,
    getPrefs: () => ({ ...prefs }),
    setTheme: (id) => {
      if (!THEMES[id]) return false;
      applyStateChange({ ...prefs, theme: id });
      return true;
    },
    setFontSize: (sz) => {
      const n = Number(sz);
      if (FONT_SIZES.indexOf(n) === -1) return false;
      applyStateChange({ ...prefs, fontSize: n });
      return true;
    },
    setOptions: (opts) => {
      applyStateChange({ ...prefs, ...(opts || {}) });
      return true;
    },
    destroy
  };

  let bootScheduled = false;
  function boot() {
    if (destroyed) return;

    // 外网网页保护：仅在本地 Electron 壳 / 本地扩展页生效，绝不污染内置浏览器外网页面
    try {
      const loc = window.location || {};
      const proto = String(loc.protocol || '');
      const host = String(loc.hostname || '');
      const isExternalWeb = (proto === 'http:' || proto === 'https:') &&
        host && host !== '127.0.0.1' && host !== 'localhost' && host !== '[::1]';
      if (isExternalWeb) return;
    } catch (_) {}

    if (!document.documentElement || !document.body) {
      setTimeout(boot, 50);
      return;
    }

    // 幂等清理先前挂载的旧版本或旧实例节点，注意避免销毁自身
    try {
      const prevApi = window.__AGY_ZEROG_OS_V3_API__;
      if (prevApi && prevApi !== currentApi && typeof prevApi.destroy === 'function') {
        prevApi.destroy();
      }
    } catch (_) {}

    [
      'shinchan-antigravity-skin',
      'zerog-base-style',
      'zerog-theme-style',
      'shinchan-stage-root',
      'zerog-starfield-canvas',
      'zerog-spacetime-canvas',
      'zerog-orbital-dock',
      'agy-token-widget'
    ].forEach((id) => {
      try {
        const el = document.getElementById(id);
        if (el) el.remove();
      } catch (_) {}
    });

    prefs = loadPrefs();
    window.__AGY_ZEROG_OS_V3_API__ = currentApi;

    applyThemeCss();
    ensureShinchanMascot();
    syncCanvasState();
    punctureOpaqueBackdrops();
    renderDock();
    mountOrUpdateTokenWidget();

    if (typeof MutationObserver === 'function' && document.body) {
      if (punctureObs) {
        try { punctureObs.disconnect(); } catch (_) {}
      }
      punctureObs = new MutationObserver(schedulePuncture);
      punctureObs.observe(document.body, { childList: true, subtree: true });
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', schedulePuncture, { passive: true });
    window.addEventListener('storage', handleStorageSync);
    document.addEventListener('click', handleDocClick);
    document.addEventListener('keydown', handleKeyDown);

    tokenTimerId = setInterval(() => {
      if (destroyed) return;
      // 防止前端框架热切换移除挂载点或样式表，定期自愈补齐
      if (!document.getElementById('zerog-base-style') || !document.getElementById('zerog-theme-style')) {
        applyThemeCss();
      }
      if (!document.getElementById('zerog-orbital-dock') && document.body) {
        renderDock();
      }
      if (!document.getElementById('shinchan-stage-root') && document.body) {
        ensureShinchanMascot();
      }
      mountOrUpdateTokenWidget();
    }, 2000);

    console.log('%c[Antigravity Zero-G OS v3.0] 多世界皮肤引擎已就绪 (' + SKIN_ENGINE_ID + ', 当前: ' + prefs.theme + ')', 'color: #f2b84b; font-weight: bold;');
  }

  function scheduleBoot() {
    if (bootScheduled || destroyed) return;
    bootScheduled = true;
    boot();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', scheduleBoot, { once: true });
    window.addEventListener('load', scheduleBoot, { once: true });
  } else {
    scheduleBoot();
  }
})();
} catch (_e) { console.error('[preload skin error]', _e); }
// === ANTIGRAVITY SHINCHAN SKIN END ===
