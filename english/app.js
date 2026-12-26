(function () {
  'use strict';

  const DATA = window.ENGLISH_REVIEW_DATA;
  const STORAGE_KEY = 'myree_grad_english_v1';

  const defaultState = {
    theme: 'light',
    readSize: 16,
    shuffleOptions: true,
    shuffleQuestions: false,
    mcqMastered: {},     // { [qId]: true }
    mcqMistakes: {},     // { [qId]: { count, lastWrong } }
    clozeStatus: {},     // { [blankKey]: 'correct' | 'wrong' }
    clozeMistakes: {},   // { [blankKey]: { unit, sentenceId, word, hint, count } }
    starredSentences: {} // { [sId]: true }
  };

  function cloneDefault() {
    return JSON.parse(JSON.stringify(defaultState));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDefault();
      return Object.assign(cloneDefault(), JSON.parse(raw));
    } catch (e) {
      return cloneDefault();
    }
  }

  let state = loadState();
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
    updateBadges();
  }

  // View state
  let currentTab = 'home';
  let subView = null; // null | 'cheatsheet' | 'starred'
  let activeUnit = DATA.units[0].unit;
  let revealAllZh = false;
  let onlyStarredInReader = false;
  let openSentences = new Set();

  // MCQ session state
  let mcqUnitFilter = 'all'; // 'all' | unitNumber | 'mistakes'
  let mcqQueue = [];
  let mcqIdx = 0;
  let mcqAnswered = null; // { chosenText, isCorrect, renderedOptions }
  let cheatFilter = 'all';
  let cheatMask = false;
  let cheatRevealed = new Set();

  // Cloze sheet state
  let activeBlankList = [];
  let activeBlankIndex = -1;

  // Helpers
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

  function getUnit(num) {
    return DATA.units.find((u) => u.unit === Number(num)) || DATA.units[0];
  }

  function getAllMcqs() {
    return DATA.units.flatMap((u) => u.mcqs.map((q) => ({ ...q, unit: u.unit, unitTitle: u.title })));
  }

  function getUnitStats(u) {
    const mcqTotal = u.mcqs.length;
    const mcqDone = u.mcqs.filter((q) => state.mcqMastered[q.id]).length;
    let clozeTotal = 0;
    let clozeDone = 0;
    for (const p of u.paragraphs) {
      for (const s of p.sentences) {
        for (let i = 0; i < (s.blanks || []).length; i++) {
          clozeTotal++;
          if (state.clozeStatus[`${s.id}#${i}`] === 'correct') clozeDone++;
        }
      }
    }
    return { mcqTotal, mcqDone, clozeTotal, clozeDone };
  }

  function getTotalMistakeCount() {
    return Object.keys(state.mcqMistakes).length + Object.keys(state.clozeMistakes).length;
  }

  function daysUntilExam() {
    const target = new Date(DATA.meta.examDate + 'T00:00:00');
    const now = new Date();
    const diff = Math.ceil((target - now) / (1000 * 60 * 60 * 24));
    return diff;
  }

  function applyTheme() {
    const shared = localStorage.getItem('myree_study_theme');
    if (shared && shared !== state.theme) {
      state.theme = shared;
    }
    document.documentElement.setAttribute('data-theme', state.theme);
    document.documentElement.style.setProperty('--read-size', state.readSize + 'px');
  }

  function updateBadges() {
    const badge = $('#nav-mistake-badge');
    const count = getTotalMistakeCount();
    if (count > 0) {
      badge.textContent = count > 99 ? '99+' : String(count);
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }
  }

  function setHeader(title, sub, showBack = false) {
    $('#topbar-title').textContent = title;
    $('#topbar-sub').textContent = sub;
    $('#btn-back').classList.toggle('hidden', !showBack);
    const hubBtn = $('#btn-hub');
    if (hubBtn) hubBtn.classList.toggle('hidden', showBack);
  }

  function setActiveNav(tab) {
    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tab);
    });
  }

  // ==================== HOME VIEW ====================
  function renderHome() {
    setHeader('英语期末刷题本', 'Graduate English Integrated Course (1)', false);
    const allMcqs = getAllMcqs();
    const totalMcqDone = allMcqs.filter((q) => state.mcqMastered[q.id]).length;
    const totalBlanks = DATA.meta.stats.blanks;
    const totalClozeDone = Object.values(state.clozeStatus).filter((v) => v === 'correct').length;
    const starCount = Object.keys(state.starredSentences).length;
    const mistakeCount = getTotalMistakeCount();
    const days = daysUntilExam();
    const countdownText = days > 0 ? `距 1.4 考试 ${days} 天` : days === 0 ? '今天考试 · 加油！' : '期末复习归档';

    let html = `
      <div class="card hero-card">
        <div class="hero-top">
          <div>
            <div class="hero-title">5 篇课文 + 52 道单选原题</div>
            <div class="hero-desc">手机单手随时刷 · 进度自动保存在本机</div>
          </div>
          <div class="countdown-badge">${countdownText}</div>
        </div>
        <div class="hero-stats">
          <div class="stat-box">
            <div class="stat-num">${totalMcqDone}/${allMcqs.length}</div>
            <div class="stat-label">单选已掌握</div>
          </div>
          <div class="stat-box">
            <div class="stat-num">${totalClozeDone}/${totalBlanks}</div>
            <div class="stat-label">完形已做对</div>
          </div>
          <div class="stat-box">
            <div class="stat-num">${starCount}</div>
            <div class="stat-label">收藏难句</div>
          </div>
        </div>
      </div>

      <div class="quick-grid">
        <button class="quick-btn" data-action="open-mix-mcq">
          <span class="quick-icon">🔀</span>
          <span>
            <span class="quick-title">全5单元混合单选</span>
            <span class="quick-sub">52道原题随机刷</span>
          </span>
        </button>
        <button class="quick-btn" data-action="open-cheatsheet">
          <span class="quick-icon">⚡</span>
          <span>
            <span class="quick-title">考前单选速览表</span>
            <span class="quick-sub">一屏扫清划线词</span>
          </span>
        </button>
        <button class="quick-btn" data-action="open-mistakes">
          <span class="quick-icon">📕</span>
          <span>
            <span class="quick-title">我的错题本</span>
            <span class="quick-sub">${mistakeCount} 条待消灭</span>
          </span>
        </button>
        <button class="quick-btn" data-action="open-starred">
          <span class="quick-icon">⭐</span>
          <span>
            <span class="quick-title">英译汉难句本</span>
            <span class="quick-sub">${starCount} 句重点收藏</span>
          </span>
        </button>
      </div>

      <div class="section-head">
        <h2>五个考试单元</h2>
      </div>
    `;

    for (const u of DATA.units) {
      const st = getUnitStats(u);
      const pct = Math.round(((st.mcqDone + st.clozeDone) / Math.max(1, st.mcqTotal + st.clozeTotal)) * 100);
      html += `
        <div class="card">
          <div class="unit-card-head">
            <div>
              <span class="unit-tag">Unit ${u.unit} · ${escapeHtml(u.theme)}</span>
              <h3 class="unit-title">${escapeHtml(u.title)}</h3>
              <div class="unit-author">${escapeHtml(u.author)}</div>
            </div>
          </div>
          <div class="progress-row">
            <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
            <span>单选 ${st.mcqDone}/${st.mcqTotal} · 完形 ${st.clozeDone}/${st.clozeTotal}</span>
          </div>
          <div class="unit-actions">
            <button class="action-btn" data-go="translate" data-unit="${u.unit}">📖 精读翻译</button>
            <button class="action-btn" data-go="cloze" data-unit="${u.unit}">🧩 完形填空</button>
            <button class="action-btn primary" data-go="mcq" data-unit="${u.unit}">✅ 刷单选</button>
          </div>
        </div>
      `;
    }

    $('#app-main').innerHTML = html;
  }

  // ==================== TRANSLATION READER ====================
  function renderUnitPills(selected, includeAll = false) {
    let html = '<div class="unit-pills">';
    if (includeAll) {
      html += `<button class="pill-btn ${selected === 'all' ? 'active' : ''}" data-select-unit="all">全5单元</button>`;
    }
    for (const u of DATA.units) {
      html += `<button class="pill-btn ${Number(selected) === u.unit ? 'active' : ''}" data-select-unit="${u.unit}">Unit ${u.unit}</button>`;
    }
    html += '</div>';
    return html;
  }

  function renderTranslate() {
    const u = getUnit(activeUnit);
    setHeader(`Unit ${u.unit} 精读与翻译`, '点任意句子展开中文译文与考点', false);

    let html = renderUnitPills(activeUnit, false);
    html += `
      <div class="toolbar">
        <div class="toolbar-group">
          <button class="toggle-chip ${revealAllZh ? 'on' : ''}" id="btn-toggle-all-zh">${revealAllZh ? '👁 隐藏全篇译文' : '👁 展开全篇译文'}</button>
          <button class="toggle-chip ${onlyStarredInReader ? 'on' : ''}" id="btn-only-starred">⭐ 只看标星句</button>
        </div>
        <div class="toolbar-group">
          <button class="pill-btn small" id="btn-font-dec">A-</button>
          <button class="pill-btn small" id="btn-font-inc">A+</button>
        </div>
      </div>
      <div class="card passage-header">
        <h2 class="passage-title">${escapeHtml(u.title)}</h2>
        <div class="passage-meta">${escapeHtml(u.author)} · ${escapeHtml(u.theme)}</div>
      </div>
    `;

    let shownCount = 0;
    for (const p of u.paragraphs) {
      const sents = onlyStarredInReader
        ? p.sentences.filter((s) => state.starredSentences[s.id])
        : p.sentences;
      if (sents.length === 0) continue;
      shownCount += sents.length;

      html += `<div class="card para-card"><div class="para-label">Paragraph ${p.num}</div>`;
      for (const s of sents) {
        const isOpen = revealAllZh || openSentences.has(s.id);
        const isStarred = !!state.starredSentences[s.id];
        html += `
          <div class="sentence-item ${isOpen ? 'open' : ''}" data-sid="${s.id}">
            <div class="sentence-top">
              <div class="sentence-en">${escapeHtml(s.en)}</div>
              <button class="star-btn ${isStarred ? 'starred' : ''}" data-star="${s.id}" aria-label="收藏难句">${isStarred ? '★' : '☆'}</button>
            </div>
            ${
              isOpen
                ? `<div class="sentence-zh-wrap">
                     <div class="sentence-zh">${escapeHtml(s.zh)}</div>
                     ${s.notes ? `<div class="sentence-notes">💡 ${escapeHtml(s.notes)}</div>` : ''}
                   </div>`
                : ''
            }
          </div>
        `;
      }
      html += `</div>`;
    }

    if (shownCount === 0) {
      html += `
        <div class="card empty-state">
          <div class="empty-emoji">⭐</div>
          <div>本单元还没有标星难句。关闭“只看标星句”后，点句子右侧 ☆ 即可收藏。</div>
        </div>
      `;
    }

    $('#app-main').innerHTML = html;
  }

  // ==================== STARRED SENTENCES VIEW ====================
  function renderStarredView() {
    setHeader('英译汉难句本', '点句子展开译文，集中攻克薄弱长难句', true);
    const items = [];
    for (const u of DATA.units) {
      for (const p of u.paragraphs) {
        for (const s of p.sentences) {
          if (state.starredSentences[s.id]) {
            items.push({ unit: u.unit, para: p.num, s });
          }
        }
      }
    }

    if (items.length === 0) {
      $('#app-main').innerHTML = `
        <div class="card empty-state">
          <div class="empty-emoji">⭐</div>
          <div>难句本还是空的！去「翻译」页面读课文时，把翻不顺的句子点一下 ☆ 就会收进这里。</div>
        </div>
      `;
      return;
    }

    let html = `
      <div class="toolbar">
        <button class="toggle-chip ${revealAllZh ? 'on' : ''}" id="btn-toggle-all-zh">${revealAllZh ? '👁 全部隐藏译文' : '👁 全部展开译文'}</button>
        <span style="font-size:12px;color:var(--text-muted)">共 ${items.length} 句</span>
      </div>
    `;

    for (const { unit, para, s } of items) {
      const isOpen = revealAllZh || openSentences.has(s.id);
      html += `
        <div class="card para-card">
          <div class="para-label">Unit ${unit} · Para ${para}</div>
          <div class="sentence-item ${isOpen ? 'open' : ''}" data-sid="${s.id}">
            <div class="sentence-top">
              <div class="sentence-en">${escapeHtml(s.en)}</div>
              <button class="star-btn starred" data-star="${s.id}" aria-label="取消收藏">★</button>
            </div>
            ${
              isOpen
                ? `<div class="sentence-zh-wrap">
                     <div class="sentence-zh">${escapeHtml(s.zh)}</div>
                     ${s.notes ? `<div class="sentence-notes">💡 ${escapeHtml(s.notes)}</div>` : ''}
                   </div>`
                : ''
            }
          </div>
        </div>
      `;
    }

    $('#app-main').innerHTML = html;
  }

  // ==================== CLOZE PRACTICE ====================
  function buildClozeSentenceHtml(u, s, blankCollector) {
    const blanks = s.blanks || [];
    if (blanks.length === 0) return escapeHtml(s.en);

    // Replace blanks in order of appearance in sentence
    const positioned = blanks
      .map((b, idx) => ({
        ...b,
        blankKey: `${s.id}#${idx}`,
        pos: s.en.indexOf(b.word)
      }))
      .filter((b) => b.pos >= 0)
      .sort((a, b) => a.pos - b.pos);

    let result = '';
    let cursor = 0;
    for (const b of positioned) {
      if (b.pos < cursor) continue;
      result += escapeHtml(s.en.slice(cursor, b.pos));
      const listIdx = blankCollector.length;
      blankCollector.push({ ...b, unit: u.unit, sentence: s });

      const st = state.clozeStatus[b.blankKey];
      const label = st === 'correct' ? b.word : st === 'wrong' ? `${b.word} ✕` : `(${listIdx + 1})`;
      const cls = st === 'correct' ? 'correct' : st === 'wrong' ? 'wrong' : '';
      result += `<button class="cloze-blank ${cls}" data-blank-idx="${listIdx}">${escapeHtml(label)}</button>`;
      cursor = b.pos + b.word.length;
    }
    result += escapeHtml(s.en.slice(cursor));
    return result;
  }

  function renderCloze() {
    const u = getUnit(activeUnit);
    setHeader(`Unit ${u.unit} 课文完形四选一`, '点击蓝色空白，底部单手点选词汇', false);
    activeBlankList = [];

    let bodyHtml = '';
    for (const p of u.paragraphs) {
      const sentHtmls = p.sentences.map((s) => buildClozeSentenceHtml(u, s, activeBlankList));
      bodyHtml += `
        <div class="card para-card">
          <div class="para-label">Paragraph ${p.num}</div>
          <div class="cloze-para">${sentHtmls.join(' ')}</div>
        </div>
      `;
    }

    const doneCount = activeBlankList.filter((b) => state.clozeStatus[b.blankKey] === 'correct').length;
    const wrongCount = activeBlankList.filter((b) => state.clozeStatus[b.blankKey] === 'wrong').length;

    let html = renderUnitPills(activeUnit, false);
    html += `
      <div class="toolbar">
        <span style="font-size:13px;font-weight:600">本篇共 ${activeBlankList.length} 空 · 已对 ${doneCount} · 错 ${wrongCount}</span>
        <button class="pill-btn small" id="btn-reset-cloze">重置本篇</button>
      </div>
    `;
    html += bodyHtml;
    $('#app-main').innerHTML = html;
  }

  function openClozeSheet(index) {
    if (index < 0 || index >= activeBlankList.length) return;
    activeBlankIndex = index;
    const item = activeBlankList[index];
    const maskedSentence = item.sentence.en.replace(item.word, ' [ ______ ] ');

    $('#sheet-title').textContent = `第 ${index + 1} / ${activeBlankList.length} 空 · 请选择正确词汇`;
    $('#sheet-hint').textContent = `提示：${item.hint}`;
    $('#sheet-hint').classList.add('hidden');
    $('#sheet-hint-btn').textContent = '显示中文提示';
    $('#sheet-context').textContent = maskedSentence;
    $('#sheet-feedback').classList.add('hidden');

    const opts = shuffle(item.options);
    $('#sheet-options').innerHTML = opts
      .map((opt) => `<button class="sheet-opt-btn" data-cloze-opt="${escapeHtml(opt)}">${escapeHtml(opt)}</button>`)
      .join('');

    $('#sheet-backdrop').classList.remove('hidden');
    $('#cloze-sheet').classList.remove('hidden');
  }

  function closeClozeSheet() {
    $('#sheet-backdrop').classList.add('hidden');
    $('#cloze-sheet').classList.add('hidden');
    activeBlankIndex = -1;
  }

  function handleClozeChoice(chosen, btnEl) {
    const item = activeBlankList[activeBlankIndex];
    if (!item) return;
    const isCorrect = chosen === item.word;
    const buttons = document.querySelectorAll('.sheet-opt-btn');
    buttons.forEach((b) => (b.disabled = true));

    if (isCorrect) {
      btnEl.classList.add('correct');
      state.clozeStatus[item.blankKey] = 'correct';
      delete state.clozeMistakes[item.blankKey];
      $('#sheet-feedback').textContent = `✅ 正确！${item.word}（${item.hint}）`;
      $('#sheet-feedback').style.color = 'var(--ok)';
    } else {
      btnEl.classList.add('wrong');
      buttons.forEach((b) => {
        if (b.dataset.clozeOpt === item.word) b.classList.add('correct');
      });
      state.clozeStatus[item.blankKey] = 'wrong';
      state.clozeMistakes[item.blankKey] = {
        unit: item.unit,
        sentenceId: item.sentence.id,
        word: item.word,
        hint: item.hint,
        sentenceEn: item.sentence.en,
        sentenceZh: item.sentence.zh,
        count: (state.clozeMistakes[item.blankKey]?.count || 0) + 1
      };
      $('#sheet-feedback').textContent = `❌ 正确答案：${item.word}（${item.hint}）· 已加入错题本`;
      $('#sheet-feedback').style.color = 'var(--err)';
    }
    $('#sheet-feedback').classList.remove('hidden');
    saveState();

    // Update the pill in background
    const pill = document.querySelector(`.cloze-blank[data-blank-idx="${activeBlankIndex}"]`);
    if (pill) {
      pill.classList.remove('correct', 'wrong');
      pill.classList.add(isCorrect ? 'correct' : 'wrong');
      pill.textContent = isCorrect ? item.word : `${item.word} ✕`;
    }

    // Auto-advance to next unanswered blank on correct after short delay
    if (isCorrect) {
      setTimeout(() => {
        if (activeBlankIndex < 0) return;
        let nextIdx = -1;
        for (let i = activeBlankIndex + 1; i < activeBlankList.length; i++) {
          if (state.clozeStatus[activeBlankList[i].blankKey] !== 'correct') {
            nextIdx = i;
            break;
          }
        }
        if (nextIdx >= 0) {
          openClozeSheet(nextIdx);
        } else {
          closeClozeSheet();
          renderCloze();
        }
      }, 650);
    }
  }

  // ==================== MCQ QUIZ ====================
  function buildMcqQueue(filter) {
    mcqUnitFilter = filter;
    let pool = getAllMcqs();
    if (filter === 'mistakes') {
      pool = pool.filter((q) => state.mcqMistakes[q.id]);
    } else if (filter !== 'all') {
      pool = pool.filter((q) => q.unit === Number(filter));
    }
    if (state.shuffleQuestions || filter === 'all') {
      pool = shuffle(pool);
    }
    mcqQueue = pool;
    mcqIdx = 0;
    mcqAnswered = null;
  }

  function formatMcqSentence(sentence) {
    return escapeHtml(sentence).replace(/__(.+?)__/g, '<span class="mcq-underline">$1</span>');
  }

  function renderMcq() {
    const title =
      mcqUnitFilter === 'all'
        ? '全5单元混合单选'
        : mcqUnitFilter === 'mistakes'
        ? '单选错题专刷'
        : `Unit ${mcqUnitFilter} 单选原题`;
    setHeader(title, 'Vocabulary in Action · 100% 课本原题', false);

    let html = renderUnitPills(mcqUnitFilter === 'mistakes' ? 'all' : mcqUnitFilter, true);
    html += `
      <div class="toolbar">
        <div class="toolbar-group">
          <button class="toggle-chip ${state.shuffleOptions ? 'on' : ''}" id="btn-toggle-shuffle-opt">🔀 打乱ABCD</button>
          <button class="toggle-chip ${state.shuffleQuestions ? 'on' : ''}" id="btn-toggle-shuffle-q">🎲 乱序出题</button>
        </div>
        <button class="pill-btn small" id="btn-open-cheatsheet-inline">⚡ 速览表</button>
      </div>
    `;

    if (mcqQueue.length === 0) {
      html += `
        <div class="card empty-state">
          <div class="empty-emoji">🎉</div>
          <div>当前筛选下没有题目啦！</div>
        </div>
      `;
      $('#app-main').innerHTML = html;
      return;
    }

    const q = mcqQueue[mcqIdx];
    const correctOpt = q.options.find((o) => o.key === q.answer);
    const renderedOptions =
      mcqAnswered?.renderedOptions ||
      (state.shuffleOptions ? shuffle(q.options) : [...q.options]);
    const letters = ['A', 'B', 'C', 'D'];

    // Store rendered options on current question object for click handling
    q._renderedOptions = renderedOptions;

    html += `
      <div class="card">
        <div class="mcq-progress">
          <span>Unit ${q.unit} · 原题第 ${q.num} 题</span>
          <span>进度 ${mcqIdx + 1} / ${mcqQueue.length}</span>
        </div>
        <div class="mcq-sentence">${formatMcqSentence(q.sentence)}</div>
        <div class="mcq-options">
          ${renderedOptions
            .map((opt, i) => {
              const displayKey = state.shuffleOptions ? letters[i] : opt.key;
              let cls = '';
              if (mcqAnswered) {
                if (opt.text === correctOpt.text) cls = 'correct';
                else if (opt.text === mcqAnswered.chosenText) cls = 'wrong';
              }
              return `
                <button class="mcq-opt ${cls}" data-mcq-opt-idx="${i}" ${mcqAnswered ? 'disabled' : ''}>
                  <span class="mcq-opt-key">${displayKey}</span>
                  <span>${escapeHtml(opt.text)}</span>
                </button>
              `;
            })
            .join('')}
        </div>
        ${
          mcqAnswered
            ? `<div class="mcq-explain">
                 <div style="font-weight:700;margin-bottom:4px;color:${mcqAnswered.isCorrect ? 'var(--ok)' : 'var(--err)'}">
                   ${mcqAnswered.isCorrect ? '✅ 回答正确！' : `❌ 答错了，原书答案：${q.answer}. ${escapeHtml(correctOpt.text)}`}
                 </div>
                 <div>${escapeHtml(q.explain)}</div>
               </div>`
            : ''
        }
        <div class="mcq-footer">
          <button class="action-btn" id="btn-mcq-prev" ${mcqIdx === 0 ? 'disabled style="opacity:0.4"' : ''}>上一题</button>
          <button class="action-btn primary" id="btn-mcq-next">${mcqIdx === mcqQueue.length - 1 ? '重新来一轮' : '下一题 →'}</button>
        </div>
      </div>
    `;

    $('#app-main').innerHTML = html;
  }

  function handleMcqAnswer(optIdx) {
    if (mcqAnswered) return;
    const q = mcqQueue[mcqIdx];
    const renderedOptions = q._renderedOptions || q.options;
    const chosen = renderedOptions[optIdx];
    const correctOpt = q.options.find((o) => o.key === q.answer);
    const isCorrect = chosen.text === correctOpt.text;

    mcqAnswered = { chosenText: chosen.text, isCorrect, renderedOptions };

    if (isCorrect) {
      state.mcqMastered[q.id] = true;
      if (mcqUnitFilter === 'mistakes') {
        delete state.mcqMistakes[q.id];
      }
    } else {
      state.mcqMistakes[q.id] = {
        count: (state.mcqMistakes[q.id]?.count || 0) + 1,
        lastWrong: Date.now()
      };
    }
    saveState();
    renderMcq();
  }

  // ==================== CHEAT SHEET ====================
  function renderCheatSheet() {
    setHeader('考前单选速览背题表', '52道原题核心考点 · 点任意行可展开解析', true);
    let html = renderUnitPills(cheatFilter, true);
    html += `
      <div class="toolbar">
        <button class="toggle-chip ${cheatMask ? 'on' : ''}" id="btn-toggle-cheat-mask">${cheatMask ? '🙈 已遮挡答案（点行揭晓）' : '👁 遮挡答案自测'}</button>
        <span style="font-size:12px;color:var(--text-muted)">共 ${cheatFilter === 'all' ? getAllMcqs().length : getUnit(cheatFilter).mcqs.length} 题</span>
      </div>
      <div class="card" style="padding:4px 10px">
    `;

    const list = cheatFilter === 'all' ? getAllMcqs() : getUnit(cheatFilter).mcqs.map((q) => ({ ...q, unit: Number(cheatFilter) }));
    for (const q of list) {
      const ansOpt = q.options.find((o) => o.key === q.answer);
      const isRev = !cheatMask || cheatRevealed.has(q.id);
      html += `
        <div class="cheat-row" data-cheat-id="${q.id}">
          <div class="cheat-left">
            <div><span class="cheat-unit">U${q.unit}-${q.num}</span><span class="cheat-word">${escapeHtml(q.target)}</span></div>
            ${isRev ? `<div class="cheat-explain">${escapeHtml(q.explain)}</div>` : ''}
          </div>
          <div class="cheat-right">
            ${isRev ? `${escapeHtml(ansOpt.text)}` : '<span class="cheat-masked">点开看答案</span>'}
          </div>
        </div>
      `;
    }
    html += '</div>';
    $('#app-main').innerHTML = html;
  }

  // ==================== MISTAKES VIEW ====================
  function renderMistakes() {
    setHeader('我的错题本', '单选错题 + 完形错词自动汇总', false);
    const allMcqs = getAllMcqs();
    const wrongMcqs = allMcqs.filter((q) => state.mcqMistakes[q.id]);
    const wrongCloze = Object.entries(state.clozeMistakes);

    if (wrongMcqs.length === 0 && wrongCloze.length === 0) {
      $('#app-main').innerHTML = `
        <div class="card empty-state">
          <div class="empty-emoji">🎉</div>
          <div>错题本清空啦！继续去刷单选或完形，答错的题会自动收进这里。</div>
        </div>
      `;
      return;
    }

    let html = '';

    if (wrongMcqs.length > 0) {
      html += `
        <div class="section-head">
          <h2>单选错题（${wrongMcqs.length} 题）</h2>
          <button class="pill-btn active small" id="btn-drill-mcq-mistakes">立即重刷错题</button>
        </div>
      `;
      for (const q of wrongMcqs) {
        const ansOpt = q.options.find((o) => o.key === q.answer);
        const cnt = state.mcqMistakes[q.id]?.count || 1;
        html += `
          <div class="card">
            <div class="mcq-progress">
              <span>Unit ${q.unit} · 第 ${q.num} 题（错 ${cnt} 次）</span>
              <button class="pill-btn small" data-remove-mcq-mistake="${q.id}">已掌握 · 移出</button>
            </div>
            <div style="font-family:var(--font-serif);font-size:15px;margin-bottom:6px">${formatMcqSentence(q.sentence)}</div>
            <div style="font-size:13.5px;color:var(--ok);font-weight:700">答案：${q.answer}. ${escapeHtml(ansOpt.text)}</div>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:3px">${escapeHtml(q.explain)}</div>
          </div>
        `;
      }
    }

    if (wrongCloze.length > 0) {
      html += `
        <div class="section-head">
          <h2>完形错词（${wrongCloze.length} 处）</h2>
        </div>
      `;
      for (const [key, item] of wrongCloze) {
        html += `
          <div class="card">
            <div class="mcq-progress">
              <span>Unit ${item.unit}（错 ${item.count} 次）</span>
              <button class="pill-btn small" data-remove-cloze-mistake="${escapeHtml(key)}">已掌握 · 移出</button>
            </div>
            <div style="font-size:16px;font-weight:700;color:var(--primary);margin-bottom:4px">${escapeHtml(item.word)} <span style="font-size:13px;font-weight:500;color:var(--accent)">${escapeHtml(item.hint)}</span></div>
            <div style="font-family:var(--font-serif);font-size:14px;color:var(--text-muted);margin-bottom:4px">${escapeHtml(item.sentenceEn)}</div>
            <div style="font-size:13px;color:var(--text)">${escapeHtml(item.sentenceZh)}</div>
          </div>
        `;
      }
    }

    $('#app-main').innerHTML = html;
  }

  // ==================== ROUTER ====================
  function render() {
    applyTheme();
    updateBadges();
    closeClozeSheet();
    window.scrollTo(0, 0);

    if (subView === 'cheatsheet') {
      renderCheatSheet();
      return;
    }
    if (subView === 'starred') {
      renderStarredView();
      return;
    }

    setActiveNav(currentTab);
    if (currentTab === 'home') renderHome();
    else if (currentTab === 'translate') renderTranslate();
    else if (currentTab === 'cloze') renderCloze();
    else if (currentTab === 'mcq') renderMcq();
    else if (currentTab === 'mistakes') renderMistakes();
  }

  // ==================== EVENT DELEGATION ====================
  document.addEventListener('click', (e) => {
    const target = e.target;

    // Theme toggle
    if (target.closest('#btn-theme')) {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('myree_study_theme', state.theme); } catch {}
      saveState();
      applyTheme();
      return;
    }

    // Back button
    if (target.closest('#btn-back')) {
      subView = null;
      render();
      return;
    }

    // Bottom nav
    const navBtn = target.closest('.nav-item');
    if (navBtn) {
      subView = null;
      currentTab = navBtn.dataset.tab;
      if (currentTab === 'mcq' && mcqQueue.length === 0) {
        buildMcqQueue('all');
      }
      render();
      return;
    }

    // Home quick actions
    const quickBtn = target.closest('[data-action]');
    if (quickBtn) {
      const act = quickBtn.dataset.action;
      if (act === 'open-mix-mcq') {
        subView = null;
        currentTab = 'mcq';
        buildMcqQueue('all');
        render();
      } else if (act === 'open-cheatsheet') {
        subView = 'cheatsheet';
        cheatFilter = 'all';
        render();
      } else if (act === 'open-mistakes') {
        subView = null;
        currentTab = 'mistakes';
        render();
      } else if (act === 'open-starred') {
        subView = 'starred';
        render();
      }
      return;
    }

    // Unit direct go buttons
    const goBtn = target.closest('[data-go]');
    if (goBtn) {
      subView = null;
      activeUnit = Number(goBtn.dataset.unit);
      currentTab = goBtn.dataset.go;
      if (currentTab === 'mcq') {
        buildMcqQueue(activeUnit);
      }
      render();
      return;
    }

    // Unit selector pills
    const pillBtn = target.closest('[data-select-unit]');
    if (pillBtn) {
      const val = pillBtn.dataset.selectUnit;
      if (subView === 'cheatsheet') {
        cheatFilter = val;
        renderCheatSheet();
      } else if (currentTab === 'mcq') {
        buildMcqQueue(val);
        renderMcq();
      } else {
        activeUnit = Number(val);
        render();
      }
      return;
    }

    // Reader controls
    if (target.closest('#btn-toggle-all-zh')) {
      revealAllZh = !revealAllZh;
      if (!revealAllZh) openSentences.clear();
      subView === 'starred' ? renderStarredView() : renderTranslate();
      return;
    }
    if (target.closest('#btn-only-starred')) {
      onlyStarredInReader = !onlyStarredInReader;
      renderTranslate();
      return;
    }
    if (target.closest('#btn-font-dec')) {
      state.readSize = Math.max(14, state.readSize - 1);
      saveState();
      applyTheme();
      return;
    }
    if (target.closest('#btn-font-inc')) {
      state.readSize = Math.min(22, state.readSize + 1);
      saveState();
      applyTheme();
      return;
    }

    // Star sentence
    const starBtn = target.closest('[data-star]');
    if (starBtn) {
      const sid = starBtn.dataset.star;
      if (state.starredSentences[sid]) delete state.starredSentences[sid];
      else state.starredSentences[sid] = true;
      saveState();
      subView === 'starred' ? renderStarredView() : renderTranslate();
      return;
    }

    // Toggle single sentence translation
    const sentItem = target.closest('.sentence-item');
    if (sentItem) {
      const sid = sentItem.dataset.sid;
      if (openSentences.has(sid)) openSentences.delete(sid);
      else openSentences.add(sid);
      subView === 'starred' ? renderStarredView() : renderTranslate();
      return;
    }

    // Cloze blank click
    const blankBtn = target.closest('[data-blank-idx]');
    if (blankBtn) {
      openClozeSheet(Number(blankBtn.dataset.blankIdx));
      return;
    }
    if (target.closest('#sheet-backdrop')) {
      closeClozeSheet();
      return;
    }
    if (target.closest('#sheet-hint-btn')) {
      const hintEl = $('#sheet-hint');
      hintEl.classList.toggle('hidden');
      $('#sheet-hint-btn').textContent = hintEl.classList.contains('hidden') ? '显示中文提示' : '隐藏提示';
      return;
    }
    const clozeOptBtn = target.closest('[data-cloze-opt]');
    if (clozeOptBtn && !clozeOptBtn.disabled) {
      handleClozeChoice(clozeOptBtn.dataset.clozeOpt, clozeOptBtn);
      return;
    }
    if (target.closest('#btn-reset-cloze')) {
      for (const b of activeBlankList) {
        delete state.clozeStatus[b.blankKey];
      }
      saveState();
      renderCloze();
      return;
    }

    // MCQ controls
    if (target.closest('#btn-toggle-shuffle-opt')) {
      state.shuffleOptions = !state.shuffleOptions;
      saveState();
      if (!mcqAnswered) renderMcq();
      return;
    }
    if (target.closest('#btn-toggle-shuffle-q')) {
      state.shuffleQuestions = !state.shuffleQuestions;
      saveState();
      buildMcqQueue(mcqUnitFilter);
      renderMcq();
      return;
    }
    if (target.closest('#btn-open-cheatsheet-inline')) {
      subView = 'cheatsheet';
      cheatFilter = mcqUnitFilter === 'mistakes' ? 'all' : mcqUnitFilter;
      render();
      return;
    }
    const mcqOptBtn = target.closest('[data-mcq-opt-idx]');
    if (mcqOptBtn && !mcqOptBtn.disabled) {
      handleMcqAnswer(Number(mcqOptBtn.dataset.mcqOptIdx));
      return;
    }
    if (target.closest('#btn-mcq-prev')) {
      if (mcqIdx > 0) {
        mcqIdx--;
        mcqAnswered = null;
        renderMcq();
      }
      return;
    }
    if (target.closest('#btn-mcq-next')) {
      if (mcqIdx < mcqQueue.length - 1) {
        mcqIdx++;
        mcqAnswered = null;
      } else {
        buildMcqQueue(mcqUnitFilter);
      }
      renderMcq();
      return;
    }

    // Cheat sheet
    if (target.closest('#btn-toggle-cheat-mask')) {
      cheatMask = !cheatMask;
      cheatRevealed.clear();
      renderCheatSheet();
      return;
    }
    const cheatRow = target.closest('[data-cheat-id]');
    if (cheatRow && cheatMask) {
      const id = cheatRow.dataset.cheatId;
      if (cheatRevealed.has(id)) cheatRevealed.delete(id);
      else cheatRevealed.add(id);
      renderCheatSheet();
      return;
    }

    // Mistakes controls
    if (target.closest('#btn-drill-mcq-mistakes')) {
      subView = null;
      currentTab = 'mcq';
      buildMcqQueue('mistakes');
      render();
      return;
    }
    const rmMcq = target.closest('[data-remove-mcq-mistake]');
    if (rmMcq) {
      delete state.mcqMistakes[rmMcq.dataset.removeMcqMistake];
      state.mcqMastered[rmMcq.dataset.removeMcqMistake] = true;
      saveState();
      renderMistakes();
      return;
    }
    const rmCloze = target.closest('[data-remove-cloze-mistake]');
    if (rmCloze) {
      const k = rmCloze.dataset.removeClozeMistake;
      delete state.clozeMistakes[k];
      state.clozeStatus[k] = 'correct';
      saveState();
      renderMistakes();
      return;
    }
  });

  // Boot
  buildMcqQueue('all');
  render();
})();
