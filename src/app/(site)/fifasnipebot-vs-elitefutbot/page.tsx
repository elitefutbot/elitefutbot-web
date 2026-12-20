import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { fifaSnipeBotData } from "@/data/competitors/fifasnipebot";

export const metadata: Metadata = {
  title: {
    absolute: "fifasnipebot.com vs Elite FUT SNIPER: Redirect & Comparison",
  },
  description:
    "fifasnipebot.com now redirects to Baker's Bot. See what changed and compare it with Elite FUT SNIPER (€19.90/yr Chrome Web Store extension, 2-day free trial).",
  keywords: [
    "fifasnipebot",
    "fifasnipebot.com",
    "fifasnipebot redirect",
    "fifasnipebot alternative",
    "fifa snipe bot review",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/fifasnipebot-vs-elitefutbot" },
  openGraph: {
    title: "fifasnipebot.com vs Elite FUT SNIPER: Redirect & Comparison",
    description:
      "fifasnipebot.com now redirects to Baker's Bot. See what changed and compare it with Elite FUT SNIPER (€19.90/yr Chrome Web Store extension, 2-day free trial).",
    url: "https://www.elitefutbot.com/fifasnipebot-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "fifasnipebot.com vs Elite FUT SNIPER: Redirect & Comparison",
    description:
      "fifasnipebot.com now redirects to Baker's Bot. See what changed and compare it with Elite FUT SNIPER (€19.90/yr Chrome Web Store extension, 2-day free trial).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={fifaSnipeBotData} />;
}
