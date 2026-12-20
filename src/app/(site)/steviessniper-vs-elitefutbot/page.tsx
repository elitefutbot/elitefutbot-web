import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { steviesSniperData } from "@/data/competitors/steviessniper";

export const metadata: Metadata = {
  title: {
    absolute: "Stevie's Sniper vs Elite: Silver €35 & Gold €79 Audited",
  },
  description:
    "Compare Stevie's Sniper (€35 Silver, €79 Gold, 24h trial, mobile apps) with Elite FUT SNIPER (€19.90/yr Chrome Web Store, 2-day trial, Side Panel).",
  keywords: [
    "stevies sniper",
    "stevie's sniper pricing",
    "stevies sniper silver vs gold",
    "stevies sniper vs elite fut sniper",
    "stevies sniper review",
    "stevies sniper alternative",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/steviessniper-vs-elitefutbot" },
  openGraph: {
    title: "Stevie's Sniper vs Elite: Silver €35 & Gold €79 Audited",
    description:
      "Compare Stevie's Sniper (€35 Silver, €79 Gold, 24h trial, mobile apps) with Elite FUT SNIPER (€19.90/yr Chrome Web Store, 2-day trial, Side Panel).",
    url: "https://www.elitefutbot.com/steviessniper-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Stevie's Sniper vs Elite: Silver €35 & Gold €79 Audited",
    description:
      "Compare Stevie's Sniper (€35 Silver, €79 Gold, 24h trial, mobile apps) with Elite FUT SNIPER (€19.90/yr Chrome Web Store, 2-day trial, Side Panel).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={steviesSniperData} />;
}
