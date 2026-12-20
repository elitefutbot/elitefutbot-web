import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import EliteFeaturesSection from "@/components/EliteFeaturesSection";
import {
  ArrowRight,
  PlayCircle,
  ShieldCheck,
  Puzzle,
  Zap,
  Tag,
  Cpu,
  Shield,
  Filter,
  Award,
  Sparkles,
  Calculator,
  TrendingUp,
  CheckCircle2,
  CalendarCheck,
  XCircle,
  X,
  Flame,
  Clock,
  HelpCircle,
  ChevronDown,
  MessageSquare,
} from "lucide-react";

// Placeholder for the "$10 price increase every 10 sales" plan — not yet wired
// to real sale counts from Gumroad. Update these numbers manually until
// that's automated (would need a Gumroad webhook feeding this from the backend).
const PRICE_TIER = {
  sold: 88,
  threshold: 100,
  currentPrice: 19.9,
  nextPrice: 29.9,
};

import { getHreflangAlternates } from "@/data/locales/registry";

export const metadata: Metadata = {
  title: {
    absolute: "EA FC 27 Sniping Bot & FUT Autobuyer | Elite FUT Sniper",
  },
  description:
    "Elite FUT Sniper is an EA FC 27 sniping bot, FUT snipe bot & Ultimate Team autobuyer Chrome extension. Install from Chrome Web Store with a 2-day free trial.",
  keywords: [
    "fut sniping bot",
    "fut snipe bot",
    "fifa sniping bot",
    "fifa snipe bot",
    "ea fc 27 fut sniping bot",
    "fc 27 sniping bot",
    "fc 27 autobuyer",
    "fut autobuyer",
    "fc 26 sniping bot",
    "fc 26 autobuyer",
    "ultimate team autobuyer",
    "elite fut sniper",
    "elite fut bot",
  ],
  alternates: {
    canonical: "https://www.elitefutbot.com/",
    languages: getHreflangAlternates(""),
  },
  openGraph: {
    title: "EA FC 27 Sniping Bot & FUT Autobuyer | Elite FUT Sniper",
    description:
      "Elite FUT Sniper is an EA FC 27 sniping bot, FUT snipe bot & Ultimate Team autobuyer Chrome extension. Install from Chrome Web Store with a 2-day free trial.",
    url: "https://www.elitefutbot.com/",
    siteName: "Elite FUT SNIPER",
    images: [
      {
        url: "https://www.elitefutbot.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Elite FUT Sniper - EA FC 27 Sniping Bot & FUT Autobuyer",
        type: "image/png",
      }
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "EA FC 27 Sniping Bot & FUT Autobuyer | Elite FUT Sniper",
    description:
      "Elite FUT Sniper is an EA FC 27 sniping bot, FUT snipe bot & Ultimate Team autobuyer Chrome extension. Install from Chrome Web Store with a 2-day free trial.",
    images: ["https://www.elitefutbot.com/og-image.png"],
    creator: "@FutSnipeBot",
  },
};

export default function Home() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "inLanguage": "en",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What makes this the Best FIFA Sniping Bot for FC 27 & FC 26?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our bot is designed as a native Chrome Extension that injects directly into the EA Web App. Running locally means your login credentials and session tokens never leave your computer, offering unmatched security and 20ms search speeds."
        }
      },
      {
        "@type": "Question",
        "name": "Is there an FC 27 & FC 26 Autobuyer feature included?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes! We have already optimized our local autobuyer engine for the official launch, ensuring your FC 27 and FC 26 Autobuyer capabilities are ready on day one directly within your browser extension."
        }
      },
      {
        "@type": "Question",
        "name": "What is the difference between a FUT Snipe Bot and a FUT Autobuyer?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "A FUT Snipe Bot specifically targets undervalued player listings on the EA FC Web App using millisecond filter refreshes (sniping), whereas a FUT Autobuyer automates broader trading tasks like mass buying fodder, automatic listing, and continuous market monitoring. Elite FUT SNIPER combines both powerful capabilities into one unified Chrome extension."
        }
      },
      {
        "@type": "Question",
        "name": "Why is a local Chrome Extension safer than cloud-based FIFA sniping bots?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Cloud-based bots require you to upload your EA account credentials and session tokens to external servers, creating massive security and ban risks. Our local Chrome Extension FIFA Sniping Bot executes 100% locally inside your active browser session, utilizing stealth behavioral delays and anti-ban jitter algorithms to protect your club."
        }
      },
      {
        "@type": "Question",
        "name": "Does Elite FUT SNIPER support FC 27, FC 26, and FC 25 Web Apps?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes! Elite FUT SNIPER is engineered for total cross-title compatibility across FC 27, FC 26, and FC 25. Our team continuously updates search filters and Web App adapters so your FC 27 and FC 26 snipe bot features stay operational on day one of every new season release."
        }
      },
      {
        "@type": "Question",
        "name": "Does Elite FUT SNIPER include live FUTBIN and FUTGG price badges?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Elite FUT SNIPER overlays live FUTBIN and FUTGG market valuations directly on EA FC 27 & FC 26 Web App cards, pairs them with auto-sniping, auto-bidding, multi-filter search, and 5% tax-aware relisting, and updates automatically via the Chrome Web Store."
        }
      },
      {
        "@type": "Question",
        "name": "Is it really a Safe Sniping Bot?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Using any automation tool carries risk under EA's terms. Elite FUT SNIPER runs locally inside your Chrome browser (no EA password sharing) and uses Humanization++ timing and mouse curves to reduce detection risk, with no ban reports to date."
        }
      },
      {
        "@type": "Question",
        "name": "How do I start the 2-day free trial?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Create a free account at elitefutbot.com/register (no credit card required), add the extension from the Chrome Web Store, and log into the EA FC Web App. The full setup guide is at elitefutbot.com/install."
        }
      },
      {
        "@type": "Question",
        "name": "Do you offer refunds?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No. All purchases are final, which is why every new account gets a free 2-day trial with all features. You can cancel anytime to stop future renewals, but cancelling does not refund the current period."
        }
      },
      {
        "@type": "Question",
        "name": "What do I need to run Elite FUT SNIPER?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "A desktop Chrome-based browser (Chrome, Brave, Opera or Edge) on Windows, macOS or ChromeOS, plus access to the EA FC Web App. Mobile access is coming soon."
        }
      },
      {
        "@type": "Question",
        "name": "How do I install it? Is it on the Chrome Web Store?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, Elite FUT SNIPER is available directly on the Chrome Web Store (1-click Add to Chrome with automatic updates). Visit elitefutbot.com/install for the 2-minute setup guide."
        }
      },
      {
        "@type": "Question",
        "name": "Can I still get banned?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Using any automation tool, including Elite FUT SNIPER, can go against EA's terms and put your account at risk. Humanization++ is built to reduce that risk, and we have no ban reports to date, but we cannot guarantee your account will never be restricted. See our Terms of Service for details."
        }
      },
      {
        "@type": "Question",
        "name": "How many coins can I make?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "It depends on the market, your filters, your budget and how long you run it, so we cannot promise any amount. The free 2-day trial lets you test it yourself before you pay."
        }
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <header className="relative pt-12 pb-16 lg:pt-20 lg:pb-24 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-primary/5 blur-[120px] rounded-full -z-10 pointer-events-none"></div>
        <div className="absolute top-10 right-0 w-[300px] h-[300px] bg-blue-500/5 blur-[100px] rounded-full -z-10 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-3 bg-card/60 border border-primary/25 hover:border-primary/45 px-4 py-2 sm:py-1.5 rounded-2xl sm:rounded-full mb-7 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.4)] transition-all duration-300">
            <div className="flex items-center gap-2">
              <span className="text-[9px] font-black uppercase tracking-widest bg-primary text-dark px-2 py-0.5 rounded-md shadow-[0_0_10px_rgba(204,255,0,0.3)]">
                ORIGINAL CREATOR
              </span>
              <span className="text-xs font-semibold text-gray-300 flex items-center gap-1.5">
                By original lead developer behind
                <span className="inline-flex items-center gap-1.5 bg-primary/15 border border-primary/40 px-2.5 py-0.5 rounded-full text-white font-black shadow-[0_0_12px_rgba(204,255,0,0.2)]">
                  <Image 
                    alt="Jokers Bot Logo" 
                    width={16}
                    height={16}
                    className="w-4 h-4 rounded-full object-cover border border-primary/50" 
                    src="/jokersbot-avatar.webp" 
                  />
                  <span className="text-primary font-black">Jokers FUTSnipe Bot</span>
                </span>
              </span>
            </div>
            <div className="hidden sm:block w-[1px] h-3.5 bg-white/15"></div>
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-bold text-emerald-400 tracking-wide">
                Working with EA FC 27 Latest Updates
              </span>
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-5 tracking-tight leading-tight text-white">
            The Local Chrome Extension <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-white to-primary uppercase drop-shadow-[0_0_8px_rgba(204,255,0,0.35)]">
              FC 27
            </span> <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-white to-primary uppercase drop-shadow-[0_0_8px_rgba(204,255,0,0.35)]">
              FUT SNIPING BOT &amp; AUTOBUYER
            </span><br />
            Built for Speed &amp; Control.
          </h1>
          <p className="text-gray-400 text-base sm:text-lg max-w-xl mx-auto mb-7 leading-relaxed font-medium">
            Elite FUT SNIPER (v1.0.23) is a 100% local Chrome extension for the EA FC 27 &amp; FC 26 Ultimate Team Web App. Install directly from the Chrome Web Store for docked Side Panel controls, auto-sniping, auto-bidding, live FUTBIN/FUTGG price badges, and Humanization++ risk-reduction pacing.
          </p>
          <div className="flex flex-col sm:flex-row gap-3.5 justify-center items-center mb-8">
            <Link className="group relative px-7 py-3.5 bg-primary text-dark font-black text-base rounded-xl transition-all hover:scale-105 hover:shadow-[0_0_35px_rgba(204,255,0,0.4)] overflow-hidden" href="/register">
              <div className="absolute inset-0 w-full h-full bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              <span className="relative flex items-center gap-2">
                Start 2-Day Free Trial
                <ArrowRight className="w-5 h-5" />
              </span>
            </Link>
            <a
              className="px-7 py-3.5 bg-primary/10 border border-primary/40 text-primary font-bold text-base rounded-xl hover:bg-primary/20 transition-all flex items-center gap-2 backdrop-blur-sm"
              href="https://chromewebstore.google.com/detail/fc27-fut-sniping-bot-elit/mpagdplacbjpamnegeadoababpdijabk"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Puzzle className="w-5 h-5" />
              Add to Chrome
            </a>
            <a
              className="px-7 py-3.5 bg-white/5 border border-white/10 text-white font-bold text-base rounded-xl hover:bg-white/10 transition-all flex items-center gap-2 backdrop-blur-sm hover:border-primary/40 group"
              href="https://youtu.be/4XvOT_gckgg?si=y7iKNJmsgdON-9-f"
              target="_blank"
              rel="noopener noreferrer"
            >
              <PlayCircle className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
              Watch Demo
            </a>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm text-gray-400 font-medium border-t border-white/5 pt-6 sm:pt-8 max-w-4xl mx-auto">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4.5 h-4.5 text-primary" />
              Humanization++ Pacing · Built to Reduce Risk
            </div>
            <div className="hidden md:block w-1 h-1 bg-gray-700 rounded-full"></div>
            <div className="flex items-center gap-2">
              <Puzzle className="w-4.5 h-4.5 text-primary" />
              Chrome Web Store Extension (100% Local)
            </div>
            <div className="hidden md:block w-1 h-1 bg-gray-700 rounded-full"></div>
            <div className="flex items-center gap-2 bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
              <span className="text-[9px] font-black text-primary uppercase tracking-tighter mr-1">PROVEN LEGACY</span>
              <Image 
                alt="Jokers Bot Dev Team" 
                width={20}
                height={20}
                className="w-5 h-5 rounded-full object-cover border border-primary/40 shadow-sm" 
                src="/jokersbot-avatar.webp" 
              />
              <span className="text-white font-bold text-xs">Jokers FIFA SNIPE Bot Dev Team</span>
            </div>
          </div>
          <div className="mt-16 sm:mt-24 relative mx-auto max-w-4xl flex items-center justify-center">
            <div className="absolute size-[350px] rounded-full bg-primary/10 blur-[90px]"></div>
            
            <div className="relative w-full max-w-[380px] drop-shadow-[0_0_60px_rgba(198,255,61,0.18)] transition-transform duration-500 hover:scale-[1.02]">
              <div className="absolute -inset-3 rounded-2xl border border-primary/20 pointer-events-none"></div>
              
              {/* Main Bot Console UI */}
              <Image 
                alt="Elite FUT SNIPER side panel UI showing snipe filters, price range, and live stats" 
                width={600} 
                height={958} 
                className="w-full h-auto relative rounded-xl shadow-2xl z-10" 
                src="/product-screenshot-panel.png" 
                priority
              />

              {/* FLOATING PROOF 1 (LEFT): Yamal Snipe Price Stats */}
              <div className="absolute -left-16 sm:-left-44 lg:-left-56 top-1/6 w-[180px] sm:w-[240px] -rotate-6 drop-shadow-[0_20px_50px_rgba(0,0,0,0.9)] z-20 hover:-rotate-3 transition-all duration-300 group/left">
                <div className="relative rounded-2xl p-1 bg-[#090909] border border-emerald-500/50 shadow-[0_0_25px_rgba(16,185,129,0.2)] overflow-hidden">
                  <div className="bg-[#121212] px-3 py-1.5 border-b border-emerald-500/30 flex items-center justify-between text-xs">
                    <span className="text-emerald-400 font-bold flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span> SNIPE PROFIT
                    </span>
                    <span className="text-emerald-300 font-bold text-[11px] bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">+63k Profit</span>
                  </div>
                  <Image 
                    alt="Yamal 97 Snipe Price Stats Proof (Bought for 337,000)" 
                    width={292} 
                    height={339} 
                    quality={85}
                    className="w-full h-auto rounded-xl block" 
                    src="/yamal-snipe-proof-stats.png" 
                  />
                </div>
              </div>

              {/* FLOATING PROOF 2 (RIGHT): 97 Lamine Yamal TOTS Player Card */}
              <div className="absolute -right-14 sm:-right-36 lg:-right-48 -bottom-10 w-[150px] sm:w-[200px] rotate-6 drop-shadow-[0_20px_50px_rgba(0,0,0,0.9)] z-20 hover:rotate-12 transition-all duration-300 group/right">
                <div className="relative rounded-2xl p-1 bg-[#090909] border border-primary/50 shadow-[0_0_25px_rgba(204,255,0,0.2)] overflow-hidden">
                  <div className="bg-[#121212] px-2.5 py-1 border-b border-primary/30 text-center text-xs">
                    <span className="text-primary font-bold">⭐ 97 Yamal Sniped</span>
                  </div>
                  <Image 
                    alt="97 Lamine Yamal Rating TOTS Card Snipe Result" 
                    width={219} 
                    height={257} 
                    quality={85}
                    className="w-full h-auto rounded-xl block" 
                    src="/yamal-97-card.png" 
                  />
                </div>
              </div>

            </div>
          </div>
        </div>
      </header>

      <section className="py-24 bg-[#0A0A0A] relative" id="features">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-6">Why Our FUT Sniping Bot <span className="text-primary">Outperforms</span> Everything.</h2>
            <p className="text-gray-300 max-w-3xl mx-auto text-base sm:text-lg leading-relaxed font-normal">
              Elite FUT SNIPER outperforms competitor bots because it runs locally inside your browser rather than relying on external cloud servers. Developed by the legendary FIFASniping Bot Dev Team, this secure architecture eliminates datacenter ping latency, ensuring you snipe FC 27 &amp; FC 26 players in milliseconds without compromising account safety.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* FEATURED: Humanization++ Mode */}
            <div className="glass-card p-8 rounded-2xl md:col-span-2 lg:col-span-3 border-2 border-primary bg-gradient-to-r from-primary/[0.12] via-primary/[0.05] to-transparent shadow-[0_0_40px_rgba(204,255,0,0.15)] relative overflow-hidden group">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
                <div className="max-w-3xl">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-primary text-dark font-black flex items-center justify-center shadow-md">
                      <ShieldCheck className="w-7 h-7 text-dark" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-primary bg-primary/10 border border-primary/30 px-2.5 py-0.5 rounded-full">
                        Flagship Anti-Ban Engine
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-black text-white mt-1">
                        Humanization++ Mode
                      </h3>
                    </div>
                  </div>
                  <p className="text-gray-200 text-base leading-relaxed mb-6 font-normal">
                    Built in response to community reports of automation-related bans — goes beyond timing and simulates real mouse movement and clicks, so the bot interacts with the page the way a person actually would. Generates realistic mathematical Bézier curves, randomized micro-jitter movements, natural scroll pacing, and physical button click coordinates.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary text-dark font-black tracking-wider uppercase text-[11px]">
                      <CheckCircle2 className="w-4 h-4" />
                      Built to Reduce Risk
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 text-white font-bold border border-white/10">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                      Bézier Mouse Dynamics
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 text-white font-bold border border-white/10">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                      Randomized Micro-Jitter
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 text-white font-bold border border-white/10">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                      100% Local Chrome Execution
                    </span>
                  </div>
                </div>

                <div className="shrink-0 flex flex-col items-center justify-center p-6 rounded-2xl bg-dark/80 border border-white/10 text-center min-w-[200px]">
                  <span className="text-xs font-mono font-bold uppercase tracking-widest text-primary">Stealth Engine</span>
                  <span className="text-2xl font-black text-white font-display my-1">HUMAN++</span>
                  <span className="text-xs text-gray-300">No ban reports to date</span>
                </div>
              </div>
            </div>

            {/* Snipe Automatically */}
            <div className="glass-card p-8 rounded-2xl group hover:-translate-y-2 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                <Zap className="w-6 h-6 text-primary group-hover:text-black transition-colors" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Snipe Automatically</h3>
              <p className="text-gray-300 text-sm leading-relaxed font-normal">Our engine reacts in milliseconds, executing snipes faster than any human could possibly dream of.</p>
            </div>
            {/* List Automatically */}
            <div className="glass-card p-8 rounded-2xl group hover:-translate-y-2 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                <Tag className="w-6 h-6 text-primary group-hover:text-black transition-colors" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">List Automatically</h3>
              <p className="text-gray-300 text-sm leading-relaxed font-normal">Instant listing after sniping. Maximize your coin flow with immediate turnover of your inventory.</p>
            </div>
            {/* FUTBIN & FUTGG Integration */}
            <div className="glass-card p-8 rounded-2xl group hover:-translate-y-2 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                <Cpu className="w-6 h-6 text-primary group-hover:text-black transition-colors" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">FUTBIN &amp; FUTGG Integration</h3>
              <p className="text-gray-300 text-sm leading-relaxed font-normal">See real-time market prices from both FUTBIN and FUTGG directly in the Web App interface. Never miss a profitable deal again.</p>
            </div>
            {/* Stealth Technology */}
            <div className="glass-card p-8 rounded-2xl group hover:-translate-y-2 transition-all duration-300 border-primary/30 shadow-[0_0_20px_rgba(204,255,0,0.05)] ring-2 ring-primary/50 bg-primary/[0.03]">
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                <Shield className="w-6 h-6 text-primary group-hover:text-black transition-colors" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Stealth &amp; Security</h3>
              <p className="text-gray-300 text-sm leading-relaxed font-normal">
                <span className="text-primary font-bold">100% Local:</span> Runs directly in your browser session. Your EA password and cookies are never sent to third-party cloud servers.
              </p>
            </div>
            {/* Auto-Bidding Engine */}
            <div className="glass-card p-8 rounded-2xl group hover:-translate-y-2 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                <TrendingUp className="w-6 h-6 text-primary group-hover:text-black transition-colors" />
              </div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-primary/20 text-primary border border-primary/30">
                  New v1.0.23
                </span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Auto-Bidding Engine</h3>
              <p className="text-gray-300 text-sm leading-relaxed font-normal">
                Automatically place competitive bids on expiring transfer market auctions. Win high-value cards under market price with strict bid ceiling bounds.
              </p>
            </div>
            {/* Multi-Filter Search (Highlighted Feature) */}
            <div className="glass-card p-8 rounded-2xl group hover:-translate-y-2 transition-all duration-300 relative border-primary/45 shadow-[0_0_35px_rgba(204,255,0,0.12)] bg-gradient-to-b from-primary/[0.07] via-dark/40 to-transparent ring-1 ring-primary/30">
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center mb-6 text-black shadow-[0_0_20px_rgba(204,255,0,0.3)] group-hover:scale-105 transition-transform">
                <Filter className="w-6 h-6" />
              </div>
              <div className="flex flex-wrap items-center gap-1.5 mb-2">
                <span className="text-[10px] font-mono font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-primary text-black">
                  v1.0.23 All Filters
                </span>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-primary/20 text-primary border border-primary/30">
                  Multi-Target
                </span>
              </div>
              <h3 className="text-xl font-bold mb-2 text-white group-hover:text-primary transition-colors">
                Multi-Filter Search
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed font-normal mb-4">
                Execute simultaneous multi-target searches across every EA FC 27 transfer market parameter: Country/Nation, Club, League, Position, Quality (Gold, Silver, Bronze), Card Rarity (TOTW, Promos, Icons, Heroes), and specific Rating thresholds (83+, 84+, 88+).
              </p>
              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10 text-[10px] font-mono">
                <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-primary font-bold">Country</span>
                <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-primary font-bold">Club</span>
                <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-primary font-bold">League</span>
                <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-primary font-bold">Position</span>
                <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-primary font-bold">Rarity</span>
                <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-primary font-bold">83+ Fodder</span>
              </div>
            </div>
            {/* Consumables & Chem Style Options */}
            <div className="glass-card p-8 rounded-2xl group hover:-translate-y-2 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                <Sparkles className="w-6 h-6 text-primary group-hover:text-black transition-colors" />
              </div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-primary/20 text-primary border border-primary/30">
                  v1.0.23
                </span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Consumables &amp; Chem Styles</h3>
              <p className="text-gray-300 text-sm leading-relaxed font-normal">
                Filter consumables directly (Hunter, Shadow, Position, Contracts) or target player listings with valuable consumable options pre-applied for instant profit flips.
              </p>
            </div>
            {/* Snipe by Rating & Rarity */}
            <div className="glass-card p-8 rounded-2xl group hover:-translate-y-2 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                <Award className="w-6 h-6 text-primary group-hover:text-black transition-colors" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Rating &amp; Rarity Precision</h3>
              <p className="text-gray-300 text-sm leading-relaxed font-normal">
                Target specific player ratings (83+, 84+, 88+) and exact card rarities across tiers with surgical accuracy. Perfect for high-volume SBC fodder accumulation.
              </p>
            </div>
            {/* Profit Calculator */}
            <div className="glass-card p-8 rounded-2xl group hover:-translate-y-2 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                <TrendingUp className="w-6 h-6 text-primary group-hover:text-black transition-colors" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Profit Calculator</h3>
              <p className="text-gray-300 text-sm leading-relaxed font-normal">
                Track your earnings in real-time after EA&apos;s 5% transfer fee. Test margins anytime with our free{" "}
                <Link href="/tools/tax-calculator" className="text-primary hover:underline font-semibold">
                  EA 5% tax calculator
                </Link>
                .
              </p>
            </div>
            {/* Safe Sniping */}
            <div className="glass-card p-8 rounded-2xl group hover:-translate-y-2 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                <ShieldCheck className="w-6 h-6 text-primary group-hover:text-black transition-colors" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Safe Sniping</h3>
              <p className="text-gray-300 text-sm leading-relaxed font-normal">Comprehensive coin protection features designed to keep your club&apos;s balance safe while you automate.</p>
            </div>
            {/* Free Discord Filters & Daily Tips */}
            <div className="glass-card p-8 rounded-2xl group hover:-translate-y-2 transition-all duration-300 border-[#5865F2]/40 shadow-[0_0_25px_rgba(88,101,242,0.08)] bg-gradient-to-br from-[#5865F2]/[0.08] to-transparent">
              <div className="w-12 h-12 rounded-xl bg-[#5865F2]/20 flex items-center justify-center mb-6 group-hover:bg-[#5865F2] transition-colors">
                <MessageSquare className="w-6 h-6 text-[#8EA1FF] group-hover:text-white transition-colors" />
              </div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#5865F2]/20 text-[#A5B4FC] border border-[#5865F2]/30">
                  Community Alpha
                </span>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/20">
                  Free Daily Drops
                </span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Free Discord Filters &amp; Tips</h3>
              <p className="text-gray-300 text-sm leading-relaxed font-normal">
                Daily free low-budget trading filters, market tricks, and coin-making tips shared inside our Discord. Make more coins daily with beginner-friendly setups and live flip alerts.
              </p>
            </div>
            {/* Yearly Plan */}
            <div className="glass-card p-8 rounded-2xl group hover:-translate-y-2 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                <CalendarCheck className="w-6 h-6 text-primary group-hover:text-black transition-colors" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Simple Yearly Plan</h3>
              <p className="text-gray-300 text-sm leading-relaxed font-normal">€19.90 per year with full access, valid across game version updates. Renews yearly — cancel anytime.</p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/fc27-fut-sniping-bot-autobuyer-features"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-dark font-black text-sm uppercase tracking-widest hover:scale-105 transition-all shadow-[0_0_25px_rgba(204,255,0,0.3)]"
            >
              View Full 12-Module Feature Suite
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ELITE FUT SNIPER FEATURES — FC27 Autobuyer angle for homepage */}
      <div className="max-w-6xl mx-auto">
        <EliteFeaturesSection
          badge="FC 27 Autobuyer Capabilities"
          headingPre="Everything You Need to"
          headingHighlight="Dominate FC 27"
          description="Auto-snipe, auto-bid, auto-list — powered by a local Chrome extension that runs directly in your browser. No cloud servers, no account risk, just pure transfer market domination."
          ctaLabel="Start Free Trial"
          ctaHref="/register"
          secondaryLabel="Explore All 12 Modules"
          secondaryHref="/fc27-fut-sniping-bot-autobuyer-features"
          imageSrc="/snipe-guide-bot-advanced.png"
          imageAlt="Elite FUT SNIPER FC 27 autobuyer — advanced configuration mode with anti-ban sleep settings and auto-list margin"
          imagePill="FC 27 Bot Settings"
          sectionId="homepage-features"
        />
      </div>

      <section className="py-24 bg-dark relative overflow-hidden" id="comparison">
        <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "30px 30px" }}></div>
        <div className="max-w-5xl mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-6xl font-black mb-6">Elite FUT Sniper vs. <span className="text-primary">Competitor Bots</span></h2>
            <p className="text-gray-400 text-lg max-w-3xl mx-auto">
              Unlike cloud-based competitor bots that risk your account via server-side pings, Elite FUT SNIPER is a 100% local Chrome extension. Engineered with sub-20ms speed, Humanization++ anti-ban stealth, and native support for the latest EA FC 27 &amp; FC 26 updates.
            </p>
          </div>
          <div className="glass-card rounded-[2.5rem] overflow-hidden border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 bg-white/5">
                    <th className="py-8 px-8 text-gray-400 font-bold text-xs uppercase tracking-[0.2em]">Core Capability</th>
                    <th className="py-8 px-8 text-primary font-black text-center bg-primary/5 border-l border-r border-primary/20">
                      <div className="flex flex-col items-center">
                        <span className="text-[10px] uppercase tracking-[0.3em] text-primary/60 mb-2">The Gold Standard</span>
                        <span className="text-2xl tracking-tighter">ELITE FUT SNIPER</span>
                      </div>
                    </th>
                    <th className="py-8 px-8 text-gray-400 font-bold text-xs uppercase tracking-[0.2em] text-center">Typical Bots</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  <tr className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-6 px-8 font-bold text-white">EA FC 27 Native Support</td>
                    <td className="py-6 px-8 text-center bg-primary/5 border-l border-r border-primary/10">
                      <CheckCircle2 className="w-8 h-8 text-primary mx-auto" />
                    </td>
                    <td className="py-6 px-8 text-center">
                      <XCircle className="w-8 h-8 text-red-500/50 mx-auto" />
                    </td>
                  </tr>
                  <tr className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-6 px-8 font-bold text-white">20ms Search Speed</td>
                    <td className="py-6 px-8 text-center bg-primary/5 border-l border-r border-primary/10">
                      <CheckCircle2 className="w-8 h-8 text-primary mx-auto" />
                    </td>
                    <td className="py-6 px-8 text-center">
                      <XCircle className="w-8 h-8 text-red-500/50 mx-auto" />
                    </td>
                  </tr>
                  <tr className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-6 px-8 font-bold text-white">Zero Password Sharing (100% Local)</td>
                    <td className="py-6 px-8 text-center bg-primary/5 border-l border-r border-primary/10">
                      <CheckCircle2 className="w-8 h-8 text-primary mx-auto" />
                    </td>
                    <td className="py-6 px-8 text-center">
                      <XCircle className="w-8 h-8 text-red-500/50 mx-auto" />
                    </td>
                  </tr>
                  <tr className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-6 px-8 font-bold text-white">Humanization++ Anti-Ban Tech</td>
                    <td className="py-6 px-8 text-center bg-primary/5 border-l border-r border-primary/10">
                      <CheckCircle2 className="w-8 h-8 text-primary mx-auto" />
                    </td>
                    <td className="py-6 px-8 text-center">
                      <XCircle className="w-8 h-8 text-red-500/50 mx-auto" />
                    </td>
                  </tr>
                  <tr className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-6 px-8 font-bold text-white">Auto-Bidding &amp; Multi-Filter Search</td>
                    <td className="py-6 px-8 text-center bg-primary/5 border-l border-r border-primary/10">
                      <CheckCircle2 className="w-8 h-8 text-primary mx-auto" />
                    </td>
                    <td className="py-6 px-8 text-center">
                      <XCircle className="w-8 h-8 text-red-500/50 mx-auto" />
                    </td>
                  </tr>
                  <tr className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-6 px-8 font-bold text-white">FUTBIN &amp; FUTGG Live Price Overlay</td>
                    <td className="py-6 px-8 text-center bg-primary/5 border-l border-r border-primary/10">
                      <CheckCircle2 className="w-8 h-8 text-primary mx-auto" />
                    </td>
                    <td className="py-6 px-8 text-center">
                      <XCircle className="w-8 h-8 text-red-500/50 mx-auto" />
                    </td>
                  </tr>
                  <tr className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-6 px-8 font-bold text-white">Auto List &amp; 5% EA Tax Net Formula</td>
                    <td className="py-6 px-8 text-center bg-primary/5 border-l border-r border-primary/10">
                      <CheckCircle2 className="w-8 h-8 text-primary mx-auto" />
                    </td>
                    <td className="py-6 px-8 text-center">
                      <XCircle className="w-8 h-8 text-red-500/50 mx-auto" />
                    </td>
                  </tr>
                  <tr className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-6 px-8 font-bold text-white">
                      <div>
                        <span>Daily Discord Trading Filters &amp; Coin Tips</span>
                        <span className="block text-xs text-gray-400 font-normal mt-0.5">Free daily low-budget filters, tricks &amp; VIP pro alpha drops</span>
                      </div>
                    </td>
                    <td className="py-6 px-8 text-center bg-primary/5 border-l border-r border-primary/10">
                      <CheckCircle2 className="w-8 h-8 text-primary mx-auto" />
                    </td>
                    <td className="py-6 px-8 text-center">
                      <XCircle className="w-8 h-8 text-red-500/50 mx-auto" />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 relative" id="pricing">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-4">FUT Sniping Bot &amp; Autobuyer <span className="text-primary">Pricing</span></h2>
            <p className="text-gray-400">Simple pricing. No hidden fees. No monthly charges — cancel anytime.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="glass-card rounded-3xl p-8 flex flex-col relative group" data-purpose="pricing-card">
              <div className="mb-8">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-3">
                  2-Day Full Access
                </div>
                <h3 className="text-xl font-bold mb-2 text-white">Free Trial</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-black text-white">€0</span>
                  <span className="text-gray-400 font-medium">/ 2 days</span>
                </div>
                <p className="text-sm text-gray-400 mt-4">
                  2 days of free access to every feature. Test the full bot, Humanization++ included, before you pay.
                </p>
              </div>
              <ul className="space-y-4 mb-10 flex-grow">
                <li className="flex items-center gap-3 text-sm text-gray-300">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  2 Days Free Access to All Features
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-300">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  All Filters
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-300">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  1 Active Device
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-300">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white font-medium">Free Discord Trading Filters</span>
                    <span className="block text-xs text-gray-400 mt-0.5">
                      Daily free low-budget trading filters, tricks &amp; coin-making tips
                    </span>
                  </div>
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-300">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  Multi-Tab Sniping
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-300">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  Humanization++ Anti-Ban Tech Included
                </li>
              </ul>
              <Link className="block text-center py-4 rounded-xl border border-white/10 hover:bg-white/5 transition-all font-bold text-white" href="/register">
                Start 2-Day Free Trial
              </Link>
            </div>
            <div className="glass-card rounded-3xl p-8 flex flex-col border-primary/40 bg-primary/5 relative overflow-hidden shadow-[0_0_40px_rgba(204,255,0,0.05)] transform md:-translate-y-4" data-purpose="pricing-card">
              <div className="absolute top-0 right-0">
                <div className="bg-primary text-dark text-[10px] font-black px-4 py-1.5 rounded-bl-xl uppercase tracking-wider">
                  Best Value
                </div>
              </div>
              <div className="mb-6 relative z-10">
                <h3 className="text-xl font-bold mb-3 text-white">Pro Sniper</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-black text-white">€19.90</span>
                  <span className="text-gray-400 line-through text-lg decoration-2 decoration-red-500/50">€49.90</span>
                </div>
                <div className="mt-3 inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold px-3 py-1.5 rounded-full">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  Per Year · Cancel Anytime · FC 27 &amp; FC 26
                </div>

                <div className="mt-5 rounded-xl border border-amber-400/30 bg-amber-400/[0.06] px-4 py-3.5">
                  <div className="flex items-center gap-2 mb-2.5">
                    <Flame className="w-4 h-4 text-amber-400 shrink-0" />
                    <span className="text-amber-400 font-black text-sm uppercase tracking-wide">
                      {PRICE_TIER.threshold - PRICE_TIER.sold} Spots Left at €19.90
                    </span>
                  </div>
                  <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-amber-400 to-red-500 transition-all"
                      style={{ width: `${(PRICE_TIER.sold / PRICE_TIER.threshold) * 100}%` }}
                    ></div>
                  </div>
                  <div className="flex items-center justify-between text-xs mt-2">
                    <span className="text-gray-400">{PRICE_TIER.sold}/{PRICE_TIER.threshold} sold</span>
                    <span className="font-bold text-white">Next price: €{PRICE_TIER.nextPrice.toFixed(2)}</span>
                  </div>
                </div>
              </div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-gray-300 mb-4 relative z-10">
                What&apos;s included
              </p>
              <ul className="space-y-3.5 mb-8 flex-grow relative z-10 divide-y divide-white/5">
                <li className="flex items-center gap-3 text-sm font-medium text-white pt-3.5 first:pt-0">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  Advanced Logic
                </li>
                <li className="flex items-center gap-3 text-sm font-medium text-white pt-3.5 first:pt-0">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  Free Player Snipe Filters
                </li>
                <li className="flex items-center gap-3 text-sm font-medium text-white pt-3.5 first:pt-0">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  Up to 2 Active Devices
                </li>
                <li className="flex items-center gap-3 text-sm font-medium text-white pt-3.5 first:pt-0">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  Multi-Tab Local Sniping
                </li>
                <li className="flex items-start gap-3 text-sm font-medium text-white pt-3.5 first:pt-0">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>
                    Humanization++ Anti-Ban Engine
                    <span className="block text-xs text-gray-400 font-normal mt-0.5">
                      Built to reduce detection risk (no ban reports to date; all automation carries risk)
                    </span>
                  </span>
                </li>
                <li className="pt-3.5 first:pt-0">
                  <div className="rounded-2xl p-4 bg-gradient-to-br from-[#5865F2]/20 via-[#5865F2]/10 to-primary/10 border border-[#5865F2]/40 relative overflow-hidden group/discord shadow-[0_0_20px_rgba(88,101,242,0.15)]">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-[#5865F2] flex items-center justify-center text-white shrink-0 shadow-sm">
                          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                            <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.093.252-.19.373-.287a.075.075 0 0 1 .078-.01c3.927 1.793 8.18 1.793 12.061 0a.075.075 0 0 1 .079.009c.12.098.245.195.372.288a.077.077 0 0 1-.006.128 12.299 12.299 0 0 1-1.873.891.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
                          </svg>
                        </div>
                        <span className="font-bold text-white text-sm">Paid-Member Discord Access</span>
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-[#5865F2] text-white text-[9px] font-black uppercase tracking-wider">
                        VIP Alpha
                      </span>
                    </div>
                    <ul className="space-y-1.5 text-xs text-gray-300 mt-2.5 pt-2.5 border-t border-white/10">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                        <span>Daily high-margin meta snipe filters &amp; price alerts</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                        <span>Daily low-budget trading tips, market tricks &amp; coin methods</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                        <span>Direct 1-on-1 developer support &amp; private trading lounge</span>
                      </li>
                    </ul>
                  </div>
                </li>
                <li className="flex items-center gap-3 text-sm font-medium text-white pt-3.5 first:pt-0">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  Priority Updates &amp; Immediate Patch Access
                </li>
                <li className="flex items-center gap-3 text-sm font-medium text-white pt-3.5 first:pt-0">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  10M+ Coins Earning Potential
                </li>
                <li className="flex items-center gap-3 text-sm font-medium text-white pt-3.5 first:pt-0">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  Live FUTBIN &amp; FUTGG Price Badges + Auto-Updates
                </li>
                <li className="flex items-center gap-3 text-sm font-medium text-white pt-3.5 first:pt-0">
                  <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                  Mobile App Access add-on · +€10/year
                  <span className="text-[10px] text-amber-400 bg-amber-400/10 border border-amber-400/30 px-1.5 py-0.5 rounded uppercase tracking-wide">Soon</span>
                </li>
              </ul>
              <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-primary/10 to-transparent pointer-events-none"></div>
              <Link
                className="relative z-10 block text-center py-4 rounded-xl bg-primary text-dark font-black hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_0_20px_rgba(204,255,0,0.3)]"
                href="/dashboard?buy=1"
              >
                Get Pro Sniper Access
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#080808] border-t border-white/5 relative overflow-hidden" id="reviews">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-purple-600/10 blur-[150px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/20 px-3.5 py-1.5 rounded-full text-xs font-bold text-purple-400 mb-4">
              <svg className="w-4 h-4 fill-current text-[#5865F2]" viewBox="0 0 24 24">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.093.252-.19.373-.287a.075.075 0 0 1 .078-.01c3.927 1.793 8.18 1.793 12.061 0a.075.075 0 0 1 .079.009c.12.098.245.195.372.288a.077.077 0 0 1-.006.128 12.299 12.299 0 0 1-1.873.891.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.078.078 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
              </svg>
              VERIFIED TRADER &amp; DISCORD REVIEWS
            </div>
            <h2 className="text-4xl md:text-6xl font-black mb-4 text-white">Real <span className="text-purple-400">Community Reviews</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base">Authentic feedback, 5-star ratings, and live snipe proof shared directly by our Ultimate Team traders.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            
            {/* SCREENSHOT 1: _mesirve_ */}
            <figure className="relative group rounded-2xl p-1 bg-[#0d0d0d] border border-white/10 shadow-xl overflow-hidden hover:border-purple-500/40 hover:-translate-y-1 transition-all duration-300 flex flex-col">
              <div className="bg-[#141414] px-3.5 py-2 border-b border-white/10 flex items-center justify-between text-xs">
                <span className="text-purple-400 font-bold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span> _mesirve_
                </span>
                <span className="text-amber-400 font-semibold text-[11px]">⭐ 5-Star Review</span>
              </div>
              <div className="p-1 flex-1 flex items-center justify-center bg-[#050505]">
                <Image 
                  src="/discord-review-1.png" 
                  alt="Discord Review by _mesirve_: You brighten people's lives by creating these extensions for FC26. 5 stars."
                  width={1024}
                  height={657}
                  className="w-full h-auto rounded-xl"
                  priority
                />
              </div>
              <figcaption className="px-3.5 py-2.5 border-t border-white/5">
                <blockquote className="text-gray-300 text-xs leading-relaxed italic">&ldquo;You brighten people&apos;s lives by creating these extensions for FC26. 5 stars.&rdquo;</blockquote>
                <cite className="text-purple-400 text-[10px] font-bold not-italic mt-1 block">— _mesirve_, Elite FUT SNIPER Discord</cite>
              </figcaption>
            </figure>

            {/* SCREENSHOT 2: George CHICKELDAY Gumroad Review */}
            <figure className="relative group rounded-2xl p-1 bg-[#0d0d0d] border border-white/10 shadow-xl overflow-hidden hover:border-purple-500/40 hover:-translate-y-1 transition-all duration-300 flex flex-col">
              <div className="bg-[#141414] px-3.5 py-2 border-b border-white/10 flex items-center justify-between text-xs">
                <span className="text-purple-400 font-bold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span> George CHICKELDAY
                </span>
                <span className="text-amber-400 font-semibold text-[11px]">⭐ 5-Star Verified Buyer</span>
              </div>
              <div className="p-1 flex-1 flex items-center justify-center bg-[#050505]">
                <Image 
                  src="/gumroad-review-george.webp" 
                  alt="Gumroad Review by George CHICKELDAY: This honestly is the best bot I have ever used it 100% gets me the cards im looking for with no problem and I am currently up 200k profit with the snipes i have done in the past 2 days of using it"
                  width={1024}
                  height={863}
                  className="w-full h-auto rounded-xl"
                />
              </div>
              <figcaption className="px-3.5 py-2.5 border-t border-white/5">
                <blockquote className="text-gray-300 text-xs leading-relaxed italic">&ldquo;This honestly is the best bot I have ever used it 100% gets me the cards im looking for with no problem and I am currently up 200k profit with the snipes i have done in the past 2 days of using it &rdquo;</blockquote>
                <cite className="text-purple-400 text-[10px] font-bold not-italic mt-1 block">— George CHICKELDAY, Verified Gumroad Review</cite>
              </figcaption>
            </figure>

            {/* SCREENSHOT 3: faresislol */}
            <figure className="relative group rounded-2xl p-1 bg-[#0d0d0d] border border-white/10 shadow-xl overflow-hidden hover:border-purple-500/40 hover:-translate-y-1 transition-all duration-300 flex flex-col">
              <div className="bg-[#141414] px-3.5 py-2 border-b border-white/10 flex items-center justify-between text-xs">
                <span className="text-purple-400 font-bold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span> faresislol
                </span>
                <span className="text-amber-400 font-semibold text-[11px]">⭐ Goated Review</span>
              </div>
              <div className="p-1 flex-1 flex items-center justify-center bg-[#050505]">
                <Image 
                  src="/discord-review-2.png" 
                  alt="Discord Review by faresislol: alr thanks bro your goated ill give u a 5 star review"
                  width={694}
                  height={368}
                  className="w-full h-auto rounded-xl"
                />
              </div>
              <figcaption className="px-3.5 py-2.5 border-t border-white/5">
                <blockquote className="text-gray-300 text-xs leading-relaxed italic">&ldquo;alr thanks bro your goated ill give u a 5 star review&rdquo;</blockquote>
                <cite className="text-purple-400 text-[10px] font-bold not-italic mt-1 block">— faresislol, Elite FUT SNIPER Discord</cite>
              </figcaption>
            </figure>

            {/* SCREENSHOT 4: Ry4n Discord Snipe Proof */}
            <figure className="relative group rounded-2xl p-1 bg-[#0d0d0d] border border-white/10 shadow-xl overflow-hidden hover:border-purple-500/40 hover:-translate-y-1 transition-all duration-300 flex flex-col">
              <div className="bg-[#141414] px-3.5 py-2 border-b border-white/10 flex items-center justify-between text-xs">
                <span className="text-purple-400 font-bold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span> Ry4n
                </span>
                <span className="text-emerald-400 font-semibold text-[11px]">⚡ 19.5k Profit in 1m 11s</span>
              </div>
              <div className="p-1 flex-1 flex items-center justify-center bg-[#050505]">
                <Image 
                  src="/discord-review-ry4n.webp" 
                  alt="Discord Snipe Proof by Ry4n: cheap snipe get too it. Sniped 86 Pau Cubarsi for 8,400 coins, 4 cards bought in 1m 11s with 19,495 profit"
                  width={1024}
                  height={1008}
                  className="w-full h-auto rounded-xl"
                />
              </div>
              <figcaption className="px-3.5 py-2.5 border-t border-white/5">
                <blockquote className="text-gray-300 text-xs leading-relaxed italic">&ldquo;cheap snipe get too it&rdquo; <span className="text-emerald-400 font-medium not-italic text-[11px] block mt-0.5">86 CB Pau Cubarsí sniped for 8,400 • 4 cards bought in 1:11 with 19,495 profit</span></blockquote>
                <cite className="text-purple-400 text-[10px] font-bold not-italic mt-1 block">— Ry4n, Elite FUT SNIPER Discord</cite>
              </figcaption>
            </figure>

            {/* SCREENSHOT 5: Patrunjel Regele */}
            <figure className="relative group rounded-2xl p-1 bg-[#0d0d0d] border border-white/10 shadow-xl overflow-hidden hover:border-purple-500/40 hover:-translate-y-1 transition-all duration-300 flex flex-col">
              <div className="bg-[#141414] px-3.5 py-2 border-b border-white/10 flex items-center justify-between text-xs">
                <span className="text-purple-400 font-bold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span> Patrunjel Regele
                </span>
                <span className="text-emerald-400 font-semibold text-[11px]">Verified Tester</span>
              </div>
              <div className="p-1 flex-1 flex items-center justify-center bg-[#050505]">
                <Image 
                  src="/discord-review-4.png" 
                  alt="Discord Review by Patrunjel Regele: The menu for the sniper is great I really like it. The sniping itself works."
                  width={794}
                  height={570}
                  className="w-full h-auto rounded-xl"
                />
              </div>
              <figcaption className="px-3.5 py-2.5 border-t border-white/5">
                <blockquote className="text-gray-300 text-xs leading-relaxed italic">&ldquo;The menu for the sniper is great I really like it. The sniping itself works.&rdquo;</blockquote>
                <cite className="text-purple-400 text-[10px] font-bold not-italic mt-1 block">— Patrunjel Regele, Elite FUT SNIPER Discord</cite>
              </figcaption>
            </figure>

            {/* SCREENSHOT 6: astroa */}
            <figure className="relative group rounded-2xl p-1 bg-[#0d0d0d] border border-white/10 shadow-xl overflow-hidden hover:border-purple-500/40 hover:-translate-y-1 transition-all duration-300 flex flex-col">
              <div className="bg-[#141414] px-3.5 py-2 border-b border-white/10 flex items-center justify-between text-xs">
                <span className="text-purple-400 font-bold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span> astroa
                </span>
                <span className="text-primary font-semibold text-[11px]">BSS Member</span>
              </div>
              <div className="p-1 flex-1 flex items-center justify-center bg-[#050505]">
                <Image 
                  src="/discord-review-3.png" 
                  alt="Discord Review by astroa: yes its very good"
                  width={806}
                  height={544}
                  className="w-full h-auto rounded-xl"
                />
              </div>
              <figcaption className="px-3.5 py-2.5 border-t border-white/5">
                <blockquote className="text-gray-300 text-xs leading-relaxed italic">&ldquo;yes its very good&rdquo;</blockquote>
                <cite className="text-purple-400 text-[10px] font-bold not-italic mt-1 block">— astroa, Elite FUT SNIPER Discord</cite>
              </figcaption>
            </figure>

            {/* SCREENSHOT 7: Phantom Yamal Snipe */}
            <figure className="relative group rounded-2xl p-1 bg-[#0d0d0d] border border-white/10 shadow-xl overflow-hidden hover:border-purple-500/40 hover:-translate-y-1 transition-all duration-300 flex flex-col">
              <div className="bg-[#141414] px-3.5 py-2 border-b border-white/10 flex items-center justify-between text-xs">
                <span className="text-purple-400 font-bold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span> Phantom (GENO)
                </span>
                <span className="text-purple-300 font-semibold text-[11px]">🔥 TOTS Yamal Snipe</span>
              </div>
              <div className="p-1 flex-1 flex items-center justify-center bg-[#050505]">
                <Image 
                  src="/discord-review-card.png" 
                  alt="Discord Review by Phantom: Bro it works I sniped TOTS YAMAL twice for 300k"
                  width={686}
                  height={302}
                  className="w-full h-auto rounded-xl"
                />
              </div>
              <figcaption className="px-3.5 py-2.5 border-t border-white/5">
                <blockquote className="text-gray-300 text-xs leading-relaxed italic">&ldquo;Bro it works I sniped TOTS YAMAL twice for 300k&rdquo;</blockquote>
                <cite className="text-purple-400 text-[10px] font-bold not-italic mt-1 block">— Phantom (GENO), Elite FUT SNIPER Discord</cite>
              </figcaption>
            </figure>

            {/* SCREENSHOT 8: Phantom Quick Coins Review */}
            <figure className="relative group rounded-2xl p-1 bg-[#0d0d0d] border border-white/10 shadow-xl overflow-hidden hover:border-purple-500/40 hover:-translate-y-1 transition-all duration-300 flex flex-col">
              <div className="bg-[#141414] px-3.5 py-2 border-b border-white/10 flex items-center justify-between text-xs">
                <span className="text-purple-400 font-bold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span> Phantom (GENO)
                </span>
                <span className="text-amber-400 font-semibold text-[11px]">⚡ Best Bot I Use</span>
              </div>
              <div className="p-1 flex-1 flex items-center justify-center bg-[#050505]">
                <Image 
                  src="/discord-review-5.png" 
                  alt="Discord Review by Phantom: this is the best one I use because I made the most quick coins"
                  width={598}
                  height={172}
                  className="w-full h-auto rounded-xl"
                />
              </div>
              <figcaption className="px-3.5 py-2.5 border-t border-white/5">
                <blockquote className="text-gray-300 text-xs leading-relaxed italic">&ldquo;this is the best one I use because I made the most quick coins&rdquo;</blockquote>
                <cite className="text-purple-400 text-[10px] font-bold not-italic mt-1 block">— Phantom (GENO), Elite FUT SNIPER Discord</cite>
              </figcaption>
            </figure>

            {/* SCREENSHOT 9: Phantom 97 Yamal Snipe + 1M Coins Balance Proof */}
            <figure className="relative group rounded-2xl p-1 bg-[#0d0d0d] border border-white/10 shadow-xl overflow-hidden hover:border-purple-500/40 hover:-translate-y-1 transition-all duration-300 flex flex-col md:col-span-2 lg:col-span-1">
              <div className="bg-[#141414] px-3.5 py-2 border-b border-white/10 flex items-center justify-between text-xs">
                <span className="text-purple-400 font-bold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span> Phantom (GENO)
                </span>
                <span className="text-emerald-400 font-semibold text-[11px]">💰 1,005,378 Coins Balance</span>
              </div>
              <div className="p-1 flex-1 flex items-center justify-center bg-[#050505]">
                <Image 
                  src="/discord-review-6.png" 
                  alt="Discord Proof by Phantom: 97 Lamine Yamal card snipe and 1,005,378 coins balance"
                  width={491}
                  height={876}
                  className="w-full h-auto max-h-[380px] object-contain rounded-xl"
                />
              </div>
              <figcaption className="px-3.5 py-2.5 border-t border-white/5">
                <blockquote className="text-gray-300 text-xs leading-relaxed italic">&ldquo;Account balance over 1,000,000 coins with 97 TOTS Yamal in club.&rdquo;</blockquote>
                <cite className="text-purple-400 text-[10px] font-bold not-italic mt-1 block">— Phantom (GENO), Elite FUT SNIPER Discord</cite>
              </figcaption>
            </figure>

          </div>

          {/* COMMUNITY & GITHUB CTA */}
          <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="https://discord.gg/Rkb9nF6WG6" 
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#5865F2] hover:bg-[#4752C4] text-white font-bold px-8 py-3.5 rounded-xl shadow-lg transition-all hover:scale-105 text-sm w-full sm:w-auto justify-center"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.093.252-.19.373-.287a.075.075 0 0 1 .078-.01c3.927 1.793 8.18 1.793 12.061 0a.075.075 0 0 1 .079.009c.12.098.245.195.372.288a.077.077 0 0 1-.006.128 12.299 12.299 0 0 1-1.873.891.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.078.078 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
              </svg>
              Join 5,000+ Traders on Discord
            </Link>
            <Link 
              href="https://github.com/elitefutbot/elitefutbot-web"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-white/10 hover:bg-white/20 text-white font-bold px-8 py-3.5 rounded-xl shadow-lg transition-all hover:scale-105 text-sm border border-white/10 w-full sm:w-auto justify-center"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
              </svg>
              Star on GitHub
            </Link>
          </div>
        </div>
      </section>

      <section className="py-24 bg-dark" id="faq">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 px-3 py-1 rounded-full text-xs font-bold text-primary mb-4">
              <HelpCircle className="w-3.5 h-3.5" />
              FAQ &amp; SEARCH INSIGHTS
            </div>
            <h2 className="text-3xl md:text-5xl font-black mb-4">Frequently Asked <span className="text-primary">Questions</span></h2>
            <p className="text-gray-400 max-w-3xl mx-auto">Find comprehensive answers about our FC 27 &amp; FC 26 sniping bot, autobuyer features, and security protocols below. Learn why our local Chrome extension architecture provides faster market search speeds, eliminates EA ban risks, and operates without ever requesting your Ultimate Team account passwords.</p>
          </div>
          <div className="space-y-4">
            <div className="glass-card rounded-2xl overflow-hidden border border-white/10 hover:border-primary/30 transition-all">
              <button type="button" aria-expanded="true" className="w-full flex items-center justify-between p-6 text-left focus:outline-none">
                <span className="font-bold text-white">What makes this the Best FIFA Sniping Bot for FC 27 &amp; FC 26?</span>
                <ChevronDown className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
              </button>
              <div className="px-6 pb-6 text-gray-400 text-sm">
                Our bot is designed as a native Chrome Extension that injects directly into the EA Web App. Running locally means your login credentials and session tokens never leave your computer, offering unmatched security and 20ms search speeds.
              </div>
            </div>
            <div className="glass-card rounded-2xl overflow-hidden border border-white/10 hover:border-primary/30 transition-all">
              <button type="button" aria-expanded="true" className="w-full flex items-center justify-between p-6 text-left focus:outline-none">
                <span className="font-bold text-white">Is there an FC 27 &amp; FC 26 Autobuyer feature included?</span>
                <ChevronDown className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
              </button>
              <div className="px-6 pb-6 text-gray-400 text-sm">
                Yes! We have already optimized our local autobuyer engine for the launch, ensuring your <strong>FC 27 &amp; FC 26 Autobuyer</strong> capabilities are ready on day one directly within your browser extension.
              </div>
            </div>
            <div className="glass-card rounded-2xl overflow-hidden border border-white/10 hover:border-primary/30 transition-all">
              <button type="button" aria-expanded="true" className="w-full flex items-center justify-between p-6 text-left focus:outline-none">
                <span className="font-bold text-white">What is the difference between a FUT Snipe Bot and a FUT Autobuyer?</span>
                <ChevronDown className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
              </button>
              <div className="px-6 pb-6 text-gray-400 text-sm">
                A <strong>FUT Snipe Bot</strong> specifically targets undervalued player listings on the EA FC Web App using millisecond filter refreshes (sniping), whereas a <strong>FUT Autobuyer</strong> automates broader trading tasks like mass buying fodder, automatic listing, and continuous market monitoring. Elite FUT SNIPER combines both powerful capabilities into one unified Chrome extension.
              </div>
            </div>
            <div className="glass-card rounded-2xl overflow-hidden border border-white/10 hover:border-primary/30 transition-all">
              <button type="button" aria-expanded="true" className="w-full flex items-center justify-between p-6 text-left focus:outline-none">
                <span className="font-bold text-white">Why is a local Chrome Extension safer than cloud-based FIFA sniping bots?</span>
                <ChevronDown className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
              </button>
              <div className="px-6 pb-6 text-gray-400 text-sm">
                Cloud-based bots require you to upload your EA account credentials and session tokens to external servers, creating massive security and ban risks. Our local <strong>Chrome Extension FIFA Sniping Bot</strong> executes 100% locally inside your active browser session, utilizing stealth behavioral delays and anti-ban jitter algorithms to protect your club.
              </div>
            </div>
            <div className="glass-card rounded-2xl overflow-hidden border border-white/10 hover:border-primary/30 transition-all">
              <button type="button" aria-expanded="true" className="w-full flex items-center justify-between p-6 text-left focus:outline-none">
                <span className="font-bold text-white">Does Elite FUT SNIPER support FC 27, FC 26, and FC 25 Web Apps?</span>
                <ChevronDown className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
              </button>
              <div className="px-6 pb-6 text-gray-400 text-sm">
                Yes! Elite FUT SNIPER is engineered for total cross-title compatibility across <strong>FC 27, FC 26, and FC 25</strong>. Our team continuously updates search filters and Web App adapters so your <strong>FC 27 &amp; FC 26 Autobuyer</strong> features stay operational across every game update.
              </div>
            </div>
            <div className="glass-card rounded-2xl overflow-hidden border border-white/10 hover:border-primary/30 transition-all">
              <button type="button" aria-expanded="true" className="w-full flex items-center justify-between p-6 text-left focus:outline-none">
                <span className="font-bold text-white">Does Elite FUT SNIPER include live FUTBIN and FUTGG price badges?</span>
                <ChevronDown className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
              </button>
              <div className="px-6 pb-6 text-gray-400 text-sm">
                Yes. Elite FUT SNIPER overlays live <strong>FUTBIN and FUTGG</strong>{" "}market valuations directly on EA FC 27 &amp; FC 26 Web App cards, pairs them with auto-sniping, auto-bidding, multi-filter search, and 5% tax-aware relisting, and updates automatically via the Chrome Web Store.
              </div>
            </div>
            <div className="glass-card rounded-2xl overflow-hidden border border-white/10 hover:border-primary/30 transition-all">
              <button type="button" aria-expanded="true" className="w-full flex items-center justify-between p-6 text-left focus:outline-none">
                <span className="font-bold text-white">Is it really a Safe Sniping Bot?</span>
                <ChevronDown className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
              </button>
              <div className="px-6 pb-6 text-gray-400 text-sm">
                Using any automation tool carries risk under EA&apos;s terms. Elite FUT SNIPER runs locally inside your Chrome browser (no EA password sharing) and uses Humanization++ timing and mouse curves to reduce detection risk, with no ban reports to date.
              </div>
            </div>
            <div className="glass-card rounded-2xl overflow-hidden border border-white/10 hover:border-primary/30 transition-all">
              <button type="button" aria-expanded="true" className="w-full flex items-center justify-between p-6 text-left focus:outline-none">
                <span className="font-bold text-white">How do I start the 2-day free trial?</span>
                <ChevronDown className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
              </button>
              <div className="px-6 pb-6 text-gray-400 text-sm">
                Create a free account at <Link href="/register" className="text-primary hover:underline">elitefutbot.com/register</Link> (no credit card required), add the extension from the{" "}
                <a
                  href="https://chromewebstore.google.com/detail/fc27-fut-sniping-bot-elit/mpagdplacbjpamnegeadoababpdijabk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  Chrome Web Store
                </a>
                , and log into the EA FC Web App. See the full guide at <Link href="/install" className="text-primary hover:underline">/install</Link>.
              </div>
            </div>
            <div className="glass-card rounded-2xl overflow-hidden border border-white/10 hover:border-primary/30 transition-all">
              <button type="button" aria-expanded="true" className="w-full flex items-center justify-between p-6 text-left focus:outline-none">
                <span className="font-bold text-white">Do you offer refunds?</span>
                <ChevronDown className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
              </button>
              <div className="px-6 pb-6 text-gray-400 text-sm">
                No. All purchases are final, which is why every new account gets a free 2-day trial with all features. You can cancel anytime to stop future renewals, but cancelling does not refund the current period.
              </div>
            </div>
            <div className="glass-card rounded-2xl overflow-hidden border border-white/10 hover:border-primary/30 transition-all">
              <button type="button" aria-expanded="true" className="w-full flex items-center justify-between p-6 text-left focus:outline-none">
                <span className="font-bold text-white">What do I need to run Elite FUT SNIPER?</span>
                <ChevronDown className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
              </button>
              <div className="px-6 pb-6 text-gray-400 text-sm">
                A desktop Chrome-based browser (Chrome, Brave, Opera or Edge) on Windows, macOS or ChromeOS, plus access to the EA FC Web App. Mobile access is coming soon.
              </div>
            </div>
            <div className="glass-card rounded-2xl overflow-hidden border border-white/10 hover:border-primary/30 transition-all">
              <button type="button" aria-expanded="true" className="w-full flex items-center justify-between p-6 text-left focus:outline-none">
                <span className="font-bold text-white">How do I install it? Is it on the Chrome Web Store?</span>
                <ChevronDown className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
              </button>
              <div className="px-6 pb-6 text-gray-400 text-sm">
                Yes — Elite FUT SNIPER is available directly on the{" "}
                <a
                  href="https://chromewebstore.google.com/detail/fc27-fut-sniping-bot-elit/mpagdplacbjpamnegeadoababpdijabk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  Chrome Web Store
                </a>{" "}
                for 1-click install and automatic updates. The step-by-step guide at{" "}
                <Link href="/install" className="text-primary hover:underline">elitefutbot.com/install</Link> takes about 2 minutes.
              </div>
            </div>
            <div className="glass-card rounded-2xl overflow-hidden border border-white/10 hover:border-primary/30 transition-all">
              <button type="button" aria-expanded="true" className="w-full flex items-center justify-between p-6 text-left focus:outline-none">
                <span className="font-bold text-white">Can I still get banned?</span>
                <ChevronDown className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
              </button>
              <div className="px-6 pb-6 text-gray-400 text-sm">
                Using any automation tool, including Elite FUT SNIPER, can go against EA&apos;s terms and put your account at risk. Humanization++ is built to reduce that risk, and we have no ban reports to date, but we cannot guarantee your account will never be restricted. See our Terms of Service for details.
              </div>
            </div>
            <div className="glass-card rounded-2xl overflow-hidden border border-white/10 hover:border-primary/30 transition-all">
              <button type="button" aria-expanded="true" className="w-full flex items-center justify-between p-6 text-left focus:outline-none">
                <span className="font-bold text-white">How many coins can I make?</span>
                <ChevronDown className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
              </button>
              <div className="px-6 pb-6 text-gray-400 text-sm">
                It depends on the market, your filters, your budget and how long you run it, so we cannot promise any amount. The free 2-day trial lets you test it yourself before you pay.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(#CCFF00 1px, transparent 1px)", backgroundSize: "40px 40px" }}></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight text-white">Ready to Make Millions <br /> of <span className="text-primary">Coins?</span></h2>
          <p className="text-gray-400 text-lg mb-12 max-w-xl mx-auto">
            Try every shipped feature free for 2 days. Install directly from the Chrome Web Store and get started in under 2 minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link className="px-10 py-5 bg-primary text-dark font-black text-xl rounded-2xl hover:scale-105 transition-all shadow-[0_0_30px_rgba(204,255,0,0.4)] flex items-center justify-center gap-2" href="/register">
              ACTIVATE YOUR TRIAL
              <ArrowRight className="w-6 h-6" />
            </Link>
            <a
              className="px-8 py-5 bg-white/5 border border-primary/30 text-primary font-bold text-lg rounded-2xl hover:bg-primary/10 transition-all flex items-center justify-center gap-2"
              href="https://chromewebstore.google.com/detail/fc27-fut-sniping-bot-elit/mpagdplacbjpamnegeadoababpdijabk"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Puzzle className="w-5 h-5" />
              Add to Chrome
            </a>
          </div>
          <p className="mt-6 text-xs text-gray-400 uppercase tracking-widest font-bold">
            No credit card required for the 2-day free trial ·{" "}
            <Link href="/tools/tax-calculator" className="text-primary hover:underline">Tax Calculator</Link> ·{" "}
            <Link href="/tools/sniping-guide" className="text-primary hover:underline">Sniping Guide</Link> ·{" "}
            <Link href="/tools/comparison-guide" className="text-primary hover:underline">Compare Tools</Link> ·{" "}
            <Link href="/fut-sniping-bot-free-trial" className="text-primary hover:underline">Free Trial</Link> ·{" "}
            <Link href="/install" className="text-primary hover:underline">Install Guide</Link>
          </p>
        </div>
      </section>

      <section className="py-24 bg-dark border-t border-white/5 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/5 blur-[150px] pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight text-white">Join the <span className="text-primary">Elite Community</span></h2>
          <p className="text-gray-300 text-xl md:text-2xl mb-12 max-w-2xl mx-auto font-medium">
            Join our Discord today for <span className="text-white font-bold decoration-primary decoration-4 underline underline-offset-4">daily sniping filters</span>, free FUT trading tips, and step-by-step market guides dropped every day!
          </p>
          <div className="flex justify-center">
            <Link className="inline-flex items-center gap-4 px-12 py-6 bg-primary text-dark font-black text-2xl rounded-2xl hover:scale-105 transition-all shadow-[0_0_60px_rgba(204,255,0,0.5)] active:scale-95" href="https://discord.gg/Rkb9nF6WG6">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.078.078 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"></path></svg>
              Join Discord for Daily Free Sniping Filters
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
