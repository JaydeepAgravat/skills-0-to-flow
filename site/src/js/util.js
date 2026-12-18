export const esc = (s = '') =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
export const DAY_NAMES = DAYS;

export function fmtDate(iso, opts = {}) {
  const [y, m, d] = iso.split('-').map(Number);
  const s = `${d} ${MONTHS[m - 1]}`;
  return opts.year === false ? s : `${s} ${y}`;
}

export const STAGES = ['Soil', 'Seed', 'Sprout', 'Sapling', 'Tree', 'Bloom'];
export const STAGE_ICON = { Soil: '🟫', Seed: '🌰', Sprout: '🌱', Sapling: '🌿', Tree: '🌳', Bloom: '🌸' };
export const SCORE_WORD = ['Soil', 'Seed', 'Sprout', 'Sapling', 'Tree', 'Bloom'];

export const STATUS_LABEL = {
  'not-started': 'Not started',
  learning: 'Learning',
  maintenance: 'Maintaining',
  signature: 'Signature',
};

export function $(sel, root = document) { return root.querySelector(sel); }
export function $$(sel, root = document) { return [...root.querySelectorAll(sel)]; }

export function toast(msg) {
  let t = $('#toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; document.body.append(t); }
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._h);
  t._h = setTimeout(() => t.classList.remove('show'), 2200);
}

export function download(name, text) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

// 0-5 score picker
export function scoreInput(name, value) {
  return `<div class="score" role="radiogroup" aria-label="Score 0 to 5">${[0, 1, 2, 3, 4, 5]
    .map((v) => `<button type="button" class="score-btn${value === v ? ' on' : ''}" data-score="${name}" data-v="${v}" title="${SCORE_WORD[v]}">${v}</button>`)
    .join('')}</div>`;
}
