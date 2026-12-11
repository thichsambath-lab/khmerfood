/**
 * map.js — Interactive 25-Province Cambodia Regional Food Map Controller
 * Hydrates #cambodia-map-wrap, #province-chip-list, and #province-detail in map.html.
 */

import { loadDataset, localize } from './data.js';
import { initChrome, applyTranslations, renderDishCardHtml, bindSaveButtons, getLang, escapeHtml, UI_TEXT } from './common.js';
import { PROVINCE_MAP_VIEWBOX, PROVINCE_PATHS } from './province-paths.js';

const COPY = {
  en: {
    eyebrow: 'Cambodia’s 25 Provinces',
    title: 'Regional Food Map',
    lead: 'Click any province on the map (or choose from the list) to explore its culinary notes and associated Cambodian dishes.',
    noDishes: 'No specific regional dishes linked to this province in the dataset yet.',
    exploreProvince: 'Filter in Explore Food →',
  },
  km: {
    eyebrow: 'រាជធានី-ខេត្តទាំង ២៥ នៃកម្ពុជា',
    title: 'ផែនទីម្ហូបប្រចាំតំបន់',
    lead: 'ចុចលើខេត្តណាមួយលើផែនទី (ឬជ្រើសរើសពីបញ្ជី) ដើម្បីស្វែងយល់ពីម្ហូបប្រចាំតំបន់។',
    noDishes: 'មិនទាន់មានម្ហូបប្រចាំខេត្តនេះនៅក្នុងទិន្នន័យនៅឡើយទេ។',
    exploreProvince: 'មើលក្នុងទំព័រស្វែងរកម្ហូប →',
  },
};

const params = new URLSearchParams(window.location.search);
let activeSlug = params.get('province') || 'kampot';

/** Render the right-hand detail card and dish grid for the selected province. */
function renderProvincePanel(dataset) {
  const lang = getLang();
  const c = COPY[lang];
  const t = UI_TEXT[lang];
  const panel = document.getElementById('province-detail');
  if (!panel) return;

  const prov = dataset.provinces.find((p) => p.slug === activeSlug) || dataset.provinces[0];
  const dishes = dataset.dishesByProvinceId.get(prov.id) || [];

  panel.innerHTML = `
    <div class="info-panel info-panel-flush">
      <div class="province-panel-head">
        <div>
          <h2 class="section-subtitle">${escapeHtml(localize(prov.name, lang))}</h2>
          <p class="muted-text">
            ${escapeHtml(lang === 'km' ? prov.name?.en : prov.name?.km)} · ${escapeHtml(t.dishesCount(dishes.length))}
          </p>
        </div>
        ${dishes.length ? `<a href="./explore.html?province=${encodeURIComponent(prov.slug)}" class="link-arrow">${escapeHtml(c.exploreProvince)}</a>` : ''}
      </div>
      ${prov.description ? `<p class="province-panel-desc">${escapeHtml(localize(prov.description, lang))}</p>` : ''}
    </div>

    <div class="space-top">
      ${
        dishes.length
          ? `<ul class="dish-grid dish-grid-compact">${dishes.map((d) => renderDishCardHtml(dataset, d, lang)).join('')}</ul>`
          : `<div class="empty-state"><p>${escapeHtml(c.noDishes)}</p></div>`
      }
    </div>
  `;

  bindSaveButtons(panel);
}

/** Render the interactive SVG map and clickable province chip list. */
function renderMapPage(dataset) {
  const lang = getLang();
  applyTranslations(COPY);

  const activeProv = dataset.provinces.find((p) => p.slug === activeSlug) || dataset.provinces[0];
  activeSlug = activeProv.slug;

  const mapWrap = document.getElementById('cambodia-map-wrap');
  const chipList = document.getElementById('province-chip-list');

  if (mapWrap) {
    mapWrap.innerHTML = `
      <svg viewBox="${PROVINCE_MAP_VIEWBOX}" class="map-svg" role="img" aria-label="Interactive Cambodia provinces map">
        ${PROVINCE_PATHS.map((p) => {
          const prov = dataset.provinceByIso.get(p.iso);
          const count = prov ? (dataset.dishesByProvinceId.get(prov.id) || []).length : 0;
          const isSelected = prov && prov.slug === activeSlug;
          return `
            <path d="${p.d}" tabindex="0" role="button"
              aria-label="${escapeHtml(prov ? localize(prov.name, lang) : p.name)}"
              class="map-province ${count ? 'has-dishes' : ''} ${isSelected ? 'selected' : ''}"
              data-slug="${escapeHtml(prov?.slug || '')}">
              <title>${escapeHtml(prov ? `${localize(prov.name, lang)} (${count})` : p.name)}</title>
            </path>
          `;
        }).join('')}
      </svg>
    `;
  }

  if (chipList) {
    chipList.innerHTML = dataset.provinces
      .map((p) => {
        const count = (dataset.dishesByProvinceId.get(p.id) || []).length;
        return `
          <button type="button" class="chip" data-prov-btn="${escapeHtml(p.slug)}" aria-pressed="${p.slug === activeSlug}">
            ${escapeHtml(localize(p.name, lang))} <span class="chip-count">${count}</span>
          </button>
        `;
      })
      .join('');
  }

  function selectProvince(slug) {
    if (!slug) return;
    activeSlug = slug;
    window.history.replaceState(null, '', `?province=${encodeURIComponent(slug)}`);
    mapWrap?.querySelectorAll('.map-province').forEach((el) => {
      el.classList.toggle('selected', el.getAttribute('data-slug') === slug);
    });
    chipList?.querySelectorAll('[data-prov-btn]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-prov-btn') === slug));
    });
    renderProvincePanel(dataset);
  }

  // Click and keyboard support for SVG province shapes
  mapWrap?.querySelectorAll('.map-province').forEach((el) => {
    const slug = el.getAttribute('data-slug');
    el.addEventListener('click', () => selectProvince(slug));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectProvince(slug);
      }
    });
  });

  // Click support for province list buttons
  chipList?.querySelectorAll('[data-prov-btn]').forEach((btn) => {
    btn.addEventListener('click', () => selectProvince(btn.getAttribute('data-prov-btn')));
  });

  renderProvincePanel(dataset);
}

(async function init() {
  const dataset = await loadDataset();
  initChrome(dataset, COPY);
  renderMapPage(dataset);
  window.addEventListener('tok:lang-change', () => renderMapPage(dataset));
})();
