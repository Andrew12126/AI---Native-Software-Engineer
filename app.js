/**
 * AI-Native SWE Career Hub — UI Controller (Complete)
 * Sử dụng createElement + textContent để đảm bảo an toàn XSS tuyệt đối.
 */

(function initCareerHubApp() {
  'use strict';

  const DATA = window.CAREER_HUB_DATA;
  const LOGIC = window.CareerHubLogic;
  const THEME_STORAGE_KEY = 'ai_native_swe_theme';
  const CHECKLIST_STORAGE_KEY = 'ai_native_swe_checklist';

  let activeComparisonFilter = 'all';
  let activeYear = 'all';
  let activePlo = 'all';
  let checkedSkillIds = loadCheckedSkills();

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === 'string') el.textContent = text;
    return el;
  }

  function clearChildren(node) {
    while (node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  function loadCheckedSkills() {
    try {
      const raw = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (_err) {
      return [];
    }
  }

  function saveCheckedSkills(ids) {
    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(ids));
    } catch (_err) {
      // Ignore storage errors in restricted environments
    }
  }

  function initTheme() {
    const root = document.documentElement;
    const toggleBtn = document.getElementById('theme-toggle');
    if (!toggleBtn) return;

    function applyTheme(theme) {
      const normalized = theme === 'dark' ? 'dark' : 'light';
      root.setAttribute('data-theme', normalized);
      toggleBtn.setAttribute('aria-pressed', String(normalized === 'dark'));
      const label = toggleBtn.querySelector('.theme-label');
      if (label) {
        label.textContent = normalized === 'dark' ? 'Chế độ sáng' : 'Chế độ tối';
      }
    }

    let savedTheme = 'light';
    try {
      savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || 'light';
    } catch (_err) {
      savedTheme = 'light';
    }
    applyTheme(savedTheme);

    toggleBtn.addEventListener('click', function onToggleTheme() {
      const nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
      } catch (_err) {
        // Ignore storage restrictions
      }
    });
  }

  function initMobileMenu() {
    const menuBtn = document.getElementById('menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    if (!menuBtn || !mobileNav) return;

    menuBtn.addEventListener('click', function onToggleMenu() {
      const isHidden = mobileNav.hasAttribute('hidden');
      if (isHidden) {
        mobileNav.removeAttribute('hidden');
        menuBtn.setAttribute('aria-expanded', 'true');
      } else {
        mobileNav.setAttribute('hidden', '');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });

    mobileNav.querySelectorAll('a').forEach(function attachLinkClose(link) {
      link.addEventListener('click', function closeMenu() {
        mobileNav.setAttribute('hidden', '');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function renderComparisonFilters() {
    const container = document.getElementById('comparison-filters');
    if (!container) return;
    clearChildren(container);

    const options = [
      { key: 'all', label: 'Tất cả' },
      { key: 'quy-trinh', label: 'Quy trình' },
      { key: 'ky-thuat', label: 'Kỹ thuật' },
      { key: 'chat-luong', label: 'Chất lượng' }
    ];

    options.forEach(function renderChip(opt) {
      const btn = createEl('button', 'chip' + (opt.key === activeComparisonFilter ? ' is-active' : ''), opt.label);
      btn.type = 'button';
      btn.addEventListener('click', function onSelectFilter() {
        activeComparisonFilter = opt.key;
        renderComparisonFilters();
        renderComparisonTable();
      });
      container.appendChild(btn);
    });
  }

  function renderComparisonTable() {
    const tbody = document.getElementById('comparison-tbody');
    if (!tbody) return;
    clearChildren(tbody);

    const filtered = LOGIC.filterComparisons(DATA.comparisons, activeComparisonFilter);
    filtered.forEach(function appendRow(row) {
      const tr = document.createElement('tr');
      tr.appendChild(createEl('td', '', row.aspect));
      tr.appendChild(createEl('td', '', row.traditional));
      tr.appendChild(createEl('td', '', row.aiNative));
      tbody.appendChild(tr);
    });
  }

  function renderTools() {
    const grid = document.getElementById('tools-grid');
    if (!grid) return;
    clearChildren(grid);

    DATA.tools.forEach(function appendTool(tool) {
      const card = createEl('article', 'card');
      card.appendChild(createEl('span', 'badge', tool.group));
      card.appendChild(createEl('h4', '', tool.name));
      card.appendChild(createEl('p', 'card-desc', tool.desc));
      grid.appendChild(card);
    });
  }

  function renderMarketSection() {
    const kpiGrid = document.getElementById('kpi-grid');
    const salaryBars = document.getElementById('salary-bars');
    const signalsList = document.getElementById('hiring-signals');

    if (kpiGrid) {
      clearChildren(kpiGrid);
      DATA.marketKpis.forEach(function appendKpi(item) {
        const card = createEl('article', 'card');
        card.appendChild(createEl('div', 'kpi-value', item.value));
        card.appendChild(createEl('div', 'kpi-label', item.label));
        card.appendChild(createEl('p', 'kpi-source', item.source));
        kpiGrid.appendChild(card);
      });
    }

    if (salaryBars) {
      clearChildren(salaryBars);
      DATA.salaryBands.forEach(function appendBar(band) {
        const wrap = createEl('div', 'bar-row');
        const head = createEl('div', 'bar-row-head');
        head.appendChild(createEl('span', '', band.label));
        head.appendChild(createEl('strong', '', band.value.toFixed(2).replace('.', ',') + ' triệu'));
        const track = createEl('div', 'bar-track');
        const fill = createEl('div', 'bar-fill');
        fill.style.width = LOGIC.calculateBarWidth(band.value, band.max) + '%';
        track.appendChild(fill);
        wrap.appendChild(head);
        wrap.appendChild(track);
        salaryBars.appendChild(wrap);
      });
    }

    if (signalsList) {
      clearChildren(signalsList);
      DATA.hiringSignals.forEach(function appendSignal(signal) {
        signalsList.appendChild(createEl('li', '', signal));
      });
    }
  }

  function renderRoadmapControls() {
    const yearTabs = document.getElementById('year-tabs');
    const ploFilters = document.getElementById('plo-filters');

    if (yearTabs) {
      clearChildren(yearTabs);
      const years = [
        { key: 'all', label: 'Cả 4 năm' },
        { key: 1, label: 'Năm 1' },
        { key: 2, label: 'Năm 2' },
        { key: 3, label: 'Năm 3' },
        { key: 4, label: 'Năm 4' }
      ];
      years.forEach(function appendYear(item) {
        const isActive = activeYear === item.key;
        const btn = createEl('button', 'tab-btn' + (isActive ? ' is-active' : ''), item.label);
        btn.type = 'button';
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', String(isActive));
        btn.addEventListener('click', function onSelectYear() {
          activeYear = item.key;
          renderRoadmapControls();
          renderRoadmapCards();
        });
        yearTabs.appendChild(btn);
      });
    }

    if (ploFilters) {
      clearChildren(ploFilters);
      const plos = ['all', 'PLO1', 'PLO2', 'PLO3', 'PLO4', 'PLO5'];
      plos.forEach(function appendPlo(plo) {
        const isActive = activePlo === plo;
        const label = plo === 'all' ? 'Tất cả PLO' : plo;
        const btn = createEl('button', 'chip' + (isActive ? ' is-active' : ''), label);
        btn.type = 'button';
        btn.addEventListener('click', function onSelectPlo() {
          activePlo = plo;
          renderRoadmapControls();
          renderRoadmapCards();
        });
        ploFilters.appendChild(btn);
      });
    }
  }

  function renderRoadmapCards() {
    const container = document.getElementById('roadmap-content');
    if (!container) return;
    clearChildren(container);

    const items = LOGIC.filterRoadmap(DATA.roadmap, activeYear, activePlo);
    if (items.length === 0) {
      container.appendChild(
        createEl('p', 'empty-state', 'Không có chặng nào khớp với tổ hợp Năm học và Trụ cột PLO đã chọn. Hãy chọn "Cả 4 năm" hoặc "Tất cả PLO".')
      );
      return;
    }

    items.forEach(function appendCard(stage) {
      const card = createEl('article', 'card');
      card.appendChild(createEl('span', 'badge', stage.yearLabel + ' · ' + stage.plo));
      card.appendChild(createEl('h3', '', stage.title));
      card.appendChild(createEl('p', 'panel-note', stage.ploLabel));

      const tagsWrap = createEl('div', 'course-tags');
      stage.courses.forEach(function appendCourse(course) {
        tagsWrap.appendChild(createEl('span', 'course-tag', course));
      });
      card.appendChild(tagsWrap);

      const outcomeP = createEl('p', 'card-desc');
      outcomeP.appendChild(createEl('strong', '', 'Đầu ra năng lực: '));
      outcomeP.appendChild(document.createTextNode(stage.outcome));
      card.appendChild(outcomeP);

      const actionP = createEl('p', 'meta-note');
      actionP.appendChild(createEl('strong', '', 'Hành động gợi ý: '));
      actionP.appendChild(document.createTextNode(stage.action));
      card.appendChild(actionP);

      container.appendChild(card);
    });
  }

  function renderSkillGaps() {
    const grid = document.getElementById('skillgap-grid');
    if (!grid) return;
    clearChildren(grid);

    DATA.skillGaps.forEach(function appendGap(gap) {
      const card = createEl('article', 'card');
      card.appendChild(createEl('span', 'badge', gap.tag));
      card.appendChild(createEl('h4', '', gap.title));
      card.appendChild(createEl('p', 'card-desc', gap.desc));
      card.appendChild(createEl('p', 'meta-note', gap.bridge));
      grid.appendChild(card);
    });
  }

  function updateChecklistSummary() {
    const progress = LOGIC.calculateChecklistProgress(DATA.checklistGroups, checkedSkillIds);
    const levelEl = document.getElementById('checklist-level');
    const summaryEl = document.getElementById('checklist-summary');
    const percentEl = document.getElementById('checklist-percent');
    const fillEl = document.getElementById('checklist-bar-fill');
    const barEl = document.getElementById('checklist-progressbar');

    if (levelEl) levelEl.textContent = progress.level;
    if (summaryEl) {
      summaryEl.textContent = 'Bạn đã hoàn thành ' + progress.completed + ' / ' + progress.total + ' kỹ năng cốt lõi.';
    }
    if (percentEl) percentEl.textContent = progress.percent + '%';
    if (fillEl) fillEl.style.width = progress.percent + '%';
    if (barEl) barEl.setAttribute('aria-valuenow', String(progress.percent));
  }

  function renderChecklist() {
    const grid = document.getElementById('checklist-grid');
    if (!grid) return;
    clearChildren(grid);

    const checkedSet = new Set(checkedSkillIds);
    DATA.checklistGroups.forEach(function appendGroup(group) {
      const card = createEl('article', 'card');
      card.appendChild(createEl('h3', 'card-title', group.title));
      const list = createEl('div', 'checklist-items');

      group.items.forEach(function appendSkill(item) {
        const isChecked = checkedSet.has(item.id);
        const label = createEl('label', 'check-item' + (isChecked ? ' is-checked' : ''));
        const input = document.createElement('input');
        input.type = 'checkbox';
        input.checked = isChecked;
        input.setAttribute('data-skill-id', item.id);

        input.addEventListener('change', function onToggleSkill() {
          if (input.checked) {
            checkedSkillIds = checkedSkillIds.concat([item.id]);
            label.classList.add('is-checked');
          } else {
            checkedSkillIds = checkedSkillIds.filter(function keepOther(id) {
              return id !== item.id;
            });
            label.classList.remove('is-checked');
          }
          saveCheckedSkills(checkedSkillIds);
          updateChecklistSummary();
        });

        label.appendChild(input);
        label.appendChild(createEl('span', '', item.text));
        list.appendChild(label);
      });

      card.appendChild(list);
      grid.appendChild(card);
    });

    updateChecklistSummary();
  }

  function initChecklistReset() {
    const resetBtn = document.getElementById('reset-checklist');
    if (!resetBtn) return;

    resetBtn.addEventListener('click', function onResetChecklist() {
      checkedSkillIds = [];
      saveCheckedSkills(checkedSkillIds);
      renderChecklist();
    });
  }

  function renderQuizQuestions() {
    const list = document.getElementById('quiz-questions');
    if (!list) return;
    clearChildren(list);

    DATA.quizQuestions.forEach(function appendQuestion(q) {
      const card = createEl('div', 'quiz-card');
      const fieldset = document.createElement('fieldset');
      fieldset.appendChild(createEl('legend', '', q.question));

      const optsWrap = createEl('div', 'quiz-options');
      q.options.forEach(function appendOption(opt) {
        const label = createEl('label', 'quiz-option');
        const radio = document.createElement('input');
        radio.type = 'radio';
        radio.name = q.id;
        radio.value = String(opt.score);
        label.appendChild(radio);
        label.appendChild(createEl('span', '', opt.label));
        optsWrap.appendChild(label);
      });

      fieldset.appendChild(optsWrap);
      card.appendChild(fieldset);
      list.appendChild(card);
    });
  }

  function initQuizEvents() {
    const form = document.getElementById('quiz-form');
    const errorBox = document.getElementById('quiz-error');
    const resultBox = document.getElementById('quiz-result');
    const resetBtn = document.getElementById('quiz-reset');
    if (!form || !errorBox || !resultBox) return;

    form.addEventListener('submit', function onSubmitQuiz(event) {
      event.preventDefault();
      const answers = {};
      DATA.quizQuestions.forEach(function collectAnswer(q) {
        const selected = form.querySelector('input[name="' + q.id + '"]:checked');
        if (selected) answers[q.id] = Number(selected.value);
      });

      const outcome = LOGIC.evaluateQuiz(DATA.quizQuestions, answers);
      if (!outcome.valid) {
        errorBox.textContent = outcome.error;
        errorBox.removeAttribute('hidden');
        resultBox.setAttribute('hidden', '');
        return;
      }

      errorBox.setAttribute('hidden', '');
      clearChildren(resultBox);
      resultBox.appendChild(createEl('span', 'result-score', 'Điểm: ' + outcome.score + ' / ' + outcome.maxScore));
      resultBox.appendChild(createEl('h3', '', outcome.tier));
      resultBox.appendChild(createEl('p', '', outcome.summary));

      const recTitle = createEl('h4', '', '3 hành động gợi ý cho học kỳ tới:');
      resultBox.appendChild(recTitle);

      const ul = createEl('ul', 'clean-list');
      outcome.recommendations.forEach(function appendRec(rec) {
        ul.appendChild(createEl('li', '', rec));
      });
      resultBox.appendChild(ul);
      resultBox.removeAttribute('hidden');
      resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function onResetQuiz() {
        form.reset();
        errorBox.setAttribute('hidden', '');
        resultBox.setAttribute('hidden', '');
        clearChildren(resultBox);
      });
    }
  }

  function renderFaqs(query) {
    const list = document.getElementById('faq-list');
    const emptyEl = document.getElementById('faq-empty');
    if (!list) return;
    clearChildren(list);

    const matched = LOGIC.filterFaqs(DATA.faqs, query);
    if (matched.length === 0) {
      if (emptyEl) emptyEl.removeAttribute('hidden');
      return;
    }

    if (emptyEl) emptyEl.setAttribute('hidden', '');
    matched.forEach(function appendFaq(item, index) {
      const details = createEl('details', 'faq-item');
      if (index === 0 && !query) details.open = true;
      details.appendChild(createEl('summary', '', item.question));
      details.appendChild(createEl('div', 'faq-answer', item.answer));
      list.appendChild(details);
    });
  }

  function initFaqSearch() {
    const searchInput = document.getElementById('faq-search');
    if (!searchInput) return;

    searchInput.addEventListener('input', function onSearchInput() {
      renderFaqs(searchInput.value);
    });
  }

  function renderReferences() {
    const list = document.getElementById('references-list');
    if (!list) return;
    clearChildren(list);

    DATA.references.forEach(function appendRef(ref) {
      const li = document.createElement('li');
      li.appendChild(document.createTextNode(ref.text + ' '));
      const a = createEl('a', '', '[Xem nguồn gốc]');
      a.href = ref.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      li.appendChild(a);
      list.appendChild(li);
    });
  }

  function renderHomeCards() {
    const grid = document.getElementById('home-cards');
    if (!grid || !Array.isArray(DATA.homeCards)) return;
    clearChildren(grid);

    const checklistProgress = LOGIC.calculateChecklistProgress(DATA.checklistGroups, checkedSkillIds);

    DATA.homeCards.forEach(function appendHomeCard(item) {
      const link = createEl('a', 'overview-card');
      const meta = LOGIC.getRouteMeta(item.route);
      link.href = meta.hash;
      link.setAttribute('data-route', item.route);

      const top = document.createElement('div');
      top.appendChild(createEl('span', 'badge', item.badge));
      top.appendChild(createEl('h3', '', item.title));
      top.appendChild(createEl('p', 'card-desc', item.desc));
      link.appendChild(top);

      const foot = createEl('div', 'overview-card-foot');
      const statusText = item.route === 'ky-nang'
        ? 'Đã đạt ' + checklistProgress.completed + '/' + checklistProgress.total + ' (' + checklistProgress.percent + '%)'
        : 'Mở trang chuyên mục';
      foot.appendChild(createEl('span', '', statusText));
      foot.appendChild(createEl('span', '', '→'));
      link.appendChild(foot);

      grid.appendChild(link);
    });
  }

  function renderPager(routeId) {
    const pager = document.getElementById('page-pager');
    const prevSlot = document.getElementById('pager-prev-slot');
    const nextSlot = document.getElementById('pager-next-slot');
    if (!pager || !prevSlot || !nextSlot) return;

    clearChildren(prevSlot);
    clearChildren(nextSlot);

    const adjacent = LOGIC.getAdjacentRoutes(routeId);
    if (adjacent.prev) {
      const prevLink = createEl('a', 'btn btn-secondary', '← Trang trước: ' + adjacent.prev.label);
      prevLink.href = adjacent.prev.hash;
      prevLink.setAttribute('data-route', adjacent.prev.id);
      prevSlot.appendChild(prevLink);
    }

    if (adjacent.next) {
      const nextLink = createEl('a', 'btn btn-primary', 'Trang tiếp theo: ' + adjacent.next.label + ' →');
      nextLink.href = adjacent.next.hash;
      nextLink.setAttribute('data-route', adjacent.next.id);
      nextSlot.appendChild(nextLink);
    }
  }

  function renderRoute(rawHash, shouldScrollTop) {
    const routeId = LOGIC.resolveRoute(rawHash);
    const meta = LOGIC.getRouteMeta(routeId);

    document.title = meta.pageTitle;

    const views = document.querySelectorAll('.page-view');
    views.forEach(function toggleView(view) {
      const isMatch = view.getAttribute('data-page') === routeId;
      if (isMatch) {
        view.removeAttribute('hidden');
        view.classList.remove('is-entering');
        // Trigger CSS keyframe restart cleanly
        void view.offsetWidth;
        view.classList.add('is-entering');
      } else {
        view.setAttribute('hidden', '');
        view.classList.remove('is-entering');
      }
    });

    const navLinks = document.querySelectorAll('.main-nav a[data-route], .mobile-nav a[data-route]');
    navLinks.forEach(function updateNavActive(link) {
      const isActive = link.getAttribute('data-route') === routeId;
      link.classList.toggle('is-active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    const breadcrumbBar = document.getElementById('page-breadcrumb');
    const breadcrumbCurrent = document.getElementById('breadcrumb-current');
    if (breadcrumbBar && breadcrumbCurrent) {
      if (routeId === 'home') {
        breadcrumbBar.setAttribute('hidden', '');
      } else {
        breadcrumbCurrent.textContent = meta.label;
        breadcrumbBar.removeAttribute('hidden');
      }
    }

    if (routeId === 'home') {
      renderHomeCards();
    }

    renderPager(routeId);

    const mobileNav = document.getElementById('mobile-nav');
    const menuBtn = document.getElementById('menu-toggle');
    if (mobileNav && menuBtn) {
      mobileNav.setAttribute('hidden', '');
      menuBtn.setAttribute('aria-expanded', 'false');
    }

    if (shouldScrollTop) {
      window.scrollTo(0, 0);
    }
  }

  function initRouter() {
    document.addEventListener('click', function onRouteLinkClick(event) {
      const target = event.target.closest('a[data-route]');
      if (!target) return;
      const routeId = target.getAttribute('data-route');
      const meta = LOGIC.getRouteMeta(routeId);
      if (window.location.hash === meta.hash || (!window.location.hash && routeId === 'home')) {
        event.preventDefault();
        renderRoute(meta.hash, true);
      }
    });

    window.addEventListener('hashchange', function onHashChange() {
      renderRoute(window.location.hash, true);
    });

    renderRoute(window.location.hash, false);
  }

  document.addEventListener('DOMContentLoaded', function boot() {
    initTheme();
    initMobileMenu();
    renderHomeCards();
    renderComparisonFilters();
    renderComparisonTable();
    renderTools();
    renderMarketSection();
    renderRoadmapControls();
    renderRoadmapCards();
    renderSkillGaps();
    renderChecklist();
    initChecklistReset();
    renderQuizQuestions();
    initQuizEvents();
    renderFaqs('');
    initFaqSearch();
    renderReferences();
    initRouter();
  });
})();
