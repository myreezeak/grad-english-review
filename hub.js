(function () {
  'use strict';

  const THEME_KEY = 'myree_study_theme';
  const FIN_STORAGE_KEY = 'myree_grad_finance_v2';
  const MGMT_STORAGE_KEY = 'myree_grad_management_v1';
  const ECON_STORAGE_KEY = 'myree_grad_econometrics_v1';
  const ENG_STORAGE_KEY = 'myree_grad_english_v1';

  // Reserved subjects — flip status to 'ready' and add href when built
  const RESERVED_SUBJECTS = [
    {
      id: 'micro',
      icon: '📈',
      name: '微观经济学',
      note: '预留：核心模型、背诵与习题'
    }
  ];

  function getTheme() {
    const shared = localStorage.getItem(THEME_KEY);
    if (shared === 'dark' || shared === 'light') return shared;
    try {
      const eng = JSON.parse(localStorage.getItem(ENG_STORAGE_KEY) || '{}');
      if (eng.theme === 'dark' || eng.theme === 'light') return eng.theme;
    } catch {}
    return 'light';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {}
  }

  function loadJson(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || '{}') || {};
    } catch {
      return {};
    }
  }

  function daysUntil(dateStr) {
    if (!dateStr) return null;
    const target = new Date(dateStr + 'T00:00:00');
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.ceil((target - today) / (1000 * 60 * 60 * 24));
  }

  function getFinanceSummary() {
    const data = window.FINANCE_REVIEW_DATA || { meta: { totalItems: 0, examDate: '2027-01-05' }, items: [] };
    const saved = loadJson(FIN_STORAGE_KEY);
    const mastery = saved.mastery || {};
    const total = data.items.length;
    let mastered = 0;
    let fuzzy = 0;
    let forgot = 0;
    for (const item of data.items) {
      const m = mastery[item.id];
      if (m === 'mastered') mastered++;
      else if (m === 'fuzzy') fuzzy++;
      else if (m === 'forgot') forgot++;
    }
    const pct = total ? Math.round((mastered / total) * 100) : 0;
    return {
      total,
      shortCount: data.meta.shortCount || 0,
      essayCount: data.meta.essayCount || 0,
      mastered,
      fuzzy,
      forgot,
      pct,
      examDate: data.meta.examDate || '2027-01-05'
    };
  }

  function getManagementSummary() {
    const data = window.MANAGEMENT_REVIEW_DATA || { meta: { totalItems: 0 }, items: [] };
    const saved = loadJson(MGMT_STORAGE_KEY);
    const mastery = saved.mastery || {};
    const total = data.items.length;
    let mastered = 0;
    let fuzzy = 0;
    let forgot = 0;
    for (const item of data.items) {
      const m = mastery[item.id];
      if (m === 'mastered') mastered++;
      else if (m === 'fuzzy') fuzzy++;
      else if (m === 'forgot') forgot++;
    }
    const pct = total ? Math.round((mastered / total) * 100) : 0;
    return {
      total,
      mastered,
      fuzzy,
      forgot,
      pct
    };
  }

  function getEconometricsSummary() {
    const data = window.ECONOMETRICS_REVIEW_DATA || { meta: { totalItems: 0, weakCount: 0, formulaCount: 0 }, items: [] };
    const saved = loadJson(ECON_STORAGE_KEY);
    const mastery = saved.mastery || {};
    const total = data.items.length;
    let mastered = 0;
    let fuzzy = 0;
    for (const item of data.items) {
      const m = mastery[item.id];
      if (m === 'mastered') mastered++;
      else if (m === 'fuzzy') fuzzy++;
    }
    const pct = total ? Math.round((mastered / total) * 100) : 0;
    return {
      total,
      weakCount: data.meta.weakCount || 0,
      formulaCount: data.meta.formulaCount || 0,
      mastered,
      fuzzy,
      pct
    };
  }

  function getEnglishSummary() {
    const data = window.ENGLISH_REVIEW_DATA || { units: [] };
    const saved = loadJson(ENG_STORAGE_KEY);
    const mcqMastered = saved.mcqMastered || {};
    const mcqMistakes = saved.mcqMistakes || {};
    const clozeMistakes = saved.clozeMistakes || {};
    let mcqTotal = 0;
    let mcqDone = 0;
    for (const u of data.units || []) {
      for (const q of u.mcqs || []) {
        mcqTotal++;
        if (mcqMastered[q.id]) mcqDone++;
      }
    }
    const mistakes = Object.keys(mcqMistakes).length + Object.keys(clozeMistakes).length;
    const pct = mcqTotal ? Math.round((mcqDone / mcqTotal) * 100) : 0;
    return {
      units: (data.units || []).length,
      mcqTotal,
      mcqDone,
      mistakes,
      pct
    };
  }

  function render() {
    const fin = getFinanceSummary();
    const mgmt = getManagementSummary();
    const econ = getEconometricsSummary();
    const eng = getEnglishSummary();
    const dFin = daysUntil(fin.examDate);
    const dLabel = dFin !== null && dFin >= 0 ? `${dFin} 天` : '已开考';

    const main = document.getElementById('hub-main');
    main.innerHTML = `
      <section class="hero-card">
        <div class="hero-row">
          <div>
            <h2 class="hero-title">随时随地 · 手机高效背诵</h2>
            <p class="hero-desc">所有学习进度自动保存在本机浏览器，离线也能打开复习。</p>
          </div>
          <div class="countdown-pill">
            <div class="countdown-num">${dLabel}</div>
            <div class="countdown-label">距财管考试</div>
          </div>
        </div>
        <div class="hero-stats">
          <div class="hero-stat">
            <div class="hero-stat-val">4</div>
            <div class="hero-stat-lbl">已上线学科</div>
          </div>
          <div class="hero-stat">
            <div class="hero-stat-val">${fin.mastered}/${fin.total}</div>
            <div class="hero-stat-lbl">财管考场背诵</div>
          </div>
          <div class="hero-stat">
            <div class="hero-stat-val">${econ.mastered}/${econ.total}</div>
            <div class="hero-stat-lbl">计量薄弱背诵</div>
          </div>
        </div>
      </section>

      <div class="section-label">
        <span>当前复习学科</span>
        <span>点击直接进入</span>
      </div>

      <a class="subject-card featured" href="./finance/index.html">
        <div class="subject-top">
          <div class="subject-title-group">
            <div class="subject-icon finance">📊</div>
            <div>
              <h3 class="subject-name">高级财务管理</h3>
              <div class="subject-sub">考场直接默写版 · 考试日期 ${fin.examDate}</div>
            </div>
          </div>
          <span class="enter-pill">去背诵 →</span>
        </div>
        <div class="tag-row">
          <span class="tag ok">${fin.essayCount} 论述(≥450字) + ${fin.shortCount} 简答</span>
          <span class="tag">关键词遮罩</span>
          <span class="tag">内置2张考点图</span>
          <span class="tag ok">106道计算习题(A/B/C)</span>
        </div>
        <div class="progress-wrap">
          <div class="progress-meta">
            <span>已掌握 ${fin.mastered} / ${fin.total}${fin.fuzzy ? ` · 模糊 ${fin.fuzzy}` : ''}</span>
            <span>${fin.pct}%</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" style="width:${fin.pct}%"></div>
          </div>
        </div>
      </a>

      <a class="subject-card management" href="./management/index.html">
        <div class="subject-top">
          <div class="subject-title-group">
            <div class="subject-icon management">🧭</div>
            <div>
              <h3 class="subject-name">中级管理学</h3>
              <div class="subject-sub">考场背诵手册 v2.0 · 何凌阳课件 + 教材补全</div>
            </div>
          </div>
          <span class="enter-pill">去背诵 →</span>
        </div>
        <div class="tag-row">
          <span class="tag ok">${mgmt.total} 核心考点 · 4大模块</span>
          <span class="tag">60分案例雷达</span>
          <span class="tag">关键词遮罩</span>
          <span class="tag">含2处教材补充</span>
        </div>
        <div class="progress-wrap">
          <div class="progress-meta">
            <span>已掌握 ${mgmt.mastered} / ${mgmt.total}${mgmt.fuzzy ? ` · 模糊 ${mgmt.fuzzy}` : ''}</span>
            <span>${mgmt.pct}%</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" style="width:${mgmt.pct}%"></div>
          </div>
        </div>
      </a>

      <a class="subject-card econometrics" href="./econometrics/index.html?v=20261231c">
        <div class="subject-top">
          <div class="subject-title-group">
            <div class="subject-icon econometrics">📐</div>
            <div>
              <h3 class="subject-name">计量经济学</h3>
              <div class="subject-sub">公式原理与个人薄弱点手册 · 孟勇刚 28 考点</div>
            </div>
          </div>
          <span class="enter-pill">去背诵 →</span>
        </div>
        <div class="tag-row">
          <span class="tag ok">${econ.total} 闪卡 · ${econ.weakCount} 个人薄弱</span>
          <span class="tag">${econ.formulaCount} 条公式遮罩默写</span>
          <span class="tag">KaTeX 高清公式</span>
          <span class="tag">跨章易混对比</span>
        </div>
        <div class="progress-wrap">
          <div class="progress-meta">
            <span>已掌握 ${econ.mastered} / ${econ.total}${econ.fuzzy ? ` · 模糊 ${econ.fuzzy}` : ''}</span>
            <span>${econ.pct}%</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" style="width:${econ.pct}%"></div>
          </div>
        </div>
      </a>

      <a class="subject-card secondary" href="./english/index.html">
        <div class="subject-top">
          <div class="subject-title-group">
            <div class="subject-icon english">📘</div>
            <div>
              <h3 class="subject-name">研究生英语</h3>
              <div class="subject-sub">Graduate English (1) · 进度已保留</div>
            </div>
          </div>
          <span class="enter-pill">去刷题 →</span>
        </div>
        <div class="tag-row">
          <span class="tag ok">${eng.units} 单元精读翻译</span>
          <span class="tag">完形四选一</span>
          <span class="tag">${eng.mcqTotal} 道单选原题</span>
          ${eng.mistakes > 0 ? `<span class="tag warn">待清错题 ${eng.mistakes}</span>` : ''}
        </div>
        <div class="progress-wrap">
          <div class="progress-meta">
            <span>单选已掌握 ${eng.mcqDone} / ${eng.mcqTotal}</span>
            <span>${eng.pct}%</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" style="width:${eng.pct}%"></div>
          </div>
        </div>
      </a>

      <div class="section-label">
        <span>预留学科位置</span>
        <span>后续按需扩展</span>
      </div>

      <div class="placeholder-grid">
        ${RESERVED_SUBJECTS.map(
          (s) => `
          <div class="placeholder-card">
            <div class="placeholder-head">
              <span class="placeholder-icon">${s.icon}</span>
              <span class="placeholder-badge">待上线</span>
            </div>
            <div class="placeholder-name">${s.name}</div>
            <div class="placeholder-note">${s.note}</div>
          </div>
        `
        ).join('')}
      </div>

      <div class="footer-tip">提示：在手机浏览器点「添加到主屏幕」，即可像原生 App 一样一键复习</div>
    `;
  }

  let theme = getTheme();
  applyTheme(theme);

  document.getElementById('btn-theme').addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    applyTheme(theme);
  });

  render();
})();
