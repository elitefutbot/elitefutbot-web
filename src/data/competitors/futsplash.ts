import { CompetitorData } from "./types";

export const futsplashData: CompetitorData = {
  slug: "futsplash-vs-elitefutbot",
  competitorName: "FUTSplash",
  competitorType: "extension",
  tagline:
    "FUTSplash Charges £9.99/mo or £49.99 Season Pass (+ Card-Required 24h Trial) for Sniping + SBC Solving. Elite FUT SNIPER Is €19.90/Year With a Card-Free 2-Day Trial.",
  summaryPassage:
    "FUTSplash (futsplash.com) is an independent EA FC 27 Chrome extension combining an automated sniping bot, auto-bidder, auto-relisting, SBC solver, and Gallery planner. Pricing is £9.99/month, £49.99 Season Pass (noted dropping to £34.99 from Jan 1, 2027), or £119.99 Founder Lifetime (first 50). Its 24-hour trial requires a card upfront. Elite FUT SNIPER (€19.90/yr, card-free 2-day trial) skips SBC solving to focus purely on trading.",
  verdict:
    "Choose FUTSplash if you want one paid extension bundling both sniping/auto-bidding and an SBC solver/Gallery planner—and prefer a one-time Season Pass (especially at the planned £34.99 rate from January 2027) or Founder Lifetime option. Choose Elite FUT SNIPER if you want to save significantly at €19.90/year flat, test for 48 hours without entering a payment card, install directly from the Chrome Web Store, and use a docked Side Panel HUD with live FUTBIN/FUTGG price badges. Both bots carry EA Terms of Service risk.",
  publishedDate: "2026-12-21",
  modifiedDate: "2026-12-21",
  lastChecked: "2026-12-21",
  competitorWebsite: "https://futsplash.com",
  fc27SupportNote:
    "FUTSplash explicitly targets the EA FC 27 Ultimate Team Web App. Elite FUT SNIPER (v1.0.23) supports both EA FC 27 and EA FC 26 under one €19.90/year Chrome Web Store license.",

  competitorOverview:
    "FUTSplash (futsplash.com) is a direct all-in-one competitor targeting the EA FC 27 Web App via an independent Chrome extension that runs inside your active browser session without asking for your EA password. Its Pro suite pairs an automated sniping bot, auto-bidder, price checks, and profit auto-relisting with an SBC solver (using club inventory) and a Gallery/Set planner for Ultimate Team promo collections. Pricing is clearly published in GBP: £9.99/month, a £49.99 one-time Season Pass (noted to drop to £34.99 starting January 1, 2027), or a £119.99 Lifetime pass limited to the first 50 founders. There is no permanent free tier—the 24-hour trial requires entering a payment card upfront and auto-charges if not canceled.",

  competitorPros: [
    "All-in-one Pro bundle combines sniping bot, auto-bidder, auto-relisting, SBC solver, and Gallery planner",
    "Transparent GBP pricing page with one-time Season Pass and Founder Lifetime choices",
    "Runs inside your active Chrome session without storing your EA password",
    "Includes SBC solving and promo Gallery planning, which Elite FUT SNIPER does not offer",
  ],
  competitorCons: [
    "Much higher cost: £9.99/mo (~£100/10 mo) or £49.99 Season Pass (£34.99 from Jan 2027) vs Elite's €19.90/year",
    "24-hour trial requires a payment card upfront and auto-charges unless canceled in time",
    "£119.99 Founder Lifetime pass carries single-vendor continuity risk across future FC releases",
    "Automated sniping and bidding carry EA Terms of Service risk",
  ],

  elitePros: [
    "€19.90/year flat price undercuts FUTSplash's monthly plan (~5x less over 10 months) and Season Pass",
    "48-hour free trial starts with zero payment card required — no risk of forgotten auto-billing",
    "Published on the Chrome Web Store (v1.0.23) for automatic updates instead of independent sideloading",
    "Native docked Chrome Side Panel HUD isolates trading controls from EA's market canvas",
    "Adds dedicated consumables search filters and inline live FUTBIN/FUTGG price badges",
    "Batch relisting computes EA's 5% transfer tax automatically with running session profit logs",
    "Humanization++ varies click trajectories and action intervals to reduce detection risk (no ban reports to date)",
  ],

  idealFor: {
    competitor:
      "FC 27 players who want an all-in-one trading + SBC solver + Gallery planner under one GBP license and don't mind paying £34.99–£49.99 (or £9.99/mo) and entering a card for a 24-hour trial.",
    elite:
      "Value-focused traders who already handle SBCs separately (or don't need a solver) and want a Chrome Web Store Side Panel sniping, bidding, and relisting bot for €19.90/year with a card-free 2-day trial.",
  },

  deepDiveSections: [
    {
      heading: "Price Math: £9.99/mo, £49.99 Season Pass & £119.99 Lifetime vs. €19.90/Year",
      body: "FUTSplash's monthly rate of £9.99 adds up to £99.90 over a typical 10-month EA FC cycle (or £119.88 across 12 months). Even its one-time Season Pass costs £49.99 before January 1, 2027 (and £34.99 once the scheduled price drop hits)—well above Elite FUT SNIPER's flat €19.90/year rate covering both EA FC 27 and FC 26. Meanwhile, the £119.99 Founder Lifetime tier equals roughly six years of Elite FUT SNIPER upfront, exposing buyers to continuity risk if the vendor sunsets or pivots across future EA FC editions.",
    },
    {
      heading: "Trial Risk: Card-Required 24 Hours vs. Card-Free 48 Hours",
      body: "Testing a sniping bot safely takes more than a single evening—you want to check market speed across peak and off-peak hours, test relisting after EA's 5% tax, and confirm stability on your PC. FUTSplash gives 24 hours and asks for a payment card upfront, auto-charging if you forget to cancel. Elite FUT SNIPER grants a full 48-hour free trial with no payment card required, keeping paid upgrades strictly intentional (note: paid €19.90/year plans are non-refundable, cancel anytime).",
    },
    {
      heading: "Where FUTSplash Earns Its Premium: Built-In SBC Solver & Gallery Planner",
      body: "Unlike pure autobuyers, FUTSplash packs a club-inventory SBC solver and a promo Gallery/Set planner inside the same Pro license. Elite FUT SNIPER does not include an SBC solver or Gallery planner. If paying the £15–£30+ annual difference (relative to the Season Pass) saves you from juggling a second extension for SBCs, FUTSplash's bundle makes sense; otherwise, keeping sniping in a €19.90/year Chrome Web Store specialist saves money.",
    },
  ],

  communityIssuesAudit: {
    headline: "Key Trade-Offs: FUTSplash vs. Elite FUT SNIPER",
    subheadline: "Weighing all-in-one SBC bundling against cost, trial terms, and store distribution.",
    issues: [
      {
        title: "Subscription & Pass Cost",
        badge: "Pricing",
        severity: "warning",
        competitorFlaw:
          "£9.99/mo (~£100/10 mo), £49.99 Season Pass (£34.99 from Jan 2027), or £119.99 Founder Lifetime.",
        eliteSolution:
          "€19.90/year flat across EA FC 27 and EA FC 26 with no tiered passes or upsells.",
      },
      {
        title: "Card-Required 24-Hour Trial",
        badge: "Free Trial",
        severity: "warning",
        competitorFlaw:
          "FUTSplash requires a payment card upfront for a 24-hour trial and auto-charges if not canceled.",
        eliteSolution:
          "Elite FUT SNIPER offers a 2-day (48-hour) trial with zero card required before checkout.",
      },
      {
        title: "Built-In SBC Solver & Gallery Planner",
        badge: "Feature Scope",
        severity: "warning",
        competitorFlaw:
          "FUTSplash bundles a club-inventory SBC solver and Gallery/Set planner inside its Pro tier.",
        eliteSolution:
          "Elite FUT SNIPER does not ship an SBC solver or Gallery planner—FUTSplash holds the edge here.",
      },
    ],
  },

  advertisedFeaturesAudit: {
    headline: "Feature Breakdown: FUTSplash vs. Elite FUT SNIPER",
    subheadline: "Direct comparison of publicly advertised trading and club tools.",
    features: [
      {
        advertisedName: "Auto-Sniping & Auto-Bidding",
        competitorReality:
          "Automated sniping bot, auto-bidder, live filters, price checking, and profit auto-relisting.",
        eliteAdvantage:
          "Auto-sniping, auto-bidding, and consumables search in Chrome's docked Side Panel HUD (v1.0.23).",
      },
      {
        advertisedName: "SBC Solver & Gallery Planner",
        competitorReality: "Computes cheapest SBC combinations from club inventory plus promo Set planning.",
        eliteAdvantage:
          "Not included in Elite FUT SNIPER — FUTSplash leads for players needing all-in-one SBCs.",
      },
      {
        advertisedName: "Install & Updates",
        competitorReality: "Independent browser extension for Chrome / EA FC Web App (no EA password stored).",
        eliteAdvantage:
          "Official Chrome Web Store install with automatic updates and Side Panel isolation.",
      },
      {
        advertisedName: "Price Overlays & 5% Tax Relisting",
        competitorReality: "Includes price checking and automatic relisting for profit.",
        eliteAdvantage:
          "Inline FUTBIN & FUTGG price badges plus batch relisting with 5% EA tax deduction and live session profit.",
      },
      {
        advertisedName: "Pricing & Trial Terms",
        competitorReality: "£9.99/mo, £49.99 Season Pass (£34.99 Jan 2027), £119.99 Lifetime; 24h card trial.",
        eliteAdvantage: "€19.90/year flat (EA FC 27 & FC 26) with a card-free 48-hour trial.",
      },
    ],
  },

  pricingTeardown: {
    headline: "Pricing Breakdown: £9.99/mo or £49.99 Pass vs. €19.90/Year",
    subheadline: "Comparing GBP tiered passes against a single annual EUR license.",
    competitorModel: {
      title: "FUTSplash",
      price: "£9.99/mo · £49.99 Season · £119.99 Lifetime",
      hiddenCosts: [
        "24-hour trial requires card upfront and auto-charges if uncanceled",
        "Season Pass drops to £34.99 from Jan 1, 2027; Lifetime locks 6+ years of risk upfront",
      ],
    },
    eliteModel: {
      title: "Elite FUT SNIPER",
      price: "€19.90 / year flat",
      inclusions: [
        "Chrome Web Store release (v1.0.23) with automatic updates",
        "Docked Side Panel HUD keeping EA Web App clean",
        "Auto-sniping, auto-bidding & multi-filter consumables search",
        "Live FUTBIN/FUTGG price badges & 5% tax batch relisting",
        "48-hour card-free free trial (cancel anytime, non-refundable)",
        "EA FC 27 and EA FC 26 both included",
      ],
    },
    summary:
      "FUTSplash costs substantially more monthly (£9.99/mo) and notably more even on its Season Pass (£49.99, dropping to £34.99 in January 2027), largely justified only if you want its built-in SBC solver and Gallery planner. For dedicated trading, Elite FUT SNIPER wins on cost and trial safety.",
  },

  keyStatistics: [
    { label: "FUTSplash Monthly", value: "£9.99 / mo", source: "futsplash.com" },
    { label: "FUTSplash Season Pass", value: "£49.99 (£34.99 Jan '27)", source: "futsplash.com" },
    { label: "Elite Yearly Price", value: "€19.90 / year", source: "elitefutbot.com" },
    { label: "Elite Free Trial", value: "48 hrs (no card)", source: "elitefutbot.com" },
  ],

  citations: [
    { label: "FUTSplash Official Site", url: "https://futsplash.com" },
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
      feature: "Monthly / Annual Price",
      elite: "€19.90/year flat",
      competitor: "£9.99/mo or £49.99 Season (£34.99 Jan 2027)",
      winner: "elite",
    },
    {
      feature: "Free Trial Terms",
      elite: "48 hours, no card required",
      competitor: "24 hours, payment card required upfront",
      winner: "elite",
    },
    {
      feature: "Built-In SBC Solver",
      elite: "Not included",
      competitor: "Included (club inventory solver)",
      winner: "competitor",
    },
    {
      feature: "Promo Gallery / Set Planner",
      elite: "Not included",
      competitor: "Included",
      winner: "competitor",
    },
    {
      feature: "Auto-Sniping & Auto-Bidding",
      elite: "Yes + consumables search (Side Panel HUD)",
      competitor: "Yes (active browser session)",
      winner: "tie",
    },
    {
      feature: "Distribution & Auto-Updates",
      elite: "Chrome Web Store (v1.0.23)",
      competitor: "Independent browser extension",
      winner: "elite",
    },
    {
      feature: "Price Badges & Tax Relisting",
      elite: "FUTBIN/FUTGG badges + 5% tax session profit",
      competitor: "Price check + profit auto-relisting",
      winner: "elite",
    },
    {
      feature: "Lifetime Pass Option",
      elite: "No (annual only, €19.90/yr)",
      competitor: "£119.99 Founder Lifetime (first 50)",
      winner: "competitor",
    },
  ],

  faqs: [
    {
      question: "How much does FUTSplash cost compared to Elite FUT SNIPER?",
      answer:
        "FUTSplash charges £9.99/month (~£100 over 10 months), £49.99 for a one-time Season Pass (noted to drop to £34.99 from January 1, 2027), or £119.99 for a Founder Lifetime pass limited to the first 50 buyers. Elite FUT SNIPER costs €19.90/year flat.",
    },
    {
      question: "Does FUTSplash require a credit card for its free trial?",
      answer:
        "Yes. FUTSplash offers a 24-hour free trial that requires entering a payment card upfront and auto-charges if you do not cancel in time. Elite FUT SNIPER's 2-day (48-hour) free trial requires no payment card.",
    },
    {
      question: "Does FUTSplash include features Elite FUT SNIPER lacks?",
      answer:
        "Yes. FUTSplash bundles a club-inventory SBC solver and a Gallery/Set planner inside its Pro tier, neither of which Elite FUT SNIPER includes.",
    },
    {
      question: "Is the £119.99 FUTSplash Founder Lifetime pass worth it?",
      answer:
        "That depends on your time horizon and risk tolerance. £119.99 upfront equals roughly six years of Elite FUT SNIPER's €19.90/year subscription, so lifetime buyers are betting the independent extension keeps updating smoothly across multiple future EA FC releases.",
    },
    {
      question: "Do either FUTSplash or Elite FUT SNIPER ask for my EA password?",
      answer:
        "No. Both run inside your active Chrome Web App session without storing your EA login password. Elite FUT SNIPER installs directly from the Chrome Web Store for automatic updates.",
    },
    {
      question: "Are FUTSplash or Elite FUT SNIPER safe from EA soft-bans?",
      answer:
        "No automated sniping or bidding bot can eliminate EA Terms of Service risk. Elite FUT SNIPER uses Humanization++ to vary timing and mouse paths (no ban reports to date), though soft-bans or account restrictions remain possible whenever actions are automated.",
    },
  ],

  relatedSlugs: [
    { slug: "bakers-bot-vs-elitefutbot", label: "Baker's Bot vs Elite FUT SNIPER" },
    { slug: "fcautobuyer-vs-elitefutbot", label: "FC AutoBuyer vs Elite FUT SNIPER" },
    { slug: "eafcsniper-vs-elitefutbot", label: "EAFC Sniper vs Elite FUT SNIPER" },
  ],

  reviewQuotes: [],
};
