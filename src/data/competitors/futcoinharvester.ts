import { CompetitorData } from "./types";

export const futCoinHarvesterData: CompetitorData = {
  slug: "futcoinharvester-vs-elitefutbot",
  competitorName: "FUT Coin Harvester",
  competitorType: "desktop-app",
  tagline: "Proxy-ready Windows multi-account bot (Harv Solver) vs Chrome Web Store extension.",
  summaryPassage:
    "FUT Coin Harvester (futcoinharvester.com) is a machine-bound Windows desktop bot priced by account capacity—for example, its Farmer plan covers up to 5 accounts around €10.99/month—with optional proxies (~€0.75/proxy/mo), Harv SBC Solver add-ons, scheduling, and Discord/Telegram alerts. Elite FUT SNIPER is a local Chrome extension at €19.90/year for solo clubs.",
  verdict:
    "Pick FUT Coin Harvester if you run a Windows PC or Windows VPS to manage multiple accounts simultaneously with per-account schedules, proxies, Telegram/Discord notifications, and Harv SBC automation. Pick Elite FUT SNIPER if you trade one personal club on any desktop OS (macOS, Windows, Linux, ChromeOS) and want a clean Chrome Web Store extension with zero VPS, proxy, or add-on costs for €19.90/year.",
  publishedDate: "2026-08-01",
  modifiedDate: "2026-12-21",
  lastChecked: "2026-12-21",
  competitorWebsite: "https://futcoinharvester.com",
  fc27SupportNote:
    "FUT Coin Harvester operates against PlayStation, Xbox, and PC Web App markets on Windows. Elite FUT SNIPER v1.0.23 supports both EA FC 27 and FC 26 inside Chrome.",

  competitorOverview:
    "FUT Coin Harvester (futcoinharvester.com) is built as a Windows desktop trading workstation (commonly hosted on a Windows VPS for 24/7 uptime). Licenses scale by concurrent account slots and duration—its entry Farmer tier (up to 5 accounts for 1 month) has been listed around €10.99, bound to a single machine. Core capabilities include sniping, bidding, margin-based auto-selling, randomized schedules, Discord/Telegram alerts, statistics, proxy slots (~€0.75/proxy/month extra), and SBC automation via Harv Solver (add-on requests may carry separate charges).",

  competitorPros: [
    "Scales to 5+ accounts per license with independent schedules and proxy assignment",
    "Includes SBC automation via Harv Solver—Elite FUT SNIPER offers no SBC solver",
    "Optional Discord and Telegram alerts keep you updated away from your desk",
    "Runs cleanly on a headless Windows VPS for round-the-clock unattended uptime",
    "Supports PlayStation, Xbox, and PC Ultimate Team markets",
  ],
  competitorCons: [
    "Windows only—no native macOS, Linux, or Chromebook support",
    "Licenses bind to a single computer rather than following you across devices",
    "Monthly capacity pricing plus optional proxies (~€0.75/proxy), VPS hosting, and Harv Solver credits add up",
    "No simple no-card Chrome Web Store 2-day trial advertised on its homepage",
    "Steeper setup overhead (proxies, VPS, machine binding) than a single personal extension",
  ],

  elitePros: [
    "All-in-one €19.90/year flat price—cheaper than two months of Farmer (€10.99/mo) with zero proxy or solver add-ons",
    "Installs in one click from the Chrome Web Store on macOS, Windows, Linux, and ChromeOS",
    "Not tied to one hardware ID or Windows VPS—run Chrome on your main laptop whenever you want",
    "Docked Chrome Side Panel HUD shows live FUTBIN/FUTGG price badges and session profit instantly",
    "Includes auto-sniping, auto-bidding, consumables search, and EA 5% tax batch relisting out of the box",
    "Spreads local requests with Humanization++ cadence randomization instead of VPS multi-account proxy tables (no ban reports to date; automation carries EA ToS risk)",
  ],

  idealFor: {
    competitor:
      "Power users running multiple EA accounts 24/7 on a Windows PC or rented VPS with proxies and Telegram/Discord alerts.",
    elite:
      "Solo Ultimate Team traders who want zero add-on billing, cross-OS Chrome convenience, and €19.90/year predictability.",
  },

  deepDiveSections: [
    {
      heading: "Add-On Math: Base License vs Proxies, VPS & Harv Solver",
      body:
        "Even a modest 5-account Farmer license around €10.99/month reaches ~€131.88 across 12 months before extras. Add 5 proxies at ~€0.75/month (€45/year), a budget Windows VPS (€60–€120/year if you want PC-off uptime), and paid Harv Solver requests for heavy SBC cycles, and annual overhead easily passes €230+. Elite FUT SNIPER strips out infrastructure completely: €19.90/year inside your existing desktop Chrome browser covers every shipped feature.",
    },
    {
      heading: "Single-Machine Binding vs Chrome Portability",
      body:
        "FUT Coin Harvester locks each license to a single PC or VPS, fitting operators who leave one dedicated Windows box humming all day. If you switch between a home desktop and a MacBook—or prefer not to maintain a Windows VM—a Chrome Web Store extension travels naturally with your browser profile and updates automatically.",
    },
    {
      heading: "Alerts & Harv Solver: Genuine Harvester Extras",
      body:
        "If you value away-from-keyboard Telegram/Discord ping alerts and automated SBC submission through Harv Solver, FUT Coin Harvester genuinely offers tooling Elite FUT SNIPER skips. Elite stays strictly focused on live Web App trading—auto-sniping, auto-bidding, consumables search, FUTBIN/FUTGG badges, 5% tax batch relisting, and session profit logging—with a 2-day no-card trial so you can verify everything first.",
    },
  ],

  pricingTeardown: {
    headline: "Total Ownership Cost: Capacity + Add-Ons vs €19.90/Year",
    subheadline:
      "FUT Coin Harvester scales with accounts and optional modules; confirm live brackets on its site.",
    competitorModel: {
      title: "FUT Coin Harvester",
      price: "Capacity-based (e.g., Farmer 5-acc ~€10.99/mo)",
      hiddenCosts: [
        "12 months at ~€10.99/mo totals ~€131.88 before extras",
        "Proxies (~€0.75/proxy/mo), VPS hosting, and Harv Solver credits can add extra cost",
        "License bound to a single Windows machine",
      ],
    },
    eliteModel: {
      title: "Elite FUT SNIPER Pro",
      price: "€19.90/year (2-day free trial, no card)",
      inclusions: [
        "No proxy fees, no VPS rental, no paid solver credits",
        "Auto-sniping, auto-bidding, consumables search, 5% tax relisting",
        "Live FUTBIN/FUTGG price badges & Side Panel profit tracker",
        "EA FC 27 and FC 26 Web App support via Chrome Web Store",
      ],
    },
    summary:
      "Multi-account VPS operators get value from Harvester's capacity scaling. Solo traders keep well over €100/year with Elite FUT SNIPER.",
  },

  keyStatistics: [
    { label: "Harvester Entry Example", value: "~€10.99/mo (Farmer, 5 acc)", source: "futcoinharvester.com" },
    { label: "Optional Proxies", value: "~€0.75/proxy/month", source: "futcoinharvester.com" },
    { label: "Elite FUT SNIPER Pro", value: "€19.90/year all-in", source: "elitefutbot.com" },
    { label: "Platform", value: "Windows (Harvester) · Desktop Chrome (Elite)", source: "Vendor sites" },
  ],

  citations: [
    { label: "FUT Coin Harvester Website", url: "https://futcoinharvester.com" },
    {
      label: "Elite FUT SNIPER Chrome Web Store",
      url: "https://chromewebstore.google.com/detail/fc27-fut-sniping-bot-elit/mpagdplacbjpamnegeadoababpdijabk",
    },
    { label: "Compare EA FC Bots", url: "https://www.elitefutbot.com/tools/comparison-guide" },
    { label: "Install Guide (Chrome Web Store)", url: "https://www.elitefutbot.com/install" },
  ],

  relatedSlugs: [
    { slug: "futhunter-vs-elitefutbot", label: "FUT Hunter vs Elite FUT SNIPER" },
    { slug: "futlocker-vs-elitefutbot", label: "FUT Locker vs Elite FUT SNIPER" },
    { slug: "futmaker-vs-elitefutbot", label: "FUTMaker vs Elite FUT SNIPER" },
  ],

  comparisonRows: [
    { feature: "Multi-Account Capacity + Proxies", elite: "Solo club focus", competitor: "5+ accounts w/ optional proxies", winner: "competitor" },
    { feature: "SBC Automation (Harv Solver)", elite: false, competitor: "Yes (extra solver fees may apply)", winner: "competitor" },
    { feature: "Discord / Telegram Push Alerts", elite: false, competitor: "Yes (optional)", winner: "competitor" },
    { feature: "Windows VPS Unattended Hosting", elite: "Needs desktop Chrome open", competitor: "Built for Windows PC / VPS", winner: "competitor" },
    { feature: "Annual Cost (Solo Club)", elite: "€19.90/year flat", competitor: "~€131.88/yr (Farmer ex.) + add-ons", winner: "elite" },
    { feature: "macOS / Linux / ChromeOS Support", elite: true, competitor: "Windows only", winner: "elite" },
    { feature: "Free Trial Before Paying", elite: "2 days (no card)", competitor: "No free trial shown on homepage", winner: "elite" },
    { feature: "Chrome Web Store Auto-Updates", elite: true, competitor: "Standalone desktop installer", winner: "elite" },
    { feature: "Sniping, Bidding & Tax Relisting", elite: true, competitor: true, winner: "tie" },
  ],

  faqs: [
    {
      question: "How much does FUT Coin Harvester cost per month?",
      answer:
        "Pricing scales with account slots and license duration—its Farmer tier (up to 5 accounts for 1 month) has been listed around €10.99. Optional proxies (~€0.75/proxy/month), VPS hosting, and Harv SBC Solver requests can cost extra.",
    },
    {
      question: "Does FUT Coin Harvester work on Mac?",
      answer:
        "No—it is a Windows application locked to a single machine, typically run on a Windows PC or VPS. Elite FUT SNIPER runs natively in Chrome on macOS, Windows, Linux, and ChromeOS.",
    },
    {
      question: "What is Harv Solver?",
      answer:
        "Harv Solver is FUT Coin Harvester's SBC automation add-on for completing Squad Building Challenges. Elite FUT SNIPER does not include an SBC solver.",
    },
    {
      question: "Do I need proxies for Elite FUT SNIPER?",
      answer:
        "No. Because Elite FUT SNIPER is designed for your personal club inside your own desktop Chrome session, you run on your regular home connection with zero proxy fees.",
    },
    {
      question: "Are either tool immune to EA market bans?",
      answer:
        "No third-party automation tool can eliminate risk under EA's User Agreement. Elite FUT SNIPER uses Humanization++ timing and mouse variation to reduce detection risk (no ban reports to date).",
    },
  ],

  reviewQuotes: [],
};
