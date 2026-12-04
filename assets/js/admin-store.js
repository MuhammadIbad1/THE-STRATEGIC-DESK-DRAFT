/**
 * The Strategic Desk — Client-Side Editorial Store & Auth Prototype
 * Matches the Admin Panel, Team Page, Users, and Public Site structure.
 */
(function (global) {
  'use strict';

  const STATE_KEY = 'tsd_editorial_state_v3';
  const SESSION_KEY = 'tsd_editorial_session_v2';

  const DEFAULT_STATE = {
    siteSettings: {
      tagline: 'GEOPOLITICS · ECONOMICS · SECURITY · ENERGY',
      contactEmail: 'GNtoya76@gmail.com',
      breakingHeadline: 'The Red Sea Corridor and the Architecture of Maritime Deterrence',
    },
    users: [
      {
        id: 'usr-glodi',
        name: 'Glodi',
        email: 'glodi@thestrategicdesk.com',
        password: 'Admin@2026',
        role: 'Founder',
        access: 'Full access',
        canAccessAdmin: true,
        permissions: ['articles', 'team', 'users', 'site'],
      },
      {
        id: 'usr-sana',
        name: 'Sana Tareen',
        email: 'sana@thestrategicdesk.com',
        password: 'Editor@2026',
        role: 'Head of Global Affairs',
        access: 'Full access',
        canAccessAdmin: true,
        permissions: ['articles', 'team', 'site'],
      },
      {
        id: 'usr-hayat',
        name: 'Hayat Nazia',
        email: 'hayat@thestrategicdesk.com',
        password: 'Desk@2026',
        role: 'Head of Diplomacy',
        access: 'Full access',
        canAccessAdmin: true,
        permissions: ['articles'],
      },
      {
        id: 'usr-subed',
        name: 'Sarina Tareen',
        email: 'sarina@thestrategicdesk.com',
        password: 'Writer@2026',
        role: 'Senior Sub-Editor',
        access: 'Full access',
        canAccessAdmin: true,
        permissions: ['articles'],
      },
      {
        id: 'usr-hafsa',
        name: 'Hafsa Qadri',
        email: 'hafsa@thestrategicdesk.com',
        password: 'Desk@2026',
        role: 'Head of Foreign Policy and Diplomacy',
        access: 'Full access',
        canAccessAdmin: true,
        permissions: ['articles'],
      },
      {
        id: 'usr-waseem',
        name: 'Muhammad Waseem Idrees',
        email: 'waseem@thestrategicdesk.com',
        password: 'Writer@2026',
        role: 'Contributor',
        access: 'Revoked',
        canAccessAdmin: false,
        permissions: [],
      },
    ],
    teamMembers: [
      {
        id: 'tm-glodi',
        initials: 'G',
        name: 'Glodi',
        role: 'Founder and Editor-in-Chief',
        desk: 'Geopolitics',
        bio: 'Founder and Editor-in-Chief of The Strategic Desk. Editorial biography coming soon.',
        photo: '',
      },
      {
        id: 'tm-sana',
        initials: 'ST',
        name: 'Sana Tareen',
        role: 'Senior Editor and Head of Global Affairs',
        desk: 'Geopolitics',
        bio: 'Sana Tareen is Head of Global Affairs at The Strategic Desk, where she oversees coverage and analysis of international affairs and developments shaping the global landscape. Her areas of interest include international relations, global politics, regional affairs, emerging conflicts and the evolving dynamics of the international order.',
        photo: 'assets/images/team/sana-tareen.jpg',
      },
      {
        id: 'tm-hayat',
        initials: 'HN',
        name: 'Hayat Nazia',
        role: 'Head of Diplomacy & Foreign Policy',
        desk: 'Defence & Security',
        bio: 'Hayat Nazia is a Pakistan-based Research and Analysis Writer, creative storyteller, and interdisciplinary researcher with an academic background in behavioural sciences and experience in evidence-based writing, documentary production, and digital content development.',
        photo: 'assets/images/team/hayat-nazia.jpg',
      },
      {
        id: 'tm-hafsa',
        initials: 'HQ',
        name: 'Hafsa Qadri',
        role: 'Head of Foreign Policy and Diplomacy',
        desk: 'Geopolitics',
        bio: 'Hafsa Qadri is a researcher and writer specialising in foreign policy, diplomacy, and strategic affairs, holding a Bachelor\'s degree in Defense and Strategic Studies from Quaid-i-Azam University.',
        photo: 'assets/images/team/hafsa-qadri.jpg',
      },
      {
        id: 'tm-sarina',
        initials: 'ST',
        name: 'Sarina Tareen',
        role: 'Senior Sub-Editor, Geopolitics',
        desk: 'Geopolitics',
        bio: 'Sarina Tareen is a Senior Sub-Editor in Geopolitics at The Strategic Desk, based in Quetta, Pakistan. She is an MS Scholar in International Relations with three years of research and academic writing experience.',
        photo: 'assets/images/team/sarina-tareen.jpg',
      },
      {
        id: 'tm-waseem',
        initials: 'MW',
        name: 'Muhammad Waseem Idrees',
        role: 'Contributor · Geopolitical Analyst & Security Specialist',
        desk: 'Energy & Resources',
        bio: 'Muhammad Waseem Idrees is a geopolitical analyst and security and risk-management specialist based in Balochistan, Pakistan, holding a master\'s degree in Diplomacy and Strategic Studies.',
        photo: 'assets/images/team/waseem-idrees.jpg',
      },
    ],
    articles: [
      {
        id: 'art-1',
        title: 'The Red Sea Corridor and the Architecture of Maritime Deterrence',
        desk: 'Geopolitics',
        type: 'Analysis',
        standfirst: 'As marine insurance syndicates reprice commercial transit through contested chokepoints, coastal capitals and naval coalitions are quietly rewriting convoy rules.',
        author: 'Sana Tareen',
        status: 'Published',
        date: '02 Dec 2026',
        readTime: '8 min read',
        tags: ['Maritime', 'Red Sea', 'Deterrence'],
        image: 'https://picsum.photos/seed/tsd-hero-corridor/1200/720',
        caption: 'Commercial vessels navigating contested maritime corridors at dusk.',
        breaking: true,
        editorsPick: false,
        showOnHomepage: true,
        body: 'Body copy is set in a readable serif at a comfortable measure, so long analysis stays easy to follow from the first paragraph to the last.\n\n## A sub-heading breaks up the argument\n\nLong before defence ministries issue joint communiques, maritime risk is priced in real time by underwriting syndicates and port authorities across London and Muscat.\n\n> Deterrence at sea is no longer measured solely by hull count; it is measured by whether a container master retains affordable cover to pass a chokepoint at dawn.\n\nThree structural shifts will define maritime deterrence over the coming year: shared sensor grids, staggered convoy schedules, and tighter alignment between trade policy and naval readiness.',
      },
      {
        id: 'art-2',
        title: 'Why Sovereign Debt Restructuring Needs a Post-Bretton Woods Charter',
        desk: 'Economics & Trade',
        type: 'Analysis',
        standfirst: 'Creditor blocs outside traditional Paris Club rules are forcing middle-income borrowers to navigate protracted standstill negotiations.',
        author: 'Glodi',
        status: 'Published',
        date: '28 Nov 2026',
        readTime: '6 min read',
        tags: ['Debt', 'Markets', 'IMF'],
        image: 'https://picsum.photos/seed/tsd-sec-basel/800/500',
        caption: 'Central bank headquarters in Basel.',
        breaking: false,
        editorsPick: true,
        showOnHomepage: true,
        body: 'Sovereign debt negotiations increasingly involve bilateral policy banks, private bondholders, and multilateral lenders operating under divergent timelines.',
      },
      {
        id: 'art-3',
        title: 'Undersea Cables and the New Grammar of Hybrid Deterrence',
        desk: 'Defence & Security',
        type: 'Briefing',
        standfirst: 'Five Atlantic defence ministries have agreed on shared seabed telemetry and rapid repair reserves to shield intercontinental data lines.',
        author: 'Sana Tareen',
        status: 'Published',
        date: '26 Nov 2026',
        readTime: '7 min read',
        tags: ['Subsea', 'NATO', 'Infrastructure'],
        image: 'https://picsum.photos/seed/tsd-sec-subsea/800/500',
        caption: 'Offshore patrol support vessel operating in the North Atlantic.',
        breaking: false,
        editorsPick: true,
        showOnHomepage: true,
        body: 'Subsea communications and power interconnectors carry the vast majority of financial clearing and diplomatic traffic across the North Atlantic.',
      },
      {
        id: 'art-4',
        title: 'A Quiet Realignment in the North Sea Energy Compact',
        desk: 'Energy & Resources',
        type: 'Report',
        standfirst: 'Cross-border offshore grid treaties between London, Oslo, and The Hague are binding energy sovereignty to joint maritime security.',
        author: 'Sarina Tareen',
        status: 'Published',
        date: '25 Nov 2026',
        readTime: '9 min read',
        tags: ['Energy', 'North Sea', 'Grids'],
        image: 'https://picsum.photos/seed/tsd-lat-1/800/500',
        caption: 'North Sea offshore wind and interconnector infrastructure.',
        breaking: false,
        editorsPick: true,
        showOnHomepage: true,
        body: 'Offshore power hubs are emerging as dual-use strategic infrastructure requiring coordinated surveillance across coastal states.',
      },
      {
        id: 'art-5',
        title: 'Backchannel Diplomacy in the Horn of Africa: Limits of Quiet Mediation',
        desk: 'Geopolitics',
        type: 'Analysis',
        standfirst: 'Why track-two envoy formats succeed at early de-escalation yet require institutional guarantees for durable settlement.',
        author: 'Hayat Nazia',
        status: 'Draft',
        date: '24 Nov 2026',
        readTime: '7 min read',
        tags: ['Diplomacy', 'Mediation'],
        image: 'https://picsum.photos/seed/tsd-sec-muscat/800/500',
        caption: 'Ministerial conference hall in Muscat.',
        breaking: false,
        editorsPick: false,
        showOnHomepage: false,
        body: 'Quiet shuttle talks reveal why discreet envoy formats succeed at de-escalation yet struggle when local governance guarantees are omitted.',
      },
      {
        id: 'art-6',
        title: 'Arctic Radar Modernisation and the Changing Balance of Early Warning',
        desk: 'Defence & Security',
        type: 'Analysis',
        standfirst: 'Northern alliance planners face rising infrastructure costs as hypersonic profiles compress polar decision windows.',
        author: 'Sarina Tareen',
        status: 'Scheduled',
        date: '05 Dec 2026',
        readTime: '6 min read',
        tags: ['Arctic', 'Radar'],
        image: 'https://picsum.photos/seed/tsd-lat-3/800/500',
        caption: 'Sub-arctic early warning station.',
        breaking: false,
        editorsPick: false,
        showOnHomepage: false,
        body: 'Upgrading northern over-the-horizon radar arrays requires sustained multi-year procurement commitments.',
      },
    ],
  };

  function clone(v) { return JSON.parse(JSON.stringify(v)); }

  function getState() {
    try {
      const raw = localStorage.getItem(STATE_KEY);
      if (!raw) {
        const seed = clone(DEFAULT_STATE);
        localStorage.setItem(STATE_KEY, JSON.stringify(seed));
        return seed;
      }
      const parsed = JSON.parse(raw);
      return {
        siteSettings: Object.assign({}, DEFAULT_STATE.siteSettings, parsed.siteSettings || {}),
        users: Array.isArray(parsed.users) && parsed.users.length ? parsed.users : clone(DEFAULT_STATE.users),
        teamMembers: Array.isArray(parsed.teamMembers) && parsed.teamMembers.length ? parsed.teamMembers : clone(DEFAULT_STATE.teamMembers),
        articles: Array.isArray(parsed.articles) ? parsed.articles : clone(DEFAULT_STATE.articles),
      };
    } catch (_) {
      return clone(DEFAULT_STATE);
    }
  }

  function saveState(next) {
    try { localStorage.setItem(STATE_KEY, JSON.stringify(next)); } catch (_) {}
  }

  function resetDemoData() {
    const seed = clone(DEFAULT_STATE);
    saveState(seed);
    return seed;
  }

  function getSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) { return null; }
  }

  function getCurrentUser() {
    const s = getSession();
    if (!s || !s.userId) return null;
    const u = getState().users.find((x) => x.id === s.userId);
    return u && u.canAccessAdmin ? u : null;
  }

  function login(email, password) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    const state = getState();
    const user = state.users.find((u) => u.email.toLowerCase() === cleanEmail);
    if (!user || user.password !== String(password || '')) {
      return { ok: false, error: 'Incorrect email or password.' };
    }
    if (!user.canAccessAdmin) {
      return { ok: false, error: 'Admin access has been revoked for this account. Contact the Founder.' };
    }
    try { localStorage.setItem(SESSION_KEY, JSON.stringify({ userId: user.id })); } catch (_) {}
    return { ok: true, user };
  }

  function logout() {
    try { localStorage.removeItem(SESSION_KEY); } catch (_) {}
  }

  function saveArticle(input) {
    const state = getState();
    const idx = state.articles.findIndex((a) => a.id === input.id);
    const today = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date());
    const rec = {
      id: input.id || 'art-' + Date.now(),
      title: String(input.title || '').trim(),
      desk: input.desk || 'Geopolitics',
      type: input.type || 'Analysis',
      standfirst: String(input.standfirst || '').trim(),
      author: input.author || 'Glodi',
      status: input.status || 'Draft',
      date: input.date || today,
      readTime: input.readTime || '6 min read',
      tags: Array.isArray(input.tags)
        ? input.tags
        : String(input.tags || '').split(',').map((s) => s.trim()).filter(Boolean),
      image: input.image || 'https://picsum.photos/seed/tsd-' + Date.now() + '/1000/620',
      caption: String(input.caption || '').trim(),
      breaking: Boolean(input.breaking),
      editorsPick: Boolean(input.editorsPick),
      showOnHomepage: Boolean(input.showOnHomepage),
      body: String(input.body || '').trim(),
    };
    if (idx >= 0) state.articles[idx] = rec;
    else state.articles.unshift(rec);
    saveState(state);
    return rec;
  }

  function deleteArticle(id) {
    const state = getState();
    state.articles = state.articles.filter((a) => a.id !== id);
    saveState(state);
  }

  function saveTeamMember(member) {
    const state = getState();
    const idx = state.teamMembers.findIndex((m) => m.id === member.id);
    const rec = {
      id: member.id || 'tm-' + Date.now(),
      initials: member.initials || member.name.slice(0, 2).toUpperCase(),
      name: String(member.name || '').trim(),
      role: String(member.role || '').trim(),
      desk: member.desk || 'Geopolitics',
      bio: String(member.bio || '').trim(),
      photo: member.photo || '',
    };
    if (idx >= 0) state.teamMembers[idx] = rec;
    else state.teamMembers.push(rec);
    saveState(state);
    return rec;
  }

  function saveUser(uInput) {
    const state = getState();
    const cleanEmail = String(uInput.email || '').trim().toLowerCase();
    const idx = state.users.findIndex((u) => u.id === uInput.id || u.email.toLowerCase() === cleanEmail);
    const rec = {
      id: idx >= 0 ? state.users[idx].id : 'usr-' + Date.now(),
      name: String(uInput.name || '').trim(),
      email: cleanEmail,
      password: uInput.password || (idx >= 0 ? state.users[idx].password : 'Editorial@2026'),
      role: uInput.role || 'Contributor',
      access: uInput.canAccessAdmin ? (uInput.access || 'Full access') : 'Revoked',
      canAccessAdmin: Boolean(uInput.canAccessAdmin),
      permissions: uInput.canAccessAdmin ? (uInput.permissions || ['articles']) : [],
    };
    if (idx >= 0) state.users[idx] = rec;
    else state.users.push(rec);
    saveState(state);
    return rec;
  }

  function resetUserPassword(id, newPassword) {
    const state = getState();
    const u = state.users.find((x) => x.id === id);
    if (!u) return null;
    u.password = newPassword || 'Reset@2026';
    saveState(state);
    return u;
  }

  function toggleUserAccess(id) {
    const state = getState();
    const cur = getCurrentUser();
    if (cur && cur.id === id) return { ok: false, error: 'Cannot revoke your own active session.' };
    const u = state.users.find((x) => x.id === id);
    if (!u) return { ok: false, error: 'User not found.' };
    u.canAccessAdmin = !u.canAccessAdmin;
    u.access = u.canAccessAdmin ? 'Full access' : 'Revoked';
    u.permissions = u.canAccessAdmin ? ['articles', 'team'] : [];
    saveState(state);
    return { ok: true, user: u };
  }

  function removeUser(id) {
    const state = getState();
    const cur = getCurrentUser();
    if (cur && cur.id === id) return { ok: false, error: 'Cannot remove currently signed-in user.' };
    state.users = state.users.filter((u) => u.id !== id);
    saveState(state);
    return { ok: true };
  }

  global.TSDStore = {
    getState,
    resetDemoData,
    getCurrentUser,
    login,
    logout,
    saveArticle,
    deleteArticle,
    saveTeamMember,
    saveUser,
    resetUserPassword,
    toggleUserAccess,
    removeUser,
    deskUrl(desk) {
      const map = {
        'Geopolitics': 'geopolitics.html',
        'Economics & Trade': 'economics.html',
        'Economics': 'economics.html',
        'Defence & Security': 'defence-security.html',
        'Energy & Resources': 'energy-resources.html',
      };
      return map[desk] || 'geopolitics.html';
    },
  };
})(window);
