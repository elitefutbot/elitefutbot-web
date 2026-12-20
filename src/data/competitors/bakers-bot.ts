import { CompetitorData } from "./types";

export const bakersBotData: CompetitorData = {
  slug: "bakers-bot-vs-elitefutbot",
  competitorName: "Baker's Bot",
  competitorType: "extension",
  tagline:
    "Baker's Bot Is £25.50/365 Days (+£9.99/mo Pro) with a Live SBC Solver and No Trial. Elite FUT SNIPER Is €19.90/Year on the Chrome Web Store with a 2-Day Free Trial.",
  summaryPassage:
    "Baker's Bot (bakers-bot.com) is a Chrome extension for the EA FC 27 Web App priced at £25.50 for a 365-day base licence (carrying into the next FC), with an optional £9.99/month Pro add-on and no free trial. It includes a live SBC Solver, Autopilot, Gallery Solver, Filter Finder, Pack Opener, and Club Insights. Elite FUT SNIPER is €19.90/year all-in on the Chrome Web Store with a free 2-day trial, native Chrome Side Panel HUD, auto-sniping, auto-bidding, and 5% tax-aware relisting. Elite's AI SBC Solver is still in beta.",
  verdict:
    "Choose Baker's Bot if you want a live SBC Solver, Pack Opener, and Gallery Solver today and do not mind paying £25.50/year plus £9.99/month for Pro with no trial. Choose Elite FUT SNIPER if you want one flat €19.90/year Chrome Web Store extension with a native Side Panel HUD, auto-bidding, 5% tax-aware relisting, and a free 2-day trial before paying. Any automation tool carries risk under EA's terms.",
  publishedDate: "2026-08-01",
  modifiedDate: "2026-12-21",
  fc27SupportNote:
    "Both tools target the EA FC 27 Web App as Chrome extensions. Baker's Bot states its £25.50 365-day licence carries into the next FC release; Elite FUT SNIPER covers both EA FC 27 and FC 26 under one €19.90/year license.",

  competitorOverview:
    "Baker's Bot (bakers-bot.com) is a Chrome extension for the EA FC Ultimate Team Web App. Its site advertises a Sniping Bot, Autopilot, a live SBC Solver (which uses players already in your club, buys missing players automatically, and submits in 1 click), Gallery Solver, Filter Finder, Pack Opener, Club Insights, and 5% tax calculation. Pricing is £25.50 one-time via Stripe for a 365-day licence that carries into the next FC, plus an optional £9.99/month Pro add-on. Baker's Bot does not offer a free trial.",

  competitorPros: [
    "Live SBC Solver included — uses club players, auto-buys missing cards, and submits in 1 click",
    "Extra club tools such as Gallery Solver, Filter Finder, Pack Opener, and Club Insights",
    "One-time £25.50 payment for 365 days via Stripe that carries into the next FC release",
    "Runs as a Chrome extension alongside the EA FC Web App",
  ],
  competitorCons: [
    "No free trial before paying £25.50 upfront",
    "Optional Pro tier adds £9.99/month on top of the base 365-day licence",
    "Full annual cost with Pro reaches ~£145/year (£25.50 + 12 × £9.99)",
  ],

  elitePros: [
    "Lower flat price: €19.90/year with all shipped features included and no monthly Pro add-on",
    "Free 2-day trial with all shipped features and no credit card required",
    "Direct 1-click install from the Chrome Web Store with automatic updates",
    "100% local in-browser Chrome Side Panel HUD leaving the Web App canvas unobstructed",
    "No EA password sharing — runs directly inside your own browser session",
    "Built-in auto-sniping, auto-bidding, multi-filter & consumables search, and batch relisting with EA 5% tax math",
    "Live FUTBIN and FUTGG price reference badges directly in the Web App",
    "Humanization++ mode with cubic Bézier mouse curves and Gaussian intervals — built to reduce detection risk (all automation carries risk)",
  ],
  idealFor: {
    competitor:
      "Traders who specifically need a live 1-click SBC Solver, Gallery Solver, or Pack Opener today and are comfortable paying £25.50 upfront (plus £9.99/month if they want Pro) without a trial.",
    elite:
      "Traders who want a lower flat yearly price (€19.90/year), a Chrome Web Store install, a native Side Panel HUD, auto-bidding, 5% tax-aware relisting, and a free 2-day trial to test before buying.",
  },

  communityIssuesAudit: {
    headline: "Where Baker's Bot and Elite FUT SNIPER Differ",
    subheadline:
      "A side-by-side look at pricing, SBC solving, trials, and day-to-day workflow based on live product pages.",
    issues: [
      {
        title: "Total Annual Cost",
        badge: "Pricing",
        severity: "warning",
        competitorFlaw:
          "Baker's Bot charges £25.50 for a 365-day base licence via Stripe, plus an optional £9.99/month Pro add-on (up to £145.38/year if kept active all year).",
        eliteSolution:
          "Elite FUT SNIPER costs a flat €19.90/year with all shipped features included and no separate Pro subscription.",
      },
      {
        title: "SBC Solver Availability",
        badge: "Features",
        severity: "warning",
        competitorFlaw:
          "Baker's Bot ships a live SBC Solver today (alongside Gallery Solver and Pack Opener), using club players and buying missing cards automatically.",
        eliteSolution:
          "Elite FUT SNIPER's AI SBC Solver is currently in beta and not live yet. Today it focuses on sniping, auto-bidding, multi-filter search, and tax-aware relisting.",
      },
      {
        title: "Testing Before You Pay",
        badge: "Free Trial",
        severity: "warning",
        competitorFlaw:
          "Baker's Bot does not offer a free trial before purchasing the £25.50 licence.",
        eliteSolution:
          "Elite FUT SNIPER gives every new account a free 2-day trial with no credit card required so you can test it on your own setup first.",
      },
    ],
  },

  advertisedFeaturesAudit: {
    headline: "Feature Comparison: Baker's Bot vs Elite FUT SNIPER",
    subheadline: "What each extension advertises today, checked side by side.",
    features: [
      {
        advertisedName: "Sniping & Autopilot",
        competitorReality: "Includes a Sniping Bot and Autopilot mode for automated buying on the Web App.",
        eliteAdvantage:
          "Sub-20ms local browser sniping, multi-filter & consumables search, and built-in auto-bidding.",
      },
      {
        advertisedName: "SBC Solver & Club Tools",
        competitorReality:
          "Live SBC Solver (scans club, auto-buys missing cards, 1-click submit), Gallery Solver, Filter Finder, Pack Opener, and Club Insights.",
        eliteAdvantage:
          "AI SBC Solver is still in beta (not live yet). Baker's Bot leads on live SBC & club utilities today.",
      },
      {
        advertisedName: "5% EA Tax & Relisting",
        competitorReality: "Advertises 5% EA transfer tax handling inside the extension.",
        eliteAdvantage:
          "Automated relisting with 5% EA tax deduction, live FUTBIN/FUTGG price badges, and net session profit tracking.",
      },
      {
        advertisedName: "Interface & Install",
        competitorReality: "Chrome extension installed for the EA FC 27 Web App.",
        eliteAdvantage:
          "Direct 1-click install from the Chrome Web Store with a docked native Chrome Side Panel HUD.",
      },
      {
        advertisedName: "Pricing & Free Trial",
        competitorReality: "£25.50 for 365 days (one-time Stripe) + optional £9.99/mo Pro add-on. No free trial.",
        eliteAdvantage: "€19.90/year all shipped features included, with a free 2-day trial and no card required.",
      },
    ],
  },

  pricingTeardown: {
    headline: "Pricing: £25.50/yr (+£9.99/mo Pro) vs €19.90/yr All-In",
    subheadline:
      "Compare the base licence and optional Pro add-on cost across a full EA FC season.",
    competitorModel: {
      title: "Baker's Bot",
      price: "£25.50 / 365 days (+£9.99/mo Pro)",
      hiddenCosts: [
        "No free trial before paying £25.50 upfront",
        "Optional Pro add-on costs £9.99/month (~£119.88 extra over 12 months)",
      ],
    },
    eliteModel: {
      title: "Elite FUT SNIPER",
      price: "€19.90 / year (all shipped features)",
      inclusions: [
        "Direct Chrome Web Store install with automatic updates",
        "Auto-sniping, auto-bidding, and multi-filter/consumables search",
        "Automatic relisting with EA's 5% tax built in",
        "Live FUTBIN/FUTGG price badges and session profit tracking",
        "Free 2-day trial, no credit card needed (all sales are final)",
        "Covers EA FC 26 and FC 27 in one yearly license",
      ],
    },
    summary:
      "On base price alone, Elite FUT SNIPER (€19.90/year) is cheaper than Baker's Bot (£25.50/365 days) and includes a 2-day free trial. If you want Baker's Bot's Pro tier all year, the gap widens significantly — though Baker's Bot does include a live SBC Solver today.",
  },

  keyStatistics: [
    { label: "Baker's Bot base", value: "£25.50 / 365d", source: "bakers-bot.com" },
    { label: "Baker's Bot Pro add-on", value: "+£9.99 / mo", source: "bakers-bot.com" },
    { label: "Elite yearly price", value: "€19.90 / year", source: "elitefutbot.com" },
    { label: "Elite free trial", value: "2 days (no card)", source: "elitefutbot.com" },
  ],

  citations: [
    { label: "Baker's Bot official site", url: "https://bakers-bot.com/" },
    { label: "Compare all 54 FUT tools", url: "https://www.elitefutbot.com/tools/comparison-guide" },
    { label: "Elite FUT SNIPER 2-day free trial", url: "https://www.elitefutbot.com/fut-sniping-bot-free-trial" },
    { label: "Chrome Web Store install guide", url: "https://www.elitefutbot.com/install" },
  ],

  comparisonRows: [
    {
      feature: "Base yearly price",
      elite: "€19.90/year (all shipped features)",
      competitor: "£25.50/365 days (+£9.99/mo Pro)",
      winner: "elite",
    },
    {
      feature: "Free trial",
      elite: "2 days, no card required",
      competitor: "None",
      winner: "elite",
    },
    {
      feature: "Live SBC Solver",
      elite: "In beta (not live yet)",
      competitor: "Live (auto-buys missing cards, 1-click submit)",
      winner: "competitor",
    },
    {
      feature: "Pack Opener & Gallery Solver",
      elite: "Not included",
      competitor: "Included (plus Filter Finder & Club Insights)",
      winner: "competitor",
    },
    {
      feature: "Install & interface",
      elite: "Chrome Web Store + Side Panel HUD",
      competitor: "Chrome extension",
      winner: "elite",
    },
    {
      feature: "Runs in Chrome (local session)",
      elite: "Yes (no EA password sharing)",
      competitor: "Yes (browser extension)",
      winner: "tie",
    },
    {
      feature: "EA FC 27 support",
      elite: "FC 27 & FC 26 included",
      competitor: "FC 27 (carries into next FC)",
      winner: "tie",
    },
    {
      feature: "5% EA tax calculation & auto-list",
      elite: "Built-in with live FUTBIN/FUTGG prices",
      competitor: "Built-in 5% tax calculation",
      winner: "tie",
    },
  ],

  faqs: [
    {
      question: "How much does Baker's Bot cost compared to Elite FUT SNIPER?",
      answer:
        "Baker's Bot charges £25.50 one-time via Stripe for a 365-day licence (which carries into the next FC release), plus an optional £9.99/month Pro add-on. Elite FUT SNIPER costs a flat €19.90/year with all shipped features included and no Pro add-on.",
    },
    {
      question: "Does Baker's Bot have a free trial?",
      answer:
        "No, Baker's Bot does not offer a free trial. Elite FUT SNIPER includes a free 2-day trial with all shipped features and no credit card required, so you can test it before paying.",
    },
    {
      question: "Does Baker's Bot have a live SBC Solver?",
      answer:
        "Yes. Baker's Bot advertises a live SBC Solver that uses players in your club, buys missing players automatically, and submits in 1 click, plus a Gallery Solver, Filter Finder, Pack Opener, and Club Insights. Elite FUT SNIPER's AI SBC Solver is still in beta and is not live yet.",
    },
    {
      question: "How do you install Elite FUT SNIPER?",
      answer:
        "Elite FUT SNIPER installs directly from the Chrome Web Store in one click and updates automatically inside Chrome, Brave, Edge, or Opera. See our 2-minute setup guide at elitefutbot.com/install.",
    },
    {
      question: "What happened to fifasnipebot.com?",
      answer:
        "The domain fifasnipebot.com redirects to bakers-bot.com. We cover what changed on our dedicated fifasnipebot.com comparison page.",
    },
    {
      question: "Is using Baker's Bot or Elite FUT SNIPER completely ban-proof?",
      answer:
        "No. Any transfer market automation tool can go against EA's terms and put your account at risk of soft-bans or restrictions. Elite FUT SNIPER runs locally in Chrome and uses Humanization++ (varying timing and mouse paths) to reduce risk with Humanization++ risk-reduction pacing, but no tool can guarantee you will never be restricted.",
    },
  ],

  reviewQuotes: [],
};
