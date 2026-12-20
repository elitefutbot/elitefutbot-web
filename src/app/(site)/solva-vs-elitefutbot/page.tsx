import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { solvaData } from "@/data/competitors/solva";

export const metadata: Metadata = {
  title: {
    absolute: "Solva vs Elite FUT SNIPER: Free Extension vs €19.90/yr",
  },
  description:
    "Solva is a 100% free Chrome extension for SBCs, Evos, and light sniping. Compare it with Elite FUT SNIPER (€19.90/yr, auto-bidding, Side Panel HUD).",
  keywords: [
    "solva vs elite fut sniper",
    "solva.gg review",
    "solva extension fc",
    "solva sbc solver",
    "solva market sniper",
    "solva alternative",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/solva-vs-elitefutbot" },
  openGraph: {
    title: "Solva vs Elite FUT SNIPER: Free Extension vs €19.90/yr",
    description:
      "Solva is a 100% free Chrome extension for SBCs, Evos, and light sniping. Compare it with Elite FUT SNIPER (€19.90/yr, auto-bidding, Side Panel HUD).",
    url: "https://www.elitefutbot.com/solva-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Solva vs Elite FUT SNIPER: Free Extension vs €19.90/yr",
    description:
      "Solva is a 100% free Chrome extension for SBCs, Evos, and light sniping. Compare it with Elite FUT SNIPER (€19.90/yr, auto-bidding, Side Panel HUD).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={solvaData} />;
}
