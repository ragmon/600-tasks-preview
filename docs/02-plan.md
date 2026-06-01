# Build plan — `chemistry600` WordPress theme

## Decisions (locked)
- **Approach:** Custom **classic** WP theme + **ACF** for custom fields.
- **Ordering:** On-site **inquiry/order form** → email to `chemi2836@gmail.com` (Google Form kept as fallback).
- **Scope:** **Reusable, polished theme template** (no live deployment in this phase).
- **Language:** **Ukrainian + English** (multilingual-ready, UK default).
- **Design:** Keep the current concept (molecule / lab / blue palette) but **modernize** it and make it feel current and on-topic for chemistry.

## Local environment
- **`@wordpress/env`** (Docker) for a reproducible local WordPress — Docker + Node 20 + PHP 8.2 confirmed available.
- Theme developed in `theme/chemistry600/`, mounted into `wp-content/themes/` via `.wp-env.json`.
- Plugins activated in dev: ACF (free), Polylang (multilingual), a forms plugin (CF7 or Fluent Forms), an SEO plugin (RankMath/Yoast).
- **No ACF Pro dependency:** repeating content (facts, resources, publications) is modeled as **separate posts**, so only basic ACF fields (text, image, file, url) are needed.

## Repository structure (target)
```
600-tasks-wp/
  docs/
  .wp-env.json
  package.json                 # build tooling (SCSS -> CSS, JS bundle)
  theme/chemistry600/
    style.css                  # theme header + base
    functions.php
    inc/
      setup.php                # theme supports, menus, image sizes
      enqueue.php              # styles/scripts
      i18n.php                 # text domain, language switcher
      cpt.php                  # custom post types + taxonomy
      acf-fields.php           # ACF field groups (registered in code)
      forms.php                # order-inquiry form handling/shortcode
    template-parts/            # header, footer, hero, cards, fact, resource
    front-page.php
    page-author.php  page-contacts.php  page-resources.php
    archive-fact.php  taxonomy-fact_category.php
    single-publication.php
    assets/  (scss/, js/, images/, fonts/)
    languages/  (chemistry600.pot, uk_UA.*, en_US.*)
  demo-content/                # importable sample content (WXR + media)
```

## Content model
- **Pages:** Home, Author, Interesting Chemistry, Resources, Contacts.
- **CPT `publication`** — books/workbooks: cover, year, pages, language, description, sample PDF, order CTA.
- **CPT `resource`** — learning materials: PDF (Media Library), grade, year, author, status.
- **CPT `fact`** + **taxonomy `fact_category`** — «Цікава хімія» (household, inorganic, organic, water, brain, space, life).

## Phases & deliverables

### Phase 1 — Scaffold & tooling
Theme header, `functions.php`, theme supports (logo, menus, thumbnails, html5, editor styles, title-tag), enqueue pipeline, SCSS/JS build via npm, `.wp-env.json` up and running.

### Phase 2 — Content model
Register CPTs + taxonomy; ACF field groups in code; admin polished so the author can manage everything natively.

### Phase 3 — Design system (modern on-brand refresh)
Refined tokens (blue molecule palette + modern accent, typography scale, spacing, rounded cards, subtle motion). Build header (sticky, logo, nav, language switcher), footer, reusable card/section parts. Document in a short style guide.

### Phase 4 — Templates
Front page (hero + CTAs + about-book + publications), Author, Interesting hub + category filtering, Resources list with PDF downloads, About-book/single publication, Contacts (map + details), order-inquiry form (emails author; Google Form fallback).

### Phase 5 — Multilingual (UK + EN)
Polylang setup, translatable theme strings, `.pot` + UK/EN, language switcher, duplicated demo content.

### Phase 6 — SEO, performance, accessibility, polish
SEO plugin config + schema/OG, responsive QA, a11y pass, lazy images, minimal JS.

### Phase 7 — Packaging & handoff
Distributable theme zip, install/usage docs (incl. UK guide "how to edit content"), demo-content importer.

## Migration of existing content (available, optional in this scope)
The original content (author bio, book copy, ~42 facts across 7 categories, resource PDFs, contacts) is fully captured in `_reference-source` and `docs/01-analysis.md`, and can be packaged as importable demo content for the template.
