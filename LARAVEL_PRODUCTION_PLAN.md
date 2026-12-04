# The Strategic Desk — Production Full-Stack Architecture & Launch Plan (PHP Laravel + MySQL)

**Document Role:** Full-Stack Developer & Security Architect Blueprint  
**Publication:** The Strategic Desk (UK Independent Geopolitical Publication)  
**Target Stack:** PHP 8.3+ · Laravel 11/12 · MySQL 8.0+ (InnoDB) · Blade + Tailwind CSS (Vite) · Minimal Vanilla JS · Cloudflare CDN  
**Core Mandate:** Authoritative newsroom UX, zero-bloat concise codebase, international performance, S-SDLC security, UK/EU & Google policy compliance, and high-intent geopolitical SEO.

---

## 1. Executive Architecture & Code-Efficiency Principles

To move cleanly from the static HTML prototype in `html file/` to a fast, maintainable, multi-author international publication without code bloat:

1. **Monolith-First Simplicity (Blade + Minimal JS):** No SPA framework overhead (no React/Vue/Next hydration cost). Server-rendered Laravel Blade views deliver near-instant First Contentful Paint (`FCP`) and 100% crawlable HTML for Googlebot and social scrapers.
2. **Short, Reusable Code Rules:**
   - **Anonymous Blade Components (`resources/views/components/`):** One `<x-layouts.app>` shell, `<x-article-card>`, `<x-article-row>`, `<x-desk-badge>`, `<x-team-card>`, and `<x-cookie-banner>` — zero duplicated headers/footers across templates.
   - **Eloquent Query Scopes:** Keep controllers under 15 lines per method using `Article::published()->forDesk($desk)->latest('published_at')`.
   - **Form Requests + Policies:** Move all validation out of controllers into `StoreArticleRequest`, `UpdateTeamMemberRequest`, `InviteUserRequest`, and enforce authorization via Laravel `Policy` classes (`ArticlePolicy`, `UserPolicy`, `TeamMemberPolicy`).
   - **Unified Admin-to-Public Sync (Live DB):** Adding or editing an article, breaking briefing, user permission, or **team member** (e.g., Glodi, Sana Tareen, Hayat Nazia, Hafsa Qadri, Sarina Tareen, Muhammad Waseem Idrees) in the Admin Panel updates MySQL, flushes targeted cache keys, and immediately updates the public Home page, Desk pages, Contributors Desk, and Article Author boxes.

### Target Laravel Folder Structure (Lean)
```text
app/
├── Http/
│   ├── Controllers/
│   │   ├── Public/ (HomeController, DeskController, ArticleController, ContributorController, ResearchController, PageController)
│   │   └── Admin/  (DashboardController, ArticleController, TeamMemberController, UserController, SiteSettingController)
│   ├── Middleware/ (SecurityHeaders.php, EnforceAdminAccess.php)
│   └── Requests/   (ArticleRequest.php, TeamMemberRequest.php, UserRequest.php, ContactRequest.php)
├── Models/         (Article, Desk, TeamMember, User, Tag, ResearchReport, ContactMessage, CookieConsent, AuditLog, SiteSetting)
├── Policies/       (ArticlePolicy, TeamMemberPolicy, UserPolicy)
└── Services/       (ImageProcessor.php, SeoMetaService.php, CacheInvalidator.php)
resources/
├── views/
│   ├── components/ (layout.blade.php, admin-layout.blade.php, article-card.blade.php, cookie-banner.blade.php, seo-head.blade.php)
│   ├── public/     (home, desk, article, research, contributors, subscribe, about, contact, policies)
│   └── admin/      (login, dashboard, articles, editor, team, users)
├── css/app.css     (Compiled Tailwind v3/v4 + editorial tokens)
└── js/app.js       (Compiled minimal vanilla JS: nav, search, theme, cookie consent, progress bar)
```

---

## 2. MySQL 8.0 Database Design & Connection Security

### 2.1 Normalized Relational Schema (`utf8mb4_unicode_ci`, InnoDB)

| Table | Key Columns & Constraints | Purpose |
| :--- | :--- | :--- |
| `users` | `id`, `name`, `email` (UNIQUE), `password` (Argon2id/Bcrypt), `role` (ENUM: `founder`,`managing_editor`,`desk_editor`,`contributor`), `can_access_admin` (BOOL), `permissions` (JSON), `last_login_at`, `remember_token`, `timestamps`, `softDeletes` | Staff login & granular Admin Panel RBAC |
| `team_members` | `id`, `user_id` (FK nullable), `slug` (UNIQUE), `name`, `position`, `desk_label`, `bio_short` (VARCHAR 300), `bio_full` (TEXT), `responsibilities` (TEXT nullable), `specializations` (JSON), `photo_path`, `focal_point` (VARCHAR 24 default `50% 38%`), `display_order` (INT), `is_active` (BOOL), `timestamps` | Powers Contributors Desk (`/contributors`), Home strip, Article author boxes, and Admin Team tab |
| `desks` | `id`, `name`, `slug` (UNIQUE), `description`, `meta_title`, `meta_description`, `sort_order` | The 4 desks (`geopolitics`, `economics-trade`, `defence-security`, `energy-resources`) |
| `articles` | `id`, `desk_id` (FK), `author_id` (FK -> `team_members`), `title`, `slug` (UNIQUE), `standfirst`, `body_markdown` (MEDIUMTEXT), `body_html` (MEDIUMTEXT sanitized), `article_type` (ENUM: `analysis`,`briefing`,`report`), `featured_image`, `image_caption`, `read_minutes` (TINYINT), `status` (ENUM: `draft`,`scheduled`,`published`), `is_breaking` (BOOL), `is_editors_pick` (BOOL), `show_on_homepage` (BOOL), `published_at` (DATETIME INDEX), `seo_title`, `seo_description`, `focus_keyword`, `views_count`, `timestamps`, `softDeletes` | Core editorial publishing table |
| `tags` & `article_tag` | `tags(id, name, slug UNIQUE)` · `article_tag(article_id, tag_id PK)` | Topic clustering & internal SEO linking |
| `research_reports` | `id`, `desk_id` (FK), `title`, `slug` (UNIQUE), `summary`, `pages_count`, `price_gbp` (DECIMAL 8,2), `cover_image`, `published_at`, `is_active` | Powers `/research` catalog |
| `contact_messages` | `id`, `name`, `email`, `subject`, `message`, `ip_hash` (CHAR 64), `status` (ENUM: `new`,`replied`,`archived`), `created_at` | Contact & article pitch submissions |
| `cookie_consents` | `id`, `consent_id` (UUID), `analytics` (BOOL), `preferences` (BOOL), `marketing` (BOOL), `policy_version`, `ip_hash` (CHAR 64), `consented_at` | UK GDPR / PECR proof-of-consent log |
| `audit_logs` | `id`, `user_id` (FK), `action`, `target_type`, `target_id`, `ip_hash`, `meta` (JSON), `created_at` | Immutable security & editorial accountability trail |
| `site_settings` | `key` (PK), `value` (TEXT), `updated_by` (FK), `updated_at` | Tagline, edition label, breaking banner override, Substack URL |

**Indexing Strategy for Speed:**
- Composite index on `articles(status, published_at DESC)` for instant homepage & RSS queries.
- Composite index on `articles(desk_id, status, published_at DESC)` for Desk pages.
- `FULLTEXT(title, standfirst, body_markdown)` on `articles` for fast native MySQL search (replacing external search servers until scale demands Meilisearch).

### 2.2 Database Connection Security Hardening

1. **TLS/SSL Encrypted DB Transport:** Require TLS between Laravel app server and MySQL server (`MYSQL_ATTR_SSL_CA=/etc/ssl/certs/db-ca.pem`, `MYSQL_ATTR_SSL_VERIFY_SERVER_CERT=true` in `config/database.php`).
2. **Least-Privilege Database Accounts (Dual-User Split):**
   - `tsd_app_runtime` (used by `.env` in production): Granted **ONLY** `SELECT, INSERT, UPDATE, DELETE` on `tsd_prod.*` — **no** `DROP`, `ALTER`, `CREATE`, `GRANT`, `FILE`, or `SUPER`.
   - `tsd_migrator` (used exclusively by CI/CD deploy step): Granted schema DDL rights during deployment only.
3. **Private Network Isolation:** Bind MySQL to private VPC subnet (`10.x.x.x` or `127.0.0.1`), firewall port `3306` from the public internet, disable remote `root` login.
4. **Parameterized Queries Only:** Strictly use Eloquent ORM and query builder bindings (`?`). Enforce `PDO::ATTR_EMULATE_PREPARES => false` and strict SQL mode (`strict => true`) in `config/database.php`.
5. **Secrets & Encryption at Rest:**
   - Never commit `.env`; store production secrets in server secret manager / encrypted CI secrets.
   - Use Laravel's `encrypted` Eloquent cast (`APP_KEY` AES-256-CBC) if storing sensitive contact notes or private tokens.
   - Enable automated daily encrypted `mysqldump` / snapshot backups stored off-site (UK/EU region) with 30-day retention and monthly restore verification.

---

## 3. SDLC & S-SDLC (Secure Software Development Lifecycle)

| Phase | SDLC Deliverables | S-SDLC Security Activities & Gate |
| :--- | :--- | :--- |
| **1. Discovery & Requirements** | Finalize desk taxonomy, team workflow, editorial roles, and UK/global compliance scope. | **Threat Modeling (STRIDE):** Map threats for login, file upload, rich-text XSS, and PII forms. Classify data (`Public`, `Internal`, `PII`). |
| **2. Architecture & Design** | ER diagram, Blade component kit, Tailwind Vite build, URL routing (`/geopolitics/{slug}`). | **Design Gate:** Define RBAC matrix (`Founder` vs `Managing Editor` vs `Desk Editor`), CSP policy, TLS DB config, and Cookie Consent v2 architecture. |
| **3. Secure Implementation** | Build migrations, models, controllers, Blade views, and Admin Panel CRUD. | **Secure Coding:** Blade `{{ }}` auto-escaping, `mews/purifier` or Markdown-to-safe-HTML, FormRequest strict types, CSRF on all mutations, Argon2id hashing. |
| **4. Testing & QA** | PHPUnit feature tests, mobile responsiveness tests (`360px`, `768px`, `1280px`), Lighthouse CWV check. | **Security Verification:** Run `composer audit`, `npm audit`, Larastan/PHPStan static analysis, automated auth/RBAC tests (verify restricted users get `403`), and OWASP ZAP baseline scan. |
| **5. Hardened Deployment** | Provision NGINX + PHP-FPM 8.3 + MySQL 8 + Redis + Cloudflare; run migrations & asset build. | **Pre-Launch Checkpoint:** All Critical/High findings = 0, `.env` `APP_DEBUG=false`, HTTPS/HSTS active, DB runtime least-privilege verified. |
| **6. Operations & Maintenance** | Weekly editorial publishing, backups, Search Console monitoring, Core Web Vitals tracking. | **Continuous Security:** Automated Dependabot patches, failed-login alerting, `audit_logs` review, quarterly backup restore drill. |

---

## 4. Security Checkpoints (Mandatory Pre-Launch Gates)

Every release must pass these concrete checkpoints before production deployment:

- [ ] **Authentication & Brute-Force Protection:** Passwords hashed with `Argon2id` (`BCRYPT_ROUNDS=12` fallback); login route rate-limited (`throttle:5,1` per IP+email); session cookie flags `HttpOnly=true`, `Secure=true`, `SameSite=Lax`; optional TOTP 2FA (`pragmarx/google2fa`) enabled for `Founder` & `Managing Editor`.
- [ ] **Server-Side RBAC Enforcement:** Every `/admin/*` route protected by `auth` + `EnforceAdminAccess` (`can_access_admin === true`) + fine-grained Laravel Policies (`Gate::authorize('manage-users')`) — a `Founder` can grant/revoke Admin access, and cannot delete/demote themselves accidentally.
- [ ] **XSS & Rich-Text Sanitization:** Write articles in Markdown or TipTap JSON; sanitize rendered HTML via strict allowlist (`h2, h3, p, strong, em, blockquote, a[href], img[src|alt]`) stripping `<script>`, `onerror`, and `javascript:` URIs.
- [ ] **Secure Image Uploads (Team Portraits & Article Covers):** Validate real magic-byte MIME (`jpeg, png, webp`), max 5 MB, re-encode via Intervention Image / GD into stripped `.webp` + fallback `.jpg` (destroys embedded EXIF/GPS & polyglot payloads), rename to UUID, store outside executable PHP directories (`storage/app/public` served via symlink with PHP execution disabled in `/storage` NGINX location).
- [ ] **Security Headers Middleware:**
  - `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload`
  - `Content-Security-Policy` (nonce-based scripts, strict `img-src 'self' data: https:`, `frame-ancestors 'none'`)
  - `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- [ ] **Production Lockdowns:** `APP_DEBUG=false`, `APP_ENV=production`, directory listing off, `.git` / `.env` / `vendor/` blocked at NGINX, Cloudflare WAF active against bots and credential stuffing.

---

## 5. Cookies Permission, Consent & Google Consent Mode v2

To comply with **UK GDPR, PECR (UK), EU GDPR/ePrivacy**, and **Google EU User Consent Policy**:

1. **Zero Pre-Consent Non-Essential Cookies:**
   - **Strictly Necessary (Always Active):** `laravel_session`, `XSRF-TOKEN`, and `tsd_consent` preference cookie. Exempt from opt-in under PECR/GDPR.
   - **Preferences (Opt-In / Functional):** `tsd_theme` (Light/Dark preference).
   - **Analytics (Default DENIED until Opt-In):** Google Analytics 4 (`_ga`) loads **only** after explicit consent.
   - **Marketing / Third-Party Embeds (Default DENIED until Opt-In):** Substack newsletter widgets or embedded media.
2. **Google Consent Mode v2 (Required for EEA/UK traffic using Google tags):**
   - Initialize `gtag('consent', 'default', { ad_storage: 'denied', analytics_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', wait_for_update: 500 })` in `<head>` before any Google tag.
   - On `"Accept all"` or custom save, invoke `gtag('consent', 'update', { analytics_storage: 'granted', ... })` and `POST /consent` to store a lightweight pseudonymous record in `cookie_consents`.
3. **Banner UX Rules (Compliant & Clean):**
   - Equal prominence for **"Accept all"**, **"Reject non-essential"**, and **"Manage preferences"** (no dark-pattern pre-ticked boxes, no nudging colors).
   - Persistent **"Cookie Settings"** link in the site footer allowing instant withdrawal or modification at any time.

---

## 6. Google Policies & International Market Readiness

### 6.1 Google Search, News & Publisher Policies Compliance
- **Google Search Essentials & Spam Policies:** Original reporting only; zero scraped/auto-generated filler; clean `rel="canonical"` on every page; `<meta name="robots" content="noindex, nofollow">` on `/admin*`, `/login`, `/404`, and search result URLs (`/search?q=*`).
- **Google News & Discover Readiness:**
  - `NewsArticle` JSON-LD structured data on every article (`headline`, `datePublished` ISO-8601, `dateModified`, `author` array with `Person` `url` pointing to `/contributors/{slug}`, `publisher` `NewsMediaOrganization` with logo).
  - High-resolution cover images (`>= 1200px` wide) paired with `<meta name="robots" content="max-image-preview:large">`.
  - Dedicated `/news-sitemap.xml` covering articles published in the last 48 hours alongside `/sitemap.xml`.
- **Google E-E-A-T Trust Signals:**
  - Dedicated transparent pages linked in the footer: **About Us**, **Contributors Desk** (real photos, verified academic/research credentials, direct author links), **Editorial & Fact-Checking Policy**, **Corrections Policy**, and **Ownership & Contact** (`GNtoya76@gmail.com`).

### 6.2 International Market Readiness (UK Startup → Global Readership)
- **Regional Edge Delivery:** Serve via Cloudflare CDN with `en-GB` primary locale (`<html lang="en-GB">`) and clean `hreflang="en-GB"` / `x-default` architecture ready for future regional editions (`en-US`, `fr`, `ar`) without URL restructuring.
- **Timezone & Date Standards:** Store all timestamps in **UTC** in MySQL; render canonical UK editorial dates (`2 December 2026`) in HTML `<time datetime="2026-12-02T09:00:00Z">` with optional client-side localized tooltip.
- **Currency & Subscription Clarity:** Display transparent GBP (`£15/month`, `£20/month`) pricing cleanly; route payments externally via Substack or future Stripe Checkout (with international card/Apple Pay/Google Pay support and zero raw card data touching our Laravel server — PCI-DSS SAQ-A compliant).
- **International Privacy Reach:** Covers **UK GDPR + EU GDPR** (consent + data access/deletion request contact) and **CCPA/CPRA** ("Do Not Sell or Share Personal Information" disclosure in Privacy Policy).

---

## 7. The Strategic Desk's Own Website Policies (Required Pages)

Publish these concise, plain-English policies linked cleanly in the footer (`Privacy · Terms · Editorial Policy · Cookie Settings`):

1. **Privacy Policy (`/privacy`):** Data controller identity (The Strategic Desk, UK), lawful bases for contact forms, pitches, newsletter emails, and analytics; retention periods (e.g., 12 months for contact enquiries); user rights (access, erasure, portability); DPO/contact email (`GNtoya76@gmail.com`).
2. **Cookie Policy (`/cookies`):** Clear table listing every cookie name, provider, purpose, category, and expiry duration + button to reopen the Cookie Preference modal.
3. **Terms of Use (`/terms`):** UK governing law (England & Wales), copyright & fair-quotation rules for articles/research reports, acceptable use, disclaimer (analytical commentary, not financial/investment advice).
4. **Editorial Standards, Independence & Corrections Policy (`/editorial-policy`):** Editorial independence charter, source verification standards, clear labelling of `Analysis` vs `Briefing` vs `Report` vs `Breaking`, transparent corrections log policy, and AI-use disclosure (human-authored, editor-reviewed journalism).
5. **Contributor & Pitch Guidelines (`/contributors-guidelines`):** Submission standards, originality warranty, conflict-of-interest disclosure, and pitch format.

---

## 8. Mobile-Friendly & High-Speed Optimization Plan

### Core Web Vitals Targets (Mobile & Desktop)
- **LCP (Largest Contentful Paint):** `< 1.8s` | **INP:** `< 100ms` | **CLS:** `< 0.04` | **Lighthouse Score:** `95+`

### Concrete Optimization Tactics
1. **Drop Tailwind CDN in Production:** Compile Tailwind via Vite (`npm run build`), purging unused classes so total CSS is **~12–18 KB gzipped** (eliminates ~300 KB runtime JS parser from the browser).
2. **Responsive Images & Zero CLS:**
   - Convert all article covers and team portraits on upload into responsive WebP (`400w`, `800w`, `1200w`) with `srcset` + `sizes`, explicit `width`/`height`, `decoding="async"`, `fetchpriority="high"` on the hero image, and `loading="lazy"` on everything below the fold.
3. **Font Optimization:** Self-host `Playfair Display` & `Inter` `.woff2` subsets (`latin`) with `font-display: swap` and `<link rel="preload">` for the headline serif weight — eliminates third-party DNS lookup latency.
4. **Laravel + Server Caching Stack:**
   - PHP 8.3 **OPcache + JIT** enabled.
   - `php artisan config:cache`, `route:cache`, `view:cache`, `event:cache` in CI/CD deploy.
   - **Redis Page/Fragment Cache** for anonymous public views (`home`, `desk` pages, `contributors` grid) with instant event-driven invalidation whenever an Editor publishes/updates an article or team profile.
   - **Cloudflare Edge Cache Rules:** Cache static `/build/*` & `/storage/images/*` for 1 year (`immutable`); **explicitly bypass edge cache** for `/admin*`, `/login`, `/consent`, and any request carrying a `laravel_session` cookie.
5. **Mobile UX Polish:** Preserve the exact `360px` single-column stack, compact sticky masthead, horizontally scrollable quick-nav pill strip, `44×44px` minimum tap targets on every link/button/modal control, and swipeable Editor's Picks.

---

## 9. SEO & Keyword Optimization Strategy

### 9.1 Technical SEO Checklist
- **Clean URLs:** `/{desk-slug}/{article-slug}` (e.g., `/geopolitics/red-sea-maritime-deterrence`), `/contributors/{slug}`, `/research/{slug}`.
- **Automated XML Sitemaps:** Dynamic `/sitemap.xml` (pages, desks, articles, contributors, research) + `/news-sitemap.xml` (last 48h articles for Google News) pinged cleanly on publish.
- **Structured Data (JSON-LD):**
  - Global `NewsMediaOrganization` + `WebSite` (with `SearchAction`).
  - Article pages: `NewsArticle` + `BreadcrumbList`.
  - Contributor pages: `ProfilePage` + `Person` (`jobTitle`, `knowsAbout`, `alumniOf`, `image`, `sameAs`).
- **Social Meta:** Dynamic Open Graph (`og:title`, `og:description`, `og:image` `1200×630`, `article:published_time`, `article:section`) + Twitter/X `summary_large_image` cards.

### 9.2 Keyword Optimization Matrix (High-Intent International Topics)

| Site Section | Primary Keywords (High Intent) | Long-Tail & Topical Clusters | Meta Title / H1 Formula |
| :--- | :--- | :--- | :--- |
| **Homepage** | `independent geopolitical analysis`, `international affairs publication`, `strategic intelligence briefings` | `global geopolitics economics security energy analysis`, `UK geopolitical publication` | `The Strategic Desk — Independent Geopolitical Analysis & Intelligence` |
| **Geopolitics Desk** | `geopolitical analysis`, `great power competition`, `international order` | `Red Sea maritime deterrence analysis`, `South Asia strategic triangle`, `shifting global alliances 2026` | `Geopolitics Analysis & Briefings — The Strategic Desk` |
| **Economics & Trade** | `geoeconomics analysis`, `sovereign debt restructuring`, `sanctions and supply chains` | `rare earth supply chain geopolitics Europe`, `bilateral currency swaps statecraft`, `carbon border tariffs trade impact` | `Economics & Trade Statecraft — The Strategic Desk` |
| **Defence & Security** | `defence and security analysis`, `hybrid deterrence`, `military strategy` | `undersea cable security NATO deterrence`, `Arctic early warning radar modernisation`, `autonomous naval drones blockade` | `Defence & Security Intelligence — The Strategic Desk` |
| **Energy & Resources** | `energy geopolitics`, `global energy security`, `critical minerals supply` | `North Sea offshore energy compact`, `LNG term contracts Asian demand`, `energy transition grid bottlenecks` | `Energy & Resources Geopolitics — The Strategic Desk` |
| **Research & Contributors** | `geopolitical research reports`, `foreign policy analysts`, `security risk specialists` | `custom geopolitical risk briefing UK`, `Quaid-i-Azam defense strategic studies analysts`, `Pakistan foreign policy researchers` | `{Name}, {Role} — Contributors Desk \| The Strategic Desk` |

**On-Page SEO Rules Built into the Admin Editor:**
- Admin New Article form enforces/guides: `Focus Keyword` field, live SEO Title length counter (`50–60 chars`), Meta Description / Standfirst length (`140–155 chars`), automatic slug generator, mandatory image `alt` text field, and internal cross-desk link suggestions.

---

## 10. Critical Plan Review & Improvised Improvements (Self-Audit)

After analyzing the initial architecture above as a senior full-stack architect, **7 subtle failure modes and optimization gaps** were identified and resolved below:

| # | Gap Identified in Initial Plan | Improvised Production Upgrade |
| :--- | :--- | :--- |
| **1** | **Cache Poisoning / Admin Leak on CDN:** Putting Cloudflare in front of Laravel can accidentally cache an authenticated Admin view or CSRF token if rules are too broad. | Add strict `Cache-Control: private, no-store` on `/admin*`, `/login`, `/subscribe`, `/contact` + Cloudflare Cache Rule: *Bypass when `Cookie` contains `laravel_session` or path starts with `/admin`*. |
| **2** | **XSS Risk in Rich-Text Article Editor:** Storing raw HTML directly from a `textarea` leaves an XSS vector if an account is compromised. | Store **Markdown** (or structured TipTap JSON) in `body_markdown` and render via `league/commonmark` with `html_input => 'strip'` + `allow_unsafe_links => false` — kills stored XSS at the architecture layer. |
| **3** | **Duplicate Content Across Desks & Pagination:** Filtered desk URLs (`/geopolitics?type=briefing&page=2`) can dilute crawl budget and create duplicate title tags. | Inject `<link rel="canonical">` pointing to the clean base URL on filter views, append `— Page 2` to `<title>`, and add `noindex, follow` on query-parameter filters. |
| **4** | **Contributor Bio Truncation Hurting Google E-E-A-T:** Keeping full contributor bios only inside a JS modal can reduce text visibility to search crawlers if not in DOM. | **Give every contributor a dedicated SEO URL** (`/contributors/{slug}`, e.g. `/contributors/hayat-nazia`, `/contributors/hafsa-qadri`) with full responsibilities, biography, `Person` JSON-LD, and their published articles list—while keeping the clean uniform 1-card grid + quick-view modal on `/contributors`! |
| **5** | **Image Upload Disk Bloat & EXIF Privacy Leaks:** Raw user-uploaded portraits (like mobile photos) contain camera/location EXIF metadata and large file sizes (`300KB+`). | Auto-strip all EXIF/IPTC metadata and generate `400w` & `800w` WebP thumbnails on upload in `ImageProcessor.php`, cutting portrait payload by **~70%** and protecting contributor location privacy. |
| **6** | **Bot Spam on Public Contact & Pitch Forms:** Unprotected forms attract automated spam and inflate MySQL `contact_messages`. | Layer honeypot field + time-trap check + Cloudflare Turnstile (privacy-friendly, zero cookie) + Laravel rate limiter (`throttle:3,10`) before hitting the DB. |
| **7** | **Auditability of Permission Escalations:** Simply toggling `can_access_admin` in `users` isn't enough for a multi-editor publication if someone's account is misused. | Enforce **Session Invalidation on Revoke**: whenever a Founder revokes a user's `can_access_admin` or changes their password, immediately delete their rows in the `sessions` table (using `SESSION_DRIVER=database` or Redis) so access cuts off **instantly**, not when their cookie expires! |

---

## 11. Phased Build Roadmap (4-Week Execution)

1. **Week 1 — Foundation & S-SDLC Setup:** Laravel 11/12 + MySQL 8 TLS setup, dual DB users, migrations/seeders (including all 6 team members & 4 desks), Vite + Tailwind production pipeline, SecurityHeaders & Cookie Consent v2 component.
2. **Week 2 — Public Publication & SEO Engine:** Blade layouts/components ported cleanly from `html file/`, Home, Desk hubs, `/contributors/{slug}` + modal grid, `/article/{slug}` with Markdown rendering + `NewsArticle` JSON-LD, `/research`, `/subscribe`, `/about`, `/contact`, policies, and XML/News sitemaps.
3. **Week 3 — Admin Panel & Instant RBAC Sync:** Split-screen login, Dashboard metrics, Articles CRUD + Markdown toolbar + WebP/EXIF image processor, Team Page CRUD synced live to Contributors & Author dropdowns, Users & Permissions matrix with instant session invalidation.
4. **Week 4 — Security Hardening, Audit & Launch:** PHPUnit RBAC/XSS/CSRF test suite, Larastan + OWASP ZAP scan, Cloudflare WAF + cache rules verification, Lighthouse mobile `95+` CWV validation, Search Console & News Sitemap submission, production go-live.
