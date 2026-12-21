/**
 * common.js — Shared Navigation, Language Switcher (EN / Khmer), Saved Cookbook, and Dish Card Helper
 * Hydrates the semantic HTML header/footer written in each page.
 */

(function () {
const { getDishPhoto, localize, secondaryName, cleanCategoryLabel } = window.TOK;

const LANG_KEY = 'tok_html_lang';
const SAVED_KEY = 'tok_html_saved';

const UI_TEXT = {
  en: {
    brandTitle: 'Taste of Khmer',
    brandSub: 'រសជាតិខ្មែរ',
    navHome: 'Home',
    navExplore: 'Explore Food',
    navKitchen: 'My Kitchen',
    navMap: 'Regional Map',
    navCulture: 'Culture',
    saved: 'Saved',
    savedTitle: 'Saved Dishes',
    savedEmpty: 'No saved dishes yet. Click the heart on any dish card to bookmark it here.',
    close: 'Close',
    clearSaved: 'Clear all',
    recipeBadge: 'Recipe',
    catalogBadge: 'Dish',
    noPhoto: 'Photo coming soon',
    searchPlaceholder: 'Search Cambodian dishes (e.g. Amok, Lok Lak, សម្លកកូរ)...',
    searchBtn: 'Search',
    showMore: 'Show more dishes',
    showing: (shown, total) => `Showing ${shown} of ${total} dishes`,
    dishesCount: (n) => `${n} ${n === 1 ? 'dish' : 'dishes'}`,
    footerAbout: 'An educational Cambodian culinary archive built with semantic HTML5, CSS3, and vanilla JavaScript.',
    footerNav: 'Explore',
    footerDataset: 'Dataset',
    footerDatasetNote: 'Bundled v0.4.10 educational dataset: 95 dishes, 94 recipes, 170 ingredients, and 95 curated dish photos.',
    footerCopy: 'Taste of Khmer (រសជាតិខ្មែរ) — CADT Web Design Project',
  },
  km: {
    brandTitle: 'រសជាតិខ្មែរ',
    brandSub: 'Taste of Khmer',
    navHome: 'ទំព័រដើម',
    navExplore: 'ស្វែងរកម្ហូប',
    navKitchen: 'ផ្ទះបាយខ្ញុំ',
    navMap: 'ផែនទីតំបន់',
    navCulture: 'វប្បធម៌',
    saved: 'បានរក្សាទុក',
    savedTitle: 'ម្ហូបដែលបានរក្សាទុក',
    savedEmpty: 'មិនទាន់មានម្ហូបដែលបានរក្សាទុកនៅឡើយទេ។ ចុចរូបបេះដូងលើម្ហូបណាមួយដើម្បីរក្សាទុក។',
    close: 'បិទ',
    clearSaved: 'លុបទាំងអស់',
    recipeBadge: 'មានរូបមន្ត',
    catalogBadge: 'ម្ហូប',
    noPhoto: 'រូបភាពនឹងមកដល់ឆាប់ៗ',
    searchPlaceholder: 'ស្វែងរកម្ហូបខ្មែរ (ឧ. អាម៉ុក, ឡុកឡាក់, សម្លកកូរ)...',
    searchBtn: 'ស្វែងរក',
    showMore: 'បង្ហាញម្ហូបបន្ថែម',
    showing: (shown, total) => `កំពុងបង្ហាញ ${shown} ក្នុងចំណោម ${total} មុខ`,
    dishesCount: (n) => `${n} មុខ`,
    footerAbout: 'បណ្ណាល័យម្ហូបខ្មែរអប់រំ បង្កើតដោយប្រើ HTML5, CSS3 និង JavaScript សុទ្ធ។',
    footerNav: 'រុករក',
    footerDataset: 'ទិន្នន័យ',
    footerDatasetNote: 'ទិន្នន័យ v0.4.10: ម្ហូប ៩៥ មុខ, រូបមន្ត ៩៤, គ្រឿងផ្សំ ១៧០ និងរូបភាពម្ហូប ៩៥។',
    footerCopy: 'រសជាតិខ្មែរ (Taste of Khmer) — គម្រោងរចនាគេហទំព័រ CADT',
  },
};

function getLang() {
  return localStorage.getItem(LANG_KEY) === 'km' ? 'km' : 'en';
}

function setLang(lang) {
  localStorage.setItem(LANG_KEY, lang);
  document.documentElement.lang = lang;
  window.dispatchEvent(new CustomEvent('tok:lang-change', { detail: { lang } }));
}

function getSavedIds() {
  try {
    const raw = JSON.parse(localStorage.getItem(SAVED_KEY) || '[]');
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function toggleSavedId(dishId) {
  const current = new Set(getSavedIds());
  if (current.has(dishId)) current.delete(dishId);
  else current.add(dishId);
  const next = [...current];
  localStorage.setItem(SAVED_KEY, JSON.stringify(next));
  window.dispatchEvent(new CustomEvent('tok:saved-change', { detail: { ids: next } }));
  return current.has(dishId);
}

/** Escape user/data strings before injecting into HTML templates. */
function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Translate every [data-ui] and [data-page-text] element in the current page. */
function applyTranslations(pageCopy = null) {
  const lang = getLang();
  const ui = UI_TEXT[lang];
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-ui]').forEach((el) => {
    const key = el.getAttribute('data-ui');
    if (key && typeof ui[key] === 'string') el.textContent = ui[key];
  });

  if (pageCopy && pageCopy[lang]) {
    const copy = pageCopy[lang];
    document.querySelectorAll('[data-page-text]').forEach((el) => {
      const key = el.getAttribute('data-page-text');
      if (key && typeof copy[key] === 'string') el.textContent = copy[key];
    });
  }

  // Update language button states and saved count
  document.querySelectorAll('[data-set-lang]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.getAttribute('data-set-lang') === lang));
  });
  const savedLabel = document.getElementById('saved-count-label');
  if (savedLabel) savedLabel.textContent = `${ui.saved} (${getSavedIds().length})`;
}

let chromeBound = false;

/** Bind header buttons (language toggle, mobile menu, saved dialog) once per page load. */
function initChrome(dataset, pageCopy = null) {
  applyTranslations(pageCopy);
  if (chromeBound) return;
  chromeBound = true;

  document.querySelectorAll('[data-set-lang]').forEach((btn) => {
    btn.addEventListener('click', () => setLang(btn.getAttribute('data-set-lang')));
  });

  const toggleBtn = document.getElementById('menu-toggle-btn');
  const mobileNav = document.getElementById('mobile-nav');
  toggleBtn?.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('open');
    toggleBtn.setAttribute('aria-expanded', String(open));
  });

  document.getElementById('open-saved-btn')?.addEventListener('click', () => {
    openSavedDialog(dataset);
  });
}

/** Render and open the native <dialog> showing bookmarked dishes. */
function openSavedDialog(dataset) {
  const dlg = document.getElementById('saved-dialog');
  if (!dlg) return;
  const lang = getLang();
  const t = UI_TEXT[lang];
  const ids = getSavedIds();
  const dishes = ids.map((id) => dataset.dishById.get(id)).filter(Boolean);

  dlg.innerHTML = `
    <div class="dialog-head">
      <h2>${escapeHtml(t.savedTitle)} (${dishes.length})</h2>
      <div class="dialog-actions">
        ${dishes.length ? `<button type="button" class="btn btn-secondary btn-sm" id="clear-saved-btn">${escapeHtml(t.clearSaved)}</button>` : ''}
        <button type="button" class="btn btn-primary btn-sm" id="close-saved-btn">${escapeHtml(t.close)}</button>
      </div>
    </div>
    <div class="dialog-body">
      ${
        dishes.length
          ? `<ul class="dish-grid dish-grid-compact">${dishes.map((d) => renderDishCardHtml(dataset, d, lang)).join('')}</ul>`
          : `<div class="empty-state"><p>${escapeHtml(t.savedEmpty)}</p></div>`
      }
    </div>
  `;

  dlg.querySelector('#close-saved-btn')?.addEventListener('click', () => dlg.close());
  dlg.querySelector('#clear-saved-btn')?.addEventListener('click', () => {
    localStorage.setItem(SAVED_KEY, '[]');
    window.dispatchEvent(new CustomEvent('tok:saved-change', { detail: { ids: [] } }));
    openSavedDialog(dataset);
  });
  bindSaveButtons(dlg);

  if (!dlg.open) dlg.showModal();
}

/** Build a reusable dish card <li> HTML string. */
function renderDishCardHtml(dataset, dish, lang) {
  const t = UI_TEXT[lang];
  const photo = getDishPhoto(dataset, dish);
  const primary = localize(dish.name, lang);
  const secondary = secondaryName(dish.name, lang);
  const desc = localize(dish.description, lang);
  const topCatId = (dish.categoryIds || []).find((cid) => !dataset.categoryById.get(cid)?.parentId) || dish.categoryIds?.[0];
  const cat = topCatId ? dataset.categoryById.get(topCatId) : null;
  const catLabel = cat ? cleanCategoryLabel(localize(cat.name, lang)) : '';
  const isSaved = getSavedIds().includes(dish.id);
  const hasRecipe = dish.recipeIds && dish.recipeIds.length > 0;
  const href = `./dish.html?slug=${encodeURIComponent(dish.slug)}`;

  return `
    <li>
      <article class="dish-card">
        <div class="dish-media-wrap">
          <a href="${href}" tabindex="-1">
            ${
              photo
                ? `<img src="./${escapeHtml(photo.path)}" alt="${escapeHtml(localize(photo.alt, lang) || primary)}" loading="lazy" width="${photo.width || 800}" height="${photo.height || 600}">`
                : `<div class="dish-placeholder"><span>🍽</span><span>${escapeHtml(t.noPhoto)}</span></div>`
            }
          </a>
          <button type="button" class="save-btn" data-save-dish="${escapeHtml(dish.id)}" aria-pressed="${isSaved}" aria-label="${escapeHtml(t.saved)} ${escapeHtml(primary)}">
            ${isSaved ? '♥' : '♡'}
          </button>
        </div>
        <div class="dish-card-body">
          <div class="dish-meta-row">
            ${catLabel ? `<span class="pill">${escapeHtml(catLabel)}</span>` : ''}
            ${hasRecipe ? `<span class="pill pill-recipe">${escapeHtml(t.recipeBadge)}</span>` : `<span class="pill pill-accent">${escapeHtml(t.catalogBadge)}</span>`}
          </div>
          <h3 class="dish-title"><a href="${href}">${escapeHtml(primary)}</a></h3>
          ${secondary ? `<p class="dish-subname">${escapeHtml(secondary)}</p>` : ''}
          ${desc ? `<p class="dish-desc">${escapeHtml(desc)}</p>` : ''}
        </div>
      </article>
    </li>
  `;
}

/** Attach click handlers to all heart/save buttons within a container. */
function bindSaveButtons(root = document) {
  root.querySelectorAll('[data-save-dish]').forEach((btn) => {
    if (btn.dataset.bound === '1') return;
    btn.dataset.bound = '1';
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const id = btn.getAttribute('data-save-dish');
      const nowSaved = toggleSavedId(id);
      document.querySelectorAll(`[data-save-dish="${CSS.escape(id)}"]`).forEach((el) => {
        el.setAttribute('aria-pressed', String(nowSaved));
        if (el.classList.contains('save-btn')) el.textContent = nowSaved ? '♥' : '♡';
      });
    });
  });
}

window.addEventListener('tok:saved-change', () => {
  const lang = getLang();
  const label = document.getElementById('saved-count-label');
  if (label) label.textContent = `${UI_TEXT[lang].saved} (${getSavedIds().length})`;
});

window.TOK = Object.assign(window.TOK || {}, {
  UI_TEXT,
  getLang,
  setLang,
  getSavedIds,
  toggleSavedId,
  escapeHtml,
  applyTranslations,
  initChrome,
  openSavedDialog,
  renderDishCardHtml,
  bindSaveButtons,
});
})();
