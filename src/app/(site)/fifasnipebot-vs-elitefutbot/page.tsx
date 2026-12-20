import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { fifaSnipeBotData } from "@/data/competitors/fifasnipebot";

export const metadata: Metadata = {
  title: {
    absolute: "fifasnipebot.com Redirects to Baker's Bot — 2026 Check",
  },
  description:
    "fifasnipebot.com redirects to Baker's Bot (£25.50/365d + £9.99/mo Pro, no trial). Compare it to Elite FUT SNIPER (€19.90/yr, Chrome Web Store, 2-day trial).",
  keywords: [
    "fifasnipebot.com",
    "fifasnipebot redirect",
    "fifasnipebot bakers bot",
    "fifa snipe bot alternative",
    "fifasnipebot vs elite fut sniper",
    "ea fc 27 snipe bot",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/fifasnipebot-vs-elitefutbot" },
  openGraph: {
    title: "fifasnipebot.com Redirects to Baker's Bot — 2026 Check",
    description:
      "fifasnipebot.com redirects to Baker's Bot (£25.50/365d + £9.99/mo Pro, no trial). Compare it to Elite FUT SNIPER (€19.90/yr, Chrome Web Store, 2-day trial).",
    url: "https://www.elitefutbot.com/fifasnipebot-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "fifasnipebot.com Redirects to Baker's Bot — 2026 Check",
    description:
      "fifasnipebot.com redirects to Baker's Bot (£25.50/365d + £9.99/mo Pro, no trial). Compare it to Elite FUT SNIPER (€19.90/yr, Chrome Web Store, 2-day trial).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={fifaSnipeBotData} />;
}
