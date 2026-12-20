import { CompetitorData } from "./types";

export const futGgData: CompetitorData = {
  slug: "futgg-vs-elitefutbot",
  competitorName: "FUT.GG",
  competitorType: "database",
  tagline: "Free player database & GG Club companion vs automated trading extension.",
  summaryPassage:
    "FUT.GG (fut.gg) is a free EA SPORTS FC Ultimate Team database, Squad Builder, Evolutions/Evo Lab tracker, AI SBC solution hub, and GG Club sync platform with iOS and Android apps—it does not offer an autobuyer or sniping bot. Elite FUT SNIPER (€19.90/year) automates transfer-market sniping, bidding, and relisting while showing live FUTGG and FUTBIN price badges.",
  verdict:
    "FUT.GG is not a competitor to Elite FUT SNIPER—it is an essential free research site you should keep open alongside almost any Ultimate Team setup. Use FUT.GG for card stats, Evolution paths, SBC solutions, market trends, and GG Club syncing without breaking EA's rules. Add Elite FUT SNIPER (€19.90/year, 2-day free trial) only if you specifically want automated sniping, auto-bidding, and EA 5%-tax batch relisting inside Chrome.",
  publishedDate: "2026-08-01",
  modifiedDate: "2026-12-21",
  lastChecked: "2026-12-21",
  competitorWebsite: "https://www.fut.gg",
  fc27SupportNote:
    "FUT.GG covers EA SPORTS FC 27 Ultimate Team on web, iOS, and Android. Elite FUT SNIPER v1.0.23 supports both EA FC 27 and FC 26 Web Apps and surfaces live FUTGG/FUTBIN price badges.",

  competitorOverview:
    "FUT.GG (fut.gg) is one of the primary free reference platforms in Ultimate Team, offering instant transfer-market price charts, momentum trackers, comprehensive player stats, an Evolutions and Evo Lab planner, Squad Builder, SBC solution hubs, and GG Club account syncing via verification code (no EA password shared). It also provides native iOS and Android apps. By policy, FUT.GG does not offer, promote, or bundle autobuyers, mass-bidding bots, or automated sniping extensions.",

  competitorPros: [
    "Core database, Squad Builder, Evo Lab, and SBC solution hub are free to use",
    "Native iOS and Android apps make checking cards and Evos effortless on mobile",
    "GG Club syncs squads, player stats, and Evolutions without asking for your EA password",
    "No automation ban risk—it is a pure reference/community platform rather than a bot",
    "Rich price-momentum charts and evolution upgrade previews for planning squads",
  ],
  competitorCons: [
    "Does not automate sniping, auto-buying, auto-bidding, or relisting",
    "Manual Web App searching is required to capitalize on price dips you spot on FUT.GG",
    "Does not track live per-session sniping profit after EA's 5% transfer tax inside the Web App",
  ],

  elitePros: [
    "Acts on market data instead of only displaying it—automates sniping, auto-bidding, and consumables search",
    "Pulls live FUTGG and FUTBIN price badges straight into Chrome's docked Side Panel HUD",
    "Batch-relists acquired cards automatically with EA's 5% tax already factored in",
    "Logs live session profit so you see exact net coin gains per run",
    "Covers both EA FC 27 and FC 26 with a 2-day free trial and €19.90/year flat Pro plan",
    "Humanization++ varies timing and mouse movement to reduce detection risk (no ban reports to date; automation carries risk unlike pure databases)",
  ],

  idealFor: {
    competitor:
      "Every Ultimate Team player looking for free card stats, Evolution paths, SBC solutions, price charts, and zero-risk club syncing.",
    elite:
      "Desktop Chrome traders who already use FUT.GG for research and want automated execution for sniping, bidding, and relisting.",
  },

  deepDiveSections: [
    {
      heading: "Research Site vs Execution Tool: Use Them Together",
      body:
        "FUT.GG answers 'which cards are moving, what Evo fits my winger, and what is the cheapest SBC squad?'—and does it for free. Elite FUT SNIPER answers 'scan my filters, win the underpriced card, relist above the 5% tax line, and log profit.' In fact, Elite FUT SNIPER embeds live FUTGG and FUTBIN price badges directly inside its Side Panel HUD so you can keep researching on FUT.GG while automating execution inside Chrome.",
    },
    {
      heading: "Terms-of-Service Risk: Zero-Risk Reference vs Market Automation",
      body:
        "There is a major compliance difference worth stating plainly: browsing FUT.GG, building squads, and syncing GG Club via verification code involve zero transfer-market automation and carry no EA botting risk. Any autobuyer—including Elite FUT SNIPER—automates actions on the Web App and therefore carries risk under EA's User Agreement. Elite mitigates detection patterns with local Chrome execution and Humanization++ timing/mouse variation, never promising zero risk.",
    },
    {
      heading: "Pricing & Platform Reach",
      body:
        "Because FUT.GG's core platform is free across web, iOS, and Android, there is no reason to choose between it and a paid extension purely on price. You keep FUT.GG for free regardless; the €19.90/year question applies solely to whether you want to add desktop Chrome sniping, auto-bidding, and batch relisting on top of your research workflow.",
    },
  ],

  pricingTeardown: {
    headline: "Free Research Hub vs Optional €19.90/Year Trading Bot",
    subheadline:
      "FUT.GG costs nothing to keep in your browser bookmarks; Elite is a paid execution add-on.",
    competitorModel: {
      title: "FUT.GG (fut.gg)",
      price: "Free core database & apps",
      hiddenCosts: [
        "Does not provide automated buying, bidding, or relisting",
        "Traders must execute market searches manually on the Web App",
      ],
    },
    eliteModel: {
      title: "Elite FUT SNIPER Pro",
      price: "€19.90/year (2-day free trial, no card)",
      inclusions: [
        "Auto-sniping, auto-bidding, and multi-filter consumables search",
        "Live FUTGG and FUTBIN price badges inside Chrome Side Panel",
        "Batch relisting with EA 5% tax math & session profit tracking",
        "EA FC 27 and FC 26 Web App support via Chrome Web Store",
      ],
    },
    summary:
      "This is not an either/or purchase—keep FUT.GG for free data and add Elite FUT SNIPER only if you want automated trading.",
  },

  keyStatistics: [
    { label: "FUT.GG Core Access", value: "Free (Web, iOS, Android)", source: "fut.gg" },
    { label: "FUT.GG Autobuyer", value: "None (by policy)", source: "fut.gg" },
    { label: "Elite FUT SNIPER Badges", value: "Live FUTGG & FUTBIN", source: "v1.0.23" },
    { label: "Elite FUT SNIPER Pro", value: "€19.90/year (2-day trial)", source: "elitefutbot.com" },
  ],

  citations: [
    { label: "FUT.GG Official Platform", url: "https://www.fut.gg" },
    {
      label: "Elite FUT SNIPER Chrome Web Store",
      url: "https://chromewebstore.google.com/detail/fc27-fut-sniping-bot-elit/mpagdplacbjpamnegeadoababpdijabk",
    },
    { label: "EA 5% Tax Break-Even Calculator", url: "https://www.elitefutbot.com/tools/tax-calculator" },
    { label: "Compare All EA FC Bots", url: "https://www.elitefutbot.com/tools/comparison-guide" },
  ],

  relatedSlugs: [
    { slug: "easysbc-vs-elitefutbot", label: "EasySBC vs Elite FUT SNIPER" },
    { slug: "futgenie-vs-elitefutbot", label: "FUTGenie vs Elite FUT SNIPER" },
    { slug: "paletools-vs-elitefutbot", label: "Paletools vs Elite FUT SNIPER" },
  ],

  comparisonRows: [
    { feature: "Core Price", elite: "€19.90/year (2-day free trial)", competitor: "Free", winner: "competitor" },
    { feature: "Player Database, Evo Lab & Stats", elite: "Price badges only (FUTGG/FUTBIN)", competitor: "Full database & Squad Builder", winner: "competitor" },
    { feature: "AI SBC Solutions Hub", elite: false, competitor: "Yes (solution guides & hub)", winner: "competitor" },
    { feature: "iOS & Android Mobile Apps", elite: false, competitor: "Yes (App Store & Google Play)", winner: "competitor" },
    { feature: "EA Automation Ban Risk", elite: "Carries risk (Humanization++ reduces)", competitor: "None (reference site only)", winner: "competitor" },
    { feature: "Automated Sniping & Auto-Bidding", elite: true, competitor: false, winner: "elite" },
    { feature: "Consumables Search Automation", elite: true, competitor: false, winner: "elite" },
    { feature: "Batch Relisting w/ EA 5% Tax Calc", elite: true, competitor: false, winner: "elite" },
    { feature: "Live Session Profit Tracker", elite: true, competitor: false, winner: "elite" },
  ],

  faqs: [
    {
      question: "Does FUT.GG have an autobuyer or sniping bot?",
      answer:
        "No. FUT.GG is strictly a free database, Squad Builder, Evolutions tracker, SBC solution site, and GG Club sync companion. It does not offer or endorse automated trading bots.",
    },
    {
      question: "Does Elite FUT SNIPER show FUT.GG prices?",
      answer:
        "Yes. Elite FUT SNIPER v1.0.23 displays live FUTGG and FUTBIN price badges inside Chrome's docked Side Panel HUD alongside its auto-sniping, bidding, and EA 5% tax relisting controls.",
    },
    {
      question: "Is GG Club safe to connect to my EA FC account?",
      answer:
        "GG Club syncs squad/stat data through verification codes rather than asking for your EA login password, and because it does not automate market buying or selling, it avoids transfer-market botting risk.",
    },
    {
      question: "Should I replace FUT.GG with Elite FUT SNIPER?",
      answer:
        "No—use both if you trade actively. Keep FUT.GG open for free stats, Evos, SBC solutions, and market trends, and use Elite FUT SNIPER only when you want automated market execution.",
    },
    {
      question: "How much does Elite FUT SNIPER cost if I already use FUT.GG?",
      answer:
        "Elite FUT SNIPER has a 2-day free trial (no card required) and costs €19.90/year for Pro (cancel anytime, non-refundable). FUT.GG's core site remains free.",
    },
  ],

  reviewQuotes: [],
};
