import { CompetitorData } from "./types";

export const ravenData: CompetitorData = {
  slug: "raven-vs-elitefutbot",
  competitorName: "Raven for FIFA",
  competitorType: "userscript",
  tagline: "GitHub Tampermonkey sniping & SBC script vs maintained Chrome Web Store extension.",
  summaryPassage:
    "Raven for FIFA (XTUFE/raven-for-fifa) is a free, open-source Tampermonkey script bundling auto-buy, bidding, FUTBIN pricing, and repeat SBC solving for the Web App. Elite FUT SNIPER (v1.0.23) is a €19.90/year Chrome Web Store extension offering a docked Side Panel HUD, multi-filter sniping, FUTBIN/FUTGG badges, and 5% tax-aware relisting, with no SBC solver.",
  verdict:
    "Pick Raven for FIFA if you enjoy tinkering with free GitHub userscripts, want built-in FUTBIN/club SBC solving and repeat-SBC utilities at zero cost, and are comfortable pasting raven.js updates into Tampermonkey yourself. Pick Elite FUT SNIPER if you want one-click Chrome Web Store installation, automatic FC 27 and FC 26 updates, a clean Side Panel HUD with live session profit tracking, and ongoing support for €19.90/year.",
  publishedDate: "2026-08-01",
  modifiedDate: "2026-12-21",
  lastChecked: "2026-12-21",
  competitorWebsite: "https://github.com/XTUFE/raven-for-fifa",
  fc27SupportNote:
    "Raven for FIFA originated as a FIFA-era GitHub userscript (`raven.js`) that requires manual updates in Tampermonkey whenever EA changes Web App markup for FC 27. Elite FUT SNIPER delivers managed updates through the Chrome Web Store.",

  competitorOverview:
    "XTUFE/raven-for-fifa is an open-source Ultimate Team automation script hosted on GitHub and executed via Tampermonkey in Google Chrome. Its documented feature list is surprisingly broad for a free script: auto-buy, auto-sell, bidding, multi-rarity and ID filtering, player exclusion lists, FUTBIN pricing lookups, saved filters, and an integrated FUTBIN/club SBC solver with repeat-SBC loops. Its trade-offs are manual setup, page-level injection, and reliance on volunteer repository upkeep.",

  competitorPros: [
    "Free open-source GitHub script (`raven.js`) with readable client-side JavaScript",
    "Documents integrated FUTBIN SBC solving, club SBC solving, and repeatable SBC crafting tools",
    "Supports custom filter save/load, player exclusion lists, and search by player or rarity ID",
    "Cross-platform console/PC club access through the EA Web App without paid subscriptions",
  ],
  competitorCons: [
    "Requires manual setup: install Tampermonkey, copy `raven.js` into a new script, and save updates manually",
    "Injects controls into the live Web App page rather than isolating its UI in a Chrome Side Panel",
    "FIFA-era open-source repository carries maintenance and patch-lag risk as EA evolves FC 27",
    "Carries explicit EA Terms of Service ban/suspension disclaimers with no commercial support desk",
  ],
  elitePros: [
    "Packaged as an official Chrome Web Store extension with automatic updates — zero copying or pasting `.js` files",
    "Runs inside Chrome's docked Side Panel HUD so transfer screens stay readable and uncluttered",
    "Shows live FUTBIN and FUTGG price badges directly alongside active trading targets",
    "Automates batch relisting with EA 5% tax calculations and logs session-level net profit",
    "Combines auto-sniping, auto-bidding, and consumables search under one flat €19.90/year plan",
    "Includes a 2-day free trial (no card) and Humanization++ timing/mouse-movement variation",
  ],
  idealFor: {
    competitor:
      "Technically minded traders who want a free, inspectable GitHub script with repeat-SBC tooling and are willing to manage Tampermonkey installs manually.",
    elite:
      "Players who prefer a maintained Chrome Web Store extension with automatic updates, FUTBIN/FUTGG price badges, and zero script editing.",
  },

  deepDiveSections: [
    {
      heading: "Honest Look at Raven's Documented Feature Set",
      body: "Older comparisons frequently dismissed Raven as a bare-bones single-filter script. Checking the live XTUFE/raven-for-fifa README shows it actually documents multi-rarity filtering, exclusion lists, search-by-ID, FUTBIN price evaluation, and even a club plus FUTBIN SBC solver with repeatable crafting modes. Where it falls short is not ambition on paper—it is distribution, UI ergonomics, and ongoing maintenance guarantees compared with a commercially maintained store extension.",
    },
    {
      heading: "Manual `raven.js` Management vs Chrome Web Store Delivery",
      body: "Installing Raven requires adding Tampermonkey, opening a new script editor, pasting the `raven.js` source code, and repeating the check whenever EA adjusts Web App requests or HTML containers. Elite FUT SNIPER eliminates that friction: one click on the Chrome Web Store installs v1.0.23 and pushes compatibility updates automatically for both FC 27 and FC 26.",
    },
    {
      heading: "SBC Automation vs Transfer-Market Focus",
      body: "Because Elite FUT SNIPER does not include an SBC solver, traders who specifically want repeatable SBC crafting (such as Player Picks or upgrades) will see real value in Raven's documented SBC helpers—or in free QoL companions like Paletools. Elite FUT SNIPER stays narrower and sharper around transfer-market execution, live FUTBIN/FUTGG badges, 5% tax-aware batch relisting, and session profit tracking.",
    },
  ],

  pricingTeardown: {
    headline: "Pricing Audit: Free `raven.js` Script vs €19.90/Year Extension",
    subheadline: "Comparing €0 DIY upkeep against a managed annual Chrome Web Store license.",
    competitorModel: {
      title: "Raven for FIFA (GitHub Userscript)",
      price: "Free (Open-source GitHub repo)",
      hiddenCosts: [
        "Manual Tampermonkey installation and script re-pasting after updates",
        "Potential downtime if EA Web App changes outpace volunteer repository commits",
        "No official troubleshooting support or refund-backed product roadmap",
      ],
    },
    eliteModel: {
      title: "Elite FUT SNIPER Pro (v1.0.23)",
      price: "€19.90 / year (2-day free trial, no card)",
      inclusions: [
        "Direct Chrome Web Store installation with silent auto-updates",
        "Docked Side Panel HUD keeping native Web App controls unobstructed",
        "Auto-sniping, auto-bidding, multi-filter and consumables search",
        "Live FUTBIN/FUTGG badges, 5% tax-aware batch relisting, and profit ledger",
        "Humanization++ randomized timing/cursor controls (cancel anytime, non-refundable)",
      ],
    },
    summary:
      "Raven costs nothing up front and offers broad documented features including SBC tools. Elite FUT SNIPER trades €19.90/year for automatic Chrome Web Store updates, a dedicated Side Panel UI, and active FC 27/FC 26 maintenance.",
  },

  keyStatistics: [
    { label: "Raven Cost", value: "Free (GitHub)", source: "XTUFE/raven-for-fifa" },
    { label: "Elite FUT SNIPER Cost", value: "€19.90/yr (2-day trial)", source: "Chrome Web Store / Pricing" },
    { label: "Repeat SBC Solver", value: "Documented in Raven", source: "GitHub README" },
    { label: "Update Channel", value: "Manual paste vs Web Store", source: "Verified Dec 2026" },
  ],

  citations: [
    { label: "Raven for FIFA GitHub Repository", url: "https://github.com/XTUFE/raven-for-fifa" },
    { label: "Elite FUT SNIPER on Chrome Web Store", url: "https://chromewebstore.google.com/detail/fc27-fut-sniping-bot-elit/mpagdplacbjpamnegeadoababpdijabk" },
    { label: "EA Sports FC Transfer Market Rules", url: "https://help.ea.com/en/help/ea-sports-fc/transfer-market-rules-and-bans/" },
  ],

  comparisonRows: [
    { feature: "License Cost", elite: "2-day free trial, €19.90/yr Pro", competitor: "Free open-source script", winner: "competitor" },
    { feature: "Open-Source Inspection", elite: "Closed-source extension", competitor: "Public `raven.js` on GitHub", winner: "competitor" },
    { feature: "SBC Solver / Repeat SBCs", elite: false, competitor: "FUTBIN & club solver documented", winner: "competitor" },
    { feature: "Installation & Updates", elite: "1-click Chrome Web Store (auto-updates)", competitor: "Manual Tampermonkey paste & updates", winner: "elite" },
    { feature: "UI Placement", elite: "Docked Chrome Side Panel HUD", competitor: "Injected into Web App DOM", winner: "elite" },
    { feature: "Price Badge Sources", elite: "FUTBIN & FUTGG inline badges", competitor: "FUTBIN integration", winner: "elite" },
    { feature: "Batch Relisting & Tax Calc", elite: "Built-in 5% EA tax & profit tracker", competitor: "Auto-sell based on FUTBIN rules", winner: "elite" },
    { feature: "Auto-Sniping & Auto-Bidding", elite: "Included with consumables search", competitor: "Included in script", winner: "tie" },
    { feature: "Humanization & Risk Note", elite: "Humanization++ timing & cursor variance (risk remains)", competitor: "Safe sniping mode (ToS risk disclaimer)", winner: "elite" },
    { feature: "FC 27 Ongoing Maintenance", elite: "Active commercial release (v1.0.23)", competitor: "Volunteer FIFA-era repo cadence", winner: "elite" },
  ],

  faqs: [
    {
      question: "What is Raven for FIFA (`XTUFE/raven-for-fifa`)?",
      answer:
        "It is a free, open-source Tampermonkey userscript on GitHub for automating Ultimate Team Web App tasks including sniping, bidding, FUTBIN price checks, custom filter saving, and repeatable SBC solving.",
    },
    {
      question: "Does Raven for FIFA actually have an SBC solver?",
      answer:
        "Yes. The repository README documents both a FUTBIN SBC solver and a club-based solver, plus repeatable crafting SBC support. Elite FUT SNIPER does not include an SBC solver.",
    },
    {
      question: "How hard is Raven to install compared to Elite FUT SNIPER?",
      answer:
        "Raven requires installing Tampermonkey in Chrome, creating a new userscript, and pasting the `raven.js` code from GitHub. Elite FUT SNIPER installs directly from the Chrome Web Store in one click with automatic updates.",
    },
    {
      question: "Is Raven safe to use on an EA FC 27 account?",
      answer:
        "Like all automated Web App tools—including Elite FUT SNIPER—Raven carries risk under EA's Terms of Service, which its repository notes in a disclaimer. Elite uses Humanization++ to vary timing and mouse movement (no ban reports to date), though no tool eliminates ban risk.",
    },
    {
      question: "Why pay €19.90/year for Elite FUT SNIPER instead of using free Raven?",
      answer:
        "You pay for automatic Chrome Web Store updates, active FC 27/FC 26 maintenance, a cleaner docked Side Panel HUD, live FUTBIN/FUTGG price badges, and built-in 5% tax-aware batch relisting with session profit tracking—without touching Tampermonkey.",
    },
    {
      question: "Can Raven run on PlayStation or Xbox clubs?",
      answer:
        "Yes. Because both Raven and Elite FUT SNIPER operate through the EA Ultimate Team Web App in a desktop browser, they support PlayStation, Xbox, and PC clubs whose Web App transfer market is unlocked.",
    },
  ],

  relatedSlugs: [
    { slug: "magicbuyer-vs-elitefutbot", label: "MagicBuyer-UT vs Elite FUT SNIPER" },
    { slug: "paletools-vs-elitefutbot", label: "Paletools vs Elite FUT SNIPER" },
    { slug: "futultimatesniper-vs-elitefutbot", label: "FUT Ultimate Sniper vs Elite FUT SNIPER" },
  ],

  reviewQuotes: [],
};
