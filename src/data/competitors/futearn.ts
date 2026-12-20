import { CompetitorData } from "./types";

export const futEarnData: CompetitorData = {
  slug: "futearn-vs-elitefutbot",
  competitorName: "FUTEarn",
  competitorType: "cloud",
  tagline: "Managed mobile-friendly cloud trader (50% cut) vs self-directed desktop extension.",
  summaryPassage:
    "FUTEarn (futearn.com) offers hands-free EA FC 27 cloud trading managed from phone or browser, charging zero subscription fee while taking 50% of generated coin profits across PlayStation, Xbox, and PC (no Nintendo Switch). Elite FUT SNIPER (v1.0.23) is a local Chrome extension with zero commission, full filter/bid control, and a €19.90/year flat fee.",
  verdict:
    "If you want zero upfront spend and prefer checking a mobile-friendly cloud dashboard instead of configuring filters on a laptop—and don't mind giving up half your trading profits or linking your club remotely—FUTEarn fits that niche. If you want full ownership of your filters, zero EA login sharing, auto-bidding, and 100% of every coin earned, Elite FUT SNIPER at €19.90/year is the stronger long-term setup.",
  publishedDate: "2026-08-01",
  modifiedDate: "2026-12-21",
  lastChecked: "2026-12-21",
  competitorWebsite: "https://futearn.com",
  fc27SupportNote:
    "FUTEarn markets EA Sports FC 27 support for PlayStation, Xbox, and PC (excluding Switch). Elite FUT SNIPER v1.0.23 supports both EA FC 27 and FC 26 Web Apps in desktop Chrome.",

  competitorOverview:
    "FUTEarn (futearn.com) markets itself as a completely free, automated 24/7 cloud trader for EA Sports FC 27 Ultimate Team. Users link their PlayStation, Xbox, or PC club (Nintendo Switch is excluded) and monitor progress from a web or mobile dashboard while FUTEarn handles buying and selling automatically. Its monetization is a straight 50% profit share—there is no monthly plan, but half of net earnings go to the service. Its landing page does not detail manual bidding rules, SBC tools, or custom consumables filters.",

  competitorPros: [
    "Manageable from a smartphone browser with no desktop PC required",
    "Zero upfront card charge or recurring subscription invoice",
    "Automated 24/7 buying and selling on PlayStation, Xbox, and PC",
    "Minimal configuration—designed for players who prefer hands-off dashboards",
  ],
  competitorCons: [
    "50% profit cut eats half of every coin gained across the season",
    "Requires linking your Ultimate Team account directly to an external cloud platform",
    "Does not advertise custom auto-bidding, consumables search, or batch relisting controls",
    "Nintendo Switch accounts are explicitly unsupported",
    "Limited granular transparency compared to configuring your own local Web App filters",
  ],

  elitePros: [
    "Retains 100% of generated coins—no 50% clawback on successful flips",
    "Operates locally inside your Chrome session without uploading EA credentials",
    "Transparent desktop control: configure custom player/consumables filters and auto-bidding live",
    "Built-in FUTBIN and FUTGG price badges help judge margins before pulling the trigger",
    "Automated batch relisting applies EA's 5% transfer tax math and logs session profit live",
    "Single €19.90/year license after a 2-day free trial, with Humanization++ pacing (all automation still carries risk under EA's terms)",
  ],

  idealFor: {
    competitor:
      "Console players who only use a phone, want zero setup friction, and accept splitting profits 50/50.",
    elite:
      "Active traders who enjoy setting their own filters, keeping their EA login private, and retaining every coin earned.",
  },

  deepDiveSections: [
    {
      heading: "Where the 50% Commission Hurts Most",
      body:
        "During an early-game starter week with 40k coins, giving up 20k feels tiny. During Team of the Year or promo lightning rounds, a 2-million-coin trading stretch hands 1,000,000 coins straight over to FUTEarn. With Elite FUT SNIPER, your fee stays frozen at €19.90 for 365 days whether your club flips fodder for 500 coins a card or snipes high-tier icons.",
    },
    {
      heading: "Mobile-Dashboard Convenience vs Hands-On Trading Toolkit",
      body:
        "FUTEarn wins strictly if you refuse to touch a laptop: managing a cloud trader from a phone while away from home is genuinely convenient. On the flip side, its public site leaves out power-user tools like consumables targeting, custom auto-bidding rules, live FUTBIN/FUTGG price badges, and batch tax-aware relisting. Elite FUT SNIPER puts all of those in Chrome's docked Side Panel so you actually learn and control what your account buys.",
    },
    {
      heading: "Account Linking vs Local Browser Execution",
      body:
        "Linking a PlayStation, Xbox, or PC club to any third-party cloud service means granting external servers access to your Ultimate Team session and trading from remote infrastructure. That creates both credential-security exposure and IP-mismatch questions. Running Elite FUT SNIPER locally inside Google Chrome keeps authentication entirely between you and EA's Web App—though remember no automation method guarantees zero risk under EA's terms.",
    },
  ],

  pricingTeardown: {
    headline: "Cost Model: Half Your Coins vs One Fixed Annual Price",
    subheadline:
      "Compare what you actually give up over a busy promo month.",
    competitorModel: {
      title: "FUTEarn (futearn.com)",
      price: "$0 subscription · 50% commission on profits",
      hiddenCosts: [
        "Every 200k profit costs you 100k coins in service share",
        "Account must be connected to external cloud servers",
        "No Switch support and no advertised bidding/relist suite",
      ],
    },
    eliteModel: {
      title: "Elite FUT SNIPER Pro",
      price: "€19.90/year (cancel anytime, non-refundable)",
      inclusions: [
        "100% of trading profits stay in your Ultimate Team balance",
        "2-day no-card free trial before annual billing starts",
        "Auto-sniping, auto-bidding, consumables search, 5% tax relisting",
        "Docked Chrome Side Panel HUD for EA FC 27 and FC 26",
      ],
    },
    summary:
      "FUTEarn is cheaper only if you earn practically nothing or refuse to use a desktop browser. Profitable clubs keep far more coins on a flat €19.90/year tool.",
  },

  keyStatistics: [
    { label: "FUTEarn Revenue Share", value: "50% of bot profits", source: "futearn.com" },
    { label: "FUTEarn Console Support", value: "PS, Xbox, PC (no Switch)", source: "futearn.com" },
    { label: "Elite FUT SNIPER Pro", value: "€19.90/year (0% cut)", source: "elitefutbot.com" },
    { label: "Account Control", value: "Cloud Link vs Local Chrome", source: "Architecture" },
  ],

  citations: [
    { label: "FUTEarn Official Website", url: "https://futearn.com" },
    {
      label: "Elite FUT SNIPER Chrome Web Store",
      url: "https://chromewebstore.google.com/detail/fc27-fut-sniping-bot-elit/mpagdplacbjpamnegeadoababpdijabk",
    },
    { label: "Free 2-Day Trial Guide", url: "https://www.elitefutbot.com/fut-sniping-bot-free-trial" },
    { label: "EA 5% Tax Break-Even Calculator", url: "https://www.elitefutbot.com/tools/tax-calculator" },
  ],

  relatedSlugs: [
    { slug: "futcloud-vs-elitefutbot", label: "FUTCLOUD vs Elite FUT SNIPER" },
    { slug: "futfun-vs-elitefutbot", label: "FutFun vs Elite FUT SNIPER" },
    { slug: "futmania-vs-elitefutbot", label: "FUTMania vs Elite FUT SNIPER" },
  ],

  comparisonRows: [
    { feature: "Mobile Dashboard Management", elite: "Desktop Chrome only", competitor: "Web & mobile dashboard", winner: "competitor" },
    { feature: "Upfront Subscription Cost", elite: "€19.90/year (after 2-day trial)", competitor: "$0 upfront", winner: "competitor" },
    { feature: "PC Required to Stay On", elite: "Yes (Chrome open)", competitor: "No (runs in cloud)", winner: "competitor" },
    { feature: "Coins Kept by Trader", elite: "100% (no profit split)", competitor: "50% (half goes to FUTEarn)", winner: "elite" },
    { feature: "EA Login Kept Strictly Local", elite: true, competitor: "Linked to remote cloud service", winner: "elite" },
    { feature: "Auto-Bidding & Consumables Search", elite: true, competitor: "Not advertised on homepage", winner: "elite" },
    { feature: "Live FUTBIN / FUTGG Price Badges", elite: true, competitor: "Not available", winner: "elite" },
    { feature: "Batch Relist w/ EA 5% Tax Calc", elite: true, competitor: "Not detailed on homepage", winner: "elite" },
    { feature: "Live Session Profit HUD", elite: "Docked Chrome Side Panel", competitor: "Cloud summary panel", winner: "tie" },
  ],

  faqs: [
    {
      question: "How does FUTEarn make money if there is no subscription?",
      answer:
        "FUTEarn takes 50% of the net trading profits its cloud bot earns on your club. There is no upfront charge, but you split every successful coin gain evenly.",
    },
    {
      question: "Does FUTEarn support Nintendo Switch?",
      answer:
        "No. FUTEarn states support for PlayStation, Xbox, and PC Ultimate Team accounts only, excluding Nintendo Switch.",
    },
    {
      question: "Which tool gives me more control over specific player and consumables filters?",
      answer:
        "Elite FUT SNIPER puts multi-filter player and consumables search, auto-bidding, FUTBIN/FUTGG price badges, and 5% tax batch relisting directly inside Chrome's Side Panel HUD. FUTEarn focuses on hands-off cloud automation.",
    },
    {
      question: "Does FUTEarn require sharing EA account access?",
      answer:
        "Yes—you connect your FUT account to FUTEarn's cloud infrastructure so it can trade 24/7 while you are offline. Elite FUT SNIPER runs strictly inside your own open Chrome session and never asks for your EA password.",
    },
    {
      question: "How safe is automated trading on either platform?",
      answer:
        "Any automated EA Web App tool carries risk under EA's Terms of Service. Elite FUT SNIPER's Humanization++ varies request timing and mouse movement to reduce detection risk (with no ban reports to date), while keeping execution on your home connection.",
    },
  ],

  reviewQuotes: [],
};
