/**
 * The Strategic Desk — Shared UI & Page Controllers
 * Vanilla JavaScript, compatible with both file:// and HTTP servers.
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
     2. Global Chrome: Date, Mobile Menu, Live Search, Newsletter, Lazy Images
     -------------------------------------------------------------------------- */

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
            '<div class="p-4 text-sm text-gray-600">No articles matched "<strong>' +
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
              '" class="block px-4 py-3 border-b border-gray-100 last:border-b-0 hover:bg-[#EEF2F5] transition-colors">' +
              '<span class="block text-[11px] font-bold uppercase tracking-wider text-[#B63A3A]">' +
              escapeHtml(cat.name) +
              "</span>" +
              '<span class="block font-serif-editorial text-sm font-semibold text-[#12213A] mt-0.5 leading-snug">' +
              escapeHtml(article.title) +
              "</span>" +
              '<span class="block text-xs text-gray-500 mt-1">' +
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

        feedback.classList.remove("hidden", "text-red-700", "text-emerald-800", "text-emerald-200", "text-red-200");

        if (!emailPattern.test(email)) {
          feedback.textContent = "Please enter a valid email address to subscribe.";
          feedback.classList.add(form.dataset.dark === "true" ? "text-red-200" : "text-red-700");
          emailInput.focus();
          return;
        }

        feedback.textContent =
          "Subscribed. Your morning briefing for " + email + " is confirmed (demo mode — no data stored).";
        feedback.classList.add(form.dataset.dark === "true" ? "text-emerald-200" : "text-emerald-800");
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

    // 1. Reference-inspired Rounded Split Hero Card
    heroContainer.innerHTML =
      '<div class="bg-[#12213A] rounded-2xl overflow-hidden shadow-sm border border-[#12213A] grid grid-cols-1 lg:grid-cols-12">' +
      '<div class="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-center order-2 lg:order-1">' +
      '<div class="flex items-center gap-2.5 mb-3">' +
      '<span class="inline-block bg-[#B63A3A] text-white text-[11px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-sm">' +
      escapeHtml(featuredCat.name) +
      "</span>" +
      '<span class="text-xs font-medium text-gray-300 uppercase tracking-wider">Featured Briefing</span>' +
      "</div>" +
      '<h1 class="font-serif-editorial text-2xl sm:text-3xl lg:text-[2.35rem] font-bold text-white leading-tight mb-4">' +
      '<a href="' +
      articleUrl(featured.id) +
      '" class="hover:underline decoration-1 underline-offset-4">' +
      escapeHtml(featured.title) +
      "</a>" +
      "</h1>" +
      '<p class="text-gray-200 text-sm sm:text-base leading-relaxed mb-6">' +
      escapeHtml(featured.standfirst) +
      "</p>" +
      '<div class="flex flex-wrap items-center justify-between gap-4 pt-2">' +
      '<a href="' +
      articleUrl(featured.id) +
      '" class="inline-flex items-center gap-2 bg-white hover:bg-[#EEF2F5] text-[#12213A] text-xs sm:text-sm font-bold px-5 py-2.5 rounded-full transition-colors">' +
      "Read Detail <span aria-hidden=\"true\">&rarr;</span>" +
      "</a>" +
      '<div class="text-xs text-gray-300">' +
      '<span>By <a href="' +
      authorUrl(featuredAuthor.id, featuredAuthor) +
      '" class="font-semibold text-white hover:underline">' +
      escapeHtml(featuredAuthor.name) +
      "</a></span>" +
      ' &middot; <time>' +
      escapeHtml(featured.date) +
      "</time> &middot; <span>" +
      escapeHtml(featured.readingTime) +
      "</span>" +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="lg:col-span-6 relative min-h-[240px] sm:min-h-[320px] lg:min-h-[380px] order-1 lg:order-2">' +
      '<a href="' +
      articleUrl(featured.id) +
      '" class="block w-full h-full">' +
      '<img src="' +
      escapeHtml(featured.image) +
      '" alt="' +
      escapeHtml(featured.title) +
      '" class="w-full h-full object-cover">' +
      '<div class="hidden lg:block absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#12213A] to-transparent pointer-events-none"></div>' +
      "</a>" +
      "</div>" +
      "</div>";

    const nonFeatured = DATA.ARTICLES.filter(function (a) {
      return a.id !== featured.id;
    });

    // 2. Breaking Briefings (4-Column Top Row)
    const breakingContainer = document.getElementById("breaking-briefings-grid");
    if (breakingContainer) {
      const topFour = nonFeatured.slice(0, 4);
      breakingContainer.innerHTML = topFour
        .map(function (article) {
          const cat = DATA.getCategory(article.category);
          return (
            '<article class="group flex flex-col">' +
            '<a href="' +
            articleUrl(article.id) +
            '" class="block img-frame aspect-[16/10] rounded-xl border border-[#DCE4EC] mb-3">' +
            '<img data-src="' +
            escapeHtml(article.image) +
            '" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==" loading="lazy" alt="' +
            escapeHtml(article.title) +
            '" class="w-full h-full object-cover">' +
            "</a>" +
            '<div class="flex items-center justify-between gap-2 text-[11px] text-gray-500 mb-1.5">' +
            '<a href="' +
            categoryUrl(cat.slug) +
            '" class="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-[#B63A3A] hover:underline">' +
            '<span class="w-1.5 h-1.5 rounded-full bg-[#B63A3A]" aria-hidden="true"></span>' +
            escapeHtml(cat.name) +
            "</a>" +
            "<time>" +
            escapeHtml(article.date) +
            "</time>" +
            "</div>" +
            '<h3 class="font-serif-editorial text-base font-bold text-[#12213A] leading-snug mb-1.5">' +
            '<a href="' +
            articleUrl(article.id) +
            '" class="headline-link">' +
            escapeHtml(article.title) +
            "</a>" +
            "</h3>" +
            '<p class="text-xs text-[#4B5563] leading-relaxed line-clamp-2">' +
            escapeHtml(article.summary) +
            "</p>" +
            "</article>"
          );
        })
        .join("");
    }

    // 3. Strategic Indicators Table (Reference "Ranking" Block)
    renderStrategicIndicatorsWidget();

    // 4. Latest Analysis (Compact 2-Column x 3-Row Thumbnail Grid)
    const latestContainer = document.getElementById("latest-analysis-list");
    if (latestContainer) {
      const latestStories = nonFeatured.slice(4, 10);
      latestContainer.innerHTML = latestStories
        .map(function (article) {
          const cat = DATA.getCategory(article.category);
          return (
            '<article class="flex items-start gap-3.5 p-2.5 rounded-xl hover:bg-[#EEF2F5]/70 transition-colors border border-transparent hover:border-[#DCE4EC]">' +
            '<a href="' +
            articleUrl(article.id) +
            '" class="w-24 h-20 shrink-0 block img-frame rounded-lg border border-[#DCE4EC]">' +
            '<img data-src="' +
            escapeHtml(article.image) +
            '" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==" loading="lazy" alt="' +
            escapeHtml(article.title) +
            '" class="w-full h-full object-cover">' +
            "</a>" +
            '<div class="min-w-0 flex-1">' +
            '<a href="' +
            categoryUrl(cat.slug) +
            '" class="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#B63A3A] mb-1">' +
            '<span class="w-1.5 h-1.5 rounded-full bg-[#B63A3A]" aria-hidden="true"></span>' +
            escapeHtml(cat.name) +
            "</a>" +
            '<h3 class="font-serif-editorial text-sm font-bold text-[#12213A] leading-snug line-clamp-2 mb-1">' +
            '<a href="' +
            articleUrl(article.id) +
            '" class="headline-link">' +
            escapeHtml(article.title) +
            "</a>" +
            "</h3>" +
            '<span class="text-[11px] text-gray-500">' +
            escapeHtml(article.date) +
            "</span>" +
            "</div>" +
            "</article>"
          );
        })
        .join("");
    }

    // 5. Editor's Pick block (Left Surface Card)
    const picksContainer = document.getElementById("editors-pick-list");
    if (picksContainer) {
      const picks = DATA.ARTICLES.filter(function (a) {
        return a.editorsPick;
      }).slice(0, 3);

      picksContainer.innerHTML = picks
        .map(function (article) {
          const cat = DATA.getCategory(article.category);
          return (
            '<article class="grid grid-cols-12 gap-4 items-center py-4 first:pt-0 last:pb-0 border-b border-[#DCE4EC] last:border-b-0">' +
            '<a href="' +
            articleUrl(article.id) +
            '" class="col-span-4 block img-frame aspect-[16/11] rounded-lg border border-[#DCE4EC]">' +
            '<img data-src="' +
            escapeHtml(article.image) +
            '" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==" loading="lazy" alt="' +
            escapeHtml(article.title) +
            '" class="w-full h-full object-cover">' +
            "</a>" +
            '<div class="col-span-8">' +
            '<div class="flex items-center justify-between gap-2 text-[10px] text-gray-500 mb-1">' +
            '<a href="' +
            categoryUrl(cat.slug) +
            '" class="font-bold uppercase tracking-wider text-[#B63A3A] hover:underline">' +
            escapeHtml(cat.name) +
            "</a>" +
            "<time>" +
            escapeHtml(article.date) +
            "</time>" +
            "</div>" +
            '<h3 class="font-serif-editorial text-sm sm:text-base font-bold text-[#12213A] leading-snug mb-1">' +
            '<a href="' +
            articleUrl(article.id) +
            '" class="headline-link">' +
            escapeHtml(article.title) +
            "</a>" +
            "</h3>" +
            '<p class="text-xs text-[#4B5563] line-clamp-2 leading-relaxed">' +
            escapeHtml(article.summary) +
            "</p>" +
            "</div>" +
            "</article>"
          );
        })
        .join("");
    }

    // 6. Dark Overlay Spotlight Card (Right Feature Panel)
    const spotlightContainer = document.getElementById("spotlight-feature");
    if (spotlightContainer) {
      const spotlight =
        DATA.ARTICLES.find(function (a) {
          return a.id === "central-bank-liquidity-buffers-fragmenting";
        }) || nonFeatured[0];
      const spotCat = DATA.getCategory(spotlight.category);

      spotlightContainer.innerHTML =
        '<article class="relative h-full min-h-[340px] rounded-2xl overflow-hidden border border-[#DCE4EC] bg-[#12213A] flex items-end">' +
        '<img data-src="' +
        escapeHtml(spotlight.image) +
        '" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==" loading="lazy" alt="' +
        escapeHtml(spotlight.title) +
        '" class="absolute inset-0 w-full h-full object-cover">' +
        '<div class="absolute inset-0 bg-gradient-to-t from-[#0B1526] via-[#0B1526]/70 to-transparent"></div>' +
        '<div class="relative z-10 p-6 sm:p-8 text-white">' +
        '<p class="text-xs font-semibold text-gray-200 mb-2">' +
        escapeHtml(spotCat.name) +
        " &middot; " +
        escapeHtml(spotlight.date) +
        "</p>" +
        '<h3 class="font-serif-editorial text-2xl sm:text-3xl font-bold leading-tight mb-3">' +
        '<a href="' +
        articleUrl(spotlight.id) +
        '" class="hover:underline underline-offset-4 decoration-1">' +
        escapeHtml(spotlight.title) +
        "</a>" +
        "</h3>" +
        '<p class="text-sm text-gray-200 leading-relaxed mb-5 line-clamp-2">' +
        escapeHtml(spotlight.standfirst) +
        "</p>" +
        '<a href="' +
        articleUrl(spotlight.id) +
        '" class="inline-flex items-center gap-2 bg-[#B63A3A] hover:bg-[#992D2D] text-white text-xs font-bold px-4 py-2 rounded-full transition-colors">' +
        "Read Data Briefing <span aria-hidden=\"true\">&rarr;</span>" +
        "</a>" +
        "</div>" +
        "</article>";
    }

    // 7. Four Topic Sections (3 cards each, clean rounded-xl style)
    ["geopolitics", "economics", "defence", "diplomacy"].forEach(function (slug) {
      const container = document.getElementById("topic-" + slug);
      if (!container) return;

      const stories = DATA.getArticlesByCategory(slug).slice(0, 3);
      container.innerHTML = stories
        .map(function (article) {
          const cat = DATA.getCategory(article.category);
          const author = DATA.getAuthor(article.authorId, article);
          return (
            '<article class="bg-white border border-[#DCE4EC] rounded-xl overflow-hidden flex flex-col hover:border-[#12213A]/40 transition-colors">' +
            '<a href="' +
            articleUrl(article.id) +
            '" class="block img-frame aspect-[16/10]">' +
            '<img data-src="' +
            escapeHtml(article.image) +
            '" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==" loading="lazy" alt="' +
            escapeHtml(article.title) +
            '" class="w-full h-full object-cover">' +
            "</a>" +
            '<div class="p-5 flex-1 flex flex-col">' +
            '<div class="flex items-center justify-between gap-2 text-[11px] text-gray-500 mb-2">' +
            '<span class="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-[#B63A3A]">' +
            '<span class="w-1.5 h-1.5 rounded-full bg-[#B63A3A]" aria-hidden="true"></span>' +
            escapeHtml(cat.name) +
            "</span>" +
            "<time>" +
            escapeHtml(article.date) +
            "</time>" +
            "</div>" +
            '<h3 class="font-serif-editorial text-lg font-bold text-[#12213A] leading-snug mb-2">' +
            '<a href="' +
            articleUrl(article.id) +
            '" class="headline-link">' +
            escapeHtml(article.title) +
            "</a>" +
            "</h3>" +
            '<p class="text-sm text-[#4B5563] leading-relaxed mb-4 flex-1 line-clamp-3">' +
            escapeHtml(article.summary) +
            "</p>" +
            '<div class="text-xs text-gray-500 pt-3 border-t border-gray-100 flex items-center justify-between">' +
            '<span class="font-medium text-[#12213A]">' +
            escapeHtml(author.name) +
            "</span>" +
            "<span>" +
            escapeHtml(article.readingTime) +
            "</span>" +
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
        '<th class="py-2.5 pl-3 pr-2 text-left font-semibold text-gray-500">#</th>' +
        dataset.columns
          .map(function (col, i) {
            return (
              '<th class="py-2.5 px-2 font-semibold text-gray-500 ' +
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
            '<tr class="border-t border-gray-100 hover:bg-[#EEF2F5]/60">' +
            '<td class="py-3 pl-3 pr-2 text-xs font-semibold text-gray-400">' +
            row.rank +
            "</td>" +
            '<td class="py-3 px-2 text-xs sm:text-sm font-semibold text-[#12213A]">' +
            escapeHtml(row.name) +
            "</td>" +
            '<td class="py-3 px-2 text-xs text-right text-gray-600 tabular-nums">' +
            escapeHtml(row.c1) +
            "</td>" +
            '<td class="py-3 px-2 text-xs text-right text-gray-600 tabular-nums">' +
            escapeHtml(row.c2) +
            "</td>" +
            '<td class="py-3 px-2 text-xs text-right font-medium text-[#B63A3A] tabular-nums">' +
            escapeHtml(row.c3) +
            "</td>" +
            '<td class="py-3 px-2 pr-3 text-xs sm:text-sm text-right font-bold text-[#12213A] tabular-nums">' +
            escapeHtml(row.score) +
            "</td>" +
            "</tr>"
          );
        })
        .join("");

      tableEl.innerHTML =
        '<thead><tr class="text-[11px] uppercase tracking-wider bg-[#EEF2F5]/70">' +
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

    // Default to Economics chart showcase if opened directly without ?id=
    const requestedId = getQueryParam("id") || "central-bank-liquidity-buffers-fragmenting";
    const article = DATA.getArticleById(requestedId);
    const cat = DATA.getCategory(article.category);
    const author = DATA.getAuthor(article.authorId, article);

    document.title = article.title + " — The Strategic Desk";

    // Header elements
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
        '" class="font-semibold text-[#12213A] hover:text-[#B63A3A] underline-offset-2 hover:underline">' +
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
            '" class="font-semibold text-[#B63A3A] hover:underline">Edit Article</a>'
          : "");
    }
    if (imgEl) {
      imgEl.src = article.image;
      imgEl.alt = article.title;
    }
    if (captionEl) captionEl.textContent = article.imageCaption || "";

    // Build body HTML: if paragraph starts with "<", insert raw block; otherwise wrap in <p>
    if (bodyEl) {
      const renderedBlocks = article.body.map(function (block) {
        if (block.trim().startsWith("<")) return block;
        return "<p>" + block + "</p>";
      });
      bodyEl.innerHTML = renderedBlocks.join("\n");
    }

    // Optional Chart.js Data Block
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
        activeChartInstance = new window.Chart(canvas.getContext("2d"), {
          type: article.chart.type || "bar",
          data: {
            labels: article.chart.labels,
            datasets: article.chart.datasets
          },
          options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
              legend: {
                position: "bottom",
                labels: {
                  color: "#1F2937",
                  font: { family: "Inter, sans-serif", size: 12 }
                }
              }
            },
            scales: {
              y: {
                beginAtZero: true,
                grid: { color: "#E5E7EB" },
                ticks: { color: "#4B5563" }
              },
              x: {
                grid: { display: false },
                ticks: { color: "#4B5563" }
              }
            }
          }
        });
      } else {
        chartWrapper.classList.add("hidden");
      }
    }

    // Author Box
    if (authorBox) {
      authorBox.innerHTML =
        '<img src="' +
        escapeHtml(author.avatar) +
        '" loading="lazy" alt="' +
        escapeHtml(author.name) +
        '" class="w-16 h-16 rounded-full object-cover border border-[#D5DEE6] shrink-0">' +
        "<div>" +
        '<p class="text-[11px] font-bold uppercase tracking-wider text-[#B63A3A] mb-0.5">About the Author</p>' +
        '<h3 class="font-serif-editorial text-lg font-bold text-[#12213A]">' +
        escapeHtml(author.name) +
        "</h3>" +
        '<p class="text-xs font-medium text-gray-600 mb-2">' +
        escapeHtml(author.role) +
        "</p>" +
        '<p class="text-sm text-[#4B5563] leading-relaxed mb-3">' +
        escapeHtml(author.bio) +
        "</p>" +
        '<div class="flex flex-wrap gap-4 text-xs font-semibold">' +
        (!author.isGuest
          ? '<a href="' +
            authorUrl(author.id, author) +
            '" class="text-[#B63A3A] hover:underline">More by ' +
            escapeHtml(author.name) +
            " &rarr;</a>"
          : "") +
        '<a href="team.html" class="text-[#12213A] hover:underline">Full Editorial Team</a>' +
        "</div>" +
        "</div>";
    }

    // Social Share Buttons
    initArticleShareButtons(article);

    // Related Articles Grid (same category first, then recent others)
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
          return (
            '<article class="bg-white border border-[#D5DEE6] rounded-sm flex flex-col">' +
            '<a href="' +
            articleUrl(item.id) +
            '" class="block img-frame aspect-[16/10]">' +
            '<img data-src="' +
            escapeHtml(item.image) +
            '" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==" loading="lazy" alt="' +
            escapeHtml(item.title) +
            '" class="w-full h-full object-cover">' +
            "</a>" +
            '<div class="p-4 flex-1 flex flex-col">' +
            '<a href="' +
            categoryUrl(itemCat.slug) +
            '" class="text-[11px] font-bold uppercase tracking-wider text-[#B63A3A] mb-1.5">' +
            escapeHtml(itemCat.name) +
            "</a>" +
            '<h3 class="font-serif-editorial text-base font-bold text-[#12213A] leading-snug mb-2 flex-1">' +
            '<a href="' +
            articleUrl(item.id) +
            '" class="headline-link">' +
            escapeHtml(item.title) +
            "</a>" +
            "</h3>" +
            '<span class="text-xs text-gray-500">' +
            escapeHtml(item.date) +
            " &middot; " +
            escapeHtml(item.readingTime) +
            "</span>" +
            "</div>" +
            "</article>"
          );
        })
        .join("");
    }

    // Reading Progress Bar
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
        btn.classList.toggle("bg-[#12213A]", isActive);
        btn.classList.toggle("text-white", isActive);
        btn.classList.toggle("border-[#12213A]", isActive);
        btn.classList.toggle("bg-white", !isActive);
        btn.classList.toggle("text-[#1F2937]", !isActive);
        btn.classList.toggle("border-[#D5DEE6]", !isActive);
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
          '<p class="py-8 text-gray-600">No stories available in this section yet.</p>';
        loadMoreBtn.classList.add("hidden");
        countEl.textContent = "";
        return;
      }

      // First story is featured lead on topic page
      const lead = articles[0];
      const leadCat = DATA.getCategory(lead.category);
      const leadAuthor = DATA.getAuthor(lead.authorId, lead);

      featuredEl.innerHTML =
        '<article class="bg-[#EEF2F5] border border-[#D5DEE6] rounded-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">' +
        '<a href="' +
        articleUrl(lead.id) +
        '" class="lg:col-span-6 block img-frame aspect-[16/10] lg:aspect-auto">' +
        '<img src="' +
        escapeHtml(lead.image) +
        '" alt="' +
        escapeHtml(lead.title) +
        '" class="w-full h-full object-cover">' +
        "</a>" +
        '<div class="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-center">' +
        '<span class="inline-block text-xs font-bold uppercase tracking-widest text-[#B63A3A] mb-2">Featured &middot; ' +
        escapeHtml(leadCat.name) +
        "</span>" +
        '<h2 class="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#12213A] leading-snug mb-3">' +
        '<a href="' +
        articleUrl(lead.id) +
        '" class="headline-link">' +
        escapeHtml(lead.title) +
        "</a>" +
        "</h2>" +
        '<p class="text-sm sm:text-base text-[#4B5563] leading-relaxed mb-4">' +
        escapeHtml(lead.standfirst) +
        "</p>" +
        '<div class="text-xs text-gray-600">' +
        "By <strong>" +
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
            '<article class="py-6 border-b border-[#D5DEE6] grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">' +
            '<a href="' +
            articleUrl(item.id) +
            '" class="sm:col-span-4 block img-frame aspect-[16/10] rounded-sm">' +
            '<img src="' +
            escapeHtml(item.image) +
            '" loading="lazy" alt="' +
            escapeHtml(item.title) +
            '" class="w-full h-full object-cover">' +
            "</a>" +
            '<div class="sm:col-span-8">' +
            '<div class="flex items-center gap-3 mb-1.5">' +
            '<span class="text-[11px] font-bold uppercase tracking-wider text-[#B63A3A]">' +
            escapeHtml(itemCat.name) +
            "</span>" +
            '<span class="text-xs text-gray-500">' +
            escapeHtml(item.date) +
            " &middot; " +
            escapeHtml(item.readingTime) +
            "</span>" +
            "</div>" +
            '<h3 class="font-serif-editorial text-xl font-bold text-[#12213A] leading-snug mb-2">' +
            '<a href="' +
            articleUrl(item.id) +
            '" class="headline-link">' +
            escapeHtml(item.title) +
            "</a>" +
            "</h3>" +
            '<p class="text-sm text-[#4B5563] leading-relaxed mb-2">' +
            escapeHtml(item.summary) +
            "</p>" +
            '<p class="text-xs text-gray-600">By ' +
            escapeHtml(itemAuthor.name) +
            "</p>" +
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
     6. Team Page Renderer (team.html)
     -------------------------------------------------------------------------- */

  function renderTeamPage() {
    const teamGrid = document.getElementById("team-grid");
    if (!teamGrid) return;

    teamGrid.innerHTML = DATA.TEAM.map(function (member) {
      const count = DATA.getArticlesByAuthor(member.id).length;
      const isFounder = member.id === "glodi";
      const specsHtml = member.specialisations
        .map(function (spec) {
          return (
            '<span class="inline-block bg-[#EEF2F5] text-[#12213A] text-xs font-medium px-2.5 py-1 rounded-sm border border-[#D5DEE6]">' +
            escapeHtml(spec) +
            "</span>"
          );
        })
        .join("");

      return (
        '<article class="bg-white border ' +
        (isFounder ? "border-[#12213A] ring-1 ring-[#12213A]/15" : "border-[#D5DEE6]") +
        ' rounded-sm p-6 flex flex-col">' +
        '<div class="flex items-center gap-4 mb-4">' +
        '<img src="' +
        escapeHtml(member.avatar) +
        '" loading="lazy" alt="Portrait of ' +
        escapeHtml(member.name) +
        '" class="w-20 h-20 rounded-full object-cover border border-[#D5DEE6] shrink-0">' +
        "<div>" +
        (isFounder
          ? '<span class="inline-block bg-[#B63A3A] text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 mb-1">Leadership</span>'
          : "") +
        '<h2 class="font-serif-editorial text-xl font-bold text-[#12213A]">' +
        escapeHtml(member.name) +
        "</h2>" +
        '<p class="text-sm font-semibold text-[#B63A3A]">' +
        escapeHtml(member.role) +
        "</p>" +
        "</div>" +
        "</div>" +
        '<p class="text-sm text-[#4B5563] leading-relaxed mb-4 flex-1">' +
        escapeHtml(member.bio) +
        "</p>" +
        '<div class="mb-4">' +
        '<p class="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-2">Areas of Specialisation</p>' +
        '<div class="flex flex-wrap gap-1.5">' +
        specsHtml +
        "</div>" +
        "</div>" +
        '<div class="pt-4 border-t border-gray-100 flex items-center justify-between text-xs">' +
        '<a href="' +
        authorUrl(member.id) +
        '" class="font-bold text-[#B63A3A] hover:underline">View published work (' +
        count +
        ") &rarr;</a>" +
        '<span class="text-gray-500">' +
        escapeHtml(member.email) +
        "</span>" +
        "</div>" +
        "</article>"
      );
    }).join("");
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
     8. Publish / Editorial Studio Page (publish.html)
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

    // Populate author dropdown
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
            "Image is larger than 1.5 MB. Please choose a smaller image or paste an image URL so browser storage does not fill up.";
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
          '<p class="text-sm text-gray-600 py-4">No custom articles published yet. Use the form to add news or analysis—it will appear immediately across the homepage, search, and topic pages.</p>';
        return;
      }

      customListEl.innerHTML = list
        .map(function (item) {
          const cat = DATA.getCategory(item.category);
          const author = DATA.getAuthor(item.authorId, item);
          return (
            '<div class="py-4 border-b border-[#D5DEE6] last:border-b-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3">' +
            "<div>" +
            '<div class="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#B63A3A] mb-1">' +
            "<span>" +
            escapeHtml(cat.name) +
            "</span>" +
            (item.featured ? '<span class="bg-[#12213A] text-white px-1.5 py-0.5">Hero</span>' : "") +
            (item.editorsPick ? '<span class="bg-[#EEF2F5] text-[#12213A] border border-[#D5DEE6] px-1.5 py-0.5">Editor\'s Pick</span>' : "") +
            "</div>" +
            '<h3 class="font-serif-editorial text-base font-bold text-[#12213A]">' +
            '<a href="' +
            articleUrl(item.id) +
            '" class="headline-link">' +
            escapeHtml(item.title) +
            "</a>" +
            "</h3>" +
            '<p class="text-xs text-gray-500 mt-0.5">By ' +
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
            '" class="px-3 py-1.5 text-xs font-semibold border border-[#D5DEE6] bg-white text-[#12213A] hover:bg-[#EEF2F5] rounded-sm">View</a>' +
            '<button type="button" data-edit-id="' +
            escapeHtml(item.id) +
            '" class="px-3 py-1.5 text-xs font-semibold border border-[#12213A] text-[#12213A] hover:bg-[#12213A] hover:text-white rounded-sm">Edit</button>' +
            '<button type="button" data-delete-id="' +
            escapeHtml(item.id) +
            '" class="px-3 py-1.5 text-xs font-semibold border border-[#B63A3A] text-[#B63A3A] hover:bg-[#B63A3A] hover:text-white rounded-sm">Delete</button>' +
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
      const standfirst = standfirstInput.value.trim();
      const bodyRaw = bodyInput.value.trim();

      if (!title || !standfirst || !bodyRaw) {
        feedbackEl.className = "text-sm font-medium text-red-700 bg-red-50 border border-red-200 p-3 rounded-sm";
        feedbackEl.textContent = "Please fill in the Headline, Standfirst, and Article Body.";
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
          imageCaptionInput.value.trim() || "Submitted via The Strategic Desk editorial studio.",
        featured: featuredCheckbox.checked,
        editorsPick: editorsPickCheckbox.checked,
        summary: summaryInput.value.trim() || standfirst,
        body: formatBodyTextToBlocks(bodyRaw, pullQuoteInput.value),
        isCustom: true
      };

      if (editingId) {
        DATA.updateCustomArticle(editingId, articleRecord);
      } else {
        DATA.addCustomArticle(articleRecord);
      }

      feedbackEl.className = "text-sm font-medium text-emerald-900 bg-emerald-50 border border-emerald-200 p-4 rounded-sm";
      feedbackEl.innerHTML =
        (editingId ? "Dispatch updated. " : "Published to The Strategic Desk. ") +
        '<a href="' +
        articleUrl(articleRecord.id) +
        '" class="font-bold underline text-[#12213A] ml-2">Read Article &rarr;</a>' +
        ' <a href="index.html" class="font-bold underline text-[#B63A3A] ml-3">View on Homepage &rarr;</a>';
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
