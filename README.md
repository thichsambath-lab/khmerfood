# Taste of Khmer (`taste-of-khmer-web`)

A bilingual (**English / ខ្មែរ**) Cambodian culinary website built purely with **semantic HTML5, plain CSS3, and vanilla JavaScript** — zero frameworks, zero bundlers, zero `node_modules`.

## Project Structure

```text
taste-of-khmer-web/
├── index.html          # Home page (hero, live search, categories, 12 featured dishes, map preview, culture)
├── explore.html        # Full-screen dish directory (search, filters, sort, 24-card infinite scroll)
├── dish.html           # Dish detail page (?slug=amok-trei)
├── recipe.html         # Interactive recipe page (serving scaler, ingredient checklist, step tracker, print)
├── kitchen.html        # My Kitchen ingredient matcher (ranked recipe matches)
├── map.html            # Interactive 25-province SVG map of Cambodia
├── culture.html        # Cambodian culinary culture articles & festival foods
├── css/
│   ├── tokens.css      # Design tokens (colors, fonts, spacing, radii, shadows)
│   ├── fonts.css       # @font-face declarations for offline Khmer & English fonts
│   └── styles.css      # Clean, commented responsive stylesheet (CSS Grid & Flexbox)
├── js/
│   ├── data.js         # Fetches and indexes the bundled JSON dataset
│   ├── common.js       # Language switcher (EN/ខ្មែរ), mobile nav, saved cookbook, dish card helper
│   ├── home.js         # Home page interactions & autocomplete
│   ├── explore.js      # Explore filters, sorting, and IntersectionObserver infinite scroll
│   ├── dish.js         # Dish detail view
│   ├── recipe.js       # Serving-size scaler, checkboxes, and step progress
│   ├── kitchen.js      # Ingredient matcher
│   ├── map.js          # Interactive 25-province SVG map
│   ├── culture.js      # Culture & festivals renderer
│   └── province-paths.js # Cambodia ADM1 SVG outline paths
├── data/               # Bundled v0.4.10 dataset (95 dishes with photos, 94 recipes, 170 ingredients, 25 provinces) + dataset-bundle.js
├── assets/
│   ├── dishes/         # 95 curated WebP dish photos (190 WebP files)
│   ├── ingredients/    # 4 WebP ingredient photos
│   └── source-photos/  # 95 original JPG source photos
├── docs/
│   └── project-audit/  # Project status, audit reports, and design notes
└── fonts/              # Self-hosted WOFF2 Khmer & English fonts
```

## How to Run Locally

Because the site loads JSON files with `fetch()`, serve it via any local static web server:

1. **VS Code Live Server** (recommended): Open this folder in VS Code, right-click `index.html`, and click **Open with Live Server**.
2. **Python**:
   ```bash
   python3 -m http.server 8080
   ```
   Then visit http://localhost:8080/.
3. **GitHub Pages**: Enable **Settings → Pages → Branch: `main` / `/ (root)`** for free static hosting.
