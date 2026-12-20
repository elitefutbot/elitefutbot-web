import { CompetitorData } from "./types";

export const futMakerData: CompetitorData = {
  slug: "futmaker-vs-elitefutbot",
  competitorName: "FUTMaker",
  competitorType: "desktop-app",
  tagline: "Budget RUB-priced Windows bot (20k-coin trial) vs cross-OS Chrome extension.",
  summaryPassage:
    "FUTMaker (futmaker.com) is a primarily Russian-language Windows transfer bot with PlayStation, Xbox, and PC market support, automated captcha solving, Telegram alerts, and a free trial lasting until you earn 20,000 coins. Paid licenses start near 468 RUB (~$5), though filter packs (~780 RUB) and VIP support (~111 RUB) are add-ons. Elite FUT SNIPER costs €19.90/year on Chrome.",
  verdict:
    "Pick FUTMaker if you run Windows, read Russian comfortably, want to pay minimal RUB fees (plus optional filter packs), prefer a coin-capped 20k trial over a 48-hour clock, or want Telegram updates and captcha solving. Pick Elite FUT SNIPER if you want English-first Chrome Web Store delivery on Mac, Windows, Linux, or ChromeOS, bundled features with no add-on lists, and a clean Side Panel HUD for €19.90/year.",
  publishedDate: "2026-08-01",
  modifiedDate: "2026-12-21",
  lastChecked: "2026-12-21",
  competitorWebsite: "https://futmaker.com",
  fc27SupportNote:
    "FUTMaker targets EA FC Ultimate Team accounts on PC, PlayStation, and Xbox via Windows desktop software. Elite FUT SNIPER v1.0.23 supports both EA FC 27 and FC 26 inside Chrome.",

  competitorOverview:
    "FUTMaker (futmaker.com) stands out for its ultra-low Russian-ruble pricing and outcome-based trial: you can run the Windows program free until your club earns its first 20,000 coins. It supports PC, PlayStation, and Xbox transfer markets and offers auto player/price selection, auto-relisting, automated captcha solving, Telegram progress notifications, and referral perks (including a 30% affiliate share). Paid access is modular: base bot licenses start around 468 RUB (~$5), while VIP support (~111 RUB) and pre-made filter subscriptions (~780 RUB) are priced separately.",

  competitorPros: [
    "Unique profit-capped trial runs until you actually earn 20,000 coins",
    "Very low starting ruble pricing (~468 RUB base license, though FX & fees vary)",
    "Includes Telegram progress alerts and automatic captcha solving",
    "Offers automatic player/price selection for hands-off starters",
    "Supports earning free time via referrals and promotions",
  ],
  competitorCons: [
    "Windows executable only—cannot run natively on macOS, Linux, or ChromeOS",
    "Primarily Russian-language ecosystem, payment rails, and documentation",
    "Key extras like curated filter lists (~780 RUB) and VIP support (~111 RUB) are separate add-ons",
    "Ruble exchange rates and international payment gateway availability can complicate non-Russian buyers",
    "Programmatic captcha bypass carries extra EA behavioral-flag exposure",
  ],

  elitePros: [
    "Zero payment-rail friction for European and global buyers using standard €19.90/year checkout",
    "One-click Chrome Web Store installation works identically on Mac, Windows, Linux, and ChromeOS",
    "Docked Chrome Side Panel HUD keeps live FUTBIN/FUTGG price badges, filters, and profit tracking in one view",
    "Includes consumables search, auto-bidding, and EA 5% tax batch relisting with zero paid add-ons",
    "Time-based 2-day free trial lets you test high-volume trading without stopping at 20,000 coins",
    "Humanization++ varies timing and mouse curves to lower detection risk (no ban reports to date; automation carries EA ToS risk)",
  ],

  idealFor: {
    competitor:
      "Russian-speaking Windows traders seeking low ruble pricing, Telegram notifications, and a 20,000-coin starter trial.",
    elite:
      "International desktop Chrome users (including macOS/Linux) who prefer Chrome Web Store convenience and one flat euro license.",
  },

  deepDiveSections: [
    {
      heading: "20,000-Coin Trial vs 48-Hour Unlimited Trial",
      body:
        "FUTMaker's outcome-based trial is clever for beginners: if your schedule is busy, it waits until the bot genuinely nets 20,000 coins before prompting you to buy. Conversely, an active trader can blow past 20,000 coins in a single afternoon promo. Elite FUT SNIPER's 48-hour clock has no coin ceiling—you can stress-test sniping, auto-bidding, consumables searches, and batch relisting as heavily as you want over two full days with no card.",
    },
    {
      heading: "Modular RUB Pricing vs Single All-In Euro License",
      body:
        "FUTMaker's ~468 RUB (~$5) base license is one of the cheapest paid Windows bots online. Once you bundle optional EA FC filter lists (~780 RUB) and VIP support (~111 RUB), total monthly spend reaches ~1,359 RUB (roughly ~$14–$15/month depending on FX), which over a full season quickly passes Elite FUT SNIPER's flat €19.90/year. Always verify live FX conversion and payment-method fees before checking out.",
    },
    {
      heading: "Language, OS & Captcha Handling Trade-Offs",
      body:
        "Although futmaker.com offers partial English toggles, its community, payment processors, and primary guides remain heavily Russian, and the app runs exclusively on Windows PCs. It also relies on automated captcha solving. Elite FUT SNIPER installs cleanly via Google's Chrome Web Store across every major desktop OS, documents everything in 11 localized site languages with English-first core guides, and avoids programmatic captcha bypass.",
    },
  ],

  pricingTeardown: {
    headline: "Modular RUB Add-Ons vs €19.90/Year Flat",
    subheadline:
      "Ruble figures fluctuate with FX rates and payment processor fees; check futmaker.com for current checkout totals.",
    competitorModel: {
      title: "FUTMaker (futmaker.com)",
      price: "~468 RUB base + optional add-ons",
      hiddenCosts: [
        "Filter lists (~780 RUB) and VIP support (~111 RUB) billed separately",
        "Russian payment rails / FX conversion fees for global buyers",
        "Windows PC only (no native macOS or Chromebook)",
      ],
    },
    eliteModel: {
      title: "Elite FUT SNIPER Pro",
      price: "€19.90/year (2-day free trial, no card)",
      inclusions: [
        "Auto-sniping, auto-bidding, and consumables search",
        "Live FUTBIN/FUTGG price badges & 5% tax batch relisting",
        "Chrome Web Store v1.0.23 install across Mac, Win, Linux, ChromeOS",
        "Live session profit tracking in a docked Chrome Side Panel",
      ],
    },
    summary:
      "FUTMaker is hard to beat on tiny single-month ruble budgets for Russian Windows users; Elite FUT SNIPER is simpler and cheaper over a full year globally.",
  },

  keyStatistics: [
    { label: "FUTMaker Free Trial", value: "Up to 20,000 coins earned", source: "futmaker.com" },
    { label: "FUTMaker Base License", value: "From ~468 RUB (~$5)", source: "futmaker.com" },
    { label: "FUTMaker Filter Add-On", value: "From ~780 RUB", source: "futmaker.com" },
    { label: "Elite FUT SNIPER Pro", value: "€19.90/year (48h trial)", source: "elitefutbot.com" },
  ],

  citations: [
    { label: "FUTMaker Official Website", url: "https://futmaker.com" },
    {
      label: "Elite FUT SNIPER Chrome Web Store",
      url: "https://chromewebstore.google.com/detail/fc27-fut-sniping-bot-elit/mpagdplacbjpamnegeadoababpdijabk",
    },
    { label: "Compare EA FC Sniping Bots", url: "https://www.elitefutbot.com/tools/comparison-guide" },
    { label: "EA 5% Tax Calculator", url: "https://www.elitefutbot.com/tools/tax-calculator" },
  ],

  relatedSlugs: [
    { slug: "futeasy-vs-elitefutbot", label: "FUT Easy vs Elite FUT SNIPER" },
    { slug: "futcoinharvester-vs-elitefutbot", label: "FUT Coin Harvester vs Elite FUT SNIPER" },
    { slug: "futsniper-vs-elitefutbot", label: "FUT Sniper vs Elite FUT SNIPER" },
  ],

  comparisonRows: [
    { feature: "No-Time-Limit Outcome Trial", elite: "48h time-based (no coin cap)", competitor: "Free until 20,000 coins earned", winner: "competitor" },
    { feature: "Automated Captcha Solving", elite: false, competitor: "Yes (built-in)", winner: "competitor" },
    { feature: "Telegram Alerts", elite: false, competitor: "Yes", winner: "competitor" },
    { feature: "Lowest Entry Base Price", elite: "€19.90/year flat", competitor: "~468 RUB (~$5) base license", winner: "competitor" },
    { feature: "macOS / Linux / ChromeOS Support", elite: true, competitor: "Windows desktop only", winner: "elite" },
    { feature: "Chrome Web Store Auto-Updates", elite: true, competitor: "Manual desktop download", winner: "elite" },
    { feature: "Global Euro Checkout & English UX", elite: true, competitor: "RUB-first / mainly Russian", winner: "elite" },
    { feature: "All-In Without Filter Add-On Fees", elite: "€19.90/yr flat", competitor: "Filters (~780 RUB) sold separately", winner: "elite" },
    { feature: "Docked Side Panel + FUTBIN/FUTGG Badges", elite: true, competitor: "Desktop app dashboard", winner: "elite" },
  ],

  faqs: [
    {
      question: "How does FUTMaker's 20,000-coin free trial work?",
      answer:
        "You can test FUTMaker for free on Windows until the bot earns 20,000 coins on your club. Elite FUT SNIPER instead runs a 2-day (48-hour) trial with no coin cap and no credit card required.",
    },
    {
      question: "How much does FUTMaker actually cost with add-ons?",
      answer:
        "FUTMaker lists base licenses starting around 468 RUB (~$5), VIP support around 111 RUB, and curated EA FC filter lists around 780 RUB. Exact USD/EUR equivalents shift with FX rates and payment gateway fees.",
    },
    {
      question: "Does FUTMaker work on macOS?",
      answer:
        "No—FUTMaker is a Windows desktop application. Elite FUT SNIPER runs inside Google Chrome on macOS, Windows, Linux, and ChromeOS via the Chrome Web Store.",
    },
    {
      question: "Is automated captcha solving recommended?",
      answer:
        "Programmatic captcha bypass can keep an unattended bot running, but it adds behavioral signals under EA's monitoring. Elite FUT SNIPER avoids automated captcha solving and instead uses Humanization++ pacing (still carrying risk under EA's terms).",
    },
    {
      question: "Does FUTMaker support non-Russian payment methods?",
      answer:
        "Availability depends on third-party payment processors supported by futmaker.com at checkout. Elite FUT SNIPER uses standard €19.90/year global billing.",
    },
  ],

  reviewQuotes: [],
};
