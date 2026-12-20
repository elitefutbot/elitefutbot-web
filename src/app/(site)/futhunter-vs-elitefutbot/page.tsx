import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { futHunterData } from "@/data/competitors/futhunter";

export const metadata: Metadata = {
  title: {
    absolute: "FUT Hunter vs Elite FUT SNIPER: Farm Bot vs Personal Tool",
  },
  description:
    "FUT Hunter (€15–€200/mo Windows farm bot w/ API Sell & AI SBC) vs Elite FUT SNIPER (€19.90/yr local Chrome Web Store extension, 2-day trial, Mac/Win/Linux).",
  keywords: [
    "futhunter",
    "fut hunter pricing",
    "fut hunter api sell",
    "futhunter vs elite fut sniper",
    "fut hunter alternative",
    "ea fc multi account bot",
    "futhunter.com review",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/futhunter-vs-elitefutbot" },
  openGraph: {
    title: "FUT Hunter vs Elite FUT SNIPER: Farm Bot vs Personal Tool",
    description:
      "FUT Hunter (€15–€200/mo Windows farm bot w/ API Sell & AI SBC) vs Elite FUT SNIPER (€19.90/yr local Chrome Web Store extension, 2-day trial, Mac/Win/Linux).",
    url: "https://www.elitefutbot.com/futhunter-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FUT Hunter vs Elite FUT SNIPER: Farm Bot vs Personal Tool",
    description:
      "FUT Hunter (€15–€200/mo Windows farm bot w/ API Sell & AI SBC) vs Elite FUT SNIPER (€19.90/yr local Chrome Web Store extension, 2-day trial, Mac/Win/Linux).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={futHunterData} />;
}
