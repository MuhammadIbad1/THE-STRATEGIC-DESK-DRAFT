/**
 * The Strategic Desk — Shared Editorial Dataset
 * All articles, categories, and team profiles live in this single file
 * so static pages can filter, search, and render cleanly over file:// or HTTP.
 */

window.STRATEGIC_DESK = (function () {
  const CATEGORIES = {
    geopolitics: {
      slug: "geopolitics",
      name: "Geopolitics",
      description:
        "Structural power shifts, maritime choke points, critical infrastructure corridors, and regional realignments."
    },
    economics: {
      slug: "economics",
      name: "Economics",
      description:
        "Sovereign debt trajectories, central bank divergence, industrial policy, and the rewiring of global trade."
    },
    defence: {
      slug: "defence",
      name: "Defence & Security",
      description:
        "Force posture, naval deterrence, defence industrial capacity, space systems, and strategic cyber resilience."
    },
    diplomacy: {
      slug: "diplomacy",
      name: "Diplomacy & Foreign Policy",
      description:
        "Multilateral compacts, sanctions architecture, treaty verification, and quiet back-channel statecraft."
    }
  };

  const TEAM = [
    {
      id: "glodi",
      name: "Glodi",
      role: "Founder & Editor-in-Chief",
      tier: "leadership",
      bio: "Glodi founded The Strategic Desk to bridge daily policy reporting and long-horizon geopolitical analysis. Previously an independent strategic risk advisor, he oversees editorial direction, standards, and flagship essays.",
      specialisations: ["Grand Strategy", "Sovereign Risk", "Diplomatic History"],
      avatar: "https://picsum.photos/seed/glodi-editor/400/400",
      email: "glodi@strategicdesk.example"
    },
    {
      id: "henrik-solberg",
      name: "Henrik Solberg",
      role: "Defence & Security Editor",
      tier: "leadership",
      bio: "Henrik leads coverage of naval procurement, Arctic and maritime deterrence, and defence-industrial supply chains. His reporting focuses on how fiscal limits shape military doctrine.",
      specialisations: ["Maritime Deterrence", "Defence Industry", "Force Posture"],
      avatar: "https://picsum.photos/seed/henrik-solberg/400/400",
      email: "h.solberg@strategicdesk.example"
    },
    {
      id: "clara-vance",
      name: "Clara Vance",
      role: "Senior Economics Correspondent",
      tier: "writer",
      bio: "Clara covers international macroeconomics, sovereign debt restructuring, and reserve-currency fragmentation. She spent a decade reporting on central bank policy and cross-border capital flows.",
      specialisations: ["Central Banking", "Sovereign Debt", "Trade Corridors"],
      avatar: "https://picsum.photos/seed/clara-vance/400/400",
      email: "c.vance@strategicdesk.example"
    },
    {
      id: "nadia-khoury",
      name: "Nadia Khoury",
      role: "Diplomatic Affairs Columnist",
      tier: "writer",
      bio: "Nadia tracks multilateral negotiations, energy transit agreements, and sanctions enforcement across regional blocs. She holds a master's degree in international public law.",
      specialisations: ["Treaty Law", "Energy Diplomacy", "Sanctions Policy"],
      avatar: "https://picsum.photos/seed/nadia-khoury/400/400",
      email: "n.khoury@strategicdesk.example"
    },
    {
      id: "darius-okafor",
      name: "Darius Okafor",
      role: "Geopolitics & Infrastructure Analyst",
      tier: "writer",
      bio: "Darius examines overland rail corridors, port concessions, and critical mineral processing hubs across emerging economies.",
      specialisations: ["Critical Minerals", "Port Infrastructure", "Regional Blocs"],
      avatar: "https://picsum.photos/seed/darius-okafor/400/400",
      email: "d.okafor@strategicdesk.example"
    },
    {
      id: "mei-lin-zhao",
      name: "Mei-Lin Zhao",
      role: "Technology & Strategic Policy Reporter",
      tier: "writer",
      bio: "Mei-Lin reports on semiconductor export controls, undersea cable governance, and dual-use aerospace standards.",
      specialisations: ["Export Controls", "Subsea Cables", "Dual-Use Tech"],
      avatar: "https://picsum.photos/seed/meilin-zhao/400/400",
      email: "m.zhao@strategicdesk.example"
    }
  ];

  // Shared long-form body generator for realistic demo reading experience,
  // paired with custom lead paragraphs, subheadings, pull quotes, and optional Chart.js data.
  const ARTICLES = [
    {
      id: "meridian-corridor-rewires-maritime-trade",
      title: "How the Meridian Rail Compact Is Rewriting Maritime Leverage",
      standfirst:
        "Coastal states along the Southern Strait once commanded unchallenged transit rents. A new 2,400-kilometre freight corridor is quietly shifting pricing power inland.",
      category: "geopolitics",
      authorId: "glodi",
      date: "30 Nov 2026",
      readingTime: "8 min read",
      image: "https://picsum.photos/seed/meridian-rail/1200/675",
      imageCaption: "Intermodal container yards along the central plateau freight hub. Photograph: The Strategic Desk Archive.",
      featured: true,
      editorsPick: true,
      summary:
        "Inland rail modernisation across three middle-tier republics has trimmed transit times by nine days, forcing coastal port authorities to renegotiate tariff schedules.",
      chart: {
        title: "Share of Regional Container Volume by Transit Mode (%)",
        subtitle: "Demo projection across the Meridian Corridor, 2022–2026 (Index Estimate)",
        type: "bar",
        labels: ["2022", "2023", "2024", "2025", "2026 (Est.)"],
        datasets: [
          {
            label: "Maritime Strait Route (%)",
            data: [84, 81, 76, 71, 65],
            backgroundColor: "#0A0A0A"
          },
          {
            label: "Meridian Rail Corridor (%)",
            data: [16, 19, 24, 29, 35],
            backgroundColor: "#C9A227"
          }
        ],
        source: "Source: Strategic Desk Transport Model (Fictional Demo Dataset)."
      },
      body: [
        "For nearly four decades, commercial access to the northern industrial basin depended on a single deep-water chokepoint. Port syndicates collected predictable customs surcharges, insurers priced seasonal weather risk into every manifest, and landlocked manufacturers absorbed the delay as an unalterable fact of geography.",
        "Over the past eighteen months, however, the completion of gauge-standardised sidings along the Meridian Rail Compact has turned an abstract engineering blueprint into a credible commercial alternative. Freight forwarders moving electronics components and refined industrial metals now split shipments between sea and rail as a routine hedge.",
        "<h2>Why infrastructure alters diplomatic bargaining</h2>",
        "Transit monopolies rarely collapse overnight; they erode at the margin. Once overland rail captures even a quarter of high-value container traffic, maritime authorities lose the ability to raise port fees without triggering immediate diversion.",
        "<ul class=\"key-points\"><li><strong>Transit speed:</strong> High-priority block trains now clear the plateau in 11 days compared with 20 days by feeder vessel.</li><li><strong>Customs harmonisation:</strong> A unified digital manifest cut border dwell times from 36 hours to under 7 hours.</li><li><strong>Capital discipline:</strong> Two-thirds of track upgrades were financed through sovereign green bonds rather than bilateral loans.</li></ul>",
        "<blockquote class=\"pull-quote\">“When a landlocked economy gains a second door to global markets, every neighbour's diplomatic tone changes within a single budget cycle.”</blockquote>",
        "<h2>The fiscal test ahead</h2>",
        "Whether the corridor can sustain its current subsidy-free operating ratio during a cyclical downturn in global manufacturing remains an open question. Maintenance costs on high-altitude viaducts are steep, and winter rolling-stock availability will test operator discipline through early next year.",
        "Still, the strategic lesson is already visible in regional capitals. Connectivity is no longer measured merely by kilometres of track laid, but by the optionality it buys when maritime insurance premiums spike."
      ]
    },
    {
      id: "central-bank-liquidity-buffers-fragmenting",
      title: "The Quiet Fragmentation of Sovereign Liquidity Buffers",
      standfirst:
        "Middle-income treasuries are diversifying reserve holdings away from single-currency dominance, raising coordination costs during acute market stress.",
      category: "economics",
      authorId: "clara-vance",
      date: "29 Nov 2026",
      readingTime: "7 min read",
      image: "https://picsum.photos/seed/liquidity-buffers/1200/675",
      imageCaption: "Reserve portfolio managers face sharper trade-offs between yield, liquidity, and geopolitical insulation.",
      featured: false,
      editorsPick: true,
      summary:
        "Central banks across twelve emerging economies have lifted non-traditional reserve allocations to 28%, reshaping swap-line diplomacy.",
      chart: {
        title: "Illustrative Sovereign Reserve Allocation & Swap Coverage",
        subtitle: "Composite share of gross reserves across 12 surveyed central banks (%)",
        type: "line",
        labels: ["2021", "2022", "2023", "2024", "2025", "2026"],
        datasets: [
          {
            label: "Primary Reserve Currency (%)",
            data: [68, 65, 62, 58, 55, 52],
            borderColor: "#0A0A0A",
            backgroundColor: "rgba(10, 10, 10, 0.10)",
            tension: 0.25,
            fill: true
          },
          {
            label: "Gold & Regional Bilateral Assets (%)",
            data: [14, 17, 20, 23, 26, 29],
            borderColor: "#C9A227",
            backgroundColor: "rgba(201, 162, 39, 0.16)",
            tension: 0.25,
            fill: true
          }
        ],
        source: "Source: Strategic Desk Macro Research (Fictional Demo Series)."
      },
      body: [
        "Reserve management used to be the most technocratic corner of statecraft: match currency weights to import invoices, hold short-duration sovereign paper, and keep transaction spreads near zero. That consensus is fracturing under dual pressures of higher structural interest rates and geopolitical hedging.",
        "Quarterly disclosures compiled across twelve mid-sized central banks show a steady decline in single-currency concentration alongside a marked rise in monetary gold and regional settlement balances.",
        "<h2>The hidden cost of currency insurance</h2>",
        "Diversification reduces exposure to unilateral asset freezes, yet it introduces friction precisely when markets seize up. Secondary settlement currencies rarely offer the same overnight repo depth during a global dollar shortage.",
        "<blockquote class=\"pull-quote\">“A reserve portfolio built for geopolitical resilience is almost never the portfolio that clears fastest in a liquidity panic.”</blockquote>",
        "<h2>Swap lines as strategic instruments</h2>",
        "Consequently, bilateral central bank swap lines have graduated from emergency plumbing to core diplomatic currency. Governments negotiating trade concessions increasingly bundle liquidity backstops into broader industrial accords.",
        "For investors and finance ministries alike, the implication is clear: balance-of-payments resilience now depends as much on diplomatic alignment as on headline foreign-exchange totals."
      ]
    },
    {
      id: "autonomous-sea-drones-naval-budgets",
      title: "Uncrewed Surface Fleets Force a Rethink of Coastal Deterrence",
      standfirst:
        "Naval planners are reallocating hull budgets toward attritable sensor networks, exposing bottlenecks in shipyard software integration.",
      category: "defence",
      authorId: "henrik-solberg",
      date: "28 Nov 2026",
      readingTime: "6 min read",
      image: "https://picsum.photos/seed/naval-deterrence/1200/675",
      imageCaption: "Coastal patrol trials in northern waters test blended crewed and autonomous formations.",
      featured: false,
      editorsPick: true,
      summary:
        "Smaller coastal navies are deploying low-cost autonomous picket craft to monitor undersea cables and choke points without straining crew rosters.",
      chart: {
        title: "Illustrative Naval Procurement Mix by Platform Class (%)",
        subtitle: "Planned coastal defence capital expenditure across five northern ministries",
        type: "bar",
        labels: ["2022", "2023", "2024", "2025", "2026"],
        datasets: [
          {
            label: "Crewed Surface Combatants (%)",
            data: [88, 84, 79, 73, 68],
            backgroundColor: "#0A0A0A"
          },
          {
            label: "Uncrewed & Seabed Sensors (%)",
            data: [12, 16, 21, 27, 32],
            backgroundColor: "#C9A227"
          }
        ],
        source: "Source: Strategic Desk Defence Estimates (Fictional Demo Data)."
      },
      body: [
        "For decades, naval credibility was counted in frigate hulls and displacement tonnage. Yet rising personnel shortfalls and escalating shipyard unit costs have forced maritime ministries to confront an arithmetic problem: fewer crewed ships cannot patrol expanding zones of subsea infrastructure.",
        "The emerging answer is a hybrid fleet architecture that pairs flagship frigates with persistent rings of uncrewed surface vessels and seabed acoustic arrays.",
        "<h2>Software bottlenecks in legacy yards</h2>",
        "Building composite hulls at scale is straightforward compared with fusing heterogeneous sensor feeds into a single command picture. Several European and Pacific procurement reviews have stalled not over propulsion, but over proprietary data links.",
        "<blockquote class=\"pull-quote\">“Hardware can be welded in months; open-architecture combat software takes years of institutional reform.”</blockquote>",
        "<h2>Doctrine catches up with hardware</h2>",
        "Legal teams are working alongside fleet commanders to clarify rules of engagement when an uncrewed picket vessel encounters harassment in international straits. Deterrence depends not only on presence, but on predictable thresholds of response."
      ]
    },
    {
      id: "archipelago-fisheries-accord-quiet-breakthrough",
      title: "Inside the Quiet Breakthrough on the Archipelago Fisheries Accord",
      standfirst:
        "After six rounds of stalled ministerial talks, technical working groups salvaged a binding maritime quota pact by separating seabed claims from catch monitoring.",
      category: "diplomacy",
      authorId: "nadia-khoury",
      date: "27 Nov 2026",
      readingTime: "7 min read",
      image: "https://picsum.photos/seed/fisheries-accord/1200/675",
      imageCaption: "Delegations met in neutral port facilities to finalise satellite transponder rules.",
      featured: false,
      editorsPick: false,
      summary:
        "By ring-fencing sovereign boundary disputes and sharing satellite vessel tracking, five littoral states stabilised a flashpoint.",
      body: [
        "Grand diplomatic summits command television cameras, yet durable de-escalation frequently begins in technical annexes that never reach front pages. The newly initialled Archipelago Fisheries Accord illustrates how narrowing the agenda can unlock cooperation among rival littoral states.",
        "Previous negotiations collapsed whenever delegations attempted to link sustainable catch quotas with contested continental-shelf boundaries.",
        "<h2>The art of constructive ambiguity</h2>",
        "Mediators drafted a strict 'without prejudice' clause ensuring that joint coast-guard patrols and transponder data exchanges create no legal precedent regarding sovereign claims. That procedural firewall gave domestic ministries enough political cover to sign.",
        "<blockquote class=\"pull-quote\">“Diplomacy succeeds when negotiators stop trying to settle history in the same paragraph as next season's catch limits.”</blockquote>",
        "<h2>Compliance mechanisms</h2>",
        "An independent secretariat will publish quarterly vessel-compliance scorecards verified by commercial synthetic-aperture radar, turning transparency into a low-cost enforcement tool."
      ]
    },
    {
      id: "rare-earth-refining-bottlenecks-shift-alliances",
      title: "Why Mineral Refining—Not Mining—Defines Strategic Leverage",
      standfirst:
        "Extraction projects are multiplying across three continents, yet chemical separation capacity remains concentrated in a handful of industrial clusters.",
      category: "geopolitics",
      authorId: "darius-okafor",
      date: "26 Nov 2026",
      readingTime: "6 min read",
      image: "https://picsum.photos/seed/mineral-refining/1200/675",
      imageCaption: "High-purity separation facilities require specialised reagents and reliable baseload power.",
      featured: false,
      editorsPick: false,
      summary:
        "Allied industrial strategies risk overbuilding raw mines while overlooking midstream processing bottlenecks and environmental permitting.",
      body: [
        "Resource diplomacy often fixates on geological maps showing where lithium, cobalt, or rare-earth oxides lie beneath the soil. In practice, geopolitical bottlenecks sit miles downstream inside solvent-extraction plants.",
        "Opening a new mine takes capital and heavy equipment; operating a high-purity refinery requires decades of chemical engineering know-how and predictable power tariffs.",
        "<h2>The midstream trap</h2>",
        "Several resource-rich nations that banned raw ore exports have discovered that domestic smelters cannot reach battery-grade purity without imported reagents and specialist maintenance teams.",
        "Policy planners are now pivoting toward joint regional processing hubs that pool feedstock from multiple jurisdictions, spreading capital risk while building shared industrial standards."
      ]
    },
    {
      id: "industrial-subsidies-test-trade-arbitration",
      title: "Green Industrial Subsidies Strain Cross-Border Trade Rules",
      standfirst:
        "Tax credits for domestic clean-tech manufacturing are accelerating capital expenditure while eroding shared dispute-settlement norms.",
      category: "economics",
      authorId: "clara-vance",
      date: "25 Nov 2026",
      readingTime: "5 min read",
      image: "https://picsum.photos/seed/industrial-subsidies/1200/675",
      imageCaption: "Battery assembly complexes increasingly locate wherever domestic content credits peak.",
      featured: false,
      editorsPick: false,
      summary:
        "Mid-sized export economies warn that local-content mandates could lock them out of high-value supply chains unless mutual recognition expands.",
      body: [
        "Industrial policy has returned to the centre of economic statecraft. Major trading blocs now deploy multi-year tax credits and concessional loans to anchor solar, grid-storage, and electrolyser plants inside their borders.",
        "While capital formation has surged, smaller open economies face an uncomfortable squeeze: they lack the fiscal headroom to match mega-subsidies dollar for dollar.",
        "<h2>Navigating subsidy retaliation</h2>",
        "Trade lawyers warn that tit-for-tat countervailing duties could raise equipment prices across the board, slowing grid decarbonisation while delivering modest domestic job gains.",
        "A pragmatic compromise—plurilateral 'green clubs' that recognise partner-country content—is gaining quiet support among treasury officials."
      ]
    },
    {
      id: "subsea-cable-repair-ships-strategic-asset",
      title: "The Unsung Chokepoint: Subsea Cable Repair Fleets",
      standfirst:
        "Roughly 98% of intercontinental data moves across fragile fibre-optic lines, yet the global fleet of specialised repair vessels is ageing fast.",
      category: "defence",
      authorId: "mei-lin-zhao",
      date: "24 Nov 2026",
      readingTime: "6 min read",
      image: "https://picsum.photos/seed/subsea-cables/1200/675",
      imageCaption: "Cable-laying vessels require dynamic positioning and specialised winch crews.",
      featured: false,
      editorsPick: false,
      summary:
        "Defence planners warn that limited dry-dock capacity and crew shortages leave critical data corridors vulnerable to prolonged outages.",
      body: [
        "Every financial clearing message, cloud backup, and diplomatic cable relies on pencil-thin glass fibres resting across abyssal plains. Despite their centrality, maintenance rests on fewer than sixty active repair ships worldwide.",
        "Average vessel age now exceeds twenty-five years, and private telecom consortia have hesitated to finance replacements amid uncertain charter rates.",
        "<h2>Public-private resilience compacts</h2>",
        "Several maritime ministries are exploring retainer contracts that co-fund dual-use repair vessels in exchange for guaranteed priority dispatch during crises or anchor-drag incidents.",
        "Protecting subsea infrastructure begins not with rhetoric, analysts argue, but with spare repeater stock and trained marine splicing crews."
      ]
    },
    {
      id: "sanctions-evasion-shadow-registries",
      title: "Maritime Registries Tighten Oversight on Shadow Tanker Fleets",
      standfirst:
        "Flag-state regulators are sharing automatic identification anomalies to curb ship-to-ship oil transfers in international waters.",
      category: "diplomacy",
      authorId: "nadia-khoury",
      date: "23 Nov 2026",
      readingTime: "5 min read",
      image: "https://picsum.photos/seed/maritime-registries/1200/675",
      imageCaption: "Coastal monitoring centres track AIS dark periods along major sea lanes.",
      featured: false,
      editorsPick: false,
      summary:
        "Coordinated de-flagging notices and port-state insurance checks are raising charter costs for opaque maritime operators.",
      body: [
        "Sanctions enforcement increasingly hinges on boring administrative paperwork: hull classification certificates, protection-and-indemnity club letters, and flag-registry audits.",
        "When older vessels switch flags every few months to obscure beneficial ownership, coastal states face mounting environmental liability alongside geopolitical leakage.",
        "<h2>Closing the registry loophole</h2>",
        "A new memorandum among twelve major maritime registries establishes a 48-hour verification window before accepting tonnage previously flagged under compliance review.",
        "Early shipping data suggests charter premiums on non-compliant routes have climbed sharply as insurers price in port detention risk."
      ]
    },
    {
      id: "arctic-icebreaker-corridor-logistics",
      title: "High-Latitude Logistics Demand Reality Check Amid Ice Variability",
      standfirst:
        "Seasonal sea-ice retreat has sparked bold shipping forecasts, but unpredictable drift ice and scarce search-and-rescue cover temper commercial uptake.",
      category: "geopolitics",
      authorId: "henrik-solberg",
      date: "21 Nov 2026",
      readingTime: "6 min read",
      image: "https://picsum.photos/seed/arctic-corridor/1200/675",
      imageCaption: "Polar-class escorts remain indispensable outside a narrow late-summer window.",
      featured: false,
      editorsPick: false,
      summary:
        "Container lines remain cautious on polar transits as hull insurance surcharges outweigh marginal fuel savings.",
      body: [
        "Maps projecting polar shortcuts between northern ports capture headlines every autumn. Yet maritime underwriters look at different charts: multi-year ice ridging, icing on deck cranes, and distances to the nearest salvage tug.",
        "Reliable scheduled container shipping requires arrivals accurate to the hour—a standard high-latitude weather systems routinely disrupt.",
        "<h2>Bulk commodities vs. just-in-time freight</h2>",
        "While specialised ice-class bulk carriers can move seasonal mineral cargoes profitably, global liner companies continue to favour southerly canals even when surcharges rise."
      ]
    },
    {
      id: "export-controls-semiconductor-tooling",
      title: "Precision Tooling Controls Reshape Asian Chip Supply Chains",
      standfirst:
        "Equipment makers are redesigning legacy lithography and deposition tools to navigate overlapping licensing regimes without ceding mid-tier markets.",
      category: "geopolitics",
      authorId: "mei-lin-zhao",
      date: "19 Nov 2026",
      readingTime: "7 min read",
      image: "https://picsum.photos/seed/semiconductor-tooling/1200/675",
      imageCaption: "Cleanroom fabrication relies on thousands of specialised sub-tier optical components.",
      featured: false,
      editorsPick: false,
      summary:
        "Compliance teams at equipment suppliers have become strategic gatekeepers as licensing thresholds shift toward mature-node capacity.",
      body: [
        "Advanced logic nodes dominate policy debates, yet the automotive, power-grid, and industrial sectors run overwhelmingly on mature 28-nanometre to 90-nanometre silicon.",
        "As export-control agencies scrutinise servicing contracts and spare parts as closely as new machine deliveries, fab operators are building dual supply chains from wafers to photoresists.",
        "<h2>The cost of redundancy</h2>",
        "Parallel qualification cycles add billions in capital expenditure, costs that eventually filter into industrial hardware prices across consumer and defence markets alike."
      ]
    },
    {
      id: "sovereign-debt-workouts-creditor-committees",
      title: "New Debt Workout Clauses Aim to Break Creditor Deadlocks",
      standfirst:
        "Multilateral lenders and private bondholders are testing majority-voting thresholds that accelerate restructuring before reserves evaporate.",
      category: "economics",
      authorId: "clara-vance",
      date: "17 Nov 2026",
      readingTime: "6 min read",
      image: "https://picsum.photos/seed/debt-workouts/1200/675",
      imageCaption: "Finance ministries seek faster comparability-of-treatment formulas during liquidity crunches.",
      featured: false,
      editorsPick: false,
      summary:
        "Standardised climate-pause and majority-action clauses are trimming months off distressed sovereign negotiations.",
      body: [
        "Protracted sovereign debt standoffs hurt debtors and creditors alike: investment freezes, inflation spikes, and recovery values deteriorate while rival creditor classes dispute seniority.",
        "Recent bond issuances incorporate enhanced aggregation clauses designed to bind holdout funds once a supermajority agrees on net-present-value haircuts.",
        "<h2>Comparability of treatment</h2>",
        "Bridging bilateral official lenders and commercial asset managers remains delicate, yet shared data rooms have narrowed disputes over hidden collateral."
      ]
    },
    {
      id: "grid-interconnectors-energy-security-economics",
      title: "Cross-Border Power Grids Become Europe's Quiet Inflation Hedge",
      standfirst:
        "High-voltage direct-current interconnectors are dampening wholesale electricity spikes and reducing gas-import sensitivity.",
      category: "economics",
      authorId: "darius-okafor",
      date: "15 Nov 2026",
      readingTime: "5 min read",
      image: "https://picsum.photos/seed/grid-interconnectors/1200/675",
      imageCaption: "Subsea HVDC converter stations balance wind generation against hydro reservoirs.",
      featured: false,
      editorsPick: false,
      summary:
        "Regions with deeper cross-border transmission links experienced 34% lower winter price volatility in comparative market studies.",
      body: [
        "Energy security is often framed around pipelines and liquefied fuel terminals. Increasingly, however, price stability rests on copper and converter stations linking complementary renewable regions.",
        "When wind output drops across northern plains, hydro reservoirs hundreds of kilometres away can balance frequency within milliseconds—provided transmission capacity exists.",
        "<h2>Permitting as economic policy</h2>",
        "Shortening land-use approvals for high-voltage corridors now ranks alongside interest-rate policy in its impact on industrial competitiveness."
      ]
    },
    {
      id: "artillery-ammunition-supply-chain-audit",
      title: "Propellant Shortages Expose Hidden Fragility in Defence Production",
      standfirst:
        "Expanding shell-casing lines proved straightforward compared with scaling nitrocellulose and precision fuze electronics.",
      category: "defence",
      authorId: "henrik-solberg",
      date: "13 Nov 2026",
      readingTime: "6 min read",
      image: "https://picsum.photos/seed/defence-supply/1200/675",
      imageCaption: "Multi-year offtake contracts are slowly unlocking private chemical plant investment.",
      featured: false,
      editorsPick: false,
      summary:
        "Ministries are shifting from annual spot orders to ten-year framework guarantees to persuade chemical suppliers to expand capacity.",
      body: [
        "Defence planners accustomed to boutique peacetime ordering discovered that modern industrial mobilisation stalls on unglamorous inputs: specialised energetic chemicals, forged steel billets, and qualified testing ranges.",
        "Private manufacturers refused to build dedicated chemical lines on single-year budget appropriations that could evaporate after an election.",
        "<h2>Bankable demand signals</h2>",
        "Long-horizon framework contracts backed by joint allied procurement agencies are beginning to close the gap, though lead times for environmental permits still stretch beyond two years."
      ]
    },
    {
      id: "orbital-debris-traffic-management-rules",
      title: "Low-Earth Orbit Crowding Pushes Defence Ministries Into Traffic Talks",
      standfirst:
        "Rapid constellation launches have heightened collision risks, prompting rare technical data-sharing between rival space commands.",
      category: "defence",
      authorId: "mei-lin-zhao",
      date: "11 Nov 2026",
      readingTime: "5 min read",
      image: "https://picsum.photos/seed/orbital-traffic/1200/675",
      imageCaption: "Optical tracking stations log thousands of close-approach alerts weekly.",
      featured: false,
      editorsPick: false,
      summary:
        "Standardised conjunction warnings aim to prevent accidental orbital cascades that would blind commercial and military communications.",
      body: [
        "Once a pristine commons, low-Earth orbit now hosts tens of thousands of active payloads and tracked fragments travelling at seven kilometres per second.",
        "Even small manoeuvre misunderstandings between commercial mega-constellations and state reconnaissance satellites carry steep escalation risks.",
        "<h2>Minimum norms of behaviour</h2>",
        "Technical working groups are testing automated telemetry formats that flag planned thruster burns without revealing classified payload characteristics."
      ]
    },
    {
      id: "digital-trade-chapters-middle-powers",
      title: "Middle Powers Craft Modular Digital Trade Pacts",
      standfirst:
        "Unable to wait for global consensus, small open economies are linking e-invoicing, customs paperless clearance, and cross-border data rules.",
      category: "diplomacy",
      authorId: "glodi",
      date: "09 Nov 2026",
      readingTime: "6 min read",
      image: "https://picsum.photos/seed/digital-trade/1200/675",
      imageCaption: "Customs agencies are adopting interoperable digital bills of lading.",
      featured: false,
      editorsPick: false,
      summary:
        "Plug-and-play trade modules allow nimble coalitions to cut small-business export costs without reopening tariff schedules.",
      body: [
        "Comprehensive free-trade agreements take years to ratify and frequently stall over sensitive agricultural tariffs. In response, a coalition of maritime and service-oriented states has pioneered modular digital economy agreements.",
        "Each module tackles a concrete friction—electronic bills of lading, mutual recognition of digital signatures, or open public-sector datasets.",
        "<h2>Coalitions of the interoperable</h2>",
        "Because countries can accede to individual modules sequentially, the model lowers political barriers while delivering measurable customs savings within months."
      ]
    },
    {
      id: "transboundary-water-treaties-climate-stress",
      title: "Hydrological Volatility Tests Century-Old River Basin Treaties",
      standfirst:
        "Fixed-volume water allocation formulas face mounting strain as glacier melt shifts seasonal river peaks across shared borders.",
      category: "diplomacy",
      authorId: "nadia-khoury",
      date: "07 Nov 2026",
      readingTime: "7 min read",
      image: "https://picsum.photos/seed/river-treaties/1200/675",
      imageCaption: "Joint gauging stations provide neutral baseline telemetry for upstream and downstream states.",
      featured: false,
      editorsPick: false,
      summary:
        "Water commissioners advocate percentage-based sharing and joint reservoir telemetry to replace rigid cubic-metre quotas.",
      body: [
        "Many transboundary water compacts written in the mid-twentieth century assumed stable rainfall averages and predictable snowmelt curves. Multi-year droughts have turned rigid volume pledges into political flashpoints.",
        "When upstream dams retain water for hydropower during dry springs, downstream agricultural provinces accuse neighbours of treaty breach even when total annual rainfall fell short.",
        "<h2>From fixed volumes to shared percentages</h2>",
        "Modernised river commissions pair automated telemetry with flexible seasonal percentage bands, ensuring drought burdens are calculated transparently rather than litigated through press statements."
      ]
    }
  ];

  const STORAGE_KEY = "strategic_desk_custom_articles_v1";

  function loadCustomArticles() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      return [];
    }
  }

  function saveCustomArticles(list) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
      return true;
    } catch (err) {
      return false;
    }
  }

  const CUSTOM_ARTICLES = loadCustomArticles();
  const ALL_ARTICLES = CUSTOM_ARTICLES.concat(ARTICLES);

  function syncAllArticles() {
    ALL_ARTICLES.length = 0;
    CUSTOM_ARTICLES.forEach(function (item) {
      ALL_ARTICLES.push(item);
    });
    ARTICLES.forEach(function (item) {
      ALL_ARTICLES.push(item);
    });
  }

  function addCustomArticle(article) {
    CUSTOM_ARTICLES.unshift(article);
    saveCustomArticles(CUSTOM_ARTICLES);
    syncAllArticles();
    return article;
  }

  function updateCustomArticle(id, updatedFields) {
    const idx = CUSTOM_ARTICLES.findIndex(function (a) {
      return a.id === id;
    });
    if (idx === -1) return null;
    CUSTOM_ARTICLES[idx] = Object.assign({}, CUSTOM_ARTICLES[idx], updatedFields);
    saveCustomArticles(CUSTOM_ARTICLES);
    syncAllArticles();
    return CUSTOM_ARTICLES[idx];
  }

  function deleteCustomArticle(id) {
    const idx = CUSTOM_ARTICLES.findIndex(function (a) {
      return a.id === id;
    });
    if (idx === -1) return false;
    CUSTOM_ARTICLES.splice(idx, 1);
    saveCustomArticles(CUSTOM_ARTICLES);
    syncAllArticles();
    return true;
  }

  // Helper lookup maps
  function getAuthor(authorId, article) {
    if (article && article.customAuthorName) {
      return {
        id: "guest",
        name: article.customAuthorName,
        role: article.customAuthorRole || "Contributing Writer",
        bio: "Independent contributor publishing via The Strategic Desk local editorial studio.",
        avatar: "https://picsum.photos/seed/" + encodeURIComponent(article.customAuthorName) + "/400/400",
        email: "editorial@strategicdesk.example",
        isGuest: true
      };
    }
    return TEAM.find((member) => member.id === authorId) || TEAM[0];
  }

  function getCategory(slug) {
    return CATEGORIES[slug] || CATEGORIES.geopolitics;
  }

  function getArticleById(id) {
    return ALL_ARTICLES.find((article) => article.id === id) || ALL_ARTICLES[0];
  }

  function getArticlesByCategory(slug) {
    if (!slug || slug === "all") return ALL_ARTICLES.slice();
    return ALL_ARTICLES.filter((article) => article.category === slug);
  }

  function getArticlesByAuthor(authorId) {
    return ALL_ARTICLES.filter((article) => article.authorId === authorId);
  }

  const INDICATORS = [
    {
      id: "corridors",
      label: "Strategic Corridors",
      columns: ["Corridor / Route", "Transit (d)", "Share", "Risk", "Index"],
      rows: [
        { rank: 1, name: "Meridian Rail Compact", c1: "11", c2: "35%", c3: "Low", score: "88.4" },
        { rank: 2, name: "Southern Maritime Strait", c1: "20", c2: "65%", c3: "Med", score: "74.1" },
        { rank: 3, name: "Northern HVDC Grid", c1: "—", c2: "42%", c3: "Low", score: "81.9" },
        { rank: 4, name: "Archipelago Sea Lane", c1: "14", c2: "28%", c3: "Med", score: "69.5" },
        { rank: 5, name: "High-Latitude Polar Link", c1: "18", c2: "9%", c3: "High", score: "52.3" }
      ]
    },
    {
      id: "sovereign",
      label: "Sovereign Liquidity",
      columns: ["Treasury Bloc (Demo)", "10Y Yield", "Reserves", "FX Mix", "Score"],
      rows: [
        { rank: 1, name: "Alpine Monetary Union", c1: "2.45%", c2: "14.2m", c3: "52%", score: "91.0" },
        { rank: 2, name: "Pacific Export Coalition", c1: "3.18%", c2: "11.8m", c3: "58%", score: "84.6" },
        { rank: 3, name: "Meridian Clearing Group", c1: "4.60%", c2: "8.4m", c3: "46%", score: "73.2" },
        { rank: 4, name: "Littoral Trade Compact", c1: "5.25%", c2: "6.9m", c3: "41%", score: "67.8" },
        { rank: 5, name: "Plateau Republics Index", c1: "6.40%", c2: "5.1m", c3: "38%", score: "59.4" }
      ]
    },
    {
      id: "defence",
      label: "Defence Posture",
      columns: ["Capability Area", "Budget %", "Readiness", "Lead Time", "Index"],
      rows: [
        { rank: 1, name: "Subsea Cable Surveillance", c1: "18%", c2: "High", c3: "14 mo", score: "86.2" },
        { rank: 2, name: "Uncrewed Coastal Pickets", c1: "32%", c2: "High", c3: "9 mo", score: "83.7" },
        { rank: 3, name: "Propellant & Energetics", c1: "21%", c2: "Med", c3: "26 mo", score: "64.0" },
        { rank: 4, name: "Orbital Traffic Tracking", c1: "15%", c2: "Med", c3: "18 mo", score: "71.5" },
        { rank: 5, name: "Crewed Surface Escorts", c1: "68%", c2: "Med", c3: "42 mo", score: "68.9" }
      ]
    }
  ];

  return {
    CATEGORIES,
    TEAM,
    INDICATORS,
    ARTICLES: ALL_ARTICLES,
    SEED_ARTICLES: ARTICLES,
    CUSTOM_ARTICLES,
    addCustomArticle,
    updateCustomArticle,
    deleteCustomArticle,
    getAuthor,
    getCategory,
    getArticleById,
    getArticlesByCategory,
    getArticlesByAuthor
  };
})();
