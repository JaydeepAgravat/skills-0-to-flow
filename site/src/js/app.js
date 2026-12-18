import * as S from './schedule.js';
import * as store from './store.js';
import { renderToday, bindCards } from './today.js';
import * as P from './pages.js';
import { startTour, maybeAutoTour } from './tour.js';

let C = null;
const main = document.getElementById('main');

function route() {
  const h = location.hash.replace(/^#\/?/, '') || 'today';
  const [name, a, b] = h.split('/').map(decodeURIComponent);
  return { name, a, b };
}

function render(keepScroll = false) {
  const y = window.scrollY;
  const { name, a, b } = route();
  const today = S.todayIso();
  const view = document.createElement('div');
  view.className = 'view';
  document.querySelectorAll('.tabs a').forEach((t) => t.classList.toggle('on', t.dataset.tab === name || (name === 'skill' && t.dataset.tab === 'tree')));

  switch (name) {
    case 'today': {
      if (a && a.startsWith('tour')) {
        // sample day for the guided tour: nothing here is saved
        const start = S.addDays(S.snapToMonday(today), -14);
        const offset = { tour: 16, 'tour-day1': 0, 'tour-sunday': 20, 'tour-last': 51, 'tour-review': 170 }[a] ?? 16;
        const date = S.addDays(start, offset);
        view.innerHTML = renderToday(C, date, date, start);
        view.classList.add('demo');
        break;
      }
      const date = /^\d{4}-\d{2}-\d{2}$/.test(a || '') ? a : today;
      view.innerHTML = renderToday(C, date, today);
      bindCards(view, C, date);
      break;
    }
    case 'skill':
      view.innerHTML = P.renderSkill(C, a);
      bindCards(view, C, today);
      P.bindSkill(view, C, today);
      break;
    case 'tree':
      view.innerHTML = P.renderTree(C, C.areas[a] ? a : null);
      break;
    case 'roadmap':
      view.innerHTML = P.renderRoadmap(C, today);
      break;
    case 'tracker':
      view.innerHTML = P.renderTracker(C, today);
      P.bindTracker(view);
      break;
    case 'library':
      if (a) { main.replaceChildren(view); P.renderDoc(C, a, b, view); return; }
      view.innerHTML = P.renderLibrary(C);
      P.bindLibrary(view, C);
      break;
    case 'settings':
      view.innerHTML = P.renderSettings(C, today);
      P.bindSettings(view, today);
      break;
    default:
      location.hash = '#/today';
      return;
  }
  main.replaceChildren(view);
  if (keepScroll) window.scrollTo(0, y);
  else if (!(name === 'roadmap')) window.scrollTo(0, 0);
  if (name === 'roadmap' && !keepScroll) document.querySelector('.cycle.here')?.scrollIntoView({ block: 'center' });
}

async function boot() {
  try {
    C = await fetch('content.json').then((r) => r.json());
  } catch {
    main.innerHTML = '<p class="hero">Could not load the content. Check your connection and reload.</p>';
    return;
  }
  window.addEventListener('hashchange', () => render(false));
  store.onChange(() => render(true));
  // a new day may start while the app is open
  let last = S.todayIso();
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && S.todayIso() !== last) { last = S.todayIso(); render(false); }
  });
  render(false);
  window.startTour = () => startTour(C);
  document.addEventListener('click', (e) => { if (e.target.closest('[data-tour]')) { e.preventDefault(); startTour(C); } });
  maybeAutoTour(C);
  store.onChange(() => maybeAutoTour(C));
  if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
}

boot();
