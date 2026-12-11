/**
 * home.js — Home Page Controller
 * Populates hero stats, live search autocomplete, category cards, 12 featured dishes,
 * interactive Cambodia SVG map preview, and culture cards into index.html.
 */

import { loadDataset, getDishPhoto, localize, cleanCategoryLabel } from './data.js';
import { initChrome, applyTranslations, renderDishCardHtml, bindSaveButtons, getLang, escapeHtml, UI_TEXT } from './common.js';
import { PROVINCE_MAP_VIEWBOX, PROVINCE_PATHS } from './province-paths.js';

const HOME_COPY = {
  en: {
    eyebrow: 'Cambodian Culinary Archive',
    heroTitle: 'Taste of Khmer',
    heroLead: 'Explore authentic Cambodian dishes, traditional recipes, local ingredients, and regional specialties across all 25 provinces — in Khmer and English.',
    ctaExplore: 'Explore All Dishes',
    ctaKitchen: 'Open My Kitchen',
    statDishes: 'Traditional Dishes',
    statRecipes: 'Step-by-Step Recipes',
    statPhotos: 'Curated Food Photos',
    statProvinces: 'Provinces Mapped',
    searchTitle: 'Find a Cambodian dish',
    searchLead: 'Type a dish name in English or Khmer to jump directly to its recipe.',
    catEyebrow: 'Browse by course',
    catTitle: 'Categories',
    catLead: 'Start with soups and stews, main dishes, rice & noodles, or traditional Khmer desserts.',
    catAll: 'View all dishes →',
    featEyebrow: 'Featured dishes',
    featTitle: 'Popular Khmer Classics',
    featLead: 'Twelve documented Cambodian dishes with curated photography and bilingual recipes.',
    featAll: 'Explore all 107 dishes →',
    mapEyebrow: 'Regional cuisine',
    mapTitle: 'Food Across Cambodia’s 25 Provinces',
    mapLead: 'From Kampot pepper crab on the coast to Battambang dishes and Siem Reap noodles — click any province on our interactive map to discover local specialties.',
    mapCta: 'Explore the Regional Map',
    cultureEyebrow: 'Culinary heritage',
    cultureTitle: 'Culture & Traditions',
    cultureLead: 'Learn about kroeung herb pastes, fermented prahok, royal Khmer cooking, and festival foods.',
    cultureAll: 'Read all culture articles →',
  },
  km: {
    eyebrow: 'បណ្ណាល័យម្ហូបខ្មែរ',
    heroTitle: 'រសជាតិខ្មែរ',
    heroLead: 'ស្វែងយល់ពីម្ហូបប្រពៃណីខ្មែរ រូបមន្តធ្វើម្ហូប គ្រឿងផ្សំក្នុងស្រុក និងម្ហូបប្រចាំតំបន់ទូទាំង ២៥ រាជធានី-ខេត្ត ជាភាសាខ្មែរ និងអង់គ្លេស។',
    ctaExplore: 'ស្វែងរកម្ហូបទាំងអស់',
    ctaKitchen: 'បើកផ្ទះបាយខ្ញុំ',
    statDishes: 'ម្ហូបប្រពៃណី',
    statRecipes: 'រូបមន្តលម្អិត',
    statPhotos: 'រូបភាពម្ហូប',
    statProvinces: 'រាជធានី-ខេត្ត',
    searchTitle: 'ស្វែងរកម្ហូបខ្មែរ',
    searchLead: 'វាយឈ្មោះម្ហូបជាភាសាខ្មែរ ឬអង់គ្លេស ដើម្បីចូលមើលរូបមន្តភ្លាមៗ។',
    catEyebrow: 'ជ្រើសរើសតាមប្រភេទ',
    catTitle: 'ប្រភេទម្ហូប',
    catLead: 'ចាប់ផ្ដើមជាមួយសម្ល ម្ហូបគោល បាយ និងមី ឬបង្អែមខ្មែរ។',
    catAll: 'មើលម្ហូបទាំងអស់ →',
    featEyebrow: 'ម្ហូបពេញនិយម',
    featTitle: 'ម្ហូបខ្មែរដ៏ល្បីល្បាញ',
    featLead: 'ម្ហូបខ្មែរ ១២ មុខដែលមានរូបភាព និងរូបមន្តពីរភាសា។',
    featAll: 'ស្វែងរកម្ហូបទាំង ១០៧ មុខ →',
    mapEyebrow: 'ម្ហូបប្រចាំតំបន់',
    mapTitle: 'ម្ហូបតាមខេត្តទាំង ២៥ នៃកម្ពុជា',
    mapLead: 'ពីក្ដាមម្រេចកំពតនៅតំបន់ឆ្នេរ រហូតដល់ម្ហូបបាត់ដំបង និងនំបញ្ចុកសៀមរាប — ចុចលើខេត្តណាមួយលើផែនទីដើម្បីមើលម្ហូបប្រចាំតំបន់។',
    mapCta: 'បើកផែនទីម្ហូបតាមខេត្ត',
    cultureEyebrow: 'មរតកវប្បធម៌ម្ហូប',
    cultureTitle: 'វប្បធម៌ និងប្រពៃណី',
    cultureLead: 'ស្វែងយល់ពីគ្រឿងបុក ប្រហុក ម្ហូបរាជវាំង និងម្ហូបប្រពៃណីក្នុងពិធីបុណ្យ។',
    cultureAll: 'អានអត្ថបទវប្បធម៌ទាំងអស់ →',
  },
};

const FEATURED_CATEGORIES = ['cat-soups-stews', 'cat-main-dishes', 'cat-rice-noodles', 'cat-desserts'];

function renderHome(dataset) {
  const lang = getLang();
  const t = UI_TEXT[lang];
  applyTranslations(HOME_COPY);

  // 1. Update dataset counts
  document.getElementById('stat-dishes').textContent = String(dataset.dishes.length);
  document.getElementById('stat-recipes').textContent = String(dataset.recipes.length);
  document.getElementById('stat-photos').textContent = String(dataset.dishes.filter((d) => d.mediaIds?.length).length);
  document.getElementById('stat-provinces').textContent = String(dataset.provinces.length);

  // 2. Update search placeholder
  const searchInput = document.getElementById('home-search-input');
  if (searchInput) searchInput.placeholder = t.searchPlaceholder;

  // 3. Render 4 category cards
  const categoriesEl = document.getElementById('home-categories');
  categoriesEl.innerHTML = FEATURED_CATEGORIES.map((catId) => {
    const cat = dataset.categoryById.get(catId);
    if (!cat) return '';
    const matching = dataset.dishes.filter((d) => (d.categoryIds || []).includes(catId));
    const sampleDish = matching.find((d) => getDishPhoto(dataset, d));
    const photo = getDishPhoto(dataset, sampleDish);
    return `
      <a class="category-card" href="./explore.html?category=${encodeURIComponent(cat.slug)}">
        ${photo ? `<img src="./${escapeHtml(photo.path)}" alt="${escapeHtml(cleanCategoryLabel(localize(cat.name, lang)))}" loading="lazy">` : ''}
        <div class="category-card-body">
          <h3 class="category-card-title">${escapeHtml(cleanCategoryLabel(localize(cat.name, lang)))}</h3>
          <span class="category-card-count">${escapeHtml(t.dishesCount(matching.length))}</span>
        </div>
      </a>
    `;
  }).join('');

  // 4. Render 12 featured dish cards
  const featuredEl = document.getElementById('home-featured');
  const featuredDishes = dataset.dishes.filter((d) => getDishPhoto(dataset, d)).slice(0, 12);
  featuredEl.innerHTML = featuredDishes.map((d) => renderDishCardHtml(dataset, d, lang)).join('');
  bindSaveButtons(featuredEl);

  // 5. Render interactive Cambodia SVG map preview
  const mapWrap = document.getElementById('home-map-wrap');
  mapWrap.innerHTML = `
    <svg viewBox="${PROVINCE_MAP_VIEWBOX}" class="map-svg" role="img" aria-label="Map of Cambodia">
      ${PROVINCE_PATHS.map((p) => {
        const prov = dataset.provinceByIso.get(p.iso);
        const count = prov ? (dataset.dishesByProvinceId.get(prov.id) || []).length : 0;
        return `<path d="${p.d}" class="map-province ${count ? 'has-dishes' : ''}" data-iso="${p.iso}"><title>${escapeHtml(prov ? localize(prov.name, lang) : p.name)}</title></path>`;
      }).join('')}
    </svg>
  `;
  mapWrap.querySelectorAll('.map-province').forEach((el) => {
    el.addEventListener('click', () => {
      const prov = dataset.provinceByIso.get(el.getAttribute('data-iso'));
      if (prov) window.location.href = `./map.html?province=${encodeURIComponent(prov.slug)}`;
    });
  });

  // 6. Render 4 culture article cards
  const cultureEl = document.getElementById('home-culture');
  cultureEl.innerHTML = dataset.culture
    .slice(0, 4)
    .map(
      (art) => `
      <article class="culture-card">
        <h3><a href="./culture.html#${encodeURIComponent(art.slug)}">${escapeHtml(localize(art.title, lang))}</a></h3>
        <p>${escapeHtml(localize(art.summary, lang))}</p>
      </article>
    `,
    )
    .join('');
}

function bindSearch(dataset) {
  const form = document.getElementById('home-search-form');
  const input = document.getElementById('home-search-input');
  const list = document.getElementById('home-autocomplete');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = input.value.trim();
    window.location.href = q ? `./explore.html?q=${encodeURIComponent(q)}` : './explore.html';
  });

  input.addEventListener('input', () => {
    const lang = getLang();
    const q = input.value.trim().toLowerCase();
    if (!q) {
      list.hidden = true;
      list.innerHTML = '';
      return;
    }
    const matches = dataset.dishes
      .filter((d) => {
        const hay = [d.name?.en, d.name?.km, ...(d.aliases || []), ...(d.transliterations || [])]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 7);

    if (!matches.length) {
      list.hidden = true;
      return;
    }
    list.innerHTML = matches
      .map(
        (d) => `
      <li class="autocomplete-item">
        <a href="./dish.html?slug=${encodeURIComponent(d.slug)}">
          <span>${escapeHtml(localize(d.name, lang))}</span>
          <span class="autocomplete-sub">${escapeHtml(lang === 'km' ? d.name?.en || '' : d.name?.km || '')}</span>
        </a>
      </li>`,
      )
      .join('');
    list.hidden = false;
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-box')) list.hidden = true;
  });
}

(async function init() {
  const dataset = await loadDataset();
  initChrome(dataset, HOME_COPY);
  bindSearch(dataset);
  renderHome(dataset);
  window.addEventListener('tok:lang-change', () => renderHome(dataset));
})();
