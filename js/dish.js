/**
 * dish.js — Dish Detail Page Controller
 * Reads ?slug=<dish-slug> from the URL and renders the dish photo, description,
 * linked recipes, history, regional provinces, and related dishes.
 */

import { loadDataset, getDishPhoto, localize, secondaryName, cleanCategoryLabel } from './data.js';
import { initChrome, applyTranslations, renderDishCardHtml, bindSaveButtons, getLang, getSavedIds, escapeHtml, UI_TEXT } from './common.js';

const COPY = {
  en: {
    backExplore: 'Explore Food',
    notFound: 'Dish not found',
    notFoundText: 'We could not find that dish in our dataset.',
    browseAll: 'Browse all dishes',
    viewRecipe: 'Cook This Recipe',
    recipesTitle: 'Available Recipes',
    noRecipe: 'Catalog dish — no full recipe recorded yet.',
    historyTitle: 'History & Background',
    cultureTitle: 'Cultural Significance',
    regionsTitle: 'Associated Provinces',
    aliasesTitle: 'Also Known As',
    relatedTitle: 'More Dishes in This Category',
    saveDish: 'Save Dish',
    savedDish: 'Saved',
  },
  km: {
    backExplore: 'ស្វែងរកម្ហូប',
    notFound: 'រកមិនឃើញម្ហូបនេះទេ',
    notFoundText: 'មិនមានម្ហូបនេះនៅក្នុងទិន្នន័យរបស់យើងទេ។',
    browseAll: 'មើលម្ហូបទាំងអស់',
    viewRecipe: 'មើលរូបមន្តធ្វើម្ហូប',
    recipesTitle: 'រូបមន្តធ្វើម្ហូប',
    noRecipe: 'ម្ហូបក្នុងបញ្ជី — មិនទាន់មានរូបមន្តលម្អិតនៅឡើយទេ។',
    historyTitle: 'ប្រវត្តិ និងប្រភពដើម',
    cultureTitle: 'អត្ថន័យវប្បធម៌',
    regionsTitle: 'ខេត្តដែលពាក់ព័ន្ធ',
    aliasesTitle: 'ឈ្មោះផ្សេងទៀត',
    relatedTitle: 'ម្ហូបស្រដៀងគ្នា',
    saveDish: 'រក្សាទុកម្ហូប',
    savedDish: 'បានរក្សាទុក',
  },
};

function renderDish(dataset) {
  const lang = getLang();
  const c = COPY[lang];
  const t = UI_TEXT[lang];
  applyTranslations();

  const params = new URLSearchParams(window.location.search);
  const slug = params.get('slug') || 'amok-trei';
  const dish = dataset.dishBySlug.get(slug) || dataset.dishById.get(slug);
  const container = document.getElementById('dish-content');

  if (!dish) {
    container.innerHTML = `
      <div class="empty-state">
        <h1>${escapeHtml(c.notFound)}</h1>
        <p>${escapeHtml(c.notFoundText)}</p>
        <div class="empty-actions"><a href="./explore.html" class="btn btn-primary">${escapeHtml(c.browseAll)}</a></div>
      </div>
    `;
    return;
  }

  const primary = localize(dish.name, lang);
  const secondary = secondaryName(dish.name, lang);
  document.title = `${primary} — ${t.brandTitle}`;

  const photo = getDishPhoto(dataset, dish);
  const status = dataset.dishStatusById.get(dish.id);
  const recipes = (dish.recipeIds || []).map((id) => dataset.recipeById.get(id)).filter(Boolean);
  const provinces = (dish.provinceIds || []).map((id) => dataset.provinceById.get(id)).filter(Boolean);
  const cats = (dish.categoryIds || []).map((id) => dataset.categoryById.get(id)).filter(Boolean);
  const isSaved = getSavedIds().includes(dish.id);

  const firstTopCat = cats.find((x) => !x.parentId) || cats[0];
  const related = dataset.dishes
    .filter((d) => d.id !== dish.id && firstTopCat && (d.categoryIds || []).includes(firstTopCat.id))
    .slice(0, 4);

  container.innerHTML = `
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <a href="./index.html">${escapeHtml(t.navHome)}</a>
      <span>/</span>
      <a href="./explore.html">${escapeHtml(c.backExplore)}</a>
      <span>/</span>
      <span aria-current="page">${escapeHtml(primary)}</span>
    </nav>

    <div class="detail-hero">
      <figure class="detail-photo">
        ${
          photo
            ? `<img src="./${escapeHtml(photo.path)}" alt="${escapeHtml(localize(photo.alt, lang) || primary)}">`
            : `<div class="dish-placeholder"><span>🍽</span><span>${escapeHtml(t.noPhoto)}</span></div>`
        }
      </figure>

      <div>
        <div class="dish-meta-row">
          ${cats
            .filter((cat) => !cat.parentId)
            .map((cat) => `<a href="./explore.html?category=${encodeURIComponent(cat.slug)}" class="pill">${escapeHtml(cleanCategoryLabel(localize(cat.name, lang)))}</a>`)
            .join('')}
        </div>
        <h1 class="detail-title">${escapeHtml(primary)}</h1>
        ${secondary ? `<p class="detail-sub">${escapeHtml(secondary)}</p>` : ''}
        <p class="detail-description">${escapeHtml(localize(dish.description, lang))}</p>

        <div class="hero-actions">
          ${
            recipes.length
              ? `<a href="./recipe.html?id=${encodeURIComponent(recipes[0].id)}" class="btn btn-primary">${escapeHtml(c.viewRecipe)} →</a>`
              : `<span class="pill pill-accent">${escapeHtml(c.noRecipe)}</span>`
          }
          <button type="button" class="btn btn-secondary" data-save-dish="${escapeHtml(dish.id)}" aria-pressed="${isSaved}">
            ${isSaved ? `♥ ${escapeHtml(c.savedDish)}` : `♡ ${escapeHtml(c.saveDish)}`}
          </button>
        </div>

        ${
          dish.aliases?.length
            ? `<div class="tag-list"><span class="tag-label">${escapeHtml(c.aliasesTitle)}:</span>${dish.aliases.map((a) => `<span class="pill">${escapeHtml(a)}</span>`).join('')}</div>`
            : ''
        }
      </div>
    </div>

    ${
      recipes.length
        ? `
      <section class="info-panel">
        <h2>${escapeHtml(c.recipesTitle)}</h2>
        <div class="stack-sm">
          ${recipes
            .map(
              (rec) => `
            <a href="./recipe.html?id=${encodeURIComponent(rec.id)}" class="recipe-link-card">
              <span>
                <strong class="recipe-link-title">${escapeHtml(localize(rec.title, lang) || primary)}</strong>
                <span class="recipe-link-meta">${rec.ingredients?.length || 0} ingredients · ${rec.steps?.length || 0} steps</span>
              </span>
              <span class="link-arrow">${escapeHtml(c.viewRecipe)} →</span>
            </a>
          `,
            )
            .join('')}
        </div>
      </section>`
        : ''
    }

    ${status?.history ? `<section class="info-panel"><h2>${escapeHtml(c.historyTitle)}</h2><p>${escapeHtml(localize(status.history, lang))}</p></section>` : ''}
    ${status?.culturalSignificance ? `<section class="info-panel"><h2>${escapeHtml(c.cultureTitle)}</h2><p>${escapeHtml(localize(status.culturalSignificance, lang))}</p></section>` : ''}

    ${
      provinces.length
        ? `
      <section class="info-panel">
        <h2>${escapeHtml(c.regionsTitle)}</h2>
        <div class="tag-list">
          ${provinces.map((p) => `<a href="./map.html?province=${encodeURIComponent(p.slug)}" class="pill">${escapeHtml(localize(p.name, lang))}</a>`).join('')}
        </div>
      </section>`
        : ''
    }

    ${
      related.length
        ? `
      <section class="space-top">
        <h2 class="section-subtitle">${escapeHtml(c.relatedTitle)}</h2>
        <ul class="dish-grid">
          ${related.map((d) => renderDishCardHtml(dataset, d, lang)).join('')}
        </ul>
      </section>`
        : ''
    }
  `;

  bindSaveButtons(container);
  const detailBtn = container.querySelector('.hero-actions [data-save-dish]');
  if (detailBtn) {
    detailBtn.addEventListener('click', () => {
      const pressed = detailBtn.getAttribute('aria-pressed') === 'true';
      detailBtn.textContent = pressed ? `♥ ${c.savedDish}` : `♡ ${c.saveDish}`;
    });
  }
}

(async function init() {
  const dataset = await loadDataset();
  initChrome(dataset);
  renderDish(dataset);
  window.addEventListener('tok:lang-change', () => renderDish(dataset));
})();
