import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { futGgData } from "@/data/competitors/futgg";

export const metadata: Metadata = {
  title: {
    absolute: "FUT.GG vs Elite FUT SNIPER: Database vs Trading Bot",
  },
  description:
    "FUT.GG (free database, Evo Lab, GG Club, iOS/Android, no autobuyer) vs Elite FUT SNIPER (€19.90/yr Chrome sniping bot with live FUTGG & FUTBIN price badges).",
  keywords: [
    "futgg autobuyer",
    "fut.gg sniping bot",
    "futgg vs elite fut sniper",
    "gg club safe",
    "fut.gg chrome extension",
    "futgg price badges",
    "ea fc database vs bot",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/futgg-vs-elitefutbot" },
  openGraph: {
    title: "FUT.GG vs Elite FUT SNIPER: Database vs Trading Bot",
    description:
      "FUT.GG (free database, Evo Lab, GG Club, iOS/Android, no autobuyer) vs Elite FUT SNIPER (€19.90/yr Chrome sniping bot with live FUTGG & FUTBIN price badges).",
    url: "https://www.elitefutbot.com/futgg-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FUT.GG vs Elite FUT SNIPER: Database vs Trading Bot",
    description:
      "FUT.GG (free database, Evo Lab, GG Club, iOS/Android, no autobuyer) vs Elite FUT SNIPER (€19.90/yr Chrome sniping bot with live FUTGG & FUTBIN price badges).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={futGgData} />;
}
