'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const DATA = require('../data.js');
const LOGIC = require('../logic.js');

test('dataset integrity: contains verified rubric-aligned sections', () => {
  assert.ok(DATA.comparisons.length >= 5, 'Should have at least 5 comparison aspects');
  assert.equal(DATA.quizQuestions.length, 5, 'Mini-Quiz must have exactly 5 questions');
  assert.ok(DATA.faqs.length >= 5, 'FAQ should have at least 5 items');
  assert.ok(DATA.references.length >= 5, 'Must have at least 5 reliable IEEE references');

  const plos = new Set(DATA.roadmap.map((r) => r.plo));
  ['PLO1', 'PLO2', 'PLO3', 'PLO4', 'PLO5'].forEach((plo) => {
    assert.ok(plos.has(plo), `Roadmap must include ${plo}`);
  });

  const years = new Set(DATA.roadmap.map((r) => r.year));
  [1, 2, 3, 4].forEach((year) => {
    assert.ok(years.has(year), `Roadmap must cover year ${year}`);
  });
});

test('filterComparisons: filters by category and preserves immutability', () => {
  const all = LOGIC.filterComparisons(DATA.comparisons, 'all');
  assert.equal(all.length, DATA.comparisons.length);
  assert.notEqual(all, DATA.comparisons);

  const tech = LOGIC.filterComparisons(DATA.comparisons, 'ky-thuat');
  assert.ok(tech.length > 0);
  assert.ok(tech.every((item) => item.category === 'ky-thuat'));

  assert.deepEqual(LOGIC.filterComparisons(null, 'all'), []);
});

test('calculateBarWidth: handles normal, boundary, and invalid values', () => {
  assert.equal(LOGIC.calculateBarWidth(22.5, 45), 50);
  assert.equal(LOGIC.calculateBarWidth(0, 45), 0);
  assert.equal(LOGIC.calculateBarWidth(-10, 45), 0);
  assert.equal(LOGIC.calculateBarWidth(90, 45), 100);
  assert.equal(LOGIC.calculateBarWidth(10, 0), 0);
  assert.equal(LOGIC.calculateBarWidth('10', 45), 0);
});

test('filterRoadmap: filters by year, PLO, and combined criteria', () => {
  const year1 = LOGIC.filterRoadmap(DATA.roadmap, 1, 'all');
  assert.ok(year1.length > 0 && year1.every((item) => item.year === 1));

  const plo4 = LOGIC.filterRoadmap(DATA.roadmap, 'all', 'PLO4');
  assert.ok(plo4.length > 0 && plo4.every((item) => item.plo === 'PLO4'));

  const emptyCombo = LOGIC.filterRoadmap(DATA.roadmap, 1, 'PLO4');
  assert.equal(emptyCombo.length, 0);
});

test('calculateChecklistProgress: calculates counts, percentages, tiers, and ignores invalid IDs', () => {
  const zero = LOGIC.calculateChecklistProgress(DATA.checklistGroups, []);
  assert.equal(zero.completed, 0);
  assert.equal(zero.total, 12);
  assert.equal(zero.percent, 0);

  const partial = LOGIC.calculateChecklistProgress(DATA.checklistGroups, [
    'sk-1', 'sk-2', 'sk-3', 'sk-1', 'non-existent-id'
  ]);
  assert.equal(partial.completed, 3);
  assert.equal(partial.percent, 25);

  const high = LOGIC.calculateChecklistProgress(DATA.checklistGroups, [
    'sk-1', 'sk-2', 'sk-3', 'sk-4', 'sk-5', 'sk-6', 'sk-7', 'sk-8', 'sk-9', 'sk-10'
  ]);
  assert.equal(high.completed, 10);
  assert.equal(high.percent, 83);
  assert.match(high.level, /Sẵn sàng/);
});

test('evaluateQuiz: validates missing/invalid answers and scores all 3 readiness tiers', () => {
  const empty = LOGIC.evaluateQuiz(DATA.quizQuestions, {});
  assert.equal(empty.valid, false);
  assert.deepEqual(empty.missingIndices, [1, 2, 3, 4, 5]);

  const partial = LOGIC.evaluateQuiz(DATA.quizQuestions, { q1: 3, q3: 2 });
  assert.equal(partial.valid, false);
  assert.deepEqual(partial.missingIndices, [2, 4, 5]);

  const outOfRange = LOGIC.evaluateQuiz(DATA.quizQuestions, { q1: 99, q2: 3, q3: 3, q4: 3, q5: 3 });
  assert.equal(outOfRange.valid, false);
  assert.deepEqual(outOfRange.missingIndices, [1]);

  const low = LOGIC.evaluateQuiz(DATA.quizQuestions, { q1: 1, q2: 1, q3: 1, q4: 2, q5: 2 });
  assert.equal(low.valid, true);
  assert.equal(low.score, 7);
  assert.match(low.tier, /điều chỉnh/);

  const mid = LOGIC.evaluateQuiz(DATA.quizQuestions, { q1: 2, q2: 2, q3: 2, q4: 2, q5: 2 });
  assert.equal(mid.valid, true);
  assert.equal(mid.score, 10);
  assert.match(mid.tier, /tiềm năng/);

  const high = LOGIC.evaluateQuiz(DATA.quizQuestions, { q1: 3, q2: 3, q3: 3, q4: 3, q5: 3 });
  assert.equal(high.valid, true);
  assert.equal(high.score, 15);
  assert.equal(high.maxScore, 15);
  assert.equal(high.recommendations.length, 3);
});

test('filterFaqs: supports accent-insensitive Vietnamese search and empty matches', () => {
  assert.equal(LOGIC.filterFaqs(DATA.faqs, '').length, DATA.faqs.length);

  const salaryMatches = LOGIC.filterFaqs(DATA.faqs, 'luong');
  assert.ok(salaryMatches.length >= 1, 'Should match "lương" without accents');

  const noMatches = LOGIC.filterFaqs(DATA.faqs, 'xyz_khong_ton_tai_123');
  assert.equal(noMatches.length, 0);
});

test('multi-page routing: resolves hashes, aliases, metadata, and adjacent pager links', () => {
  assert.equal(LOGIC.resolveRoute(''), 'home');
  assert.equal(LOGIC.resolveRoute('#/'), 'home');
  assert.equal(LOGIC.resolveRoute('#top'), 'home');
  assert.equal(LOGIC.resolveRoute('#/so-sanh'), 'so-sanh');
  assert.equal(LOGIC.resolveRoute('#checklist'), 'ky-nang');
  assert.equal(LOGIC.resolveRoute('#/khong-ton-tai'), 'home');

  const meta = LOGIC.getRouteMeta('#/lo-trinh');
  assert.equal(meta.id, 'lo-trinh');
  assert.equal(meta.hash, '#/lo-trinh');

  const first = LOGIC.getAdjacentRoutes('home');
  assert.equal(first.prev, null);
  assert.equal(first.next.id, 'so-sanh');

  const middle = LOGIC.getAdjacentRoutes('ky-nang');
  assert.equal(middle.prev.id, 'lo-trinh');
  assert.equal(middle.next.id, 'quiz');

  const last = LOGIC.getAdjacentRoutes('tai-lieu');
  assert.equal(last.prev.id, 'faq');
  assert.equal(last.next, null);

  assert.equal(DATA.homeCards.length, 6);
  assert.equal(DATA.references.length, 8);
});
