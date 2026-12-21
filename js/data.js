/**
 * Taste of Khmer — Plain JS Dataset Loader
 * Loads the self-contained v0.4.10 JSON files from ./data/ using standard fetch().
 */

(function () {
let cachedDataset = null;

async function fetchJson(file) {
  if (window.__TOK_DATA__ && Object.prototype.hasOwnProperty.call(window.__TOK_DATA__, file)) {
    return window.__TOK_DATA__[file];
  }
  const res = await fetch(`./data/${file}`);
  if (!res.ok) throw new Error(`Failed to load data/${file} (${res.status})`);
  return res.json();
}

async function loadDataset() {
  if (cachedDataset) return cachedDataset;

  const [
    dishesRes,
    recipesRes,
    categoriesRes,
    provincesRes,
    provinceIso,
    ingredientsRes,
    mediaRes,
    cultureRes,
    festivalsRes,
    techniquesRes,
    recordStatusRes,
  ] = await Promise.all([
    fetchJson('dishes.json'),
    fetchJson('recipes.json'),
    fetchJson('categories.json'),
    fetchJson('provinces.json'),
    fetchJson('province-iso.json'),
    fetchJson('ingredients.json'),
    fetchJson('media.json'),
    fetchJson('culture.json'),
    fetchJson('festivals.json'),
    fetchJson('techniques.json'),
    fetchJson('record-status.json'),
  ]);

  const media = mediaRes.items || [];
  const mediaById = new Map(media.map((m) => [m.id, m]));

  // Keep only dishes that have a photo in media.json
  const dishes = (dishesRes.items || []).filter(
    (d) => Array.isArray(d.mediaIds) && d.mediaIds.length > 0 && mediaById.has(d.mediaIds[0])
  );
  const dishById = new Map(dishes.map((d) => [d.id, d]));
  const dishBySlug = new Map(dishes.map((d) => [d.slug, d]));

  // Keep only recipes belonging to dishes that have a photo
  const recipes = (recipesRes.items || []).filter((r) => dishById.has(r.dishId));
  const recipeById = new Map(recipes.map((r) => [r.id, r]));

  const categories = categoriesRes.items || [];
  const provinces = provincesRes.items || [];
  const ingredients = ingredientsRes.items || [];
  const culture = cultureRes.items || [];
  const festivals = festivalsRes.items || [];
  const techniques = techniquesRes.items || [];
  const statusItems = recordStatusRes.items || [];

  const categoryById = new Map(categories.map((c) => [c.id, c]));
  const provinceById = new Map(provinces.map((p) => [p.id, p]));
  const ingredientById = new Map(ingredients.map((i) => [i.id, i]));
  const techniqueById = new Map(techniques.map((t) => [t.id, t]));

  const dishStatusById = new Map();
  const recipeStatusById = new Map();
  for (const s of statusItems) {
    if (s.collection === 'dishes') dishStatusById.set(s.id, s);
    if (s.collection === 'recipes') recipeStatusById.set(s.id, s);
  }

  // Map province ISO codes (e.g. "KH-17") -> province record
  const provinceByIso = new Map();
  for (const p of provinces) {
    const iso = provinceIso[p.slug];
    if (iso) {
      p.iso = iso;
      provinceByIso.set(iso, p);
    }
  }

  // Helper: dishes associated with each province
  const dishesByProvinceId = new Map();
  for (const d of dishes) {
    for (const pid of d.provinceIds || []) {
      if (!dishesByProvinceId.has(pid)) dishesByProvinceId.set(pid, []);
      dishesByProvinceId.get(pid).push(d);
    }
  }

  cachedDataset = {
    dishes,
    recipes,
    categories,
    topCategories: categories.filter((c) => !c.parentId),
    provinces,
    ingredients,
    media,
    culture,
    festivals,
    techniques,
    dishById,
    dishBySlug,
    recipeById,
    categoryById,
    provinceById,
    provinceByIso,
    ingredientById,
    mediaById,
    techniqueById,
    dishStatusById,
    recipeStatusById,
    dishesByProvinceId,
  };

  return cachedDataset;
}

function getDishPhoto(dataset, dish) {
  if (!dish || !dish.mediaIds || !dish.mediaIds.length) return null;
  const media = dataset.mediaById.get(dish.mediaIds[0]);
  return media || null;
}

function localize(obj, lang) {
  if (!obj) return '';
  if (typeof obj === 'string') return obj;
  return obj[lang] || obj.en || obj.km || '';
}

function secondaryName(obj, lang) {
  if (!obj || typeof obj === 'string') return '';
  const other = lang === 'km' ? obj.en : obj.km;
  const primary = localize(obj, lang);
  return other && other !== primary ? other : '';
}

function cleanCategoryLabel(text) {
  return String(text || '').replace(/\s*\([^)]*\)\s*/g, '').trim();
}

window.TOK = Object.assign(window.TOK || {}, {
  loadDataset,
  getDishPhoto,
  localize,
  secondaryName,
  cleanCategoryLabel,
});
})();
