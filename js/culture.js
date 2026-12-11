/**
 * culture.js — Cambodian Food Culture & Festivals Page Controller
 * Hydrates #festivals-grid and #articles-grid in culture.html with bilingual
 * festival notes, expandable <details> articles, and linked dish pills.
 */

import { loadDataset, localize } from './data.js';
import { initChrome, applyTranslations, getLang, escapeHtml } from './common.js';

const COPY = {
  en: {
    eyebrow: 'Culinary Heritage',
    title: 'Cambodian Food Culture & Festivals',
    lead: 'Explore the history, ingredients, etiquette, and seasonal festival traditions behind Khmer cuisine.',
    festivalsTitle: 'Festival Foods',
    articlesTitle: 'Culture Articles',
    readMore: 'Read full article',
    relatedDishes: 'Related dishes',
  },
  km: {
    eyebrow: 'មរតកវប្បធម៌ម្ហូប',
    title: 'វប្បធម៌ម្ហូប និងពិធីបុណ្យខ្មែរ',
    lead: 'ស្វែងយល់ពីប្រវត្តិ គ្រឿងផ្សំ សុជីវធម៌ និងម្ហូបប្រពៃណីក្នុងពិធីបុណ្យរបស់កម្ពុជា។',
    festivalsTitle: 'ម្ហូបក្នុងពិធីបុណ្យ',
    articlesTitle: 'អត្ថបទវប្បធម៌',
    readMore: 'អានអត្ថបទពេញ',
    relatedDishes: 'ម្ហូបដែលពាក់ព័ន្ធ',
  },
};

/** Populate festival food cards and expandable culture article cards. */
function renderCulture(dataset) {
  const lang = getLang();
  const c = COPY[lang];
  applyTranslations(COPY);

  const festivalsGrid = document.getElementById('festivals-grid');
  if (festivalsGrid) {
    festivalsGrid.innerHTML = dataset.festivals
      .map((f) => {
        const dishes = (f.relatedDishIds || []).map((id) => dataset.dishById.get(id)).filter(Boolean);
        return `
          <article class="culture-card">
            <h3>${escapeHtml(localize(f.name, lang))}</h3>
            <p>${escapeHtml(localize(f.description, lang))}</p>
            ${
              dishes.length
                ? `<div class="tag-list">
                    ${dishes.map((d) => `<a href="./dish.html?slug=${encodeURIComponent(d.slug)}" class="pill">${escapeHtml(localize(d.name, lang))}</a>`).join('')}
                  </div>`
                : ''
            }
          </article>
        `;
      })
      .join('');
  }

  const articlesGrid = document.getElementById('articles-grid');
  if (articlesGrid) {
    articlesGrid.innerHTML = dataset.culture
      .map((art) => {
        const dishes = (art.relatedDishIds || []).map((id) => dataset.dishById.get(id)).filter(Boolean);
        const isHash = window.location.hash === `#${art.slug}`;
        return `
          <article class="culture-card" id="${escapeHtml(art.slug)}">
            <h3>${escapeHtml(localize(art.title, lang))}</h3>
            <p>${escapeHtml(localize(art.summary, lang))}</p>
            <details ${isHash ? 'open' : ''}>
              <summary class="culture-summary-toggle">${escapeHtml(c.readMore)}</summary>
              <div class="culture-body">${escapeHtml(localize(art.body, lang))}</div>
            </details>
            ${
              dishes.length
                ? `<div class="tag-list">
                    <span class="tag-label">${escapeHtml(c.relatedDishes)}:</span>
                    ${dishes
                      .slice(0, 5)
                      .map((d) => `<a href="./dish.html?slug=${encodeURIComponent(d.slug)}" class="pill">${escapeHtml(localize(d.name, lang))}</a>`)
                      .join('')}
                  </div>`
                : ''
            }
          </article>
        `;
      })
      .join('');
  }
}

(async function init() {
  const dataset = await loadDataset();
  initChrome(dataset, COPY);
  renderCulture(dataset);
  window.addEventListener('tok:lang-change', () => renderCulture(dataset));
})();
