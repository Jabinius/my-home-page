/* ===========================================================
   起始页 · 逻辑
   纯前端、零依赖，所有配置保存在 localStorage
   =========================================================== */
(() => {
  'use strict';

  /* ---------- 常量 ---------- */

  const STORE_KEY = 'startpage.v1';
  const root = document.documentElement;

  // 内置搜索引擎。首页实际显示哪些、什么顺序，由 state.enabled 决定
  const ENGINES = [
    { id: 'google',  name: 'Google',  icon: 'G',  url: 'https://www.google.com/search?q=%s',                       prefix: ['g'] },
    { id: 'bing',    name: 'Bing',    icon: 'B',  url: 'https://www.bing.com/search?q=%s',                         prefix: ['b'] },
    { id: 'baidu',   name: '百度',    icon: '百', url: 'https://www.baidu.com/s?wd=%s',                             prefix: ['bd'] },
    { id: 'youtube', name: 'YouTube', icon: 'Y',  url: 'https://www.youtube.com/results?search_query=%s',           prefix: ['y'] },
    { id: 'pixiv',   name: 'Pixiv',   icon: 'P',  url: 'https://www.pixiv.net/search.php?s_mode=s_tag&word=%s',    prefix: ['p'] },
    { id: 'zhihu',   name: '知乎',    icon: '知', url: 'https://www.zhihu.com/search?type=content&q=%s',           prefix: ['z'] },
    { id: 'bilibili',name: '哔哩哔哩',icon: '哔', url: 'https://search.bilibili.com/all?keyword=%s',              prefix: ['bi'] },
    { id: 'github',  name: 'GitHub',  icon: 'GH', url: 'https://github.com/search?q=%s',                           prefix: ['gh'] },
    { id: 'juejin',  name: '掘金',    icon: '掘', url: 'https://juejin.cn/search?query=%s',                        prefix: ['jj'] },
    { id: 'taobao',  name: '淘宝',    icon: '淘', url: 'https://s.taobao.com/search?q=%s',                          prefix: ['tb'] },
    { id: 'twitter', name: 'X',       icon: 'X',  url: 'https://twitter.com/search?q=%s',                          prefix: ['x'] },
    { id: 'wiki',    name: 'Wiki',    icon: 'W',  url: 'https://zh.wikipedia.org/wiki/Special:Search?search=%s',   prefix: ['w'] }
  ];

  // 首页默认摆出来的引擎
  const DEFAULT_ENABLED = ['google', 'bing', 'baidu', 'youtube', 'pixiv', 'zhihu', 'bilibili', 'github', 'juejin'];

  const PRESETS = [
    { id: 'aurora',
      label: '极光',
      css: 'radial-gradient(1100px 780px at 12% 6%, rgba(56,96,220,.45), transparent 62%),' +
           'radial-gradient(900px 700px at 88% 14%, rgba(124,58,237,.38), transparent 60%),' +
           'radial-gradient(1000px 900px at 50% 112%, rgba(14,165,233,.34), transparent 62%),' +
           'linear-gradient(160deg,#070a12 0%,#0d1424 55%,#06080f 100%)' },
    { id: 'dusk',
      label: '暮色',
      css: 'radial-gradient(900px 700px at 78% 8%, rgba(244,114,182,.35), transparent 60%),' +
           'radial-gradient(1100px 800px at 12% 24%, rgba(251,146,60,.28), transparent 62%),' +
           'radial-gradient(900px 900px at 50% 108%, rgba(88,28,135,.5), transparent 62%),' +
           'linear-gradient(165deg,#120a12 0%,#1b0f1c 55%,#0a060c 100%)' },
    { id: 'forest',
      label: '深林',
      css: 'radial-gradient(1000px 760px at 20% 10%, rgba(16,185,129,.32), transparent 62%),' +
           'radial-gradient(900px 700px at 84% 22%, rgba(59,130,246,.22), transparent 60%),' +
           'radial-gradient(1000px 900px at 50% 112%, rgba(6,78,59,.75), transparent 62%),' +
           'linear-gradient(160deg,#050d0b 0%,#0a1714 55%,#04080a 100%)' },
    { id: 'ember',
      label: '赤霞',
      css: 'radial-gradient(1000px 740px at 16% 8%, rgba(239,68,68,.36), transparent 60%),' +
           'radial-gradient(900px 700px at 86% 18%, rgba(234,179,8,.2), transparent 60%),' +
           'radial-gradient(1000px 900px at 50% 110%, rgba(120,53,15,.55), transparent 62%),' +
           'linear-gradient(160deg,#0d0705 0%,#1a0d08 55%,#080505 100%)' },
    { id: 'graphite',
      label: '石墨',
      css: 'radial-gradient(1000px 700px at 50% -10%, rgba(148,163,184,.16), transparent 62%),' +
           'linear-gradient(170deg,#0b0d11 0%,#12151b 60%,#080a0d 100%)' },
    { id: 'ice',
      label: '海盐',
      css: 'radial-gradient(1000px 760px at 14% 4%, rgba(96,165,250,.55), transparent 62%),' +
           'radial-gradient(900px 700px at 88% 16%, rgba(165,180,252,.5), transparent 60%),' +
           'radial-gradient(1000px 900px at 50% 110%, rgba(125,211,252,.45), transparent 62%),' +
           'linear-gradient(160deg,#eef4ff 0%,#dfeaff 55%,#f2f6ff 100%)' },
    { id: 'sakura',
      label: '樱',
      css: 'radial-gradient(1000px 760px at 16% 6%, rgba(251,207,232,.85), transparent 62%),' +
           'radial-gradient(900px 700px at 86% 18%, rgba(196,181,253,.6), transparent 60%),' +
           'radial-gradient(1000px 900px at 50% 110%, rgba(254,215,170,.6), transparent 62%),' +
           'linear-gradient(160deg,#fff5f8 0%,#fdeaf3 55%,#fbf1f9 100%)' },
    { id: 'mint',
      label: '薄荷',
      css: 'radial-gradient(1000px 760px at 14% 6%, rgba(167,243,208,.9), transparent 62%),' +
           'radial-gradient(900px 700px at 86% 16%, rgba(191,219,254,.75), transparent 60%),' +
           'radial-gradient(1000px 900px at 50% 112%, rgba(253,230,138,.5), transparent 62%),' +
           'linear-gradient(160deg,#f4fdf9 0%,#eafaf3 55%,#f1fbf7 100%)' }
  ];

  const LIGHT_BG = new Set(['ice', 'sakura', 'mint']);

  // 站点库：按分类组织的可选站点，供「添加」面板挑选
  const SITE_LIBRARY = [
    { id: 'ai', name: 'AI 工具', sites: [
      { name: 'ChatGPT',      url: 'https://chatgpt.com',        icon: 'AI' },
      { name: 'Claude',       url: 'https://claude.ai',          icon: 'C' },
      { name: 'Hugging Face', url: 'https://huggingface.co',     icon: 'HF' },
      { name: 'DeepSeek',     url: 'https://chat.deepseek.com',  icon: 'DS' },
      { name: 'Gemini',       url: 'https://gemini.google.com',  icon: 'G' },
      { name: 'Perplexity',   url: 'https://www.perplexity.ai',  icon: 'P' }
    ] },
    { id: 'dev', name: '开发', sites: [
      { name: 'GitHub',         url: 'https://github.com',            icon: 'GH' },
      { name: 'GitLab',         url: 'https://gitlab.com',            icon: 'GL' },
      { name: 'Gitee',          url: 'https://gitee.com',             icon: 'G' },
      { name: 'Stack Overflow', url: 'https://stackoverflow.com',     icon: 'SO' },
      { name: 'MDN',            url: 'https://developer.mozilla.org', icon: 'M' },
      { name: 'npm',            url: 'https://www.npmjs.com',         icon: 'N' }
    ] },
    { id: 'community', name: '社区', sites: [
      { name: '知乎',   url: 'https://www.zhihu.com',       icon: '知' },
      { name: '掘金',   url: 'https://juejin.cn',           icon: '掘' },
      { name: 'V2EX',   url: 'https://www.v2ex.com',        icon: 'V' },
      { name: '微博',   url: 'https://weibo.com',           icon: '微' },
      { name: '豆瓣',   url: 'https://www.douban.com',      icon: '豆' },
      { name: '小红书', url: 'https://www.xiaohongshu.com', icon: '小' }
    ] },
    { id: 'media', name: '影音', sites: [
      { name: 'YouTube',  url: 'https://www.youtube.com',  icon: '▶' },
      { name: '哔哩哔哩', url: 'https://www.bilibili.com', icon: '哔' },
      { name: 'Netflix',  url: 'https://www.netflix.com',  icon: 'N' },
      { name: 'Spotify',  url: 'https://open.spotify.com', icon: 'S' },
      { name: 'Pixiv',    url: 'https://www.pixiv.net',    icon: 'P' },
      { name: 'Twitch',   url: 'https://www.twitch.tv',    icon: 'T' }
    ] },
    { id: 'tools', name: '效率', sites: [
      { name: '飞书',        url: 'https://www.feishu.cn',       icon: '飞' },
      { name: 'Notion',      url: 'https://www.notion.so',       icon: 'N' },
      { name: 'Figma',       url: 'https://www.figma.com',       icon: 'F' },
      { name: 'Google 文档', url: 'https://docs.google.com',     icon: 'D' },
      { name: 'Google 日历', url: 'https://calendar.google.com', icon: '日' },
      { name: 'Linear',      url: 'https://linear.app',          icon: 'L' }
    ] },
    { id: 'cloud', name: '云计算', sites: [
      { name: '阿里云',       url: 'https://www.aliyun.com',        icon: '阿' },
      { name: '腾讯云',       url: 'https://cloud.tencent.com',     icon: '腾' },
      { name: 'AWS',          url: 'https://aws.amazon.com',        icon: 'AWS' },
      { name: 'Azure',        url: 'https://azure.microsoft.com',   icon: 'Az' },
      { name: 'Google Cloud', url: 'https://cloud.google.com',      icon: 'GC' },
      { name: 'Cloudflare',   url: 'https://dash.cloudflare.com',   icon: 'CF' },
      { name: '华为云',       url: 'https://www.huaweicloud.com',   icon: '华' }
    ] },
    { id: 'shopping', name: '购物', sites: [
      { name: '淘宝',   url: 'https://www.taobao.com', icon: '淘' },
      { name: '京东',   url: 'https://www.jd.com',     icon: 'JD' },
      { name: '支付宝', url: 'https://www.alipay.com', icon: '支' },
      { name: 'PayPal', url: 'https://www.paypal.com', icon: 'PP' }
    ] }
  ];

  // 首次打开首页摆出来的书签
  const DEFAULT_BOOKMARKS = [
    { name: 'Google',   url: 'https://www.google.com',      icon: 'G' },
    { name: '哔哩哔哩', url: 'https://www.bilibili.com',    icon: '哔' },
    { name: '知乎',     url: 'https://www.zhihu.com',       icon: '知' },
    { name: 'GitHub',   url: 'https://github.com',          icon: 'GH' },
    { name: 'YouTube',  url: 'https://www.youtube.com',     icon: '▶' },
    { name: '微博',     url: 'https://weibo.com',           icon: '微' },
    { name: '豆瓣',     url: 'https://www.douban.com',      icon: '豆' },
    { name: '掘金',     url: 'https://juejin.cn',           icon: '掘' },
    { name: '飞书',     url: 'https://www.feishu.cn',       icon: '飞' },
    { name: '小红书',   url: 'https://www.xiaohongshu.com', icon: '小' },
    { name: '淘宝',     url: 'https://www.taobao.com',      icon: '淘' },
    { name: 'ChatGPT',  url: 'https://chatgpt.com',         icon: 'AI' }
  ];

  const DEFAULTS = {
    theme: null,                 // null = 跟随系统
    engine: 'google',
    bg: { type: 'preset', id: 'aurora' },
    bookmarks: DEFAULT_BOOKMARKS,
    enabled: DEFAULT_ENABLED,    // 首页显示的引擎（顺序即展示顺序）
    custom: []                   // 用户自定义的引擎
  };

  /* ---------- 状态存取 ---------- */

  let state = load();

  /** 内置 + 自定义，全量 */
  function allEngines() {
    return [...ENGINES, ...(state.custom || [])];
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return structuredClone(DEFAULTS);
      const parsed = JSON.parse(raw);

      const custom = Array.isArray(parsed.custom)
        ? parsed.custom.filter(c => c && c.id && c.name && c.url)
        : [];

      const known = new Set([...ENGINES, ...custom].map(e => e.id));
      const enabled = Array.isArray(parsed.enabled) && parsed.enabled.length
        ? parsed.enabled.filter(id => known.has(id))
        : DEFAULTS.enabled.slice();

      return {
        theme: parsed.theme ?? DEFAULTS.theme,
        engine: known.has(parsed.engine) ? parsed.engine : (enabled[0] || DEFAULTS.engine),
        bg: parsed.bg && (parsed.bg.type === 'image' || PRESETS.some(p => p.id === parsed.bg.id))
              ? parsed.bg : DEFAULTS.bg,
        bookmarks: Array.isArray(parsed.bookmarks) && parsed.bookmarks.length
              ? parsed.bookmarks.filter(b => b && b.name && b.url)
              : DEFAULT_BOOKMARKS.map(b => ({ ...b })),
        enabled: enabled.length ? enabled : DEFAULTS.enabled.slice(),
        custom
      };
    } catch {
      return structuredClone(DEFAULTS);
    }
  }

  function save() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
      return true;
    } catch (err) {
      console.warn('保存失败：', err);
      return false;
    }
  }

  /* ---------- 工具 ---------- */

  const $ = (sel, ctx = document) => ctx.querySelector(sel);

  // 统一色板：避免随机 hue 造成的杂色，同时保证不同站点颜色可区分
  const PALETTE = [
    ['#5b8cff', '#3d5ffa'],  // 蓝
    ['#8b7bff', '#5b34d6'],  // 紫
    ['#2fc0d8', '#0b8ea6'],  // 青
    ['#4fd1a5', '#149e75'],  // 翠
    ['#ff8a65', '#e0532c'],  // 珊瑚
    ['#ffa94d', '#e07814'],  // 琥珀
    ['#f783ac', '#cf3573'],  // 粉
    ['#63a4ff', '#2a6bd6'],  // 天蓝
    ['#a78bfa', '#7040d8'],  // 靛紫
    ['#38d9a9', '#0ca678'],  // 薄荷
    ['#ffc244', '#dd8a00'],  // 金
    ['#8b95a5', '#586170']   // 石墨
  ];

  function hashHue(str) {
    let h = 0;
    for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) % 100003;
    return h;
  }

  function tileStyle(seed) {
    const [a, b] = PALETTE[hashHue(seed) % PALETTE.length];
    return `linear-gradient(145deg, ${a}, ${b})`;
  }

  function initialOf(name) {
    const s = name.trim();
    // 英文取首字母大写，中文取首字
    if (/^[a-zA-Z]/.test(s)) return s[0].toUpperCase();
    return s[0] || '?';
  }

  function normalizeUrl(input) {
    let u = input.trim();
    if (!u) return '';
    if (/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(u)) return u;
    if (/^(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/.test(u)) return 'http://' + u;
    if (/^[^\s]+\.[^\s]{2,}(\/|$|\?|#)/.test(u)) return 'https://' + u;
    return '';
  }

  /* ---------- 时钟 ---------- */

  const WEEK = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
  const LUNAR_DAY = ['', '初一','初二','初三','初四','初五','初六','初七','初八','初九','初十',
                     '十一','十二','十三','十四','十五','十六','十七','十八','十九','二十',
                     '廿一','廿二','廿三','廿四','廿五','廿六','廿七','廿八','廿九','三十'];

  function greetText(h) {
    if (h < 5)  return '夜深了';
    if (h < 9)  return '早上好';
    if (h < 12) return '上午好';
    if (h < 14) return '中午好';
    if (h < 18) return '下午好';
    if (h < 23) return '晚上好';
    return '夜深了';
  }

  let lunarCache = { key: '', text: '' };

  function lunarText(d) {
    const key = d.toDateString();
    if (lunarCache.key === key) return lunarCache.text;
    let text = '';
    try {
      const parts = new Intl.DateTimeFormat('zh-CN-u-ca-chinese', {
        month: 'long', day: 'numeric'
      }).formatToParts(d);
      const month = parts.find(p => p.type === 'month')?.value || '';
      const dayNum = parseInt(parts.find(p => p.type === 'day')?.value || '0', 10);
      if (month && dayNum) {
        text = month + (LUNAR_DAY[dayNum] || `${dayNum}日`);
      }
    } catch { /* 浏览器不支持时静默跳过 */ }
    lunarCache = { key, text };
    return text;
  }

  const elHHMM = $('#hhmm');
  const elSS = $('#ss');
  const elDate = $('#date');
  const elGreet = $('#greet');
  const elLunar = $('#lunar');

  let lastMin = -1;

  function tick() {
    const now = new Date();
    const h = now.getHours();
    const m = now.getMinutes();

    elHHMM.textContent = String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
    elSS.textContent = String(now.getSeconds()).padStart(2, '0');

    if (now.getMinutes() !== lastMin) {
      lastMin = now.getMinutes();
      elDate.textContent = `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日 ${WEEK[now.getDay()]}`;
      elGreet.textContent = greetText(h);
      elLunar.textContent = lunarText(now);
    }
  }

  /* ---------- 主题 ---------- */

  const ICON_SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.2 4.2l1.6 1.6M18.2 18.2l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.2 19.8l1.6-1.6M18.2 5.8l1.6-1.6"/></svg>';
  const ICON_MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.4A8.4 8.4 0 1 1 9.6 4a6.9 6.9 0 0 0 10.4 10.4z"/></svg>';

  const btnTheme = $('#btn-theme');

  function effectiveTheme() {
    if (state.theme) return state.theme;
    // 未手动指定时，主题跟随背景明暗（深色壁纸配深色文字会看不见）
    if (state.bg.type === 'image') return 'dark';
    return LIGHT_BG.has(state.bg.id) ? 'light' : 'dark';
  }

  function applyTheme() {
    const t = effectiveTheme();
    root.setAttribute('data-theme', t);
    btnTheme.innerHTML = t === 'light' ? ICON_MOON : ICON_SUN;
  }

  btnTheme.addEventListener('click', () => {
    state.theme = effectiveTheme() === 'light' ? 'dark' : 'light';
    save();
    applyTheme();
  });


  /* ---------- 背景 ---------- */

  function presetCss(id) {
    return (PRESETS.find(p => p.id === id) || PRESETS[0]).css;
  }

  const swatches = $('#swatches');
  PRESETS.forEach(p => {
    const b = document.createElement('button');
    b.className = 'swatch';
    b.type = 'button';
    b.title = p.label;
    b.dataset.id = p.id;
    b.style.backgroundImage = p.css;
    b.addEventListener('click', () => {
      state.bg = { type: 'preset', id: p.id };
      // 若用户没手动锁过主题，切背景时自动匹配明暗
      save();
      applyBackground();
      applyTheme();
    });
    swatches.appendChild(b);
  });

  function applyBackground() {
    if (state.bg.type === 'image') {
      root.style.setProperty('--bg-image',
        `linear-gradient(rgba(0,0,0,.12), rgba(0,0,0,.28)), url("${state.bg.data}")`);
    } else {
      root.style.setProperty('--bg-image', presetCss(state.bg.id));
    }
    [...swatches.children].forEach(el => {
      el.classList.toggle('active', state.bg.type === 'preset' && el.dataset.id === state.bg.id);
    });
  }

  /* ---------- 面板 ---------- */

  const panel = $('#panel');
  const btnBg = $('#btn-bg');

  function closePanel() {
    panel.classList.remove('open');
    btnBg.classList.remove('active');
  }

  btnBg.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = panel.classList.toggle('open');
    btnBg.classList.toggle('active', open);
  });

  document.addEventListener('click', (e) => {
    if (!panel.contains(e.target) && e.target !== btnBg) closePanel();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closePanel();
  });

  /* 上传本地图片 */
  const fileInput = $('#file-input');

  $('#btn-upload').addEventListener('click', () => fileInput.click());

  fileInput.addEventListener('change', async () => {
    const file = fileInput.files && fileInput.files[0];
    fileInput.value = '';
    if (!file) return;
    try {
      const data = await compressImage(file);
      const prev = state.bg;
      state.bg = { type: 'image', data };
      if (!save()) {
        state.bg = prev;
        applyBackground();
        throw new Error('存储空间不足');
      }
      applyBackground();
      applyTheme();
      closePanel();
    } catch (err) {
      console.warn(err);
      alert('图片没能保存：可能文件太大。换一张小一点的图片再试试。');
    }
  });

  function readAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(r.result);
      r.onerror = reject;
      r.readAsDataURL(file);
    });
  }

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
  }

  async function compressImage(file) {
    const src = await readAsDataUrl(file);
    const img = await loadImage(src);
    const MAX = 2200;
    const scale = Math.min(1, MAX / Math.max(img.width, img.height));
    const w = Math.round(img.width * scale);
    const h = Math.round(img.height * scale);
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    canvas.getContext('2d').drawImage(img, 0, 0, w, h);

    const LIMIT = 2_400_000; // localStorage 单条安全上限（字符）
    for (const q of [0.85, 0.75, 0.65, 0.55, 0.45]) {
      const out = canvas.toDataURL('image/jpeg', q);
      if (out.length <= LIMIT) return out;
    }
    throw new Error('图片过大，无法存储');
  }

  /* ---------- 搜索引擎 ---------- */

  const enginesEl = $('#engines');

  let engineEditing = false;   // 引擎行是否处于编辑态
  let dragId = null;           // 正在拖动的引擎 id

  const GEAR_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
    '<circle cx="12" cy="12" r="3.2"/>' +
    '<path d="M19.4 14.4a1.6 1.6 0 0 0 .32 1.77l.06.06a1.94 1.94 0 1 1-2.75 2.75l-.06-.06a1.6 1.6 0 0 0-1.77-.32 1.6 1.6 0 0 0-.97 1.47V20a1.94 1.94 0 1 1-3.88 0v-.1a1.6 1.6 0 0 0-1.05-1.46 1.6 1.6 0 0 0-1.77.32l-.06.06a1.94 1.94 0 1 1-2.75-2.75l.06-.06a1.6 1.6 0 0 0 .32-1.77 1.6 1.6 0 0 0-1.47-.97H4a1.94 1.94 0 1 1 0-3.88h.1a1.6 1.6 0 0 0 1.46-1.05 1.6 1.6 0 0 0-.32-1.77l-.06-.06a1.94 1.94 0 1 1 2.75-2.75l.06.06a1.6 1.6 0 0 0 1.77.32H9.9a1.6 1.6 0 0 0 .97-1.47V4a1.94 1.94 0 1 1 3.88 0v.1a1.6 1.6 0 0 0 .97 1.47 1.6 1.6 0 0 0 1.77-.32l.06-.06a1.94 1.94 0 1 1 2.75 2.75l-.06.06a1.6 1.6 0 0 0-.32 1.77v.08a1.6 1.6 0 0 0 1.47.97H20a1.94 1.94 0 1 1 0 3.88h-.1a1.6 1.6 0 0 0-1.47.97z"/></svg>';

  /** 首页当前要显示的引擎，按用户设定的顺序 */
  function enabledEngines() {
    const all = allEngines();
    return state.enabled.map(id => all.find(e => e.id === id)).filter(Boolean);
  }

  /** 当前选中的引擎；选中项被移除时回退到第一个 */
  function currentEngine() {
    const all = allEngines();
    return all.find(e => e.id === state.engine) || enabledEngines()[0] || ENGINES[0];
  }

  function selectEngine(id) {
    if (engineEditing) return;
    if (state.engine !== id) {
      state.engine = id;
      save();
      markActiveEngine();
      updatePlaceholder();
    }
    input.focus();
  }

  function renderEngines() {
    enginesEl.innerHTML = '';

    const all = allEngines();

    state.enabled.forEach(id => {
      const eng = all.find(e => e.id === id);
      if (eng) enginesEl.appendChild(makeEngineChip(eng, 'on'));
    });

    if (engineEditing) {
      // 没在首页上的引擎以淡色虚线显示，点一下加回来
      all.filter(e => !state.enabled.includes(e.id)).forEach(eng => {
        enginesEl.appendChild(makeEngineChip(eng, 'off'));
      });

      const add = document.createElement('button');
      add.type = 'button';
      add.className = 'engine ghost add-custom';
      add.textContent = '＋ 自定义';
      add.title = '添加自定义搜索引擎';
      add.addEventListener('click', openCustomDialog);
      enginesEl.appendChild(add);

      const done = document.createElement('button');
      done.type = 'button';
      done.className = 'engine done';
      done.textContent = '完成';
      done.addEventListener('click', toggleEngineEditing);
      enginesEl.appendChild(done);
      return;
    }

    const cfg = document.createElement('button');
    cfg.type = 'button';
    cfg.className = 'engine engine-cfg';
    cfg.id = 'btn-engine-cfg';
    cfg.title = '编辑搜索引擎';
    cfg.setAttribute('aria-label', '编辑搜索引擎');
    cfg.innerHTML = GEAR_SVG;
    cfg.addEventListener('click', toggleEngineEditing);
    enginesEl.appendChild(cfg);
  }

  /** mode: 'on' 首页上的 / 'off' 未启用的 */
  function makeEngineChip(eng, mode) {
    const el = document.createElement('div');
    el.className = 'engine';
    el.dataset.id = eng.id;

    const label = document.createElement('span');
    label.className = 'eng-label';
    label.textContent = eng.name;
    el.appendChild(label);

    const isOnlyOne = state.enabled.length <= 1;

    // —— 未启用：点一下加回首页 ——
    if (mode === 'off') {
      el.classList.add('ghost');
      el.tabIndex = 0;
      el.setAttribute('role', 'button');
      el.title = `把 ${eng.name} 加到首页`;
      el.addEventListener('click', () => addEngine(eng.id));
      el.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); addEngine(eng.id); }
      });

      if (eng.isCustom) {
        el.appendChild(makeDelBtn('彻底删除这个自定义引擎', () => deleteCustom(eng.id), false));
      }
      return el;
    }

    // —— 非编辑态：普通可选中的引擎 ——
    if (!engineEditing) {
      el.classList.toggle('active', eng.id === state.engine);
      el.tabIndex = 0;
      el.setAttribute('role', 'button');
      el.title = eng.prefix && eng.prefix.length ? `${eng.name}（前缀 ${eng.prefix[0]} + 空格）` : eng.name;
      el.addEventListener('click', () => selectEngine(eng.id));
      el.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectEngine(eng.id); }
      });
      return el;
    }

    // —— 编辑态：可拖动排序、可移除 ——
    el.classList.add('editing');
    el.draggable = true;
    el.title = '拖动调整顺序';
    el.appendChild(makeDelBtn(
      isOnlyOne ? '至少要保留一个搜索引擎' : '从首页移除',
      () => removeEngine(eng.id),
      isOnlyOne
    ));

    el.addEventListener('dragstart', (e) => {
      dragId = eng.id;
      el.classList.add('dragging');
      e.dataTransfer.effectAllowed = 'move';
      try { e.dataTransfer.setData('text/plain', eng.id); } catch { /* 某些环境不允许 */ }
    });
    el.addEventListener('dragend', () => {
      dragId = null;
      el.classList.remove('dragging');
      enginesEl.querySelectorAll('.drop-target').forEach(n => n.classList.remove('drop-target'));
    });
    el.addEventListener('dragover', (e) => {
      if (!dragId || dragId === eng.id) return;
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
      el.classList.add('drop-target');
    });
    el.addEventListener('dragleave', () => el.classList.remove('drop-target'));
    el.addEventListener('drop', (e) => {
      e.preventDefault();
      el.classList.remove('drop-target');
      if (dragId && dragId !== eng.id) reorderEngine(dragId, eng.id);
    });

    return el;
  }

  function makeDelBtn(title, onClick, disabled) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'eng-del';
    b.textContent = '×';
    b.title = title;
    b.disabled = !!disabled;
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      e.preventDefault();
      if (!disabled) onClick();
    });
    return b;
  }

  function markActiveEngine() {
    [...enginesEl.querySelectorAll('.engine[data-id]')].forEach(el => {
      el.classList.toggle('active', el.dataset.id === state.engine);
    });
  }

  function toggleEngineEditing() {
    engineEditing = !engineEditing;
    document.body.classList.toggle('engine-editing', engineEditing);
    if (engineEditing) closePanel();
    renderEngines();
    if (!engineEditing) input.focus();
  }

  function persistEngines() {
    save();
    renderEngines();
    updatePlaceholder();
  }

  function addEngine(id) {
    if (state.enabled.includes(id)) return;
    state.enabled.push(id);
    persistEngines();
  }

  function removeEngine(id) {
    if (state.enabled.length <= 1) return;
    state.enabled = state.enabled.filter(x => x !== id);
    if (state.engine === id) state.engine = state.enabled[0];
    persistEngines();
  }

  /** 把 fromId 挪到 toId 原来的位置（目标顺延），符合拖放的直觉 */
  function reorderEngine(fromId, toId) {
    const arr = state.enabled;
    const from = arr.indexOf(fromId);
    const to = arr.indexOf(toId);
    if (from < 0 || to < 0 || from === to) return;
    const [item] = arr.splice(from, 1);
    arr.splice(from < to ? to - 1 : to, 0, item);
    persistEngines();
  }

  function deleteCustom(id) {
    if (!confirm('删除这个自定义引擎？')) return;
    state.custom = state.custom.filter(e => e.id !== id);
    state.enabled = state.enabled.filter(x => x !== id);
    if (!state.enabled.length) state.enabled = DEFAULT_ENABLED.slice();
    if (state.engine === id) state.engine = state.enabled[0];
    persistEngines();
  }

  /* ---------- 添加自定义引擎 ---------- */

  const dlgCustom = $('#dlg-custom');
  const engMsg = $('#eng-msg');

  function engMessage(text) {
    engMsg.textContent = text;
    engMsg.classList.toggle('on', !!text);
    if (text) {
      clearTimeout(engMessage.timer);
      engMessage.timer = setTimeout(() => {
        engMsg.textContent = '';
        engMsg.classList.remove('on');
      }, 3200);
    }
  }

  function openCustomDialog() {
    $('#eng-name').value = '';
    $('#eng-url').value = '';
    $('#eng-prefix').value = '';
    engMessage('');
    dlgCustom.showModal();
    setTimeout(() => $('#eng-name').focus(), 30);
  }

  $('#eng-cancel').addEventListener('click', () => dlgCustom.close());

  $('#eng-save').addEventListener('click', () => {
    const name = $('#eng-name').value.trim();
    let url = $('#eng-url').value.trim();
    const prefix = $('#eng-prefix').value.trim().toLowerCase();

    if (!name) return engMessage('名称不能为空');
    if (!url) return engMessage('搜索地址不能为空');

    if (!/^https?:\/\//i.test(url)) {
      if (/^[\w-]+(\.[\w-]+)+/.test(url)) url = 'https://' + url;
      else return engMessage('地址需要以 http:// 或 https:// 开头');
    }

    if (!url.includes('%s')) {
      url += (url.includes('?') ? '&' : '?') + 'q=%s';
      engMessage('地址里没有 %s，已自动补成 ?q=%s');
    }

    if (prefix) {
      if (!/^[a-z0-9]{1,3}$/.test(prefix)) return engMessage('前缀只能是 1-3 位小写字母或数字');
      const clash = allEngines().find(e => (e.prefix || []).includes(prefix));
      if (clash) return engMessage(`前缀 "${prefix}" 已被 ${clash.name} 占用`);
    }

    const id = 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
    state.custom.push({ id, name, url, prefix: prefix ? [prefix] : [], isCustom: true });
    if (!state.enabled.includes(id)) state.enabled.push(id);

    persistEngines();
    dlgCustom.close();
    input.focus();
  });

  /* ---------- 搜索 ---------- */

  const form = $('#search-form');
  const input = $('#q');

  function updatePlaceholder() {
    const eng = currentEngine();
    input.placeholder = `用 ${eng.name} 搜索，或输入网址…`;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const raw = input.value.trim();
    if (!raw) return;

    // 1) 前缀临时切换引擎： "g 关键词"
    const m = raw.match(/^(\S{1,3})\s+([\s\S]+)$/);
    if (m) {
      const eng = allEngines().find(e => (e.prefix || []).includes(m[1].toLowerCase()));
      if (eng) {
        open(`${eng.url.replace('%s', encodeURIComponent(m[2].trim()))}`);
        return;
      }
    }

    // 2) 网址直连
    const asUrl = normalizeUrl(raw);
    if (asUrl) {
      open(asUrl);
      return;
    }

    // 3) 搜索引擎
    open(currentEngine().url.replace('%s', encodeURIComponent(raw)));
  });

  function open(url) {
    window.location.href = url;
  }

  /* ---------- 书签 ---------- */

  const bmEl = $('#bookmarks');
  const btnEdit = $('#btn-edit');
  let editing = false;

  /** 图标：优先用站点 Logo，没有就退回色块 + 首字母 */
  function fillTile(tile, { name, url, icon }) {
    const logo = url && window.StartPageLogos ? window.StartPageLogos.findLogo(url) : null;

    if (logo) {
      tile.classList.add('has-logo', 'kind-' + logo.kind);
      // 先清简写属性再设背景图：background 简写会把 backgroundImage 一起重置
      tile.style.background = '';
      if (logo.kind === 'img') {
        // 官方 favicon：白底 + 原色图
        tile.style.backgroundColor = '#fff';
      } else {
        tile.style.backgroundImage = window.StartPageLogos.logoBg(logo.hex);
      }
      const img = document.createElement('img');
      img.src = logo.src;
      img.alt = '';
      img.loading = 'lazy';
      img.decoding = 'async';
      img.addEventListener('error', () => {
        // 图挂了就退回色块
        tile.classList.remove('has-logo', 'kind-mono', 'kind-img');
        img.remove();
        tile.style.background = '';
        tile.style.backgroundImage = tileStyle(name);
        const g = (icon && String(icon).trim()) || initialOf(name);
        tile.textContent = g;
        if (g.length > 1) tile.classList.add('wide');
      }, { once: true });
      tile.appendChild(img);
      return;
    }

    tile.style.backgroundImage = tileStyle(name);
    const glyph = (icon && String(icon).trim()) || initialOf(name);
    tile.textContent = glyph;
    if (glyph.length > 1) tile.classList.add('wide');
  }

  /** 固定在第一位的「收藏夹」卡片 */
  function makeFoldersCard() {
    const a = document.createElement('a');
    a.className = 'card card-folders';
    a.href = '#folders';
    a.title = '打开收藏夹（Alt+B）';
    a.setAttribute('role', 'button');

    const tile = document.createElement('div');
    tile.className = 'tile tile-folders';
    // 文件夹 + 星标，一眼看出是「收藏」
    tile.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M3.1 8a2.1 2.1 0 0 1 2.1-2.1h3.4l1.8 2.2h7.4A2.1 2.1 0 0 1 19.9 10.2v6.7a2.1 2.1 0 0 1-2.1 2.1H5.2a2.1 2.1 0 0 1-2.1-2.1z"/>' +
      '<path fill="currentColor" stroke="none" d="M11.5 9.9l.63 1.93 2.03.01-1.64 1.2.62 1.94L11.5 13.8l-1.64 1.18.62-1.94-1.64-1.2 2.03-.01z"/>' +
      '</svg>';

    const label = document.createElement('div');
    label.className = 'label';
    label.textContent = '收藏夹';

    a.append(tile, label);
    a.addEventListener('click', (e) => {
      e.preventDefault();
      if (editing) return;
      document.dispatchEvent(new CustomEvent('startpage:open-folders'));
    });
    return a;
  }

  /** 单张书签卡片 */
  function makeBookmarkCard(bm, index) {
    const a = document.createElement('a');
    a.className = 'card';
    a.href = bm.url;
    a.title = bm.url;

    const tile = document.createElement('div');
    tile.className = 'tile';
    fillTile(tile, bm);

    const label = document.createElement('div');
    label.className = 'label';
    label.textContent = bm.name;

    const del = document.createElement('button');
    del.className = 'remove';
    del.type = 'button';
    del.title = '删除';
    del.textContent = '×';
    del.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      state.bookmarks.splice(index, 1);
      save();
      renderBookmarks();
    });

    a.append(tile, label, del);
    return a;
  }

  function renderBookmarks() {
    bmEl.innerHTML = '';

    // 收藏夹固定在第一个
    bmEl.appendChild(makeFoldersCard());

    state.bookmarks.forEach((bm, index) => {
      bmEl.appendChild(makeBookmarkCard(bm, index));
    });

    // 添加卡片
    const add = document.createElement('button');
    add.className = 'card add';
    add.type = 'button';

    const addTile = document.createElement('div');
    addTile.className = 'tile';
    addTile.textContent = '+';

    const addLabel = document.createElement('div');
    addLabel.className = 'label';
    addLabel.textContent = '添加';

    add.append(addTile, addLabel);
    add.addEventListener('click', () => openLibrary());
    bmEl.appendChild(add);
  }

  /* ---------- 站点库 ---------- */

  const libOverlay = $('#lib-overlay');
  const libCats = $('#lib-cats');
  const libSites = $('#lib-sites');
  const libSearch = $('#lib-search');
  const libCount = $('#lib-count');
  let libCategory = SITE_LIBRARY[0].id;

  /** 首页是否已经有这个站点（按域名判断，忽略 www 和协议差异） */
  function isAdded(url) {
    const host = (u) => {
      try {
        return new URL(u).hostname.toLowerCase().replace(/^www\./, '');
      } catch {
        return '';
      }
    };
    const target = host(url);
    return target !== '' && state.bookmarks.some((bm) => host(bm.url) === target);
  }

  function renderLibrary() {
    const keyword = libSearch.value.trim().toLowerCase();

    // 左侧分类
    libCats.innerHTML = '';
    SITE_LIBRARY.forEach((cat) => {
      const button = document.createElement('button');
      button.className = 'lib-cat';
      button.type = 'button';
      if (cat.id === libCategory) button.classList.add('active');

      const name = document.createElement('span');
      name.textContent = cat.name;

      const num = document.createElement('span');
      num.className = 'lib-cat-num';
      num.textContent = String(cat.sites.length);

      button.append(name, num);
      button.addEventListener('click', () => {
        libCategory = cat.id;
        renderLibrary();
      });
      libCats.appendChild(button);
    });

    // 右侧站点：有搜索词时跨分类搜索
    const current = SITE_LIBRARY.find((cat) => cat.id === libCategory) || SITE_LIBRARY[0];
    const sites = keyword
      ? SITE_LIBRARY.flatMap((cat) => cat.sites).filter(
          (site) =>
            site.name.toLowerCase().includes(keyword) || site.url.toLowerCase().includes(keyword)
        )
      : current.sites;

    libSites.innerHTML = '';
    if (!sites.length) {
      const empty = document.createElement('div');
      empty.className = 'lib-empty';
      empty.textContent = '没有匹配的站点';
      libSites.appendChild(empty);
      libCount.textContent = '';
      return;
    }

    const grid = document.createElement('div');
    grid.className = 'lib-grid';

    sites.forEach((site) => {
      const item = document.createElement('button');
      item.className = 'lib-item';
      item.type = 'button';
      item.title = site.url;

      const tile = document.createElement('div');
      tile.className = 'tile';
      fillTile(tile, site);

      const name = document.createElement('div');
      name.className = 'lib-name';
      name.textContent = site.name;

      item.append(tile, name);

      if (isAdded(site.url)) {
        item.classList.add('added');
        item.disabled = true;
      } else {
        item.addEventListener('click', () => {
          state.bookmarks.push({ name: site.name, url: site.url, icon: site.icon });
          save();
          renderBookmarks();
          renderLibrary();
        });
      }

      grid.appendChild(item);
    });

    libSites.appendChild(grid);
    libCount.textContent = keyword ? `${sites.length} 个匹配` : `共 ${sites.length} 个`;
  }

  function openLibrary() {
    libSearch.value = '';
    renderLibrary();
    libOverlay.classList.add('open');
    setTimeout(() => libSearch.focus(), 30);
  }

  function closeLibrary() {
    libOverlay.classList.remove('open');
  }

  $('#lib-close').addEventListener('click', closeLibrary);

  libOverlay.addEventListener('click', (e) => {
    if (e.target === libOverlay) closeLibrary();
  });

  libSearch.addEventListener('input', renderLibrary);

  $('#lib-custom').addEventListener('click', () => {
    closeLibrary();
    openDialog();
  });

  btnEdit.addEventListener('click', () => {
    editing = !editing;
    document.body.classList.toggle('editing', editing);
    btnEdit.classList.toggle('active', editing);
  });

  /* 弹窗 */
  const dlg = $('#dlg');
  const dlgName = $('#dlg-name');
  const dlgUrl = $('#dlg-url');

  function openDialog() {
    dlgName.value = '';
    dlgUrl.value = '';
    dlg.showModal();
    setTimeout(() => dlgName.focus(), 30);
  }

  $('#dlg-cancel').addEventListener('click', () => dlg.close());

  $('#dlg-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = dlgName.value.trim();
    let url = dlgUrl.value.trim();
    if (!name || !url) return;

    let finalUrl = normalizeUrl(url);
    if (!finalUrl) finalUrl = 'https://' + url.replace(/^\/+/, '');

    state.bookmarks.push({ name, url: finalUrl });
    save();
    renderBookmarks();
    dlg.close();
  });

  /* 恢复默认 */
  $('#btn-reset').addEventListener('click', () => {
    if (!confirm('恢复默认设置？当前的书签和背景会丢失。')) return;
    state = structuredClone(DEFAULTS);
    engineEditing = false;
    document.body.classList.remove('engine-editing');
    save();
    applyBackground();
    applyTheme();
    renderEngines();
    updatePlaceholder();
    renderBookmarks();
    closePanel();
  });

  /* ---------- 全局快捷键 ---------- */

  document.addEventListener('keydown', (e) => {
    // 站点库打开时 Esc 关闭
    if (e.key === 'Escape' && libOverlay.classList.contains('open')) {
      e.preventDefault();
      closeLibrary();
      return;
    }

    // 任何弹窗打开时不抢快捷键
    if (document.querySelector('dialog[open]')) return;

    // 引擎编辑态下 Esc 直接退出
    if (e.key === 'Escape' && engineEditing) {
      e.preventDefault();
      toggleEngineEditing();
      return;
    }

    const typing = /^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName || '');
    const cmdK = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k';

    if (cmdK || (e.key === '/' && !typing)) {
      e.preventDefault();
      input.focus();
      input.select();
      return;
    }
    if (e.key === 'Escape' && document.activeElement === input) {
      input.value = '';
      input.blur();
    }
  });

  /* ---------- 启动 ---------- */

  applyTheme();
  applyBackground();
  renderEngines();
  updatePlaceholder();
  renderBookmarks();
  tick();
  setInterval(tick, 1000);
})();