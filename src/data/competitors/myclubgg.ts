import { CompetitorData } from "./types";

export const myclubggData: CompetitorData = {
  slug: "myclubgg-vs-elitefutbot",
  competitorName: "MyClub.gg",
  competitorType: "web-app",
  tagline:
    "MyClub.gg Tracks Total Club Value, Pack History, and AI SBC Solutions Across Web & Mobile. Elite FUT SNIPER Automates Transfer Market Sniping, Bidding, and Relisting.",
  summaryPassage:
    "MyClub.gg (myclub.gg) is an EA FC club-valuation and analytics platform with a free ad-supported tier and ~$16/year Premium (~$2/mo, often with a 30-day trial). It syncs club value, pack history, and AI SBC solutions across Chrome, Firefox, Safari, iOS, and Android—without market automation. Elite FUT SNIPER (€19.90/yr, 2-day free trial) focuses purely on Chrome sniping, bidding, and relisting with no SBC solver.",
  verdict:
    "MyClub.gg and Elite FUT SNIPER solve different problems and pair cleanly together. Choose MyClub.gg if you want a cross-platform club net-worth dashboard, pack history tracking, Evolution pathfinding, and an AI SBC solver with minimal EA Terms of Service risk—all free or around $16/year. Choose Elite FUT SNIPER if you specifically want automated transfer market execution in desktop Chrome: sniping, auto-bidding, consumables filters, live FUTBIN/FUTGG overlays, and 5% tax-aware relisting. Any automated market tool carries risk under EA's terms.",
  publishedDate: "2026-12-21",
  modifiedDate: "2026-12-21",
  lastChecked: "2026-12-21",
  competitorWebsite: "https://myclub.gg",
  fc27SupportNote:
    "MyClub.gg supports EA Sports FC Ultimate Team across web (myclub.gg), Chrome/Firefox/Safari extensions, and iOS/Android mobile apps. Elite FUT SNIPER covers EA FC 27 and FC 26 inside desktop Chromium browsers via Chrome Web Store (v1.0.23).",

  competitorOverview:
    "MyClub.gg (myclub.gg) is a club-tracking, valuation, and squad-planning ecosystem rather than a trading bot. Using a client-side browser extension (no EA password required), it performs a one-click import of players (45+), managers, transfer list items, unassigned cards, consumables, objectives, and evolutions. Its standout dashboards break down total club value by tradeable versus untradeable fodder ratings alongside pack opening history, pack odds, and value statistics. The free forever tier is ad-supported and gates club imports behind earnable credits, while Premium runs roughly $16/year (~$2/month depending on regional app store billing, often with a 30-day free trial) to unlock unlimited imports, transfer-list and unassigned valuation tracking, and an ad-free experience across both MyClub.gg and FUTMind.com.",

  competitorPros: [
    "Affordable ~$16/year Premium tier plus a permanent free tier across Chrome, Firefox, Safari, iOS, and Android",
    "Client-side club import never asks for your EA password and performs no automated market buying (low ToS risk)",
    "Deep club-value dashboard separating tradeable vs. untradeable fodder alongside pack opening history and odds",
    "Includes an AI SBC solver, squad/objectives optimizer, and Evolution pathfinder—jobs Elite FUT SNIPER does not cover",
  ],
  competitorCons: [
    "Cannot snipe cards, place automated bids, or batch-relist transfer list inventory",
    "Free tier shows display ads and meters club imports through earnable credits",
    "No docked Chrome Side Panel trading HUD for live transfer market loops",
    "No automated EA 5% tax-adjusted relisting workflow or per-session sniping P&L ledger",
  ],

  elitePros: [
    "Executes trades directly inside the EA Web App via automated sniping and mass bidding loops",
    "Scans multi-filter setups and consumables listings instead of stopping at read-only club imports",
    "Overlays live FUTBIN and FUTGG reference prices straight onto transfer market cards inside Chrome",
    "Batch-relists won items while deducting EA's 5% transfer tax to calculate real net margin",
    "Tracks running coin profit per active trading session rather than static club net worth",
    "Docks neatly inside Chrome's native Side Panel with zero ads at €19.90/year (2-day card-free trial)",
    "Applies Humanization++ randomized delays and pointer drift across market actions to lower detection risk (no ban reports to date)",
  ],

  idealFor: {
    competitor:
      "Players who want cross-device club net-worth tracking, tradeable/untradeable fodder breakdowns, pack opening analytics, and AI SBC solving without running an autobuyer.",
    elite:
      "Desktop Chrome traders who want to actively grow coin balances through automated sniping, bidding, consumables scanning, and 5% tax-aware relisting.",
  },

  deepDiveSections: [
    {
      heading: "Portfolio Dashboard vs. Active Trading Engine",
      body: "MyClub.gg measures what your club already holds: total player value, fodder stacks by rating, unassigned piles, consumables, and pack return history. Elite FUT SNIPER acts on the live transfer market to acquire underpriced listings, win timed bids, and relist for net profit after EA's 5% tax. If your goal is knowing when to liquidate fodder or which Evolution fits your squad, MyClub.gg is built for that. If your goal is hands-free buying and relisting, only Elite FUT SNIPER automates execution.",
    },
    {
      heading: "Pricing & Platform Reach: ~$16/Year Multi-Platform vs. €19.90/Year Desktop",
      body: "MyClub.gg Premium is slightly cheaper on paper at roughly $16/year (~$2/month regionally, often paired with a 30-day free trial) and reaches far beyond desktop Chrome—covering Firefox, Safari, iOS, Android, and ad-free FUTMind.com browsing. Elite FUT SNIPER costs €19.90/year (2-day card-free trial, cancel anytime, non-refundable) and targets Chromium browsers only because Chrome's Side Panel API powers its docked trading HUD.",
    },
    {
      heading: "Account Risk Profile: Read-Only Sync vs. Market Automation",
      body: "Because MyClub.gg imports club snapshots client-side without touching EA passwords or firing automated market search/buy loops, its exposure to EA transfer market enforcement is substantially lower than any sniping bot. Elite FUT SNIPER automates search and purchase actions on the Web App, which carries inherent risk under EA's Terms of Service. Humanization++ randomizes timing and mouse movement to lower detection risk (no ban reports to date), though no automation tool is risk-free.",
    },
  ],

  communityIssuesAudit: {
    headline: "Key Differences: MyClub.gg vs. Elite FUT SNIPER",
    subheadline: "Comparing club valuation analytics against automated Web App market trading.",
    issues: [
      {
        title: "Read-Only Analytics vs. Market Execution",
        badge: "Core Scope",
        severity: "warning",
        competitorFlaw:
          "MyClub.gg excels at club net-worth tracking, pack history, and AI SBC solving, but cannot snipe, auto-bid, or relist items automatically.",
        eliteSolution:
          "Elite FUT SNIPER does not include an SBC solver or pack-odds tracker; it focuses exclusively on automated sniping, bidding, and tax-aware relisting.",
      },
      {
        title: "Platform Coverage & Ads",
        badge: "Ecosystem",
        severity: "warning",
        competitorFlaw:
          "MyClub.gg's free tier carries ads and uses earnable credits for club imports, though Premium (~$16/yr) removes ads across web, Firefox, Safari, iOS, and Android.",
        eliteSolution:
          "Elite FUT SNIPER runs ad-free inside desktop Chromium (Chrome, Brave, Edge, Opera) with no credit system for €19.90/year.",
      },
      {
        title: "EA Terms of Service Exposure",
        badge: "Risk Profile",
        severity: "warning",
        competitorFlaw:
          "Read-only club imports avoid automated transfer-market buy velocity flags entirely.",
        eliteSolution:
          "Automated sniping and bidding carry EA Terms of Service risk; Humanization++ varies pacing and cursor paths to reduce detection risk without promising immunity.",
      },
    ],
  },

  advertisedFeaturesAudit: {
    headline: "Feature Breakdown: MyClub.gg vs. Elite FUT SNIPER",
    subheadline: "Verified capabilities across both tools as of December 2026.",
    features: [
      {
        advertisedName: "Club Value & Fodder Breakdown",
        competitorReality: "One-click import syncing players (45+), managers, consumables, transfer list, and unassigned value.",
        eliteAdvantage: "No full-club net-worth dashboard; tracks live active-session sniping profit instead.",
      },
      {
        advertisedName: "AI SBC Solver & Evo Pathfinder",
        competitorReality: "Built-in AI SBC solver, squad/objectives optimizer, and Evolution pathfinder.",
        eliteAdvantage: "Not included — MyClub.gg leads outright for club planning and SBCs.",
      },
      {
        advertisedName: "Pack History & Odds Stats",
        competitorReality: "Tracks pack opening history, odds, and pull value statistics across sessions.",
        eliteAdvantage: "Not offered; Elite centers on transfer market execution.",
      },
      {
        advertisedName: "Auto-Sniping & Auto-Bidding",
        competitorReality: "Not supported — MyClub.gg does not automate transfer market buying.",
        eliteAdvantage: "Core Chrome Side Panel engine supporting multi-filter sniping, auto-bidding, and consumables.",
      },
      {
        advertisedName: "Pricing & Trial Terms",
        competitorReality: "Free (ads + credit imports); Premium ~$16/yr (~$2/mo, often 30-day trial).",
        eliteAdvantage: "2-day free trial (no card), then €19.90/year flat (no credits or ads).",
      },
    ],
  },

  pricingTeardown: {
    headline: "Pricing Breakdown: ~$16/Year Analytics vs. €19.90/Year Automation",
    subheadline: "Both sit in the budget tier, yet pay for completely different workflows.",
    competitorModel: {
      title: "MyClub.gg Premium",
      price: "$0 Free · ~$16/year (~$2/mo)",
      hiddenCosts: [
        "Free tier displays ads and gates club imports behind earnable credits",
        "Does not include automated sniping, auto-bidding, or batch relisting at any tier",
      ],
    },
    eliteModel: {
      title: "Elite FUT SNIPER Pro",
      price: "€19.90 / year",
      inclusions: [
        "100% local Chrome Web Store extension (v1.0.23) with automatic updates",
        "Auto-sniping, auto-bidding, and multi-filter/consumables search",
        "Live FUTBIN/FUTGG price badges inside the Web App",
        "Batch relisting with EA 5% tax calc and live session profit tracking",
        "2-day free trial (no card), cancel anytime (non-refundable)",
        "EA FC 27 and EA FC 26 both included",
      ],
    },
    summary:
      "You do not need to pick only one on budget grounds: MyClub.gg's free tier (or ~$16/yr Premium) covers club valuation, pack stats, and SBCs across mobile and web, while Elite FUT SNIPER (€19.90/yr) handles hands-free Chrome market trading.",
  },

  keyStatistics: [
    { label: "MyClub.gg Premium", value: "~$16 / year", source: "myclub.gg" },
    { label: "MyClub.gg Free Tier", value: "Ad-supported + credits", source: "myclub.gg" },
    { label: "Elite Yearly Price", value: "€19.90 / year", source: "elitefutbot.com" },
    { label: "Elite Free Trial", value: "2 days (no card)", source: "elitefutbot.com" },
  ],

  citations: [
    { label: "MyClub.gg Official Site", url: "https://myclub.gg" },
    { label: "Elite FUT SNIPER Chrome Web Store", url: "https://chromewebstore.google.com/detail/fc27-fut-sniping-bot-elit/mpagdplacbjpamnegeadoababpdijabk" },
    { label: "Elite FUT SNIPER 2-Day Free Trial", url: "https://www.elitefutbot.com/fut-sniping-bot-free-trial" },
    { label: "EA Sports FC Transfer Market Rules", url: "https://help.ea.com/en/help/ea-sports-fc/transfer-market-rules-and-bans/" },
  ],

  comparisonRows: [
    { feature: "Club Value & Pack History", elite: "Not included (session P&L only)", competitor: "Full club dashboard & pack odds", winner: "competitor" },
    { feature: "AI SBC Solver & Evo Planner", elite: "Not included", competitor: "Included", winner: "competitor" },
    { feature: "Platform Support", elite: "Desktop Chromium (Chrome Web Store)", competitor: "Web, Chrome, Firefox, Safari, iOS, Android", winner: "competitor" },
    { feature: "Free Forever Access", elite: "2-day free trial only", competitor: "Free tier (ads + credit imports)", winner: "competitor" },
    { feature: "Auto-Sniping & Auto-Bidding", elite: "Docked Chrome Side Panel HUD", competitor: "Not supported", winner: "elite" },
    { feature: "5% Tax Batch Relisting", elite: "Automated with live FUTBIN/FUTGG badges", competitor: "Tracks transfer list value only", winner: "elite" },
    { feature: "Paid Annual Price", elite: "€19.90/year flat (no ads)", competitor: "~$16/year (~$2/mo, ad-free)", winner: "competitor" },
    { feature: "Market Automation Ban Risk", elite: "Carries ToS risk (Humanization++ mitigates)", competitor: "Read-only import (lower risk)", winner: "competitor" },
  ],

  faqs: [
    {
      question: "Is MyClub.gg an EA FC sniping bot or autobuyer?",
      answer:
        "No. MyClub.gg is a club-tracking, valuation, pack-history, and AI SBC platform. It imports your club client-side without asking for your EA password, but it does not automatically snipe, auto-bid, or batch-relist cards on the transfer market.",
    },
    {
      question: "How much does MyClub.gg Premium cost compared to Elite FUT SNIPER?",
      answer:
        "MyClub.gg offers a free ad-supported tier with earnable import credits, and Premium costs roughly $16/year (about $2/month regionally, often with a 30-day free trial) including ad-free FUTMind.com access. Elite FUT SNIPER costs €19.90/year flat with a 2-day card-free trial and focuses exclusively on automated trading.",
    },
    {
      question: "Can I use MyClub.gg on iPhone, Android, or Safari?",
      answer:
        "Yes. MyClub.gg runs across web, Chrome, Firefox, Safari, iOS, and Android. Elite FUT SNIPER is a desktop Chromium Chrome Web Store extension (Chrome, Brave, Edge, Opera) built around Chrome's docked Side Panel API.",
    },
    {
      question: "Does Elite FUT SNIPER track pack history or solve SBCs like MyClub.gg?",
      answer:
        "No. Elite FUT SNIPER does not include pack-opening analytics, a full-club fodder dashboard, or an SBC solver. It focuses strictly on live sniping, bidding, consumables filters, FUTBIN/FUTGG price badges, and 5% tax-aware relisting.",
    },
    {
      question: "Can I run MyClub.gg and Elite FUT SNIPER together?",
      answer:
        "Yes. Many players use MyClub.gg to track club worth, fodder stacks, pack odds, and SBC options while running Elite FUT SNIPER on desktop Chrome to execute transfer market trades.",
    },
    {
      question: "Why does MyClub.gg carry lower EA ban risk than a sniping extension?",
      answer:
        "MyClub.gg performs read-only club imports without dispatching automated market search or purchase requests. Any autobuyer—including Elite FUT SNIPER—carries risk under EA's Terms of Service. Elite uses Humanization++ to vary timing and cursor movement (no ban reports to date), though no automation tool is guaranteed risk-free.",
    },
  ],

  relatedSlugs: [
    { slug: "easysbc-vs-elitefutbot", label: "EasySBC vs Elite FUT SNIPER" },
    { slug: "futgg-vs-elitefutbot", label: "FUT.GG vs Elite FUT SNIPER" },
    { slug: "paletools-vs-elitefutbot", label: "PaleTools vs Elite FUT SNIPER" },
  ],

  reviewQuotes: [],
};
