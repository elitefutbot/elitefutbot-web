import { Metadata } from "next";
import AffiliatePageClient from "./AffiliatePageClient";

export const metadata: Metadata = {
  title: {
    absolute: "FUT Affiliate Program: 50% RevShare | Elite FUT SNIPER",
  },
  description: "Earn 50% lifetime revshare (€9.95/yr per Pro sale at €19.90/yr, up to 60% for VIP creators) promoting Elite FUT SNIPER on EA FC 27 & FC 26.",
  alternates: {
    canonical: "https://www.elitefutbot.com/affiliate",
  },
  openGraph: {
    title: "FUT Affiliate Program: 50% RevShare | Elite FUT SNIPER",
    description: "Earn 50% lifetime revshare (€9.95/yr per Pro sale at €19.90/yr, up to 60% for VIP creators) promoting Elite FUT SNIPER on EA FC 27 & FC 26.",
    url: "https://www.elitefutbot.com/affiliate",
    siteName: "Elite FUT SNIPER",
    type: "website",
    images: [
      {
        url: "https://www.elitefutbot.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Elite FUT SNIPER Affiliate Program - 50% RevShare",
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FUT Affiliate Program: 50% RevShare | Elite FUT SNIPER",
    description: "Earn 50% lifetime revshare (€9.95/yr per Pro sale at €19.90/yr, up to 60% for VIP creators) promoting Elite FUT SNIPER on EA FC 27 & FC 26.",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  const faqs = [
    {
      q: "How does the 50% Lifetime Commission work for FC 26 & FC 27?",
      a: "You earn a guaranteed 50% cut on every purchase made through your affiliate referral link or custom promo code. On the current €19.90/year Pro plan, you earn €9.95 per annual sale (or €11.94/sale at the 60% VIP Creator tier). As long as referred users stay subscribed and renew across upcoming seasons, you continue to earn recurring 50% commission."
    },
    {
      q: "What is the current bot price and commission per sale?",
      a: "Elite FUT SNIPER Pro is currently priced at €19.90/year (cancel anytime; purchases are non-refundable), after a 2-day free trial with no card required. Standard affiliates earn 50% (€9.95 per Pro sale) and VIP Creators earn up to 60% (€11.94 per Pro sale)."
    },
    {
      q: "When and how do I receive my affiliate payouts?",
      a: "Affiliate payouts are processed Daily with zero processing fees. You can request or receive automated daily withdrawals directly to your Crypto wallet (USDT TRC20/ERC20, Bitcoin), PayPal, or Direct Bank Wire Transfer. (Affiliate ToS policy: minimum payout threshold is 2 sales)."
    },
    {
      q: "Are TikTok, YouTube, and Twitch content creators eligible for special VIP rates?",
      a: "Yes! Content creators with active audiences on TikTok, YouTube, Twitch, Instagram, or Discord trading servers qualify for VIP Creator status. Perks include boosted commission rates up to 60% (€11.94 per Pro sale), custom follower promo discount codes, free review licenses, and upfront video sponsorship bonuses."
    },
    {
      q: "What is the cookie tracking duration for referral links?",
      a: "We offer a 90-day cookie window with persistent tracking. If a visitor clicks your referral link and buys anytime within 90 days, you receive full 50% credit for the sale."
    },
    {
      q: "Why does Elite FUT SNIPER convert well with FC traders?",
      a: "Elite FUT SNIPER is a 100% local Chrome extension installed directly from the Chrome Web Store that never asks for EA passwords or session cookies. With docked Side Panel controls, auto-sniping, auto-bidding, live FUTBIN/FUTGG price badges, 5% tax-aware relisting, and a 2-day no-card free trial, traders can test the extension before subscribing."
    },
    {
      q: "Do I need to pay to join the affiliate program?",
      a: "No! Joining the Elite FUT SNIPER Affiliate & Partner Program is 100% free with instant approval via our official Discord community. There are zero signup fees, minimum traffic requirements, or lock-in contracts."
    },
    {
      q: "Can Discord server owners integrate automated bot trading signals?",
      a: "Yes! If you run an FC 26 or FC 27 trading Discord server, we provide automated webhook signal feeds and customized server bot integrations, allowing your members to snipe profitable cards directly while attributing every purchase to your affiliate ID."
    }
  ];

  // AEO/SEO JSON-LD FAQ & Program Schema
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.elitefutbot.com/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Affiliate Program",
            "item": "https://www.elitefutbot.com/affiliate"
          }
        ]
      },
      {
        "@type": "Service",
        "name": "Elite FUT SNIPER Affiliate Program",
        "description": "Earn 50% lifetime recurring commission (€9.95/yr per Pro sale at €19.90/yr, up to 60% for VIP creators) promoting Elite FUT SNIPER for EA FC 26 & FC 27.",
        "provider": {
          "@type": "Organization",
          "name": "Elite FUT SNIPER",
          "url": "https://www.elitefutbot.com"
        }
      },
      {
        "@type": "FAQPage",
        "mainEntity": faqs.map(faq => ({
          "@type": "Question",
          "name": faq.q,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.a
          }
        }))
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AffiliatePageClient faqs={faqs} />
    </>
  );
}
