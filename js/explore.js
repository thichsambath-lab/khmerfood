/**
 * explore.js — Explore Food Page Controller
 * Handles live search, category/province/recipe filters, sorting, and automatic infinite scroll.
 */

import { loadDataset, localize, cleanCategoryLabel } from './data.js';
import { initChrome, applyTranslations, renderDishCardHtml, bindSaveButtons, getLang, escapeHtml, UI_TEXT } from './common.js';

const PAGE_SIZE = 24;

const COPY = {
  en: {
    eyebrow: 'Food Directory',
    title: 'Explore Cambodian Food',
    lead: 'Browse all 107 documented Khmer dishes. Filter by category, province, or recipe availability — scroll down to load more automatically.',
    allCategories: 'All Categories',
    filtersTitle: 'Filters',
    provinceLabel: 'Province',
    anyProvince: 'All provinces',
    recipeOnly: 'Has complete recipe only',
    photoOnly: 'Has photo only',
    clearFilters: 'Clear filters',
    sortLabel: 'Sort by',
    sortName: 'Name (A–Z)',
    sortRecipe: 'Recipes first',
    emptyTitle: 'No dishes match your filters',
    emptyText: 'Try clearing a filter or searching with another Khmer or English word.',
  },
  km: {
    eyebrow: 'បញ្ជីម្ហូប',
    title: 'ស្វែងរកម្ហូបខ្មែរ',
    lead: 'រុករកម្ហូបខ្មែរទាំង ១០៧ មុខ។ ត្រងតាមប្រភេទ ខេត្ត ឬម្ហូបដែលមានរូបមន្ត — អូសចុះក្រោមដើម្បីបង្ហាញបន្ថែមដោយស្វ័យប្រវត្តិ។',
    allCategories: 'គ្រប់ប្រភេទ',
    filtersTitle: 'តម្រង',
    provinceLabel: 'រាជធានី-ខេត្ត',
    anyProvince: 'គ្រប់ខេត្ត',
    recipeOnly: 'តែម្ហូបដែលមានរូបមន្ត',
    photoOnly: 'តែម្ហូបដែលមានរូបភាព',
    clearFilters: 'សម្អាតតម្រង',
    sortLabel: 'តម្រៀបតាម',
    sortName: 'ឈ្មោះ (A–Z)',
    sortRecipe: 'មានរូបមន្តមុន',
    emptyTitle: 'រកមិនឃើញម្ហូបដែលត្រូវគ្នាទេ',
    emptyText: 'សូមសម្អាតតម្រង ឬសាកល្បងស្វែងរកពាក្យផ្សេង។',
  },
};

const params = new URLSearchParams(window.location.search);
const state = {
  q: params.get('q') || '',
  category: params.get('category') || '',
  province: params.get('province') || '',
  recipeOnly: params.get('recipe') === '1',
  photoOnly: false,
  sort: params.get('sort') || 'name',
  visible: PAGE_SIZE,
};

let observer = null;

function filterDishes(dataset, lang) {
  const q = state.q.trim().toLowerCase();
  const selectedCat = dataset.categories.find((c) => c.slug === state.category);
  const selectedProv = dataset.provinces.find((p) => p.slug === state.province);

  const list = dataset.dishes.filter((d) => {
    if (selectedCat && !(d.categoryIds || []).includes(selectedCat.id)) return false;
    if (selectedProv && !(d.provinceIds || []).includes(selectedProv.id)) return false;
    if (state.recipeOnly && !(d.recipeIds && d.recipeIds.length)) return false;
    if (state.photoOnly && !(d.mediaIds && d.mediaIds.length)) return false;
    if (q) {
      const hay = [
        d.name?.en,
        d.name?.km,
        d.description?.en,
        d.description?.km,
        ...(d.aliases || []),
        ...(d.transliterations || []),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (state.sort === 'recipe') {
    list.sort((a, b) => (b.recipeIds?.length || 0) - (a.recipeIds?.length || 0) || localize(a.name, lang).localeCompare(localize(b.name, lang)));
  } else {
    list.sort((a, b) => localize(a.name, lang).localeCompare(localize(b.name, lang)));
  }
  return list;
}

function syncUrl() {
  const next = new URLSearchParams();
  if (state.q.trim()) next.set('q', state.q.trim());
  if (state.category) next.set('category', state.category);
  if (state.province) next.set('province', state.province);
  if (state.recipeOnly) next.set('recipe', '1');
  if (state.sort !== 'name') next.set('sort', state.sort);
  const qs = next.toString();
  window.history.replaceState(null, '', qs ? `?${qs}` : window.location.pathname);
}

function renderResults(dataset) {
  const lang = getLang();
  const c = COPY[lang];
  const t = UI_TEXT[lang];
  const filtered = filterDishes(dataset, lang);
  const shown = filtered.slice(0, state.visible);

  document.getElementById('results-count').textContent = t.dishesCount(filtered.length);
  const container = document.getElementById('results-area');

  if (!filtered.length) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>${escapeHtml(c.emptyTitle)}</h3>
        <p>${escapeHtml(c.emptyText)}</p>
        <div class="empty-actions">
          <button type="button" class="btn btn-primary" id="empty-clear-btn">${escapeHtml(c.clearFilters)}</button>
        </div>
      </div>
    `;
    container.querySelector('#empty-clear-btn')?.addEventListener('click', () => resetFilters(dataset));
    return;
  }

  container.innerHTML = `
    <ul class="dish-grid">
      ${shown.map((d) => renderDishCardHtml(dataset, d, lang)).join('')}
    </ul>
    <div class="load-more-wrap">
      <div id="load-more-sentinel" class="sentinel" aria-hidden="true"></div>
      <p class="muted-text">${escapeHtml(t.showing(shown.length, filtered.length))}</p>
      ${
        shown.length < filtered.length
          ? `<button type="button" class="btn btn-secondary" id="show-more-btn">${escapeHtml(t.showMore)}</button>`
          : ''
      }
    </div>
  `;

  bindSaveButtons(container);

  document.getElementById('show-more-btn')?.addEventListener('click', () => {
    state.visible = Math.min(state.visible + PAGE_SIZE, filtered.length);
    renderResults(dataset);
  });

  // Automatically load the next 24 dishes as the visitor scrolls near the bottom
  if (observer) observer.disconnect();
  const sentinel = document.getElementById('load-more-sentinel');
  if (sentinel && shown.length < filtered.length && typeof IntersectionObserver !== 'undefined') {
    observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          state.visible = Math.min(state.visible + PAGE_SIZE, filtered.length);
          renderResults(dataset);
        }
      },
      { rootMargin: '400px 0px' },
    );
    observer.observe(sentinel);
  }
}

function renderFilterControls(dataset) {
  const lang = getLang();
  const c = COPY[lang];
  const t = UI_TEXT[lang];
  applyTranslations(COPY);

  // Sync form values
  const searchInput = document.getElementById('explore-search-input');
  searchInput.value = state.q;
  searchInput.placeholder = t.searchPlaceholder;
  document.getElementById('filter-recipe-only').checked = state.recipeOnly;
  document.getElementById('filter-photo-only').checked = state.photoOnly;
  document.getElementById('sort-select').value = state.sort;

  // Populate category chips
  const chipBar = document.getElementById('category-chip-bar');
  chipBar.innerHTML = `
    <button type="button" class="chip" data-cat="" aria-pressed="${!state.category}">
      ${escapeHtml(c.allCategories)} <span class="chip-count">${dataset.dishes.length}</span>
    </button>
    ${dataset.topCategories
      .map((cat) => {
        const count = dataset.dishes.filter((d) => (d.categoryIds || []).includes(cat.id)).length;
        return `<button type="button" class="chip" data-cat="${escapeHtml(cat.slug)}" aria-pressed="${state.category === cat.slug}">${escapeHtml(cleanCategoryLabel(localize(cat.name, lang)))} <span class="chip-count">${count}</span></button>`;
      })
      .join('')}
  `;
  chipBar.querySelectorAll('[data-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const slug = btn.getAttribute('data-cat');
      state.category = state.category === slug ? '' : slug;
      state.visible = PAGE_SIZE;
      syncUrl();
      chipBar.querySelectorAll('[data-cat]').forEach((b) => {
        b.setAttribute('aria-pressed', String(b.getAttribute('data-cat') === state.category));
      });
      renderResults(dataset);
    });
  });

  // Populate province dropdown
  const provSelect = document.getElementById('filter-province');
  provSelect.innerHTML = `
    <option value="">${escapeHtml(c.anyProvince)}</option>
    ${dataset.provinces
      .map((p) => {
        const count = (dataset.dishesByProvinceId.get(p.id) || []).length;
        return `<option value="${escapeHtml(p.slug)}" ${state.province === p.slug ? 'selected' : ''}>${escapeHtml(localize(p.name, lang))} (${count})</option>`;
      })
      .join('')}
  `;

  renderResults(dataset);
}

function resetFilters(dataset) {
  state.q = '';
  state.category = '';
  state.province = '';
  state.recipeOnly = false;
  state.photoOnly = false;
  state.visible = PAGE_SIZE;
  syncUrl();
  renderFilterControls(dataset);
}

function bindEvents(dataset) {
  const searchInput = document.getElementById('explore-search-input');
  document.getElementById('explore-search-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    state.q = searchInput.value;
    state.visible = PAGE_SIZE;
    syncUrl();
    renderResults(dataset);
  });
  searchInput?.addEventListener('input', () => {
    state.q = searchInput.value;
    state.visible = PAGE_SIZE;
    syncUrl();
    renderResults(dataset);
  });

  document.getElementById('filter-province')?.addEventListener('change', (e) => {
    state.province = e.target.value;
    state.visible = PAGE_SIZE;
    syncUrl();
    renderResults(dataset);
  });

  document.getElementById('filter-recipe-only')?.addEventListener('change', (e) => {
    state.recipeOnly = e.target.checked;
    state.visible = PAGE_SIZE;
    syncUrl();
    renderResults(dataset);
  });

  document.getElementById('filter-photo-only')?.addEventListener('change', (e) => {
    state.photoOnly = e.target.checked;
    state.visible = PAGE_SIZE;
    renderResults(dataset);
  });

  document.getElementById('sort-select')?.addEventListener('change', (e) => {
    state.sort = e.target.value;
    syncUrl();
    renderResults(dataset);
  });

  document.getElementById('clear-filters-btn')?.addEventListener('click', () => resetFilters(dataset));
}

(async function init() {
  const dataset = await loadDataset();
  initChrome(dataset, COPY);
  bindEvents(dataset);
  renderFilterControls(dataset);
  window.addEventListener('tok:lang-change', () => renderFilterControls(dataset));
})();
