import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { futIslandData } from "@/data/competitors/futisland";

export const metadata: Metadata = {
  title: {
    absolute: "FUT ISLAND vs Elite FUT SNIPER: Tiers, Alerts & Trial",
  },
  description:
    "FUT ISLAND (2-tier Chrome bot w/ SBC solver, 24h/48h Discord trial) vs Elite FUT SNIPER (€19.90/yr single tier, FC 26/27, 2-day no-Discord free trial).",
  keywords: [
    "futisland",
    "fut island pricing",
    "fut island review",
    "futisland vs elite fut sniper",
    "fut island free trial",
    "futisland.com alternative",
    "fc 27 chrome sniping extension",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/futisland-vs-elitefutbot" },
  openGraph: {
    title: "FUT ISLAND vs Elite FUT SNIPER: Tiers, Alerts & Trial",
    description:
      "FUT ISLAND (2-tier Chrome bot w/ SBC solver, 24h/48h Discord trial) vs Elite FUT SNIPER (€19.90/yr single tier, FC 26/27, 2-day no-Discord free trial).",
    url: "https://www.elitefutbot.com/futisland-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FUT ISLAND vs Elite FUT SNIPER: Tiers, Alerts & Trial",
    description:
      "FUT ISLAND (2-tier Chrome bot w/ SBC solver, 24h/48h Discord trial) vs Elite FUT SNIPER (€19.90/yr single tier, FC 26/27, 2-day no-Discord free trial).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={futIslandData} />;
}
