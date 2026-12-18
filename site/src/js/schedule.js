// Pure date and cycle math. No DOM, no storage: easy to test.

export const CYCLES = 36;
export const cycleLength = (c) => (c <= 12 ? 8 : c <= 24 ? 10 : 12);
export const tierOf = (c) => (c <= 12 ? 'Foundation' : c <= 24 ? 'Builder' : 'Master');

// first program week of cycle c (1-based). A review week follows every 3rd cycle.
export function startWeek(c) {
  let w = 1;
  for (let i = 1; i < c; i++) w += cycleLength(i);
  return w + Math.floor((c - 1) / 3);
}
export const endWeek = (c) => startWeek(c) + cycleLength(c) - 1;
export const hasReviewAfter = (c) => c % 3 === 0;
export const TOTAL_WEEKS = endWeek(CYCLES) + 1; // includes final review week = 372

// ---- calendar days (local dates as integers, immune to DST) ----
export function dayNum(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return Math.round(Date.UTC(y, m - 1, d) / 86400000);
}
export function isoOf(n) {
  const dt = new Date(n * 86400000);
  return dt.toISOString().slice(0, 10);
}
export function todayIso(now = new Date()) {
  const y = now.getFullYear(), m = String(now.getMonth() + 1).padStart(2, '0'), d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
export const addDays = (iso, k) => isoOf(dayNum(iso) + k);
// 0 = Monday ... 6 = Sunday
export const weekday = (iso) => (((dayNum(iso) + 3) % 7) + 7) % 7;
export const snapToMonday = (iso) => addDays(iso, -weekday(iso));
export const nextMonday = (iso) => (weekday(iso) === 0 ? iso : addDays(iso, 7 - weekday(iso)));

// Monday of a program week
export const weekStartDate = (start, week) => addDays(start, (week - 1) * 7);

// growth stage inside a cycle
export function stageOf(weekInCycle, len, dow) {
  if (weekInCycle === 1 && dow === 0) return 'Soil';
  if (weekInCycle === 1) return 'Seed';
  if (weekInCycle === len) return 'Tree';
  const sproutEnd = { 8: 4, 10: 5, 12: 6 }[len];
  return weekInCycle <= sproutEnd ? 'Sprout' : 'Sapling';
}

// where you are on a given date
export function position(start, date) {
  const diff = dayNum(date) - dayNum(start);
  if (diff < 0) return { state: 'before', daysUntil: -diff };
  const week = Math.floor(diff / 7) + 1;
  const dow = diff % 7;
  const base = { week, dow, dayIndex: diff };
  if (week > TOTAL_WEEKS) return { ...base, state: 'finished' };
  for (let c = 1; c <= CYCLES; c++) {
    const s = startWeek(c), len = cycleLength(c);
    if (week >= s && week < s + len) {
      const weekInCycle = week - s + 1;
      return { ...base, state: 'cycle', cycle: c, tier: tierOf(c), length: len, weekInCycle, stage: stageOf(weekInCycle, len, dow), isFirstDay: weekInCycle === 1 && dow === 0, isLastWeek: weekInCycle === len };
    }
    if (hasReviewAfter(c) && week === s + len) return { ...base, state: 'review', afterCycle: c };
  }
  return { ...base, state: 'finished' };
}

export function cycleDates(start, c) {
  return { from: weekStartDate(start, startWeek(c)), to: addDays(weekStartDate(start, endWeek(c)), 6) };
}
export const finishDate = (start) => addDays(weekStartDate(start, TOTAL_WEEKS), 6);

// phase line of a card for a given week in its cycle
export function phaseFor(card, weekInCycle) {
  return card.phases.findIndex((p) => weekInCycle >= p.from && weekInCycle <= p.to);
}
