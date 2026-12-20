import { CompetitorData } from "./types";

export const nokaFutData: CompetitorData = {
  slug: "nokafut-vs-elitefutbot",
  competitorName: "NokaFut",
  competitorType: "extension",
  tagline: "Freemium SBC & QoL toolkit (€0 / €34.99 / €16.99/mo) vs €19.90/yr dedicated sniper.",
  summaryPassage:
    "NokaFut (nokafut.com) is a freemium EA FC Web App and iOS companion extension: Free (€0) includes the unlimited NOK-AI SBC Solver and hourly prices, Premium (€5.99/mo or €34.99/yr) adds fast-buy, 20-min price refreshes, and NokaLimbo, and Super Premium starts at €16.99/mo. Elite FUT SNIPER (v1.0.23) is a €19.90/year Chrome Web Store extension focused on sniping, bidding, and FUTBIN/FUTGG badges, without an SBC solver.",
  verdict:
    "Pick NokaFut if you want a generous €0 Free tier with the NOK-AI SBC Solver, NokaCopy, CSV club exports, and iOS companion support—or do not mind paying €34.99/yr (Premium) or €16.99/mo (Super Premium) to bundle SBC solving with NokaLimbo and sniping helpers. Pick Elite FUT SNIPER if you do not need an SBC solver, want automated transfer-market sniping and bidding at €19.90/year (saving €15/yr vs NokaFut Premium), and prefer a clean Chrome Side Panel HUD.",
  publishedDate: "2026-08-01",
  modifiedDate: "2026-12-21",
  lastChecked: "2026-12-21",
  competitorWebsite: "https://nokafut.com/",
  fc27SupportNote:
    "NokaFut actively supports EA FC Web App and iOS companion workflows through tiered extensions. Elite FUT SNIPER updates automatically through the Chrome Web Store for EA FC 27 and FC 26.",

  competitorOverview:
    "NokaFut (`nokafut.com`) blends quality-of-life menu tools, SBC solving, and trading helpers across three clear tiers: Free (€0 forever with unlimited NOK-AI SBC Solver, tax calculators, shortcuts, and hourly price updates), Premium (€5.99/mo or €34.99/yr adding skip-confirmation fast buys, 20-minute bargain price updates, auto-relist, saved filters, and NokaLimbo unassigned storage), and Super Premium (from €16.99/mo for multi-slot automation). It also offers an iOS App Store companion alongside browser billing.",

  competitorPros: [
    "Generous €0 Free forever tier includes the unlimited NOK-AI SBC Solver, CSV club export, and basic UI shortcuts",
    "Premium (€34.99/yr) adds NokaLimbo unassigned storage, NokaCopy solution imports, duplicates-to-SBC, and pack-animation skipping",
    "Offers an official iOS companion app option in addition to desktop browser extensions",
    "Transparent three-tier public pricing page so buyers know exactly what each upgrade unlocks",
  ],
  competitorCons: [
    "Premium annual (€34.99/yr) costs €15.09 more per year than Elite FUT SNIPER (€19.90/yr)",
    "Full higher-tier automation shifts into Super Premium at €16.99/month (~€169.90 across a 10-month FC season)",
    "Feature set spreads across many QoL extras and tiers; desktop market controls inject into the Web App page",
    "NokaFut itself notes EA Terms of Service risks for automated sniping and rapid Web App actions",
  ],
  elitePros: [
    "Underprices NokaFut Premium by €15.09/year (€19.90/yr vs €34.99/yr) and costs ~88% less than 10 months of Super Premium",
    "Includes a 2-day no-card free trial of full sniping and bidding functionality before paying",
    "Displays live FUTBIN and FUTGG price badges directly inside a focused Chrome Side Panel HUD",
    "Unlocks multi-filter and consumables search, auto-bidding, batch 5% tax relisting, and profit logging in one tier",
    "Ships as one unified Chrome Web Store extension (v1.0.23) with automatic updates instead of split Free/Premium/Super tiers",
    "Humanization++ varies click timing and mouse trajectories to help lower detection risk",
  ],
  idealFor: {
    competitor:
      "Players who value the free NOK-AI SBC Solver, CSV club exports, NokaLimbo unassigned pile storage, pack skipping, or iOS App Store companion access.",
    elite:
      "Desktop Chrome traders who skip SBC solvers and want full auto-sniping, auto-bidding, and dual FUTBIN/FUTGG price badges for a single €19.90/year fee.",
  },

  deepDiveSections: [
    {
      heading: "Comparing NokaFut's Three Tiers Against €19.90/Year Flat",
      body: "NokaFut's €0 Free tier is legitimately strong—unlimited NOK-AI SBC solving alone makes it worth bookmarking alongside Paletools. The pricing gap opens once you want faster market automation: Premium costs €5.99/month or €34.99/year (€15.09 above Elite FUT SNIPER), and Super Premium climbs to €16.99/month (€169.90 across a 10-month FC season, ~8.5× Elite's annual rate). Elite puts every market feature under one €19.90/year license.",
    },
    {
      heading: "Where NokaFut Clearly Wins: NOK-AI, NokaLimbo & iOS",
      body: "Be honest about what Elite FUT SNIPER lacks: there is no SBC solver, no CSV club export, no NokaLimbo overflow helper, no pack-animation skipper, and no iOS companion app. NokaFut ships all of those across its Free and Premium tiers, making it a broader club-management toolkit for players who spend as much time in SBC menus as on the transfer market.",
    },
    {
      heading: "Single-Tier Side Panel Focus for Market Traders",
      body: "Traders whose routine is pure transfer-market buying—sniping, auto-bidding, consumables scanning, checking live FUTBIN/FUTGG badges, and batch relisting with 5% EA tax calculation—don't necessarily want tiered upsells between '20-minute prices' and Super Premium slots. Keeping everything inside Chrome's native Side Panel HUD keeps the EA Web App layout readable during long sessions.",
    },
  ],

  pricingTeardown: {
    headline: "Pricing Audit: NokaFut Freemium Ladder vs €19.90/Year All-In",
    subheadline: "Compare Free, Premium (€34.99/yr), and Super Premium (€16.99/mo) against Elite Pro.",
    competitorModel: {
      title: "NokaFut (nokafut.com)",
      price: "€0 Free · €5.99/mo (€34.99/yr) Premium · €16.99+/mo Super Premium",
      hiddenCosts: [
        "10 months of Super Premium totals €169.90+ if you need multi-slot higher automation",
        "Free tier refreshes market prices hourly rather than live on-target badges",
        "Apple App Store subscriptions follow App Store billing policies when used on iOS",
      ],
    },
    eliteModel: {
      title: "Elite FUT SNIPER Pro (v1.0.23)",
      price: "€19.90 / year (2-day free trial, no card)",
      inclusions: [
        "Single all-inclusive tier with auto-sniping, auto-bidding & consumables search",
        "Official Chrome Web Store package with silent automatic updates",
        "Docked Side Panel HUD with live FUTBIN/FUTGG price badges",
        "5% EA tax batch relisting, live session profit ledger & Humanization++ pacing",
      ],
    },
    summary:
      "Use NokaFut Free (€0) if all you want is NOK-AI SBC solving and menu shortcuts. If you are upgrading to paid tiers for market sniping, Elite FUT SNIPER saves €15.09/yr versus Premium and €150/season versus Super Premium.",
  },

  keyStatistics: [
    { label: "NokaFut Free / Premium", value: "€0 / €34.99 yr (€5.99 mo)", source: "nokafut.com" },
    { label: "NokaFut Super Premium", value: "From €16.99 / mo", source: "nokafut.com" },
    { label: "NOK-AI SBC Solver", value: "Included Free (NokaFut)", source: "nokafut.com" },
    { label: "Elite FUT SNIPER", value: "€19.90 / year flat", source: "elitefutbot.com" },
  ],

  citations: [
    { label: "NokaFut Official Site & Pricing", url: "https://nokafut.com/" },
    { label: "Elite FUT SNIPER on Chrome Web Store", url: "https://chromewebstore.google.com/detail/fc27-fut-sniping-bot-elit/mpagdplacbjpamnegeadoababpdijabk" },
    { label: "EA Sports FC Transfer Market Rules", url: "https://help.ea.com/en/help/ea-sports-fc/transfer-market-rules-and-bans/" },
  ],

  comparisonRows: [
    { feature: "Free Forever Tier", elite: "2-day free trial only", competitor: "€0 Free tier (shortcuts + hourly prices)", winner: "competitor" },
    { feature: "AI SBC Solver (NOK-AI)", elite: false, competitor: "Unlimited even on Free tier", winner: "competitor" },
    { feature: "iOS Companion & CSV Export", elite: false, competitor: "App Store app + CSV club export", winner: "competitor" },
    { feature: "Unassigned Limbo / Pack Skip", elite: false, competitor: "NokaLimbo + animation skip (Premium)", winner: "competitor" },
    { feature: "Paid Annual Sniping Price", elite: "€19.90/yr flat", competitor: "€34.99/yr Premium / €16.99+/mo Super", winner: "elite" },
    { feature: "Chrome Web Store Side Panel HUD", elite: "Native docked Side Panel HUD", competitor: "In-page Web App enhancements", winner: "elite" },
    { feature: "Dual FUTBIN & FUTGG Badges", elite: "Inline FUTBIN + FUTGG badges", competitor: "20-min / hourly NokaFut price cache", winner: "elite" },
    { feature: "Auto-Bidding & Consumables Search", elite: "All included in €19.90/yr tier", competitor: "Gated across Premium / Super tiers", winner: "elite" },
    { feature: "Batch Relisting & 5% Tax Calc", elite: "Built-in with live session profit log", competitor: "Auto-relist + tax calculator", winner: "tie" },
    { feature: "EA Terms of Service Risk", elite: "Humanization++ pacing (risk remains)", competitor: "Acknowledge ToS risk on sniping", winner: "tie" },
  ],

  faqs: [
    {
      question: "Does NokaFut really offer a free AI SBC Solver?",
      answer:
        "Yes. NokaFut's €0 Free tier includes its unlimited NOK-AI SBC Solver along with shortcuts, tax calculators, and hourly market prices. Elite FUT SNIPER does not ship an SBC solver.",
    },
    {
      question: "How much more does NokaFut cost than Elite FUT SNIPER?",
      answer:
        "NokaFut Premium costs €5.99/month or €34.99/year—€15.09 more annually than Elite FUT SNIPER (€19.90/year). Super Premium starts at €16.99/month (~€169.90 over 10 months).",
    },
    {
      question: "What is NokaLimbo on NokaFut?",
      answer:
        "NokaLimbo is a Premium feature that lets traders keep buying and storing items even after hitting the standard Web App unassigned-pile limit. Elite FUT SNIPER focuses on active sniping, bidding, and batch relisting without a limbo wrapper.",
    },
    {
      question: "Can I pair NokaFut Free with Elite FUT SNIPER?",
      answer:
        "Some players use free SBC helpers like NokaFut Free (or Paletools) for club challenges and run Elite FUT SNIPER in a clean session purely for market sniping and bidding. Avoid activating overlapping transfer-market shortcuts simultaneously.",
    },
    {
      question: "Does NokaFut work on iPhone?",
      answer:
        "Yes—NokaFut offers an iOS companion app distributed via the Apple App Store. Elite FUT SNIPER is strictly a desktop Google Chrome extension.",
    },
    {
      question: "Is either tool completely ban-proof?",
      answer:
        "No. NokaFut notes EA Terms of Service risks on its site, and the same applies to Elite FUT SNIPER. Elite uses Humanization++ timing and mouse-movement variance to reduce detection risk (no ban reports to date), though no automation eliminates risk.",
    },
  ],

  relatedSlugs: [
    { slug: "paletools-vs-elitefutbot", label: "Paletools vs Elite FUT SNIPER" },
    { slug: "easysbc-vs-elitefutbot", label: "EasySBC vs Elite FUT SNIPER" },
    { slug: "shortfuts-vs-elitefutbot", label: "Shortfuts vs Elite FUT SNIPER" },
  ],

  reviewQuotes: [],
};
