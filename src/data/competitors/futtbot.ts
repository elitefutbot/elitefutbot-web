import { CompetitorData } from "./types";

export const futtbotData: CompetitorData = {
  slug: "futtbot-vs-elitefutbot",
  competitorName: "FUTTBOT",
  competitorType: "extension",
  tagline: "Promo-priced €7.49–€59.99/yr browser bot vs flat €19.90/yr Chrome Web Store extension.",
  summaryPassage:
    "FUTTBOT (futtbot.com) is an EA Web App autobuyer offering auto-sniping, bidding, FUTBIN lookup, and experimental mobile access at €14.99/mo (€7.49 promo), €29.99/3mo (€14.99 promo), or €119.99/yr (€59.99 promo). Elite FUT SNIPER (v1.0.23) is a flat €19.90/year Chrome Web Store extension with a 2-day card-free trial, docked Side Panel HUD, and FUTBIN/FUTGG price badges.",
  verdict:
    "Pick FUTTBOT if you only want to test a single discounted month (~€7.49 on sale) without committing to an annual plan, or want to experiment with its Android/iOS browser setup alongside desktop. Pick Elite FUT SNIPER if you plan to trade for more than 2–3 months, prefer starting with a 2-day free trial, and want €19.90/year flat pricing with automatic Chrome Web Store updates and a native Side Panel HUD.",
  publishedDate: "2026-08-01",
  modifiedDate: "2026-12-21",
  lastChecked: "2026-12-21",
  competitorWebsite: "https://futtbot.com/",
  fc27SupportNote:
    "FUTTBOT's license policy ties ongoing updates and patches to an active subscription—once expired, older downloaded copies stop receiving Web App fixes. Elite FUT SNIPER ships automatic updates via the Chrome Web Store for FC 27 and FC 26.",

  competitorOverview:
    "FUTTBOT (FUT Trade Bot) operates directly inside an already-logged-in EA Web App browser session—meaning you do not hand over your EA password to external servers. It supports player, staff, and consumables sniping, automated bidding, card flipping, FUTBIN price references, and experimental mobile browser usage on Android/iOS. Pricing leans heavily on recurring 50%-off promotional tags across 1-month, 3-month, and 1-year plans.",

  competitorPros: [
    "No EA password required; executes locally inside your active Web App browser session",
    "Offers short 1-month (€7.49 promo / €14.99 list) and 3-month (€14.99 promo / €29.99 list) plans for casual short-term trading",
    "Includes player, staff, and consumables sniping alongside bidding and FUTBIN price references",
    "Documents experimental Android/iOS browser options in addition to desktop Web App usage",
  ],
  competitorCons: [
    "Annual plan costs €59.99 even at 50% promo (€119.99 list) — 3× Elite FUT SNIPER's €19.90/year price",
    "No free trial advertised to test the extension before buying a package",
    "Updates and EA patch fixes stop once your subscription expires, leaving stale versions vulnerable to breakage",
    "Relies on recurring promo-discount framing rather than a single flat everyday price",
  ],
  elitePros: [
    "Everyday flat price of €19.90/year — €40 cheaper annually than FUTTBOT's discounted €59.99/yr tier (and €100 below list)",
    "2-day no-card free trial removes upfront guesswork before buying an annual license",
    "Official Chrome Web Store package (v1.0.23) pushes signed automatic updates with zero manual re-downloads",
    "Renders inside Chrome's docked Side Panel HUD with live FUTBIN and FUTGG price badges",
    "Tracks live session profit and deducts EA's 5% transfer tax during batch relisting",
    "Humanization++ varies click timing and cursor motion to help reduce detection risk",
  ],
  idealFor: {
    competitor:
      "Short-term traders who want a single €7.49 promo month around TOTY/TOTS promos or want to test its experimental mobile browser workflow.",
    elite:
      "Full-season traders spending 3+ months on FC 27/FC 26 who want a 2-day free trial, lower annual spend (€19.90/yr), and official Chrome Web Store auto-updates.",
  },

  deepDiveSections: [
    {
      heading: "Promo-Discount Pricing vs Flat Annual Math",
      body: "FUTTBOT displays 50%-off promotional prices across its tiers: €7.49 for 1 month (vs €14.99), €14.99 for 3 months (vs €29.99), and €59.99 for 1 year (vs €119.99). If you trade for just one promo month, €7.49 beats committing €19.90 for a year. However, once you pass the 3-month mark—two quarters at €14.99 already hits €29.98—or buy the €59.99 yearly pass, Elite FUT SNIPER saves €40.09/year against the promo rate and €100.09/year against list price.",
    },
    {
      heading: "What Happens When Subscriptions Lapse",
      body: "FUTTBOT notes that users may keep an already-downloaded copy after a plan expires, though updates and support stop. With EA FC Web App tools, keeping a frozen build rarely lasts long because even minor EA front-end tweaks break scripts. Elite FUT SNIPER delivers live compatibility updates automatically through the Chrome Web Store while your €19.90/year subscription is active (cancel anytime, non-refundable).",
    },
    {
      heading: "Shared Local Privacy, Different UI & Data Feeds",
      body: "To FUTTBOT's credit, it avoids requesting EA account passwords by attaching to your existing browser session—the same local security posture Elite FUT SNIPER uses. The biggest day-to-day differences are ergonomics and price badges: Elite separates bot controls into Chrome's native Side Panel HUD and surfaces both FUTBIN and FUTGG badges alongside a live session profit tracker.",
    },
  ],

  pricingTeardown: {
    headline: "Pricing Audit: FUTTBOT Tiered Promos vs €19.90/Year Flat",
    subheadline: "Comparing short-term promo flexibility against annual total cost.",
    competitorModel: {
      title: "FUTTBOT (futtbot.com)",
      price: "€7.49/mo · €14.99/3mo · €59.99/yr (50% promo prices)",
      hiddenCosts: [
        "Standard non-promo rates double to €14.99/mo, €29.99/3mo, and €119.99/yr",
        "No free trial before paying for the first package",
        "No Web App patch updates or support once a subscription ends",
      ],
    },
    eliteModel: {
      title: "Elite FUT SNIPER Pro (v1.0.23)",
      price: "€19.90 / year (2-day free trial, no card)",
      inclusions: [
        "Official Chrome Web Store installation and automatic updates",
        "Docked Chrome Side Panel HUD with clean native Web App layout",
        "Auto-sniping, auto-bidding, multi-filter & consumables search",
        "Live FUTBIN/FUTGG price badges and 5% EA tax batch relisting",
        "Live session profit tracking and Humanization++ pacing controls",
      ],
    },
    summary:
      "FUTTBOT makes sense for a one-month promo sprint at €7.49. Across any full EA FC season, Elite FUT SNIPER costs €40.09 less than FUTTBOT's discounted yearly rate and includes a 2-day free trial.",
  },

  keyStatistics: [
    { label: "FUTTBOT 1-Year (Promo)", value: "€59.99 (€119.99 list)", source: "futtbot.com" },
    { label: "FUTTBOT 1-Month (Promo)", value: "€7.49 (€14.99 list)", source: "futtbot.com" },
    { label: "Elite FUT SNIPER", value: "€19.90 / year flat", source: "elitefutbot.com" },
    { label: "Free Trial", value: "2 days (Elite only)", source: "Verified Dec 2026" },
  ],

  citations: [
    { label: "FUTTBOT Official Site", url: "https://futtbot.com/" },
    { label: "Elite FUT SNIPER on Chrome Web Store", url: "https://chromewebstore.google.com/detail/fc27-fut-sniping-bot-elit/mpagdplacbjpamnegeadoababpdijabk" },
    { label: "EA Sports FC Transfer Market Rules", url: "https://help.ea.com/en/help/ea-sports-fc/transfer-market-rules-and-bans/" },
  ],

  comparisonRows: [
    { feature: "Short 1-Month Plan", elite: "Annual only (€19.90/yr)", competitor: "€7.49 promo (€14.99 list)", winner: "competitor" },
    { feature: "Experimental Mobile Support", elite: false, competitor: "Android/iOS beta browser option", winner: "competitor" },
    { feature: "Annual License Cost", elite: "€19.90/yr flat", competitor: "€59.99/yr promo (€119.99 list)", winner: "elite" },
    { feature: "Free Trial", elite: "2 days free (no card)", competitor: "None advertised", winner: "elite" },
    { feature: "Chrome Web Store Delivery", elite: "Official store listing + auto-updates", competitor: "Website package download", winner: "elite" },
    { feature: "Live Price Badges", elite: "FUTBIN & FUTGG inline badges", competitor: "FUTBIN integration", winner: "elite" },
    { feature: "UI Layout", elite: "Docked Chrome Side Panel HUD", competitor: "In-page Web App overlay", winner: "elite" },
    { feature: "Session Privacy", elite: "Local browser (no EA password)", competitor: "Local browser (no EA password)", winner: "tie" },
    { feature: "Sniping, Bidding & Consumables", elite: "Included + 5% tax batch relisting", competitor: "Included with auto-flipping", winner: "tie" },
    { feature: "Safety Guidance", elite: "Humanization++ variance (risk remains)", competitor: "Recommends pauses / burner caution", winner: "elite" },
  ],

  faqs: [
    {
      question: "How much does FUTTBOT cost for a full year?",
      answer:
        "FUTTBOT lists its annual plan at €119.99, frequently discounted 50% to €59.99/year. Elite FUT SNIPER charges a flat €19.90/year with no promo-code gimmicks.",
    },
    {
      question: "When is FUTTBOT cheaper than Elite FUT SNIPER?",
      answer:
        "If you only want a single promo month (e.g., Team of the Year) and catch the 50%-off €7.49 monthly deal or one 3-month €14.99 bundle, your upfront cash outlay is lower. Beyond 3–4 months, €19.90/year is cheaper.",
    },
    {
      question: "Does FUTTBOT ask for your EA login password?",
      answer:
        "No. Like Elite FUT SNIPER, FUTTBOT operates inside your already-authenticated EA Web App browser session without collecting your EA password.",
    },
    {
      question: "Can I try FUTTBOT free before buying?",
      answer:
        "No free trial is advertised on futtbot.com. Elite FUT SNIPER includes a 2-day free trial with no credit card required.",
    },
    {
      question: "What happens after a FUTTBOT subscription expires?",
      answer:
        "You may retain the downloaded script, but live updates, patches, and support end. Because EA updates the Web App frequently, outdated copies break quickly.",
    },
    {
      question: "Does either tool guarantee you won't be banned?",
      answer:
        "No. FUTTBOT explicitly recommends breaks and caution with main accounts. Elite FUT SNIPER applies Humanization++ randomized timing and cursor movement (no ban reports to date), yet any Web App automation carries risk under EA's Terms of Service.",
    },
  ],

  relatedSlugs: [
    { slug: "futsnipingbot-vs-elitefutbot", label: "FUT Sniping Bot vs Elite FUT SNIPER" },
    { slug: "remx-vs-elitefutbot", label: "RemX vs Elite FUT SNIPER" },
    { slug: "sniperbotitalia-vs-elitefutbot", label: "SniperBot Italia vs Elite FUT SNIPER" },
  ],

  reviewQuotes: [],
};

export const futtBotData = futtbotData;
