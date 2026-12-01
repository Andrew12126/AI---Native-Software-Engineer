/**
 * AI-Native SWE Career Hub — UI Controller (Commit 3: + Roadmap & Skill Checklist)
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

  document.addEventListener('DOMContentLoaded', function boot() {
    initTheme();
    initMobileMenu();
    renderComparisonFilters();
    renderComparisonTable();
    renderTools();
    renderMarketSection();
    renderRoadmapControls();
    renderRoadmapCards();
    renderSkillGaps();
    renderChecklist();
    initChecklistReset();
    renderReferences();
  });
})();
