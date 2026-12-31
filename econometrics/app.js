(function () {
  'use strict';

  const DATA = window.ECONOMETRICS_REVIEW_DATA;
  const STORAGE_KEY = 'myree_grad_econometrics_v1';
  const THEME_KEY = 'myree_study_theme';

  const defaultState = {
    fontSize: 15,
    mastery: {}, // { [itemId]: 'forgot' | 'fuzzy' | 'mastered' }
    starred: {}, // { [itemId]: true }
    maskMode: false,
    selfChecked: {} // { [idx]: true }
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

  function typesetMath(el) {
    if (!el || typeof window.renderMathInElement !== 'function') return;
    try {
      window.renderMathInElement(el, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
        throwOnError: false
      });
    } catch {}
  }

  // View state
  let currentTab = 'overview';
  let fcFilter = 'weak'; // weak | all | unmastered | fuzzy | star | compare | starred
  let fcChapter = 'all';
  let fcShuffle = false;
  let fcQueue = [];
  let fcIndex = 0;
  let fcRevealed = false;

  let catFilter = 'all';
  let catOpenSet = new Set();

  let formulaMask = true;
  let revealedFormulaIdx = new Set();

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
        map.set(item.chapter, { name: item.chapter, short: item.chapterShort, items: [] });
      }
      map.get(item.chapter).items.push(item);
    }
    return Array.from(map.values());
  }

  function filterItems(filter, chapter = 'all') {
    return DATA.items.filter((item) => {
      if (chapter !== 'all' && item.chapter !== chapter) return false;
      const m = state.mastery[item.id];
      if (filter === 'weak') return Boolean(item.isWeak);
      if (filter === 'unmastered') return m !== 'mastered';
      if (filter === 'fuzzy') return m === 'fuzzy' || m === 'forgot';
      if (filter === 'star') return Boolean(item.isStar);
      if (filter === 'compare') return item.category === 'compare';
      if (filter === 'starred') return Boolean(state.starred[item.id]);
      return true;
    });
  }

  function buildQueue(keepId = null) {
    let list = filterItems(fcFilter, fcChapter);
    if (fcShuffle) list = shuffle(list);
    fcQueue = list;
    if (keepId) {
      const idx = fcQueue.findIndex((x) => x.id === keepId);
      fcIndex = idx >= 0 ? idx : 0;
    } else {
      fcIndex = 0;
    }
    fcRevealed = false;
  }

  function renderWeakNotes(item) {
    if (!item.weakNotes || !item.weakNotes.length) return '';
    return `
      <div class="weak-callout">
        <div class="weak-callout-title">⚠️ 个人易错警示（两轮薄弱点）</div>
        ${item.weakNotes.map((n) => `<div class="weak-callout-line">${n}</div>`).join('')}
      </div>
    `;
  }

  // ==================== VIEWS ====================
  function renderOverview() {
    const s = getStats();
    const pctMastered = s.total ? (s.mastered / s.total) * 100 : 0;
    const pctFuzzy = s.total ? (s.fuzzy / s.total) * 100 : 0;
    const pctForgot = s.total ? (s.forgot / s.total) * 100 : 0;
    const chapters = getChapters();

    $('#app-main').innerHTML = `
      <section class="card hero-card econ-hero">
        <div class="hero-top">
          <div>
            <h2 class="hero-title">计量经济学 · 公式与薄弱点总览</h2>
            <div class="hero-sub">孟勇刚 28 考点 + 个人薄弱点专项（${escapeHtml(DATA.meta.updatedAt)}）</div>
          </div>
          <div class="exam-pill">
            <strong>${DATA.meta.weakCount}卡</strong>
            <span>个人薄弱</span>
          </div>
        </div>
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
        <button class="quick-btn" data-quick="weak">
          <div class="quick-btn-title">🔥 专攻个人薄弱点</div>
          <div class="quick-btn-sub">共 ${DATA.meta.weakCount} 张高频易错卡</div>
        </button>
        <button class="quick-btn" data-quick="formulas">
          <div class="quick-btn-title">📐 29条公式遮罩默写</div>
          <div class="quick-btn-sub">遮住右列点击核对 + 自检表</div>
        </button>
        <button class="quick-btn" data-quick="compare">
          <div class="quick-btn-title">⚖️ 跨章易混对比</div>
          <div class="quick-btn-sub">统计学主线 + 附录A四张表</div>
        </button>
        <button class="quick-btn" data-quick="unmastered">
          <div class="quick-btn-title">🚀 刷全部未掌握</div>
          <div class="quick-btn-sub">还剩 ${s.total - s.mastered} / ${s.total} 张卡</div>
        </button>
      </div>

      <div class="section-head">
        <span>按章节刷卡（共 ${DATA.meta.totalItems} 张）</span>
        <span>点击直接进入</span>
      </div>

      ${chapters
        .map((ch) => {
          const done = ch.items.filter((x) => state.mastery[x.id] === 'mastered').length;
          const weakInCh = ch.items.filter((x) => x.isWeak).length;
          const allDone = done === ch.items.length;
          return `
            <div class="chapter-row" data-go-chapter="${escapeHtml(ch.name)}">
              <div>
                <div class="chapter-name">${escapeHtml(ch.name)}${weakInCh ? ` <span class="mini-weak-tag">薄弱 ${weakInCh}</span>` : ''}</div>
                <div class="chapter-meta">${ch.items.map((x) => x.code).join(' · ')}</div>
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
      { id: 'weak', label: `🔥 个人薄弱(${DATA.meta.weakCount})` },
      { id: 'all', label: `全部(${DATA.meta.totalItems})` },
      { id: 'unmastered', label: '未掌握' },
      { id: 'fuzzy', label: '模糊/重背' },
      { id: 'star', label: `★ 重点(${DATA.meta.starCount})` },
      { id: 'compare', label: `易混对比(${DATA.meta.compareCount})` },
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
        <select id="fc-chapter-select" class="select-input" aria-label="按章节筛选">
          <option value="all" ${fcChapter === 'all' ? 'selected' : ''}>全部章节（${fcQueue.length}）</option>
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
          <div style="font-weight:700;color:var(--text);margin-bottom:6px">当前筛选条件下没有待背卡片</div>
          <button class="pill-btn primary" data-fc-filter="all">查看全部卡片</button>
        </div>
      `;
      $('#app-main').innerHTML = html;
      return;
    }

    if (fcIndex >= fcQueue.length) fcIndex = 0;
    const item = fcQueue[fcIndex];
    const st = getStatusMeta(item.id);
    const isStarred = Boolean(state.starred[item.id]);
    const currentRating = state.mastery[item.id] || '';

    html += `
      <article class="card ${state.maskMode ? 'mask-on' : ''}">
        <div class="card-meta-top">
          <div class="badge-group">
            <span class="code-badge">${escapeHtml(item.code)}</span>
            ${item.isWeak ? '<span class="weak-badge">🔥 个人薄弱</span>' : ''}
            ${item.isStar ? '<span class="type-badge">★ 重点辨析</span>' : ''}
            <span class="status-badge ${st.cls}">${st.label}</span>
          </div>
          <button class="star-btn ${isStarred ? 'starred' : ''}" data-toggle-star="${escapeHtml(item.id)}" aria-label="收藏">
            ${isStarred ? '★' : '☆'}
          </button>
        </div>

        <h2 class="card-title">${escapeHtml(item.title)}</h2>
        <div class="card-sub-meta">${escapeHtml(item.chapter)}</div>

        ${
          !fcRevealed
            ? `
          <div class="recall-box">
            <div class="recall-hint">先遮住公式与结论，在脑中或草稿纸上默写公式、适用条件与统计意义</div>
            <div class="reveal-actions">
              <button id="btn-reveal-card" class="pill-btn primary">展开公式与解析</button>
            </div>
          </div>
        `
            : `
          <div class="answer-body econ-body">
            ${item.bodyHtml}
            ${renderWeakNotes(item)}
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px">
            <span style="font-size:12px;color:var(--text-muted)">${state.maskMode ? '提示：点击任意遮罩词条即可单独揭晓' : '可开启上方「关键词遮罩」挖空自测'}</span>
            <button id="btn-hide-card" class="pill-btn" style="padding:4px 10px;font-size:12px">收起内容</button>
          </div>
        `
        }

        <div class="rate-bar">
          <button class="rate-btn forgot ${currentRating === 'forgot' ? 'selected' : ''}" data-rate="forgot" data-id="${escapeHtml(item.id)}">😵 没记住</button>
          <button class="rate-btn fuzzy ${currentRating === 'fuzzy' ? 'selected' : ''}" data-rate="fuzzy" data-id="${escapeHtml(item.id)}">🤔 模糊</button>
          <button class="rate-btn mastered ${currentRating === 'mastered' ? 'selected' : ''}" data-rate="mastered" data-id="${escapeHtml(item.id)}">✅ 已掌握</button>
        </div>

        <div class="nav-pager">
          <button id="btn-fc-prev" class="pill-btn" ${fcIndex === 0 ? 'disabled' : ''}>← 上一卡</button>
          <span class="pager-info">${fcIndex + 1} / ${fcQueue.length}</span>
          <button id="btn-fc-next" class="pill-btn" ${fcIndex >= fcQueue.length - 1 ? 'disabled' : ''}>下一卡 →</button>
        </div>
      </article>
    `;

    const main = $('#app-main');
    main.innerHTML = html;
    typesetMath(main);
  }

  function renderCatalog() {
    const filters = [
      { id: 'all', label: '全部' },
      { id: 'weak', label: '🔥 个人薄弱' },
      { id: 'unmastered', label: '未掌握' },
      { id: 'compare', label: '易混对比' },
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
          <div style="font-weight:700;color:var(--text);margin-bottom:6px">该筛选下暂无卡片</div>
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
      html += `<div class="section-head"><span>${escapeHtml(chapter)}</span><span>${items.length} 卡</span></div>`;
      for (const item of items) {
        const isOpen = catOpenSet.has(item.id);
        const st = getStatusMeta(item.id);
        const isStarred = Boolean(state.starred[item.id]);
        html += `
          <div class="cat-item ${state.maskMode ? 'mask-on' : ''}">
            <div class="cat-header" data-cat-toggle="${escapeHtml(item.id)}">
              <div style="min-width:0">
                <div class="badge-group">
                  <span class="code-badge">${escapeHtml(item.code)}</span>
                  ${item.isWeak ? '<span class="weak-badge">🔥 薄弱</span>' : ''}
                  <span class="status-badge ${st.cls}">${st.label}</span>
                </div>
                <div class="cat-title">${escapeHtml(item.title)}</div>
              </div>
              <span style="font-size:14px;color:var(--text-muted);padding-top:4px">${isOpen ? '▲' : '▼'}</span>
            </div>
            ${
              isOpen
                ? `
              <div class="cat-body answer-body econ-body">
                ${item.bodyHtml}
                ${renderWeakNotes(item)}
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

    const main = $('#app-main');
    main.innerHTML = html;
    typesetMath(main);
  }

  function renderFormulas() {
    const rows = DATA.formulaRows || [];
    const weakList = DATA.weakChecklist || [];
    const checks = DATA.selfChecks || [];
    const checkedCount = checks.filter((_, i) => state.selfChecked[i]).length;

    const html = `
      <section class="card">
        <div class="section-head" style="margin-top:0">
          <span>📐 附录 B：29 条考场公式默写表</span>
          <button id="btn-formula-mask" class="pill-btn ${formulaMask ? 'active' : ''}" style="padding:4px 10px;font-size:12px">
            ${formulaMask ? '🙈 遮住右列：开' : '👁 全部显示'}
          </button>
        </div>
        <div class="prompt-quote" style="margin-bottom:10px">
          <strong>默写方法：</strong>看左侧「考场提示词」，先在脑中或纸上默写公式，再<strong>点击右侧遮罩区</strong>核对！
        </div>
        <div class="formula-drill-list">
          ${rows
            .map((r, idx) => {
              const hidden = formulaMask && !revealedFormulaIdx.has(idx);
              return `
                <div class="formula-drill-row" data-formula-idx="${idx}">
                  <div class="formula-drill-prompt">${r.promptHtml}</div>
                  <div class="formula-drill-ans ${hidden ? 'is-masked' : ''}">
                    ${hidden ? '<span class="mask-hint">点击核对公式</span>' : r.formulaHtml}
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>
      </section>

      <section class="card">
        <div class="section-head" style="margin-top:0">
          <span>🎯 附录 C：个人薄弱点优先级清单</span>
          <span>P1 高优 / P2 巩固</span>
        </div>
        <div class="table-wrap">
          <table class="study-table">
            <thead>
              <tr>
                <th style="width:48px">级</th>
                <th style="min-width:110px">待复测专题</th>
                <th style="min-width:170px">不看手册达成标准</th>
              </tr>
            </thead>
            <tbody>
              ${weakList
                .map(
                  (w) => `
                <tr>
                  <td><span class="prio-badge ${w.priority === 'P1' ? 'p1' : 'p2'}">${escapeHtml(w.priority)}</span></td>
                  <td><strong>${escapeHtml(w.topic)}</strong><div style="font-size:11px;color:var(--text-muted)">${escapeHtml(w.evidence)}</div></td>
                  <td>${escapeHtml(w.standard)}</td>
                </tr>
              `
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </section>

      <section class="card">
        <div class="section-head" style="margin-top:0">
          <span>✅ 第三轮无提示考前自检</span>
          <span>已完成 ${checkedCount}/${checks.length}</span>
        </div>
        <div class="selfcheck-list">
          ${checks
            .map((c, idx) => {
              const done = Boolean(state.selfChecked[idx]);
              return `
                <label class="selfcheck-item ${done ? 'done' : ''}">
                  <input type="checkbox" data-selfcheck="${idx}" ${done ? 'checked' : ''} />
                  <span>${escapeHtml(c)}</span>
                </label>
              `;
            })
            .join('')}
        </div>
      </section>
    `;

    const main = $('#app-main');
    main.innerHTML = html;
    typesetMath(main);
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
    else if (currentTab === 'formulas') renderFormulas();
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
      if (q === 'formulas') {
        currentTab = 'formulas';
        render();
      } else {
        fcFilter = q;
        fcChapter = 'all';
        currentTab = 'flashcards';
        buildQueue();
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

    if (target.closest('#btn-reveal-card')) {
      fcRevealed = true;
      renderFlashcards();
      return;
    }

    if (target.closest('#btn-hide-card')) {
      fcRevealed = false;
      renderFlashcards();
      return;
    }

    if (target.closest('#btn-fc-prev')) {
      if (fcIndex > 0) {
        fcIndex--;
        fcRevealed = false;
        renderFlashcards();
        window.scrollTo(0, 0);
      }
      return;
    }

    if (target.closest('#btn-fc-next')) {
      if (fcIndex < fcQueue.length - 1) {
        fcIndex++;
        fcRevealed = false;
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
        fcRevealed = false;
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
      fcFilter = 'all';
      fcChapter = 'all';
      fcShuffle = false;
      buildQueue(id);
      currentTab = 'flashcards';
      render();
      return;
    }

    // Formula drill tab events
    if (target.closest('#btn-formula-mask')) {
      formulaMask = !formulaMask;
      revealedFormulaIdx.clear();
      renderFormulas();
      return;
    }

    const fRow = target.closest('[data-formula-idx]');
    if (fRow && formulaMask) {
      const idx = Number(fRow.dataset.formulaIdx);
      if (revealedFormulaIdx.has(idx)) revealedFormulaIdx.delete(idx);
      else revealedFormulaIdx.add(idx);
      renderFormulas();
      return;
    }
  });

  document.addEventListener('change', (e) => {
    if (e.target && e.target.id === 'fc-chapter-select') {
      fcChapter = e.target.value;
      buildQueue();
      renderFlashcards();
    } else if (e.target && e.target.dataset && e.target.dataset.selfcheck !== undefined) {
      const idx = Number(e.target.dataset.selfcheck);
      state.selfChecked[idx] = e.target.checked;
      saveState();
      renderFormulas();
    }
  });

  // Boot
  if (location.hash === '#formulas') currentTab = 'formulas';
  else if (location.hash === '#flashcards') currentTab = 'flashcards';
  applyTheme(getTheme());
  applyFontSize();
  buildQueue();
  render();
})();
