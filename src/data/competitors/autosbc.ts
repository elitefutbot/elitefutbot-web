import { CompetitorData } from "./types";

export const autosbcData: CompetitorData = {
  slug: "autosbc-vs-elitefutbot",
  competitorName: "AutoSBC",
  competitorType: "extension",
  tagline:
    "AutoSBC Solves SBCs for Free on Chrome & Firefox (+ Paid AutoSBC+ Userscript). Elite FUT SNIPER Automates Sniping, Bidding & Tax-Aware Relisting.",
  summaryPassage:
    "AutoSBC (autosbc.app) is a free, unlimited EA FC Web App SBC solver for Chrome and Firefox with an Evolution workshop and duplicate recycling, plus a paid AutoSBC+ Tampermonkey userscript for queued solves and direct pack opening. It does not snipe or auto-bid. Elite FUT SNIPER (€19.90/year, 2-day free trial) automates transfer-market trading with no SBC solver.",
  verdict:
    "AutoSBC and Elite FUT SNIPER handle opposite halves of the Ultimate Team grind and work well side by side. Keep AutoSBC for free, unlimited SBC solving, duplicate recycling, and Evolution previews—since Elite FUT SNIPER does not include an SBC solver. Add Elite FUT SNIPER (€19.90/year, 2-day card-free trial) only if you want automated transfer-market sniping, auto-bidding, consumables scanning, and EA 5% tax-aware batch relisting inside Chrome's docked Side Panel.",
  publishedDate: "2026-12-21",
  modifiedDate: "2026-12-21",
  lastChecked: "2026-12-21",
  competitorWebsite: "https://autosbc.app",
  fc27SupportNote:
    "AutoSBC actively supports the EA FC Web App across Chrome Web Store, Firefox Add-ons, and a Tampermonkey userscript for AutoSBC+. Elite FUT SNIPER v1.0.23 supports both EA FC 27 and FC 26 Web Apps from the Chrome Web Store.",

  competitorOverview:
    "AutoSBC (autosbc.app) is a focused, client-side SBC automation extension available free and unlimited on both Google Chrome and Firefox with no account required. It builds squads using your untradeable, common, and rare club cards (lowest-rated first), falls back to concept players when your club is short, recycles duplicates into Upgrade SBCs in one click, and includes an Evolution workshop for previewing evo paths and chains. Players who want queued SBC automation, animation-bypassing pack opening, club storage browsing, and player locking can upgrade to AutoSBC+, which is distributed separately as a Tampermonkey userscript authenticated through Discord—exact fiat pricing varies by promotion and is gated behind autosbc.app/plus. AutoSBC does not offer transfer-market sniping, auto-bidding, or batch relisting.",

  competitorPros: [
    "Core SBC solver is completely free and unlimited on both Chrome and Firefox without creating an account",
    "Client-side base extension stores no personal data on external servers",
    "One-click duplicate recycling into Upgrade SBCs plus a dedicated Evolution workshop",
    "Genuinely stronger than Elite FUT SNIPER for SBC grinding since Elite does not ship an SBC solver",
    "Firefox support out of the box (Elite FUT SNIPER targets Chromium browsers only)",
  ],
  competitorCons: [
    "Does not automate transfer-market sniping, auto-bidding, consumables buying, or batch relisting",
    "AutoSBC+ requires a separate Tampermonkey userscript installation and Discord login activation",
    "Exact AutoSBC+ membership pricing is not published openly on the Chrome Web Store listing",
    "Rapid automated SBC submissions can still trigger temporary EA Web App soft-bans",
  ],

  elitePros: [
    "Automates the transfer-market half AutoSBC skips: sniping, bidding, and consumables sweeps",
    "Runs cleanly inside Chrome's docked Side Panel without needing Tampermonkey or Discord auth",
    "Auto-lists picked-up fodder and promo cards with EA's 5% tax deducted automatically",
    "Surfaces live FUTBIN and FUTGG reference badges right beside active market filters",
    "Logs realized net profit per trading run instead of leaving spreadsheets up to you",
    "Publishes one open €19.90/yr fee upfront (FC 27 & FC 26, cancel anytime, non-refundable)",
    "Uses randomized click spacing and Humanization++ motion to lower automated-pattern exposure (no ban reports to date)",
  ],

  idealFor: {
    competitor:
      "Players who want a free, unlimited, no-signup SBC solver on Chrome or Firefox—plus Evolution chain previews and duplicate recycling—without paying for market automation.",
    elite:
      "Desktop Chromium traders who want automated sniping, auto-bidding, consumables filters, live FUTBIN/FUTGG price badges, and 5% tax-adjusted batch relisting to build their coin balance.",
  },

  deepDiveSections: [
    {
      heading: "Two Distinct Workflows: Club Fodder Recycling vs. Coin Generation",
      body: "AutoSBC excels at turning untradeables and duplicates already sitting in your club into completed SBCs at minimum effort, using lowest-rated club cards first and flagging missing slots with concept players. Elite FUT SNIPER solves the upstream problem: actively acquiring underpriced cards and consumables on the Transfer Market, relisting them above EA's 5% tax threshold, and tracking net profit per session. Because neither tool replaces the other, running AutoSBC for SBC crafting alongside Elite FUT SNIPER for market trading is a practical pairing rather than an either/or trade-off.",
    },
    {
      heading: "Packaging & Transparency: Tampermonkey AutoSBC+ vs. Flat €19.90/yr Store Install",
      body: "While AutoSBC's base Chrome and Firefox extension keeps friction low with zero sign-up and zero cost, stepping up to AutoSBC+ moves you out of the browser store into a Tampermonkey userscript activated via Discord login—and its exact current price sits behind autosbc.app/plus rather than on a public store listing. Elite FUT SNIPER keeps everything inside a single Chrome Web Store extension (v1.0.23) with automatic updates, a docked Side Panel HUD, a 2-day card-free trial, and one published €19.90/year Pro rate.",
    },
    {
      heading: "EA Web App Soft-Bans & Automation Risk Profile",
      body: "Even without buying players off the Transfer Market, firing off rapid automated SBC submissions through AutoSBC or AutoSBC+ can still trigger temporary EA Web App soft-bans. Likewise, automating market searches and bids through Elite FUT SNIPER carries risk under EA's Terms of Service. Elite uses Humanization++ to vary timing and mouse movement to reduce detection risk (with no ban reports to date), though no automation tool can guarantee immunity.",
    },
  ],

  communityIssuesAudit: {
    headline: "Practical Trade-Offs: AutoSBC vs. Elite FUT SNIPER",
    subheadline: "Where each tool genuinely wins and where it stops.",
    issues: [
      {
        title: "SBC Solving vs. Market Trading",
        badge: "Core Scope",
        severity: "warning",
        competitorFlaw:
          "AutoSBC automates SBC squad building, duplicate recycling, and Evolution previews—but has zero sniping, auto-bidding, or batch relisting tools.",
        eliteSolution:
          "Elite FUT SNIPER does not include an SBC solver. It focuses purely on auto-sniping, auto-bidding, consumables search, and 5% tax-aware relisting.",
      },
      {
        title: "Paid Tier Setup & Price Visibility",
        badge: "Install & Pricing",
        severity: "warning",
        competitorFlaw:
          "AutoSBC's paid tier (AutoSBC+) requires a separate Tampermonkey userscript and Discord auth, with exact pricing gated behind autosbc.app/plus.",
        eliteSolution:
          "Elite FUT SNIPER publishes one flat €19.90/year price upfront, installs directly from the Chrome Web Store, and offers a 2-day card-free trial.",
      },
      {
        title: "Soft-Ban & ToS Exposure",
        badge: "Risk Profile",
        severity: "warning",
        competitorFlaw:
          "Rapid automated SBC submissions can still trip temporary EA Web App soft-bans even though AutoSBC does not snipe cards.",
        eliteSolution:
          "Any Transfer Market automation carries EA Terms of Service risk; Elite uses Humanization++ pacing to lower detection risk (no ban reports to date).",
      },
    ],
  },

  advertisedFeaturesAudit: {
    headline: "Feature Comparison: AutoSBC vs. Elite FUT SNIPER",
    subheadline: "Side-by-side breakdown of verified capabilities as of December 2026.",
    features: [
      {
        advertisedName: "Automated SBC Solving",
        competitorReality: "Core free feature: lowest-rated club cards first, concept fallback, and duplicate recycling.",
        eliteAdvantage: "Not included — AutoSBC leads completely for SBC workflows.",
      },
      {
        advertisedName: "Evolution Workshop & Pack Opening",
        competitorReality: "Evo path previews included free; AutoSBC+ adds queued solves, animation-bypass pack opening, and player locking.",
        eliteAdvantage: "Not offered; Elite is strictly dedicated to transfer-market trading.",
      },
      {
        advertisedName: "Auto-Sniping & Auto-Bidding",
        competitorReality: "Not available in AutoSBC or AutoSBC+.",
        eliteAdvantage: "Core product: multi-filter auto-sniping, auto-bidding, and consumables search in Chrome's Side Panel.",
      },
      {
        advertisedName: "Batch Relisting & Tax Math",
        competitorReality: "Not available — no transfer list profit or relisting automation.",
        eliteAdvantage: "Automated batch relisting with EA 5% tax calculation, live FUTBIN/FUTGG badges, and net session profit.",
      },
      {
        advertisedName: "Browser Support & Distribution",
        competitorReality: "Chrome Web Store, Firefox Add-ons, plus Tampermonkey userscript for AutoSBC+.",
        eliteAdvantage: "Single Chrome Web Store install (v1.0.23) for Chrome, Brave, Edge, and Opera—no userscript manager needed.",
      },
    ],
  },

  pricingTeardown: {
    headline: "Pricing Breakdown: Free Base (+ Gated AutoSBC+) vs. €19.90/Year",
    subheadline: "Comparing transparent annual cost and included tooling.",
    competitorModel: {
      title: "AutoSBC / AutoSBC+",
      price: "Free base · AutoSBC+ gated (autosbc.app/plus)",
      hiddenCosts: [
        "No transfer-market sniping, auto-bidding, or relisting on either tier",
        "AutoSBC+ requires Tampermonkey userscript setup and Discord login",
      ],
    },
    eliteModel: {
      title: "Elite FUT SNIPER Pro",
      price: "€19.90 / year flat",
      inclusions: [
        "Auto-sniping, auto-bidding, and multi-filter/consumables search",
        "Live FUTBIN and FUTGG price badges in docked Side Panel HUD",
        "Batch relisting with EA 5% tax deduction & session profit tracking",
        "2-day free trial, no card required (cancel anytime, non-refundable)",
        "Covers both EA FC 27 and EA FC 26 Web Apps",
      ],
    },
    summary:
      "You pay nothing for AutoSBC's core SBC solver, making it an easy keeper for grinding club fodder. Elite FUT SNIPER's €19.90/year fee applies purely to automated Transfer Market trading, with no extra userscript tier required.",
  },

  keyStatistics: [
    { label: "AutoSBC Core Price", value: "Free & Unlimited", source: "autosbc.app" },
    { label: "AutoSBC+ Delivery", value: "Tampermonkey + Discord", source: "autosbc.app/plus" },
    { label: "Elite Yearly Price", value: "€19.90 / year", source: "elitefutbot.com" },
    { label: "Elite Free Trial", value: "2 days (no card)", source: "elitefutbot.com" },
  ],

  citations: [
    { label: "AutoSBC Official Site", url: "https://autosbc.app" },
    { label: "AutoSBC+", url: "https://autosbc.app/plus" },
    {
      label: "Elite FUT SNIPER Chrome Web Store",
      url: "https://chromewebstore.google.com/detail/fc27-fut-sniping-bot-elit/mpagdplacbjpamnegeadoababpdijabk",
    },
    { label: "Elite FUT SNIPER 2-Day Free Trial", url: "https://www.elitefutbot.com/fut-sniping-bot-free-trial" },
    { label: "EA FC Transfer Market Rules", url: "https://help.ea.com/en/help/ea-sports-fc/transfer-market-rules-and-bans/" },
  ],

  comparisonRows: [
    { feature: "Core Price", elite: "€19.90/year (2-day free trial)", competitor: "Free unlimited (AutoSBC+ extra)", winner: "competitor" },
    { feature: "Automated SBC Solver", elite: "Not included", competitor: "Included free (concept fallback)", winner: "competitor" },
    { feature: "Duplicate Recycling & Evo Workshop", elite: "Not included", competitor: "Built-in (free base)", winner: "competitor" },
    { feature: "Firefox Support", elite: "Chromium browsers only", competitor: "Chrome & Firefox Add-ons", winner: "competitor" },
    { feature: "Auto-Sniping & Auto-Bidding", elite: "Docked Chrome Side Panel HUD", competitor: false, winner: "elite" },
    { feature: "Multi-Filter & Consumables Search", elite: true, competitor: false, winner: "elite" },
    { feature: "Batch Relisting w/ EA 5% Tax Calc", elite: "Automated + live profit tracking", competitor: false, winner: "elite" },
    { feature: "Live FUTBIN/FUTGG Price Badges", elite: true, competitor: false, winner: "elite" },
    { feature: "Pricing & Install Simplicity", elite: "Published €19.90/yr, Store install", competitor: "Plus tier gated, Tampermonkey", winner: "elite" },
  ],

  faqs: [
    {
      question: "Is AutoSBC completely free or do I need AutoSBC+?",
      answer:
        "AutoSBC's core Chrome and Firefox extension is free and unlimited with no account required, covering automatic SBC solving (lowest-rated club cards first), concept player fallback, duplicate recycling, and an Evolution workshop. AutoSBC+ is an optional paid userscript (activated via Discord login) that adds queued SBC solves, direct pack opening, club storage browsing, and player locking.",
    },
    {
      question: "Does AutoSBC include a sniping bot or autobuyer?",
      answer:
        "No. Neither AutoSBC nor AutoSBC+ includes transfer-market sniping, auto-bidding, consumables scanning, or tax-aware batch relisting. If you want automated coin trading inside Chrome, you need a dedicated trading extension like Elite FUT SNIPER.",
    },
    {
      question: "Does Elite FUT SNIPER have an SBC solver like AutoSBC?",
      answer:
        "No. Elite FUT SNIPER does not ship an SBC solver, Evolution workshop, or pack opener. It focuses strictly on auto-sniping, auto-bidding, multi-filter/consumables search, live FUTBIN/FUTGG price badges, and batch relisting with EA 5% tax tracking.",
    },
    {
      question: "How much does AutoSBC+ cost compared to Elite FUT SNIPER?",
      answer:
        "AutoSBC+ pricing varies by promotion and is gated behind autosbc.app/plus rather than published on the Chrome Web Store listing. Elite FUT SNIPER publishes one flat price: €19.90/year (cancel anytime, non-refundable) after a 2-day card-free trial.",
    },
    {
      question: "Can I use AutoSBC and Elite FUT SNIPER together?",
      answer:
        "Yes—they cover different tasks. Many players keep AutoSBC installed for free SBC solving and duplicate recycling while running Elite FUT SNIPER in Chrome's Side Panel for transfer-market sniping and bidding.",
    },
    {
      question: "Can AutoSBC or Elite FUT SNIPER trigger EA soft-bans?",
      answer:
        "Yes. Rapid automated SBC submissions can cause temporary EA Web App soft-bans in AutoSBC, and any automated Transfer Market trading (including Elite FUT SNIPER) carries risk under EA's Terms of Service. Elite uses Humanization++ to vary timing and mouse paths (no ban reports to date), but no bot can promise immunity.",
    },
  ],

  relatedSlugs: [
    { slug: "easysbc-vs-elitefutbot", label: "EasySBC vs Elite FUT SNIPER" },
    { slug: "paletools-vs-elitefutbot", label: "Paletools vs Elite FUT SNIPER" },
    { slug: "fcenhancer-vs-elitefutbot", label: "FC Enhancer vs Elite FUT SNIPER" },
  ],

  reviewQuotes: [],
};
