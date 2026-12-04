# The Strategic Desk — Static UI Prototype (Desktop, Mobile, Light/Dark & Admin UI)

> **Subtitle:** GEOPOLITICS · ECONOMICS · SECURITY · ENERGY  
> Complete static HTML + Tailwind CSS (CDN) + Vanilla JS UI built to match the 15-page editorial specification and Admin Panel design.

---

## 1. Pages & Files

### Public Publication Pages
- `index.html` — Front page (Breaking strip, Lead + Latest, Editor's Picks, From the Desks 4-column grid, dark Briefings & Reports band, Contributors Desk strip, Substack CTA, 4-column footer + mobile quick-nav).
- `geopolitics.html`, `economics.html`, `defence-security.html`, `energy-resources.html` — Desk landing pages with dark hero, filter pills (`All`, `Analysis`, `Briefings`, `Reports`), featured story, article rows, pagination, and right sidebar (`Desk briefing`, `Desk team`, `Most read`).
- `research.html` — Geopolitical Research reports catalog with desk filters, report cover cards, and custom research CTA.
- `article.html` — Long-form serif article template with reading-progress bar, share actions, pull-quote, author bio card, related reading, and dark Substack footer band.
- `subscribe.html` — Plan selection (`Intelligence Briefing £15/mo`, `Breaking Intelligence £20/mo`, `Geopolitical Research Per report`) and FAQ.
- `our-team.html` — Contributors Desk grid with desk filters and pitch banner.
- `about.html` — About hero, mission, What we cover, 01/02/03 principles, and Founder's note.
- `contact.html` — Contact form, editorial email (`GNtoya76@gmail.com`), social links, and pitch callout.
- `404.html` — Error page with search and desk links.

### Admin Panel UI
- `admin-login.html` — 50/50 split-screen Admin Sign-In UI with email/password, show/hide toggle, and quick demo credential buttons (`glodi@thestrategicdesk.com` / `Admin@2026`).
- `admin.html` — Responsive Admin Panel with left black sidebar (slide-out drawer on mobile) and 5 interactive views:
  1. `Dashboard` (KPI cards + Recent articles)
  2. `Articles` (status filter pills, live search, Edit/Delete)
  3. `New article` (Headline, Standfirst, formatted Body toolbar, Publish/Draft/Scheduled, Desk, Author, Tags, Featured image upload, toggles)
  4. `Team page` (editable profile cards + Add team member modal)
  5. `Users` (staff access table, grant/revoke Admin Panel access, Reset password, Remove, `+ Add user` modal)

### Shared Assets
- `assets/js/tailwind-config.js` — Custom palette (`obsidian` `#0B0B0B`, `gold` `#C9A227`, `cream` `#F7F6F0`, `paper` `#FFFFFF`, `charcoal` `#282828`, `hairline` `#E4E2DA`), `Playfair Display` & `Inter`, `darkMode: 'class'`.
- `assets/css/styles.css` — Shared component classes, sticky compact header, mobile horizontal nav, article prose styling, and `html.dark` theme rules.
- `assets/js/admin-store.js` — Client-side demo state & auth store (`localStorage`).
- `assets/js/main.js` — Mobile drawer, search overlay, light/dark theme toggle, reading progress, filter pills, pagination, and form feedback.
