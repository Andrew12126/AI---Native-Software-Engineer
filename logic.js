/**
 * AI-Native SWE Career Hub — Pure Business Logic (Complete)
 * Toàn bộ hàm đều thuần (pure, không mutate đầu vào) để dễ kiểm thử đơn vị (Unit Test)
 * và giải thích mạch lạc khi thuyết trình phản biện.
 */

(function attachCareerHubLogic(globalScope) {
  'use strict';

  function normalizeVietnamese(text) {
    return String(text || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .trim();
  }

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

  function evaluateQuiz(questions, answersMap) {
    if (!Array.isArray(questions) || questions.length === 0) {
      return { valid: false, error: 'Chưa có dữ liệu câu hỏi Quiz.', missingIndices: [] };
    }

    const safeAnswers = answersMap && typeof answersMap === 'object' ? answersMap : {};
    const missingIndices = [];
    let totalScore = 0;
    const maxScore = questions.length * 3;

    questions.forEach(function checkQuestion(q, idx) {
      const selected = Number(safeAnswers[q.id]);
      if (!Number.isInteger(selected) || selected < 1 || selected > 3) {
        missingIndices.push(idx + 1);
      } else {
        totalScore += selected;
      }
    });

    if (missingIndices.length > 0) {
      return {
        valid: false,
        error: 'Vui lòng chọn đáp án cho câu số: ' + missingIndices.join(', ') + ' trước khi xem kết quả.',
        missingIndices: missingIndices
      };
    }

    if (totalScore >= 13) {
      return {
        valid: true,
        score: totalScore,
        maxScore: maxScore,
        tier: 'Tư duy rất sát chuẩn AI-Native SWE',
        summary: 'Bạn hiểu đúng vai trò kỹ sư phần mềm trong kỷ nguyên AI: dùng AI để tăng tốc nhưng luôn giữ quyền kiểm soát kiến trúc, kiểm chứng nguồn và kiểm thử mã.',
        recommendations: [
          'Bắt đầu xây 1–2 dự án cá nhân có dùng TypeScript/Python type hints và đẩy đầy đủ lịch sử commit lên GitHub.',
          'Luyện viết Unit Test tự động cho dữ liệu biên ngay từ các đồ án môn học năm 1–2.',
          'Thử tích hợp một LLM API cơ bản vào ứng dụng Web và thiết lập ràng buộc JSON output.'
        ]
      };
    }

    if (totalScore >= 9) {
      return {
        valid: true,
        score: totalScore,
        maxScore: maxScore,
        tier: 'Có tiềm năng tốt — Cần rèn thói quen kiểm chứng',
        summary: 'Bạn đã nắm được bức tranh chung của nghề nhưng đôi lúc vẫn có xu hướng tin nhanh vào kết quả AI hoặc chưa ưu tiên đúng thứ tự học nền tảng.',
        recommendations: [
          'Áp dụng quy tắc "đối chiếu tối thiểu 2 nguồn gốc" mỗi khi dùng AI tra cứu số liệu hoặc thư viện mới.',
          'Củng cố chắc các học phần nền của LHU: Nhập môn lập trình, Cấu trúc dữ liệu & Giải thuật, CSDL và Git.',
          'Thực hành viết Prompt đủ 5 thành phần để kiểm soát định dạng và chất lượng câu trả lời từ AI.'
        ]
      };
    }

    return {
      valid: true,
      score: totalScore,
      maxScore: maxScore,
      tier: 'Cần điều chỉnh nhận thức sớm về vai trò AI',
      summary: 'Bạn đang có nguy cơ lệ thuộc vào AI hoặc hiểu nhầm giữa AI-Native Software Engineer và người chỉ gõ prompt / nhà nghiên cứu mô hình lõi.',
      recommendations: [
        'Đọc kỹ lại Mục 01 (So sánh nghề) và Mục 06 (FAQ) để phân biệt rõ giữa việc "nhờ AI viết hộ" và "điều phối AI có kiểm duyệt".',
        'Tự tay giải các bài tập Nhập môn lập trình trước khi nhờ AI gợi ý tối ưu hay giải thích lỗi.',
        'Xây dựng Kế hoạch học tập 4 năm (PLP) với mục tiêu rõ ràng cho học kỳ tới tại Khoa CNTT LHU.'
      ]
    };
  }

  function filterFaqs(faqs, query) {
    if (!Array.isArray(faqs)) return [];
    const normalizedQuery = normalizeVietnamese(query);
    if (!normalizedQuery) return faqs.slice();

    return faqs.filter(function matchFaq(item) {
      const hayQuestion = normalizeVietnamese(item.question);
      const hayAnswer = normalizeVietnamese(item.answer);
      return hayQuestion.includes(normalizedQuery) || hayAnswer.includes(normalizedQuery);
    });
  }

  const PAGE_ROUTES = Object.freeze([
    { id: 'home', hash: '#/', label: 'Trang chủ', pageTitle: 'AI-Native SWE Career Hub — Trang chủ' },
    { id: 'so-sanh', hash: '#/so-sanh', label: 'So sánh nghề', pageTitle: 'So sánh nghề · AI-Native SWE Career Hub' },
    { id: 'thi-truong', hash: '#/thi-truong', label: 'Thị trường', pageTitle: 'Thị trường 2025–2026 · AI-Native SWE Career Hub' },
    { id: 'lo-trinh', hash: '#/lo-trinh', label: 'Lộ trình CTĐT', pageTitle: 'Lộ trình 4 năm LHU · AI-Native SWE Career Hub' },
    { id: 'ky-nang', hash: '#/ky-nang', label: 'Kỹ năng', pageTitle: 'Checklist kỹ năng · AI-Native SWE Career Hub' },
    { id: 'quiz', hash: '#/quiz', label: 'Mini-Quiz', pageTitle: 'Mini-Quiz 5 câu · AI-Native SWE Career Hub' },
    { id: 'faq', hash: '#/faq', label: 'FAQ', pageTitle: 'Hỏi đáp (FAQ) · AI-Native SWE Career Hub' },
    { id: 'tai-lieu', hash: '#/tai-lieu', label: 'Tài liệu', pageTitle: 'Tài liệu tham khảo IEEE · AI-Native SWE Career Hub' }
  ]);

  const ROUTE_ALIASES = Object.freeze({
    '': 'home',
    'top': 'home',
    'home': 'home',
    'checklist': 'ky-nang'
  });

  function resolveRoute(rawHash) {
    const cleaned = String(rawHash || '')
      .trim()
      .replace(/^#\/?/, '')
      .replace(/\/+$/, '')
      .toLowerCase();

    if (Object.prototype.hasOwnProperty.call(ROUTE_ALIASES, cleaned)) {
      return ROUTE_ALIASES[cleaned];
    }

    const found = PAGE_ROUTES.find(function matchRoute(route) {
      return route.id === cleaned;
    });
    return found ? found.id : 'home';
  }

  function getRouteMeta(routeId) {
    const normalized = resolveRoute(routeId);
    return PAGE_ROUTES.find(function findMeta(route) {
      return route.id === normalized;
    }) || PAGE_ROUTES[0];
  }

  function getAdjacentRoutes(routeId) {
    const normalized = resolveRoute(routeId);
    const index = PAGE_ROUTES.findIndex(function findIdx(route) {
      return route.id === normalized;
    });
    if (index < 0) {
      return { prev: null, next: PAGE_ROUTES[1] || null };
    }
    return {
      prev: index > 0 ? PAGE_ROUTES[index - 1] : null,
      next: index < PAGE_ROUTES.length - 1 ? PAGE_ROUTES[index + 1] : null
    };
  }

  const CareerHubLogic = Object.freeze({
    PAGE_ROUTES: PAGE_ROUTES,
    normalizeVietnamese: normalizeVietnamese,
    filterComparisons: filterComparisons,
    calculateBarWidth: calculateBarWidth,
    filterRoadmap: filterRoadmap,
    calculateChecklistProgress: calculateChecklistProgress,
    evaluateQuiz: evaluateQuiz,
    filterFaqs: filterFaqs,
    resolveRoute: resolveRoute,
    getRouteMeta: getRouteMeta,
    getAdjacentRoutes: getAdjacentRoutes
  });

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CareerHubLogic;
  } else {
    globalScope.CareerHubLogic = CareerHubLogic;
  }
})(typeof window !== 'undefined' ? window : globalThis);
