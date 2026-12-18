// Progress lives only in this browser (localStorage). Never sent anywhere.
const KEY = 's0f.v1';
const SCHEMA = 1;

const blank = () => ({
  schema: SCHEMA,
  settings: { startDate: null, paused: null },
  days: {},        // "YYYY-MM-DD": { done: {slug: "full"|"mini"}, checkin: {slug: true} }
  scores: {},      // slug: [{date, kind: "start"|"end"|"review", value}]
  why: {},         // slug: text
  ifThen: {},      // slug: text
  status: {},      // slug: "learning"|"maintenance"|"signature"
  carry: {},       // cycleN: slug carried INTO that cycle
  refresh: [],     // slugs that slipped at review
  signature: {},   // areaId: slug
  lastBackup: null,
  tourDone: false,
  created: new Date().toISOString(),
});

let data = load();
const listeners = new Set();

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return blank();
    const d = JSON.parse(raw);
    return { ...blank(), ...d, settings: { ...blank().settings, ...d.settings } };
  } catch {
    return blank();
  }
}

export const get = () => data;

export function update(fn, silent = false) {
  fn(data);
  localStorage.setItem(KEY, JSON.stringify(data));
  if (!silent) listeners.forEach((l) => l(data));
}

export const onChange = (fn) => listeners.add(fn);

export function exportJson() {
  return JSON.stringify(data, null, 2);
}

export function importJson(text) {
  const d = JSON.parse(text);
  if (!d || typeof d !== 'object' || d.schema !== SCHEMA || !d.settings) throw new Error('This file is not a Skills 0 to Flow backup.');
  data = { ...blank(), ...d };
  localStorage.setItem(KEY, JSON.stringify(data));
  listeners.forEach((l) => l(data));
}

export function reset() {
  data = blank();
  localStorage.removeItem(KEY);
  listeners.forEach((l) => l(data));
}

// ---- small helpers on top of the data ----
export const day = (iso) => data.days[iso] || { done: {}, checkin: {} };

export function setDone(iso, slug, kind) {
  update((d) => {
    const x = (d.days[iso] ||= { done: {}, checkin: {} });
    if (kind) x.done[slug] = kind;
    else delete x.done[slug];
  });
}

export function setCheckin(iso, slug, val) {
  update((d) => {
    const x = (d.days[iso] ||= { done: {}, checkin: {} });
    if (val) x.checkin[slug] = true;
    else delete x.checkin[slug];
  });
}

export const scoresOf = (slug) => data.scores[slug] || [];
export const lastScore = (slug, kind) => {
  const s = scoresOf(slug).filter((x) => !kind || x.kind === kind);
  return s.length ? s[s.length - 1] : null;
};

export function addScore(slug, date, kind, value) {
  update((d) => {
    const list = (d.scores[slug] ||= []);
    const i = list.findIndex((x) => x.kind === kind && x.date === date);
    if (i >= 0) list[i].value = value;
    else list.push({ date, kind, value });
    list.sort((a, b) => a.date.localeCompare(b.date));
    if (kind === 'start' && !d.status[slug]) d.status[slug] = 'learning';
  });
}

export const statusOf = (slug) => data.status[slug] || 'not-started';
