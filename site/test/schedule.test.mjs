import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import * as S from '../src/js/schedule.js';

const start = '2026-12-21'; // a Monday
const at = (days) => S.position(start, S.addDays(start, days));

test('weekday and Monday snapping', () => {
  assert.equal(S.weekday('2026-12-21'), 0);
  assert.equal(S.weekday('2026-12-27'), 6);
  assert.equal(S.snapToMonday('2026-12-24'), '2026-12-21');
  assert.equal(S.nextMonday('2026-12-18'), '2026-12-21');
  assert.equal(S.addDays('2027-03-27', 2), '2027-03-29'); // across DST
});

test('cycle start weeks follow the roadmap', () => {
  assert.equal(S.startWeek(1), 1);
  assert.equal(S.startWeek(4), 26);
  assert.equal(S.startWeek(13), 101);
  assert.equal(S.startWeek(25), 225);
  assert.equal(S.startWeek(36), 360);
  assert.equal(S.TOTAL_WEEKS, 372);
});

test('positions on key days', () => {
  assert.equal(S.position(start, '2026-12-20').state, 'before');
  let p = at(0);
  assert.deepEqual([p.state, p.cycle, p.weekInCycle, p.dow, p.stage, p.isFirstDay], ['cycle', 1, 1, 0, 'Soil', true]);
  p = at(6);
  assert.deepEqual([p.dow, p.stage], [6, 'Seed']);
  p = at(7 * 7);
  assert.deepEqual([p.cycle, p.weekInCycle, p.stage, p.isLastWeek], [1, 8, 'Tree', true]);
  p = at(168);
  assert.deepEqual([p.state, p.afterCycle], ['review', 3]);
  p = at(175);
  assert.deepEqual([p.cycle, p.weekInCycle], [4, 1]);
  p = at(700);
  assert.deepEqual([p.cycle, p.weekInCycle, p.length, p.tier], [13, 1, 10, 'Builder']);
  p = at(1568);
  assert.deepEqual([p.cycle, p.length, p.tier], [25, 12, 'Master']);
  p = at(2597);
  assert.deepEqual([p.state, p.afterCycle], ['review', 36]);
  assert.equal(at(2604).state, 'finished');
});

test('stages stretch with cycle length', () => {
  assert.equal(S.stageOf(4, 8, 2), 'Sprout');
  assert.equal(S.stageOf(5, 8, 2), 'Sapling');
  assert.equal(S.stageOf(5, 10, 2), 'Sprout');
  assert.equal(S.stageOf(6, 12, 2), 'Sprout');
  assert.equal(S.stageOf(11, 12, 2), 'Sapling');
  assert.equal(S.stageOf(12, 12, 2), 'Tree');
});

test('formula matches built content', { skip: !existsSync(new URL('../../dist/content.json', import.meta.url)) }, () => {
  const c = JSON.parse(readFileSync(new URL('../../dist/content.json', import.meta.url)));
  for (const cy of c.cycles) {
    assert.equal(S.startWeek(cy.n), cy.startWeek, `cycle ${cy.n}`);
    assert.equal(S.cycleLength(cy.n), cy.length);
    for (const slug of cy.skills) {
      const card = c.skills[slug].card;
      for (let w = 1; w <= cy.length; w++) assert.notEqual(S.phaseFor(card, w), -1, `${slug} week ${w}`);
    }
  }
  assert.deepEqual(c.reviewWeeks, [25, 50, 75, 100, 131, 162, 193, 224, 261, 298, 335, 372]);
});
