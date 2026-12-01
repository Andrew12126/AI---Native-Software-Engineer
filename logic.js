/**
 * AI-Native SWE Career Hub — Pure Business Logic (Commit 2 base)
 * Tách riêng hàm thuần (pure functions, immutable) để dễ kiểm thử đơn vị (Unit Test)
 * và giải thích mạch lạc khi thuyết trình phản biện.
 */

(function attachCareerHubLogic(globalScope) {
  'use strict';

  function filterComparisons(items, category) {
    if (!Array.isArray(items)) return [];
    if (!category || category === 'all') return items.slice();
    return items.filter(function matchCategory(item) {
      return item.category === category;
    });
  }

  function calculateBarWidth(value, maxValue) {
    if (typeof value !== 'number' || typeof maxValue !== 'number' || maxValue <= 0) {
      return 0;
    }
    const clamped = Math.max(0, Math.min(value, maxValue));
    return Math.round((clamped / maxValue) * 100);
  }

  const CareerHubLogic = Object.freeze({
    filterComparisons: filterComparisons,
    calculateBarWidth: calculateBarWidth
  });

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CareerHubLogic;
  } else {
    globalScope.CareerHubLogic = CareerHubLogic;
  }
})(typeof window !== 'undefined' ? window : globalThis);
