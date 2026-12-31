(function () {
  'use strict';

  const DATA = window.FINANCE_REVIEW_DATA;
  const PRAC = window.FINANCE_PRACTICE_DATA || { meta: { totalItems: 0, counts: { A: 0, B: 0, C: 0 } }, items: [] };
  const STORAGE_KEY = 'myree_grad_finance_v2';
  const THEME_KEY = 'myree_study_theme';

  const defaultState = {
    fontSize: 15,
    mastery: {}, // { [itemId]: 'forgot' | 'fuzzy' | 'mastered' }
    starred: {}, // { [itemId]: true }
    maskMode: false,
    pracStatus: {}, // { [pracId]: 'wrong' | 'doubt' | 'correct' }
    pracStarred: {} // { [pracId]: true }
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
  let fcFilter = 'all'; // all | unmastered | fuzzy | short | essay | starred
  let fcChapter = 'all';
  let fcShuffle = false;
  let fcQueue = [];
  let fcIndex = 0;
  let fcRevealedPoints = 0; // 0 = hidden, N = points shown

  let catFilter = 'all';
  let catOpenSet = new Set();

  // Practice view state
  let pracTier = 'A'; // A | B | C | all | mistakes | starred
  let pracChapter = 'all';
  let pracShuffle = false;
  let pracViewMode = 'card'; // card | list
  let pracFormulaOpen = false;
  let pracQueue = [];
  let pracIndex = 0;
  let pracShowAns = false;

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

  function daysUntilExam() {
    const target = new Date(DATA.meta.examDate + 'T00:00:00');
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.ceil((target - today) / (1000 * 60 * 60 * 24));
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
      if (filter === 'short') return item.category === 'short';
      if (filter === 'essay') return item.category === 'essay' || item.alsoEssay;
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

  // ==================== INLINE SVG DIAGRAMS ====================
  function renderDiagram(type) {
    if (type === 'cml') {
      return `
        <div class="diagram-card">
          <div class="diagram-title">
            <span>📐 必会示意图：图 2-3 资本市场线（CML）与分离定理</span>
            <span>教材 P47</span>
          </div>
          <svg class="diagram-svg" viewBox="0 0 360 215" role="img" aria-label="资本市场线示意图">
            <defs>
              <marker id="arr-cml" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
              </marker>
            </defs>
            <!-- Axes -->
            <line x1="42" y1="185" x2="340" y2="185" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#arr-cml)" />
            <line x1="42" y1="185" x2="42" y2="18" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#arr-cml)" />
            <text x="336" y="203" text-anchor="end" font-size="11" fill="var(--text-muted)">波动率 σ (风险)</text>
            <text x="48" y="24" font-size="11" fill="var(--text-muted)">期望回报率 E(r)</text>

            <!-- Risky efficient frontier curve -->
            <path d="M 118 148 Q 84 126 118 98 Q 162 66 285 48" fill="none" stroke="var(--primary)" stroke-width="2" stroke-dasharray="5 3" />
            <text x="235" y="72" font-size="11" fill="var(--primary)">风险资产有效边界</text>

            <!-- CML straight line from rf (42,145) through tangent (164,84) to (315,10) -->
            <line x1="42" y1="145" x2="310" y2="20" stroke="var(--accent)" stroke-width="2.5" />
            <text x="242" y="34" font-size="11" font-weight="700" fill="var(--accent)">资本市场线 (CML)</text>

            <!-- Risk-free point -->
            <circle cx="42" cy="145" r="4.5" fill="var(--accent)" />
            <text x="34" y="149" text-anchor="end" font-size="12" font-weight="700" fill="var(--text)">r_f</text>

            <!-- Tangent portfolio point -->
            <circle cx="164" cy="88" r="5" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.5" />
            <text x="172" y="102" font-size="11" font-weight="700" fill="var(--ok)">切点组合 (市场组合)</text>

            <!-- Lending vs Borrowing annotations -->
            <text x="98" y="132" font-size="10" fill="var(--text-muted)" transform="rotate(-24 98 132)">保守：贷出无风险资产</text>
            <text x="210" y="79" font-size="10" fill="var(--text-muted)" transform="rotate(-24 210 79)">冒进：借入(卖空)无风险资产</text>
          </svg>
        </div>
      `;
    }

    if (type === 'put-call-parity') {
      return `
        <div class="diagram-card">
          <div class="diagram-title">
            <span>📐 必画示意图：图 12-6 卖权—买权平价关系（考场带尺子！）</span>
            <span>教材 P321</span>
          </div>
          <svg class="diagram-svg" viewBox="0 0 380 185" role="img" aria-label="卖权买权平价关系图">
            <defs>
              <marker id="arr-pcp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
              </marker>
            </defs>

            <!-- LEFT CHART: Stock + Put -->
            <g transform="translate(0, 0)">
              <text x="95" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">组合一：股票 + 看跌期权 (S+P)</text>
              <line x1="28" y1="154" x2="176" y2="154" stroke="var(--text-muted)" stroke-width="1.3" marker-end="url(#arr-pcp)" />
              <line x1="28" y1="154" x2="28" y2="28" stroke="var(--text-muted)" stroke-width="1.3" marker-end="url(#arr-pcp)" />
              <text x="174" y="169" text-anchor="end" font-size="10" fill="var(--text-muted)">股价 S</text>
              <text x="33" y="34" font-size="10" fill="var(--text-muted)">收益</text>

              <!-- 45 deg dashed stock line -->
              <line x1="28" y1="154" x2="156" y2="26" stroke="var(--primary)" stroke-width="1.4" stroke-dasharray="4 3" />
              <text x="58" y="142" font-size="10" fill="var(--primary)">股票(45°)</text>

              <!-- K marker -->
              <line x1="94" y1="88" x2="94" y2="154" stroke="var(--border)" stroke-dasharray="3 3" />
              <text x="94" y="167" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">K</text>
              <text x="22" y="92" text-anchor="end" font-size="11" font-weight="700" fill="var(--text)">K</text>

              <!-- Portfolio solid payoff -->
              <polyline points="28,88 94,88 156,26" fill="none" stroke="var(--accent)" stroke-width="2.8" />
              <text x="116" y="76" font-size="10" font-weight="700" fill="var(--accent)">组合收益</text>
            </g>

            <!-- Divider = sign -->
            <text x="190" y="96" text-anchor="middle" font-size="18" font-weight="800" fill="var(--ok)">=</text>

            <!-- RIGHT CHART: Bond + Call -->
            <g transform="translate(198, 0)">
              <text x="90" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">组合二：无风险债券 + 看涨 (PV(K)+C)</text>
              <line x1="24" y1="154" x2="172" y2="154" stroke="var(--text-muted)" stroke-width="1.3" marker-end="url(#arr-pcp)" />
              <line x1="24" y1="154" x2="24" y2="28" stroke="var(--text-muted)" stroke-width="1.3" marker-end="url(#arr-pcp)" />
              <text x="170" y="169" text-anchor="end" font-size="10" fill="var(--text-muted)">股价 S</text>
              <text x="29" y="34" font-size="10" fill="var(--text-muted)">收益</text>

              <!-- Horizontal dashed bond line K -->
              <line x1="24" y1="88" x2="162" y2="88" stroke="var(--primary)" stroke-width="1.4" stroke-dasharray="4 3" />
              <text x="148" y="102" text-anchor="end" font-size="10" fill="var(--primary)">债券 K</text>

              <!-- K marker -->
              <line x1="90" y1="88" x2="90" y2="154" stroke="var(--border)" stroke-dasharray="3 3" />
              <text x="90" y="167" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">K</text>
              <text x="18" y="92" text-anchor="end" font-size="11" font-weight="700" fill="var(--text)">K</text>

              <!-- Portfolio solid payoff -->
              <polyline points="24,88 90,88 152,26" fill="none" stroke="var(--accent)" stroke-width="2.8" />
              <text x="112" y="76" font-size="10" font-weight="700" fill="var(--accent)">组合收益</text>
            </g>
          </svg>
        </div>
      `;
    }
    return '';
  }

  function renderPointsHtml(item, limitCount = null) {
    const pts = limitCount === null ? item.points : item.points.slice(0, limitCount);
    let html = '';
    if (item.introHtml) {
      html += `<div class="intro-box">${item.introHtml}</div>`;
    }
    if (item.diagram) {
      html += renderDiagram(item.diagram);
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
    const days = daysUntilExam();
    const dLabel = days >= 0 ? `${days} 天` : '已开考';
    const pctMastered = s.total ? (s.mastered / s.total) * 100 : 0;
    const pctFuzzy = s.total ? (s.fuzzy / s.total) * 100 : 0;
    const pctForgot = s.total ? (s.forgot / s.total) * 100 : 0;
    const unmasteredCount = s.total - s.mastered;
    const starredCount = Object.keys(state.starred).filter((k) => state.starred[k]).length;
    const chapters = getChapters();

    $('#app-main').innerHTML = `
      <section class="card hero-card">
        <div class="hero-top">
          <div>
            <h2 class="hero-title">高级财务管理 · 背诵总览</h2>
            <div class="hero-sub">数据源：${escapeHtml(DATA.meta.sourceFile)}（更新 ${escapeHtml(DATA.meta.updatedAt)}）</div>
          </div>
          <div class="exam-pill">
            <strong>${dLabel}</strong>
            <span>${escapeHtml(DATA.meta.examDate)}</span>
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
        <button class="quick-btn" data-quick="unmastered">
          <div class="quick-btn-title">🔥 专攻未掌握</div>
          <div class="quick-btn-sub">还剩 ${unmasteredCount} 题待攻克</div>
        </button>
        <button class="quick-btn" data-quick="practice">
          <div class="quick-btn-title">🧮 计算题库 (${PRAC.items.length}题)</div>
          <div class="quick-btn-sub">A类重点${(PRAC.meta.counts || {}).A || 0} + B/C类 + 公式速查</div>
        </button>
        <button class="quick-btn" data-quick="essay">
          <div class="quick-btn-title">📝 论述题专项</div>
          <div class="quick-btn-sub">2道完整论述（≥450字）</div>
        </button>
        <button class="quick-btn" data-quick="mask-catalog">
          <div class="quick-btn-title">🎯 关键词挖空</div>
          <div class="quick-btn-sub">点击加粗考点逐词自测</div>
        </button>
      </div>

      <div class="section-head">
        <span>按章节背诵（共 ${DATA.meta.totalItems} 题）</span>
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
                <div class="chapter-meta">${ch.items.map((x) => `【${x.code}】`).join(' ')}</div>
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
      { id: 'all', label: '全部' },
      { id: 'unmastered', label: '未掌握' },
      { id: 'fuzzy', label: '模糊/重背' },
      { id: 'short', label: '简答' },
      { id: 'essay', label: '论述' },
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
          <option value="all" ${fcChapter === 'all' ? 'selected' : ''}>全部章节</option>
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
          <div style="font-weight:700;color:var(--text);margin-bottom:6px">当前筛选条件下没有待背题目</div>
          <button class="pill-btn primary" data-fc-filter="all">查看全部题目</button>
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
          ${escapeHtml(item.chapter)}${item.ref ? ` · ${escapeHtml(item.ref)}` : ''} · 共 ${totalPts} 个要点
        </div>

        ${item.prompt ? `<div class="prompt-quote"><strong>适用问法：</strong>${escapeHtml(item.prompt)}</div>` : ''}

        ${
          fcRevealedPoints === 0
            ? `
          <div class="recall-box">
            <div class="recall-hint">先闭眼或在草稿纸上默想核心要点，再点击展开核对</div>
            <div class="reveal-actions">
              <button id="btn-reveal-next" class="pill-btn">逐点展开 (0/${totalPts})</button>
              <button id="btn-reveal-all" class="pill-btn primary">展开全部答案</button>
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
              <button id="btn-reveal-next" class="pill-btn primary">显示下一点 (${fcRevealedPoints}/${totalPts})</button>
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
          <button id="btn-fc-prev" class="pill-btn" ${fcIndex === 0 ? 'disabled' : ''}>← 上一题</button>
          <span class="pager-info">${fcIndex + 1} / ${fcQueue.length}</span>
          <button id="btn-fc-next" class="pill-btn" ${fcIndex >= fcQueue.length - 1 ? 'disabled' : ''}>下一题 →</button>
        </div>
      </article>
    `;

    $('#app-main').innerHTML = html;
  }

  function renderCatalog() {
    const filters = [
      { id: 'all', label: '全部' },
      { id: 'unmastered', label: '未掌握' },
      { id: 'short', label: '简答' },
      { id: 'essay', label: '论述' },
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
          <div style="font-weight:700;color:var(--text);margin-bottom:6px">该筛选下暂无题目</div>
          <button class="pill-btn primary" data-cat-filter="all">显示全部</button>
        </div>
      `;
      $('#app-main').innerHTML = html;
      return;
    }

    // Group by chapter
    const groups = new Map();
    for (const item of list) {
      if (!groups.has(item.chapter)) groups.set(item.chapter, []);
      groups.get(item.chapter).push(item);
    }

    for (const [chapter, items] of groups.entries()) {
      html += `<div class="section-head"><span>${escapeHtml(chapter)}</span><span>${items.length} 题</span></div>`;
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
                ${item.prompt ? `<div class="prompt-quote"><strong>适用问法：</strong>${escapeHtml(item.prompt)}</div>` : ''}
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

  function getPracChapters() {
    const map = new Map();
    for (const item of PRAC.items) {
      if (!map.has(item.chapter)) {
        map.set(item.chapter, { name: item.chapter, short: item.chapterShort, count: 0 });
      }
      map.get(item.chapter).count++;
    }
    return Array.from(map.values());
  }

  function filterPracItems(tier, chapter = 'all') {
    return PRAC.items.filter((item) => {
      if (chapter !== 'all' && item.chapter !== chapter) return false;
      const st = state.pracStatus[item.id];
      if (tier === 'A' || tier === 'B' || tier === 'C') return item.tier === tier;
      if (tier === 'mistakes') return st === 'wrong' || st === 'doubt';
      if (tier === 'starred') return Boolean(state.pracStarred[item.id]);
      return true;
    });
  }

  function buildPracQueue(keepId = null) {
    let list = filterPracItems(pracTier, pracChapter);
    if (pracShuffle) list = shuffle(list);
    pracQueue = list;
    if (keepId) {
      const idx = pracQueue.findIndex((x) => x.id === keepId);
      pracIndex = idx >= 0 ? idx : 0;
    } else {
      pracIndex = 0;
    }
    pracShowAns = false;
  }

  function getPracStatusMeta(id) {
    const st = state.pracStatus[id];
    if (st === 'correct') return { cls: 'mastered', label: '已做对' };
    if (st === 'doubt') return { cls: 'fuzzy', label: '存疑' };
    if (st === 'wrong') return { cls: 'forgot', label: '做错' };
    return { cls: 'unseen', label: '未做' };
  }

  function renderPractice() {
    const rows = DATA.formulaChecklist || [];
    const total = PRAC.items.length;
    let correctCount = 0;
    let mistakeCount = 0;
    for (const item of PRAC.items) {
      const st = state.pracStatus[item.id];
      if (st === 'correct') correctCount++;
      else if (st === 'wrong' || st === 'doubt') mistakeCount++;
    }

    const formulaDrawerHtml = rows.length
      ? `
      <section class="card formula-drawer">
        <div class="formula-drawer-head" id="btn-toggle-formula">
          <span>📐 考场计算公式与两期二叉树防丢分铁律</span>
          <span style="font-size:12px;color:var(--text-muted)">${pracFormulaOpen ? '收起 ▲' : '展开速查 ▼'}</span>
        </div>
        ${
          pracFormulaOpen
            ? `
          <div class="formula-drawer-body">
            <div class="prompt-quote" style="margin-bottom:8px">
              <strong>考场必带：</strong>科学计算器（不给系数表，手算复利/年金现值系数）+ 直尺（画资本市场线 / 卖权—买权平价图 / 两期二叉树 4 张图）。
            </div>
            <div class="table-wrap">
              <table class="study-table">
                <thead>
                  <tr>
                    <th style="min-width:90px">模块</th>
                    <th style="min-width:170px">必背公式 / 铁律</th>
                    <th style="min-width:150px">老师录音特别提醒</th>
                  </tr>
                </thead>
                <tbody>
                  ${rows
                    .map(
                      (r) => `
                    <tr>
                      <td>${r.moduleHtml}</td>
                      <td>${r.formulaHtml}</td>
                      <td>${r.tipHtml}</td>
                    </tr>
                  `
                    )
                    .join('')}
                </tbody>
              </table>
            </div>
          </div>
        `
            : ''
        }
      </section>
      `
      : '';

    const counts = PRAC.meta.counts || { A: 0, B: 0, C: 0 };
    const tiers = [
      { id: 'A', label: `A类重点(${counts.A})` },
      { id: 'B', label: `B类相关(${counts.B})` },
      { id: 'C', label: `C类(${counts.C})` },
      { id: 'all', label: `全部(${total})` },
      { id: 'mistakes', label: `错题/存疑(${mistakeCount})` },
      { id: 'starred', label: '收藏' }
    ];
    const chapters = getPracChapters();

    let html = `
      ${formulaDrawerHtml}
      <div class="prac-summary-bar">
        <span>计算题库 v1.9 · 已做对 <strong>${correctCount}/${total}</strong>${mistakeCount ? ` · 错题/存疑 <strong>${mistakeCount}</strong>` : ''}</span>
        <button id="btn-prac-mode" class="pill-btn" style="padding:3px 9px;font-size:12px">
          ${pracViewMode === 'card' ? '📑 切列表' : '🃏 切刷题'}
        </button>
      </div>
      <div class="chip-row">
        ${tiers
          .map(
            (f) => `<button class="chip ${pracTier === f.id ? 'active' : ''}" data-prac-tier="${f.id}">${f.label}</button>`
          )
          .join('')}
      </div>
      <div class="toolbar-row">
        <select id="prac-chapter-select" class="select-input" aria-label="按章节筛选习题">
          <option value="all" ${pracChapter === 'all' ? 'selected' : ''}>全部章节（${pracQueue.length}题）</option>
          ${chapters
            .map(
              (c) =>
                `<option value="${escapeHtml(c.name)}" ${pracChapter === c.name ? 'selected' : ''}>${escapeHtml(c.short)}（${c.count}）</option>`
            )
            .join('')}
        </select>
        <button id="btn-prac-shuffle" class="pill-btn ${pracShuffle ? 'active' : ''}">🔀 乱序</button>
      </div>
    `;

    if (pracQueue.length === 0) {
      html += `
        <div class="card empty-state">
          <div style="font-size:32px;margin-bottom:8px">🎉</div>
          <div style="font-weight:700;color:var(--text);margin-bottom:6px">当前筛选条件下暂无习题</div>
          <button class="pill-btn primary" data-prac-tier="A">切回 A类重点</button>
        </div>
      `;
      $('#app-main').innerHTML = html;
      return;
    }

    if (pracViewMode === 'list') {
      html += pracQueue
        .map((item) => {
          const st = getPracStatusMeta(item.id);
          return `
            <div class="prac-list-item" data-prac-jump="${escapeHtml(item.id)}">
              <div class="prac-list-top">
                <div class="badge-group">
                  <span class="tier-badge tier-${item.tier}">${item.tier}类</span>
                  <span class="code-badge">${escapeHtml(item.id)}</span>
                  <span class="status-badge ${st.cls}">${st.label}</span>
                </div>
                <span style="font-size:12px;color:var(--text-muted)">${escapeHtml(item.chapterShort)} ›</span>
              </div>
              <div class="prac-list-title">${escapeHtml(item.title)}</div>
            </div>
          `;
        })
        .join('');
      $('#app-main').innerHTML = html;
      return;
    }

    if (pracIndex >= pracQueue.length) pracIndex = 0;
    const item = pracQueue[pracIndex];
    const st = getPracStatusMeta(item.id);
    const isStarred = Boolean(state.pracStarred[item.id]);
    const currentRating = state.pracStatus[item.id] || '';
    const tierLabel = item.tier === 'A' ? 'A类 · 老师重点' : item.tier === 'B' ? 'B类 · 相关训练' : 'C类 · 非重点';

    html += `
      <article class="card">
        <div class="card-meta-top">
          <div class="badge-group">
            <span class="tier-badge tier-${item.tier}">${tierLabel}</span>
            <span class="code-badge">${escapeHtml(item.id)}</span>
            <span class="status-badge ${st.cls}">${st.label}</span>
          </div>
          <button class="star-btn ${isStarred ? 'starred' : ''}" data-prac-star="${escapeHtml(item.id)}" aria-label="收藏习题">
            ${isStarred ? '★' : '☆'}
          </button>
        </div>

        <div class="card-sub-meta" style="margin-top:4px">${escapeHtml(item.chapter)}</div>
        <div class="prac-stem">${item.stemHtml}</div>

        ${
          !pracShowAns
            ? `
          <div class="recall-box">
            <div class="recall-hint">先在草稿纸上独立列式计算，再点击核对参考答案</div>
            <div class="reveal-actions">
              <button id="btn-prac-toggle-ans" class="pill-btn primary">查看参考答案</button>
            </div>
          </div>
        `
            : `
          <div class="prac-answer-box">
            <div class="prac-answer-label">参考答案与关键步骤</div>
            ${item.answerHtml}
          </div>
          <div style="display:flex;justify-content:flex-end;margin-bottom:4px">
            <button id="btn-prac-toggle-ans" class="pill-btn" style="padding:4px 10px;font-size:12px">收起答案</button>
          </div>
        `
        }

        <div class="rate-bar">
          <button class="rate-btn forgot ${currentRating === 'wrong' ? 'selected' : ''}" data-prac-rate="wrong" data-id="${escapeHtml(item.id)}">❌ 做错</button>
          <button class="rate-btn fuzzy ${currentRating === 'doubt' ? 'selected' : ''}" data-prac-rate="doubt" data-id="${escapeHtml(item.id)}">🤔 存疑</button>
          <button class="rate-btn mastered ${currentRating === 'correct' ? 'selected' : ''}" data-prac-rate="correct" data-id="${escapeHtml(item.id)}">✅ 做对</button>
        </div>

        <div class="nav-pager">
          <button id="btn-prac-prev" class="pill-btn" ${pracIndex === 0 ? 'disabled' : ''}>← 上一题</button>
          <span class="pager-info">${pracIndex + 1} / ${pracQueue.length}</span>
          <button id="btn-prac-next" class="pill-btn" ${pracIndex >= pracQueue.length - 1 ? 'disabled' : ''}>下一题 →</button>
        </div>
      </article>
    `;

    $('#app-main').innerHTML = html;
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
    else if (currentTab === 'practice') renderPractice();
  }

  // ==================== EVENTS ====================
  document.addEventListener('click', (e) => {
    const target = e.target;

    // Keyword reveal toggle in mask mode
    const kwEl = target.closest('.kw');
    if (kwEl && kwEl.closest('.mask-on')) {
      kwEl.classList.toggle('kw-revealed');
      return;
    }

    // Theme toggle
    if (target.closest('#btn-theme')) {
      const next = getTheme() === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      return;
    }

    // Font size toggle (15 -> 17 -> 14 -> 15)
    if (target.closest('#btn-font')) {
      state.fontSize = state.fontSize === 15 ? 17 : state.fontSize === 17 ? 14 : 15;
      saveState();
      applyFontSize();
      return;
    }

    // Bottom nav
    const navBtn = target.closest('.nav-item');
    if (navBtn) {
      currentTab = navBtn.dataset.tab;
      if (currentTab === 'flashcards' && fcQueue.length === 0) buildQueue();
      render();
      return;
    }

    // Overview quick actions
    const quickBtn = target.closest('[data-quick]');
    if (quickBtn) {
      const q = quickBtn.dataset.quick;
      if (q === 'unmastered') {
        fcFilter = 'unmastered';
        fcChapter = 'all';
        currentTab = 'flashcards';
        buildQueue();
        render();
      } else if (q === 'practice') {
        currentTab = 'practice';
        render();
      } else if (q === 'essay') {
        fcFilter = 'essay';
        fcChapter = 'all';
        currentTab = 'flashcards';
        buildQueue();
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

    // Overview chapter click
    const chRow = target.closest('[data-go-chapter]');
    if (chRow) {
      fcFilter = 'all';
      fcChapter = chRow.dataset.goChapter;
      currentTab = 'flashcards';
      buildQueue();
      render();
      return;
    }

    // Go tab button
    const goTab = target.closest('[data-go-tab]');
    if (goTab) {
      currentTab = goTab.dataset.goTab;
      if (currentTab === 'flashcards' && fcQueue.length === 0) buildQueue();
      render();
      return;
    }

    // Star toggle
    const starBtn = target.closest('[data-toggle-star]');
    if (starBtn) {
      const id = starBtn.dataset.toggleStar;
      state.starred[id] = !state.starred[id];
      saveState();
      if (currentTab === 'flashcards') renderFlashcards();
      else if (currentTab === 'catalog') renderCatalog();
      return;
    }

    // Flashcards filters & controls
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

    // Self-rating in flashcard
    const rateBtn = target.closest('[data-rate]');
    if (rateBtn) {
      const id = rateBtn.dataset.id;
      const rating = rateBtn.dataset.rate;
      state.mastery[id] = rating;
      saveState();
      if (fcIndex < fcQueue.length - 1) {
        fcIndex++;
        fcRevealedPoints = 0;
      }
      renderFlashcards();
      window.scrollTo(0, 0);
      return;
    }

    // Catalog controls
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

    // Practice tab events
    if (target.closest('#btn-toggle-formula')) {
      pracFormulaOpen = !pracFormulaOpen;
      renderPractice();
      return;
    }

    if (target.closest('#btn-prac-mode')) {
      pracViewMode = pracViewMode === 'card' ? 'list' : 'card';
      renderPractice();
      return;
    }

    const pracTierBtn = target.closest('[data-prac-tier]');
    if (pracTierBtn) {
      pracTier = pracTierBtn.dataset.pracTier;
      buildPracQueue();
      renderPractice();
      return;
    }

    if (target.closest('#btn-prac-shuffle')) {
      pracShuffle = !pracShuffle;
      buildPracQueue();
      renderPractice();
      return;
    }

    const pracJump = target.closest('[data-prac-jump]');
    if (pracJump) {
      const id = pracJump.dataset.pracJump;
      const idx = pracQueue.findIndex((x) => x.id === id);
      if (idx >= 0) pracIndex = idx;
      pracShowAns = false;
      pracViewMode = 'card';
      renderPractice();
      window.scrollTo(0, 0);
      return;
    }

    if (target.closest('#btn-prac-toggle-ans')) {
      pracShowAns = !pracShowAns;
      renderPractice();
      return;
    }

    const pracStar = target.closest('[data-prac-star]');
    if (pracStar) {
      const id = pracStar.dataset.pracStar;
      state.pracStarred[id] = !state.pracStarred[id];
      saveState();
      renderPractice();
      return;
    }

    const pracRate = target.closest('[data-prac-rate]');
    if (pracRate) {
      const id = pracRate.dataset.id;
      state.pracStatus[id] = pracRate.dataset.pracRate;
      saveState();
      if (pracIndex < pracQueue.length - 1) {
        pracIndex++;
        pracShowAns = false;
      }
      renderPractice();
      window.scrollTo(0, 0);
      return;
    }

    if (target.closest('#btn-prac-prev')) {
      if (pracIndex > 0) {
        pracIndex--;
        pracShowAns = false;
        renderPractice();
        window.scrollTo(0, 0);
      }
      return;
    }

    if (target.closest('#btn-prac-next')) {
      if (pracIndex < pracQueue.length - 1) {
        pracIndex++;
        pracShowAns = false;
        renderPractice();
        window.scrollTo(0, 0);
      }
      return;
    }
  });

  document.addEventListener('change', (e) => {
    if (e.target && e.target.id === 'fc-chapter-select') {
      fcChapter = e.target.value;
      buildQueue();
      renderFlashcards();
    } else if (e.target && e.target.id === 'prac-chapter-select') {
      pracChapter = e.target.value;
      buildPracQueue();
      renderPractice();
    }
  });

  // Boot
  if (location.hash === '#practice') currentTab = 'practice';
  applyTheme(getTheme());
  applyFontSize();
  buildQueue();
  buildPracQueue();
  render();
})();
