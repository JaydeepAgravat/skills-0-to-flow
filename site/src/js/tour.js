// Guided tour: walks through every screen on a sample day. Nothing is saved while it runs.
import * as store from './store.js';

const FIRST_SKILL = 'emotional-awareness';

const STEPS = [
  { title: 'Welcome to Skills 0 to Flow 🌳', text: 'This app grows 144 life skills, 4 at a time, in about 1 hour a day. The full plan takes about 7 years. This tour shows you how to use it, start to finish. It uses a sample day, so nothing you see here is saved.' },

  // --- a normal day
  { route: '#/today/tour', target: '.weekstrip', title: 'Pick a day', text: 'This strip is your week. Tap a day to see it. A green dot means you practised that day. The arrows jump a week.' },
  { route: '#/today/tour', target: '.hero-card', title: 'Where you are', text: 'Your cycle, your week in it, and your growth stage: Soil → Seed → Sprout → Sapling → Tree. The ring fills as you finish today\'s cards. The tip below tells you what this stage is about.' },
  { route: '#/today/tour', target: '.slot-title', title: 'Morning and evening', text: 'Each day has 4 cards, about 15 minutes each. They are split into Morning and Evening, so it\'s 30 minutes after breakfast and 30 after dinner.' },
  { route: '#/today/tour', target: '.card .cue', title: 'When to do it', text: 'Every card is tied to something you already do, like "right after breakfast". Keeping this cue is what turns practice into a habit.' },
  { route: '#/today/tour', target: '.card .thisweek', title: 'This week\'s focus', text: 'The practice gets a little harder every few weeks. The green box shows what to focus on this week.' },
  { route: '#/today/tour', target: '.card .steps', title: 'The daily steps', text: 'Do these steps. That\'s the whole job for this skill today. Tap the skill name to open its full page.' },
  { route: '#/today/tour', target: '.card .check', title: 'Tap when done', text: 'Tap the circle when you\'ve done the card. It turns green and the card folds away so you can see what\'s left.' },
  { route: '#/today/tour', target: '.card .linkbtn', title: 'Busy day?', text: 'Do just step 1. It takes 2 minutes and keeps the habit alive. Missing one day is fine. After two misses in a row, the app nudges you to do the 2-minute version.' },
  { route: '#/today/tour', target: '.card .allweeks', title: 'The whole cycle', text: 'Open "All weeks" to see the easy start, the standard version and the harder version for this skill.' },

  // --- special days
  { route: '#/today/tour-day1', target: '.card .prompt', title: 'Day 1 of every cycle', text: 'On the first Monday of a cycle, each card asks for a score from 0 to 5, why the skill matters to you, and an "After I ___, I will ___" plan. One line each is enough.' },
  { route: '#/today/tour-sunday', target: '.card .checkin', title: 'Sundays', text: 'On Sundays each card adds one quick question to check your progress. Tick it if the answer is yes.' },
  { route: '#/today/tour-last', target: '.card .prompt', title: 'Last week of a cycle', text: 'Score yourself again. If the skill feels automatic, choose "maintain". If not, you can carry ONE skill into the next cycle as a 5th card.' },
  { route: '#/today/tour-review', target: '.today-head', title: 'Review weeks', text: 'After every 3 cycles comes a review week with no new skills. You re-score everything you\'ve grown. Anything that dropped 2 or more points goes on a refresh list, so you practise it again.' },

  // --- other screens
  { route: '#/tree', target: '.tree-svg', title: 'Your Tree of Life', text: 'All 144 skills. Roots at the bottom, fruits on top. Each area has 12 dots: Foundation on the bottom row, Master on the top. Colours show progress, and dots grow with your scores. Tap a dot to open it.' },
  { route: '#/tree', target: '.legend', title: 'What the colours mean', text: 'Grey: not started. Light green: learning. Dark green: maintaining, which means it\'s automatic. Gold: a signature skill you\'re taking to mastery.' },
  { route: `#/skill/${FIRST_SKILL}`, target: '.skill-head', title: 'A skill page', text: 'Every skill has a page: its dates, its status (you can change it here), the full practice card, a simple explanation, and your score history.' },
  { route: `#/skill/${FIRST_SKILL}`, target: '.panel a.btn', title: 'The science behind it', text: 'This opens the exact research section for this skill: the studies, the numbers and how sure scientists are.' },
  { route: '#/roadmap', target: '.cycle', title: 'The roadmap', text: 'All 36 cycles with real dates, from your start date to your finish. Your current cycle is outlined in green. Review weeks sit between every 3 cycles.' },
  { route: '#/tracker', target: '.stats', title: 'Tracker', text: 'Your streak, days practised and skills grown. Below are your scores for each cycle and a tick grid for this week.' },
  { route: '#/tracker', target: '.sig-grid', title: 'Signature skills', text: 'After the Foundation level (about 2 years in), pick one skill per area to take all the way to Bloom (flow). Get a coach or expert feedback, practise at the edge, and give it 20 to 30 extra minutes a day.' },
  { route: '#/library', target: '#lib-search', title: 'Library', text: 'Every guide and research report, readable on your phone. Search anything, like "habit" or "sleep". New here? Start with "How skills grow".' },
  { route: '#/settings', target: '.panel', title: 'Your plan', text: 'Change your start date or pause the plan when life gets busy. Resuming moves everything forward by whole weeks.' },
  { route: '#/settings', target: '.panel:nth-of-type(2)', title: 'Back up your progress', text: 'Your progress lives only in this browser. Export a backup now and then. Import it to restore, or to move to another phone.' },
  { route: '#/today', title: 'That\'s it 🌱', text: 'Each day: open Today, do your 4 cards, tap the circles. On Sundays, answer the check-ins. That\'s the whole system. You can replay this tour from the ? button at the top.' },
];

let i = 0;
let el = null;
let running = false;

export function maybeAutoTour(C) {
  const d = store.get();
  if (!running && d.settings.startDate && !d.tourDone && !location.hash.startsWith('#/library/')) startTour(C);
}

export function startTour() {
  if (running) return;
  running = true;
  i = 0;
  el = document.createElement('div');
  el.className = 'tour';
  el.innerHTML = `
    <div class="tour-spot"></div>
    <div class="tour-bubble" role="dialog" aria-modal="true" aria-labelledby="tour-title">
      <div class="tour-count"></div>
      <h3 id="tour-title"></h3>
      <p class="tour-text"></p>
      <div class="tour-actions">
        <button class="linkbtn tour-skip">Skip tour</button>
        <span>
          <button class="btn ghost small tour-back">Back</button>
          <button class="btn small tour-next">Next</button>
        </span>
      </div>
    </div>`;
  document.body.append(el);
  document.body.classList.add('touring');
  el.querySelector('.tour-next').onclick = () => go(i + 1);
  el.querySelector('.tour-back').onclick = () => go(i - 1);
  el.querySelector('.tour-skip').onclick = end;
  el.addEventListener('click', (e) => { if (e.target === el || e.target.classList.contains('tour-spot')) e.stopPropagation(); });
  document.addEventListener('keydown', onKey);
  window.addEventListener('resize', place);
  window.addEventListener('scroll', place, { passive: true });
  go(0);
}

function onKey(e) {
  if (!running) return;
  if (e.key === 'Escape') end();
  if (e.key === 'ArrowRight') go(i + 1);
  if (e.key === 'ArrowLeft') go(i - 1);
}

async function go(n) {
  if (n < 0) return;
  if (n >= STEPS.length) return end();
  i = n;
  const step = STEPS[i];
  if (step.route && location.hash !== step.route) location.hash = step.route;
  el.querySelector('.tour-count').textContent = `${i + 1} of ${STEPS.length}`;
  el.querySelector('#tour-title').textContent = step.title;
  el.querySelector('.tour-text').textContent = step.text;
  el.querySelector('.tour-back').style.visibility = i === 0 ? 'hidden' : 'visible';
  el.querySelector('.tour-next').textContent = i === STEPS.length - 1 ? 'Start growing' : 'Next';
  el.classList.add('moving');
  const target = step.target ? await waitFor(step.target) : null;
  if (target) {
    const tall = target.getBoundingClientRect().height > window.innerHeight * 0.4;
    target.scrollIntoView({ block: tall ? 'start' : 'center', behavior: 'instant' });
    if (tall) window.scrollBy(0, -70);
    await new Promise((r) => setTimeout(r, 60));
  } else window.scrollTo(0, 0);
  el.classList.remove('moving');
  place();
}

function waitFor(sel) {
  return new Promise((resolve) => {
    let tries = 0;
    const t = setInterval(() => {
      const node = document.querySelector(`#main ${sel}`) || document.querySelector(sel);
      if (node || ++tries > 30) { clearInterval(t); resolve(node); }
    }, 50);
  });
}

function place() {
  if (!running || !el) return;
  const step = STEPS[i];
  const spot = el.querySelector('.tour-spot');
  const bubble = el.querySelector('.tour-bubble');
  const node = step.target && (document.querySelector(`#main ${step.target}`) || document.querySelector(step.target));
  const vw = window.innerWidth, vh = window.innerHeight;
  if (!node) {
    spot.style.cssText = `left:${vw / 2}px;top:${vh / 2}px;width:0;height:0;`;
    bubble.style.cssText = `left:50%;top:50%;transform:translate(-50%,-50%);`;
    bubble.classList.add('center');
    return;
  }
  bubble.classList.remove('center');
  const r = node.getBoundingClientRect();
  const pad = 6;
  const top = Math.max(r.top - pad, 4), bottom = Math.min(r.bottom + pad, vh - 4);
  spot.style.cssText = `left:${r.left - pad}px;top:${top}px;width:${r.width + pad * 2}px;height:${Math.max(bottom - top, 0)}px;`;
  const bh = bubble.offsetHeight || 200;
  const w = Math.min(vw - 24, 380);
  // tall targets: show only the top part so the bubble fits below it
  if (top - 12 < bh && vh - bottom - 12 < bh) {
    const cut = Math.max(top + 60, vh - bh - 24);
    spot.style.height = `${Math.max(cut - top, 40)}px`;
    bubble.style.cssText = `left:${Math.max(12, (vw - w) / 2)}px;top:${top + Math.max(cut - top, 40) + 12}px;width:${w}px;`;
    return;
  }
  const left = Math.min(Math.max(12, r.left + r.width / 2 - w / 2), vw - w - 12);
  let y = bottom + 12;
  if (y + bh > vh - 8) y = top - bh - 12;
  if (y < 8) y = Math.max(8, vh - bh - 12);
  bubble.style.cssText = `left:${left}px;top:${y}px;width:${w}px;`;
}

function end() {
  running = false;
  document.removeEventListener('keydown', onKey);
  window.removeEventListener('resize', place);
  window.removeEventListener('scroll', place);
  document.body.classList.remove('touring');
  el?.remove();
  el = null;
  store.update((d) => { d.tourDone = true; }, true);
  location.hash = '#/today';
}
