/**
 * AI-Native SWE Career Hub — Pure Business Logic (Commit 3: Roadmap & Checklist)
 * Toàn bộ hàm đều thuần (pure, không mutate đầu vào) để đảm bảo dễ kiểm thử và bảo trì.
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

  function filterRoadmap(items, year, plo) {
    if (!Array.isArray(items)) return [];
    return items.filter(function matchRoadmap(item) {
      const matchYear = year === 'all' || year == null || Number(item.year) === Number(year);
      const matchPlo = !plo || plo === 'all' || item.plo === plo;
      return matchYear && matchPlo;
    });
  }

  function calculateChecklistProgress(groups, checkedIds) {
    if (!Array.isArray(groups)) {
      return { completed: 0, total: 0, percent: 0, level: 'Mức khởi đầu' };
    }
    const validIds = new Set();
    groups.forEach(function collectIds(group) {
      if (Array.isArray(group.items)) {
        group.items.forEach(function addItem(item) {
          validIds.add(item.id);
        });
      }
    });

    const checkedSet = new Set(Array.isArray(checkedIds) ? checkedIds : []);
    let completed = 0;
    validIds.forEach(function countChecked(id) {
      if (checkedSet.has(id)) completed += 1;
    });

    const total = validIds.size;
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

    let level = 'Mức khởi đầu — Tập trung xây nền tảng năm 1';
    if (percent >= 80) {
      level = 'Sẵn sàng ứng tuyển Intern / Junior AI-Native SWE';
    } else if (percent >= 50) {
      level = 'Đang tăng tốc — Hoàn thiện kiểm thử & dự án thực tế';
    } else if (percent >= 25) {
      level = 'Đang hình thành nền tảng — Duy trì luyện Git & lập trình';
    }

    return {
      completed: completed,
      total: total,
      percent: percent,
      level: level
    };
  }

  const CareerHubLogic = Object.freeze({
    filterComparisons: filterComparisons,
    calculateBarWidth: calculateBarWidth,
    filterRoadmap: filterRoadmap,
    calculateChecklistProgress: calculateChecklistProgress
  });

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CareerHubLogic;
  } else {
    globalScope.CareerHubLogic = CareerHubLogic;
  }
})(typeof window !== 'undefined' ? window : globalThis);
