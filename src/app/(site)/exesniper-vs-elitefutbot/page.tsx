import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { exeSniperData } from "@/data/competitors/exesniper";

export const metadata: Metadata = {
  title: {
    absolute: "FUT ExeSniper vs Elite FUT SNIPER: Free Tier & Pricing",
  },
  description:
    "FUT ExeSniper (~10k users, 4.4★) splits free shortcuts from login-gated Premium. Compare it with Elite FUT SNIPER (€19.90/yr flat, 2-day free trial).",
  keywords: [
    "exesniper vs elite fut sniper",
    "fut exesniper review",
    "fut exesniper pricing",
    "exesniper chrome extension",
    "exesniper alternative",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/exesniper-vs-elitefutbot" },
  openGraph: {
    title: "FUT ExeSniper vs Elite FUT SNIPER: Free Tier & Pricing",
    description:
      "FUT ExeSniper (~10k users, 4.4★) splits free shortcuts from login-gated Premium. Compare it with Elite FUT SNIPER (€19.90/yr flat, 2-day free trial).",
    url: "https://www.elitefutbot.com/exesniper-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FUT ExeSniper vs Elite FUT SNIPER: Free Tier & Pricing",
    description:
      "FUT ExeSniper (~10k users, 4.4★) splits free shortcuts from login-gated Premium. Compare it with Elite FUT SNIPER (€19.90/yr flat, 2-day free trial).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={exeSniperData} />;
}
