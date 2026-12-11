/**
 * kitchen.js — My Kitchen Ingredient Matcher Controller
 * Hydrates kitchen.html so users can pick ingredients they have at home
 * and see Cambodian recipes ranked by ingredient match percentage.
 */

import { loadDataset, getDishPhoto, localize } from './data.js';
import { initChrome, applyTranslations, getLang, escapeHtml } from './common.js';

const KITCHEN_KEY = 'tok_html_kitchen_ings';

const COPY = {
  en: {
    eyebrow: 'Ingredient Matcher',
    title: 'My Kitchen',
    lead: 'Select ingredients you have at home and see which Cambodian recipes you can cook right now, ranked by match percentage.',
    pickTitle: 'Pick your ingredients',
    filterPlaceholder: 'Filter ingredients (e.g. garlic, chicken, fish sauce)...',
    clearBtn: 'Clear',
    matchesTitle: 'Matching Recipes',
    emptyTitle: 'Select ingredients to see matching Khmer recipes',
    emptyText: 'Try picking common staples like garlic, fish sauce, lemongrass, pork, or chicken.',
    missingLabel: 'Missing',
    allPresent: 'You have all required ingredients!',
  },
  km: {
    eyebrow: 'ផ្គូផ្គងគ្រឿងផ្សំ',
    title: 'ផ្ទះបាយខ្ញុំ',
    lead: 'ជ្រើសរើសគ្រឿងផ្សំដែលអ្នកមាននៅផ្ទះ ដើម្បីមើលថាតើអ្នកអាចធ្វើម្ហូបខ្មែរអ្វីបានខ្លះឥឡូវនេះ។',
    pickTitle: 'ជ្រើសរើសគ្រឿងផ្សំរបស់អ្នក',
    filterPlaceholder: 'ស្វែងរកគ្រឿងផ្សំ (ឧ. ខ្ទឹមស, សាច់មាន់, ទឹកត្រី)...',
    clearBtn: 'លុប',
    matchesTitle: 'រូបមន្តដែលត្រូវគ្នា',
    emptyTitle: 'សូមជ្រើសរើសគ្រឿងផ្សំដើម្បីមើលរូបមន្តម្ហូប',
    emptyText: 'សាកល្បងជ្រើសរើស ខ្ទឹមស ទឹកត្រី ស្លឹកគ្រៃ សាច់ជ្រូក ឬសាច់មាន់។',
    missingLabel: 'ខ្វះគ្រឿងផ្សំ',
    allPresent: 'អ្នកមានគ្រឿងផ្សំសំខាន់ៗគ្រប់គ្រាន់ហើយ!',
  },
};

let searchTerm = '';
let sortedIngredients = [];

function getSelected() {
  try {
    const arr = JSON.parse(localStorage.getItem(KITCHEN_KEY) || '[]');
    return new Set(Array.isArray(arr) ? arr : []);
  } catch {
    return new Set();
  }
}

function saveSelected(set) {
  localStorage.setItem(KITCHEN_KEY, JSON.stringify([...set]));
}

/** Rank recipes against selected ingredients and render the match cards. */
function renderMatches(dataset, selected) {
  const lang = getLang();
  const c = COPY[lang];
  const area = document.getElementById('kitchen-matches');
  if (!area) return;

  if (!selected.size) {
    area.innerHTML = `
      <div class="empty-state">
        <h3>${escapeHtml(c.emptyTitle)}</h3>
        <p>${escapeHtml(c.emptyText)}</p>
      </div>
    `;
    return;
  }

  const ranked = dataset.recipes
    .map((rec) => {
      const req = (rec.ingredients || []).filter((l) => !l.optional && l.ingredientId !== 'ing-water');
      if (!req.length) return null;
      const matched = req.filter((l) => selected.has(l.ingredientId));
      if (!matched.length) return null;
      const missing = req.filter((l) => !selected.has(l.ingredientId));
      const pct = Math.round((matched.length / req.length) * 100);
      return {
        rec,
        dish: dataset.dishById.get(rec.dishId),
        pct,
        matchedCount: matched.length,
        reqCount: req.length,
        missing,
      };
    })
    .filter(Boolean)
    .sort((a, b) => b.pct - a.pct || b.matchedCount - a.matchedCount)
    .slice(0, 24);

  if (!ranked.length) {
    area.innerHTML = `
      <div class="empty-state">
        <h3>${escapeHtml(c.emptyTitle)}</h3>
        <p>${escapeHtml(c.emptyText)}</p>
      </div>
    `;
    return;
  }

  area.innerHTML = `
    <div class="stack-md">
      ${ranked
        .map((item) => {
          const photo = getDishPhoto(dataset, item.dish);
          const title = localize(item.rec.title, lang) || (item.dish ? localize(item.dish.name, lang) : item.rec.id);
          const missingNames = item.missing
            .slice(0, 5)
            .map((l) => localize(dataset.ingredientById.get(l.ingredientId)?.name, lang) || l.ingredientId);
          return `
            <article class="match-card">
              ${
                photo
                  ? `<img class="match-thumb" src="./${escapeHtml(photo.path)}" alt="${escapeHtml(title)}" loading="lazy">`
                  : `<div class="match-thumb dish-placeholder">🍲</div>`
              }
              <div>
                <div class="match-card-head">
                  <h3><a href="./recipe.html?id=${encodeURIComponent(item.rec.id)}">${escapeHtml(title)}</a></h3>
                  <span class="pill pill-recipe">${item.pct}% (${item.matchedCount}/${item.reqCount})</span>
                </div>
                <div class="match-bar">
                  <div class="match-bar-fill" style="width:${item.pct}%;"></div>
                </div>
                <p class="muted-text">
                  ${
                    item.missing.length === 0
                      ? escapeHtml(c.allPresent)
                      : `${escapeHtml(c.missingLabel)}: ${escapeHtml(missingNames.join(', '))}${item.missing.length > 5 ? ` (+${item.missing.length - 5})` : ''}`
                  }
                </p>
              </div>
            </article>
          `;
        })
        .join('')}
    </div>
  `;
}

/** Render the selectable ingredient chip buttons inside #ingredient-picker. */
function renderPicker(dataset, selected) {
  const lang = getLang();
  const picker = document.getElementById('ingredient-picker');
  const countEl = document.getElementById('selected-count');
  if (countEl) countEl.textContent = String(selected.size);
  if (!picker) return;

  const q = searchTerm.trim().toLowerCase();
  const filtered = sortedIngredients.filter((ing) => {
    if (!q) return true;
    return [ing.name?.en, ing.name?.km, ...(ing.aliases || [])]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()
      .includes(q);
  });

  picker.innerHTML = filtered
    .map(
      (ing) => `
        <button type="button" class="chip" data-ing="${escapeHtml(ing.id)}" aria-pressed="${selected.has(ing.id)}">
          ${escapeHtml(localize(ing.name, lang))}
        </button>
      `,
    )
    .join('');

  picker.querySelectorAll('[data-ing]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-ing');
      if (selected.has(id)) selected.delete(id);
      else selected.add(id);
      saveSelected(selected);
      btn.setAttribute('aria-pressed', String(selected.has(id)));
      if (countEl) countEl.textContent = String(selected.size);
      renderMatches(dataset, selected);
    });
  });
}

/** Refresh translations, input placeholder, ingredient chips, and matches. */
function renderKitchen(dataset, selected) {
  const lang = getLang();
  const c = COPY[lang];
  applyTranslations(COPY);

  const filterInput = document.getElementById('kitchen-filter-input');
  if (filterInput) {
    filterInput.placeholder = c.filterPlaceholder;
    filterInput.value = searchTerm;
  }

  renderPicker(dataset, selected);
  renderMatches(dataset, selected);
}

(async function init() {
  const dataset = await loadDataset();
  const selected = getSelected();

  // Order ingredients by recipe frequency so common Khmer staples appear first
  const usage = new Map();
  for (const r of dataset.recipes) {
    for (const l of r.ingredients || []) {
      usage.set(l.ingredientId, (usage.get(l.ingredientId) || 0) + 1);
    }
  }
  sortedIngredients = [...dataset.ingredients]
    .filter((i) => (usage.get(i.id) || 0) > 0 && i.id !== 'ing-water')
    .sort((a, b) => (usage.get(b.id) || 0) - (usage.get(a.id) || 0));

  initChrome(dataset, COPY);
  renderKitchen(dataset, selected);

  // Bind filter search input and Clear button once
  document.getElementById('kitchen-filter-input')?.addEventListener('input', (e) => {
    searchTerm = e.target.value;
    renderPicker(dataset, selected);
  });

  document.getElementById('clear-kitchen-btn')?.addEventListener('click', () => {
    selected.clear();
    saveSelected(selected);
    renderPicker(dataset, selected);
    renderMatches(dataset, selected);
  });

  window.addEventListener('tok:lang-change', () => renderKitchen(dataset, selected));
})();
