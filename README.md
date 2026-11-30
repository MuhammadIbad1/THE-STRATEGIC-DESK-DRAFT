# The Strategic Desk

A static multi-page editorial website demo for **The Strategic Desk**, a geopolitical news, economics, defence, and foreign policy analysis publication.

Built with plain HTML, Tailwind CSS (CDN), Google Fonts (`Source Serif 4` & `Inter`), Chart.js (CDN), and vanilla JavaScript—with zero build step.

## Pages

- `index.html` — Homepage with split hero banner, Breaking Briefings, Strategic Index data table, Latest Analysis, Editor's Pick, Data Spotlight, four topic sections, and newsletter sign-up.
- `article.html` — Long-read article template with reading progress bar, pull quotes, Chart.js data visualization, author bio, social sharing, and related articles.
- `category.html` — Topic archive with live category filters and "Load more" pagination.
- `team.html` — Editorial masthead led by founder and editor-in-chief **Glodi** plus 5 specialist writers.
- `about.html` — Mission, coverage desks, editorial standards, and contact form.
- `publish.html` — Client-side Newsroom Studio to add, edit, delete, and export articles locally using `localStorage`.

## Run Locally

Open `index.html` directly in any browser, or run a local static server:

```bash
python -m http.server 8000
```
