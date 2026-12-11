/**
 * recipe.js — Step-by-Step Recipe Page Controller
 * Reads ?id=<recipe-id> from the URL and hydrates #recipe-content in recipe.html
 * with a serving-size scaler, interactive ingredient checklist, clickable steps, and print support.
 */

import { loadDataset, getDishPhoto, localize } from './data.js';
import { initChrome, applyTranslations, getLang, escapeHtml, UI_TEXT } from './common.js';

const COPY = {
  en: {
    notFound: 'Recipe not found',
    backExplore: 'Explore Food',
    ingredientsTitle: 'Ingredients',
    stepsTitle: 'Cooking Steps',
    stepsHint: 'Click any step to mark it complete while cooking.',
    servings: 'Servings',
    servingsUnknown: 'Original batch (not scalable)',
    optional: 'optional',
    tipsTitle: 'Cooking Tips',
    printBtn: 'Print Recipe',
    viewDish: 'Back to Dish',
    minutes: 'min',
  },
  km: {
    notFound: 'រកមិនឃើញរូបមន្តនេះទេ',
    backExplore: 'ស្វែងរកម្ហូប',
    ingredientsTitle: 'គ្រឿងផ្សំ',
    stepsTitle: 'របៀបធ្វើ',
    stepsHint: 'ចុចលើជំហានណាមួយដើម្បីគូសសម្គាល់ថាបានធ្វើរួច។',
    servings: 'ចំនួនអ្នកញ៉ាំ',
    servingsUnknown: 'បរិមាណដើម (មិនអាចកែប្រែបាន)',
    optional: 'ជាជម្រើស',
    tipsTitle: 'គន្លឹះក្នុងការចម្អិន',
    printBtn: 'បោះពុម្ពរូបមន្ត',
    viewDish: 'ត្រឡប់ទៅទំព័រម្ហូប',
    minutes: 'នាទី',
  },
};

let currentServings = null;

/** Format scaled ingredient numbers cleanly (e.g. 1.5 instead of 1.5000001). */
function formatAmount(num) {
  if (num == null || Number.isNaN(num)) return '';
  const rounded = Math.round(num * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2).replace(/\.?0+$/, '');
}

/** Build the HTML list items for scaled recipe ingredients. */
function renderIngredientsHtml(dataset, recipe, scale, lang, c) {
  return (recipe.ingredients || [])
    .map((line, i) => {
      const ing = dataset.ingredientById.get(line.ingredientId);
      const ingName = ing ? localize(ing.name, lang) : line.ingredientId;
      const prep = localize(line.preparation, lang);
      const q = line.quantity || {};

      let qtyText = '';
      if (q.amount != null && line.scalable) {
        qtyText = `${formatAmount(q.amount * scale)} ${q.unit !== 'unspecified' ? q.unit : ''}`.trim();
      } else if (q.display) {
        qtyText = q.display;
      } else if (q.unit === 'to-taste') {
        qtyText = lang === 'km' ? 'តាមចំណូលចិត្ត' : 'to taste';
      }

      return `
        <li class="ingredient-line" data-ing-row="${i}">
          <input type="checkbox" id="ing-chk-${i}">
          <label for="ing-chk-${i}" class="ingredient-text">
            ${qtyText ? `<span class="ingredient-qty">${escapeHtml(qtyText)}</span> — ` : ''}
            <span>${escapeHtml(ingName)}</span>
            ${prep ? `<span class="muted-text"> (${escapeHtml(prep)})</span>` : ''}
            ${line.optional ? ` <span class="pill">${escapeHtml(c.optional)}</span>` : ''}
          </label>
        </li>
      `;
    })
    .join('');
}

/** Render the full recipe detail view into #recipe-content. */
function renderRecipe(dataset) {
  const lang = getLang();
  const c = COPY[lang];
  const t = UI_TEXT[lang];
  applyTranslations(COPY);

  const params = new URLSearchParams(window.location.search);
  const id = params.get('id') || dataset.recipes[0]?.id;
  const recipe = dataset.recipeById.get(id);
  const container = document.getElementById('recipe-content');
  if (!container) return;

  if (!recipe) {
    container.innerHTML = `
      <div class="empty-state">
        <h1>${escapeHtml(c.notFound)}</h1>
        <div class="empty-actions">
          <a href="./explore.html" class="btn btn-primary">${escapeHtml(c.backExplore)}</a>
        </div>
      </div>
    `;
    return;
  }

  const dish = dataset.dishById.get(recipe.dishId);
  const status = dataset.recipeStatusById.get(recipe.id);
  const photo = getDishPhoto(dataset, dish);
  const baseServings = recipe.originalYield?.servings ?? null;

  if (currentServings === null && baseServings) {
    currentServings = baseServings;
  }
  const scale = baseServings && currentServings ? currentServings / baseServings : 1;

  const title = localize(recipe.title, lang) || (dish ? localize(dish.name, lang) : recipe.id);
  document.title = `${title} — ${t.brandTitle}`;

  container.innerHTML = `
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <a href="./index.html">${escapeHtml(t.navHome)}</a>
      <span>/</span>
      <a href="./explore.html">${escapeHtml(c.backExplore)}</a>
      ${dish ? `<span>/</span><a href="./dish.html?slug=${encodeURIComponent(dish.slug)}">${escapeHtml(localize(dish.name, lang))}</a>` : ''}
    </nav>

    <div class="detail-hero">
      <figure class="detail-photo">
        ${
          photo
            ? `<img src="./${escapeHtml(photo.path)}" alt="${escapeHtml(title)}">`
            : `<div class="dish-placeholder"><span>🍲</span><span>${escapeHtml(t.noPhoto)}</span></div>`
        }
      </figure>
      <div>
        <p class="eyebrow">${escapeHtml(t.recipeBadge)}</p>
        <h1 class="detail-title">${escapeHtml(title)}</h1>
        ${status?.introduction ? `<p class="detail-description">${escapeHtml(localize(status.introduction, lang))}</p>` : ''}
        <div class="hero-actions">
          ${dish ? `<a href="./dish.html?slug=${encodeURIComponent(dish.slug)}" class="btn btn-secondary">${escapeHtml(c.viewDish)}</a>` : ''}
          <button type="button" class="btn btn-primary" id="print-recipe-btn">${escapeHtml(c.printBtn)}</button>
        </div>
      </div>
    </div>

    <div class="recipe-grid">
      <!-- Left Column: Serving Scaler & Ingredient Checklist -->
      <aside class="info-panel info-panel-flush">
        <h2>${escapeHtml(c.ingredientsTitle)}</h2>
        <div class="scaler-bar">
          <span class="scaler-label">${escapeHtml(c.servings)}</span>
          ${
            baseServings
              ? `<div class="scaler-controls">
                  <button type="button" class="scaler-btn" id="scale-dec" aria-label="Decrease servings">−</button>
                  <strong id="servings-value" class="scaler-value">${currentServings}</strong>
                  <button type="button" class="scaler-btn" id="scale-inc" aria-label="Increase servings">+</button>
                </div>`
              : `<span class="muted-text">${escapeHtml(c.servingsUnknown)}</span>`
          }
        </div>
        <ul class="ingredient-checklist" id="ingredient-list">
          ${renderIngredientsHtml(dataset, recipe, scale, lang, c)}
        </ul>
      </aside>

      <!-- Right Column: Interactive Cooking Steps & Tips -->
      <section>
        <h2 class="section-subtitle">${escapeHtml(c.stepsTitle)}</h2>
        <p class="muted-text">${escapeHtml(c.stepsHint)}</p>
        <ol class="steps-list space-top">
          ${(recipe.steps || [])
            .map(
              (step) => `
            <li class="step-card" tabindex="0" role="button" aria-pressed="false">
              <span class="step-num">${step.order}</span>
              <div class="stack-sm">
                <p>${escapeHtml(localize(step.text, lang))}</p>
                ${step.durationMinutes ? `<div><span class="pill">⏱ ${step.durationMinutes} ${escapeHtml(c.minutes)}</span></div>` : ''}
              </div>
            </li>
          `,
            )
            .join('')}
        </ol>

        ${
          status?.tips?.length
            ? `<div class="info-panel">
                <h3>${escapeHtml(c.tipsTitle)}</h3>
                <ul class="tips-list">
                  ${status.tips.map((tip) => `<li>${escapeHtml(localize(tip, lang))}</li>`).join('')}
                </ul>
              </div>`
            : ''
        }
      </section>
    </div>
  `;

  // Bind Print button
  document.getElementById('print-recipe-btn')?.addEventListener('click', () => window.print());

  // Bind ingredient checklist checkboxes
  function bindIngredientCheckboxes() {
    container.querySelectorAll('.ingredient-line input[type="checkbox"]').forEach((chk) => {
      chk.addEventListener('change', () => {
        chk.closest('.ingredient-line')?.classList.toggle('checked', chk.checked);
      });
    });
  }
  bindIngredientCheckboxes();

  // Bind serving-size scaler controls (1 to 24 servings)
  function updateScaledIngredients() {
    const nextScale = baseServings && currentServings ? currentServings / baseServings : 1;
    const servingsEl = document.getElementById('servings-value');
    const listEl = document.getElementById('ingredient-list');
    if (servingsEl) servingsEl.textContent = String(currentServings);
    if (listEl) {
      listEl.innerHTML = renderIngredientsHtml(dataset, recipe, nextScale, lang, c);
      bindIngredientCheckboxes();
    }
  }

  document.getElementById('scale-dec')?.addEventListener('click', () => {
    if (currentServings > 1) {
      currentServings -= 1;
      updateScaledIngredients();
    }
  });

  document.getElementById('scale-inc')?.addEventListener('click', () => {
    if (currentServings < 24) {
      currentServings += 1;
      updateScaledIngredients();
    }
  });

  // Bind clickable & keyboard-accessible cooking step cards
  container.querySelectorAll('.step-card').forEach((card) => {
    const toggle = () => {
      const done = card.classList.toggle('done');
      card.setAttribute('aria-pressed', String(done));
    };
    card.addEventListener('click', toggle);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle();
      }
    });
  });
}

(async function init() {
  const dataset = await loadDataset();
  initChrome(dataset, COPY);
  renderRecipe(dataset);
  window.addEventListener('tok:lang-change', () => renderRecipe(dataset));
})();
