import { CompetitorData } from "./types";

export const futfiltersData: CompetitorData = {
  slug: "futfilters-vs-elitefutbot",
  competitorName: "FutFilters",
  competitorType: "userscript",
  tagline:
    "FutFilters Sells Hourly Platform-Specific Sniping Filters via Patreon & Tampermonkey ($3–$6+/mo). Elite FUT SNIPER Is a Native €19.90/Year Chrome Extension.",
  summaryPassage:
    "FutFilters (futfilters.com) pairs a Patreon-gated hourly filter feed (PlayStation, Xbox, PC) with a Tampermonkey userscript and Chrome helper ('FutFilters AutoBuyer + Webapp Extra'). Pricing runs $3/month for 1x Webapp User (~$36/yr) or $6/month for 3x users (~$72/yr, adding FF SBC and pack logs), plus an 8x tier. Elite FUT SNIPER (€19.90/year, 2-day free trial) skips userscripts and Patreon codes for one native Chrome Web Store Side Panel bot.",
  verdict:
    "Choose FutFilters if your biggest bottleneck is finding profitable filters—its hourly-updated, platform-split PS/Xbox/PC filter list and multi-device 3x/8x tiers are strong value at $3–$6/month, especially if you already use Tampermonkey and want FF SBC on the 3x plan. Choose Elite FUT SNIPER if you prefer a zero-userscript Chrome Web Store install, native docked Side Panel HUD, full auto-bidding plus consumables search, live FUTBIN/FUTGG price badges, and lower flat pricing at €19.90/year. All market automation carries EA Terms of Service risk.",
  publishedDate: "2026-12-21",
  modifiedDate: "2026-12-21",
  lastChecked: "2026-12-21",
  competitorWebsite: "https://futfilters.com",
  fc27SupportNote:
    "FutFilters delivers an active EA FC Web App filter feed, Tampermonkey userscript, and Chrome helper extension. Elite FUT SNIPER (v1.0.23) supports EA FC 27 and EA FC 26 natively through the Chrome Web Store.",

  competitorOverview:
    "FutFilters (futfilters.com) started as a curated filter database and evolved into a hybrid setup combining hourly profit-ranked sniping filters (split by PlayStation, Xbox, and PC), a Tampermonkey userscript, and the 'FutFilters AutoBuyer + Webapp Extra' Chrome helper. Access is managed through Patreon memberships: the 1x Webapp User tier costs $3/month and covers core filters and Autofill/Auto Search loops with randomized delays and EA search-limit toggles; the 3x Webapp Users tier costs $6/month and unlocks up to three browsers plus FF SBC auto-building, club coin/FP stats, and preview pack logs. An 8x tier exists above that (exact live price not verified publicly), and temporary free 'Test Drive' access codes are shared via website, Discord, or Telegram.",

  competitorPros: [
    "Curated hourly, profit-ranked sniping filters separated by PlayStation, Xbox, and PC remove manual research",
    "Multi-device tiers (3x and 8x browsers/users) suit traders managing multiple setups",
    "Low entry price at $3/month (1x) or $6/month (3x) with optional annual discounts",
    "3x tier bundles FF SBC auto-building, club coin/FP info, and preview pack logging",
  ],
  competitorCons: [
    "Requires Tampermonkey userscript setup plus Patreon key/code gating rather than a single native Side Panel extension",
    "1x tier (~$36/year) omits FF SBC and advanced club tracking yet still costs nearly double Elite's €19.90/year",
    "3x tier costs $72/year before annual discount, and some buying helpers require manual final confirmation",
    "Automated searches and Web App scripts carry EA Terms of Service risk",
  ],

  elitePros: [
    "Installs in one click from the Chrome Web Store — no Tampermonkey, userscripts, or Discord test codes",
    "Flat €19.90/year fee undercuts FutFilters' 1x monthly rate (~$36/yr) and 3x rate ($72/yr)",
    "Docked Chrome Side Panel HUD replaces injected overlays and keeps the EA Web App layout clean",
    "Full auto-sniping, auto-bidding, and consumables search run without manual final-buy clicks",
    "Live FUTBIN and FUTGG price badges plus batch relisting with automatic 5% EA tax deduction",
    "Card-free 2-day free trial starts immediately (no waiting on Discord/Telegram Test Drive codes)",
    "Humanization++ adds varied action pauses and pointer curves beyond basic search-limit toggles to lower detection risk (no ban reports to date)",
  ],

  idealFor: {
    competitor:
      "Traders who specifically want done-for-you hourly PS/Xbox/PC sniping filters, multi-browser 3x/8x licensing, or FF SBC on the $6/month Patreon tier and are comfortable running Tampermonkey.",
    elite:
      "Traders who bring their own filters (or live FUTBIN/FUTGG price checks) and want a clean, lower-cost €19.90/year Chrome Web Store extension handling sniping, bidding, consumables, and relisting.",
  },

  deepDiveSections: [
    {
      heading: "12-Month Cost Comparison: $3–$6/mo Patreon vs. €19.90/Year",
      body: "At first glance, $3/month looks cheaper than an annual license. Across a full year, FutFilters' 1x Webapp User tier totals $36 ($30 across a 10-month FC season), and the 3x tier with FF SBC and pack logs totals $72/year ($60 over 10 months)—before any Patreon annual discount. Elite FUT SNIPER charges €19.90/year flat (cancel anytime, non-refundable) for both EA FC 27 and FC 26, meaning even FutFilters' entry-level 1x monthly tier costs noticeably more across a season.",
    },
    {
      heading: "Curated Hourly Filter Feed vs. Native Execution Engine",
      body: "FutFilters' genuine moat is its hourly, profit-ranked filter feed split by PlayStation, Xbox, and PC. If you hate hunting for undervalued ratings, chemistry styles, or promo cards yourself, that research feed saves real time. Where Elite FUT SNIPER pulls ahead is execution and ergonomics: instead of chaining Tampermonkey scripts with injected Web App overlays and occasional manual confirmations, Elite ships one self-contained Chrome Web Store Side Panel HUD covering auto-sniping, auto-bidding, consumables scanning, and 5% tax-adjusted batch relisting.",
    },
    {
      heading: "Onboarding Friction: Tampermonkey + Discord Codes vs. Instant Store Trial",
      body: "Trying FutFilters for free means grabbing a temporary 'Test Drive' access code from its website, Discord, or Telegram, then pairing Patreon credentials with Tampermonkey and the helper Chrome extension. Elite FUT SNIPER installs straight from the Chrome Web Store in seconds and opens a 2-day free trial with no card or Discord code required—plus automatic browser updates whenever EA shifts the Web App DOM.",
    },
  ],

  communityIssuesAudit: {
    headline: "Key Trade-Offs: FutFilters vs. Elite FUT SNIPER",
    subheadline: "Comparing filter-feed convenience against userscript setup and yearly cost.",
    issues: [
      {
        title: "Setup Complexity & Script Maintenance",
        badge: "Install",
        severity: "warning",
        competitorFlaw:
          "Combines Tampermonkey userscripts, a companion Chrome helper, and Patreon/Discord code gating.",
        eliteSolution:
          "Single Chrome Web Store extension (v1.0.23) with automatic updates and a native docked Side Panel HUD.",
      },
      {
        title: "Curated Hourly Filter Database",
        badge: "Filter Discovery",
        severity: "warning",
        competitorFlaw:
          "FutFilters publishes hourly, profit-ranked sniping filters split by PS, Xbox, and PC—plus FF SBC on the 3x tier.",
        eliteSolution:
          "Elite FUT SNIPER relies on your filters paired with live FUTBIN/FUTGG price badges; it does not ship a curated hourly filter feed or SBC builder.",
      },
      {
        title: "Annual Spend & Multi-PC Tiers",
        badge: "Pricing",
        severity: "warning",
        competitorFlaw:
          "1x tier runs $36/yr (excluding FF SBC); 3x tier runs $72/yr, though 3x/8x multi-browser licensing helps power users.",
        eliteSolution:
          "Flat €19.90/year covers every shipped trading module with a 2-day card-free trial.",
      },
    ],
  },

  advertisedFeaturesAudit: {
    headline: "Feature Breakdown: FutFilters vs. Elite FUT SNIPER",
    subheadline: "Checking every publicly listed capability across both tools.",
    features: [
      {
        advertisedName: "Hourly Platform-Split Filters",
        competitorReality:
          "Profit-ranked sniping filters updated hourly separately for PlayStation, Xbox, and PC.",
        eliteAdvantage:
          "No curated hourly filter feed — FutFilters wins if done-for-you filter lists are your top need.",
      },
      {
        advertisedName: "Autofill, Auto Search & Buying",
        competitorReality:
          "Autofill & Auto Search loop with randomized delays and EA search-limit toggles; some helpers ask manual final confirm.",
        eliteAdvantage:
          "Hands-free auto-sniping, auto-bidding, and consumables search directly from the Side Panel HUD.",
      },
      {
        advertisedName: "Price Overlays & Relisting",
        competitorReality:
          "FF Webapp Extra overlay with FutFilters prices, compact card grids, and one-click unsold listing.",
        eliteAdvantage:
          "Live FUTBIN and FUTGG price badges plus batch relisting with 5% EA tax deduction and session profit logs.",
      },
      {
        advertisedName: "FF SBC & Pack Logs (3x Tier)",
        competitorReality: "Included on $6/mo 3x Patreon tier alongside club coin/FP stats (excluded from 1x).",
        eliteAdvantage:
          "Not included in Elite FUT SNIPER, which omits SBC solving and pack logging.",
      },
      {
        advertisedName: "Trial & Multi-Device Access",
        competitorReality: "Temporary Test Drive code via Discord/Telegram; 1x, 3x, and 8x Patreon tiers.",
        eliteAdvantage: "Instant 2-day free trial (no card or code) and €19.90/year flat.",
      },
    ],
  },

  pricingTeardown: {
    headline: "Pricing Breakdown: $3–$6/mo Patreon vs. €19.90/Year",
    subheadline: "Monthly userscript membership math across a full FC cycle.",
    competitorModel: {
      title: "FutFilters (Patreon)",
      price: "$3/mo (1x) · $6/mo (3x) · 8x tier",
      hiddenCosts: [
        "1x tier totals ~$36/year (~$30/10 mo) and omits FF SBC & pack logs",
        "3x tier totals ~$72/year (~$60/10 mo) before annual discount",
      ],
    },
    eliteModel: {
      title: "Elite FUT SNIPER",
      price: "€19.90 / year flat",
      inclusions: [
        "One-click Chrome Web Store install (no Tampermonkey needed)",
        "Docked Chrome Side Panel HUD (v1.0.23)",
        "Auto-sniping, auto-bidding & multi-filter consumables search",
        "Live FUTBIN/FUTGG price badges & 5% tax batch relisting",
        "2-day card-free trial (cancel anytime, non-refundable)",
        "EA FC 27 & EA FC 26 both covered",
      ],
    },
    summary:
      "FutFilters earns its keep if you want curated hourly PS/Xbox/PC filters or multi-browser 3x/8x licenses. If you want a lower-cost, native Chrome extension with zero Tampermonkey setup, Elite FUT SNIPER saves money over 10–12 months.",
  },

  keyStatistics: [
    { label: "FutFilters 1x Tier", value: "$3 / mo (~$36/yr)", source: "futfilters.com" },
    { label: "FutFilters 3x Tier", value: "$6 / mo (~$72/yr)", source: "futfilters.com" },
    { label: "Elite Yearly Price", value: "€19.90 / year", source: "elitefutbot.com" },
    { label: "Elite Free Trial", value: "2 days (no card)", source: "elitefutbot.com" },
  ],

  citations: [
    { label: "FutFilters Official Site", url: "https://futfilters.com" },
    {
      label: "Elite FUT SNIPER Chrome Web Store",
      url: "https://chromewebstore.google.com/detail/fc27-fut-sniping-bot-elit/mpagdplacbjpamnegeadoababpdijabk",
    },
    {
      label: "Elite FUT SNIPER 2-Day Free Trial",
      url: "https://www.elitefutbot.com/fut-sniping-bot-free-trial",
    },
    {
      label: "EA FC Transfer Market Rules",
      url: "https://help.ea.com/en/help/ea-sports-fc/transfer-market-rules-and-bans/",
    },
  ],

  comparisonRows: [
    {
      feature: "Annual Cost (Single User)",
      elite: "€19.90/year flat",
      competitor: "$3/mo 1x (~$36/yr) or $6/mo 3x (~$72/yr)",
      winner: "elite",
    },
    {
      feature: "Curated Hourly Filter Feed",
      elite: "Not included (manual filters + live price badges)",
      competitor: "Hourly PS, Xbox & PC profit-ranked filters",
      winner: "competitor",
    },
    {
      feature: "Multi-Device / Multi-User Tiers",
      elite: "Single license",
      competitor: "1x, 3x, and 8x browser/PC tiers",
      winner: "competitor",
    },
    {
      feature: "SBC Auto-Building",
      elite: "Not included",
      competitor: "FF SBC included on 3x tier ($6/mo)",
      winner: "competitor",
    },
    {
      feature: "Install & Updates",
      elite: "1-click Chrome Web Store (Side Panel HUD)",
      competitor: "Tampermonkey userscript + helper + Patreon key",
      winner: "elite",
    },
    {
      feature: "Auto-Bidding & Consumables",
      elite: "Built-in auto-sniping, auto-bidding & consumables",
      competitor: "Autofill/Auto Search (some manual confirms)",
      winner: "elite",
    },
    {
      feature: "Free Trial Friction",
      elite: "Instant 2-day free trial (no card)",
      competitor: "Temp Test Drive code via web/Discord/Telegram",
      winner: "elite",
    },
    {
      feature: "Tax Math & Session Profit",
      elite: "Batch relist + EA 5% tax + live session profit",
      competitor: "One-click market-value listing + list totals",
      winner: "elite",
    },
  ],

  faqs: [
    {
      question: "How much does FutFilters cost per year compared to Elite FUT SNIPER?",
      answer:
        "FutFilters' Patreon 1x Webapp User tier is $3/month (~$36/year, or ~$30 over 10 months) and excludes FF SBC. The 3x tier is $6/month (~$72/year) and adds FF SBC and pack logs. Annual discounts are offered, though an exact 8x tier price is not verified publicly. Elite FUT SNIPER costs €19.90/year flat.",
    },
    {
      question: "Do I need Tampermonkey to run FutFilters?",
      answer:
        "Yes—FutFilters pairs its Patreon-gated filter feed with a Tampermonkey userscript and the 'FutFilters AutoBuyer + Webapp Extra' Chrome helper. Elite FUT SNIPER runs entirely as a native Chrome Web Store extension with no userscript manager.",
    },
    {
      question: "Can I use FutFilters' filter feed alongside Elite FUT SNIPER?",
      answer:
        "Yes. Some traders pay $3/month for FutFilters' hourly PS/Xbox/PC profit-ranked filter research while running snipes and bids inside a separate native Chrome Side Panel bot—though doing so increases your combined yearly spend.",
    },
    {
      question: "How does FutFilters' free Test Drive work?",
      answer:
        "FutFilters distributes temporary free 'Test Drive' access codes through its website, Discord, or Telegram. Elite FUT SNIPER grants an automatic 2-day free trial directly inside the Chrome Web Store extension with no card or Discord code required.",
    },
    {
      question: "Does FutFilters include an SBC solver?",
      answer:
        "Yes, FF SBC auto-building is included starting on the 3x Webapp Users Patreon tier ($6/month), alongside club coin/FP stats and preview pack logs. It is excluded from the $3/month 1x tier. Elite FUT SNIPER does not offer an SBC solver.",
    },
    {
      question: "Is using Tampermonkey sniping scripts safe from EA bans?",
      answer:
        "No. Randomized delays and EA search-limit toggles reduce spam, yet any automated searching or buying violates EA's Terms of Service. Elite FUT SNIPER's Humanization++ varies timing and cursor movement to reduce detection risk (no ban reports to date), but zero risk cannot be promised by any tool.",
    },
  ],

  relatedSlugs: [
    { slug: "paletools-vs-elitefutbot", label: "Paletools vs Elite FUT SNIPER" },
    { slug: "shortfuts-vs-elitefutbot", label: "Shortfuts vs Elite FUT SNIPER" },
    { slug: "futlocker-vs-elitefutbot", label: "FUT Locker vs Elite FUT SNIPER" },
  ],

  reviewQuotes: [],
};
