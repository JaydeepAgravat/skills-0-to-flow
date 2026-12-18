import * as S from './schedule.js';
import * as store from './store.js';
import { esc, fmtDate, DAY_NAMES, STAGE_ICON, scoreInput, STATUS_LABEL, ICON, ring } from './util.js';

// ---------- one practice card ----------
export function cardHtml(C, slug, pos, date, opts = {}) {
  const sk = C.skills[slug];
  const card = sk.card;
  const area = C.areas[sk.area];
  const d = store.day(date);
  const done = d.done[slug];
  const w = opts.weekInCycle ?? pos.weekInCycle;
  const pi = S.phaseFor(card, w);
  const isSunday = pos.dow === 6;
  const startScore = store.lastScore(slug, 'start');
  const endScore = store.scoresOf(slug).find((x) => x.kind === 'end' && x.date >= (opts.cycleFrom || '0'));
  const status = store.statusOf(slug);

  const phases = card.phases.map((p, i) => `
    <li class="phase${i === pi ? ' now' : ''}"><span class="wk">Weeks ${p.from}–${p.to}${i === pi ? ' · this week' : ''}</span>${p.html}</li>`).join('');

  const notes = card.notes.map((n) => `<div class="note">${n.label ? `<b>${esc(n.label)}:</b> ` : ''}${n.html}</div>`).join('');

  // scoring at the start of the cycle (day 1, or any day in week 1 if missed)
  const needStart = !opts.carry && w === 1 && !startScore;
  const startBlock = needStart || (w === 1 && pos.dow === 0 && !opts.carry) ? `
    <div class="prompt">
      <h4>🟫 Soil: where are you now?</h4>
      <p class="muted">Score yourself 0 (never do it) to 5 (it's effortless, even flow).</p>
      ${scoreInput(`start:${slug}`, startScore?.value)}
      <label>Why does this matter to <i>you</i>?<textarea data-text="why:${slug}" rows="2" placeholder="One line is enough">${esc(store.get().why[slug] || '')}</textarea></label>
      <label>Your if-then plan<textarea data-text="ifThen:${slug}" rows="2" placeholder="After I ___, I will ___.">${esc(store.get().ifThen[slug] || '')}</textarea></label>
    </div>` : '';

  const endBlock = !opts.carry && pos.isLastWeek ? `
    <div class="prompt">
      <h4>🌳 Tree: how far did it grow?</h4>
      <p class="muted">Re-score yourself. Started at ${startScore ? startScore.value : '?'}.</p>
      ${scoreInput(`end:${slug}`, endScore?.value)}
      <div class="choice">
        <button class="btn small${status === 'maintenance' ? ' on' : ''}" data-act="maintain" data-slug="${slug}">It's automatic → maintain</button>
        ${opts.canCarry ? `<button class="btn small ghost${opts.carried === slug ? ' on' : ''}" data-act="carry" data-slug="${slug}" data-cycle="${pos.cycle + 1}">Not yet → carry into next cycle</button>` : ''}
      </div>
    </div>` : '';

  const sunday = isSunday ? `
    <label class="checkin"><input type="checkbox" data-act="checkin" data-slug="${slug}" ${d.checkin[slug] ? 'checked' : ''}>
      <span><b>Sunday check:</b> ${card.check}</span></label>` : '';

  const now = pi >= 0 ? card.phases[pi] : null;
  return `
  <article class="card zone-${sk.zone}${done ? ' is-done' : ''}" id="card-${slug}">
    <header class="card-top">
      <a class="card-title" href="#/skill/${slug}">
        <span class="eyebrow"><i class="zdot"></i>${esc(area.name)} · ${sk.tier}${opts.carry ? ' · carried over' : ''}</span>
        <h3>${esc(sk.name)}</h3>
      </a>
      <button class="check${done ? ' on ' + done : ''}" data-act="${done ? 'undo' : 'done'}" data-slug="${slug}" aria-label="${done ? 'Undo' : 'Mark done'}">${ICON.check}</button>
    </header>
    <p class="cue">${ICON.clock}<span>${card.whenHtml}</span></p>
    ${now ? `<div class="thisweek"><span class="wk">This week · weeks ${now.from}–${now.to}</span>${now.html}</div>` : ''}
    <details class="steps" ${done ? '' : 'open'}>
      <summary>Steps <span class="muted">· 15 min</span></summary>
      <ol>${card.steps.map((s) => `<li>${s}</li>`).join('')}</ol>
    </details>
    ${notes}
    ${startBlock}
    ${endBlock}
    ${sunday}
    <footer class="card-foot">
      ${done
        ? `<span class="done-label">${ICON.check} ${done === 'mini' ? '2-minute version done' : 'Done today'}</span>`
        : `<button class="linkbtn" data-act="mini" data-slug="${slug}">Busy day? Do just step 1 (2 min)</button>`}
      <details class="allweeks"><summary>All weeks</summary><ul class="phases">${phases}</ul></details>
    </footer>
  </article>`;
}

// ---------- Today screen ----------
export function renderToday(C, date, today, demoStart = null) {
  const st = demoStart ? { startDate: demoStart, paused: null } : store.get().settings;
  if (!st.startDate) return onboarding(C, today);
  if (st.paused) return `
    <section class="hero"><h2>Paused</h2>
      <p>Paused since ${fmtDate(st.paused.since)}. Your plan waits for you. When you resume, everything moves forward by whole weeks.</p>
      <button class="btn" data-act="resume">Resume today</button></section>`;

  const pos = S.position(st.startDate, date);
  const nav = weekStrip(st.startDate, date, today);

  if (pos.state === 'before') {
    const first = C.cycles[0].skills.map((s) => `<li><a href="#/skill/${s}">${esc(C.skills[s].name)}</a> <span class="muted">· ${esc(C.areas[C.skills[s].area].name)}</span></li>`).join('');
    return `${nav}<section class="hero"><h2>🌰 ${pos.daysUntil} day${pos.daysUntil > 1 ? 's' : ''} to go</h2>
      <p>Your first cycle starts on <b>${fmtDate(st.startDate)}</b>. Your first 4 skills:</p><ul class="plain">${first}</ul>
      <p class="muted">Tip: read “How skills grow” in the Library while you wait.</p></section>`;
  }
  if (pos.state === 'finished') return `${nav}<section class="hero"><h2>🌸 All 144 skills grown</h2>
    <p>You finished the whole roadmap. Keep your maintenance habits and your signature skills in flow.</p></section>`;
  if (pos.state === 'review') return nav + reviewWeek(C, pos, date);

  const cy = C.cycles[pos.cycle - 1];
  const cycleFrom = S.cycleDates(st.startDate, pos.cycle).from;
  const data = store.get();
  const carried = data.carry[pos.cycle];           // skill carried INTO this cycle
  const carriedOut = data.carry[pos.cycle + 1];     // skill this cycle carries out
  const canCarry = pos.cycle < 36 && (!carriedOut || cy.skills.includes(carriedOut));

  const list = cy.skills.map((s) => ({ slug: s, opts: { cycleFrom, canCarry, carried: carriedOut } }));
  if (carried && !cy.skills.includes(carried)) {
    const prev = C.skills[carried];
    list.push({ slug: carried, opts: { carry: true, weekInCycle: S.cycleLength(prev.cycle) } });
  }
  const bySlot = { morning: [], evening: [] };
  list.forEach((x) => bySlot[C.skills[x.slug].card.slot].push(x));

  const doneCount = list.filter((x) => store.day(date).done[x.slug]).length;
  const missed = missedTwo(st.startDate, date);
  const header = `
    <section class="hero-card">
      <div class="hero-text">
        <div class="eyebrow">${DAY_NAMES[pos.dow]} · ${fmtDate(date)}</div>
        <h2>Cycle ${pos.cycle} <span class="muted">·</span> Week ${pos.weekInCycle}<span class="of">/${pos.length}</span></h2>
        <div class="stage-row"><span class="stage">${STAGE_ICON[pos.stage]} ${pos.stage}</span><span class="muted small">${pos.tier}</span></div>
      </div>
      ${ring(doneCount, list.length)}
      ${stageTip(pos)}
    </section>`;

  const banner = missed && doneCount === 0 ? `<div class="banner warn">Two days missed in a row. Today, just do the <b>2-minute version</b> of each card. Small beats nothing.</div>` : '';
  const backup = backupNudge();

  const section = (slot, title, icon) => bySlot[slot].length ? `
    <h3 class="slot-title">${icon}<span>${title}</span><span class="muted small">${bySlot[slot].length * 15} min</span></h3>
    ${bySlot[slot].map((x) => cardHtml(C, x.slug, pos, date, x.opts)).join('')}` : '';

  return weekStrip(st.startDate, date, today) + header + banner + backup +
    section('morning', 'Morning', ICON.sun) + section('evening', 'Evening', ICON.moon) +
    maintenanceStrip(C, date) +
    (doneCount === list.length ? `<div class="banner ok">🌱 All done for today. See you tomorrow.</div>` : '');
}

function weekStrip(start, date, today) {
  const monday = S.addDays(date, -S.weekday(date));
  const letters = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const days = letters.map((l, i) => {
    const iso = S.addDays(monday, i);
    const any = Object.keys(store.day(iso).done).length > 0;
    const cls = [iso === date ? 'sel' : '', iso === today ? 'today' : '', any ? 'has' : '', iso < start ? 'pre' : ''].join(' ');
    return `<a href="#/today/${iso}" class="d ${cls}"><span>${l}</span><b>${+iso.slice(8)}</b><i></i></a>`;
  }).join('');
  return `<nav class="weekstrip">
    <a class="wk-arrow" href="#/today/${S.addDays(monday, -7)}" aria-label="Previous week">‹</a>${days}<a class="wk-arrow" href="#/today/${S.addDays(monday, 7)}" aria-label="Next week">›</a></nav>
    ${date !== today ? `<a class="back-today" href="#/today">Back to today</a>` : ''}`;
}

function stageTip(pos) {
  const tips = {
    Soil: 'Day 1: score each skill and write why it matters. Then do your first practice.',
    Seed: 'Week 1: learn the basics and lock in your if-then plan. Keep it easy.',
    Sprout: 'Practise daily. Progress comes fast now. One missed day is fine.',
    Sapling: 'Vary it: new places, new people, harder versions. A slowdown here is normal.',
    Tree: 'Last week: re-score, then decide: maintain it, or carry one skill over.',
  };
  return `<p class="tip">${tips[pos.stage]}</p>`;
}

function dayNav(date, today) {
  const prev = S.addDays(date, -1), next = S.addDays(date, 1);
  return `<nav class="daynav">
    <a href="#/today/${prev}" aria-label="Previous day">‹</a>
    ${date === today ? '<span>Today</span>' : `<a href="#/today" class="to-today">Back to today</a>`}
    <a href="#/today/${next}" aria-label="Next day">›</a></nav>`;
}

function missedTwo(start, date) {
  const d1 = S.addDays(date, -1), d2 = S.addDays(date, -2);
  if (S.dayNum(d2) < S.dayNum(start)) return false;
  const none = (iso) => Object.keys(store.day(iso).done).length === 0;
  return none(d1) && none(d2);
}

function backupNudge() {
  const d = store.get();
  const last = d.lastBackup || d.created;
  if (!last) return '';
  const days = (Date.now() - new Date(last).getTime()) / 86400000;
  const hasData = Object.keys(d.days).length > 7;
  return hasData && days > 30 ? `<div class="banner">💾 It's been a month since your last backup. <a href="#/settings">Export a backup</a> so your progress is safe.</div>` : '';
}

function maintenanceStrip(C, date) {
  const d = store.get();
  const keep = Object.keys(d.status).filter((s) => d.status[s] === 'maintenance' || d.status[s] === 'signature');
  const refresh = d.refresh.filter((s) => C.skills[s]);
  if (!keep.length && !refresh.length) return '';
  const row = (s, tag) => {
    const done = store.day(date).done[s];
    return `<li class="${done ? 'is-done' : ''}">
      <label><input type="checkbox" data-act="keep" data-slug="${s}" ${done ? 'checked' : ''}>
      <span><a href="#/skill/${s}">${esc(C.skills[s].name)}</a>${tag ? ` <span class="badge ${tag}">${tag}</span>` : ''}<br><span class="muted small">${C.skills[s].card.steps[0]}</span></span></label></li>`;
  };
  return `<details class="maint" ${refresh.length ? 'open' : ''}><summary>🌳 Keep growing · ${keep.length + refresh.length} skill${keep.length + refresh.length > 1 ? 's' : ''} <span class="muted">(step 1 only, optional)</span></summary>
    <ul class="plain">${refresh.map((s) => row(s, 'refresh')).join('')}${keep.filter((s) => !refresh.includes(s)).map((s) => row(s, d.status[s] === 'signature' ? 'signature' : '')).join('')}</ul></details>`;
}

function reviewWeek(C, pos, date) {
  const finished = C.cycles.filter((c) => c.n <= pos.afterCycle).flatMap((c) => c.skills);
  const rows = finished.map((s) => {
    const sk = C.skills[s];
    const prev = store.scoresOf(s).filter((x) => x.kind !== 'review' || x.date < S.addDays(date, -pos.dow)).pop();
    const cur = store.scoresOf(s).find((x) => x.kind === 'review' && x.date >= S.addDays(date, -pos.dow));
    return `<li class="review-row"><div><a href="#/skill/${s}">${esc(sk.name)}</a> <span class="muted small">· ${esc(C.areas[sk.area].name)} · last ${prev ? prev.value : '–'}</span></div>
      ${scoreInput(`review:${s}`, cur?.value)}</li>`;
  }).join('');
  return `<section class="today-head"><div class="eyebrow">${DAY_NAMES[pos.dow]} · ${fmtDate(date)}</div>
      <h2>↻ Review week</h2><p class="tip">No new skills this week. Re-score every skill you've grown so far. Anything that dropped 2 or more points goes on your refresh list, so you practise it again.</p></section>
    <ul class="plain review">${rows}</ul>${maintenanceStrip(C, date)}`;
}

function onboarding(C, today) {
  const def = S.nextMonday(today) === today ? today : S.nextMonday(today);
  return `<section class="hero onboard">
    <div class="big">🌳</div>
    <h2>Skills 0 to Flow</h2>
    <p>144 life skills, 4 at a time, about 1 hour a day. Each day this page tells you exactly what to do.</p>
    <label class="field">When do you start?<input type="date" id="start-date" value="${def}"></label>
    <p class="muted small">Your start moves to the Monday of that week, so every week ends with a Sunday check-in.</p>
    <button class="btn" data-act="start">Plant the seed</button>
    <p><a href="#" data-tour class="small">Or take the 2-minute tour first</a></p>
    <p class="muted small">Your progress stays only in this browser. Export a backup from Settings now and then.</p>
  </section>`;
}

// ---------- event handling for the Today screen and cards ----------
export function bindCards(root, C, date, rerender) {
  root.addEventListener('click', (e) => {
    const b = e.target.closest('[data-act],[data-score]');
    if (!b) return;
    if (b.dataset.score) {
      const [kind, slug] = b.dataset.score.split(':');
      const v = +b.dataset.v;
      store.addScore(slug, date, kind, v);
      if (kind === 'review') {
        const prevs = store.scoresOf(slug).filter((x) => x.date < date);
        const before = prevs.length ? prevs[prevs.length - 1].value : null;
        store.update((d) => {
          d.refresh = d.refresh.filter((x) => x !== slug);
          if (before !== null && before - v >= 2) d.refresh.push(slug);
        });
      }
      return;
    }
    const { act, slug } = b.dataset;
    if (act === 'done' || act === 'mini') store.setDone(date, slug, act === 'done' ? 'full' : 'mini');
    else if (act === 'undo') store.setDone(date, slug, null);
    else if (act === 'maintain') store.update((d) => {
      d.status[slug] = d.status[slug] === 'signature' ? 'signature' : 'maintenance';
      for (const k in d.carry) if (d.carry[k] === slug) delete d.carry[k];
    });
    else if (act === 'carry') store.update((d) => {
      const n = +b.dataset.cycle;
      d.carry[n] = d.carry[n] === slug ? undefined : slug;
      if (!d.carry[n]) delete d.carry[n];
      d.status[slug] = 'learning';
    });
    else if (act === 'start') {
      const v = root.querySelector('#start-date').value;
      if (!v) return;
      store.update((d) => { d.settings.startDate = S.snapToMonday(v); });
    } else if (act === 'resume') {
      store.update((d) => {
        const days = S.dayNum(date) - S.dayNum(d.settings.paused.since);
        const weeks = Math.ceil(Math.max(days, 0) / 7);
        d.settings.startDate = S.addDays(d.settings.startDate, weeks * 7);
        d.settings.paused = null;
      });
    }
  });
  root.addEventListener('change', (e) => {
    const t = e.target;
    if (t.dataset.act === 'checkin') store.setCheckin(date, t.dataset.slug, t.checked);
    if (t.dataset.act === 'keep') store.setDone(date, t.dataset.slug, t.checked ? 'full' : null);
    if (t.dataset.text) {
      const [field, slug] = t.dataset.text.split(':');
      store.update((d) => { d[field][slug] = t.value.trim(); }, true);
    }
  });
}

export { STATUS_LABEL };
