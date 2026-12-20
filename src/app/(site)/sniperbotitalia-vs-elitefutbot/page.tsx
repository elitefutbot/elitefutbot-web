import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { sniperBotItaliaData } from "@/data/competitors/sniperbotitalia";

export const metadata: Metadata = {
  title: {
    absolute: "SniperBot Italia vs Elite: €29.98 Season vs €19.90/yr",
  },
  description:
    "Compare SniperBot Italia (€14.98/mo or €29.98/season PC/mobile, Telegram group) with Elite FUT SNIPER (€19.90/yr Chrome Web Store, 2-day free trial).",
  keywords: [
    "sniperbot italia",
    "sniperbotitalia.it",
    "sniperbot italia prezzo",
    "sniperbot italia vs elite fut sniper",
    "sniperbot italia recensione",
    "sniperbot italia alternativa",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/sniperbotitalia-vs-elitefutbot" },
  openGraph: {
    title: "SniperBot Italia vs Elite: €29.98 Season vs €19.90/yr",
    description:
      "Compare SniperBot Italia (€14.98/mo or €29.98/season PC/mobile, Telegram group) with Elite FUT SNIPER (€19.90/yr Chrome Web Store, 2-day free trial).",
    url: "https://www.elitefutbot.com/sniperbotitalia-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SniperBot Italia vs Elite: €29.98 Season vs €19.90/yr",
    description:
      "Compare SniperBot Italia (€14.98/mo or €29.98/season PC/mobile, Telegram group) with Elite FUT SNIPER (€19.90/yr Chrome Web Store, 2-day free trial).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={sniperBotItaliaData} />;
}
