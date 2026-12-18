import * as S from './schedule.js';
import * as store from './store.js';
import { esc, fmtDate, STATUS_LABEL, SCORE_WORD, STAGE_ICON, download, toast, scoreInput, ICON } from './util.js';

const statusClass = (slug) => 'st-' + store.statusOf(slug);

// ---------- Skill page ----------
export function renderSkill(C, slug) {
  const sk = C.skills[slug];
  if (!sk) return `<p>Skill not found. <a href="#/tree">Back to the tree</a></p>`;
  const area = C.areas[sk.area];
  const card = sk.card;
  const st = store.get().settings;
  const dates = st.startDate ? S.cycleDates(st.startDate, sk.cycle) : null;
  const scores = store.scoresOf(slug);
  const status = store.statusOf(slug);
  const sib = area.skills;
  const i = sib.indexOf(slug);
  const prev = sib[(i + 11) % 12], next = sib[(i + 1) % 12];

  const chart = scores.length ? `<div class="spark">${scores.map((s) => `
      <div class="bar" style="--h:${(s.value / 5) * 100}%" title="${s.kind} ${s.value} on ${s.date}"><span>${s.value}</span><em>${fmtDate(s.date, { year: false })}</em></div>`).join('')}</div>`
    : `<p class="muted">No scores yet. You'll score this skill on the first day of cycle ${sk.cycle}.</p>`;

  return `
  <nav class="crumbs"><a href="#/tree">Tree</a> › ${esc(area.name)}</nav>
  <section class="skill-head zone-${sk.zone}">
    <div class="eyebrow">${esc(area.name)} · ${sk.tier} · Cycle ${sk.cycle}</div>
    <h2>${esc(sk.name)}</h2>
    ${dates ? `<p class="muted">${fmtDate(dates.from)} – ${fmtDate(dates.to)}</p>` : ''}
    <label class="field inline">Status
      <select data-status="${slug}">
        ${Object.entries(STATUS_LABEL).map(([k, v]) => `<option value="${k}" ${k === status ? 'selected' : ''}>${v}</option>`).join('')}
      </select></label>
  </section>

  <section class="panel">
    <h3>Practice card</h3>
    <p class="cue">${ICON.clock}<span>${card.whenHtml}</span></p>
    <div class="steps"><h4>Every day · 15 min</h4><ol>${card.steps.map((s) => `<li>${s}</li>`).join('')}</ol></div>
    <ul class="phases">${card.phases.map((p) => `<li class="phase"><span class="wk">Weeks ${p.from}–${p.to}</span>${p.html}</li>`).join('')}</ul>
    <p><b>Sunday check:</b> ${card.check}</p>
    <p><b>Done when:</b> ${card.doneWhen}</p>
    ${card.notes.map((n) => `<div class="note">${n.label ? `<b>${esc(n.label)}:</b> ` : ''}${n.html}</div>`).join('')}
    <p class="based"><span class="badge ${card.basedOn.level === 'Tested' ? 'tested' : 'guess'}">${card.basedOn.level || 'Evidence'}</span> ${card.basedOn.html}</p>
  </section>

  <section class="panel">
    <h3>In simple words</h3>
    <p><b>What scientists found:</b> ${sk.simple.found}</p>
    <p><b>Try this:</b> ${sk.simple.tryThis}</p>
    <p><b>How sure are we:</b> ${sk.simple.sure}</p>
    <a class="btn ghost small" href="#/library/${area.report}/${sk.reportAnchor}">Read the research →</a>
  </section>

  <section class="panel">
    <h3>Your growth</h3>
    ${chart}
    <details><summary>Add a score now</summary>${scoreInput(`manual:${slug}`, null)}</details>
    <label>Why it matters to you<textarea data-text="why:${slug}" rows="2">${esc(store.get().why[slug] || '')}</textarea></label>
    <label>If-then plan<textarea data-text="ifThen:${slug}" rows="2" placeholder="After I ___, I will ___.">${esc(store.get().ifThen[slug] || '')}</textarea></label>
  </section>

  <nav class="pager"><a href="#/skill/${prev}">‹ ${esc(C.skills[prev].name)}</a><a href="#/skill/${next}">${esc(C.skills[next].name)} ›</a></nav>`;
}

export function bindSkill(root, C, today) {
  root.addEventListener('change', (e) => {
    const t = e.target;
    if (t.dataset.status) store.update((d) => {
      if (t.value === 'not-started') delete d.status[t.dataset.status];
      else d.status[t.dataset.status] = t.value;
    });
    if (t.dataset.text) {
      const [field, slug] = t.dataset.text.split(':');
      store.update((d) => { d[field][slug] = t.value.trim(); }, true);
      toast('Saved');
    }
  });
  root.addEventListener('click', (e) => {
    const b = e.target.closest('[data-score]');
    if (!b) return;
    const slug = b.dataset.score.split(':')[1];
    store.addScore(slug, today, 'review', +b.dataset.v);
    toast('Score saved');
  });
}

// ---------- Tree ----------
export function renderTree(C, filter) {
  // bands from top (fruits) to bottom (roots)
  const bands = [...C.zones].reverse();
  const W = 360, bandH = 150, top = 20;
  const xs = [62, 180, 298];
  let svg = `<svg viewBox="0 0 ${W} ${top + bandH * 4 + 10}" class="tree-svg" role="img" aria-label="Tree of Life with 144 skills">
    <defs><radialGradient id="crown" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="var(--leaf-1)"/><stop offset="1" stop-color="var(--leaf-2)"/></radialGradient></defs>
    <ellipse cx="180" cy="${top + 150}" rx="178" ry="160" fill="url(#crown)" opacity=".35"/>
    <path d="M165 ${top + 250} C160 ${top + 360} 158 ${top + 420} 140 ${top + 455} L220 ${top + 455} C202 ${top + 420} 200 ${top + 360} 195 ${top + 250} Z" fill="var(--bark)" opacity=".18"/>
    <path d="M150 ${top + 455} C110 ${top + 500} 70 ${top + 520} 30 ${top + 560} M180 ${top + 455} L180 ${top + 590} M210 ${top + 455} C250 ${top + 500} 290 ${top + 520} 330 ${top + 560}" stroke="var(--bark)" stroke-width="6" fill="none" opacity=".15" stroke-linecap="round"/>`;
  bands.forEach((z, bi) => {
    const y0 = top + bi * bandH;
    svg += `<text x="8" y="${y0 + 14}" class="band-label">${z.name.toUpperCase()}</text>`;
    z.areas.forEach((aid, ai) => {
      const a = C.areas[aid];
      const cx = xs[ai];
      svg += `<a href="#/tree/${aid}"><text x="${cx}" y="${y0 + 34}" text-anchor="middle" class="area-label">${esc(a.name)}</text></a>`;
      a.skills.forEach((slug) => {
        const sk = C.skills[slug];
        const tierRow = { Foundation: 2, Builder: 1, Master: 0 }[sk.tier];
        const col = a.skills.filter((s) => C.skills[s].tier === sk.tier).indexOf(slug);
        const x = cx - 36 + col * 24, y = y0 + 54 + tierRow * 26;
        const last = store.lastScore(slug);
        const r = 7 + (last ? last.value : 0) * 0.8;
        svg += `<a href="#/skill/${slug}"><circle cx="${x}" cy="${y}" r="${r}" class="dot ${statusClass(slug)}"><title>${esc(sk.name)} · ${sk.tier} · ${STATUS_LABEL[store.statusOf(slug)]}</title></circle></a>`;
      });
    });
  });
  svg += '</svg>';

  const counts = { 'not-started': 0, learning: 0, maintenance: 0, signature: 0 };
  Object.keys(C.skills).forEach((s) => counts[store.statusOf(s)]++);
  const legend = `<div class="legend">${Object.entries(STATUS_LABEL).map(([k, v]) => `<span><i class="dot-sm st-${k}"></i>${v} <b>${counts[k]}</b></span>`).join('')}</div>`;

  const areaList = (filter ? [filter] : C.zones.flatMap((z) => z.areas)).map((aid) => {
    const a = C.areas[aid];
    const rows = ['Foundation', 'Builder', 'Master'].map((t) => `
      <div class="tier"><h5>${t}</h5><ul class="chips">${a.skills.filter((s) => C.skills[s].tier === t).map((s) => `<li><a class="chip ${statusClass(s)}" href="#/skill/${s}">${esc(C.skills[s].name)}</a></li>`).join('')}</ul></div>`).join('');
    return `<section class="panel area zone-${a.zone}" id="area-${aid}"><h3>${esc(a.name)}</h3><p class="muted">${esc(a.blurb || '')}</p>${rows}
      ${a.dont?.length ? `<details><summary>Don't believe this</summary><ul>${a.dont.map((d) => `<li>${d}</li>`).join('')}</ul>${a.help ? `<p class="note">${a.help}</p>` : ''}</details>` : ''}
      <a class="small" href="#/library/${a.report}">Full ${esc(a.name)} research →</a></section>`;
  }).join('');

  return `<section class="tree-wrap"><h2>Your Tree of Life</h2><p class="muted">Tap any dot. Bigger dots have higher scores. Bottom row of each area is Foundation, top is Master.</p>${svg}${legend}</section>
    ${filter ? `<p><a href="#/tree">← All areas</a></p>` : ''}${areaList}`;
}

// ---------- Roadmap ----------
export function renderRoadmap(C, today) {
  const st = store.get().settings;
  const start = st.startDate;
  const pos = start ? S.position(start, today) : null;
  let html = `<h2>Roadmap</h2><p class="muted">36 cycles · 144 skills · ${S.TOTAL_WEEKS} weeks${start ? ` · finish around <b>${fmtDate(S.finishDate(start))}</b>` : ''}</p>`;
  let tier = '';
  for (const cy of C.cycles) {
    if (cy.tier !== tier) { tier = cy.tier; html += `<h3 class="tier-title">${tier} · ${cy.length}-week cycles</h3>`; }
    const d = start ? S.cycleDates(start, cy.n) : null;
    const here = pos && pos.state === 'cycle' && pos.cycle === cy.n;
    const past = pos && ((pos.state === 'cycle' && pos.cycle > cy.n) || (pos.state === 'review' && pos.afterCycle >= cy.n) || pos.state === 'finished');
    html += `<div class="cycle${here ? ' here' : ''}${past ? ' past' : ''}" id="cycle-${cy.n}">
      <div class="cyc-n">${cy.n}</div>
      <div class="cyc-body"><div class="cyc-meta">${d ? `${fmtDate(d.from, { year: false })} – ${fmtDate(d.to)}` : `Weeks ${cy.startWeek}–${cy.endWeek}`}${here ? ' · <b>you are here</b>' : ''}</div>
      <ul class="chips">${cy.skills.map((s) => `<li><a class="chip zone-${C.skills[s].zone} ${statusClass(s)}" href="#/skill/${s}"><i class="zdot"></i>${esc(C.skills[s].name)}</a></li>`).join('')}</ul></div></div>`;
    if (cy.n % 3 === 0) {
      const rw = cy.endWeek + 1;
      const hereR = pos && pos.state === 'review' && pos.afterCycle === cy.n;
      html += `<div class="cycle review-row-r${hereR ? ' here' : ''}"><div class="cyc-n">↻</div><div class="cyc-body">Review week${start ? ` · ${fmtDate(S.weekStartDate(start, rw))}` : ` · week ${rw}`}${hereR ? ' · <b>you are here</b>' : ''}</div></div>`;
    }
  }
  return html;
}

// ---------- Tracker ----------
export function renderTracker(C, today) {
  const d = store.get();
  const start = d.settings.startDate;
  const pos = start ? S.position(start, today) : null;

  // streak: consecutive days with any done, ending today or yesterday
  let streak = 0, cur = Object.keys(store.day(today).done).length ? today : S.addDays(today, -1);
  while (Object.keys(store.day(cur).done).length) { streak++; cur = S.addDays(cur, -1); }
  const totalDays = Object.values(d.days).filter((x) => Object.keys(x.done).length).length;

  // this week grid
  let grid = '';
  if (pos && pos.state === 'cycle') {
    const monday = S.addDays(today, -pos.dow);
    const cy = C.cycles[pos.cycle - 1];
    const skillsIn = [...cy.skills, ...(d.carry[pos.cycle] && !cy.skills.includes(d.carry[pos.cycle]) ? [d.carry[pos.cycle]] : [])];
    grid = `<div class="table-wrap"><table class="grid"><thead><tr><th></th>${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((x, i) => `<th class="${i === pos.dow ? 'now' : ''}">${x}</th>`).join('')}</tr></thead><tbody>
      ${skillsIn.map((s) => `<tr><th><a href="#/skill/${s}">${esc(C.skills[s].name)}</a></th>${[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const iso = S.addDays(monday, i);
        const v = store.day(iso).done[s];
        return `<td class="${v ? 'tick ' + v : ''}${iso > today ? ' future' : ''}">${v === 'full' ? '●' : v === 'mini' ? '◐' : iso > today ? '' : '·'}</td>`;
      }).join('')}</tr>`).join('')}</tbody></table></div><p class="muted small">● done · ◐ 2-minute version</p>`;
  }

  // scores per cycle
  const cyRows = C.cycles.filter((c) => c.skills.some((s) => store.scoresOf(s).length)).map((c) => `
    <div class="score-cycle"><div class="section-label">Cycle ${c.n}</div>${c.skills.map((s) => {
      const a = store.lastScore(s, 'start'), b = store.lastScore(s, 'end');
      return `<a class="score-line" href="#/skill/${s}"><i class="zdot zone-${C.skills[s].zone}"></i><span>${esc(C.skills[s].name)}</span><b>${a ? a.value : '–'} <span class="muted">→</span> ${b ? b.value : '–'}</b></a>`;
    }).join('')}</div>`).join('');

  const counts = { 'not-started': 0, learning: 0, maintenance: 0, signature: 0 };
  Object.keys(C.skills).forEach((s) => counts[store.statusOf(s)]++);

  // signature picker
  const unlocked = pos && (pos.state === 'finished' || (pos.state === 'cycle' && pos.cycle > 12) || (pos.state === 'review' && pos.afterCycle >= 12));
  const picker = C.zones.flatMap((z) => z.areas).map((aid) => {
    const a = C.areas[aid];
    return `<label class="field">${esc(a.name)}<select data-sig="${aid}"><option value="">Not chosen</option>${a.skills.map((s) => `<option value="${s}" ${d.signature[aid] === s ? 'selected' : ''}>${esc(C.skills[s].name)}</option>`).join('')}</select></label>`;
  }).join('');

  return `<h2>Tracker</h2>
    <div class="stats">
      <div class="stat"><b>${streak}</b><span>day streak</span></div>
      <div class="stat"><b>${totalDays}</b><span>days practised</span></div>
      <div class="stat"><b>${counts.maintenance + counts.signature}</b><span>skills grown</span></div>
      <div class="stat"><b>${counts.learning}</b><span>learning now</span></div>
    </div>
    <p class="muted small">A missed day is fine. Two in a row is a warning, so the Today page will suggest the 2-minute version.</p>
    ${grid ? `<section class="panel"><h3>This week</h3>${grid}</section>` : ''}
    <section class="panel"><h3>Scores by cycle</h3>${cyRows || '<p class="muted">Scores appear here once you start.</p>'}</section>
    <section class="panel"><h3>🌸 Signature skills</h3>
      <p class="muted">Pick one skill per area to take all the way to Bloom: get a coach or expert feedback, practise at the edge, and give it 20–30 extra minutes a day. ${unlocked ? '' : 'The roadmap suggests choosing after the Foundation level (cycle 12), but you can pick early.'}</p>
      <div class="sig-grid">${picker}</div></section>`;
}

export function bindTracker(root) {
  root.addEventListener('change', (e) => {
    const t = e.target;
    if (!t.dataset.sig) return;
    store.update((d) => {
      const old = d.signature[t.dataset.sig];
      if (old && d.status[old] === 'signature') d.status[old] = 'maintenance';
      if (t.value) { d.signature[t.dataset.sig] = t.value; d.status[t.value] = 'signature'; }
      else delete d.signature[t.dataset.sig];
    });
  });
}

// ---------- Library ----------
let searchIndex = null;
export function renderLibrary(C) {
  const groups = {};
  C.docs.forEach((d) => (groups[d.group] ||= []).push(d));
  return `<h2>Library</h2>
    <input type="search" id="lib-search" class="search" placeholder="Search all guides and research…" autocomplete="off">
    <div id="lib-results"></div>
    ${Object.entries(groups).map(([g, docs]) => `<h3 class="section-label">${g}</h3><ul class="doclist">${docs.map((d) => `<li><a class="row" href="#/library/${d.id}"><span class="ic">${ICON.doc}</span><span class="t">${esc(d.title)}<small>${Math.max(1, Math.round(d.size / 6000))} min read</small></span>${ICON.chevron}</a></li>`).join('')}</ul>`).join('')}`;
}

export function bindLibrary(root, C) {
  const input = root.querySelector('#lib-search');
  const out = root.querySelector('#lib-results');
  let h;
  input.addEventListener('input', () => {
    clearTimeout(h);
    h = setTimeout(async () => {
      const q = input.value.trim().toLowerCase();
      if (q.length < 3) { out.innerHTML = ''; return; }
      out.innerHTML = '<p class="muted">Searching…</p>';
      searchIndex ||= await fetch('search.json').then((r) => r.json());
      const terms = q.split(/\s+/);
      const hits = [];
      for (const s of searchIndex) {
        const hay = (s.t + ' ' + s.x).toLowerCase();
        if (!terms.every((t) => hay.includes(t))) continue;
        const score = terms.reduce((n, t) => n + (s.t.toLowerCase().includes(t) ? 5 : 0) + hay.split(t).length, 0);
        hits.push({ s, score });
      }
      hits.sort((a, b) => b.score - a.score);
      const title = (id) => C.docs.find((d) => d.id === id)?.title || id;
      out.innerHTML = hits.length ? `<ul class="results">${hits.slice(0, 30).map(({ s }) => {
        const i = s.x.toLowerCase().indexOf(terms[0]);
        const snip = s.x.slice(Math.max(0, i - 60), i + 120);
        return `<li><a href="#/library/${s.d}/${s.a}"><b>${esc(s.t)}</b><span class="muted small"> · ${esc(title(s.d))}</span></a><p class="small">…${esc(snip)}…</p></li>`;
      }).join('')}</ul>` : '<p class="muted">Nothing found.</p>';
    }, 200);
  });
}

export async function renderDoc(C, id, anchor, el) {
  const doc = C.docs.find((d) => d.id === id);
  if (!doc) { el.innerHTML = '<p>Not found.</p>'; return; }
  el.innerHTML = `<nav class="crumbs"><a href="#/library">Library</a> › ${esc(doc.title)}</nav><p class="muted">Loading…</p>`;
  const html = await fetch(`library/${id}.html`).then((r) => r.text());
  const toc = doc.toc.length > 3 ? `<details class="toc"><summary>Contents · ${doc.toc.length} sections</summary><ol>${doc.toc.map((t) => `<li><a href="#/library/${id}/${t.id}">${esc(t.text)}</a></li>`).join('')}</ol></details>` : '';
  el.innerHTML = `<nav class="crumbs"><a href="#/library">Library</a> › ${esc(doc.title)}</nav>${toc}<article class="doc">${html}</article>
    <p><a href="#/library">← Library</a> · <a href="#top" data-top>Back to top</a></p>`;
  el.querySelector('[data-top]').addEventListener('click', (e) => { e.preventDefault(); window.scrollTo(0, 0); });
  if (anchor) {
    const t = el.querySelector(`#${CSS.escape(anchor)}`);
    if (t) { t.scrollIntoView(); t.classList.add('flash'); }
  } else window.scrollTo(0, 0);
}

// ---------- Settings ----------
export function renderSettings(C, today) {
  const d = store.get();
  const st = d.settings;
  return `<h2>Settings</h2>
  <section class="panel">
    <h3>Your plan</h3>
    <label class="field">Start date (moves to that week's Monday)<input type="date" id="set-start" value="${st.startDate || ''}"></label>
    <button class="btn small" data-act="save-start">Save start date</button>
    ${st.startDate ? `<p class="muted small">Finish around ${fmtDate(S.finishDate(st.startDate))}.</p>` : ''}
    <p class="muted small">Pace: 1 hour a day (4 skills × 15 minutes).</p>
    ${st.startDate ? (st.paused
      ? `<p>Paused since ${fmtDate(st.paused.since)}.</p><button class="btn small" data-act="resume">Resume today</button>`
      : `<p class="muted small">Life happens. Pausing freezes your plan; resuming moves everything forward by whole weeks.</p><button class="btn ghost small" data-act="pause">Pause the plan</button>`) : ''}
  </section>
  <section class="panel">
    <h3>Backup</h3>
    <p class="muted">Your progress lives only in this browser. Clearing browser data erases it, and other devices don't see it. Export a backup regularly; import it to restore or move to another device.</p>
    <p class="small">Last backup: ${d.lastBackup ? fmtDate(d.lastBackup.slice(0, 10)) : 'never'}</p>
    <button class="btn small" data-act="export">Export backup</button>
    <label class="btn ghost small file">Import backup<input type="file" id="imp" accept="application/json,.json" hidden></label>
  </section>
  <section class="panel">
    <h3>Start over</h3>
    <p class="muted">Erase all progress in this browser. Type RESET to confirm.</p>
    <input id="reset-confirm" placeholder="RESET" autocomplete="off">
    <button class="btn danger small" data-act="reset">Erase everything</button>
  </section>
  <section class="panel"><h3>How to use it</h3><p class="muted">A 2-minute walk through every screen, using a sample day.</p><button class="btn small" data-tour>Take the tour</button></section>
  <section class="panel"><h3>About</h3><p class="muted small">Skills 0 to Flow · ${Object.keys(C.skills).length} skills · built ${fmtDate(C.version.slice(0, 10))}. For learning and planning, not medical, financial or therapy advice.</p></section>`;
}

export function bindSettings(root, today) {
  root.addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]');
    if (!b) return;
    const act = b.dataset.act;
    if (act === 'save-start') {
      const v = root.querySelector('#set-start').value;
      if (!v) return;
      store.update((d) => { d.settings.startDate = S.snapToMonday(v); });
      toast('Start date saved');
    } else if (act === 'pause') store.update((d) => { d.settings.paused = { since: today }; });
    else if (act === 'resume') store.update((d) => {
      const weeks = Math.ceil(Math.max(S.dayNum(today) - S.dayNum(d.settings.paused.since), 0) / 7);
      d.settings.startDate = S.addDays(d.settings.startDate, weeks * 7);
      d.settings.paused = null;
    });
    else if (act === 'export') {
      store.update((d) => { d.lastBackup = new Date().toISOString(); });
      download(`skills-progress-${today}.json`, store.exportJson());
    } else if (act === 'reset') {
      if (root.querySelector('#reset-confirm').value.trim() !== 'RESET') return toast('Type RESET first');
      store.reset();
      toast('Everything erased');
    }
  });
  root.querySelector('#imp').addEventListener('change', async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    try {
      const text = await f.text();
      if (!confirm('Replace all progress in this browser with this backup?')) return;
      store.importJson(text);
      toast('Backup restored');
    } catch (err) { alert(err.message); }
  });
}
