/* ===========================================================
   收藏夹
   - 扩展模式：通过 chrome.bookmarks 读取浏览器真实收藏夹
   - 网页模式：导入 Chrome 导出的 bookmarks.html
   =========================================================== */
(() => {
  'use strict';

  const KEY = 'startpage.folders.v1';
  const $ = (sel, ctx = document) => ctx.querySelector(sel);

  const hasChromeApi = () =>
    typeof chrome !== 'undefined' && chrome.bookmarks && typeof chrome.bookmarks.getTree === 'function';

  /* ---------- 数据源 ---------- */

  /** Chrome 节点 → 统一结构 { title, url? , children? } */
  function fromChromeNodes(nodes) {
    return (nodes || []).map(n => {
      if (n.url) {
        return { title: n.title || n.url, url: n.url };
      }
      return {
        title: n.title || '未命名',
        children: fromChromeNodes(n.children)
      };
    });
  }

  function getTreeChrome() {
    return new Promise((resolve, reject) => {
      let settled = false;
      const done = (fn, v) => { if (!settled) { settled = true; fn(v); } };
      try {
        const ret = chrome.bookmarks.getTree((nodes) => {
          const err = chrome.runtime && chrome.runtime.lastError;
          if (err) done(reject, new Error(err.message));
          else done(resolve, nodes);
        });
        if (ret && typeof ret.then === 'function') {
          ret.then(n => done(resolve, n), e => done(reject, e));
        }
      } catch (e) {
        done(reject, e);
      }
    });
  }

  /** 解析 Chrome 导出的 Netscape 书签 HTML */
  function parseNetscape(html) {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const rootDL = doc.querySelector('dl');
    if (!rootDL) throw new Error('文件里没有找到书签结构');
    return parseDL(rootDL);
  }

  function parseDL(dl) {
    const out = [];
    const kids = [...dl.children];

    for (let i = 0; i < kids.length; i++) {
      const el = kids[i];

      if (el.tagName === 'DL') {           // 少数导出工具会把 DL 直接挂在 DL 下
        out.push(...parseDL(el));
        continue;
      }
      if (el.tagName !== 'DT') continue;

      // 只看直接子元素：深度查找会把文件夹里嵌套的书签误认成自己的
      const h3 = el.querySelector(':scope > h3');
      const a = el.querySelector(':scope > a');

      if (h3) {
        // 文件夹的内容在紧随其后的兄弟 DL，或嵌在自己的 DL 子元素里
        let sub = el.querySelector(':scope > dl');
        if (!sub && kids[i + 1] && kids[i + 1].tagName === 'DL') {
          sub = kids[i + 1];
          i++;
        }
        out.push({
          title: (h3.textContent || '').trim() || '未命名文件夹',
          children: sub ? parseDL(sub) : []
        });
        continue;
      }

      if (a && a.getAttribute('href')) {
        const url = a.getAttribute('href').trim();
        if (/^(https?|ftp|file|chrome|edge|about):/i.test(url)) {
          out.push({ title: (a.textContent || '').trim() || url, url });
        }
      }
    }
    return out;
  }

  function loadImported() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : null;
    } catch {
      return null;
    }
  }

  function saveImported(tree) {
    localStorage.setItem(KEY, JSON.stringify(tree));
  }

  /* ---------- 统计与查找 ---------- */

  function countAll(nodes) {
    let n = 0;
    (nodes || []).forEach(x => {
      if (x.url) n++;
      else n += countAll(x.children);
    });
    return n;
  }

  /** 深度优先收集，附带路径 */
  function flatten(nodes, path = []) {
    const out = [];
    (nodes || []).forEach(x => {
      if (x.url) out.push({ title: x.title, url: x.url, path });
      else out.push(...flatten(x.children, [...path, x.title]));
    });
    return out;
  }

  /* ---------- 视图状态 ---------- */

  const els = {
    overlay: $('#bm-overlay'),
    dialog: $('#bm-dialog'),
    tree: $('#bm-tree'),
    list: $('#bm-list'),
    search: $('#bm-search'),
    count: $('#bm-count'),
    empty: $('#bm-empty'),
    hint: $('#bm-hint'),
    importBar: $('#bm-import'),
    fileInput: $('#bm-file'),
    folderSelect: $('#bm-folder-select')
  };

  let tree = [];
  let totalCount = 0;
  let currentPath = [];        // 当前选中的文件夹路径（索引链）
  let collapsed = new Set();   // 折叠的文件夹 key
  let keyword = '';
  let source = 'none';         // 'chrome' | 'import' | 'none'

  const pathKey = (arr) => arr.join('\u0001');

  /* ---------- 渲染：文件夹树 ---------- */

  function renderTree() {
    els.tree.innerHTML = '';
    if (!tree.length) return;

    const list = document.createElement('ul');
    list.className = 'tree';

    tree.forEach((node, idx) => {
      list.appendChild(renderTreeNode(node, [idx], 0));
    });

    els.tree.appendChild(list);
    renderFolderSelect();
  }

  function renderTreeNode(node, path, depth) {
    const li = document.createElement('li');

    if (!node.url) {
      const total = countAll(node.children);
      const isCollapsed = collapsed.has(pathKey(path));
      const isActive = pathKey(currentPath) === pathKey(path);

      const row = document.createElement('div');
      row.className = 'tree-row' + (isActive ? ' active' : '');
      row.style.paddingLeft = (8 + depth * 14) + 'px';

      // 只有含子文件夹的节点才需要展开箭头
      const hasSubFolder = (node.children || []).some(c => !c.url);
      const arrow = document.createElement('span');
      arrow.className = 'arrow' + (isCollapsed ? ' collapsed' : '') + (hasSubFolder ? '' : ' leaf');
      arrow.title = isCollapsed ? '展开' : '收起';

      const name = document.createElement('span');
      name.className = 'tree-name';
      name.textContent = node.title;

      const num = document.createElement('span');
      num.className = 'tree-num';
      num.textContent = total;

      arrow.addEventListener('click', (e) => {
        e.stopPropagation();
        if (isCollapsed) collapsed.delete(pathKey(path));
        else collapsed.add(pathKey(path));
        renderTree();
      });

      row.addEventListener('click', () => {
        currentPath = path;
        keyword = '';
        els.search.value = '';
        renderTree();
        renderList();
      });

      row.append(arrow, name, num);
      li.appendChild(row);

      if (!isCollapsed && hasSubFolder) {
        const sub = document.createElement('ul');
        sub.className = 'tree';
        node.children.forEach((child, i) => {
          sub.appendChild(renderTreeNode(child, [...path, i], depth + 1));
        });
        li.appendChild(sub);
      }
    }
    return li;
  }

  /** 窄屏用的扁平文件夹下拉 */
  function renderFolderSelect() {
    if (!els.folderSelect) return;
    els.folderSelect.innerHTML = '';
    const walk = (nodes, path, depth) => {
      nodes.forEach((n, i) => {
        if (n.url) return;
        const p = [...path, i];
        const opt = document.createElement('option');
        opt.value = pathKey(p);
        opt.textContent = '　'.repeat(depth) + n.title;
        opt.dataset.path = JSON.stringify(p);
        if (pathKey(currentPath) === pathKey(p)) opt.selected = true;
        els.folderSelect.appendChild(opt);
        walk(n.children || [], p, depth + 1);
      });
    };
    walk(tree, [], 0);
  }

  /* ---------- 渲染：书签列表 ---------- */

  function resolvePath(path) {
    let nodes = tree;
    let node = null;
    for (const i of path) {
      node = nodes[i];
      if (!node) return { node: null, children: [] };
      nodes = node.children || [];
    }
    return { node, children: node ? (node.children || []) : tree };
  }

  function renderList() {
    els.list.innerHTML = '';

    let items = [];

    if (keyword) {
      const kw = keyword.toLowerCase();
      items = flatten(tree)
        .filter(it => it.title.toLowerCase().includes(kw) || it.url.toLowerCase().includes(kw))
        .map(it => ({ ...it, note: it.path.join(' / ') }))
        .slice(0, 400);
    } else {
      const { children } = resolvePath(currentPath);
      items = [];
      children.forEach((c, i) => {
        if (c.url) items.push({ title: c.title, url: c.url, note: '' });
        else items.push({ folder: true, title: c.title, count: countAll(c.children), path: [...currentPath, i] });
      });
    }

    els.count.textContent = keyword
      ? `${items.length} 个匹配`
      : `共 ${totalCount} 个`;

    els.empty.style.display = items.length ? 'none' : 'block';

    const frag = document.createDocumentFragment();
    items.forEach(it => {
      if (it.folder) {
        const row = document.createElement('button');
        row.type = 'button';
        row.className = 'bm-item folder';
        row.append(folderIcon(), textEl(it.title, `${it.count} 个项目`));
        row.addEventListener('click', () => {
          currentPath = it.path;
          keyword = '';
          els.search.value = '';
          renderTree();
          renderList();
        });
        frag.appendChild(row);
        return;
      }

      const a = document.createElement('a');
      a.className = 'bm-item';
      a.href = it.url;
      a.title = it.url;

      const tile = document.createElement('span');
      tile.className = 'bm-ico';
      tile.style.backgroundImage = tileBg(it.title);
      tile.textContent = initialOf(it.title);

      const box = document.createElement('span');
      box.className = 'bm-text';
      const t = document.createElement('span');
      t.className = 'bm-title';
      t.textContent = it.title || it.url;
      const u = document.createElement('span');
      u.className = 'bm-url';
      u.textContent = it.note ? `${it.note} · ${stripProto(it.url)}` : stripProto(it.url);
      box.append(t, u);

      a.append(tile, box);
      frag.appendChild(a);
    });

    els.list.appendChild(frag);
  }

  const FOLDER_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M3.2 7.6a2 2 0 0 1 2-2h3.4l1.9 2.3h6.3a2 2 0 0 1 2 2v7.3a2 2 0 0 1-2 2H5.2a2 2 0 0 1-2-2z"/></svg>';

  function folderIcon() {
    const s = document.createElement('span');
    s.className = 'bm-ico folder';
    s.innerHTML = FOLDER_SVG;
    return s;
  }

  function textEl(title, sub) {
    const box = document.createElement('span');
    box.className = 'bm-text';
    const t = document.createElement('span');
    t.className = 'bm-title';
    t.textContent = title;
    const u = document.createElement('span');
    u.className = 'bm-url';
    u.textContent = sub;
    box.append(t, u);
    return box;
  }

  const PALETTE = [
    ['#5b8cff', '#3d5ffa'], ['#8b7bff', '#5b34d6'], ['#2fc0d8', '#0b8ea6'],
    ['#4fd1a5', '#149e75'], ['#ff8a65', '#e0532c'], ['#ffa94d', '#e07814'],
    ['#f783ac', '#cf3573'], ['#63a4ff', '#2a6bd6'], ['#a78bfa', '#7040d8'],
    ['#38d9a9', '#0ca678'], ['#ffc244', '#dd8a00'], ['#8b95a5', '#586170']
  ];

  function tileBg(seed) {
    let h = 0;
    const s = String(seed);
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 100003;
    const [a, b] = PALETTE[h % PALETTE.length];
    return `linear-gradient(145deg, ${a}, ${b})`;
  }

  function initialOf(name) {
    const s = (name || '').trim();
    if (!s) return '·';
    return /^[a-zA-Z]/.test(s) ? s[0].toUpperCase() : s[0];
  }

  function stripProto(u) {
    return String(u || '').replace(/^https?:\/\//i, '').replace(/\/$/, '');
  }

  /* ---------- 加载 ---------- */

  async function refresh() {
    if (hasChromeApi()) {
      try {
        const nodes = await getTreeChrome();
        const root = nodes && nodes[0];
        tree = fromChromeNodes(root ? root.children : []);
        source = 'chrome';
      } catch (err) {
        console.warn('读取浏览器收藏夹失败：', err);
        tree = loadImported() || [];
        source = tree.length ? 'import' : 'none';
      }
    } else {
      tree = loadImported() || [];
      source = tree.length ? 'import' : 'none';
    }

    totalCount = countAll(tree);
    if (!currentPath.length && tree.length) currentPath = [0];

    els.importBar.style.display = source === 'chrome' ? 'none' : 'flex';
    els.hint.textContent = source === 'chrome'
      ? '来自 Chrome 收藏夹 · 只读'
      : (source === 'import' ? '来自导入的 bookmarks.html' : '');

    renderTree();
    renderList();
  }

  /* ---------- 打开 / 关闭 ---------- */

  let isOpen = false;

  function open() {
    isOpen = true;
    els.overlay.classList.add('open');
    keyword = '';
    els.search.value = '';
    refresh().then(() => {
      if (window.innerWidth > 720) els.search.focus();
    });
  }

  function close() {
    isOpen = false;
    els.overlay.classList.remove('open');
  }

  function toggle() {
    isOpen ? close() : open();
  }

  // 首页第一格的「收藏夹」卡片通过事件触发，避免两处各写一套
  document.addEventListener('startpage:open-folders', () => {
    if (!isOpen) open();
  });
  window.StartPageFolders = { open, close, toggle };

  /* ---------- 事件 ---------- */

  $('#btn-folders')?.addEventListener('click', toggle);
  $('#bm-close').addEventListener('click', close);

  els.overlay.addEventListener('click', (e) => {
    if (e.target === els.overlay) close();
  });

  els.search.addEventListener('input', () => {
    keyword = els.search.value.trim();
    renderList();
  });

  els.folderSelect?.addEventListener('change', () => {
    const opt = els.folderSelect.selectedOptions[0];
    if (!opt) return;
    currentPath = JSON.parse(opt.dataset.path);
    keyword = '';
    els.search.value = '';
    renderTree();
    renderList();
  });

  /* 导入 bookmarks.html */
  $('#bm-import-btn')?.addEventListener('click', () => els.fileInput.click());

  els.fileInput?.addEventListener('change', async () => {
    const file = els.fileInput.files && els.fileInput.files[0];
    els.fileInput.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = parseNetscape(text);
      const total = countAll(parsed);
      if (!total) throw new Error('没有解析到任何书签');
      saveImported(parsed);
      tree = parsed;
      totalCount = total;
      source = 'import';
      currentPath = [0];
      els.importBar.style.display = 'flex';
      els.hint.textContent = '来自导入的 bookmarks.html';
      renderTree();
      renderList();
      els.hint.textContent = `导入成功，共 ${total} 个书签`;
    } catch (err) {
      console.warn(err);
      alert('导入失败：' + err.message + '\n\n请确认是 Chrome 导出的「书签 HTML 文件」。');
    }
  });

  document.addEventListener('keydown', (e) => {
    // Cmd/Ctrl+B 被浏览器"显示书签栏"占用，这里用 Alt+B
    if (e.altKey && !e.metaKey && !e.ctrlKey && e.key.toLowerCase() === 'b') {
      e.preventDefault();
      toggle();
      return;
    }
    if (e.key === 'Escape' && isOpen) {
      if (els.search.value) {
        els.search.value = '';
        keyword = '';
        renderList();
      } else {
        close();
      }
    }
  });

  /* ---------- 启动 ---------- */
})();