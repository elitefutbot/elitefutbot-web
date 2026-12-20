import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { lenaBotData } from "@/data/competitors/lenabot";

export const metadata: Metadata = {
  title: {
    absolute: "Lena Bot vs Elite FUT SNIPER: Console Farming vs Sniper",
  },
  description:
    "Compare Lena Bot ($10/mo per console, Squad Battles AI, coin muling) with Elite FUT SNIPER (€19.90/yr local Chrome Web Store extension).",
  keywords: [
    "lena bot",
    "lenabot.com",
    "lena bot pricing",
    "lena bot vs elite fut sniper",
    "console farming bot ea fc",
    "lena bot alternative",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/lenabot-vs-elitefutbot" },
  openGraph: {
    title: "Lena Bot vs Elite FUT SNIPER: Console Farming vs Sniper",
    description:
      "Compare Lena Bot ($10/mo per console, Squad Battles AI, coin muling) with Elite FUT SNIPER (€19.90/yr local Chrome Web Store extension).",
    url: "https://www.elitefutbot.com/lenabot-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lena Bot vs Elite FUT SNIPER: Console Farming vs Sniper",
    description:
      "Compare Lena Bot ($10/mo per console, Squad Battles AI, coin muling) with Elite FUT SNIPER (€19.90/yr local Chrome Web Store extension).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={lenaBotData} />;
}
