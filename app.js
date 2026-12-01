/**
 * AI-Native SWE Career Hub — UI Controller (Commit 2: Theme, Comparison, Market, References)
 * Sử dụng createElement + textContent để đảm bảo an toàn XSS tuyệt đối.
 */

(function initCareerHubApp() {
  'use strict';

  const DATA = window.CAREER_HUB_DATA;
  const LOGIC = window.CareerHubLogic;
  const THEME_STORAGE_KEY = 'ai_native_swe_theme';

  let activeComparisonFilter = 'all';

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
        // Ignore storage restrictions in private mode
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
    renderReferences();
  });
})();
