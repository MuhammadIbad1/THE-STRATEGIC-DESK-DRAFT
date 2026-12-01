/**
 * The Strategic Desk — Shared UI & Page Controllers
 * Vanilla JavaScript, compatible with both file:// and HTTP servers.
 * Palette: Black (#0A0A0A), Gold (#C9A227 / #85660D), White (#FFFFFF), Light Grey (#F5F5F2)
 */

(function () {
  "use strict";

  const DATA = window.STRATEGIC_DESK;
  if (!DATA) {
    console.error("STRATEGIC_DESK dataset failed to load.");
    return;
  }

  /* --------------------------------------------------------------------------
     1. Utility Helpers
     -------------------------------------------------------------------------- */

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getQueryParam(name) {
    const params = new URLSearchParams(window.location.search);
    return params.get(name);
  }

  function articleUrl(id) {
    return "article.html?id=" + encodeURIComponent(id);
  }

  function categoryUrl(slug) {
    return "category.html?cat=" + encodeURIComponent(slug);
  }

  function authorUrl(authorId, authorObj) {
    if (authorObj && authorObj.isGuest) return "team.html";
    return "category.html?author=" + encodeURIComponent(authorId);
  }

  /* --------------------------------------------------------------------------
     2. Global Chrome: Theme Toggle, Date, Mobile Menu, Live Search, Newsletter
     -------------------------------------------------------------------------- */

  const THEME_STORAGE_KEY = "strategic_desk_theme_v1";

  function getActiveTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function applyTheme(theme) {
    const isDark = theme === "dark";
    if (isDark) {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
    } catch (err) {
      // Ignore if localStorage unavailable
    }
    updateThemeButtons(isDark);
    updateChartTheme(isDark);
  }

  function updateThemeButtons(isDark) {
    const buttons = document.querySelectorAll(".js-theme-toggle");
    buttons.forEach(function (btn) {
      btn.setAttribute("aria-pressed", isDark ? "true" : "false");
      btn.setAttribute("title", isDark ? "Switch to Light Mode" : "Switch to Dark Mode");
      const labelEl = btn.querySelector(".js-theme-label");
      const sunIcon = btn.querySelector(".js-icon-sun");
      const moonIcon = btn.querySelector(".js-icon-moon");
      if (labelEl) labelEl.textContent = isDark ? "Light" : "Dark";
      if (sunIcon) sunIcon.classList.toggle("hidden", !isDark);
      if (moonIcon) moonIcon.classList.toggle("hidden", isDark);
    });
  }

  function initThemeToggle() {
    let saved = "light";
    try {
      saved = window.localStorage.getItem(THEME_STORAGE_KEY) || "light";
    } catch (err) {
      saved = "light";
    }
    applyTheme(saved);

    const buttons = document.querySelectorAll(".js-theme-toggle");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const next = getActiveTheme() === "dark" ? "light" : "dark";
        applyTheme(next);
      });
    });
  }

  function updateChartTheme(isDark) {
    if (!activeChartInstance) return;
    const textColor = isDark ? "#EAEAE5" : "#141414";
    const tickColor = isDark ? "#C2C2BA" : "#4A4A46";
    const gridColor = isDark ? "rgba(201, 162, 39, 0.18)" : "#E5E7EB";
    if (activeChartInstance.data.datasets && activeChartInstance.data.datasets[0]) {
      const ds0 = activeChartInstance.data.datasets[0];
      if (ds0.borderColor) {
        ds0.borderColor = isDark ? "#EAEAE5" : "#0A0A0A";
        ds0.backgroundColor = isDark ? "rgba(234, 234, 229, 0.12)" : "rgba(10, 10, 10, 0.10)";
      } else {
        ds0.backgroundColor = isDark ? "#EAEAE5" : "#0A0A0A";
      }
    }
    activeChartInstance.options.plugins.legend.labels.color = textColor;
    activeChartInstance.options.scales.y.ticks.color = tickColor;
    activeChartInstance.options.scales.x.ticks.color = tickColor;
    activeChartInstance.options.scales.y.grid.color = gridColor;
    activeChartInstance.update();
  }

  function initEditorialDate() {
    const el = document.getElementById("current-date");
    if (!el) return;
    const now = new Date();
    const formatted = now.toLocaleDateString("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    });
    el.textContent = formatted;
  }

  function initMobileMenu() {
    const btn = document.getElementById("mobile-menu-btn");
    const panel = document.getElementById("mobile-menu-panel");
    if (!btn || !panel) return;

    btn.addEventListener("click", function () {
      const isHidden = panel.classList.contains("hidden");
      panel.classList.toggle("hidden", !isHidden);
      btn.setAttribute("aria-expanded", isHidden ? "true" : "false");
    });
  }

  function initLiveSearch() {
    const inputs = document.querySelectorAll(".js-site-search");
    if (!inputs.length) return;

    inputs.forEach(function (input) {
      const wrapper = input.closest(".js-search-wrapper");
      const resultsBox = wrapper ? wrapper.querySelector(".js-search-results") : null;
      if (!resultsBox) return;

      function renderSearchResults(query) {
        const q = query.trim().toLowerCase();
        if (!q) {
          resultsBox.classList.add("hidden");
          resultsBox.innerHTML = "";
          return;
        }

        const matches = DATA.ARTICLES.filter(function (article) {
          const catName = DATA.getCategory(article.category).name.toLowerCase();
          return (
            article.title.toLowerCase().includes(q) ||
            catName.includes(q) ||
            article.category.toLowerCase().includes(q)
          );
        }).slice(0, 6);

        if (matches.length === 0) {
          resultsBox.innerHTML =
            '<div class="p-4 text-sm text-[#4A4A46]">No articles matched "<strong>' +
            escapeHtml(query) +
            '</strong>". Try Geopolitics, Economics, Defence, or Diplomacy.</div>';
          resultsBox.classList.remove("hidden");
          return;
        }

        resultsBox.innerHTML = matches
          .map(function (article) {
            const cat = DATA.getCategory(article.category);
            return (
              '<a href="' +
              articleUrl(article.id) +
              '" class="block px-4 py-3 border-b border-[#DFDDD4] last:border-b-0 hover:bg-[#F5F5F2] transition-colors">' +
              '<span class="block text-[11px] font-bold uppercase tracking-wider text-[#85660D]">' +
              escapeHtml(cat.name) +
              "</span>" +
              '<span class="block font-serif-editorial text-sm font-bold text-[#0A0A0A] mt-0.5 leading-snug">' +
              escapeHtml(article.title) +
              "</span>" +
              '<span class="block text-xs text-[#4A4A46] mt-1">' +
              escapeHtml(article.date) +
              " &middot; " +
              escapeHtml(article.readingTime) +
              "</span>" +
              "</a>"
            );
          })
          .join("");
        resultsBox.classList.remove("hidden");
      }

      input.addEventListener("input", function (e) {
        renderSearchResults(e.target.value);
      });

      input.addEventListener("focus", function (e) {
        if (e.target.value.trim()) {
          renderSearchResults(e.target.value);
        }
      });

      input.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
          resultsBox.classList.add("hidden");
          input.blur();
        }
      });

      document.addEventListener("click", function (e) {
        if (wrapper && !wrapper.contains(e.target)) {
          resultsBox.classList.add("hidden");
        }
      });
    });
  }

  function initNewsletterForms() {
    const forms = document.querySelectorAll(".js-newsletter-form");
    forms.forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        const emailInput = form.querySelector('input[type="email"]');
        const feedback = form.querySelector(".js-newsletter-feedback");
        if (!emailInput || !feedback) return;

        const email = emailInput.value.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        feedback.classList.remove("hidden", "text-red-700", "text-emerald-800", "text-[#C9A227]", "text-red-300");

        if (!emailPattern.test(email)) {
          feedback.textContent = "Please enter a valid email address to subscribe.";
          feedback.classList.add(form.dataset.dark === "true" ? "text-red-300" : "text-red-700");
          emailInput.focus();
          return;
        }

        feedback.textContent =
          "Subscribed. Your morning briefing for " + email + " is confirmed (demo mode — no data stored).";
        feedback.classList.add(form.dataset.dark === "true" ? "text-[#C9A227]" : "text-emerald-800");
        emailInput.value = "";
      });
    });
  }

  function initLazyImages() {
    const lazyImgs = document.querySelectorAll("img[data-src]");
    if (!lazyImgs.length) return;

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              const img = entry.target;
              img.src = img.dataset.src;
              img.removeAttribute("data-src");
              obs.unobserve(img);
            }
          });
        },
        { rootMargin: "150px 0px" }
      );

      lazyImgs.forEach(function (img) {
        observer.observe(img);
      });
    } else {
      lazyImgs.forEach(function (img) {
        img.src = img.dataset.src;
        img.removeAttribute("data-src");
      });
    }
  }

  /* --------------------------------------------------------------------------
     3. Homepage Renderer (index.html)
     Order: Breaking Briefings strip -> Featured Story (Black Hero) ->
            Latest Analysis grid -> Editor's Pick & Index -> Four Desks
     -------------------------------------------------------------------------- */

  function renderHomePage() {
    const heroContainer = document.getElementById("hero-story");
    if (!heroContainer) return; // Not on index.html

    const featured =
      DATA.ARTICLES.find(function (a) {
        return a.featured;
      }) || DATA.ARTICLES[0];
    const featuredCat = DATA.getCategory(featured.category);
    const featuredAuthor = DATA.getAuthor(featured.authorId, featured);

    const nonFeatured = DATA.ARTICLES.filter(function (a) {
      return a.id !== featured.id;
    });

    // 1. Breaking Briefings Strip (4-Column Spacious 3D Cards)
    const breakingContainer = document.getElementById("breaking-briefings-grid");
    if (breakingContainer) {
      const topFour = nonFeatured.slice(0, 4);
      breakingContainer.innerHTML = topFour
        .map(function (article) {
          const cat = DATA.getCategory(article.category);
          const author = DATA.getAuthor(article.authorId, article);
          return (
            '<article class="sd-box-3d overflow-hidden flex flex-col">' +
            '<a href="' +
            articleUrl(article.id) +
            '" class="block img-frame aspect-[16/10] border-b border-[#D8D4C8]">' +
            '<img src="' +
            escapeHtml(article.image) +
            '" loading="lazy" alt="' +
            escapeHtml(article.title) +
            '" class="w-full h-full object-cover">' +
            "</a>" +
            '<div class="p-5 flex-1 flex flex-col">' +
            '<a href="' +
            categoryUrl(cat.slug) +
            '" class="inline-block text-[11px] font-bold uppercase tracking-wider text-[#85660D] hover:underline mb-2">' +
            escapeHtml(cat.name) +
            "</a>" +
            '<h3 class="font-serif-editorial text-base sm:text-[1.0625rem] font-bold text-[#0A0A0A] leading-snug mb-3.5 flex-1">' +
            '<a href="' +
            articleUrl(article.id) +
            '" class="headline-link">' +
            escapeHtml(article.title) +
            "</a>" +
            "</h3>" +
            '<div class="pt-3 border-t border-[#DFDDD4] flex items-center justify-between gap-2 text-xs text-[#4A4A46]">' +
            '<span class="font-semibold text-[#0A0A0A] truncate">' +
            escapeHtml(author.name) +
            "</span>" +
            '<time class="shrink-0">' +
            escapeHtml(article.date) +
            "</time>" +
            "</div>" +
            "</div>" +
            "</article>"
          );
        })
        .join("");
    }

    // 2. Large Featured Story (Smoked-Glass 3D Panel inside Black/Gold Hero Band)
    heroContainer.innerHTML =
      '<div class="sd-box-3d-dark p-6 sm:p-9 lg:p-11 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">' +
      '<div class="lg:col-span-6 order-2 lg:order-1 space-y-5">' +
      '<div class="flex flex-wrap items-center gap-3">' +
      '<a href="' +
      categoryUrl(featuredCat.slug) +
      '" class="inline-block bg-[#C9A227] hover:bg-[#D4AF37] text-[#0A0A0A] text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-sm transition-colors">' +
      escapeHtml(featuredCat.name) +
      "</a>" +
      '<span class="text-xs font-semibold uppercase tracking-widest text-[#C9A227]">Lead Dispatch</span>' +
      "</div>" +
      '<h1 class="font-serif-editorial text-2xl sm:text-4xl lg:text-[2.65rem] font-bold text-white leading-[1.18]">' +
      '<a href="' +
      articleUrl(featured.id) +
      '" class="hover:text-[#C9A227] transition-colors">' +
      escapeHtml(featured.title) +
      "</a>" +
      "</h1>" +
      '<p class="text-gray-300 text-base sm:text-[1.0625rem] leading-[1.72]">' +
      escapeHtml(featured.standfirst) +
      "</p>" +
      '<div class="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#C9A227]/35">' +
      '<div class="text-xs sm:text-sm text-gray-300">' +
      '<span>By <a href="' +
      authorUrl(featuredAuthor.id, featuredAuthor) +
      '" class="font-semibold text-white hover:text-[#C9A227] underline-offset-2 hover:underline">' +
      escapeHtml(featuredAuthor.name) +
      "</a></span>" +
      ' &middot; <time>' +
      escapeHtml(featured.date) +
      "</time> &middot; <span>" +
      escapeHtml(featured.readingTime) +
      "</span>" +
      "</div>" +
      '<a href="' +
      articleUrl(featured.id) +
      '" class="inline-flex items-center justify-center min-h-[44px] bg-[#C9A227] hover:bg-[#D4AF37] text-[#0A0A0A] text-xs sm:text-sm font-bold px-6 py-2.5 rounded-sm transition-colors">' +
      "Read Briefing &rarr;" +
      "</a>" +
      "</div>" +
      "</div>" +
      '<div class="lg:col-span-6 order-1 lg:order-2">' +
      '<a href="' +
      articleUrl(featured.id) +
      '" class="block img-frame aspect-[16/10] sd-image-3d">' +
      '<img src="' +
      escapeHtml(featured.image) +
      '" alt="' +
      escapeHtml(featured.title) +
      '" class="w-full h-full object-cover hover:opacity-95 transition-opacity">' +
      "</a>" +
      "</div>" +
      "</div>";

    // 3. Latest Analysis Grid (Spacious 3-Column 3D Cards — un-congested reading measure)
    const latestContainer = document.getElementById("latest-analysis-list");
    if (latestContainer) {
      const latestStories = nonFeatured.slice(4, 10);
      latestContainer.innerHTML = latestStories
        .map(function (article) {
          const cat = DATA.getCategory(article.category);
          const author = DATA.getAuthor(article.authorId, article);
          return (
            '<article class="sd-box-3d overflow-hidden flex flex-col">' +
            '<a href="' +
            articleUrl(article.id) +
            '" class="block img-frame aspect-[16/10] border-b border-[#D8D4C8]">' +
            '<img data-src="' +
            escapeHtml(article.image) +
            '" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==" loading="lazy" alt="' +
            escapeHtml(article.title) +
            '" class="w-full h-full object-cover">' +
            "</a>" +
            '<div class="p-6 flex-1 flex flex-col">' +
            '<a href="' +
            categoryUrl(cat.slug) +
            '" class="text-[11px] font-bold uppercase tracking-wider text-[#85660D] hover:underline mb-2">' +
            escapeHtml(cat.name) +
            "</a>" +
            '<h3 class="font-serif-editorial text-xl font-bold text-[#0A0A0A] leading-snug mb-3">' +
            '<a href="' +
            articleUrl(article.id) +
            '" class="headline-link">' +
            escapeHtml(article.title) +
            "</a>" +
            "</h3>" +
            '<p class="text-sm text-[#4A4A46] leading-relaxed line-clamp-3 mb-5 flex-1">' +
            escapeHtml(article.summary) +
            "</p>" +
            '<div class="pt-3.5 border-t border-[#DFDDD4] flex items-center justify-between gap-2 text-xs text-[#4A4A46]">' +
            '<span class="font-semibold text-[#0A0A0A]">By ' +
            escapeHtml(author.name) +
            "</span>" +
            "<time>" +
            escapeHtml(article.date) +
            "</time>" +
            "</div>" +
            "</div>" +
            "</article>"
          );
        })
        .join("");
    }

    // 4. Editor's Pick Block + Strategic Index Table
    const picksContainer = document.getElementById("editors-pick-list");
    if (picksContainer) {
      const picks = DATA.ARTICLES.filter(function (a) {
        return a.editorsPick;
      }).slice(0, 3);

      picksContainer.innerHTML = picks
        .map(function (article, idx) {
          const cat = DATA.getCategory(article.category);
          const author = DATA.getAuthor(article.authorId, article);
          return (
            '<article class="py-5 first:pt-0 last:pb-0 border-b border-[#DFDDD4] last:border-b-0 grid grid-cols-12 gap-5 items-center">' +
            '<a href="' +
            articleUrl(article.id) +
            '" class="col-span-4 block img-frame aspect-[16/10] rounded-sm border border-[#D8D4C8]">' +
            '<img data-src="' +
            escapeHtml(article.image) +
            '" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==" loading="lazy" alt="' +
            escapeHtml(article.title) +
            '" class="w-full h-full object-cover">' +
            "</a>" +
            '<div class="col-span-8 min-w-0">' +
            '<div class="flex items-center gap-2 mb-1.5">' +
            '<span class="font-serif-editorial text-sm font-bold text-[#85660D]">0' +
            (idx + 1) +
            "</span>" +
            '<a href="' +
            categoryUrl(cat.slug) +
            '" class="text-[11px] font-bold uppercase tracking-wider text-[#85660D] hover:underline truncate">' +
            escapeHtml(cat.name) +
            "</a>" +
            "</div>" +
            '<h3 class="font-serif-editorial text-base font-bold text-[#0A0A0A] leading-snug mb-1.5">' +
            '<a href="' +
            articleUrl(article.id) +
            '" class="headline-link">' +
            escapeHtml(article.title) +
            "</a>" +
            "</h3>" +
            '<p class="text-xs text-[#4A4A46]">By <span class="font-semibold text-[#0A0A0A]">' +
            escapeHtml(author.name) +
            "</span> &middot; " +
            escapeHtml(article.date) +
            "</p>" +
            "</div>" +
            "</article>"
          );
        })
        .join("");
    }

    renderStrategicIndicatorsWidget();

    // 5. Four Topic Sections (3 Spacious 3D Cards Each)
    ["geopolitics", "economics", "defence", "diplomacy"].forEach(function (slug) {
      const container = document.getElementById("topic-" + slug);
      if (!container) return;

      const stories = DATA.getArticlesByCategory(slug).slice(0, 3);
      container.innerHTML = stories
        .map(function (article) {
          const cat = DATA.getCategory(article.category);
          const author = DATA.getAuthor(article.authorId, article);
          return (
            '<article class="sd-box-3d overflow-hidden flex flex-col">' +
            '<a href="' +
            articleUrl(article.id) +
            '" class="block img-frame aspect-[16/10] border-b border-[#D8D4C8]">' +
            '<img data-src="' +
            escapeHtml(article.image) +
            '" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==" loading="lazy" alt="' +
            escapeHtml(article.title) +
            '" class="w-full h-full object-cover">' +
            "</a>" +
            '<div class="p-6 flex-1 flex flex-col">' +
            '<span class="text-[11px] font-bold uppercase tracking-wider text-[#85660D] mb-2">' +
            escapeHtml(cat.name) +
            "</span>" +
            '<h3 class="font-serif-editorial text-lg sm:text-xl font-bold text-[#0A0A0A] leading-snug mb-2.5">' +
            '<a href="' +
            articleUrl(article.id) +
            '" class="headline-link">' +
            escapeHtml(article.title) +
            "</a>" +
            "</h3>" +
            '<p class="text-sm text-[#4A4A46] leading-relaxed mb-5 flex-1 line-clamp-3">' +
            escapeHtml(article.summary) +
            "</p>" +
            '<div class="text-xs text-[#4A4A46] pt-3.5 border-t border-[#DFDDD4] flex items-center justify-between gap-2">' +
            '<span class="font-semibold text-[#0A0A0A]">' +
            escapeHtml(author.name) +
            "</span>" +
            "<time>" +
            escapeHtml(article.date) +
            "</time>" +
            "</div>" +
            "</div>" +
            "</article>"
          );
        })
        .join("");
    });
  }

  function renderStrategicIndicatorsWidget() {
    const tableEl = document.getElementById("strategic-index-table");
    const labelEl = document.getElementById("indicator-label");
    const prevBtn = document.getElementById("indicator-prev");
    const nextBtn = document.getElementById("indicator-next");
    if (!tableEl || !DATA.INDICATORS || !DATA.INDICATORS.length) return;

    let currentIdx = 0;

    function drawTable() {
      const dataset = DATA.INDICATORS[currentIdx];
      if (labelEl) labelEl.textContent = dataset.label;

      const headersHtml =
        '<th class="py-2.5 pl-3 pr-2 text-left font-semibold text-[#0A0A0A]">#</th>' +
        dataset.columns
          .map(function (col, i) {
            return (
              '<th class="py-2.5 px-2 font-semibold text-[#0A0A0A] ' +
              (i === 0 ? "text-left" : "text-right") +
              '">' +
              escapeHtml(col) +
              "</th>"
            );
          })
          .join("");

      const rowsHtml = dataset.rows
        .map(function (row) {
          return (
            '<tr class="border-t border-[#DFDDD4] hover:bg-[#F5F5F2]">' +
            '<td class="py-3 pl-3 pr-2 text-xs font-bold text-[#85660D]">' +
            row.rank +
            "</td>" +
            '<td class="py-3 px-2 text-xs sm:text-sm font-semibold text-[#0A0A0A]">' +
            escapeHtml(row.name) +
            "</td>" +
            '<td class="py-3 px-2 text-xs text-right text-[#4A4A46] tabular-nums">' +
            escapeHtml(row.c1) +
            "</td>" +
            '<td class="py-3 px-2 text-xs text-right text-[#4A4A46] tabular-nums">' +
            escapeHtml(row.c2) +
            "</td>" +
            '<td class="py-3 px-2 text-xs text-right font-semibold text-[#85660D] tabular-nums">' +
            escapeHtml(row.c3) +
            "</td>" +
            '<td class="py-3 px-2 pr-3 text-xs sm:text-sm text-right font-bold text-[#0A0A0A] tabular-nums">' +
            escapeHtml(row.score) +
            "</td>" +
            "</tr>"
          );
        })
        .join("");

      tableEl.innerHTML =
        '<thead><tr class="text-[11px] uppercase tracking-wider bg-[#F5F5F2] border-b border-[#C9A227]">' +
        headersHtml +
        "</tr></thead><tbody>" +
        rowsHtml +
        "</tbody>";
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        currentIdx = (currentIdx - 1 + DATA.INDICATORS.length) % DATA.INDICATORS.length;
        drawTable();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        currentIdx = (currentIdx + 1) % DATA.INDICATORS.length;
        drawTable();
      });
    }

    drawTable();
  }

  /* --------------------------------------------------------------------------
     4. Article Page Renderer (article.html)
     -------------------------------------------------------------------------- */

  let activeChartInstance = null;

  function renderArticlePage() {
    const articleRoot = document.getElementById("article-page-root");
    if (!articleRoot) return;

    const requestedId = getQueryParam("id") || "central-bank-liquidity-buffers-fragmenting";
    const article = DATA.getArticleById(requestedId);
    const cat = DATA.getCategory(article.category);
    const author = DATA.getAuthor(article.authorId, article);

    document.title = article.title + " — The Strategic Desk";

    const catEl = document.getElementById("article-category");
    const titleEl = document.getElementById("article-headline");
    const standfirstEl = document.getElementById("article-standfirst");
    const metaEl = document.getElementById("article-meta");
    const imgEl = document.getElementById("article-hero-image");
    const captionEl = document.getElementById("article-image-caption");
    const bodyEl = document.getElementById("article-body");
    const chartWrapper = document.getElementById("article-chart-wrapper");
    const authorBox = document.getElementById("article-author-box");
    const relatedGrid = document.getElementById("related-articles-grid");

    if (catEl) {
      catEl.textContent = cat.name;
      catEl.href = categoryUrl(cat.slug);
    }
    if (titleEl) titleEl.textContent = article.title;
    if (standfirstEl) standfirstEl.textContent = article.standfirst;
    if (metaEl) {
      metaEl.innerHTML =
        '<span>By <a href="' +
        authorUrl(author.id, author) +
        '" class="font-semibold text-[#0A0A0A] hover:text-[#85660D] underline-offset-2 hover:underline">' +
        escapeHtml(author.name) +
        "</a>, " +
        escapeHtml(author.role) +
        "</span>" +
        '<span aria-hidden="true">&middot;</span>' +
        "<time>" +
        escapeHtml(article.date) +
        "</time>" +
        '<span aria-hidden="true">&middot;</span>' +
        "<span>" +
        escapeHtml(article.readingTime) +
        "</span>" +
        (article.isCustom
          ? '<span aria-hidden="true">&middot;</span><a href="publish.html?edit=' +
            encodeURIComponent(article.id) +
            '" class="font-semibold text-[#85660D] hover:underline">Edit Article</a>'
          : "");
    }
    if (imgEl) {
      imgEl.src = article.image;
      imgEl.alt = article.title;
    }
    if (captionEl) captionEl.textContent = article.imageCaption || "";

    if (bodyEl) {
      const renderedBlocks = article.body.map(function (block) {
        if (block.trim().startsWith("<")) return block;
        return "<p>" + block + "</p>";
      });
      bodyEl.innerHTML = renderedBlocks.join("\n");
    }

    if (chartWrapper) {
      if (article.chart && typeof window.Chart === "function") {
        chartWrapper.classList.remove("hidden");
        document.getElementById("chart-title").textContent = article.chart.title;
        document.getElementById("chart-subtitle").textContent = article.chart.subtitle;
        document.getElementById("chart-source").textContent = article.chart.source;

        const canvas = document.getElementById("article-chart-canvas");
        if (activeChartInstance) {
          activeChartInstance.destroy();
        }
        const chartDark = getActiveTheme() === "dark";
        const chartDatasets = article.chart.datasets.map(function (ds, idx) {
          const copy = Object.assign({}, ds);
          if (idx === 0 && chartDark) {
            if (copy.borderColor) {
              copy.borderColor = "#EAEAE5";
              copy.backgroundColor = "rgba(234, 234, 229, 0.12)";
            } else {
              copy.backgroundColor = "#EAEAE5";
            }
          }
          return copy;
        });
        activeChartInstance = new window.Chart(canvas.getContext("2d"), {
          type: article.chart.type || "bar",
          data: {
            labels: article.chart.labels,
            datasets: chartDatasets
          },
          options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
              legend: {
                position: "bottom",
                labels: {
                  color: chartDark ? "#EAEAE5" : "#141414",
                  font: { family: "Inter, sans-serif", size: 12 }
                }
              }
            },
            scales: {
              y: {
                beginAtZero: true,
                grid: { color: chartDark ? "rgba(201, 162, 39, 0.18)" : "#E5E7EB" },
                ticks: { color: chartDark ? "#C2C2BA" : "#4A4A46" }
              },
              x: {
                grid: { display: false },
                ticks: { color: chartDark ? "#C2C2BA" : "#4A4A46" }
              }
            }
          }
        });
      } else {
        chartWrapper.classList.add("hidden");
      }
    }

    if (authorBox) {
      authorBox.innerHTML =
        '<img src="' +
        escapeHtml(author.avatar) +
        '" loading="lazy" alt="' +
        escapeHtml(author.name) +
        '" class="w-16 h-16 rounded-full object-cover border-2 border-[#C9A227] shrink-0">' +
        "<div>" +
        '<p class="text-[11px] font-bold uppercase tracking-wider text-[#85660D] mb-0.5">About the Author</p>' +
        '<h3 class="font-serif-editorial text-lg font-bold text-[#0A0A0A]">' +
        escapeHtml(author.name) +
        "</h3>" +
        '<p class="text-xs font-medium text-[#4A4A46] mb-2">' +
        escapeHtml(author.role) +
        "</p>" +
        '<p class="text-sm text-[#4A4A46] leading-relaxed mb-3">' +
        escapeHtml(author.bio) +
        "</p>" +
        '<div class="flex flex-wrap gap-4 text-xs font-semibold">' +
        (!author.isGuest
          ? '<a href="' +
            authorUrl(author.id, author) +
            '" class="text-[#85660D] hover:underline">More by ' +
            escapeHtml(author.name) +
            " &rarr;</a>"
          : "") +
        '<a href="team.html" class="text-[#0A0A0A] hover:underline">Full Editorial Team</a>' +
        "</div>" +
        "</div>";
    }

    initArticleShareButtons(article);

    if (relatedGrid) {
      const sameCategory = DATA.ARTICLES.filter(function (a) {
        return a.id !== article.id && a.category === article.category;
      });
      const fallback = DATA.ARTICLES.filter(function (a) {
        return a.id !== article.id && a.category !== article.category;
      });
      const related = sameCategory.concat(fallback).slice(0, 3);

      relatedGrid.innerHTML = related
        .map(function (item) {
          const itemCat = DATA.getCategory(item.category);
          const itemAuthor = DATA.getAuthor(item.authorId, item);
          return (
            '<article class="sd-box-3d overflow-hidden flex flex-col">' +
            '<a href="' +
            articleUrl(item.id) +
            '" class="block img-frame aspect-[16/10] border-b border-[#D8D4C8]">' +
            '<img data-src="' +
            escapeHtml(item.image) +
            '" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==" loading="lazy" alt="' +
            escapeHtml(item.title) +
            '" class="w-full h-full object-cover">' +
            "</a>" +
            '<div class="p-6 flex-1 flex flex-col">' +
            '<a href="' +
            categoryUrl(itemCat.slug) +
            '" class="text-[11px] font-bold uppercase tracking-wider text-[#85660D] mb-2">' +
            escapeHtml(itemCat.name) +
            "</a>" +
            '<h3 class="font-serif-editorial text-lg font-bold text-[#0A0A0A] leading-snug mb-3 flex-1">' +
            '<a href="' +
            articleUrl(item.id) +
            '" class="headline-link">' +
            escapeHtml(item.title) +
            "</a>" +
            "</h3>" +
            '<div class="text-xs text-[#4A4A46] pt-3 border-t border-[#DFDDD4] flex items-center justify-between">' +
            '<span class="font-semibold text-[#0A0A0A]">' +
            escapeHtml(itemAuthor.name) +
            "</span>" +
            "<time>" +
            escapeHtml(item.date) +
            "</time>" +
            "</div>" +
            "</div>" +
            "</article>"
          );
        })
        .join("");
    }

    initReadingProgressBar();
  }

  function initArticleShareButtons(article) {
    const copyBtn = document.getElementById("share-copy-btn");
    const statusEl = document.getElementById("share-copy-status");
    const emailLink = document.getElementById("share-email-link");
    const linkedinLink = document.getElementById("share-linkedin-link");

    const pageUrl = window.location.href;
    if (emailLink) {
      emailLink.href =
        "mailto:?subject=" +
        encodeURIComponent(article.title + " — The Strategic Desk") +
        "&body=" +
        encodeURIComponent(article.standfirst + "\n\nRead more: " + pageUrl);
    }
    if (linkedinLink) {
      linkedinLink.href =
        "https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent(pageUrl);
    }

    if (copyBtn && statusEl) {
      copyBtn.addEventListener("click", function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(pageUrl).then(showCopied, showCopied);
        } else {
          showCopied();
        }
      });
    }

    function showCopied() {
      if (!statusEl) return;
      statusEl.textContent = "Link copied";
      statusEl.classList.remove("hidden");
      setTimeout(function () {
        statusEl.classList.add("hidden");
      }, 2400);
    }
  }

  function initReadingProgressBar() {
    const bar = document.getElementById("reading-progress-bar");
    const articleEl = document.getElementById("article-page-root");
    if (!bar || !articleEl) return;

    function updateProgress() {
      const rect = articleEl.getBoundingClientRect();
      const totalScrollable = articleEl.offsetHeight - window.innerHeight * 0.55;
      if (totalScrollable <= 0) {
        bar.style.width = "100%";
        return;
      }
      const scrolled = Math.max(0, -rect.top);
      const pct = Math.min(100, Math.round((scrolled / totalScrollable) * 100));
      bar.style.width = pct + "%";
    }

    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    updateProgress();
  }

  /* --------------------------------------------------------------------------
     5. Category Page Renderer (category.html)
     -------------------------------------------------------------------------- */

  function renderCategoryPage() {
    const listRoot = document.getElementById("category-story-list");
    if (!listRoot) return;

    const filterBar = document.getElementById("category-filter-bar");
    const titleEl = document.getElementById("category-title");
    const descEl = document.getElementById("category-description");
    const featuredEl = document.getElementById("category-featured");
    const loadMoreBtn = document.getElementById("load-more-btn");
    const countEl = document.getElementById("category-count-status");

    let currentCat = getQueryParam("cat") || "all";
    let currentAuthor = getQueryParam("author") || null;
    if (currentCat !== "all" && !DATA.CATEGORIES[currentCat]) {
      currentCat = "all";
    }

    const PAGE_SIZE = 4;
    let visibleCount = PAGE_SIZE;

    function getFilteredArticles() {
      if (currentAuthor) {
        return DATA.getArticlesByAuthor(currentAuthor);
      }
      return DATA.getArticlesByCategory(currentCat);
    }

    function updateFilterButtons() {
      if (!filterBar) return;
      const buttons = filterBar.querySelectorAll("button[data-cat]");
      buttons.forEach(function (btn) {
        const isActive = !currentAuthor && btn.dataset.cat === currentCat;
        btn.classList.toggle("bg-[#0A0A0A]", isActive);
        btn.classList.toggle("text-[#C9A227]", isActive);
        btn.classList.toggle("border-[#0A0A0A]", isActive);
        btn.classList.toggle("bg-white", !isActive);
        btn.classList.toggle("text-[#141414]", !isActive);
        btn.classList.toggle("border-[#DFDDD4]", !isActive);
        btn.setAttribute("aria-pressed", isActive ? "true" : "false");
      });
    }

    function renderView() {
      updateFilterButtons();
      const articles = getFilteredArticles();

      if (currentAuthor) {
        const author = DATA.getAuthor(currentAuthor);
        titleEl.textContent = "Published Work: " + author.name;
        descEl.textContent = author.role + " — " + author.bio;
        document.title = author.name + " — The Strategic Desk";
      } else if (currentCat === "all") {
        titleEl.textContent = "All Analysis & Briefings";
        descEl.textContent =
          "Complete archive of geopolitical, economic, defence, and diplomatic reporting from The Strategic Desk.";
        document.title = "All Topics — The Strategic Desk";
      } else {
        const cat = DATA.getCategory(currentCat);
        titleEl.textContent = cat.name;
        descEl.textContent = cat.description;
        document.title = cat.name + " — The Strategic Desk";
      }

      if (!articles.length) {
        featuredEl.innerHTML = "";
        listRoot.innerHTML =
          '<p class="py-8 text-[#4A4A46]">No stories available in this section yet.</p>';
        loadMoreBtn.classList.add("hidden");
        countEl.textContent = "";
        return;
      }

      const lead = articles[0];
      const leadCat = DATA.getCategory(lead.category);
      const leadAuthor = DATA.getAuthor(lead.authorId, lead);

      featuredEl.innerHTML =
        '<article class="sd-box-3d-surface editorial-rule-gold overflow-hidden grid grid-cols-1 lg:grid-cols-12">' +
        '<a href="' +
        articleUrl(lead.id) +
        '" class="lg:col-span-6 block img-frame aspect-[16/10] lg:aspect-auto">' +
        '<img src="' +
        escapeHtml(lead.image) +
        '" alt="' +
        escapeHtml(lead.title) +
        '" class="w-full h-full object-cover">' +
        "</a>" +
        '<div class="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-center">' +
        '<span class="inline-block text-xs font-bold uppercase tracking-widest text-[#85660D] mb-2.5">Featured &middot; ' +
        escapeHtml(leadCat.name) +
        "</span>" +
        '<h2 class="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#0A0A0A] leading-snug mb-3.5">' +
        '<a href="' +
        articleUrl(lead.id) +
        '" class="headline-link">' +
        escapeHtml(lead.title) +
        "</a>" +
        "</h2>" +
        '<p class="text-sm sm:text-base text-[#4A4A46] leading-relaxed mb-5">' +
        escapeHtml(lead.standfirst) +
        "</p>" +
        '<div class="text-xs text-[#4A4A46]">' +
        "By <strong class=\"text-[#0A0A0A]\">" +
        escapeHtml(leadAuthor.name) +
        "</strong> &middot; " +
        escapeHtml(lead.date) +
        " &middot; " +
        escapeHtml(lead.readingTime) +
        "</div>" +
        "</div>" +
        "</article>";

      const remaining = articles.slice(1);
      const toDisplay = remaining.slice(0, visibleCount);

      if (remaining.length === 0) {
        listRoot.innerHTML = "";
        countEl.textContent = "Showing 1 of 1 article.";
        loadMoreBtn.classList.add("hidden");
        return;
      }

      listRoot.innerHTML = toDisplay
        .map(function (item) {
          const itemCat = DATA.getCategory(item.category);
          const itemAuthor = DATA.getAuthor(item.authorId, item);
          return (
            '<article class="sd-box-3d p-5 sm:p-6 mb-6 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">' +
            '<a href="' +
            articleUrl(item.id) +
            '" class="sm:col-span-4 block img-frame aspect-[16/10] rounded-sm border border-[#D8D4C8]">' +
            '<img src="' +
            escapeHtml(item.image) +
            '" loading="lazy" alt="' +
            escapeHtml(item.title) +
            '" class="w-full h-full object-cover">' +
            "</a>" +
            '<div class="sm:col-span-8">' +
            '<div class="flex items-center gap-3 mb-2">' +
            '<span class="text-[11px] font-bold uppercase tracking-wider text-[#85660D]">' +
            escapeHtml(itemCat.name) +
            "</span>" +
            '<span class="text-xs text-[#4A4A46]">' +
            escapeHtml(item.date) +
            " &middot; " +
            escapeHtml(item.readingTime) +
            "</span>" +
            "</div>" +
            '<h3 class="font-serif-editorial text-xl font-bold text-[#0A0A0A] leading-snug mb-2.5">' +
            '<a href="' +
            articleUrl(item.id) +
            '" class="headline-link">' +
            escapeHtml(item.title) +
            "</a>" +
            "</h3>" +
            '<p class="text-sm text-[#4A4A46] leading-relaxed mb-3">' +
            escapeHtml(item.summary) +
            "</p>" +
            '<p class="text-xs text-[#4A4A46]">By <span class="font-semibold text-[#0A0A0A]">' +
            escapeHtml(itemAuthor.name) +
            "</span></p>" +
            "</div>" +
            "</article>"
          );
        })
        .join("");

      const totalShown = 1 + toDisplay.length;
      countEl.textContent = "Showing " + totalShown + " of " + articles.length + " articles.";

      if (toDisplay.length < remaining.length) {
        loadMoreBtn.classList.remove("hidden");
      } else {
        loadMoreBtn.classList.add("hidden");
      }
    }

    if (filterBar) {
      filterBar.addEventListener("click", function (e) {
        const btn = e.target.closest("button[data-cat]");
        if (!btn) return;
        currentAuthor = null;
        currentCat = btn.dataset.cat;
        visibleCount = PAGE_SIZE;
        try {
          const nextUrl =
            currentCat === "all" ? "category.html" : "category.html?cat=" + encodeURIComponent(currentCat);
          window.history.replaceState(null, "", nextUrl);
        } catch (err) {
          // Ignore on strict file:// origins
        }
        renderView();
      });
    }

    if (loadMoreBtn) {
      loadMoreBtn.addEventListener("click", function () {
        visibleCount += PAGE_SIZE;
        renderView();
      });
    }

    renderView();
  }

  /* --------------------------------------------------------------------------
     6. Team Page Renderer (team.html) — Leadership & Editors Top, Writers Below
     -------------------------------------------------------------------------- */

  function renderTeamCard(member) {
    const count = DATA.getArticlesByAuthor(member.id).length;
    const isLeadership = member.tier === "leadership";
    const specsHtml = member.specialisations
      .map(function (spec) {
        return (
          '<span class="inline-block bg-[#F5F5F2] text-[#0A0A0A] text-xs font-medium px-2.5 py-1 rounded-sm border border-[#DFDDD4]">' +
          escapeHtml(spec) +
          "</span>"
        );
      })
      .join("");

    return (
      '<article class="sd-box-3d ' +
      (isLeadership ? "editorial-rule-gold" : "") +
      ' p-7 flex flex-col">' +
      '<div class="flex items-center gap-4 mb-5">' +
      '<img src="' +
      escapeHtml(member.avatar) +
      '" loading="lazy" alt="Portrait of ' +
      escapeHtml(member.name) +
      '" class="w-20 h-20 rounded-full object-cover border-2 border-[#C9A227] shrink-0">' +
      "<div class=\"min-w-0\">" +
      (isLeadership
        ? '<span class="inline-block bg-[#0A0A0A] text-[#C9A227] text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 mb-1.5">Editorial Leadership</span>'
        : "") +
      '<h3 class="font-serif-editorial text-xl font-bold text-[#0A0A0A]">' +
      escapeHtml(member.name) +
      "</h3>" +
      '<p class="text-sm font-semibold text-[#85660D]">' +
      escapeHtml(member.role) +
      "</p>" +
      "</div>" +
      "</div>" +
      '<p class="text-sm text-[#4A4A46] leading-[1.7] mb-5 flex-1">' +
      escapeHtml(member.bio) +
      "</p>" +
      '<div class="mb-5">' +
      '<p class="text-[11px] font-bold uppercase tracking-wider text-[#4A4A46] mb-2">Areas of Expertise</p>' +
      '<div class="flex flex-wrap gap-2">' +
      specsHtml +
      "</div>" +
      "</div>" +
      '<div class="pt-4 border-t border-[#DFDDD4] flex flex-wrap items-center justify-between gap-2 text-xs">' +
      '<a href="' +
      authorUrl(member.id) +
      '" class="font-bold text-[#85660D] hover:underline py-1">View published work (' +
      count +
      ") &rarr;</a>" +
      '<span class="text-[#4A4A46] truncate">' +
      escapeHtml(member.email) +
      "</span>" +
      "</div>" +
      "</article>"
    );
  }

  function renderTeamPage() {
    const leadershipGrid = document.getElementById("team-leadership-grid");
    const writersGrid = document.getElementById("team-writers-grid");
    if (!leadershipGrid && !writersGrid) return;

    const leaders = DATA.TEAM.filter(function (m) {
      return m.tier === "leadership";
    });
    const writers = DATA.TEAM.filter(function (m) {
      return m.tier !== "leadership";
    });

    if (leadershipGrid) {
      leadershipGrid.innerHTML = leaders.map(renderTeamCard).join("");
    }
    if (writersGrid) {
      writersGrid.innerHTML = writers.map(renderTeamCard).join("");
    }
  }

  /* --------------------------------------------------------------------------
     7. About Page Contact Form (about.html)
     -------------------------------------------------------------------------- */

  function initAboutContactForm() {
    const form = document.getElementById("editorial-contact-form");
    const feedback = document.getElementById("contact-form-feedback");
    if (!form || !feedback) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = form.querySelector("#contact-name").value.trim();
      const email = form.querySelector("#contact-email").value.trim();
      const message = form.querySelector("#contact-message").value.trim();

      feedback.classList.remove("hidden", "text-red-700", "text-emerald-800");

      if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) {
        feedback.textContent = "Please complete your name, a valid email address, and a brief note (minimum 10 characters).";
        feedback.classList.add("text-red-700");
        return;
      }

      feedback.textContent =
        "Thank you, " + name + ". Your note has been logged for the editorial desk (demo form — no backend connected).";
      feedback.classList.add("text-emerald-800");
      form.reset();
    });
  }

  /* --------------------------------------------------------------------------
     8. Publish / Demo Publishing Page (publish.html)
     -------------------------------------------------------------------------- */

  function slugifyTitle(title) {
    const base = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 50);
    return (base || "dispatch") + "-" + Date.now().toString(36);
  }

  function formatBodyTextToBlocks(rawText, optionalPullQuote) {
    const lines = String(rawText || "").split(/\r?\n/);
    const blocks = [];
    let bulletBuffer = [];

    function flushBullets() {
      if (!bulletBuffer.length) return;
      blocks.push(
        '<ul class="key-points">' +
          bulletBuffer
            .map(function (item) {
              return "<li>" + escapeHtml(item) + "</li>";
            })
            .join("") +
          "</ul>"
      );
      bulletBuffer = [];
    }

    lines.forEach(function (line) {
      const trimmed = line.trim();
      if (!trimmed) {
        flushBullets();
        return;
      }
      if (trimmed.startsWith("## ")) {
        flushBullets();
        blocks.push("<h2>" + escapeHtml(trimmed.slice(3).trim()) + "</h2>");
      } else if (trimmed.startsWith("### ")) {
        flushBullets();
        blocks.push("<h3>" + escapeHtml(trimmed.slice(4).trim()) + "</h3>");
      } else if (trimmed.startsWith("> ")) {
        flushBullets();
        blocks.push('<blockquote class="pull-quote">' + escapeHtml(trimmed.slice(2).trim()) + "</blockquote>");
      } else if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
        bulletBuffer.push(trimmed.slice(2).trim());
      } else {
        flushBullets();
        blocks.push(escapeHtml(trimmed));
      }
    });
    flushBullets();

    if (optionalPullQuote && optionalPullQuote.trim()) {
      const quoteBlock =
        '<blockquote class="pull-quote">' + escapeHtml(optionalPullQuote.trim()) + "</blockquote>";
      if (blocks.length > 1) {
        blocks.splice(1, 0, quoteBlock);
      } else {
        blocks.push(quoteBlock);
      }
    }

    return blocks;
  }

  function rawBlocksToEditableText(blocks) {
    if (!Array.isArray(blocks)) return "";
    return blocks
      .map(function (b) {
        const tmp = document.createElement("div");
        tmp.innerHTML = b;
        const trimmed = b.trim();
        if (trimmed.startsWith("<h2>")) return "## " + tmp.textContent.trim();
        if (trimmed.startsWith("<h3>")) return "### " + tmp.textContent.trim();
        if (trimmed.startsWith("<blockquote")) return "> " + tmp.textContent.trim();
        if (trimmed.startsWith("<ul")) {
          return Array.from(tmp.querySelectorAll("li"))
            .map(function (li) {
              return "- " + li.textContent.trim();
            })
            .join("\n");
        }
        return tmp.textContent.trim();
      })
      .join("\n\n");
  }

  function initPublishPage() {
    const form = document.getElementById("publish-article-form");
    if (!form) return;

    const titleInput = document.getElementById("pub-title");
    const categorySelect = document.getElementById("pub-category");
    const authorSelect = document.getElementById("pub-author");
    const customAuthorFields = document.getElementById("pub-custom-author-fields");
    const customAuthorNameInput = document.getElementById("pub-custom-author-name");
    const customAuthorRoleInput = document.getElementById("pub-custom-author-role");
    const standfirstInput = document.getElementById("pub-standfirst");
    const summaryInput = document.getElementById("pub-summary");
    const imageInput = document.getElementById("pub-image");
    const imageFileInput = document.getElementById("pub-image-file");
    const randomImgBtn = document.getElementById("pub-random-img-btn");
    const imageCaptionInput = document.getElementById("pub-image-caption");
    const pullQuoteInput = document.getElementById("pub-pull-quote");
    const bodyInput = document.getElementById("pub-body");
    const featuredCheckbox = document.getElementById("pub-featured");
    const editorsPickCheckbox = document.getElementById("pub-editors-pick");
    const submitBtn = document.getElementById("pub-submit-btn");
    const cancelEditBtn = document.getElementById("pub-cancel-edit-btn");
    const feedbackEl = document.getElementById("pub-feedback");
    const customListEl = document.getElementById("custom-articles-list");
    const exportBtn = document.getElementById("export-custom-json-btn");
    const formHeadingEl = document.getElementById("pub-form-heading");

    DATA.TEAM.forEach(function (member) {
      const opt = document.createElement("option");
      opt.value = member.id;
      opt.textContent = member.name + " (" + member.role + ")";
      authorSelect.appendChild(opt);
    });
    const customOpt = document.createElement("option");
    customOpt.value = "__custom__";
    customOpt.textContent = "Custom / Guest Contributor...";
    authorSelect.appendChild(customOpt);

    function toggleCustomAuthor() {
      const isCustom = authorSelect.value === "__custom__";
      customAuthorFields.classList.toggle("hidden", !isCustom);
    }
    authorSelect.addEventListener("change", toggleCustomAuthor);

    if (randomImgBtn) {
      randomImgBtn.addEventListener("click", function () {
        const seed = "desk-" + Math.floor(Math.random() * 10000);
        imageInput.value = "https://picsum.photos/seed/" + seed + "/1200/675";
      });
    }

    if (imageFileInput) {
      imageFileInput.addEventListener("change", function (e) {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        if (file.size > 1500000) {
          feedbackEl.className = "text-sm font-medium text-red-700 bg-red-50 border border-red-200 p-3 rounded-sm";
          feedbackEl.textContent =
            "Image is larger than 1.5 MB. Please choose a smaller image or paste an image URL.";
          feedbackEl.classList.remove("hidden");
          return;
        }
        const reader = new FileReader();
        reader.onload = function (ev) {
          imageInput.value = ev.target.result;
        };
        reader.readAsDataURL(file);
      });
    }

    let editingId = getQueryParam("edit");

    function loadArticleIntoForm(id) {
      const existing = DATA.CUSTOM_ARTICLES.find(function (a) {
        return a.id === id;
      });
      if (!existing) {
        editingId = null;
        return;
      }

      formHeadingEl.textContent = "Edit Published Dispatch";
      submitBtn.textContent = "Save Changes";
      cancelEditBtn.classList.remove("hidden");

      titleInput.value = existing.title || "";
      categorySelect.value = existing.category || "geopolitics";
      if (existing.customAuthorName) {
        authorSelect.value = "__custom__";
        customAuthorNameInput.value = existing.customAuthorName;
        customAuthorRoleInput.value = existing.customAuthorRole || "";
      } else {
        authorSelect.value = existing.authorId || DATA.TEAM[0].id;
      }
      toggleCustomAuthor();

      standfirstInput.value = existing.standfirst || "";
      summaryInput.value = existing.summary || "";
      imageInput.value = existing.image || "";
      imageCaptionInput.value = existing.imageCaption || "";
      pullQuoteInput.value = "";
      bodyInput.value = rawBlocksToEditableText(existing.body);
      featuredCheckbox.checked = Boolean(existing.featured);
      editorsPickCheckbox.checked = Boolean(existing.editorsPick);
    }

    function resetFormMode() {
      editingId = null;
      form.reset();
      toggleCustomAuthor();
      formHeadingEl.textContent = "Publish New Article or News Briefing";
      submitBtn.textContent = "Publish Article";
      cancelEditBtn.classList.add("hidden");
      try {
        window.history.replaceState(null, "", "publish.html");
      } catch (err) {
        // Ignore on strict file://
      }
    }

    if (cancelEditBtn) {
      cancelEditBtn.addEventListener("click", resetFormMode);
    }

    function renderCustomList() {
      if (!customListEl) return;
      const list = DATA.CUSTOM_ARTICLES;
      if (!list.length) {
        customListEl.innerHTML =
          '<p class="text-sm text-[#4A4A46] py-4">No custom articles published yet. Use the form to test adding an article—it will appear immediately across the homepage, search, and topic pages.</p>';
        return;
      }

      customListEl.innerHTML = list
        .map(function (item) {
          const cat = DATA.getCategory(item.category);
          const author = DATA.getAuthor(item.authorId, item);
          return (
            '<div class="py-4 border-b border-[#DFDDD4] last:border-b-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3">' +
            "<div>" +
            '<div class="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#85660D] mb-1">' +
            "<span>" +
            escapeHtml(cat.name) +
            "</span>" +
            (item.featured ? '<span class="bg-[#0A0A0A] text-[#C9A227] px-1.5 py-0.5">Hero</span>' : "") +
            (item.editorsPick ? '<span class="bg-[#F5F5F2] text-[#0A0A0A] border border-[#DFDDD4] px-1.5 py-0.5">Editor\'s Pick</span>' : "") +
            "</div>" +
            '<h3 class="font-serif-editorial text-base font-bold text-[#0A0A0A]">' +
            '<a href="' +
            articleUrl(item.id) +
            '" class="headline-link">' +
            escapeHtml(item.title) +
            "</a>" +
            "</h3>" +
            '<p class="text-xs text-[#4A4A46] mt-0.5">By ' +
            escapeHtml(author.name) +
            " &middot; " +
            escapeHtml(item.date) +
            " &middot; " +
            escapeHtml(item.readingTime) +
            "</p>" +
            "</div>" +
            '<div class="flex items-center gap-2 shrink-0">' +
            '<a href="' +
            articleUrl(item.id) +
            '" class="px-3 py-2 text-xs font-semibold border border-[#DFDDD4] bg-white text-[#0A0A0A] hover:bg-[#F5F5F2] rounded-sm">View</a>' +
            '<button type="button" data-edit-id="' +
            escapeHtml(item.id) +
            '" class="px-3 py-2 text-xs font-semibold border border-[#0A0A0A] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#C9A227] rounded-sm">Edit</button>' +
            '<button type="button" data-delete-id="' +
            escapeHtml(item.id) +
            '" class="px-3 py-2 text-xs font-semibold border border-red-700 text-red-700 hover:bg-red-700 hover:text-white rounded-sm">Delete</button>' +
            "</div>" +
            "</div>"
          );
        })
        .join("");
    }

    if (customListEl) {
      customListEl.addEventListener("click", function (e) {
        const editBtn = e.target.closest("button[data-edit-id]");
        const delBtn = e.target.closest("button[data-delete-id]");

        if (editBtn) {
          editingId = editBtn.dataset.editId;
          loadArticleIntoForm(editingId);
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else if (delBtn) {
          const targetId = delBtn.dataset.deleteId;
          DATA.deleteCustomArticle(targetId);
          if (editingId === targetId) resetFormMode();
          renderCustomList();
        }
      });
    }

    if (exportBtn) {
      exportBtn.addEventListener("click", function () {
        const blob = new Blob([JSON.stringify(DATA.CUSTOM_ARTICLES, null, 2)], {
          type: "application/json"
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "strategic-desk-articles.json";
        a.click();
        URL.revokeObjectURL(url);
      });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      feedbackEl.classList.add("hidden");

      const title = titleInput.value.trim();
      const standfirst = (standfirstInput ? standfirstInput.value.trim() : "") || bodyInput.value.trim().slice(0, 140) + "...";
      const bodyRaw = bodyInput.value.trim();

      if (!title || !bodyRaw) {
        feedbackEl.className = "text-sm font-medium text-red-700 bg-red-50 border border-red-200 p-3 rounded-sm";
        feedbackEl.textContent = "Please fill in at least the Headline and Article Body.";
        feedbackEl.classList.remove("hidden");
        return;
      }

      const isCustomAuthor = authorSelect.value === "__custom__";
      const customName = customAuthorNameInput.value.trim();
      if (isCustomAuthor && !customName) {
        feedbackEl.className = "text-sm font-medium text-red-700 bg-red-50 border border-red-200 p-3 rounded-sm";
        feedbackEl.textContent = "Please enter the guest contributor's name.";
        feedbackEl.classList.remove("hidden");
        customAuthorNameInput.focus();
        return;
      }

      const wordCount = bodyRaw.split(/\s+/).filter(Boolean).length;
      const readingMinutes = Math.max(1, Math.round(wordCount / 200));
      const todayFormatted = new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric"
      });

      const id = editingId || slugifyTitle(title);
      const imageVal =
        imageInput.value.trim() || "https://picsum.photos/seed/" + encodeURIComponent(id) + "/1200/675";

      const articleRecord = {
        id: id,
        title: title,
        standfirst: standfirst,
        category: categorySelect.value,
        authorId: isCustomAuthor ? "guest" : authorSelect.value,
        customAuthorName: isCustomAuthor ? customName : "",
        customAuthorRole: isCustomAuthor ? customAuthorRoleInput.value.trim() || "Contributing Writer" : "",
        date: todayFormatted,
        readingTime: readingMinutes + " min read",
        image: imageVal,
        imageCaption:
          (imageCaptionInput && imageCaptionInput.value.trim()) || "Submitted via The Strategic Desk demo studio.",
        featured: featuredCheckbox ? featuredCheckbox.checked : false,
        editorsPick: editorsPickCheckbox ? editorsPickCheckbox.checked : false,
        summary: (summaryInput && summaryInput.value.trim()) || standfirst,
        body: formatBodyTextToBlocks(bodyRaw, pullQuoteInput ? pullQuoteInput.value : ""),
        isCustom: true
      };

      if (editingId) {
        DATA.updateCustomArticle(editingId, articleRecord);
      } else {
        DATA.addCustomArticle(articleRecord);
      }

      feedbackEl.className = "text-sm font-medium text-[#0A0A0A] bg-[#F5F5F2] border border-[#C9A227] p-4 rounded-sm";
      feedbackEl.innerHTML =
        (editingId ? "Dispatch updated. " : "Published to The Strategic Desk demo. ") +
        '<a href="' +
        articleUrl(articleRecord.id) +
        '" class="font-bold underline text-[#85660D] ml-2">Read Article &rarr;</a>' +
        ' <a href="index.html" class="font-bold underline text-[#0A0A0A] ml-3">View on Homepage &rarr;</a>';
      feedbackEl.classList.remove("hidden");

      resetFormMode();
      renderCustomList();
    });

    if (editingId) {
      loadArticleIntoForm(editingId);
    }
    renderCustomList();
  }

  /* --------------------------------------------------------------------------
     9. Boot
     -------------------------------------------------------------------------- */

  document.addEventListener("DOMContentLoaded", function () {
    initThemeToggle();
    initEditorialDate();
    initMobileMenu();
    initLiveSearch();
    initNewsletterForms();
    renderHomePage();
    renderArticlePage();
    renderCategoryPage();
    renderTeamPage();
    initAboutContactForm();
    initPublishPage();
    initLazyImages();
  });
})();
