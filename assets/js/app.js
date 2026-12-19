/* ==========================================================================
   BA → Tech Lead Roadmap (Mức 2) — Interactive Docs & Tracker Engine
   Zero-dependency vanilla JS • LocalStorage • Ctrl+K Search • Excel Parity
   ========================================================================== */
(function () {
  'use strict';

  const DATA = window.ROADMAP_DATA;
  const STORAGE_KEY = 'ba_techlead_roadmap_v1';
  const THEME_KEY = 'ba_techlead_theme';

  // Crisp Lucide-style inline SVG icons
  const ICONS = {
    search: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
    sun: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    moon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    menu: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/></svg>',
    home: '<svg class="sl-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    chart: '<svg class="sl-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" x2="18" y1="20" y2="10"/><line x1="12" x2="12" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="14"/></svg>',
    map: '<svg class="sl-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" x2="9" y1="3" y2="18"/><line x1="15" x2="15" y1="6" y2="21"/></svg>',
    calendar: '<svg class="sl-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>',
    checkSq: '<svg class="sl-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="m9 12 2 2 4-4"/></svg>',
    layers: '<svg class="sl-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></svg>',
    book: '<svg class="sl-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>',
    settings: '<svg class="sl-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>',
    chevronRight: '<svg class="sb-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
    external: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>',
    info: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',
    tip: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>',
    warn: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>',
    download: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>',
    upload: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>',
    refresh: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>',
    arrowRight: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    check: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    target: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
    grid: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>',
    list: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/></svg>',
  };

  // Helpers
  function esc(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function fmt(str) {
    let s = esc(str);
    // Bold **...**
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    // Inline code `...`
    s = s.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
    return s;
  }

  function addDays(isoDate, days) {
    const parts = (isoDate || DATA.config.startDate).split('-').map(Number);
    const d = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
    d.setUTCDate(d.getUTCDate() + days);
    const y = d.getUTCFullYear();
    const m = String(d.getUTCMonth() + 1).padStart(2, '0');
    const day = String(d.getUTCDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function fmtDateVN(iso) {
    if (!iso) return '—';
    const p = iso.split('-');
    if (p.length !== 3) return iso;
    return `${p[2]}/${p[1]}/${p[0]}`;
  }

  function fmtDayShort(iso) {
    if (!iso) return '—';
    const p = iso.split('-');
    if (p.length !== 3) return iso;
    const d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2]));
    const dow = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'][d.getUTCDay()];
    return `${dow}, ${p[2]}/${p[1]}/${p[0]}`;
  }

  function fmtNum(n, dec = 1) {
    const v = Number(n || 0);
    return Number.isInteger(v) ? String(v) : v.toFixed(dec);
  }

  function phaseBadgeClass(pid) {
    return ({ 'GĐ 1': 'badge-emerald', 'GĐ 2': 'badge-sky', 'GĐ 3': 'badge-violet', 'GĐ 4': 'badge-amber', 'GĐ 5': 'badge-rose' })[pid] || 'badge-muted';
  }
  function phaseColor(pid) {
    return ({ 'GĐ 1': '#059669', 'GĐ 2': '#0284c7', 'GĐ 3': '#7c3aed', 'GĐ 4': '#d97706', 'GĐ 5': '#e11d48' })[pid] || '#059669';
  }
  function statusBadgeClass(st) {
    if (['Hoàn thành', 'Đã hoàn thành', 'Đã đóng gói'].includes(st)) return 'badge-emerald';
    if (['Đang học', 'Đang làm', 'Đang thực hiện', 'Đang đọc'].includes(st)) return 'badge-amber';
    if (st === 'Dời lịch') return 'badge-violet';
    return 'badge-muted';
  }
  function diffBadgeClass(d) {
    if (d === 'Cơ bản') return 'badge-emerald';
    if (d === 'Trung bình') return 'badge-sky';
    if (d === 'Khá') return 'badge-amber';
    if (d === 'Nâng cao') return 'badge-rose';
    return 'badge-muted';
  }

  // State Management
  function defaultState() {
    return {
      config: {
        startDate: DATA.config.startDate,
        session1Hours: DATA.config.session1Hours,
        session2Hours: DATA.config.session2Hours,
      },
      sessions: {},   // id -> { status, btChecks:[bool,bool], actualHours, dateOverride, hoursOverride, notes }
      exercises: {},  // id -> { status, notes }
      artifacts: {},  // id -> { status, actualHours, link }
      books: {},      // id -> { status, notes }
      openPhases: { 'GĐ 1': true, 'GĐ 2': false, 'GĐ 3': false, 'GĐ 4': false, 'GĐ 5': false },
      exerciseView: 'cards',
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const base = defaultState();
      return {
        config: { ...base.config, ...(parsed.config || {}) },
        sessions: parsed.sessions || {},
        exercises: parsed.exercises || {},
        artifacts: parsed.artifacts || {},
        books: parsed.books || {},
        openPhases: { ...base.openPhases, ...(parsed.openPhases || {}) },
        exerciseView: parsed.exerciseView || 'cards',
      };
    } catch (e) {
      return defaultState();
    }
  }

  let STATE = loadState();
  let FILTERS = {
    roadmap: { q: '', phase: '', month: '' },
    sessions: { q: '', phase: '', month: '', status: '' },
    exercises: { q: '', phase: '', month: '', domain: '', difficulty: '', status: '' },
    books: { type: 'all', status: '' },
  };

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(STATE));
    } catch (e) {
      showToast('Không thể lưu vào trình duyệt (hết dung lượng localStorage).');
    }
  }

  function getSessionState(s) {
    const st = STATE.sessions[s.id] || {};
    const btChecks = Array.isArray(st.btChecks) ? [!!st.btChecks[0], !!st.btChecks[1]] : [false, false];
    return {
      status: st.status || s.defaultStatus,
      btChecks,
      btDone: (btChecks[0] ? 1 : 0) + (btChecks[1] ? 1 : 0),
      actualHours: st.actualHours !== undefined && st.actualHours !== '' ? Number(st.actualHours) : 0,
      dateOverride: st.dateOverride || '',
      hoursOverride: st.hoursOverride !== undefined && st.hoursOverride !== '' ? Number(st.hoursOverride) : null,
      notes: st.notes || s.defaultNotes || '',
    };
  }
  function setSessionField(id, patch) {
    const prev = STATE.sessions[id] || {};
    STATE.sessions[id] = { ...prev, ...patch };
    saveState();
  }
  function getSessionDate(s) {
    const st = getSessionState(s);
    if (st.dateOverride) return st.dateOverride;
    return addDays(STATE.config.startDate, s.dayOffset);
  }
  function getSessionPlannedHours(s) {
    const st = getSessionState(s);
    if (st.hoursOverride !== null && !isNaN(st.hoursOverride)) return st.hoursOverride;
    return s.partNum === 1 ? Number(STATE.config.session1Hours) : Number(STATE.config.session2Hours);
  }

  function getExState(ex) {
    const st = STATE.exercises[ex.id] || {};
    return { status: st.status || ex.defaultStatus, notes: st.notes || ex.defaultNotes || '' };
  }
  function setExField(id, patch) {
    STATE.exercises[id] = { ...(STATE.exercises[id] || {}), ...patch };
    saveState();
  }

  function getArtState(a) {
    const st = STATE.artifacts[a.id] || {};
    return {
      status: st.status || a.defaultStatus,
      actualHours: st.actualHours !== undefined && st.actualHours !== '' ? Number(st.actualHours) : a.defaultActualHours,
      link: st.link || a.defaultLink || '',
    };
  }
  function setArtField(id, patch) {
    STATE.artifacts[id] = { ...(STATE.artifacts[id] || {}), ...patch };
    saveState();
  }

  function getBookState(b) {
    const st = STATE.books[b.id] || {};
    return { status: st.status || b.defaultStatus, notes: st.notes || b.defaultNotes || '' };
  }
  function setBookField(id, patch) {
    STATE.books[id] = { ...(STATE.books[id] || {}), ...patch };
    saveState();
  }

  // Exact Excel formula calculations
  function computeStats() {
    let endDate = '';
    let plannedHours = 0;
    let actualHours = 0;
    let sessionsDone = 0;
    let sessionBtDone = 0;
    const totalSessionBt = DATA.sessions.reduce((acc, s) => acc + s.exerciseCount, 0);

    const byPhase = {};
    DATA.phases.forEach(p => byPhase[p.id] = { plannedH: 0, actualH: 0, sessTotal: 0, sessDone: 0, exTotal: 0, exDone: 0 });
    const byMonth = {};
    DATA.months.forEach(m => byMonth[m.id] = { plannedH: 0, actualH: 0, sessTotal: 0, sessDone: 0, exTotal: 0, exDone: 0 });
    const byWeek = {};
    DATA.weeks.forEach(w => byWeek[w.weekNum] = { minDate: '', maxDate: '', plannedH: 0, actualH: 0, sessDone: 0, sessTotal: 0, exDone: 0, exTotal: 0 });
    const byDomain = {};
    DATA.domainsOrder.forEach(d => byDomain[d] = { total: 0, done: 0 });

    DATA.sessions.forEach(s => {
      const st = getSessionState(s);
      const dt = getSessionDate(s);
      const ph = getSessionPlannedHours(s);
      if (!endDate || dt > endDate) endDate = dt;
      plannedHours += ph;
      actualHours += st.actualHours;
      if (st.status === 'Hoàn thành') sessionsDone++;
      sessionBtDone += st.btDone;

      byPhase[s.phase].plannedH += ph;
      byPhase[s.phase].actualH += st.actualHours;
      byPhase[s.phase].sessTotal++;
      if (st.status === 'Hoàn thành') byPhase[s.phase].sessDone++;

      byMonth[s.month].plannedH += ph;
      byMonth[s.month].actualH += st.actualHours;
      byMonth[s.month].sessTotal++;
      if (st.status === 'Hoàn thành') byMonth[s.month].sessDone++;

      const wk = byWeek[s.weekNum];
      if (!wk.minDate || dt < wk.minDate) wk.minDate = dt;
      if (!wk.maxDate || dt > wk.maxDate) wk.maxDate = dt;
      wk.plannedH += ph;
      wk.actualH += st.actualHours;
      wk.sessTotal++;
      if (st.status === 'Hoàn thành') wk.sessDone++;
    });

    let exDone = 0;
    DATA.exercises.forEach(ex => {
      const st = getExState(ex);
      const isDone = st.status === 'Hoàn thành';
      if (isDone) exDone++;
      byPhase[ex.phase].exTotal++;
      if (isDone) byPhase[ex.phase].exDone++;
      byMonth[ex.month].exTotal++;
      if (isDone) byMonth[ex.month].exDone++;
      byWeek[ex.weekNum].exTotal++;
      if (isDone) byWeek[ex.weekNum].exDone++;
      if (!byDomain[ex.domain]) byDomain[ex.domain] = { total: 0, done: 0 };
      byDomain[ex.domain].total++;
      if (isDone) byDomain[ex.domain].done++;
    });

    const artifactsDone = DATA.artifacts.filter(a => ['Đã hoàn thành', 'Đã đóng gói'].includes(getArtState(a).status)).length;
    const booksDone = DATA.books.filter(b => getBookState(b).status === 'Hoàn thành').length;

    const totalUnits = DATA.sessions.length + DATA.exercises.length; // 56 + 84 = 140
    const overallPct = totalUnits ? ((sessionsDone + exDone) / totalUnits) * 100 : 0;

    Object.values(byPhase).forEach(p => {
      const t = p.sessTotal + p.exTotal;
      p.pct = t ? ((p.sessDone + p.exDone) / t) * 100 : 0;
    });
    Object.values(byMonth).forEach(m => {
      const t = m.sessTotal + m.exTotal;
      m.pct = t ? ((m.sessDone + m.exDone) / t) * 100 : 0;
    });
    Object.values(byWeek).forEach(w => {
      const t = w.sessTotal + w.exTotal;
      w.pct = t ? ((w.sessDone + w.exDone) / t) * 100 : 0;
    });

    // Next active week (first week with pct < 100)
    let nextWeekNum = 1;
    for (let i = 1; i <= 28; i++) {
      if (byWeek[i].pct < 100) { nextWeekNum = i; break; }
      nextWeekNum = 28;
    }

    return {
      endDate, plannedHours, actualHours,
      sessionsDone, sessionsTotal: DATA.sessions.length,
      exDone, exTotal: DATA.exercises.length,
      totalBtDone: sessionBtDone + exDone, totalBtAll: totalSessionBt + DATA.exercises.length,
      artifactsDone, artifactsTotal: DATA.artifacts.length,
      booksDone, booksTotal: DATA.books.length,
      overallPct, byPhase, byMonth, byWeek, byDomain, nextWeekNum,
    };
  }

  // Toast notifications
  function showToast(msg) {
    const wrap = document.getElementById('toast-container');
    if (!wrap) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `${ICONS.check}<span>${esc(msg)}</span>`;
    wrap.appendChild(el);
    setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity 0.25s'; setTimeout(() => el.remove(), 260); }, 2500);
  }

  // Theme
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
    const btn = document.getElementById('theme-toggle');
    if (btn) btn.innerHTML = theme === 'dark' ? ICONS.sun : ICONS.moon;
  }
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    const preferred = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    applyTheme(saved || preferred);
  }

  // Routing
  function parseRoute() {
    const raw = (location.hash || '#/').replace(/^#/, '');
    const path = raw.split('?')[0] || '/';
    if (path === '/' || path === '') return { name: 'home' };
    if (path === '/dashboard') return { name: 'dashboard' };
    if (path === '/roadmap') return { name: 'roadmap' };
    if (path === '/sessions') return { name: 'sessions' };
    if (path === '/exercises') return { name: 'exercises' };
    if (path === '/artifacts') return { name: 'artifacts' };
    if (path === '/books') return { name: 'books' };
    if (path === '/settings') return { name: 'settings' };
    let m = path.match(/^\/phase\/(gd-\d)$/);
    if (m) return { name: 'phase', slug: m[1] };
    m = path.match(/^\/week\/(\d+)$/);
    if (m) {
      const wn = Math.max(1, Math.min(28, Number(m[1])));
      return { name: 'week', weekNum: wn };
    }
    return { name: 'home' };
  }

  function navigate(hash) {
    if (location.hash === hash) { render(); } else { location.hash = hash; }
    closeMobileSidebar();
  }

  // Update Navbar & Sidebar progress live without full re-render
  function refreshChromeStats() {
    const stats = computeStats();
    const chip = document.getElementById('nav-progress-chip');
    if (chip) chip.textContent = `${stats.overallPct.toFixed(1)}% • ${stats.sessionsDone}/${stats.sessionsTotal}`;
    renderSidebar(parseRoute(), stats);
  }

  // Render Top Navbar active state
  function updateNavbarActive(route) {
    document.querySelectorAll('.nav-link').forEach(el => {
      const target = el.getAttribute('data-nav');
      let active = false;
      if (target === 'home' && route.name === 'home') active = true;
      if (target === 'dashboard' && route.name === 'dashboard') active = true;
      if (target === 'roadmap' && ['roadmap', 'phase', 'week'].includes(route.name)) active = true;
      if (target === 'sessions' && route.name === 'sessions') active = true;
      if (target === 'exercises' && route.name === 'exercises') active = true;
      if (target === 'artifacts' && route.name === 'artifacts') active = true;
      if (target === 'books' && route.name === 'books') active = true;
      el.classList.toggle('active', active);
    });
  }

  // Render Left Sidebar
  function renderSidebar(route, stats) {
    const el = document.getElementById('sidebar-content');
    if (!el) return;
    if (!stats) stats = computeStats();

    // Auto-open current phase group if on phase or week page
    if (route.name === 'phase') {
      const p = DATA.phases.find(x => x.slug === route.slug);
      if (p) STATE.openPhases[p.id] = true;
    } else if (route.name === 'week') {
      const w = DATA.weeks.find(x => x.weekNum === route.weekNum);
      if (w) STATE.openPhases[w.phase] = true;
    }

    const active = name => route.name === name ? 'active' : '';
    const dueWeeks = new Set(DATA.artifacts.map(a => a.dueWeekNum));

    let html = `
      <div class="sidebar-section-label">Tổng quan</div>
      <a href="#/" class="sidebar-link ${active('home')}">${ICONS.home}<span>Trang chủ Lộ trình</span></a>
      <a href="#/dashboard" class="sidebar-link ${active('dashboard')}">${ICONS.chart}<span>Dashboard &amp; Cấu hình</span><span class="sl-badge">${stats.overallPct.toFixed(0)}%</span></a>

      <div class="sidebar-section-label">5 Giai đoạn • 28 Tuần</div>
    `;

    DATA.phases.forEach(p => {
      const ps = stats.byPhase[p.id];
      const isOpen = !!STATE.openPhases[p.id];
      const pWeeks = DATA.weeks.filter(w => w.phase === p.id);
      const isPhaseActive = route.name === 'phase' && route.slug === p.slug;
      html += `
        <div class="sb-group ${isOpen ? 'open' : ''}" data-phase-group="${esc(p.id)}">
          <button type="button" class="sb-group-btn" data-toggle-phase="${esc(p.id)}">
            <span class="sb-dot" style="background:${p.color}"></span>
            <span>${esc(p.id)}: ${esc(p.shortTitle)}</span>
            <span class="sb-pct">${ps.pct.toFixed(0)}%</span>
            ${ICONS.chevronRight}
          </button>
          <div class="sb-group-list">
            <a href="#/phase/${p.slug}" class="sb-week-link sb-overview-link ${isPhaseActive ? 'active' : ''}">
              <span>Tổng quan ${esc(p.id)}</span>
              <span class="sb-week-status">${ps.sessDone}/${ps.sessTotal}p</span>
            </a>
            ${pWeeks.map(w => {
              const ws = stats.byWeek[w.weekNum];
              const isWkActive = route.name === 'week' && route.weekNum === w.weekNum;
              const isDone = ws.pct === 100;
              const hasMs = dueWeeks.has(w.weekNum);
              return `
                <a href="#/week/${w.weekNum}" class="sb-week-link ${isWkActive ? 'active' : ''}" title="${esc(w.topic)}">
                  ${hasMs ? '<span class="sb-milestone-dot" title="Tuần có Artifact/Milestone"></span>' : ''}
                  <span>${esc(w.weekLabel)}</span>
                  <span class="sb-week-status ${isDone ? 'done' : ''}">${isDone ? '✓' : `${ws.sessDone}/2`}</span>
                </a>
              `;
            }).join('')}
          </div>
        </div>
      `;
    });

    html += `
      <div class="sidebar-section-label">Kế hoạch &amp; Thực hành</div>
      <a href="#/roadmap" class="sidebar-link ${active('roadmap')}">${ICONS.map}<span>Bảng 28 Tuần</span><span class="sl-badge">28</span></a>
      <a href="#/sessions" class="sidebar-link ${active('sessions')}">${ICONS.calendar}<span>Kế hoạch 56 Phiên</span><span class="sl-badge">${stats.sessionsDone}/56</span></a>
      <a href="#/exercises" class="sidebar-link ${active('exercises')}">${ICONS.checkSq}<span>84 Bài tập tuần</span><span class="sl-badge">${stats.exDone}/84</span></a>

      <div class="sidebar-section-label">Dự án &amp; Tài liệu</div>
      <a href="#/artifacts" class="sidebar-link ${active('artifacts')}">${ICONS.layers}<span>7 Artifacts &amp; Capstone</span><span class="sl-badge">${stats.artifactsDone}/7</span></a>
      <a href="#/books" class="sidebar-link ${active('books')}">${ICONS.book}<span>10 Sách O'Reilly</span><span class="sl-badge">${stats.booksDone}/10</span></a>
      <a href="#/settings" class="sidebar-link ${active('settings')}">${ICONS.settings}<span>Xuất bản &amp; Sao lưu</span></a>
    `;

    el.innerHTML = html;

    el.querySelectorAll('[data-toggle-phase]').forEach(btn => {
      btn.addEventListener('click', () => {
        const pid = btn.getAttribute('data-toggle-phase');
        STATE.openPhases[pid] = !STATE.openPhases[pid];
        saveState();
        btn.parentElement.classList.toggle('open', STATE.openPhases[pid]);
      });
    });
  }

  // Right-side TOC ("Trong trang này")
  function renderToc(items) {
    const tocEl = document.getElementById('toc-panel');
    if (!tocEl) return;
    if (!items || !items.length) {
      tocEl.innerHTML = '';
      return;
    }
    tocEl.innerHTML = `
      <div class="toc-inner">
        <div class="toc-title">Trong trang này</div>
        ${items.map(it => `<button type="button" class="toc-link ${it.sub ? 'sub' : ''}" data-toc-id="${esc(it.id)}">${esc(it.label)}</button>`).join('')}
      </div>
    `;
    tocEl.querySelectorAll('[data-toc-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.getAttribute('data-toc-id'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  // SVG Donut Ring helper
  function renderDonut(pct, size = 128, stroke = 11) {
    const r = (size - stroke) / 2;
    const circ = 2 * Math.PI * r;
    const offset = circ - (Math.max(0, Math.min(100, pct)) / 100) * circ;
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
        <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--bg-muted)" stroke-width="${stroke}" />
        <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--primary)" stroke-width="${stroke}"
          stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${offset}"
          transform="rotate(-90 ${size/2} ${size/2})" style="transition: stroke-dashoffset 0.45s ease;" />
        <text x="50%" y="48%" dominant-baseline="middle" text-anchor="middle" fill="var(--fg)" font-size="24" font-weight="800">${pct.toFixed(1)}%</text>
        <text x="50%" y="65%" dominant-baseline="middle" text-anchor="middle" fill="var(--fg-muted)" font-size="11" font-weight="600">HOÀN THÀNH</text>
      </svg>
    `;
  }

  // Helper: Footer & Pagination
  function renderPagination(prev, next) {
    if (!prev && !next) return '';
    return `
      <nav class="doc-pagination" aria-label="Điều hướng trang">
        ${prev ? `<a href="${prev.href}" class="pg-card prev"><span class="pg-label">← Trang trước</span><span class="pg-title">${esc(prev.title)}</span></a>` : '<div></div>'}
        ${next ? `<a href="${next.href}" class="pg-card next"><span class="pg-label">Trang tiếp theo →</span><span class="pg-title">${esc(next.title)}</span></a>` : ''}
      </nav>
    `;
  }

  function renderFooter() {
    return `
      <footer class="site-footer">
        <div>
          <strong>BA → Tech Lead Roadmap (Mức 2)</strong> • Tạo từ <code class="inline-code">${esc(DATA.meta.sourceFile)}</code> • Lưu tiến độ tự động trên trình duyệt (<code class="inline-code">localStorage</code>).
        </div>
        <div class="flex gap-3">
          <a href="#/dashboard" style="text-decoration:underline;">Dashboard</a>
          <a href="#/settings" style="text-decoration:underline;">Sao lưu &amp; GitHub Pages</a>
        </div>
      </footer>
    `;
  }

  // =========================================================================
  // VIEW 1: HOME
  // =========================================================================
  function viewHome(stats) {
    const nextW = DATA.weeks[stats.nextWeekNum - 1];
    const nextWS = stats.byWeek[stats.nextWeekNum];
    const nextArt = DATA.artifacts.find(a => !['Đã hoàn thành', 'Đã đóng gói'].includes(getArtState(a).status));

    const html = `
      <section class="hero-banner" id="sec-hero">
        <div class="hero-grid">
          <div>
            <div class="flex flex-wrap gap-2 items-center">
              <span class="badge badge-emerald">Mức 2: Tech Lead / Architect</span>
              <span class="badge badge-muted">28 Tuần • 7 Tháng • 5 Giai đoạn</span>
              <span class="badge badge-outline">Java/Spring &amp; PostgreSQL</span>
            </div>
            <h1 class="hero-title">Lộ trình <span class="grad">Business Analysis</span> cho Backend Developer</h1>
            <p class="hero-desc">
              Hệ thống tài liệu &amp; tracker tương tác theo phong cách Docusaurus + shadcn/ui — tổng hợp trọn bộ <strong>56 phiên học</strong> (~${fmtNum(stats.plannedHours)} giờ), <strong>196 bài tập thực chiến</strong> (112 BT phiên + 84 BT tuần), <strong>7 artifacts/capstone</strong> và <strong>10 đầu sách O'Reilly</strong> (5 Core + 5 Reference).
            </p>
            <div class="hero-actions">
              <a href="#/week/${stats.nextWeekNum}" class="btn btn-primary btn-lg">
                <span>Vào ${esc(nextW.weekLabel)} (${nextWS.pct.toFixed(0)}%)</span>${ICONS.arrowRight}
              </a>
              <a href="#/dashboard" class="btn btn-outline btn-lg">Mở Dashboard &amp; Lịch học</a>
              <a href="#/artifacts" class="btn btn-secondary btn-lg">Xem 7 Artifacts</a>
            </div>
          </div>
          <div class="hero-ring-card">
            ${renderDonut(stats.overallPct)}
            <div class="text-sm text-muted">
              <strong style="color:var(--fg)">${fmtDateVN(STATE.config.startDate)}</strong> → <strong style="color:var(--fg)">${fmtDateVN(stats.endDate)}</strong>
            </div>
            <div class="text-xs text-muted">Đã học ${fmtNum(stats.actualHours)} / ${fmtNum(stats.plannedHours)} giờ kế hoạch</div>
          </div>
        </div>
      </section>

      <div class="kpi-grid" id="sec-kpis">
        <div class="kpi-card">
          <div class="kpi-label">Tiến độ tổng</div>
          <div class="kpi-value" style="color:var(--primary-text)">${stats.overallPct.toFixed(1)}%</div>
          <div class="progress progress-sm"><div class="progress-fill" style="width:${stats.overallPct}%"></div></div>
          <div class="kpi-meta">56 phiên + 84 BT tuần</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Phiên học</div>
          <div class="kpi-value">${stats.sessionsDone}<span style="font-size:0.95rem;color:var(--fg-muted);font-weight:600"> / 56</span></div>
          <div class="progress progress-sm"><div class="progress-fill" style="width:${(stats.sessionsDone/56)*100}%;background:var(--sky)"></div></div>
          <div class="kpi-meta">${fmtNum(stats.actualHours)} / ${fmtNum(stats.plannedHours)} giờ</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Tổng bài tập</div>
          <div class="kpi-value">${stats.totalBtDone}<span style="font-size:0.95rem;color:var(--fg-muted);font-weight:600"> / ${stats.totalBtAll}</span></div>
          <div class="progress progress-sm"><div class="progress-fill" style="width:${(stats.totalBtDone/stats.totalBtAll)*100}%;background:var(--violet)"></div></div>
          <div class="kpi-meta">BT phiên + 84 BT tuần</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Artifacts &amp; Dự án</div>
          <div class="kpi-value">${stats.artifactsDone}<span style="font-size:0.95rem;color:var(--fg-muted);font-weight:600"> / 7</span></div>
          <div class="progress progress-sm"><div class="progress-fill" style="width:${(stats.artifactsDone/7)*100}%;background:var(--amber)"></div></div>
          <div class="kpi-meta">2 Mini • 4 Milestone • 1 Cap</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Sách O'Reilly</div>
          <div class="kpi-value">${stats.booksDone}<span style="font-size:0.95rem;color:var(--fg-muted);font-weight:600"> / 10</span></div>
          <div class="progress progress-sm"><div class="progress-fill" style="width:${(stats.booksDone/10)*100}%;background:var(--rose)"></div></div>
          <div class="kpi-meta">5 Core đọc sâu • 5 Ref</div>
        </div>
      </div>

      <h2 class="section-heading" id="sec-phases">Lộ trình 5 Giai đoạn (28 Tuần)</h2>
      <div class="grid-auto">
        ${DATA.phases.map(p => {
          const ps = stats.byPhase[p.id];
          return `
            <a href="#/phase/${p.slug}" class="phase-card">
              <div class="phase-stripe" style="background:${p.color}"></div>
              <div class="flex justify-between items-center">
                <span class="badge ${phaseBadgeClass(p.id)}">${esc(p.id)} • ${esc(p.weekRange)}</span>
                <span class="font-mono text-xs font-bold" style="color:${p.color}">${ps.pct.toFixed(0)}%</span>
              </div>
              <div style="font-size:1.05rem;font-weight:700;letter-spacing:-0.015em;">${esc(p.shortTitle)}</div>
              <p class="text-sm text-muted" style="margin:0;flex:1">${esc(p.goal)}</p>
              <div class="progress progress-sm"><div class="progress-fill" style="width:${ps.pct}%;background:${p.color}"></div></div>
              <div class="flex justify-between text-xs text-muted">
                <span>${ps.sessDone}/${ps.sessTotal} phiên • ${ps.exDone}/${ps.exTotal} BT</span>
                <span>${fmtNum(ps.plannedH)} giờ</span>
              </div>
              <div style="border-top:1px solid var(--border);padding-top:0.55rem;font-size:0.77rem;">
                <span class="text-muted">Mốc: </span><strong>${esc(p.milestone)}</strong>
              </div>
            </a>
          `;
        }).join('')}
      </div>

      <h2 class="section-heading" id="sec-focus">Tiêu điểm tiếp theo</h2>
      <div class="grid-2">
        <div class="card card-pad">
          <div class="flex justify-between items-center mb-2">
            <span class="badge badge-emerald">Tuần gợi ý tiếp theo</span>
            <span class="text-xs text-muted font-mono">${fmtDateVN(nextWS.minDate)} → ${fmtDateVN(nextWS.maxDate)}</span>
          </div>
          <h3 style="margin:0.2rem 0 0.35rem;font-size:1.05rem;">${esc(nextW.weekLabel)}: ${esc(nextW.topic)}</h3>
          <p class="text-sm text-muted" style="margin:0 0 0.85rem;">${fmt(nextW.milestone)}</p>
          <a href="#/week/${nextW.weekNum}" class="btn btn-primary btn-sm">Mở trang tài liệu tuần ${nextW.weekNum} ${ICONS.arrowRight}</a>
        </div>
        <div class="card card-pad">
          <div class="flex justify-between items-center mb-2">
            <span class="badge badge-amber">Artifact sắp tới</span>
            ${nextArt ? `<span class="text-xs text-muted font-mono">Hạn: ${fmtDateVN(stats.byWeek[nextArt.dueWeekNum].maxDate)}</span>` : ''}
          </div>
          ${nextArt ? `
            <h3 style="margin:0.2rem 0 0.35rem;font-size:1.05rem;">${esc(nextArt.id)}: ${esc(nextArt.title)}</h3>
            <p class="text-sm text-muted" style="margin:0 0 0.85rem;">${esc(nextArt.level)} • ${esc(nextArt.timing)} • Gợi ý ${fmtNum(nextArt.suggestedHours)} giờ</p>
            <a href="#/artifacts" class="btn btn-outline btn-sm">Xem Rubric &amp; Yêu cầu ${ICONS.arrowRight}</a>
          ` : `
            <h3 style="margin:0.2rem 0 0.35rem;">Đã hoàn thành toàn bộ 7/7 Artifacts!</h3>
            <p class="text-sm text-muted">Chúc mừng bạn đã hoàn tất lộ trình BA Mức 2 cấp Tech Lead / Architect.</p>
          `}
        </div>
      </div>

      <div class="admonition admonition-tip mt-6" id="sec-strategy">
        <div class="admonition-icon">${ICONS.tip}</div>
        <div>
          <div class="admonition-title">Chiến lược học nhanh &amp; Xuất bản GitHub Pages</div>
          <div>
            Nhấn <code class="inline-code">Ctrl + K</code> (hoặc <code class="inline-code">⌘ + K</code>) bất kỳ lúc nào để tìm nhanh tuần học, phiên học, bài tập, sách hoặc ADR. Mọi thay đổi lịch học và tiến độ được tự động lưu trong trình duyệt (<code class="inline-code">localStorage</code>) — vào mục <a href="#/settings" style="text-decoration:underline;font-weight:600;">Xuất bản &amp; Sao lưu</a> để tải file JSON backup hoặc xuất lịch <code class="inline-code">.ics</code>.
          </div>
        </div>
      </div>

      ${renderPagination(null, { href: '#/dashboard', title: 'Dashboard & Cấu hình lịch học' })}
      ${renderFooter()}
    `;

    return {
      html,
      wide: true,
      toc: [
        { id: 'sec-hero', label: 'Giới thiệu' },
        { id: 'sec-kpis', label: 'Chỉ số tổng quan' },
        { id: 'sec-phases', label: '5 Giai đoạn (28 Tuần)' },
        { id: 'sec-focus', label: 'Tiêu điểm tiếp theo' },
        { id: 'sec-strategy', label: 'Chiến lược sử dụng' },
      ],
    };
  }

  // =========================================================================
  // VIEW 2: DASHBOARD & CONFIG (Full Excel Dashboard_Tracker parity)
  // =========================================================================
  function viewDashboard(stats) {
    const html = `
      <div class="breadcrumbs">
        <a href="#/">Trang chủ</a><span class="sep">/</span><span class="current">Dashboard &amp; Cấu hình</span>
      </div>
      <div class="page-header">
        <h1 class="page-title">Dashboard &amp; Tracker Tổng thể</h1>
        <p class="page-subtitle">Đồng bộ hoàn toàn công thức từ sheet <code class="inline-code">Dashboard_Tracker</code>. Đổi ngày bắt đầu hoặc giờ học mỗi phiên để tự động dịch chuyển toàn bộ 56 phiên, 28 tuần &amp; deadline 7 artifacts.</p>
      </div>

      <div class="card mb-4" id="sec-config">
        <div class="card-header">
          <div>
            <h2 class="card-title">1. Cấu hình thời gian học linh hoạt</h2>
            <p class="card-desc">Tương ứng các ô nền kem C5, C6, C7 trong Excel — cập nhật tức thì toàn site</p>
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="btn-reset-config">${ICONS.refresh}<span>Mặc định Excel</span></button>
        </div>
        <div class="card-pad">
          <div class="config-grid">
            <div class="input-group">
              <label class="input-label" for="cfg-start">Ngày bắt đầu học (Start Date)</label>
              <input id="cfg-start" type="date" class="input" value="${esc(STATE.config.startDate)}" />
            </div>
            <div class="input-group">
              <label class="input-label" for="cfg-p1">Giờ Phiên 1 (Giữa tuần — T4)</label>
              <input id="cfg-p1" type="number" step="0.5" min="0.5" max="10" class="input" value="${esc(STATE.config.session1Hours)}" />
            </div>
            <div class="input-group">
              <label class="input-label" for="cfg-p2">Giờ Phiên 2 (Cuối tuần — T7)</label>
              <input id="cfg-p2" type="number" step="0.5" min="0.5" max="12" class="input" value="${esc(STATE.config.session2Hours)}" />
            </div>
            <div class="config-computed">
              <div class="cc-label">Kết thúc dự kiến • Tổng giờ KH / TT</div>
              <div class="cc-val">${fmtDateVN(stats.endDate)}</div>
              <div class="text-xs text-muted">${fmtNum(stats.plannedHours)}h KH • <strong>${fmtNum(stats.actualHours)}h</strong> TT</div>
            </div>
          </div>
        </div>
      </div>

      <div class="kpi-grid" id="sec-kpi">
        <div class="kpi-card"><div class="kpi-label">Tiến độ tổng</div><div class="kpi-value" style="color:var(--primary-text)">${stats.overallPct.toFixed(1)}%</div><div class="kpi-meta">${stats.sessionsDone + stats.exDone} / 140 mục</div></div>
        <div class="kpi-card"><div class="kpi-label">Phiên học</div><div class="kpi-value">${stats.sessionsDone} / 56</div><div class="kpi-meta">${((stats.sessionsDone/56)*100).toFixed(1)}% hoàn thành</div></div>
        <div class="kpi-card"><div class="kpi-label">Tổng bài tập</div><div class="kpi-value">${stats.totalBtDone} / ${stats.totalBtAll}</div><div class="kpi-meta">112 BT phiên + 84 BT tuần</div></div>
        <div class="kpi-card"><div class="kpi-label">Artifacts</div><div class="kpi-value">${stats.artifactsDone} / 7</div><div class="kpi-meta">Mini + Milestone + Cap</div></div>
        <div class="kpi-card"><div class="kpi-label">Sách O'Reilly</div><div class="kpi-value">${stats.booksDone} / 10</div><div class="kpi-meta">5 Core + 5 Reference</div></div>
      </div>

      <h2 class="section-heading" id="sec-charts">Trực quan hóa Phân bổ &amp; Tiến độ</h2>
      <div class="grid-2 mb-4">
        <div class="card card-pad">
          <h3 class="card-title mb-3">Tiến độ theo 5 Giai đoạn</h3>
          ${DATA.phases.map(p => {
            const ps = stats.byPhase[p.id];
            return `
              <div class="chart-row">
                <a href="#/phase/${p.slug}" style="font-weight:600;">${esc(p.id)} • ${esc(p.shortTitle.split(' ')[0])}</a>
                <div class="chart-track"><div class="chart-bar" style="width:${Math.max(ps.pct, ps.pct > 0 ? 3 : 0)}%;background:${p.color}"></div></div>
                <span class="num font-mono text-xs">${ps.pct.toFixed(1)}%</span>
              </div>
            `;
          }).join('')}
        </div>
        <div class="card card-pad">
          <h3 class="card-title mb-3">Phân bổ 84 Bài tập tuần theo 6 Mảng</h3>
          ${DATA.domainsOrder.map((dom, idx) => {
            const ds = stats.byDomain[dom] || { total: 0, done: 0 };
            const sharePct = (ds.total / 24) * 100; // scaled nicely to max 20
            const colors = ['#059669', '#0284c7', '#7c3aed', '#6366f1', '#d97706', '#e11d48'];
            return `
              <div class="chart-row">
                <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="${esc(dom)}">${esc(dom)}</span>
                <div class="chart-track" title="${ds.done}/${ds.total} hoàn thành">
                  <div class="chart-bar" style="width:${Math.min(100, sharePct)}%;background:${colors[idx % colors.length]};opacity:0.25;position:absolute;inset:0 auto 0 0;"></div>
                  <div class="chart-bar" style="width:${Math.min(100, (ds.done/24)*100)}%;background:${colors[idx % colors.length]};position:absolute;inset:0 auto 0 0;"></div>
                </div>
                <span class="num font-mono text-xs"><strong>${ds.done}</strong>/${ds.total} BT</span>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <h2 class="section-heading" id="sec-phase-table">3. Tổng hợp theo Giai đoạn (5 Giai đoạn • 28 Tuần)</h2>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Giai đoạn</th><th>Phạm vi</th><th>Mục tiêu Kiến thức &amp; Sách trọng tâm</th>
              <th class="num">Giờ KH</th><th class="num">Giờ TT</th><th class="num">Phiên</th><th class="num">BT Tuần</th><th class="num">Tiến độ</th><th>Milestone cuối GĐ</th>
            </tr>
          </thead>
          <tbody>
            ${DATA.phases.map(p => {
              const ps = stats.byPhase[p.id];
              return `
                <tr>
                  <td><a href="#/phase/${p.slug}" class="badge ${phaseBadgeClass(p.id)}">${esc(p.id)}</a></td>
                  <td style="white-space:nowrap">${esc(p.weekRange)}</td>
                  <td>${esc(p.goal)}</td>
                  <td class="num">${fmtNum(ps.plannedH)}</td>
                  <td class="num">${fmtNum(ps.actualH)}</td>
                  <td class="num">${ps.sessDone}/${ps.sessTotal}</td>
                  <td class="num">${ps.exDone}/${ps.exTotal}</td>
                  <td class="num"><strong>${ps.pct.toFixed(1)}%</strong></td>
                  <td class="text-sm">${esc(p.milestone)}</td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>

      <h2 class="section-heading" id="sec-month-table">4. Tổng hợp theo Tháng (7 Tháng • 4 Tuần/Tháng)</h2>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Tháng</th><th>GĐ chính</th><th>Chủ đề trọng tâm tháng</th>
              <th class="num">Giờ KH</th><th class="num">Giờ TT</th><th class="num">Phiên</th><th class="num">BT Tuần</th><th class="num">Tiến độ</th><th>Mốc Đầu ra</th>
            </tr>
          </thead>
          <tbody>
            ${DATA.months.map(m => {
              const ms = stats.byMonth[m.id];
              return `
                <tr>
                  <td><strong>${esc(m.id)}</strong></td>
                  <td style="white-space:nowrap"><span class="badge badge-muted">${esc(m.phase)}</span></td>
                  <td>${esc(m.theme)}</td>
                  <td class="num">${fmtNum(ms.plannedH)}</td>
                  <td class="num">${fmtNum(ms.actualH)}</td>
                  <td class="num">${ms.sessDone}/${ms.sessTotal}</td>
                  <td class="num">${ms.exDone}/${ms.exTotal}</td>
                  <td class="num"><strong>${ms.pct.toFixed(1)}%</strong></td>
                  <td class="text-sm">${esc(m.milestone)}</td>
                </tr>
              `;
            }).join('')}
          </tbody>
          <tfoot>
            <tr>
              <td colspan="3">TỔNG 7 THÁNG • 28 Tuần • 56 Phiên • 196 Bài tập • 7 Artifacts</td>
              <td class="num">${fmtNum(stats.plannedHours)}</td>
              <td class="num">${fmtNum(stats.actualHours)}</td>
              <td class="num">${stats.sessionsDone}/56</td>
              <td class="num">${stats.exDone}/84</td>
              <td class="num">${stats.overallPct.toFixed(1)}%</td>
              <td class="text-sm">2 Mini + 4 Milestone + 1 Cap</td>
            </tr>
          </tfoot>
        </table>
      </div>

      <h2 class="section-heading" id="sec-guide">5. Hướng dẫn sử dụng &amp; Chiến lược đọc</h2>
      <div class="admonition admonition-info">
        <div class="admonition-icon">${ICONS.info}</div>
        <div>
          <div class="admonition-title">Quy trình vận hành hiệu quả (theo Excel gốc)</div>
          <ul style="margin:0.35rem 0 0;padding-left:1.15rem;display:flex;flex-direction:column;gap:0.35rem;">
            ${DATA.guideTips.map(t => `<li>${fmt(t)}</li>`).join('')}
          </ul>
        </div>
      </div>

      ${renderPagination({ href: '#/home', title: 'Trang chủ Lộ trình' }, { href: '#/roadmap', title: 'Bảng Lộ trình 28 Tuần' })}
      ${renderFooter()}
    `;

    return {
      html,
      wide: true,
      toc: [
        { id: 'sec-config', label: '1. Cấu hình lịch học' },
        { id: 'sec-kpi', label: '2. Chỉ số tổng thể' },
        { id: 'sec-charts', label: 'Biểu đồ tiến độ & mảng' },
        { id: 'sec-phase-table', label: '3. Bảng 5 Giai đoạn' },
        { id: 'sec-month-table', label: '4. Bảng 7 Tháng' },
        { id: 'sec-guide', label: '5. Hướng dẫn & Chiến lược' },
      ],
      bind() {
        const sIn = document.getElementById('cfg-start');
        const p1In = document.getElementById('cfg-p1');
        const p2In = document.getElementById('cfg-p2');
        const applyCfg = () => {
          if (sIn.value) STATE.config.startDate = sIn.value;
          const v1 = parseFloat(p1In.value);
          const v2 = parseFloat(p2In.value);
          if (!isNaN(v1) && v1 > 0) STATE.config.session1Hours = v1;
          if (!isNaN(v2) && v2 > 0) STATE.config.session2Hours = v2;
          saveState();
          render();
          showToast('Đã cập nhật lịch học toàn hệ thống!');
        };
        sIn.addEventListener('change', applyCfg);
        p1In.addEventListener('change', applyCfg);
        p2In.addEventListener('change', applyCfg);
        document.getElementById('btn-reset-config').addEventListener('click', () => {
          STATE.config = { startDate: DATA.config.startDate, session1Hours: DATA.config.session1Hours, session2Hours: DATA.config.session2Hours };
          saveState();
          render();
          showToast('Đã khôi phục ngày bắt đầu & giờ mặc định từ Excel.');
        });
      },
    };
  }

  // =========================================================================
  // VIEW 3: PHASE OVERVIEW
  // =========================================================================
  function viewPhase(slug, stats) {
    const pIdx = DATA.phases.findIndex(x => x.slug === slug);
    const p = DATA.phases[pIdx] || DATA.phases[0];
    const ps = stats.byPhase[p.id];
    const pWeeks = DATA.weeks.filter(w => w.phase === p.id);
    const pArts = DATA.artifacts.filter(a => a.phase === p.id);
    const pBooks = DATA.books.filter(b => b.phase === p.id);

    const prevHref = pIdx > 0 ? { href: `#/phase/${DATA.phases[pIdx - 1].slug}`, title: `${DATA.phases[pIdx - 1].id}: ${DATA.phases[pIdx - 1].shortTitle}` } : { href: '#/dashboard', title: 'Dashboard & Cấu hình' };
    const nextHref = { href: `#/week/${pWeeks[0].weekNum}`, title: `${pWeeks[0].weekLabel}: ${pWeeks[0].topic}` };

    const html = `
      <div class="breadcrumbs">
        <a href="#/">Trang chủ</a><span class="sep">/</span><a href="#/roadmap">Lộ trình 28 Tuần</a><span class="sep">/</span><span class="current">${esc(p.id)}</span>
      </div>
      <div class="page-header">
        <div class="flex flex-wrap gap-2 items-center mb-2">
          <span class="badge ${phaseBadgeClass(p.id)}">${esc(p.id)} • ${esc(p.weekRange)}</span>
          <span class="badge badge-outline">${ps.pct.toFixed(1)}% hoàn thành</span>
        </div>
        <h1 class="page-title">${esc(p.shortTitle)}</h1>
        <p class="page-subtitle">${esc(p.goal)}</p>
      </div>

      <div class="kpi-grid" style="grid-template-columns:repeat(4,minmax(0,1fr));" id="sec-p-stats">
        <div class="kpi-card"><div class="kpi-label">Tiến độ ${esc(p.id)}</div><div class="kpi-value" style="color:${p.color}">${ps.pct.toFixed(1)}%</div><div class="progress progress-sm"><div class="progress-fill" style="width:${ps.pct}%;background:${p.color}"></div></div></div>
        <div class="kpi-card"><div class="kpi-label">Phiên học</div><div class="kpi-value">${ps.sessDone} / ${ps.sessTotal}</div><div class="kpi-meta">${fmtNum(ps.actualH)} / ${fmtNum(ps.plannedH)} giờ</div></div>
        <div class="kpi-card"><div class="kpi-label">BT Tuần</div><div class="kpi-value">${ps.exDone} / ${ps.exTotal}</div><div class="kpi-meta">3 bài tập mỗi tuần</div></div>
        <div class="kpi-card"><div class="kpi-label">Artifacts</div><div class="kpi-value">${pArts.length} mốc</div><div class="kpi-meta">${pArts.map(a => a.id).join(', ')}</div></div>
      </div>

      <div class="admonition admonition-tip" id="sec-p-milestone">
        <div class="admonition-icon">${ICONS.target}</div>
        <div>
          <div class="admonition-title">Milestone Cuối ${esc(p.id)}</div>
          <div><strong>${esc(p.milestone)}</strong></div>
        </div>
      </div>

      <h2 class="section-heading" id="sec-p-weeks">Danh sách Tuần học (${pWeeks.length} tuần)</h2>
      <div class="flex flex-wrap" style="flex-direction:column;gap:0.75rem;">
        ${pWeeks.map(w => {
          const ws = stats.byWeek[w.weekNum];
          const wArts = DATA.artifacts.filter(a => a.dueWeekNum === w.weekNum);
          return `
            <a href="#/week/${w.weekNum}" class="card card-hover card-pad" style="display:block;">
              <div class="flex justify-between items-center flex-wrap gap-2">
                <div class="flex items-center gap-2 flex-wrap">
                  <span class="badge ${phaseBadgeClass(w.phase)} font-mono">${esc(w.weekLabel)}</span>
                  <span class="text-xs text-muted font-mono">${fmtDateVN(ws.minDate)} – ${fmtDateVN(ws.maxDate)}</span>
                  ${wArts.map(a => `<span class="badge badge-amber">Deadline ${esc(a.id)}</span>`).join('')}
                </div>
                <span class="font-mono text-xs font-bold" style="color:${ws.pct===100?'var(--primary-text)':'var(--fg-muted)'}">${ws.sessDone}/2 phiên • ${ws.exDone}/3 BT (${ws.pct.toFixed(0)}%)</span>
              </div>
              <div style="font-weight:700;font-size:1rem;margin:0.45rem 0 0.2rem;">${esc(w.topic)}</div>
              <div class="text-sm text-muted">${fmt(w.milestone)}</div>
            </a>
          `;
        }).join('')}
      </div>

      ${pBooks.length ? `
        <h2 class="section-heading" id="sec-p-books">Sách O'Reilly trọng tâm ${esc(p.id)}</h2>
        <div class="grid-2">
          ${pBooks.map(b => `
            <div class="book-card ${b.type==='Core'?'core':'ref'}">
              <div class="flex justify-between items-center">
                <span class="badge ${b.type==='Core'?'badge-emerald':'badge-sky'}">${esc(b.type)}</span>
                <span class="text-xs text-muted">${esc(b.appliedText)}</span>
              </div>
              <div style="font-weight:700;">${esc(b.title)}</div>
              <div class="text-xs text-muted">${esc(b.author)} • ${esc(b.publisher)}</div>
              <a href="${esc(b.url)}" target="_blank" rel="noopener" class="btn btn-outline btn-sm" style="align-self:flex-start;margin-top:0.2rem;">Mở trên O'Reilly ${ICONS.external}</a>
            </div>
          `).join('')}
        </div>
      ` : ''}

      ${renderPagination(prevHref, nextHref)}
      ${renderFooter()}
    `;

    return {
      html,
      wide: false,
      toc: [
        { id: 'sec-p-stats', label: 'Tiến độ giai đoạn' },
        { id: 'sec-p-milestone', label: 'Milestone cuối GĐ' },
        { id: 'sec-p-weeks', label: 'Danh sách tuần' },
        ...(pBooks.length ? [{ id: 'sec-p-books', label: 'Sách trọng tâm' }] : []),
      ],
    };
  }

  // =========================================================================
  // VIEW 4: WEEK DOC PAGE (Flagship Docusaurus Documentation Chapter)
  // =========================================================================
  function viewWeek(weekNum, stats) {
    const w = DATA.weeks[weekNum - 1];
    const p = DATA.phases.find(x => x.id === w.phase);
    const ws = stats.byWeek[weekNum];
    const wSessions = DATA.sessions.filter(s => s.weekNum === weekNum);
    const wExercises = DATA.exercises.filter(e => e.weekNum === weekNum);
    const dueArtifacts = DATA.artifacts.filter(a => a.dueWeekNum === weekNum);

    const prev = weekNum > 1 ? { href: `#/week/${weekNum - 1}`, title: `${DATA.weeks[weekNum - 2].weekLabel}: ${DATA.weeks[weekNum - 2].topic}` } : { href: `#/phase/${p.slug}`, title: `Tổng quan ${p.id}` };
    const next = weekNum < 28 ? { href: `#/week/${weekNum + 1}`, title: `${DATA.weeks[weekNum].weekLabel}: ${DATA.weeks[weekNum].topic}` } : { href: '#/artifacts', title: 'Tổng hợp 7 Artifacts & Capstone' };

    const html = `
      <div class="breadcrumbs">
        <a href="#/">Trang chủ</a><span class="sep">/</span>
        <a href="#/phase/${p.slug}">${esc(p.id)}: ${esc(p.shortTitle)}</a><span class="sep">/</span>
        <span class="current">${esc(w.weekLabel)}</span>
      </div>

      <div class="page-header">
        <div class="flex flex-wrap gap-2 items-center mb-2">
          <span class="badge ${phaseBadgeClass(w.phase)}">${esc(w.phase)} • ${esc(w.month)}</span>
          <span class="badge badge-muted font-mono">${fmtDateVN(ws.minDate)} → ${fmtDateVN(ws.maxDate)}</span>
          <span class="badge ${ws.pct===100?'badge-solid-emerald':'badge-outline'}" id="wk-pct-badge">${ws.pct.toFixed(0)}% hoàn thành</span>
          <span class="text-xs text-muted">${fmtNum(ws.actualH)} / ${fmtNum(ws.plannedH)} giờ</span>
        </div>
        <h1 class="page-title">${esc(w.weekLabel)}: ${esc(w.topic)}</h1>
      </div>

      <div class="grid-2 mb-4" id="sec-w-focus">
        <div class="card card-pad">
          <div class="badge badge-emerald mb-2">Trọng tâm BA / Nghiệp vụ</div>
          <p class="text-sm" style="margin:0;line-height:1.6;">${fmt(w.baFocus)}</p>
        </div>
        <div class="card card-pad">
          <div class="badge badge-sky mb-2">Trọng tâm Kiến trúc Backend</div>
          <p class="text-sm" style="margin:0;line-height:1.6;">${fmt(w.archFocus)}</p>
        </div>
      </div>

      <div class="admonition admonition-tip" id="sec-w-milestone">
        <div class="admonition-icon">${ICONS.target}</div>
        <div>
          <div class="admonition-title">Mốc Đầu ra / Milestone ${esc(w.weekLabel)}</div>
          <div>${fmt(w.milestone)}</div>
        </div>
      </div>

      ${dueArtifacts.map(a => {
        const ast = getArtState(a);
        return `
          <div class="admonition admonition-warning">
            <div class="admonition-icon">${ICONS.warn}</div>
            <div style="flex:1">
              <div class="admonition-title">Deadline ${esc(a.id)} • ${esc(a.level)} (${fmtDateVN(ws.maxDate)})</div>
              <div class="flex justify-between items-center flex-wrap gap-2">
                <strong>${esc(a.title)}</strong>
                <div class="flex gap-2 items-center">
                  <span class="badge ${statusBadgeClass(ast.status)}">${esc(ast.status)}</span>
                  <a href="#/artifacts" class="btn btn-outline btn-sm">Mở Rubric ${ICONS.arrowRight}</a>
                </div>
              </div>
            </div>
          </div>
        `;
      }).join('')}

      <h2 class="section-heading" id="sec-w-books">Tài liệu đọc O'Reilly tuần này</h2>
      <div class="card card-pad">
        <ul style="margin:0 0 0.85rem;padding-left:1.2rem;display:flex;flex-direction:column;gap:0.4rem;" class="text-sm">
          ${w.books.map(b => `<li>${b.type==='Core'?'<span class="badge badge-emerald" style="margin-right:0.35rem;">Core</span>':b.type==='Ref'?'<span class="badge badge-sky" style="margin-right:0.35rem;">Ref</span>':''}${fmt(b.text)}</li>`).join('')}
        </ul>
        <div class="flex flex-wrap gap-2">
          ${w.oreillyLinks.map(lk => `
            <a href="${esc(lk.url)}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">
              <span>${lk.type==='Core'?'[Core] ':lk.type==='Ref'?'[Ref] ':''}${esc(lk.label)}</span>${ICONS.external}
            </a>
          `).join('')}
        </div>
      </div>

      <h2 class="section-heading" id="sec-w-sessions">2 Phiên học chi tiết (${esc(w.weekLabel)})</h2>
      ${wSessions.map(s => renderSessionCard(s)).join('')}

      <h2 class="section-heading" id="sec-w-exercises">3 Bài tập ôn luyện cuối tuần</h2>
      <div class="flex" style="flex-direction:column;gap:0.75rem;">
        ${wExercises.map(ex => renderExerciseCard(ex)).join('')}
      </div>

      ${renderPagination(prev, next)}
      ${renderFooter()}
    `;

    return {
      html,
      wide: false,
      toc: [
        { id: 'sec-w-focus', label: 'Trọng tâm BA & Backend' },
        { id: 'sec-w-milestone', label: 'Milestone tuần' },
        { id: 'sec-w-books', label: 'Sách O\'Reilly tuần này' },
        { id: 'sec-w-sessions', label: '2 Phiên học chi tiết' },
        ...wSessions.map(s => ({ id: `sess-${s.id}`, label: `${s.id} (${s.partNum===1?'Giữa tuần':'Cuối tuần'})`, sub: true })),
        { id: 'sec-w-exercises', label: '3 Bài tập tuần' },
      ],
      bind() {
        bindSessionEvents(document.getElementById('main-content'), () => {
          const ns = computeStats();
          const nws = ns.byWeek[weekNum];
          const b = document.getElementById('wk-pct-badge');
          if (b) {
            b.textContent = `${nws.pct.toFixed(0)}% hoàn thành`;
            b.className = `badge ${nws.pct===100?'badge-solid-emerald':'badge-outline'}`;
          }
          refreshChromeStats();
        });
        bindExerciseEvents(document.getElementById('main-content'), () => {
          const ns = computeStats();
          const nws = ns.byWeek[weekNum];
          const b = document.getElementById('wk-pct-badge');
          if (b) {
            b.textContent = `${nws.pct.toFixed(0)}% hoàn thành`;
            b.className = `badge ${nws.pct===100?'badge-solid-emerald':'badge-outline'}`;
          }
          refreshChromeStats();
        });
      },
    };
  }

  // Reusable Session Card
  function renderSessionCard(s) {
    const st = getSessionState(s);
    const dt = getSessionDate(s);
    const ph = getSessionPlannedHours(s);
    const isDone = st.status === 'Hoàn thành';

    return `
      <div class="session-card ${isDone ? 'is-done' : ''}" id="sess-${esc(s.id)}" data-session-id="${esc(s.id)}">
        <div class="session-head">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="badge badge-muted font-mono">${esc(s.id)}</span>
            <strong>${esc(s.sessionType)}</strong>
            <span class="text-xs text-muted font-mono">• ${fmtDayShort(dt)}${st.dateOverride ? ' (đã dời)' : ''}</span>
            <span class="badge badge-outline font-mono">${fmtNum(ph)}h KH</span>
          </div>
          <span class="badge ${statusBadgeClass(st.status)}" data-sess-badge="${esc(s.id)}">${esc(st.status)} • ${st.btDone}/2 BT</span>
        </div>
        <div class="session-body">
          <div class="text-sm" style="line-height:1.55;"><strong>Chủ đề:</strong> ${fmt(s.topic)}</div>

          <div class="flex flex-wrap gap-2 items-center text-xs">
            <span class="text-muted font-bold">Đầu ra cần đạt:</span>
            <span class="badge badge-sky">${fmt(s.deliverable)}</span>
          </div>

          <div style="display:flex;flex-direction:column;gap:0.5rem;">
            ${s.exercises.map((ex, i) => `
              <label class="bt-item ${st.btChecks[i] ? 'checked' : ''}" data-bt-wrap="${esc(s.id)}-${i}">
                <span class="check-box" style="margin-top:2px;">
                  <input type="checkbox" data-bt-check="${esc(s.id)}" data-bt-idx="${i}" ${st.btChecks[i] ? 'checked' : ''} />
                </span>
                <span class="bt-item-text"><strong>${esc(ex.code)}:</strong> ${fmt(ex.text)}</span>
              </label>
            `).join('')}
          </div>

          <div class="flex flex-wrap gap-2">
            ${s.oreillyLinks.map(lk => `<a href="${esc(lk.url)}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">${esc(lk.label)} ${ICONS.external}</a>`).join('')}
          </div>

          <div class="session-controls">
            <div class="input-group">
              <label class="input-label">Trạng thái</label>
              <select class="select select-sm" data-sess-status="${esc(s.id)}">
                ${['Chưa học', 'Đang học', 'Hoàn thành', 'Dời lịch'].map(opt => `<option value="${opt}" ${st.status===opt?'selected':''}>${opt}</option>`).join('')}
              </select>
            </div>
            <div class="input-group">
              <label class="input-label">Giờ thực tế (TT)</label>
              <input type="number" step="0.25" min="0" class="input input-sm" data-sess-hours="${esc(s.id)}" value="${st.actualHours || ''}" placeholder="0" />
            </div>
            <div class="input-group">
              <label class="input-label">Dời ngày (tùy chọn)</label>
              <input type="date" class="input input-sm" data-sess-date="${esc(s.id)}" value="${esc(st.dateOverride)}" title="Để trống để tự đồng bộ theo ngày bắt đầu" />
            </div>
            <div class="input-group">
              <label class="input-label">Sửa giờ KH riêng</label>
              <input type="number" step="0.5" min="0.5" class="input input-sm" data-sess-phours="${esc(s.id)}" value="${st.hoursOverride !== null ? st.hoursOverride : ''}" placeholder="${fmtNum(s.partNum===1?STATE.config.session1Hours:STATE.config.session2Hours)}" />
            </div>
          </div>

          <div class="input-group">
            <label class="input-label">Ngày xong &amp; Ghi chú / Link Git / Notion</label>
            <textarea class="textarea" rows="1" data-sess-notes="${esc(s.id)}" placeholder="Ví dụ: Xong 08/01 — https://github.com/.../docs/story-map.md">${esc(st.notes)}</textarea>
          </div>
        </div>
      </div>
    `;
  }

  function bindSessionEvents(container, onUpdate) {
    container.querySelectorAll('[data-bt-check]').forEach(cb => {
      cb.addEventListener('change', () => {
        const id = cb.getAttribute('data-bt-check');
        const idx = Number(cb.getAttribute('data-bt-idx'));
        const s = DATA.sessions.find(x => x.id === id);
        const cur = getSessionState(s);
        const btChecks = [...cur.btChecks];
        btChecks[idx] = cb.checked;
        const patch = { btChecks };
        setSessionField(id, patch);
        cb.closest('.bt-item').classList.toggle('checked', cb.checked);
        const updated = getSessionState(s);
        const badge = container.querySelector(`[data-sess-badge="${id}"]`);
        if (badge) badge.textContent = `${updated.status} • ${updated.btDone}/2 BT`;
        onUpdate && onUpdate(id);
      });
    });

    container.querySelectorAll('[data-sess-status]').forEach(sel => {
      sel.addEventListener('change', () => {
        const id = sel.getAttribute('data-sess-status');
        const s = DATA.sessions.find(x => x.id === id);
        const patch = { status: sel.value };
        // Convenience: auto-set actualHours to planned if marked Hoàn thành and actual is 0
        const cur = getSessionState(s);
        if (sel.value === 'Hoàn thành' && !cur.actualHours) {
          patch.actualHours = getSessionPlannedHours(s);
          const hi = container.querySelector(`[data-sess-hours="${id}"]`);
          if (hi) hi.value = patch.actualHours;
        }
        setSessionField(id, patch);
        const card = container.querySelector(`[data-session-id="${id}"]`);
        if (card) card.classList.toggle('is-done', sel.value === 'Hoàn thành');
        const updated = getSessionState(s);
        const badge = container.querySelector(`[data-sess-badge="${id}"]`);
        if (badge) {
          badge.className = `badge ${statusBadgeClass(updated.status)}`;
          badge.textContent = `${updated.status} • ${updated.btDone}/2 BT`;
        }
        onUpdate && onUpdate(id);
        if (sel.value === 'Hoàn thành') showToast(`Đã hoàn thành phiên ${id}!`);
      });
    });

    container.querySelectorAll('[data-sess-hours]').forEach(inp => {
      inp.addEventListener('input', () => {
        const id = inp.getAttribute('data-sess-hours');
        setSessionField(id, { actualHours: inp.value === '' ? 0 : Math.max(0, Number(inp.value)) });
        onUpdate && onUpdate(id);
      });
    });

    container.querySelectorAll('[data-sess-date]').forEach(inp => {
      inp.addEventListener('change', () => {
        const id = inp.getAttribute('data-sess-date');
        setSessionField(id, { dateOverride: inp.value });
        onUpdate && onUpdate(id);
        showToast(`Đã cập nhật ngày riêng cho phiên ${id}.`);
      });
    });

    container.querySelectorAll('[data-sess-phours]').forEach(inp => {
      inp.addEventListener('change', () => {
        const id = inp.getAttribute('data-sess-phours');
        setSessionField(id, { hoursOverride: inp.value === '' ? null : Math.max(0.5, Number(inp.value)) });
        onUpdate && onUpdate(id);
      });
    });

    container.querySelectorAll('[data-sess-notes]').forEach(ta => {
      ta.addEventListener('input', () => {
        const id = ta.getAttribute('data-sess-notes');
        setSessionField(id, { notes: ta.value });
      });
    });
  }

  // Reusable Exercise Card
  function renderExerciseCard(ex) {
    const st = getExState(ex);
    const done = st.status === 'Hoàn thành';
    return `
      <div class="card card-pad-sm" data-ex-card="${esc(ex.id)}" style="${done?'background:var(--success-bg);border-color:var(--success-border);':''}">
        <div class="flex justify-between items-center flex-wrap gap-2 mb-2">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="badge badge-muted font-mono">${esc(ex.id)}</span>
            <a href="#/week/${ex.weekNum}" class="badge ${phaseBadgeClass(ex.phase)}">${esc(ex.weekLabel)}</a>
            <span class="badge badge-outline">${esc(ex.domain)}</span>
            <span class="badge ${diffBadgeClass(ex.difficulty)}">${esc(ex.difficulty)}</span>
          </div>
          <div class="flex items-center gap-2">
            <select class="select select-sm" data-ex-status="${esc(ex.id)}">
              ${['Chưa làm', 'Đang làm', 'Hoàn thành'].map(opt => `<option value="${opt}" ${st.status===opt?'selected':''}>${opt}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="text-sm" style="font-weight:500;line-height:1.55;margin-bottom:0.45rem;">${fmt(ex.content)}</div>
        <div class="text-xs text-muted" style="padding:0.45rem 0.65rem;background:var(--bg-subtle);border-radius:6px;border:1px solid var(--border);margin-bottom:0.5rem;">
          <strong>Tiêu chí đạt (AC):</strong> ${fmt(ex.acceptanceCriteria)}
        </div>
        <input type="text" class="input input-sm" style="width:100%;" data-ex-notes="${esc(ex.id)}" value="${esc(st.notes)}" placeholder="Link Artifact GitHub/Notion hoặc tự đánh giá..." />
      </div>
    `;
  }

  function bindExerciseEvents(container, onUpdate) {
    container.querySelectorAll('[data-ex-status]').forEach(sel => {
      sel.addEventListener('change', () => {
        const id = sel.getAttribute('data-ex-status');
        setExField(id, { status: sel.value });
        const card = container.querySelector(`[data-ex-card="${id}"]`);
        if (card) {
          card.style.background = sel.value === 'Hoàn thành' ? 'var(--success-bg)' : '';
          card.style.borderColor = sel.value === 'Hoàn thành' ? 'var(--success-border)' : '';
        }
        onUpdate && onUpdate(id);
        if (sel.value === 'Hoàn thành') showToast(`Hoàn thành bài tập ${id}!`);
      });
    });
    container.querySelectorAll('[data-ex-notes]').forEach(inp => {
      inp.addEventListener('input', () => {
        setExField(inp.getAttribute('data-ex-notes'), { notes: inp.value });
      });
    });
  }

  // =========================================================================
  // VIEW 5: ROADMAP 28 WEEKS MASTER TABLE
  // =========================================================================
  function viewRoadmap(stats) {
    const f = FILTERS.roadmap;
    const filtered = DATA.weeks.filter(w => {
      if (f.phase && w.phase !== f.phase) return false;
      if (f.month && w.month !== f.month) return false;
      if (f.q) {
        const q = f.q.toLowerCase();
        const hay = `${w.weekLabel} ${w.topic} ${w.baFocus} ${w.archFocus} ${w.milestone} ${w.booksRaw}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const html = `
      <div class="breadcrumbs"><a href="#/">Trang chủ</a><span class="sep">/</span><span class="current">Bảng Lộ trình 28 Tuần</span></div>
      <div class="page-header">
        <h1 class="page-title">Lộ trình Chi tiết 28 Tuần</h1>
        <p class="page-subtitle">Toàn bộ dữ liệu đồng bộ từ sheet <code class="inline-code">Lo_Trinh_28_Tuan</code>. Bấm vào bất kỳ tuần nào để mở trang tài liệu học &amp; tick tiến độ chi tiết.</p>
      </div>

      <div class="filter-bar">
        <input type="search" class="input search-in" id="rm-q" placeholder="Tìm theo chủ đề, DDD, Saga, C4, sách..." value="${esc(f.q)}" />
        <select class="select" id="rm-phase">
          <option value="">Tất cả Giai đoạn</option>
          ${DATA.phases.map(p => `<option value="${esc(p.id)}" ${f.phase===p.id?'selected':''}>${esc(p.id)} - ${esc(p.shortTitle)}</option>`).join('')}
        </select>
        <select class="select" id="rm-month">
          <option value="">Tất cả Tháng</option>
          ${DATA.months.map(m => `<option value="${esc(m.id)}" ${f.month===m.id?'selected':''}>${esc(m.id)}</option>`).join('')}
        </select>
        <span class="badge badge-muted">${filtered.length} / 28 tuần</span>
      </div>

      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Tuần</th><th>Thời gian</th><th>Chủ đề &amp; Trọng tâm</th><th>Sách O'Reilly</th>
              <th class="num">Giờ</th><th class="num">Phiên</th><th class="num">BT</th><th class="num">Tiến độ</th><th>Milestone</th>
            </tr>
          </thead>
          <tbody>
            ${filtered.map(w => {
              const ws = stats.byWeek[w.weekNum];
              return `
                <tr>
                  <td style="white-space:nowrap">
                    <a href="#/week/${w.weekNum}" class="badge ${phaseBadgeClass(w.phase)}">${esc(w.weekLabel)}</a>
                    <div class="text-xs text-muted mt-1">${esc(w.phase)} • ${esc(w.month)}</div>
                  </td>
                  <td class="font-mono text-xs" style="white-space:nowrap">${fmtDateVN(ws.minDate)}<br/>→ ${fmtDateVN(ws.maxDate)}</td>
                  <td style="min-width:260px;">
                    <a href="#/week/${w.weekNum}" style="font-weight:700;color:var(--primary-text);">${esc(w.topic)}</a>
                    <div class="text-xs text-muted mt-1"><strong>BA:</strong> ${esc(w.baFocus)}</div>
                    <div class="text-xs text-muted mt-1"><strong>BE:</strong> ${esc(w.archFocus)}</div>
                  </td>
                  <td style="min-width:190px;">
                    <div class="flex flex-wrap gap-1">
                      ${w.oreillyLinks.map(lk => `<a href="${esc(lk.url)}" target="_blank" rel="noopener" class="badge ${lk.type==='Core'?'badge-emerald':'badge-sky'}" title="${esc(lk.label)}">${esc(lk.label.split(':')[0].slice(0,22))}${lk.label.length>22?'…':''}</a>`).join('')}
                    </div>
                  </td>
                  <td class="num font-mono text-xs">${fmtNum(ws.actualH)}/${fmtNum(ws.plannedH)}</td>
                  <td class="num font-mono text-xs">${ws.sessDone}/2</td>
                  <td class="num font-mono text-xs">${ws.exDone}/3</td>
                  <td class="num"><strong>${ws.pct.toFixed(0)}%</strong><div class="progress progress-sm mt-1" style="width:52px;margin-left:auto;"><div class="progress-fill" style="width:${ws.pct}%;background:${phaseColor(w.phase)}"></div></div></td>
                  <td class="text-xs" style="min-width:180px;">${fmt(w.milestone)}</td>
                </tr>
              `;
            }).join('') || `<tr><td colspan="9" style="text-align:center;padding:2rem;color:var(--fg-muted);">Không tìm thấy tuần học phù hợp bộ lọc.</td></tr>`}
          </tbody>
        </table>
      </div>

      ${renderPagination({ href: '#/dashboard', title: 'Dashboard & Cấu hình' }, { href: '#/sessions', title: 'Kế hoạch 56 Phiên học' })}
      ${renderFooter()}
    `;

    return {
      html,
      wide: true,
      toc: [],
      bind() {
        document.getElementById('rm-q').addEventListener('change', e => { FILTERS.roadmap.q = e.target.value; render(); });
        document.getElementById('rm-q').addEventListener('keydown', e => { if (e.key === 'Enter') { FILTERS.roadmap.q = e.target.value; render(); } });
        document.getElementById('rm-phase').addEventListener('change', e => { FILTERS.roadmap.phase = e.target.value; render(); });
        document.getElementById('rm-month').addEventListener('change', e => { FILTERS.roadmap.month = e.target.value; render(); });
      },
    };
  }

  // =========================================================================
  // VIEW 6: 56 SESSIONS
  // =========================================================================
  function viewSessions(stats) {
    const f = FILTERS.sessions;
    const filtered = DATA.sessions.filter(s => {
      const st = getSessionState(s);
      if (f.phase && s.phase !== f.phase) return false;
      if (f.month && s.month !== f.month) return false;
      if (f.status && st.status !== f.status) return false;
      if (f.q) {
        const q = f.q.toLowerCase();
        const hay = `${s.id} ${s.weekLabel} ${s.topic} ${s.booksRaw} ${s.exercisesRaw} ${s.deliverable} ${st.notes}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const html = `
      <div class="breadcrumbs"><a href="#/">Trang chủ</a><span class="sep">/</span><span class="current">Kế hoạch 56 Phiên</span></div>
      <div class="page-header">
        <h1 class="page-title">Kế hoạch Chi tiết 56 Phiên học</h1>
        <p class="page-subtitle">Toàn bộ dữ liệu từ <code class="inline-code">Ke_Hoach_56_Phien</code> — ${stats.sessionsDone}/56 phiên hoàn thành • ${fmtNum(stats.actualHours)}/${fmtNum(stats.plannedHours)} giờ.</p>
      </div>

      <div class="filter-bar">
        <input type="search" class="input search-in" id="ss-q" placeholder="Tìm mã phiên (M1-W01-P1), chủ đề, Outbox, DDD..." value="${esc(f.q)}" />
        <select class="select" id="ss-phase">
          <option value="">Tất cả GĐ</option>
          ${DATA.phases.map(p => `<option value="${esc(p.id)}" ${f.phase===p.id?'selected':''}>${esc(p.id)}</option>`).join('')}
        </select>
        <select class="select" id="ss-month">
          <option value="">Tất cả Tháng</option>
          ${DATA.months.map(m => `<option value="${esc(m.id)}" ${f.month===m.id?'selected':''}>${esc(m.id)}</option>`).join('')}
        </select>
        <select class="select" id="ss-status">
          <option value="">Tất cả Trạng thái</option>
          ${['Chưa học', 'Đang học', 'Hoàn thành', 'Dời lịch'].map(opt => `<option value="${opt}" ${f.status===opt?'selected':''}>${opt}</option>`).join('')}
        </select>
        <span class="badge badge-muted">${filtered.length} / 56</span>
      </div>

      <div id="sessions-list">
        ${filtered.length ? filtered.map(s => renderSessionCard(s)).join('') : `<div class="empty-state">Không có phiên học nào khớp bộ lọc.</div>`}
      </div>

      ${renderPagination({ href: '#/roadmap', title: 'Bảng Lộ trình 28 Tuần' }, { href: '#/exercises', title: '84 Bài tập tuần' })}
      ${renderFooter()}
    `;

    return {
      html,
      wide: true,
      toc: [],
      bind() {
        document.getElementById('ss-q').addEventListener('change', e => { FILTERS.sessions.q = e.target.value; render(); });
        document.getElementById('ss-q').addEventListener('keydown', e => { if (e.key === 'Enter') { FILTERS.sessions.q = e.target.value; render(); } });
        document.getElementById('ss-phase').addEventListener('change', e => { FILTERS.sessions.phase = e.target.value; render(); });
        document.getElementById('ss-month').addEventListener('change', e => { FILTERS.sessions.month = e.target.value; render(); });
        document.getElementById('ss-status').addEventListener('change', e => { FILTERS.sessions.status = e.target.value; render(); });
        bindSessionEvents(document.getElementById('sessions-list'), () => refreshChromeStats());
      },
    };
  }

  // =========================================================================
  // VIEW 7: 84 WEEKLY EXERCISES
  // =========================================================================
  function viewExercises(stats) {
    const f = FILTERS.exercises;
    const filtered = DATA.exercises.filter(ex => {
      const st = getExState(ex);
      if (f.phase && ex.phase !== f.phase) return false;
      if (f.month && ex.month !== f.month) return false;
      if (f.domain && ex.domain !== f.domain) return false;
      if (f.difficulty && ex.difficulty !== f.difficulty) return false;
      if (f.status && st.status !== f.status) return false;
      if (f.q) {
        const q = f.q.toLowerCase();
        const hay = `${ex.id} ${ex.weekLabel} ${ex.domain} ${ex.content} ${ex.acceptanceCriteria} ${st.notes}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    const fDone = filtered.filter(ex => getExState(ex).status === 'Hoàn thành').length;

    const html = `
      <div class="breadcrumbs"><a href="#/">Trang chủ</a><span class="sep">/</span><span class="current">84 Bài tập tuần</span></div>
      <div class="page-header flex justify-between items-center flex-wrap gap-3">
        <div>
          <h1 class="page-title">Bộ 84 Bài tập Thực hành Tuần</h1>
          <p class="page-subtitle">Củng cố 6 mảng năng lực Mức 2 (28 tuần × 3 bài/tuần) • Đã xong <strong id="ex-done-top">${stats.exDone}</strong> / 84 bài.</p>
        </div>
        <div class="tabs-list">
          <button type="button" class="tab-btn ${STATE.exerciseView==='cards'?'active':''}" data-ex-view="cards">${ICONS.grid} Thẻ</button>
          <button type="button" class="tab-btn ${STATE.exerciseView==='table'?'active':''}" data-ex-view="table">${ICONS.list} Bảng</button>
        </div>
      </div>

      <div class="filter-bar">
        <input type="search" class="input search-in" id="ex-q" placeholder="Tìm mã (W01-BT1), Write Skew, Idempotency, RFC..." value="${esc(f.q)}" />
        <select class="select" id="ex-phase">
          <option value="">Mọi GĐ</option>
          ${DATA.phases.map(p => `<option value="${esc(p.id)}" ${f.phase===p.id?'selected':''}>${esc(p.id)}</option>`).join('')}
        </select>
        <select class="select" id="ex-domain">
          <option value="">Mọi Mảng</option>
          ${DATA.domainsOrder.map(d => `<option value="${esc(d)}" ${f.domain===d?'selected':''}>${esc(d)}</option>`).join('')}
        </select>
        <select class="select" id="ex-diff">
          <option value="">Mọi Độ khó</option>
          ${['Cơ bản', 'Trung bình', 'Khá', 'Nâng cao'].map(d => `<option value="${d}" ${f.difficulty===d?'selected':''}>${d}</option>`).join('')}
        </select>
        <select class="select" id="ex-status">
          <option value="">Mọi Trạng thái</option>
          ${['Chưa làm', 'Đang làm', 'Hoàn thành'].map(s => `<option value="${s}" ${f.status===s?'selected':''}>${s}</option>`).join('')}
        </select>
        <span class="badge badge-emerald">${fDone}/${filtered.length} xong</span>
      </div>

      <div id="ex-container">
        ${filtered.length === 0 ? `<div class="empty-state">Không tìm thấy bài tập khớp bộ lọc.</div>` :
          STATE.exerciseView === 'table' ? `
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr><th>Mã BT</th><th>Tuần / Mảng</th><th>Nội dung &amp; Tiêu chí đạt</th><th>Độ khó</th><th>Trạng thái</th><th>Ghi chú / Link</th></tr>
                </thead>
                <tbody>
                  ${filtered.map(ex => {
                    const st = getExState(ex);
                    return `
                      <tr data-ex-card="${esc(ex.id)}" style="${st.status==='Hoàn thành'?'background:var(--success-bg);':''}">
                        <td class="font-mono text-xs" style="white-space:nowrap"><strong>${esc(ex.id)}</strong></td>
                        <td style="white-space:nowrap"><a href="#/week/${ex.weekNum}" class="badge ${phaseBadgeClass(ex.phase)}">${esc(ex.weekLabel)}</a><div class="text-xs text-muted mt-1">${esc(ex.domain)}</div></td>
                        <td style="min-width:290px;"><div>${fmt(ex.content)}</div><div class="text-xs text-muted mt-1"><strong>AC:</strong> ${fmt(ex.acceptanceCriteria)}</div></td>
                        <td><span class="badge ${diffBadgeClass(ex.difficulty)}">${esc(ex.difficulty)}</span></td>
                        <td>
                          <select class="select select-sm" data-ex-status="${esc(ex.id)}">
                            ${['Chưa làm', 'Đang làm', 'Hoàn thành'].map(opt => `<option value="${opt}" ${st.status===opt?'selected':''}>${opt}</option>`).join('')}
                          </select>
                        </td>
                        <td style="min-width:170px;"><input type="text" class="input input-sm" style="width:100%" data-ex-notes="${esc(ex.id)}" value="${esc(st.notes)}" placeholder="Link / Đánh giá" /></td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>
          ` : `
            <div class="flex" style="flex-direction:column;gap:0.75rem;">
              ${filtered.map(ex => renderExerciseCard(ex)).join('')}
            </div>
          `}
      </div>

      ${renderPagination({ href: '#/sessions', title: 'Kế hoạch 56 Phiên học' }, { href: '#/artifacts', title: '7 Artifacts & Capstone' })}
      ${renderFooter()}
    `;

    return {
      html,
      wide: true,
      toc: [],
      bind() {
        document.getElementById('ex-q').addEventListener('change', e => { FILTERS.exercises.q = e.target.value; render(); });
        document.getElementById('ex-q').addEventListener('keydown', e => { if (e.key === 'Enter') { FILTERS.exercises.q = e.target.value; render(); } });
        document.getElementById('ex-phase').addEventListener('change', e => { FILTERS.exercises.phase = e.target.value; render(); });
        document.getElementById('ex-domain').addEventListener('change', e => { FILTERS.exercises.domain = e.target.value; render(); });
        document.getElementById('ex-diff').addEventListener('change', e => { FILTERS.exercises.difficulty = e.target.value; render(); });
        document.getElementById('ex-status').addEventListener('change', e => { FILTERS.exercises.status = e.target.value; render(); });
        document.querySelectorAll('[data-ex-view]').forEach(btn => {
          btn.addEventListener('click', () => { STATE.exerciseView = btn.getAttribute('data-ex-view'); saveState(); render(); });
        });
        bindExerciseEvents(document.getElementById('ex-container'), () => {
          const ns = computeStats();
          const el = document.getElementById('ex-done-top');
          if (el) el.textContent = ns.exDone;
          refreshChromeStats();
        });
      },
    };
  }

  // =========================================================================
  // VIEW 8: 7 ARTIFACTS & CAPSTONE
  // =========================================================================
  function viewArtifacts(stats) {
    const totalSug = DATA.artifacts.reduce((a, b) => a + b.suggestedHours, 0);
    const totalAct = DATA.artifacts.reduce((a, b) => a + getArtState(b).actualHours, 0);

    const html = `
      <div class="breadcrumbs"><a href="#/">Trang chủ</a><span class="sep">/</span><span class="current">7 Artifacts &amp; Capstone</span></div>
      <div class="page-header">
        <h1 class="page-title">Hệ thống 7 Artifacts &amp; Hồ sơ Capstone</h1>
        <p class="page-subtitle">2 Mini Artifacts • 4 Milestone Giai đoạn • 1 Hồ sơ Kiến trúc Mini Capstone (<code class="inline-code">CAP-01</code>). Deadline tự động đồng bộ theo ngày bắt đầu: <strong>${fmtDateVN(STATE.config.startDate)}</strong>.</p>
      </div>

      <div class="kpi-grid" style="grid-template-columns:repeat(3,minmax(0,1fr));" id="sec-art-kpi">
        <div class="kpi-card"><div class="kpi-label">Đã hoàn thành / đóng gói</div><div class="kpi-value" style="color:var(--primary-text)" id="art-done-val">${stats.artifactsDone} / 7</div><div class="progress progress-sm"><div class="progress-fill" id="art-done-bar" style="width:${(stats.artifactsDone/7)*100}%"></div></div></div>
        <div class="kpi-card"><div class="kpi-label">Tổng giờ gợi ý</div><div class="kpi-value">${fmtNum(totalSug)} giờ</div><div class="kpi-meta">Xây dựng portfolio thực chiến</div></div>
        <div class="kpi-card"><div class="kpi-label">Tổng giờ thực tế</div><div class="kpi-value" id="art-act-val">${fmtNum(totalAct)} giờ</div><div class="kpi-meta">Cập nhật tự động bên dưới</div></div>
      </div>

      <div class="timeline mt-6" id="sec-art-timeline">
        ${DATA.artifacts.map(a => {
          const ast = getArtState(a);
          const due = stats.byWeek[a.dueWeekNum].maxDate;
          const isDone = ['Đã hoàn thành', 'Đã đóng gói'].includes(ast.status);
          const isCap = a.id === 'CAP-01';
          const isWip = ast.status === 'Đang thực hiện';
          return `
            <div class="tl-item ${isDone?'done':isWip?'wip':isCap?'capstone':''}" id="art-${esc(a.id)}" data-art-item="${esc(a.id)}">
              <div class="tl-node"></div>
              <div class="card card-pad" style="${isCap?'border-color:var(--danger-border);':isDone?'border-color:var(--success-border);':''}">
                <div class="flex justify-between items-center flex-wrap gap-2 mb-2">
                  <div class="flex items-center gap-2 flex-wrap">
                    <span class="badge ${isCap?'badge-rose':phaseBadgeClass(a.phase)} font-mono">${esc(a.id)}</span>
                    <span class="badge badge-outline">${esc(a.level)}</span>
                    <a href="#/week/${a.dueWeekNum}" class="badge badge-muted">${esc(a.timing)}</a>
                    <span class="text-xs font-mono text-muted">Deadline: <strong>${fmtDateVN(due)}</strong></span>
                  </div>
                  <select class="select select-sm" data-art-status="${esc(a.id)}">
                    ${['Chưa bắt đầu', 'Đang thực hiện', 'Đã hoàn thành', 'Đã đóng gói'].map(opt => `<option value="${opt}" ${ast.status===opt?'selected':''}>${opt}</option>`).join('')}
                  </select>
                </div>

                <h3 style="margin:0.2rem 0 0.35rem;font-size:1.12rem;">${esc(a.title)}</h3>
                <div class="text-xs text-muted mb-2"><strong>Sách &amp; Công cụ:</strong> ${esc(a.tools)} • Gợi ý: <strong>${fmtNum(a.suggestedHours)} giờ</strong></div>

                <div class="artifact-req-grid">
                  <div class="artifact-req-box">
                    <h5>Yêu cầu BA &amp; Dữ liệu / DB</h5>
                    <ul>${a.baRequirements.map(x => `<li>${fmt(x)}</li>`).join('')}</ul>
                  </div>
                  <div class="artifact-req-box">
                    <h5>Sơ đồ &amp; Kiến trúc Backend</h5>
                    <ul>${a.archRequirements.map(x => `<li>${fmt(x)}</li>`).join('')}</ul>
                  </div>
                  <div class="artifact-req-box">
                    <h5>Tiêu chí Nghiệm thu (Rubric)</h5>
                    <ul>${a.rubric.map(x => `<li>${fmt(x)}</li>`).join('')}</ul>
                  </div>
                </div>

                <div class="grid-2 mt-3" style="align-items:end;">
                  <div class="input-group">
                    <label class="input-label">Link GitHub / Notion Portfolio</label>
                    <input type="url" class="input input-sm" data-art-link="${esc(a.id)}" value="${esc(ast.link)}" placeholder="https://github.com/username/ba-portfolio/..." />
                  </div>
                  <div class="flex gap-2 items-end">
                    <div class="input-group" style="width:130px;">
                      <label class="input-label">Giờ thực tế</label>
                      <input type="number" step="0.5" min="0" class="input input-sm" data-art-hours="${esc(a.id)}" value="${ast.actualHours || ''}" placeholder="0" />
                    </div>
                    <a href="#/week/${a.dueWeekNum}" class="btn btn-outline btn-sm">Mở Tuần ${a.dueWeekNum}</a>
                  </div>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>

      ${renderPagination({ href: '#/exercises', title: '84 Bài tập tuần' }, { href: '#/books', title: "10 Sách O'Reilly" })}
      ${renderFooter()}
    `;

    return {
      html,
      wide: true,
      toc: [
        { id: 'sec-art-kpi', label: 'Thống kê Artifacts' },
        ...DATA.artifacts.map(a => ({ id: `art-${a.id}`, label: `${a.id} (${a.timing.replace(/.*?\((.+?)\)/, '$1')})`, sub: true })),
      ],
      bind() {
        document.querySelectorAll('[data-art-status]').forEach(sel => {
          sel.addEventListener('change', () => {
            const id = sel.getAttribute('data-art-status');
            setArtField(id, { status: sel.value });
            const item = document.querySelector(`[data-art-item="${id}"]`);
            if (item) {
              const isDone = ['Đã hoàn thành', 'Đã đóng gói'].includes(sel.value);
              const isWip = sel.value === 'Đang thực hiện';
              item.classList.toggle('done', isDone);
              item.classList.toggle('wip', isWip);
            }
            const ns = computeStats();
            document.getElementById('art-done-val').textContent = `${ns.artifactsDone} / 7`;
            document.getElementById('art-done-bar').style.width = `${(ns.artifactsDone/7)*100}%`;
            refreshChromeStats();
            showToast(`Cập nhật ${id}: ${sel.value}`);
          });
        });
        document.querySelectorAll('[data-art-hours]').forEach(inp => {
          inp.addEventListener('input', () => {
            setArtField(inp.getAttribute('data-art-hours'), { actualHours: inp.value === '' ? 0 : Math.max(0, Number(inp.value)) });
            const act = DATA.artifacts.reduce((a, b) => a + getArtState(b).actualHours, 0);
            document.getElementById('art-act-val').textContent = `${fmtNum(act)} giờ`;
          });
        });
        document.querySelectorAll('[data-art-link]').forEach(inp => {
          inp.addEventListener('input', () => {
            setArtField(inp.getAttribute('data-art-link'), { link: inp.value });
          });
        });
      },
    };
  }

  // =========================================================================
  // VIEW 9: 10 O'REILLY BOOKS
  // =========================================================================
  function viewBooks(stats) {
    const f = FILTERS.books;
    const filtered = DATA.books.filter(b => {
      const st = getBookState(b);
      if (f.type !== 'all' && b.type !== f.type) return false;
      if (f.status && st.status !== f.status) return false;
      return true;
    });

    const html = `
      <div class="breadcrumbs"><a href="#/">Trang chủ</a><span class="sep">/</span><span class="current">10 Sách O'Reilly</span></div>
      <div class="page-header">
        <h1 class="page-title">Danh mục 10 Sách O'Reilly Learning</h1>
        <p class="page-subtitle">Chiến lược tách 2 playlist: <strong>5 cuốn Core đọc sâu</strong> + <strong>5 cuốn Reference tra cứu đích</strong> • Đã hoàn thành <strong id="bk-done-val">${stats.booksDone}</strong> / 10 cuốn.</p>
      </div>

      <div class="flex justify-between items-center flex-wrap gap-3 mb-4">
        <div class="tabs-list">
          <button type="button" class="tab-btn ${f.type==='all'?'active':''}" data-bk-type="all">Tất cả (10)</button>
          <button type="button" class="tab-btn ${f.type==='Core'?'active':''}" data-bk-type="Core">Core — Đọc sâu (5)</button>
          <button type="button" class="tab-btn ${f.type==='Reference'?'active':''}" data-bk-type="Reference">Reference — Tra cứu (5)</button>
        </div>
        <select class="select" id="bk-status">
          <option value="">Tất cả Trạng thái</option>
          ${['Chưa đọc', 'Đang đọc', 'Hoàn thành'].map(opt => `<option value="${opt}" ${f.status===opt?'selected':''}>${opt}</option>`).join('')}
        </select>
      </div>

      <div class="grid-2" id="bk-grid">
        ${filtered.map(b => {
          const st = getBookState(b);
          const done = st.status === 'Hoàn thành';
          return `
            <div class="book-card ${b.type==='Core'?'core':'ref'} ${done?'done':''}" data-book-card="${b.id}">
              <div class="flex justify-between items-center flex-wrap gap-2">
                <div class="flex gap-2 items-center">
                  <span class="badge badge-muted font-mono">B${String(b.id).padStart(2,'0')}</span>
                  <span class="badge ${b.type==='Core'?'badge-emerald':'badge-sky'}">${esc(b.type)}</span>
                  <span class="badge ${phaseBadgeClass(b.phase)}">${esc(b.phase)}</span>
                </div>
                <select class="select select-sm" data-bk-status-sel="${b.id}">
                  ${['Chưa đọc', 'Đang đọc', 'Hoàn thành'].map(opt => `<option value="${opt}" ${st.status===opt?'selected':''}>${opt}</option>`).join('')}
                </select>
              </div>
              <div style="font-size:1.02rem;font-weight:700;line-height:1.35;">${esc(b.title)}</div>
              <div class="text-xs text-muted">${esc(b.author)} • ${esc(b.publisher)} • <strong>${esc(b.focusArea)}</strong></div>
              <div class="text-sm" style="line-height:1.5;flex:1;">${esc(b.strategy)}</div>
              <div class="flex flex-wrap gap-1 items-center">
                <span class="text-xs text-muted" style="margin-right:0.2rem;">Áp dụng:</span>
                ${b.appliedWeeks.map(wn => `<a href="#/week/${wn}" class="badge badge-muted font-mono" style="font-size:0.68rem;padding:0.18rem 0.42rem;">T${String(wn).padStart(2,'0')}</a>`).join('')}
              </div>
              <input type="text" class="input input-sm" data-bk-notes="${b.id}" value="${esc(st.notes)}" placeholder="Ghi chú cá nhân / link highlight..." />
              <a href="${esc(b.url)}" target="_blank" rel="noopener" class="btn btn-outline btn-sm" style="align-self:flex-start;">Mở tìm kiếm O'Reilly ${ICONS.external}</a>
            </div>
          `;
        }).join('')}
      </div>

      <div class="admonition admonition-note mt-6">
        <div class="admonition-icon">${ICONS.info}</div>
        <div>
          <div class="admonition-title">Lưu ý bản quyền đối tác trên O'Reilly Learning</div>
          <div>${esc(DATA.meta.booksNote)}</div>
        </div>
      </div>

      ${renderPagination({ href: '#/artifacts', title: '7 Artifacts & Capstone' }, { href: '#/settings', title: 'Xuất bản GitHub Pages & Sao lưu' })}
      ${renderFooter()}
    `;

    return {
      html,
      wide: true,
      toc: [],
      bind() {
        document.querySelectorAll('[data-bk-type]').forEach(btn => {
          btn.addEventListener('click', () => { FILTERS.books.type = btn.getAttribute('data-bk-type'); render(); });
        });
        document.getElementById('bk-status').addEventListener('change', e => { FILTERS.books.status = e.target.value; render(); });
        document.querySelectorAll('[data-bk-status-sel]').forEach(sel => {
          sel.addEventListener('change', () => {
            const id = Number(sel.getAttribute('data-bk-status-sel'));
            setBookField(id, { status: sel.value });
            const card = document.querySelector(`[data-book-card="${id}"]`);
            if (card) card.classList.toggle('done', sel.value === 'Hoàn thành');
            document.getElementById('bk-done-val').textContent = computeStats().booksDone;
            refreshChromeStats();
            showToast(`Cập nhật sách B${String(id).padStart(2,'0')}: ${sel.value}`);
          });
        });
        document.querySelectorAll('[data-bk-notes]').forEach(inp => {
          inp.addEventListener('input', () => setBookField(Number(inp.getAttribute('data-bk-notes')), { notes: inp.value }));
        });
      },
    };
  }

  // =========================================================================
  // VIEW 10: SETTINGS, BACKUP, .ICS CALENDAR & GITHUB PAGES DEPLOY GUIDE
  // =========================================================================
  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function exportICS() {
    const pad = n => String(n).padStart(2, '0');
    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//BA Tech Lead Roadmap//VI',
      'CALSCALE:GREGORIAN',
      'X-WR-CALNAME:Lo Trinh BA Muc 2 (28 Tuan)',
    ];
    DATA.sessions.forEach(s => {
      const iso = getSessionDate(s).replace(/-/g, '');
      const hours = getSessionPlannedHours(s);
      const startH = s.partNum === 1 ? 20 : 9;
      const startMin = 0;
      const totalMin = startMin + Math.round(hours * 60);
      const endH = startH + Math.floor(totalMin / 60);
      const endMin = totalMin % 60;
      const summary = `[BA-L2] ${s.id} (${s.weekLabel}): ${s.topic.slice(0, 60).replace(/[,;]/g, ' ')}`;
      const desc = `${s.topic}\\nĐầu ra: ${s.deliverable}\\n${s.oreillyLinks.map(l => l.url).join(' ')}`.replace(/\n/g, '\\n');
      lines.push(
        'BEGIN:VEVENT',
        `UID:${s.id}@ba-techlead-roadmap`,
        `DTSTART:${iso}T${pad(startH)}${pad(startMin)}00`,
        `DTEND:${iso}T${pad(endH)}${pad(endMin)}00`,
        `SUMMARY:${summary}`,
        `DESCRIPTION:${desc}`,
        'END:VEVENT'
      );
    });
    lines.push('END:VCALENDAR');
    downloadFile('lo-trinh-ba-muc2-56-phien.ics', lines.join('\r\n'), 'text/calendar;charset=utf-8');
    showToast('Đã xuất lịch .ics cho 56 phiên học!');
  }

  function exportCSV() {
    const q = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const rows = [['Ma_Phien', 'Giai_Doan', 'Thang', 'Tuan', 'Phien', 'Ngay_Du_Kien', 'Gio_KH', 'Gio_TT', 'BT_Xong', 'Trang_Thai', 'Chu_De', 'Ghi_Chu']];
    DATA.sessions.forEach(s => {
      const st = getSessionState(s);
      rows.push([s.id, s.phase, s.month, s.weekLabel, s.sessionType, getSessionDate(s), getSessionPlannedHours(s), st.actualHours, st.btDone, st.status, s.topic, st.notes]);
    });
    downloadFile('tien-do-56-phien.csv', '\uFEFF' + rows.map(r => r.map(q).join(',')).join('\n'), 'text/csv;charset=utf-8');
    showToast('Đã xuất CSV tiến độ 56 phiên học!');
  }

  function viewSettings(stats) {
    const gitSnippet = `# Tạo repository mới trên GitHub rồi đẩy toàn bộ thư mục này lên nhánh main
git init
git add .
git commit -m "Publish BA Tech Lead Roadmap (Docusaurus + shadcn/ui)"
git branch -M main
git remote add origin https://github.com/<USERNAME>/<REPO_NAME>.git
git push -u origin main`;

    const html = `
      <div class="breadcrumbs"><a href="#/">Trang chủ</a><span class="sep">/</span><span class="current">Xuất bản &amp; Sao lưu</span></div>
      <div class="page-header">
        <h1 class="page-title">Sao lưu Dữ liệu &amp; Xuất bản GitHub Pages</h1>
        <p class="page-subtitle">Gói web tĩnh không cần Node.js build step — mở trực tiếp file <code class="inline-code">index.html</code> hoặc đẩy thẳng lên GitHub Pages là chạy ngay.</p>
      </div>

      <h2 class="section-heading" id="sec-backup">Sao lưu, Khôi phục &amp; Tiện ích</h2>
      <div class="grid-2 mb-4">
        <div class="card card-pad">
          <h3 class="card-title mb-2">Xuất / Nhập JSON Backup</h3>
          <p class="text-sm text-muted" style="margin:0 0 0.85rem;">Lưu toàn bộ trạng thái 56 phiên, 84 bài tập, 7 artifacts, 10 sách &amp; cấu hình lịch học ra file JSON để đồng bộ sang thiết bị khác.</p>
          <div class="flex flex-wrap gap-2">
            <button type="button" class="btn btn-primary btn-sm" id="btn-export-json">${ICONS.download}<span>Tải JSON Backup</span></button>
            <label class="btn btn-outline btn-sm" style="cursor:pointer;">
              ${ICONS.upload}<span>Khôi phục JSON</span>
              <input type="file" id="inp-import-json" accept="application/json" style="display:none;" />
            </label>
          </div>
        </div>
        <div class="card card-pad">
          <h3 class="card-title mb-2">Xuất Lịch <code class="inline-code">.ics</code> &amp; Báo cáo CSV</h3>
          <p class="text-sm text-muted" style="margin:0 0 0.85rem;">Import 56 phiên học vào Google Calendar / Apple Calendar / Outlook theo đúng ngày bắt đầu <strong>${fmtDateVN(STATE.config.startDate)}</strong>.</p>
          <div class="flex flex-wrap gap-2">
            <button type="button" class="btn btn-outline btn-sm" id="btn-export-ics">${ICONS.calendar}<span>Xuất lịch 56 phiên (.ics)</span></button>
            <button type="button" class="btn btn-outline btn-sm" id="btn-export-csv">${ICONS.download}<span>Xuất CSV tiến độ</span></button>
          </div>
        </div>
      </div>

      <h2 class="section-heading" id="sec-ghp">Hướng dẫn xuất bản lên GitHub Pages</h2>
      <div class="admonition admonition-tip">
        <div class="admonition-icon">${ICONS.tip}</div>
        <div>
          <div class="admonition-title">Không cần build! Sẵn sàng 100%</div>
          <div>Gói zip đã đính kèm sẵn <code class="inline-code">.nojekyll</code>, <code class="inline-code">404.html</code> và đường dẫn tương đối (<code class="inline-code">assets/...</code>) nên hoạt động mượt tại cả <code class="inline-code">https://&lt;user&gt;.github.io/&lt;repo&gt;/</code> lẫn Custom Domain. Ngoài ra có sẵn workflow <code class="inline-code">.github/workflows/deploy-pages.yml</code> nếu bạn muốn dùng GitHub Actions.</div>
        </div>
      </div>

      <ol class="text-sm" style="line-height:1.8;padding-left:1.3rem;">
        <li>Giải nén file zip và tạo một repository mới (Public hoặc Private nếu có Pro) trên GitHub.</li>
        <li>Đẩy toàn bộ nội dung thư mục (đảm bảo <code class="inline-code">index.html</code> nằm ngay thư mục gốc của repo) lên nhánh <code class="inline-code">main</code>.</li>
        <li>Vào <strong>Settings → Pages</strong> → mục <strong>Build and deployment</strong> → chọn <strong>Deploy from a branch</strong> → Branch: <code class="inline-code">main</code>, Folder: <code class="inline-code">/ (root)</code> → nhấn <strong>Save</strong>.</li>
        <li>Chờ 30–60 giây và truy cập đường dẫn GitHub Pages được cấp!</li>
      </ol>

      <div class="code-block">
        <div class="code-block-head"><span>terminal • git deploy</span><button type="button" class="copy-btn" data-copy-target="git-cmd">Copy</button></div>
        <pre id="git-cmd">${esc(gitSnippet)}</pre>
      </div>

      <h2 class="section-heading" id="sec-reset">Vùng nguy hiểm</h2>
      <div class="card card-pad flex justify-between items-center flex-wrap gap-3" style="border-color:var(--danger-border);">
        <div>
          <div style="font-weight:700;">Đặt lại toàn bộ tiến độ về mặc định Excel</div>
          <div class="text-xs text-muted">Sẽ xóa toàn bộ trạng thái check, ghi chú và cấu hình đã lưu trong <code class="inline-code">localStorage</code>.</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" id="btn-reset-all">${ICONS.refresh}<span>Xóa tiến độ &amp; Reset</span></button>
      </div>

      ${renderPagination({ href: '#/books', title: "10 Sách O'Reilly" }, null)}
      ${renderFooter()}
    `;

    return {
      html,
      wide: false,
      toc: [
        { id: 'sec-backup', label: 'Sao lưu & Tiện ích' },
        { id: 'sec-ghp', label: 'Xuất bản GitHub Pages' },
        { id: 'sec-reset', label: 'Đặt lại tiến độ' },
      ],
      bind() {
        document.getElementById('btn-export-json').addEventListener('click', () => {
          const payload = { version: 1, exportedAt: new Date().toISOString(), state: STATE };
          downloadFile(`ba-techlead-backup-${new Date().toISOString().slice(0,10)}.json`, JSON.stringify(payload, null, 2), 'application/json');
          showToast('Đã tải file sao lưu JSON!');
        });
        document.getElementById('inp-import-json').addEventListener('change', e => {
          const file = e.target.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = () => {
            try {
              const obj = JSON.parse(reader.result);
              if (obj && obj.state) { STATE = { ...defaultState(), ...obj.state }; saveState(); render(); showToast('Khôi phục dữ liệu thành công!'); }
              else showToast('File JSON không đúng định dạng backup.');
            } catch (err) { showToast('Lỗi đọc file JSON.'); }
          };
          reader.readAsText(file);
        });
        document.getElementById('btn-export-ics').addEventListener('click', exportICS);
        document.getElementById('btn-export-csv').addEventListener('click', exportCSV);
        document.querySelectorAll('[data-copy-target]').forEach(btn => {
          btn.addEventListener('click', () => {
            const text = document.getElementById(btn.getAttribute('data-copy-target')).textContent;
            navigator.clipboard && navigator.clipboard.writeText(text);
            btn.textContent = 'Đã copy!';
            setTimeout(() => { btn.textContent = 'Copy'; }, 1500);
          });
        });
        document.getElementById('btn-reset-all').addEventListener('click', () => {
          if (confirm('Bạn chắc chắn muốn xóa toàn bộ tiến độ và ghi chú đã lưu để quay về trạng thái gốc của file Excel?')) {
            STATE = defaultState();
            saveState();
            render();
            showToast('Đã reset toàn bộ tiến độ.');
          }
        });
      },
    };
  }

  // =========================================================================
  // COMMAND PALETTE (Ctrl+K / Cmd+K Global Search)
  // =========================================================================
  let cmdIndex = [];
  let cmdSelected = 0;
  let cmdCurrentItems = [];

  function buildSearchIndex() {
    cmdIndex = [];
    // Pages
    [
      { group: 'Trang', title: 'Trang chủ Lộ trình', sub: 'Tổng quan & 5 giai đoạn', href: '#/' },
      { group: 'Trang', title: 'Dashboard & Cấu hình lịch học', sub: 'Đổi ngày bắt đầu, giờ học, bảng giai đoạn/tháng', href: '#/dashboard' },
      { group: 'Trang', title: 'Bảng Lộ trình 28 Tuần', sub: 'Tổng hợp toàn bộ 28 tuần', href: '#/roadmap' },
      { group: 'Trang', title: 'Kế hoạch 56 Phiên học', sub: '2 phiên/tuần + BT phiên', href: '#/sessions' },
      { group: 'Trang', title: '84 Bài tập tuần', sub: '6 mảng kiến thức • 4 cấp độ khó', href: '#/exercises' },
      { group: 'Trang', title: '7 Artifacts & Capstone', sub: 'MP-01, PM-01..04, MP-02, CAP-01', href: '#/artifacts' },
      { group: 'Trang', title: "10 Sách O'Reilly", sub: '5 Core + 5 Reference', href: '#/books' },
      { group: 'Trang', title: 'Sao lưu & Xuất bản GitHub Pages', sub: 'Backup JSON, xuất lịch .ics, CSV', href: '#/settings' },
    ].forEach(x => cmdIndex.push({ ...x, hay: `${x.title} ${x.sub}`.toLowerCase() }));

    DATA.phases.forEach(p => cmdIndex.push({ group: 'Giai đoạn', title: `${p.id}: ${p.shortTitle}`, sub: p.weekRange, href: `#/phase/${p.slug}`, hay: `${p.id} ${p.shortTitle} ${p.goal}`.toLowerCase() }));
    DATA.weeks.forEach(w => cmdIndex.push({ group: 'Tuần học', title: `${w.weekLabel}: ${w.topic}`, sub: `${w.phase} • ${w.month}`, href: `#/week/${w.weekNum}`, hay: `${w.weekLabel} ${w.topic} ${w.baFocus} ${w.archFocus} ${w.booksRaw}`.toLowerCase() }));
    DATA.artifacts.forEach(a => cmdIndex.push({ group: 'Artifact / Dự án', title: `${a.id}: ${a.title}`, sub: `${a.level} • ${a.timing}`, href: '#/artifacts', hay: `${a.id} ${a.title} ${a.tools}`.toLowerCase() }));
    DATA.books.forEach(b => cmdIndex.push({ group: "Sách O'Reilly", title: b.title, sub: `${b.type} • ${b.author}`, href: '#/books', hay: `${b.title} ${b.author} ${b.focusArea} ${b.type}`.toLowerCase() }));
    DATA.exercises.forEach(ex => cmdIndex.push({ group: 'Bài tập tuần', title: `${ex.id} (${ex.weekLabel}): ${ex.content.slice(0, 72)}`, sub: `${ex.domain} • ${ex.difficulty}`, href: `#/week/${ex.weekNum}`, hay: `${ex.id} ${ex.content} ${ex.domain}`.toLowerCase() }));
  }

  function renderCmdResults(q) {
    const resEl = document.getElementById('cmd-results');
    const query = (q || '').trim().toLowerCase();
    const matches = query ? cmdIndex.filter(it => it.hay.includes(query)).slice(0, 28) : cmdIndex.slice(0, 14);
    cmdCurrentItems = matches;
    cmdSelected = 0;

    if (!matches.length) {
      resEl.innerHTML = `<div class="empty-state" style="border:none;padding:2rem;">Không tìm thấy kết quả cho "<strong>${esc(q)}</strong>"</div>`;
      return;
    }

    const grouped = {};
    matches.forEach((m, idx) => { if (!grouped[m.group]) grouped[m.group] = []; grouped[m.group].push({ ...m, idx }); });
    resEl.innerHTML = Object.entries(grouped).map(([grp, items]) => `
      <div class="cmd-group-title">${esc(grp)}</div>
      ${items.map(it => `
        <button type="button" class="cmd-item ${it.idx===0?'selected':''}" data-cmd-idx="${it.idx}">
          <span class="cmd-item-body">
            <span class="cmd-item-title">${esc(it.title)}</span>
            <span class="cmd-item-sub">${esc(it.sub)}</span>
          </span>
          <span class="text-xs text-muted">↵</span>
        </button>
      `).join('')}
    `).join('');

    resEl.querySelectorAll('[data-cmd-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = cmdCurrentItems[Number(btn.getAttribute('data-cmd-idx'))];
        closeCmd();
        if (item) navigate(item.href);
      });
    });
  }

  function openCmd() {
    const ov = document.getElementById('cmd-modal');
    const inp = document.getElementById('cmd-input');
    ov.classList.add('open');
    inp.value = '';
    renderCmdResults('');
    setTimeout(() => inp.focus(), 20);
  }
  function closeCmd() {
    document.getElementById('cmd-modal').classList.remove('open');
  }

  // Mobile sidebar
  function openMobileSidebar() {
    document.getElementById('sidebar').classList.add('open');
    document.getElementById('sidebar-backdrop').classList.add('open');
  }
  function closeMobileSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebar-backdrop').classList.remove('open');
  }

  // Main Render Loop
  function render() {
    const route = parseRoute();
    const stats = computeStats();
    updateNavbarActive(route);
    renderSidebar(route, stats);

    const chip = document.getElementById('nav-progress-chip');
    if (chip) chip.textContent = `${stats.overallPct.toFixed(1)}% • ${stats.sessionsDone}/${stats.sessionsTotal}`;

    let view;
    switch (route.name) {
      case 'dashboard': view = viewDashboard(stats); break;
      case 'phase': view = viewPhase(route.slug, stats); break;
      case 'week': view = viewWeek(route.weekNum, stats); break;
      case 'roadmap': view = viewRoadmap(stats); break;
      case 'sessions': view = viewSessions(stats); break;
      case 'exercises': view = viewExercises(stats); break;
      case 'artifacts': view = viewArtifacts(stats); break;
      case 'books': view = viewBooks(stats); break;
      case 'settings': view = viewSettings(stats); break;
      default: view = viewHome(stats); break;
    }

    const main = document.getElementById('main-content');
    main.className = `main-content ${view.wide ? 'wide' : ''}`;
    main.innerHTML = view.html;
    renderToc(view.toc);
    if (view.bind) view.bind();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  // Boot
  function init() {
    initTheme();
    buildSearchIndex();

    document.getElementById('theme-toggle').addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme');
      applyTheme(cur === 'dark' ? 'light' : 'dark');
    });
    document.getElementById('search-trigger').addEventListener('click', openCmd);
    document.getElementById('nav-progress-chip').addEventListener('click', () => navigate('#/dashboard'));
    document.getElementById('mobile-menu-btn').addEventListener('click', openMobileSidebar);
    document.getElementById('sidebar-backdrop').addEventListener('click', closeMobileSidebar);

    // Command palette bindings
    const cmdOv = document.getElementById('cmd-modal');
    const cmdInp = document.getElementById('cmd-input');
    cmdOv.addEventListener('click', e => { if (e.target === cmdOv) closeCmd(); });
    cmdInp.addEventListener('input', e => renderCmdResults(e.target.value));
    cmdInp.addEventListener('keydown', e => {
      if (e.key === 'Escape') { closeCmd(); return; }
      if (!cmdCurrentItems.length) return;
      if (e.key === 'ArrowDown') { e.preventDefault(); cmdSelected = (cmdSelected + 1) % cmdCurrentItems.length; }
      else if (e.key === 'ArrowUp') { e.preventDefault(); cmdSelected = (cmdSelected - 1 + cmdCurrentItems.length) % cmdCurrentItems.length; }
      else if (e.key === 'Enter') { e.preventDefault(); const item = cmdCurrentItems[cmdSelected]; closeCmd(); if (item) navigate(item.href); return; }
      else return;
      document.querySelectorAll('.cmd-item').forEach((el, i) => {
        el.classList.toggle('selected', i === cmdSelected);
        if (i === cmdSelected) el.scrollIntoView({ block: 'nearest' });
      });
    });

    document.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (cmdOv.classList.contains('open')) closeCmd(); else openCmd();
      } else if (e.key === 'Escape' && cmdOv.classList.contains('open')) {
        closeCmd();
      }
    });

    window.addEventListener('hashchange', render);
    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
