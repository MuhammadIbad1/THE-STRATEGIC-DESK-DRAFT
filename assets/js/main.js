/**
 * The Strategic Desk — Core Public UI Interactions
 */
(function () {
  'use strict';

  const SEARCH_INDEX = [
    { title: 'The Red Sea Corridor and the Architecture of Maritime Deterrence', desk: 'Geopolitics', url: 'article.html?id=art-1', author: 'Sana Tareen', date: '02 Dec 2026' },
    { title: 'Why Sovereign Debt Restructuring Needs a Post-Bretton Woods Charter', desk: 'Economics & Trade', url: 'article.html?id=art-2', author: 'Glodi', date: '28 Nov 2026' },
    { title: 'Undersea Cables and the New Grammar of Hybrid Deterrence', desk: 'Defence & Security', url: 'article.html?id=art-3', author: 'Sana Tareen', date: '26 Nov 2026' },
    { title: 'A Quiet Realignment in the North Sea Energy Compact', desk: 'Energy & Resources', url: 'article.html?id=art-4', author: 'Senior Sub-Editor', date: '25 Nov 2026' },
    { title: 'Diplomatic Architecture and Foreign Policy Briefings', desk: 'Diplomacy & Foreign Policy', url: 'diplomacy-foreign-policy.html', author: 'Hayat Nazia', date: 'Desk' },
    { title: 'Geopolitical Research Reports', desk: 'Research', url: 'research.html', author: 'The Strategic Desk', date: 'Archive' },
    { title: 'Contributors Desk — Leadership & Writers', desk: 'Contributors Desk', url: 'our-team.html', author: 'The Strategic Desk', date: 'Directory' },
    { title: 'Editorial Policy & Standards', desk: 'Policy', url: 'editorial-policy.html', author: 'The Strategic Desk', date: 'Policy' },
  ];

  if (window.TSDStore) {
    const state = window.TSDStore.getState();
    state.articles
      .filter((a) => a.status === 'Published')
      .forEach((a) => {
        if (!SEARCH_INDEX.some((x) => x.title === a.title)) {
          SEARCH_INDEX.unshift({
            title: a.title,
            desk: a.desk,
            url: 'article.html?id=' + encodeURIComponent(a.id),
            author: a.author,
            date: a.date,
          });
        }
      });

    // Update Admin Login / Admin Panel links dynamically
    const currentUser = window.TSDStore.getCurrentUser();
    document.querySelectorAll('.js-auth-nav-link').forEach((link) => {
      if (currentUser) {
        link.textContent = 'Admin Panel';
        link.setAttribute('href', 'admin.html');
        link.classList.add('text-gold');
      } else {
        link.textContent = 'Admin Login';
        link.setAttribute('href', 'admin-login.html');
      }
    });

    // Update Breaking bar if a published article is marked Breaking
    const breakingBannerEl = document.getElementById('js-breaking-link');
    const breakingArt = state.articles.find((a) => a.status === 'Published' && a.breaking);
    if (breakingBannerEl && breakingArt) {
      breakingBannerEl.textContent = breakingArt.title;
      breakingBannerEl.setAttribute('href', 'article.html?id=' + encodeURIComponent(breakingArt.id));
    }

    // Hydrate Article Page if ?id= is present
    const articleBodyEl = document.getElementById('js-article-content');
    if (articleBodyEl && window.location.search) {
      const id = new URLSearchParams(window.location.search).get('id');
      const art = state.articles.find((a) => a.id === id);
      if (art) {
        document.title = art.title + ' — The Strategic Desk';
        const setTxt = (elId, val) => { const el = document.getElementById(elId); if (el) el.textContent = val; };
        setTxt('js-art-title', art.title);
        setTxt('js-art-standfirst', art.standfirst);
        setTxt('js-art-author', art.author);
        setTxt('js-art-meta', `${art.date} · ${art.readTime || '6 min read'}`);
        setTxt('js-art-kicker', `${art.desk.toUpperCase()} · ${(art.type || 'Analysis').toUpperCase()}`);
        setTxt('js-art-caption', art.caption || 'Editorial archive photograph.');
        const img = document.getElementById('js-art-image');
        if (img && art.image) { img.src = art.image; img.alt = art.title; }
        const initialsEl = document.getElementById('js-art-initials');
        if (initialsEl && art.author) {
          initialsEl.textContent = art.author.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();
        }
        if (art.body) {
          const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
          articleBodyEl.innerHTML = art.body.split(/\n\s*\n/).map((b) => {
            const t = b.trim();
            if (t.startsWith('## ')) return `<h2>${esc(t.slice(3))}</h2>`;
            if (t.startsWith('> ')) return `<p class="tsd-pullquote">${esc(t.slice(2))}</p>`;
            return `<p>${esc(t)}</p>`;
          }).join('');
        }
      }
    }
  }

  /* 1. Utility Bar Date */
  const dateEl = document.getElementById('js-current-date');
  if (dateEl) {
    try {
      dateEl.textContent = new Intl.DateTimeFormat('en-GB', {
        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
      }).format(new Date());
    } catch (_) {}
  }

  /* 2. Sticky Header Compact Mode */
  const headerEl = document.getElementById('site-header');
  if (headerEl) {
    const onScroll = () => headerEl.classList.toggle('is-compact', window.scrollY > 48);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* 3. Mobile Full-Screen Navigation Overlay */
  const mobOpen = document.getElementById('js-mobile-menu-open');
  const mobClose = document.getElementById('js-mobile-menu-close');
  const mobMenu = document.getElementById('js-mobile-menu');
  const tabMore = document.getElementById('js-tab-more');
  function setMob(open) {
    if (!mobMenu) return;
    mobMenu.classList.toggle('hidden', !open);
    mobMenu.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.body.style.overflow = open ? 'hidden' : '';
    if (mobOpen) mobOpen.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open && mobClose) mobClose.focus();
    if (!open && mobOpen) mobOpen.focus();
  }
  if (mobOpen) mobOpen.addEventListener('click', () => setMob(true));
  if (tabMore) tabMore.addEventListener('click', () => setMob(true));
  if (mobClose) mobClose.addEventListener('click', () => setMob(false));

  /* 4. Search Overlay */
  const searchOverlay = document.getElementById('js-search-overlay');
  const searchInput = document.getElementById('js-search-input');
  const searchResults = document.getElementById('js-search-results');
  const searchClose = document.getElementById('js-search-close');
  let searchTrigger = null;

  function renderSearch(q) {
    if (!searchResults) return;
    const term = (q || '').trim().toLowerCase();
    const list = term
      ? SEARCH_INDEX.filter((i) => i.title.toLowerCase().includes(term) || i.desk.toLowerCase().includes(term) || i.author.toLowerCase().includes(term))
      : SEARCH_INDEX.slice(0, 5);
    if (!list.length) {
      searchResults.innerHTML = '<p class="p-4 text-sm text-neutral-400">No dispatches found.</p>';
      return;
    }
    searchResults.innerHTML = list.slice(0, 6).map((item) => `
      <a href="${item.url}" class="block px-4 py-3.5 border-t border-neutral-800 hover:bg-neutral-900 transition-colors">
        <div class="flex items-center justify-between text-[11px]">
          <span class="font-bold uppercase tracking-wider text-gold">${item.desk}</span>
          <span class="text-neutral-400">${item.date}</span>
        </div>
        <p class="mt-1 font-serif text-base text-white">${item.title}</p>
        <p class="mt-0.5 text-xs text-neutral-400">${item.author}</p>
      </a>`).join('');
  }

  function setSearch(open, trigger) {
    if (!searchOverlay) return;
    if (open) searchTrigger = trigger || null;
    searchOverlay.classList.toggle('hidden', !open);
    searchOverlay.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      renderSearch(searchInput ? searchInput.value : '');
      setTimeout(() => searchInput && searchInput.focus(), 40);
    } else if (searchTrigger) {
      searchTrigger.focus();
    }
  }

  document.querySelectorAll('.js-search-open').forEach((b) => b.addEventListener('click', () => setSearch(true, b)));
  if (searchClose) searchClose.addEventListener('click', () => setSearch(false));
  if (searchInput) searchInput.addEventListener('input', (e) => renderSearch(e.target.value));
  const searchForm = document.getElementById('js-search-form');
  if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = searchInput ? searchInput.value.trim() : '';
      if (q) window.location.href = 'search.html?q=' + encodeURIComponent(q);
      else renderSearch('');
    });
  }

  /* 4b. Dedicated Search Page */
  const searchPageInput = document.getElementById('js-search-page-input');
  const searchPageResults = document.getElementById('js-search-page-results');
  const searchPageCount = document.getElementById('js-search-page-count');
  const searchPageForm = document.getElementById('js-search-page-form');
  function renderSearchPage(q) {
    if (!searchPageResults) return;
    const term = (q || '').trim().toLowerCase();
    const list = term
      ? SEARCH_INDEX.filter((i) => i.title.toLowerCase().includes(term) || i.desk.toLowerCase().includes(term) || i.author.toLowerCase().includes(term))
      : SEARCH_INDEX;
    if (searchPageCount) {
      searchPageCount.textContent = term
        ? `${list.length} dispatch${list.length === 1 ? '' : 'es'} matching "${q.trim()}"`
        : `Showing ${list.length} indexed dispatches & sections`;
    }
    if (!list.length) {
      searchPageResults.innerHTML = '<div class="bg-paper border border-hairline p-8 text-center text-sm text-slate">No matching articles found. Try searching by region, topic, or contributor name.</div>';
      return;
    }
    searchPageResults.innerHTML = list.map((item) => `
      <a href="${item.url}" class="block bg-paper border border-hairline p-5 hover:border-gold transition-colors">
        <div class="flex items-center justify-between text-[11px] mb-1.5">
          <span class="tsd-category">${item.desk}</span>
          <span class="text-slate">${item.date}</span>
        </div>
        <h2 class="font-serif font-bold text-lg text-obsidian">${item.title}</h2>
        <p class="mt-1 text-xs text-slate">By ${item.author}</p>
      </a>`).join('');
  }
  if (searchPageResults) {
    const initialQ = new URLSearchParams(window.location.search).get('q') || '';
    if (searchPageInput && initialQ) searchPageInput.value = initialQ;
    renderSearchPage(initialQ);
    if (searchPageForm) {
      searchPageForm.addEventListener('submit', (e) => {
        e.preventDefault();
        renderSearchPage(searchPageInput ? searchPageInput.value : '');
      });
    }
    if (searchPageInput) searchPageInput.addEventListener('input', (e) => renderSearchPage(e.target.value));
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (searchOverlay && !searchOverlay.classList.contains('hidden')) setSearch(false);
      else if (mobMenu && !mobMenu.classList.contains('hidden')) setMob(false);
    }
  });

  /* 5. Light & Dark Theme Toggle */
  const THEME_KEY = 'tsd-theme';
  function getTheme() {
    try {
      const s = localStorage.getItem(THEME_KEY);
      if (s === 'dark' || s === 'light') return s;
    } catch (_) {}
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function applyTheme(theme) {
    const dark = theme === 'dark';
    document.documentElement.classList.toggle('dark', dark);
    document.querySelectorAll('.js-theme-toggle').forEach((btn) => {
      btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
      btn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
      const sun = btn.querySelector('.js-icon-sun');
      const moon = btn.querySelector('.js-icon-moon');
      const lbl = btn.querySelector('.js-theme-label');
      if (sun) sun.classList.toggle('hidden', !dark);
      if (moon) moon.classList.toggle('hidden', dark);
      if (lbl) lbl.textContent = dark ? 'Light' : 'Dark';
    });
  }
  applyTheme(getTheme());
  document.querySelectorAll('.js-theme-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
      try { localStorage.setItem(THEME_KEY, next); } catch (_) {}
      applyTheme(next);
    });
  });

  /* 6. Reading Progress Bar (Article Page) */
  const progressBar = document.getElementById('js-reading-progress');
  const articleContent = document.getElementById('js-article-content');
  if (progressBar && articleContent) {
    const updateProg = () => {
      const r = articleContent.getBoundingClientRect();
      const total = articleContent.offsetHeight - window.innerHeight * 0.45;
      const pct = total > 0 ? Math.min(100, Math.max(0, ((-r.top + window.innerHeight * 0.2) / total) * 100)) : 0;
      progressBar.style.width = pct.toFixed(1) + '%';
    };
    window.addEventListener('scroll', updateProg, { passive: true });
    updateProg();
  }

  /* 7. Filter Pills (Desk, Research, Contributors) */
  const filterBtns = document.querySelectorAll('.js-filter-btn');
  const filterItems = document.querySelectorAll('.js-filter-item');
  if (filterBtns.length && filterItems.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute('data-filter');
        filterBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        filterItems.forEach((item) => {
          const cats = (item.getAttribute('data-category') || '').split(',');
          item.classList.toggle('hidden', val !== 'all' && !cats.includes(val));
        });
      });
    });
  }

  /* 8. Copy Share Link */
  const shareCopy = document.getElementById('js-copy-link');
  const shareStatus = document.getElementById('js-copy-status');
  if (shareCopy) {
    shareCopy.addEventListener('click', async () => {
      try { if (navigator.clipboard) await navigator.clipboard.writeText(window.location.href); } catch (_) {}
      if (shareStatus) {
        shareStatus.textContent = 'Copied';
        setTimeout(() => { shareStatus.textContent = ''; }, 2200);
      }
    });
  }

  /* 9. Pagination Buttons */
  const pageBtns = document.querySelectorAll('.js-page-btn');
  if (pageBtns.length) {
    pageBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.hasAttribute('data-next')) return;
        pageBtns.forEach((b) => {
          if (b.hasAttribute('data-next')) return;
          const active = b === btn;
          b.classList.toggle('is-active-page', active);
          b.classList.toggle('bg-obsidian', active);
          b.classList.toggle('text-white', active);
          b.classList.toggle('border-obsidian', active);
          b.classList.toggle('bg-paper', !active);
          b.classList.toggle('text-obsidian', !active);
          b.setAttribute('aria-current', active ? 'page' : 'false');
        });
      });
    });
  }

  /* 10. Static Forms (Contact / 404 Search) */
  const contactForm = document.getElementById('js-contact-form');
  const contactMsg = document.getElementById('js-contact-status');
  if (contactForm && contactMsg) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!contactForm.checkValidity()) { contactForm.reportValidity(); return; }
      contactMsg.textContent = 'Thank you. Your message has been received by our editorial desk (GNtoya76@gmail.com).';
      contactMsg.classList.remove('hidden');
      contactForm.reset();
    });
  }

  const inline404Form = document.getElementById('js-404-search-form');
  const inline404Input = document.getElementById('js-404-search-input');
  if (inline404Form && inline404Input) {
    inline404Form.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = inline404Input.value.trim();
      if (q) window.location.href = 'search.html?q=' + encodeURIComponent(q);
      else setSearch(true, inline404Input);
    });
  }

  /* 11. Cookie Consent Banner & Preferences (Google Consent Mode v2) */
  const cookieBanner = document.getElementById('js-cookie-banner');
  const cookieModal = document.getElementById('js-cookie-modal');
  const chkAnalytics = document.getElementById('js-consent-analytics');
  const chkMarketing = document.getElementById('js-consent-marketing');
  const CONSENT_COOKIE = 'tsd_consent';

  function readConsentCookie() {
    const match = document.cookie.match(new RegExp('(?:^|; )' + CONSENT_COOKIE + '=([^;]*)'));
    if (match) {
      try { return JSON.parse(decodeURIComponent(match[1])); } catch (_) {}
    }
    try {
      const saved = localStorage.getItem(CONSENT_COOKIE);
      if (saved) return JSON.parse(saved);
    } catch (_) {}
    return null;
  }

  function applyGoogleConsent(prefs) {
    if (typeof window.gtag !== 'function') return;
    window.gtag('consent', 'update', {
      analytics_storage: prefs.analytics ? 'granted' : 'denied',
      ad_storage: prefs.marketing ? 'granted' : 'denied',
      ad_user_data: prefs.marketing ? 'granted' : 'denied',
      ad_personalization: prefs.marketing ? 'granted' : 'denied',
    });
  }

  function saveConsent(analytics, marketing) {
    const payload = { necessary: true, analytics: !!analytics, marketing: !!marketing, updatedAt: new Date().toISOString() };
    const encoded = encodeURIComponent(JSON.stringify(payload));
    const maxAge = 60 * 60 * 24 * 180;
    document.cookie = `${CONSENT_COOKIE}=${encoded}; path=/; max-age=${maxAge}; SameSite=Lax`;
    try { localStorage.setItem(CONSENT_COOKIE, JSON.stringify(payload)); } catch (_) {}
    applyGoogleConsent(payload);
    if (cookieBanner) cookieBanner.classList.add('hidden');
    if (cookieModal) {
      cookieModal.classList.add('hidden');
      cookieModal.setAttribute('aria-hidden', 'true');
    }
  }

  function openConsentModal() {
    const current = readConsentCookie() || { analytics: false, marketing: false };
    if (chkAnalytics) chkAnalytics.checked = !!current.analytics;
    if (chkMarketing) chkMarketing.checked = !!current.marketing;
    if (cookieModal) {
      cookieModal.classList.remove('hidden');
      cookieModal.setAttribute('aria-hidden', 'false');
    }
  }

  if (cookieBanner) {
    const existing = readConsentCookie();
    if (!existing) cookieBanner.classList.remove('hidden');
    else applyGoogleConsent(existing);
  }

  document.getElementById('js-consent-accept')?.addEventListener('click', () => saveConsent(true, true));
  document.getElementById('js-consent-reject')?.addEventListener('click', () => saveConsent(false, false));
  document.getElementById('js-consent-prefs-open')?.addEventListener('click', openConsentModal);
  document.getElementById('js-cookie-modal-close')?.addEventListener('click', () => {
    if (cookieModal) {
      cookieModal.classList.add('hidden');
      cookieModal.setAttribute('aria-hidden', 'true');
    }
  });
  document.getElementById('js-cookie-save-prefs')?.addEventListener('click', () => {
    saveConsent(chkAnalytics?.checked, chkMarketing?.checked);
  });
  document.querySelectorAll('.js-open-cookie-settings').forEach((btn) => {
    btn.addEventListener('click', openConsentModal);
  });
})();
