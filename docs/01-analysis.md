# Analysis of the existing site — `yurkokuksa.github.io/600-t`

## 1. What the site is

A single-page marketing/portfolio site for the chemistry workbook **"600 задач з хімії"** and its author **Кукса Сергій Петрович** (Serhii Kuksa), a chemistry teacher in Berdychiv, Ukraine. Built by a friend (Юра) as a learning project.

Primary goals of the site:
- Promote and let visitors **order the book** (currently via a Google Form).
- Present the **author's biography**.
- Share **"interesting chemistry" facts** as light educational content.
- Offer downloadable **learning resources** (PDFs).
- Provide **contact** details.

## 2. Tech stack (current)

### Frontend
- **React 18** via Create React App (`react-scripts` 5).
- **styled-components** for styling (+ a half-configured **Tailwind**/PostCSS setup — duplicated styling approaches).
- **react-router-dom v6** for client-side routing.
- **react-hook-form**, **AOS** (scroll animations), **react-scroll**, **lucide-react**, **spinners-react**.
- Deployed to **GitHub Pages** via a GitHub Action (`gh-pages` branch).

### Backend (Node.js)
- **Express 4 + Mongoose 7 (MongoDB) + Multer** file upload + `morgan` + `cors`.
- REST API: `GET/POST/GET:id/PUT/DELETE /api/resources` (CRUD for learning materials).
- Uploads PDFs to `server/uploads/`.
- **Not deployed anywhere.** It only runs locally. In production the "Ресурси" page reads a static `public/sourcesPage.json`, and the admin upload panel is non-functional online.

## 3. Site map / routes

| Route | Page | Notes |
|---|---|---|
| `/` | Home | Hero ("600 Задач з хімії") + 3 CTAs, About-book section, "All publications" |
| `/book` | About the book | Title, year 2024, 125 pp., Ukrainian, "for whom / why" lists |
| `/allpublication` | Other publications | |
| `/biography` | Author | Bio of Кукса Сергій Петрович |
| `/interesting` | Interesting chemistry | Hub with 7 sub-categories |
| `/interesting/{brain,household,inorganic,newlife,organic,space,water}` | Fact categories | ~42 fact entries total |
| `/sources` | Resources | PDF learning materials list (from static JSON) |
| `/contacts` | Contacts | email, phone, Berdychiv address, college link |
| `/admin`, `/admin/materials`, `/admin/soon` | Admin panel | PDF upload UI; depends on un-hosted backend; partly "Coming soon" |
| `*` | 404 | |

**Hero CTAs:** "Отримати книгу" (modal → Google Form `forms.gle/aoJP4LLRBtXmeS2dA` + sample PDF download + contacts), "Дізнатись більше" (about book), "Інші публікації".

## 4. Content inventory

- **Author bio:** 3 paragraphs (awards, title "Викладач-методист", teaching history). Portrait photo.
- **Book:** "600 задач з хімії", 2024, 125 pp., Ukrainian; selling points + "for whom" + "why" lists; cover image; sample PDF.
- **Interesting facts:** 7 categories — Побутова хімія (household, 9), Неорганічна (inorganic, 5), Органічна (organic, 6), Хімія води (water, 7), Хімія мозку (brain, 6), Хімія космосу (space, 2), Хімічна основа життя (newlife, 7). Each entry = title + paragraph (stored as JSON).
- **Resources:** PDFs (e.g. "Корозія металів...", 2008). Listed with grade/year/author/status.
- **Contacts:** `chemi2836@gmail.com`, `+38 (096) 810-30-53`, Бердичів, college `bfcpep.org.ua`.
- **Media:** ~41 chemistry-themed images + SVG icons, periodic-table graphic, molecule hero background.

## 5. Problems with the current approach (why WordPress helps)

1. **No CMS / not author-editable.** Every text or PDF change requires a developer to edit React/JSON and redeploy. The author cannot maintain it himself.
2. **Backend is not live.** The Node/Mongo admin + upload system exists in code but isn't hosted, so resource management doesn't actually work in production.
3. **Weak SEO & performance.** A client-rendered SPA on GitHub Pages = poor indexing, no server rendering, blank-page-until-JS, and SPA routing quirks (404 fallback) — bad for a site whose main goal is being found by students/teachers searching in Ukrainian.
4. **Book ordering is off-site.** "Order" just links to a Google Form — no integrated form, no analytics, no order records.
5. **Unfinished / duplicated tech.** Tailwind + styled-components both present; admin pages partly "Coming soon"; minor code typos.

## 6. Recommendations for the WordPress rebuild

### Content model (WP)
- **Pages:** Home, Author, Interesting Chemistry (hub), Resources, Contacts.
- **Custom Post Type `Publication`** (books/workbooks): cover, year, pages, language, description, "order" link/form, sample PDF.
- **Custom Post Type `Resource`** (learning materials): PDF (Media Library), grade/year, author, status — replaces the Node/Mongo system with native WP admin.
- **Custom Post Type `Fact`** + **taxonomy `Fact Category`** (household, inorganic, organic, water, brain, space, life) for "Цікава хімія".

### Features
- **Book order form** on-site (Contact Form 7 / WPForms / Fluent Forms) with email to `chemi2836@gmail.com`; keep Google Form as fallback. (Consider WooCommerce only if real online selling/payment is wanted.)
- **PDF downloads** via Media Library; no custom backend needed.
- **SEO** (Yoast/RankMath), Open Graph, sitemap, Ukrainian-first content; optional multilingual later.
- **Responsive** design matching the molecule/lab aesthetic; reuse existing images where licensing allows.
- **Contact block** with map, phone, email.

### Theme approach (to decide together)
- **Option A — Custom block theme** (FSE, `theme.json`): most modern, editable in the Site Editor, future-proof.
- **Option B — Custom classic theme** (PHP templates + ACF for custom fields): maximum layout control, familiar, robust for custom post types.
- **Option C — Starter/underscores (`_s`) or a block-theme starter** then customize.

Recommended default: **Option B (classic theme + ACF)** for precise control over the bespoke layouts and custom post types, or **Option A** if the author wants to tweak content/layout visually himself.

## 7. Open questions (for planning)

1. **Selling the book:** simple inquiry form + manual fulfillment, or real e-commerce (WooCommerce, payments, shipping)?
2. **Hosting:** where will WordPress live (managed WP host, VPS, etc.)? Domain (custom domain vs. keep github.io)?
3. **Theme approach:** block theme (visual editing) vs. classic + ACF (dev-controlled)?
4. **Language:** Ukrainian only, or also English/multilingual?
5. **Scope of "gift":** just a polished theme template, or fully migrated content + deployed live site?
6. **Branding:** keep current look/colors/logo, or refresh the design?
