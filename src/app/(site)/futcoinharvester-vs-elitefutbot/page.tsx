import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { futCoinHarvesterData } from "@/data/competitors/futcoinharvester";

export const metadata: Metadata = {
  title: {
    absolute: "FUT Coin Harvester vs Elite FUT SNIPER: VPS vs Chrome",
  },
  description:
    "FUT Coin Harvester (Windows VPS, ~€10.99/mo Farmer 5-acc + proxies/Harv Solver) vs Elite FUT SNIPER (€19.90/yr Chrome Web Store, Mac/Win/Linux, 2-day trial).",
  keywords: [
    "fut coin harvester",
    "futcoinharvester pricing",
    "harv solver",
    "futcoinharvester vs elite fut sniper",
    "fut coin harvester review",
    "fut coin harvester alternative",
    "ea fc windows vps bot",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/futcoinharvester-vs-elitefutbot" },
  openGraph: {
    title: "FUT Coin Harvester vs Elite FUT SNIPER: VPS vs Chrome",
    description:
      "FUT Coin Harvester (Windows VPS, ~€10.99/mo Farmer 5-acc + proxies/Harv Solver) vs Elite FUT SNIPER (€19.90/yr Chrome Web Store, Mac/Win/Linux, 2-day trial).",
    url: "https://www.elitefutbot.com/futcoinharvester-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FUT Coin Harvester vs Elite FUT SNIPER: VPS vs Chrome",
    description:
      "FUT Coin Harvester (Windows VPS, ~€10.99/mo Farmer 5-acc + proxies/Harv Solver) vs Elite FUT SNIPER (€19.90/yr Chrome Web Store, Mac/Win/Linux, 2-day trial).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={futCoinHarvesterData} />;
}
