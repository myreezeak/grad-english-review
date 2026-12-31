(function () {
  'use strict';

  const DATA = window.MANAGEMENT_REVIEW_DATA;
  const STORAGE_KEY = 'myree_grad_management_v1';
  const THEME_KEY = 'myree_study_theme';

  const defaultState = {
    fontSize: 15,
    mastery: {}, // { [itemId]: 'forgot' | 'fuzzy' | 'mastered' }
    starred: {}, // { [itemId]: true }
    maskMode: false
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(defaultState));
      return Object.assign(JSON.parse(JSON.stringify(defaultState)), JSON.parse(raw));
    } catch {
      return JSON.parse(JSON.stringify(defaultState));
    }
  }

  let state = loadState();
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }

  function getTheme() {
    const t = localStorage.getItem(THEME_KEY);
    return t === 'dark' ? 'dark' : 'light';
  }

  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    try {
      localStorage.setItem(THEME_KEY, t);
    } catch {}
  }

  function applyFontSize() {
    document.documentElement.style.setProperty('--body-size', state.fontSize + 'px');
  }

  // View state
  let currentTab = 'overview';
  let fcFilter = 'all'; // all | unmastered | fuzzy | case | short | starred
  let fcChapter = 'all';
  let fcShuffle = false;
  let fcQueue = [];
  let fcIndex = 0;
  let fcRevealedPoints = 0;

  let catFilter = 'all';
  let catOpenSet = new Set();
  let radarQuery = '';

  const $ = (sel) => document.querySelector(sel);
  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function getStats() {
    const total = DATA.items.length;
    let mastered = 0;
    let fuzzy = 0;
    let forgot = 0;
    let unseen = 0;
    for (const item of DATA.items) {
      const m = state.mastery[item.id];
      if (m === 'mastered') mastered++;
      else if (m === 'fuzzy') fuzzy++;
      else if (m === 'forgot') forgot++;
      else unseen++;
    }
    return { total, mastered, fuzzy, forgot, unseen };
  }

  function getStatusMeta(id) {
    const m = state.mastery[id];
    if (m === 'mastered') return { cls: 'mastered', label: '已掌握' };
    if (m === 'fuzzy') return { cls: 'fuzzy', label: '模糊' };
    if (m === 'forgot') return { cls: 'forgot', label: '没记住' };
    return { cls: 'unseen', label: '未背' };
  }

  function getChapters() {
    const map = new Map();
    for (const item of DATA.items) {
      if (!map.has(item.chapter)) {
        map.set(item.chapter, {
          name: item.chapter,
          short: item.chapterShort,
          items: []
        });
      }
      map.get(item.chapter).items.push(item);
    }
    return Array.from(map.values());
  }

  function filterItems(filter, chapter = 'all') {
    return DATA.items.filter((item) => {
      if (chapter !== 'all' && item.chapter !== chapter) return false;
      const m = state.mastery[item.id];
      if (filter === 'unmastered') return m !== 'mastered';
      if (filter === 'fuzzy') return m === 'fuzzy' || m === 'forgot';
      if (filter === 'case') return item.category === 'case';
      if (filter === 'short') return item.category === 'short';
      if (filter === 'starred') return Boolean(state.starred[item.id]);
      return true;
    });
  }

  function buildQueue(keepItemId = null) {
    let list = filterItems(fcFilter, fcChapter);
    if (fcShuffle) list = shuffle(list);
    fcQueue = list;
    if (keepItemId) {
      const idx = fcQueue.findIndex((x) => x.id === keepItemId);
      fcIndex = idx >= 0 ? idx : 0;
    } else {
      fcIndex = 0;
    }
    fcRevealedPoints = 0;
  }

  function renderPointsHtml(item, limitCount = null) {
    const pts = limitCount === null ? item.points : item.points.slice(0, limitCount);
    let html = '';
    if (item.introHtml) {
      html += `<div class="intro-box">${item.introHtml}</div>`;
    }
    for (const pt of pts) {
      html += `
        <div class="point-item">
          <div class="point-head"><span class="point-num">${pt.index}</span>${pt.headHtml}</div>
          ${pt.bodyHtml ? `<div class="point-body">${pt.bodyHtml}</div>` : ''}
        </div>
      `;
    }
    return html;
  }

  // ==================== VIEWS ====================
  function renderOverview() {
    const s = getStats();
    const pctMastered = s.total ? (s.mastered / s.total) * 100 : 0;
    const pctFuzzy = s.total ? (s.fuzzy / s.total) * 100 : 0;
    const pctForgot = s.total ? (s.forgot / s.total) * 100 : 0;
    const unmasteredCount = s.total - s.mastered;
    const starredCount = Object.keys(state.starred).filter((k) => state.starred[k]).length;
    const chapters = getChapters();

    $('#app-main').innerHTML = `
      <section class="card hero-card mgmt-hero">
        <div class="hero-top">
          <div>
            <h2 class="hero-title">中级管理学 · 14考点总览</h2>
            <div class="hero-sub">何凌阳课件 + 2处教材补充（更新 ${escapeHtml(DATA.meta.updatedAt)}）</div>
          </div>
          <div class="exam-pill">
            <strong>60分</strong>
            <span>案例占大头</span>
          </div>
        </div>
        <div class="hero-sub" style="margin-bottom:8px;opacity:0.92">试卷结构：${escapeHtml(DATA.meta.examStructure)}</div>
        <div class="stacked-bar" aria-label="掌握进度条">
          <div class="seg-mastered" style="width:${pctMastered}%"></div>
          <div class="seg-fuzzy" style="width:${pctFuzzy}%"></div>
          <div class="seg-forgot" style="width:${pctForgot}%"></div>
        </div>
        <div class="stat-grid">
          <div class="stat-box">
            <div class="stat-val">${s.mastered}</div>
            <div class="stat-lbl">已掌握</div>
          </div>
          <div class="stat-box">
            <div class="stat-val">${s.fuzzy}</div>
            <div class="stat-lbl">模糊</div>
          </div>
          <div class="stat-box">
            <div class="stat-val">${s.forgot}</div>
            <div class="stat-lbl">没记住</div>
          </div>
          <div class="stat-box">
            <div class="stat-val">${s.unseen}</div>
            <div class="stat-lbl">未背</div>
          </div>
        </div>
      </section>

      <div class="quick-grid">
        <button class="quick-btn" data-quick="unmastered">
          <div class="quick-btn-title">🔥 专攻未掌握</div>
          <div class="quick-btn-sub">还剩 ${unmasteredCount} 个考点待攻克</div>
        </button>
        <button class="quick-btn" data-quick="radar">
          <div class="quick-btn-title">🎯 60分案例雷达</div>
          <div class="quick-btn-sub">信号词10秒定位考点</div>
        </button>
        <button class="quick-btn" data-quick="mask-catalog">
          <div class="quick-btn-title">🙈 关键词挖空</div>
          <div class="quick-btn-sub">点击加粗踩分点自测</div>
        </button>
        <button class="quick-btn" data-quick="starred">
          <div class="quick-btn-title">⭐ 重点收藏</div>
          <div class="quick-btn-sub">已收藏 ${starredCount} 个考点</div>
        </button>
      </div>

      <div class="section-head">
        <span>按四大模块背诵（共 ${DATA.meta.totalItems} 考点）</span>
        <span>点击直接刷卡</span>
      </div>

      ${chapters
        .map((ch) => {
          const done = ch.items.filter((x) => state.mastery[x.id] === 'mastered').length;
          const allDone = done === ch.items.length;
          return `
            <div class="chapter-row" data-go-chapter="${escapeHtml(ch.name)}">
              <div>
                <div class="chapter-name">${escapeHtml(ch.name)}</div>
                <div class="chapter-meta">${ch.items.map((x) => `${x.code} ${x.title}`).join(' · ')}</div>
              </div>
              <div class="chapter-right">
                <span class="chapter-pill ${allDone ? 'done' : ''}">${done}/${ch.items.length}</span>
                <span>›</span>
              </div>
            </div>
          `;
        })
        .join('')}
    `;
  }

  function renderFlashcards() {
    const chapters = getChapters();
    const filters = [
      { id: 'all', label: '全部(14)' },
      { id: 'unmastered', label: '未掌握' },
      { id: 'fuzzy', label: '模糊/重背' },
      { id: 'case', label: '案例/论述核心' },
      { id: 'short', label: '基础简答' },
      { id: 'starred', label: '收藏' }
    ];

    let html = `
      <div class="chip-row">
        ${filters
          .map(
            (f) => `<button class="chip ${fcFilter === f.id ? 'active' : ''}" data-fc-filter="${f.id}">${f.label}</button>`
          )
          .join('')}
      </div>
      <div class="toolbar-row">
        <select id="fc-chapter-select" class="select-input" aria-label="按模块筛选">
          <option value="all" ${fcChapter === 'all' ? 'selected' : ''}>全部模块</option>
          ${chapters
            .map(
              (c) =>
                `<option value="${escapeHtml(c.name)}" ${fcChapter === c.name ? 'selected' : ''}>${escapeHtml(c.short)}（${c.items.length}）</option>`
            )
            .join('')}
        </select>
        <div style="display:flex;gap:6px">
          <button id="btn-fc-mask" class="pill-btn ${state.maskMode ? 'active' : ''}">
            ${state.maskMode ? '🙈 关键词遮罩：开' : '👁 关键词遮罩'}
          </button>
          <button id="btn-fc-shuffle" class="pill-btn ${fcShuffle ? 'active' : ''}">🔀 乱序</button>
        </div>
      </div>
    `;

    if (fcQueue.length === 0) {
      html += `
        <div class="card empty-state">
          <div style="font-size:34px;margin-bottom:8px">🎉</div>
          <div style="font-weight:700;color:var(--text);margin-bottom:6px">当前筛选条件下没有待背考点</div>
          <button class="pill-btn primary" data-fc-filter="all">查看全部考点</button>
        </div>
      `;
      $('#app-main').innerHTML = html;
      return;
    }

    if (fcIndex >= fcQueue.length) fcIndex = 0;
    const item = fcQueue[fcIndex];
    const st = getStatusMeta(item.id);
    const isStarred = Boolean(state.starred[item.id]);
    const totalPts = item.points.length;
    const isFullyRevealed = fcRevealedPoints >= totalPts;
    const currentRating = state.mastery[item.id] || '';

    html += `
      <article class="card ${state.maskMode ? 'mask-on' : ''}">
        <div class="card-meta-top">
          <div class="badge-group">
            <span class="code-badge">【${escapeHtml(item.code)}】</span>
            <span class="type-badge">${escapeHtml(item.examType)}</span>
            <span class="status-badge ${st.cls}">${st.label}</span>
          </div>
          <button class="star-btn ${isStarred ? 'starred' : ''}" data-toggle-star="${escapeHtml(item.id)}" aria-label="收藏">
            ${isStarred ? '★' : '☆'}
          </button>
        </div>

        <h2 class="card-title">${escapeHtml(item.title)}</h2>
        <div class="card-sub-meta">
          ${escapeHtml(item.chapterShort)}${item.ref ? ` · ${escapeHtml(item.ref)}` : ''} · 共 ${totalPts} 个区块
        </div>

        ${item.prompt ? `<div class="prompt-quote"><strong>记忆主线：</strong>${escapeHtml(item.prompt)}</div>` : ''}

        ${
          fcRevealedPoints === 0
            ? `
          <div class="recall-box">
            <div class="recall-hint">先根据「记忆主线」在脑中复述理论框架，再点击展开核对</div>
            <div class="reveal-actions">
              <button id="btn-reveal-next" class="pill-btn">逐块展开 (0/${totalPts})</button>
              <button id="btn-reveal-all" class="pill-btn primary">展开全部内容</button>
            </div>
          </div>
        `
            : `
          <div class="answer-body">
            ${renderPointsHtml(item, fcRevealedPoints)}
          </div>
          ${
            !isFullyRevealed
              ? `
            <div class="reveal-actions" style="margin-top:10px">
              <button id="btn-reveal-next" class="pill-btn primary">显示下一块 (${fcRevealedPoints}/${totalPts})</button>
              <button id="btn-reveal-all" class="pill-btn">展开剩余全部</button>
            </div>
          `
              : `
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px">
              <span style="font-size:12px;color:var(--text-muted)">${state.maskMode ? '提示：点击任意遮罩词条即可单独揭晓' : '可开启上方「关键词遮罩」挖空自测'}</span>
              <button id="btn-hide-answer" class="pill-btn" style="padding:4px 10px;font-size:12px">收起答案</button>
            </div>
          `
          }
        `
        }

        <div class="rate-bar">
          <button class="rate-btn forgot ${currentRating === 'forgot' ? 'selected' : ''}" data-rate="forgot" data-id="${escapeHtml(item.id)}">😵 没记住</button>
          <button class="rate-btn fuzzy ${currentRating === 'fuzzy' ? 'selected' : ''}" data-rate="fuzzy" data-id="${escapeHtml(item.id)}">🤔 模糊</button>
          <button class="rate-btn mastered ${currentRating === 'mastered' ? 'selected' : ''}" data-rate="mastered" data-id="${escapeHtml(item.id)}">✅ 已掌握</button>
        </div>

        <div class="nav-pager">
          <button id="btn-fc-prev" class="pill-btn" ${fcIndex === 0 ? 'disabled' : ''}>← 上一考点</button>
          <span class="pager-info">${fcIndex + 1} / ${fcQueue.length}</span>
          <button id="btn-fc-next" class="pill-btn" ${fcIndex >= fcQueue.length - 1 ? 'disabled' : ''}>下一考点 →</button>
        </div>
      </article>
    `;

    $('#app-main').innerHTML = html;
  }

  function renderCatalog() {
    const filters = [
      { id: 'all', label: '全部' },
      { id: 'unmastered', label: '未掌握' },
      { id: 'case', label: '案例/论述核心' },
      { id: 'short', label: '基础简答' },
      { id: 'starred', label: '收藏' }
    ];

    const list = filterItems(catFilter, 'all');
    const allOpen = list.length > 0 && list.every((x) => catOpenSet.has(x.id));

    let html = `
      <div class="chip-row">
        ${filters
          .map(
            (f) => `<button class="chip ${catFilter === f.id ? 'active' : ''}" data-cat-filter="${f.id}">${f.label}</button>`
          )
          .join('')}
      </div>
      <div class="toolbar-row">
        <button id="btn-cat-mask" class="pill-btn ${state.maskMode ? 'active' : ''}">
          ${state.maskMode ? '🙈 关键词遮罩：开' : '👁 开启关键词遮罩'}
        </button>
        <button id="btn-cat-toggle-all" class="pill-btn">
          ${allOpen ? '全部折叠' : '全部展开'}
        </button>
      </div>
    `;

    if (list.length === 0) {
      html += `
        <div class="card empty-state">
          <div style="font-weight:700;color:var(--text);margin-bottom:6px">该筛选下暂无考点</div>
          <button class="pill-btn primary" data-cat-filter="all">显示全部</button>
        </div>
      `;
      $('#app-main').innerHTML = html;
      return;
    }

    const groups = new Map();
    for (const item of list) {
      if (!groups.has(item.chapter)) groups.set(item.chapter, []);
      groups.get(item.chapter).push(item);
    }

    for (const [chapter, items] of groups.entries()) {
      html += `<div class="section-head"><span>${escapeHtml(chapter)}</span><span>${items.length} 考点</span></div>`;
      for (const item of items) {
        const isOpen = catOpenSet.has(item.id);
        const st = getStatusMeta(item.id);
        const isStarred = Boolean(state.starred[item.id]);
        html += `
          <div class="cat-item ${state.maskMode ? 'mask-on' : ''}">
            <div class="cat-header" data-cat-toggle="${escapeHtml(item.id)}">
              <div style="min-width:0">
                <div class="badge-group">
                  <span class="code-badge">【${escapeHtml(item.code)}】</span>
                  <span class="status-badge ${st.cls}">${st.label}</span>
                  ${item.ref ? `<span style="font-size:11px;color:var(--text-muted)">${escapeHtml(item.ref)}</span>` : ''}
                </div>
                <div class="cat-title">${escapeHtml(item.title)}</div>
                <div style="font-size:12px;color:var(--text-muted)">${escapeHtml(item.examType)}</div>
              </div>
              <span style="font-size:14px;color:var(--text-muted);padding-top:4px">${isOpen ? '▲' : '▼'}</span>
            </div>
            ${
              isOpen
                ? `
              <div class="cat-body answer-body">
                ${item.prompt ? `<div class="prompt-quote"><strong>记忆主线：</strong>${escapeHtml(item.prompt)}</div>` : ''}
                ${renderPointsHtml(item, null)}
                <div class="cat-footer">
                  <div style="display:flex;gap:6px">
                    <button class="pill-btn ${state.mastery[item.id] === 'forgot' ? 'active' : ''}" data-cat-rate="forgot" data-id="${escapeHtml(item.id)}" style="padding:4px 9px;font-size:12px">没记住</button>
                    <button class="pill-btn ${state.mastery[item.id] === 'fuzzy' ? 'active' : ''}" data-cat-rate="fuzzy" data-id="${escapeHtml(item.id)}" style="padding:4px 9px;font-size:12px">模糊</button>
                    <button class="pill-btn ${state.mastery[item.id] === 'mastered' ? 'active' : ''}" data-cat-rate="mastered" data-id="${escapeHtml(item.id)}" style="padding:4px 9px;font-size:12px">已掌握</button>
                  </div>
                  <div style="display:flex;gap:6px;align-items:center">
                    <button class="star-btn ${isStarred ? 'starred' : ''}" data-toggle-star="${escapeHtml(item.id)}" style="font-size:18px">${isStarred ? '★' : '☆'}</button>
                    <button class="pill-btn primary" data-jump-fc="${escapeHtml(item.id)}" style="padding:4px 10px;font-size:12px">去刷卡</button>
                  </div>
                </div>
              </div>
            `
                : ''
            }
          </div>
        `;
      }
    }

    $('#app-main').innerHTML = html;
  }

  function renderRadar() {
    const q = radarQuery.trim().toLowerCase();
    const rows = (DATA.radarRows || []).filter((r) => {
      if (!q) return true;
      return (
        r.signals.toLowerCase().includes(q) ||
        r.pointLabel.toLowerCase().includes(q) ||
        r.strategyHtml.toLowerCase().includes(q)
      );
    });

    const templates = DATA.templates || [];

    $('#app-main').innerHTML = `
      <section class="card">
        <div class="section-head" style="margin-top:0">
          <span>🎯 60 分案例分析信号词秒选雷达</span>
          <span>点击任一行直达考点</span>
        </div>
        <input
          id="radar-search"
          class="radar-search"
          type="search"
          placeholder="输入材料关键词秒查考点（如：价格战、涨薪、小微、训斥…）"
          value="${escapeHtml(radarQuery)}"
        />
        <div class="radar-list">
          ${rows
            .map(
              (r) => `
            <div class="radar-row" data-jump-fc="${escapeHtml(r.targetId)}">
              <div class="radar-row-top">
                <span class="radar-point-badge">${escapeHtml(r.pointLabel)}</span>
                <span class="radar-go">去刷卡 →</span>
              </div>
              <div class="radar-signals"><strong>信号词：</strong>${escapeHtml(r.signals)}</div>
              <div class="radar-strategy">${r.strategyHtml}</div>
            </div>
          `
            )
            .join('')}
          ${rows.length === 0 ? '<div class="empty-state" style="padding:18px 0">没有匹配的信号词，换个关键词试试</div>' : ''}
        </div>
      </section>

      <section class="card">
        <div class="section-head" style="margin-top:0">
          <span>✍️ 20 分论述 & 30 分案例万能落笔骨架</span>
        </div>
        <div class="prompt-quote" style="margin-bottom:10px">
          <strong>考场落笔三原则：</strong>简答＝定义/总括句＋分点关键词；论述（20分）＝界定理论 → 分点机制 → 评价/局限 → 结合课件案例；案例（30分）＝精准定性 → 理论要点＋摘引材料 → 剖析利弊/根因 → 提落地对策。
        </div>
        ${templates
          .map(
            (t) => `
          <div class="template-card">
            <div class="template-title">${escapeHtml(t.title)}</div>
            <div class="template-body">${t.bodyHtml}</div>
          </div>
        `
          )
          .join('')}
      </section>
    `;
  }

  function setActiveNav(tab) {
    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tab);
    });
  }

  function render() {
    setActiveNav(currentTab);
    window.scrollTo(0, 0);
    if (currentTab === 'overview') renderOverview();
    else if (currentTab === 'flashcards') renderFlashcards();
    else if (currentTab === 'catalog') renderCatalog();
    else if (currentTab === 'radar') renderRadar();
  }

  // ==================== EVENTS ====================
  document.addEventListener('click', (e) => {
    const target = e.target;

    const kwEl = target.closest('.kw');
    if (kwEl && kwEl.closest('.mask-on')) {
      kwEl.classList.toggle('kw-revealed');
      return;
    }

    if (target.closest('#btn-theme')) {
      applyTheme(getTheme() === 'dark' ? 'light' : 'dark');
      return;
    }

    if (target.closest('#btn-font')) {
      state.fontSize = state.fontSize === 15 ? 17 : state.fontSize === 17 ? 14 : 15;
      saveState();
      applyFontSize();
      return;
    }

    const navBtn = target.closest('.nav-item');
    if (navBtn) {
      currentTab = navBtn.dataset.tab;
      if (currentTab === 'flashcards' && fcQueue.length === 0) buildQueue();
      render();
      return;
    }

    const quickBtn = target.closest('[data-quick]');
    if (quickBtn) {
      const q = quickBtn.dataset.quick;
      if (q === 'unmastered') {
        fcFilter = 'unmastered';
        fcChapter = 'all';
        currentTab = 'flashcards';
        buildQueue();
        render();
      } else if (q === 'radar') {
        currentTab = 'radar';
        render();
      } else if (q === 'starred') {
        fcFilter = 'starred';
        fcChapter = 'all';
        currentTab = 'flashcards';
        buildQueue();
        render();
      } else if (q === 'mask-catalog') {
        state.maskMode = true;
        saveState();
        catFilter = 'all';
        catOpenSet = new Set(DATA.items.map((x) => x.id));
        currentTab = 'catalog';
        render();
      }
      return;
    }

    const chRow = target.closest('[data-go-chapter]');
    if (chRow) {
      fcFilter = 'all';
      fcChapter = chRow.dataset.goChapter;
      currentTab = 'flashcards';
      buildQueue();
      render();
      return;
    }

    const starBtn = target.closest('[data-toggle-star]');
    if (starBtn) {
      const id = starBtn.dataset.toggleStar;
      state.starred[id] = !state.starred[id];
      saveState();
      if (currentTab === 'flashcards') renderFlashcards();
      else if (currentTab === 'catalog') renderCatalog();
      return;
    }

    const fcFilterBtn = target.closest('[data-fc-filter]');
    if (fcFilterBtn) {
      fcFilter = fcFilterBtn.dataset.fcFilter;
      buildQueue();
      renderFlashcards();
      return;
    }

    if (target.closest('#btn-fc-mask')) {
      state.maskMode = !state.maskMode;
      saveState();
      renderFlashcards();
      return;
    }

    if (target.closest('#btn-fc-shuffle')) {
      fcShuffle = !fcShuffle;
      buildQueue();
      renderFlashcards();
      return;
    }

    if (target.closest('#btn-reveal-next')) {
      const item = fcQueue[fcIndex];
      if (item && fcRevealedPoints < item.points.length) {
        fcRevealedPoints++;
        renderFlashcards();
      }
      return;
    }

    if (target.closest('#btn-reveal-all')) {
      const item = fcQueue[fcIndex];
      if (item) {
        fcRevealedPoints = item.points.length;
        renderFlashcards();
      }
      return;
    }

    if (target.closest('#btn-hide-answer')) {
      fcRevealedPoints = 0;
      renderFlashcards();
      return;
    }

    if (target.closest('#btn-fc-prev')) {
      if (fcIndex > 0) {
        fcIndex--;
        fcRevealedPoints = 0;
        renderFlashcards();
        window.scrollTo(0, 0);
      }
      return;
    }

    if (target.closest('#btn-fc-next')) {
      if (fcIndex < fcQueue.length - 1) {
        fcIndex++;
        fcRevealedPoints = 0;
        renderFlashcards();
        window.scrollTo(0, 0);
      }
      return;
    }

    const rateBtn = target.closest('[data-rate]');
    if (rateBtn) {
      const id = rateBtn.dataset.id;
      state.mastery[id] = rateBtn.dataset.rate;
      saveState();
      if (fcIndex < fcQueue.length - 1) {
        fcIndex++;
        fcRevealedPoints = 0;
      }
      renderFlashcards();
      window.scrollTo(0, 0);
      return;
    }

    const catFilterBtn = target.closest('[data-cat-filter]');
    if (catFilterBtn) {
      catFilter = catFilterBtn.dataset.catFilter;
      renderCatalog();
      return;
    }

    if (target.closest('#btn-cat-mask')) {
      state.maskMode = !state.maskMode;
      saveState();
      renderCatalog();
      return;
    }

    if (target.closest('#btn-cat-toggle-all')) {
      const list = filterItems(catFilter, 'all');
      const allOpen = list.length > 0 && list.every((x) => catOpenSet.has(x.id));
      if (allOpen) catOpenSet.clear();
      else list.forEach((x) => catOpenSet.add(x.id));
      renderCatalog();
      return;
    }

    const catToggle = target.closest('[data-cat-toggle]');
    if (catToggle) {
      const id = catToggle.dataset.catToggle;
      if (catOpenSet.has(id)) catOpenSet.delete(id);
      else catOpenSet.add(id);
      renderCatalog();
      return;
    }

    const catRate = target.closest('[data-cat-rate]');
    if (catRate) {
      state.mastery[catRate.dataset.id] = catRate.dataset.catRate;
      saveState();
      renderCatalog();
      return;
    }

    const jumpFc = target.closest('[data-jump-fc]');
    if (jumpFc) {
      const id = jumpFc.dataset.jumpFc;
      if (!id) return;
      fcFilter = 'all';
      fcChapter = 'all';
      fcShuffle = false;
      buildQueue(id);
      currentTab = 'flashcards';
      render();
      return;
    }
  });

  document.addEventListener('change', (e) => {
    if (e.target && e.target.id === 'fc-chapter-select') {
      fcChapter = e.target.value;
      buildQueue();
      renderFlashcards();
    }
  });

  document.addEventListener('input', (e) => {
    if (e.target && e.target.id === 'radar-search') {
      radarQuery = e.target.value;
      renderRadar();
      const input = $('#radar-search');
      if (input) {
        input.focus();
        input.setSelectionRange(radarQuery.length, radarQuery.length);
      }
    }
  });

  // Boot
  applyTheme(getTheme());
  applyFontSize();
  buildQueue();
  render();
})();
