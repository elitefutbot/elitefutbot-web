import { CompetitorData } from "./types";

export const futGenieData: CompetitorData = {
  slug: "futgenie-vs-elitefutbot",
  competitorName: "FUTGenie",
  competitorType: "extension",
  tagline: "AI SBC solver & pack-opening companion vs local transfer-market sniping bot.",
  summaryPassage:
    "FUTGenie (futgenie.gg) is a menu-grinding companion with an AI Auto SBC Solver (5 free solves/day, unlimited at £6.49/month + tax), bulk pack opening, Evolution builders, and Chrome/iOS/Android apps. Elite FUT SNIPER (v1.0.23) does not solve SBCs; it automates EA FC 27 and FC 26 sniping, bidding, and tax-aware relisting locally in Chrome for €19.90/year.",
  verdict:
    "These two tools complement each other rather than replacing one another. Choose FUTGenie if you want rapid SBC completion, Gauntlet/Evolution squad building, bulk pack opening, and mobile companion apps—starting free with 5 solves a day. Choose Elite FUT SNIPER if your goal is building a coin balance through automated sniping, auto-bidding, consumables searches, and batch relisting inside Chrome's Side Panel for €19.90/year.",
  publishedDate: "2026-08-01",
  modifiedDate: "2026-12-21",
  lastChecked: "2026-12-21",
  competitorWebsite: "https://futgenie.gg",
  fc27SupportNote:
    "FUTGenie covers EA FC menu utilities across web and mobile apps. Elite FUT SNIPER v1.0.23 works on both EA FC 27 and FC 26 Web Apps with one €19.90/year Chrome Web Store license.",

  competitorOverview:
    "FUTGenie (futgenie.gg) focuses on the squad-building and menu side of Ultimate Team instead of aggressive transfer-market sniping. Its Free plan ($0) grants 5 AI Auto SBC solves per day, quick pack opening, player locking, Gauntlet and Evolution builders, and up to 2 Web App accounts with ads. Upgrading to Premium (£6.49/month + tax, with discounted annual billing) unlocks unlimited SBC solves, expanded 'The Genie' assistant actions, keyboard shortcuts, and an ad-free interface across its Chrome extension, iOS, and Android apps.",

  competitorPros: [
    "Dedicated AI Auto SBC Solver with 5 free solves/day—Elite FUT SNIPER has no SBC solver",
    "Cross-platform availability: Chrome extension plus native iOS and Android apps",
    "Bulk pack opening, player lock lists, Gauntlet builder, and Evolution planning tools",
    "Permanent free tier supporting up to 2 Web App accounts without entering a card",
    "Ad-free Premium tier with unlimited solves for heavy SBC grinders",
  ],
  competitorCons: [
    "Not built as an autonomous transfer-market sniping or auto-buy bot",
    "Free tier displays ads and caps daily AI Auto SBC solves at 5",
    "Monthly Premium (£6.49/month + tax) adds up to ~£77.88/year + tax without annual discount",
    "Lacks live session coin-profit tracking and batch relisting with EA 5% tax calculations",
  ],

  elitePros: [
    "Dedicated to market automation—auto-sniping, auto-bidding, and consumables search—where FUTGenie focuses on menus",
    "Flat €19.90/year license works out far below paying £6.49/month + tax (~£77.88/yr) for a year of Premium",
    "No ads anywhere inside the docked Chrome Side Panel HUD",
    "Live FUTBIN and FUTGG price badges plus batch relisting with EA's 5% tax deducted automatically",
    "Tracks net coins earned and session profit right beside the transfer market tab",
    "Runs 100% locally via the Chrome Web Store with Humanization++ timing variance to reduce detection risk (automation always carries risk)",
  ],

  idealFor: {
    competitor:
      "Players who hate manually filling SBCs, open lots of menu packs, or want companion tools on iOS and Android.",
    elite:
      "Traders focused on automated buying, bidding, and relisting on desktop Chrome to grow their coin stack.",
  },

  deepDiveSections: [
    {
      heading: "Complementary Tools: Club Menus vs Transfer Market",
      body:
        "Comparing FUTGenie and Elite FUT SNIPER directly as rivals misses the main point: they automate different loops. FUTGenie turns 20 minutes of duplicate shuffling, SBC chemistry puzzles, and pack opening into quick clicks. Elite FUT SNIPER ignores SBCs completely—it sits beside your Transfer Market tab in Chrome's Side Panel, runs multi-filter sniping and auto-bidding loops, checks FUTBIN/FUTGG prices, and relists purchases with EA's 5% tax accounted for. Many active clubs run a menu helper for fodder and a trading extension for coins.",
    },
    {
      heading: "Pricing Reality: £6.49/mo + Tax vs €19.90/Year Flat",
      body:
        "FUTGenie's biggest pricing advantage is its permanent $0 Free tier: if five AI SBC solves a day covers your club, you never spend anything. Once you upgrade to Premium at £6.49/month + tax (around £78/year before tax if billed monthly, though FUTGenie notes discounted annual options around 42% off), you pay specifically for ad-free unlimited menu solving. Elite FUT SNIPER offers a 2-day free trial (no card) and then charges one flat €19.90/year (cancel anytime, non-refundable) strictly for trading automation.",
    },
    {
      heading: "Mobile Apps & Platform Footprint",
      body:
        "If you manage SBCs on the couch from an iPhone or Android phone, FUTGenie wins immediately thanks to dedicated mobile apps alongside Chrome. Elite FUT SNIPER is strictly a desktop Chrome extension installed from the Chrome Web Store (v1.0.23). That local-only architecture keeps execution tied to your own browser session without mobile cloud proxies, at the cost of having no iOS or Android app.",
    },
  ],

  pricingTeardown: {
    headline: "What Each Tool Charges For",
    subheadline:
      "FUTGenie charges for unlimited AI SBC solving; Elite FUT SNIPER charges for market trading automation.",
    competitorModel: {
      title: "FUTGenie (futgenie.gg)",
      price: "Free (5 solves/day, ads) · £6.49/mo + tax Premium",
      hiddenCosts: [
        "Tax added on top of £6.49/month Premium pricing",
        "Monthly rate costs ~£77.88/year + tax unless paying annually",
        "Does not replace a dedicated sniping or auto-relist bot",
      ],
    },
    eliteModel: {
      title: "Elite FUT SNIPER Pro",
      price: "€19.90/year (2-day free trial, no card)",
      inclusions: [
        "Auto-sniping, auto-bidding, and multi-filter consumables search",
        "Live FUTBIN/FUTGG price badges and 5% tax batch relisting",
        "Ad-free docked Chrome Side Panel with session profit tracking",
        "EA FC 27 and FC 26 Web App support, Chrome Web Store updates",
      ],
    },
    summary:
      "Use FUTGenie Free if you only need a few SBC solves daily; add Elite FUT SNIPER (€19.90/year) only when you want automated transfer-market trading.",
  },

  keyStatistics: [
    { label: "FUTGenie Free Plan", value: "5 AI SBC solves/day", source: "futgenie.gg" },
    { label: "FUTGenie Premium", value: "£6.49/month + tax", source: "futgenie.gg" },
    { label: "Elite FUT SNIPER Pro", value: "€19.90/year", source: "elitefutbot.com" },
    { label: "Mobile App Support", value: "FUTGenie (iOS/Android) · Elite (Desktop)", source: "Vendor sites" },
  ],

  citations: [
    { label: "FUTGenie Official Site", url: "https://futgenie.gg" },
    {
      label: "Elite FUT SNIPER Chrome Web Store",
      url: "https://chromewebstore.google.com/detail/fc27-fut-sniping-bot-elit/mpagdplacbjpamnegeadoababpdijabk",
    },
    { label: "EA FC Bot Comparison Hub", url: "https://www.elitefutbot.com/tools/comparison-guide" },
    { label: "Web App Sniping Guide", url: "https://www.elitefutbot.com/tools/sniping-guide" },
  ],

  relatedSlugs: [
    { slug: "futgg-vs-elitefutbot", label: "FUT.GG vs Elite FUT SNIPER" },
    { slug: "easysbc-vs-elitefutbot", label: "EasySBC vs Elite FUT SNIPER" },
    { slug: "futeasy-vs-elitefutbot", label: "FUT Easy vs Elite FUT SNIPER" },
  ],

  comparisonRows: [
    { feature: "AI Auto SBC Solver", elite: false, competitor: "Yes (5/day free, unlimited Premium)", winner: "competitor" },
    { feature: "Bulk Pack Opener & Evo Builder", elite: false, competitor: "Yes (Gauntlet & Evo tools included)", winner: "competitor" },
    { feature: "iOS & Android Apps", elite: false, competitor: "Yes (plus Chrome extension)", winner: "competitor" },
    { feature: "Auto-Sniping & Auto-Bidding", elite: "Core multi-filter engine + consumables", competitor: "Not marketed as a sniping bot", winner: "elite" },
    { feature: "Batch Relisting (EA 5% Tax)", elite: true, competitor: "Not described on homepage", winner: "elite" },
    { feature: "Live Session Profit Tracker", elite: true, competitor: "Not described on homepage", winner: "elite" },
    { feature: "Live FUTBIN / FUTGG Price Badges", elite: true, competitor: "Menu/SBC oriented", winner: "elite" },
    { feature: "Permanent Free Tier", elite: "2-day free trial (no card)", competitor: "Yes ($0 with ads & daily limits)", winner: "competitor" },
    { feature: "Paid Full-Year Pricing", elite: "€19.90/year flat", competitor: "£6.49/mo + tax (annual discount avail.)", winner: "elite" },
  ],

  faqs: [
    {
      question: "Does FUTGenie work as a sniping bot or autobuyer?",
      answer:
        "No. FUTGenie focuses on AI Auto SBC solving, bulk pack opening, player locking, and Evolution/Gauntlet squad building. It is not positioned as an automated transfer-market sniping bot.",
    },
    {
      question: "How much is FUTGenie Premium vs Elite FUT SNIPER?",
      answer:
        "FUTGenie's Free tier includes 5 AI SBC solves per day with ads; Premium is £6.49/month + tax (with discounted annual billing). Elite FUT SNIPER offers a 2-day free trial and costs €19.90/year for automated sniping, bidding, and tax-aware relisting.",
    },
    {
      question: "Can I use FUTGenie and Elite FUT SNIPER together?",
      answer:
        "Yes—they handle completely different workflows. Players often keep a menu/SBC assistant like FUTGenie for fodder and packs while using Elite FUT SNIPER for market sniping and bidding. Keep in mind any third-party extension carries risk under EA's terms.",
    },
    {
      question: "Does Elite FUT SNIPER have mobile apps like FUTGenie?",
      answer:
        "No. Elite FUT SNIPER is strictly a local Google Chrome desktop extension installed from the Chrome Web Store. FUTGenie supports Chrome as well as iOS and Android.",
    },
    {
      question: "Does Elite FUT SNIPER include an SBC solver?",
      answer:
        "No. Elite FUT SNIPER does not have an SBC solver. Its feature set centers on auto-sniping, auto-bidding, consumables search, live FUTBIN/FUTGG price badges, batch relisting with EA 5% tax calculation, and session profit tracking.",
    },
  ],

  reviewQuotes: [],
};
