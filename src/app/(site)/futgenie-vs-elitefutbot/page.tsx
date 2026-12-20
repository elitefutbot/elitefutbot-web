import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { futGenieData } from "@/data/competitors/futgenie";

export const metadata: Metadata = {
  title: {
    absolute: "FUTGenie vs Elite FUT SNIPER: SBC Solver vs Sniping Bot",
  },
  description:
    "Compare FUTGenie (5 free AI SBC solves/day, £6.49/mo+tax, iOS/Android) vs Elite FUT SNIPER (€19.90/yr local Chrome sniping, auto-bidding, 2-day free trial).",
  keywords: [
    "futgenie",
    "futgenie pricing",
    "futgenie vs elite fut sniper",
    "futgenie autobuyer",
    "futgenie sniping bot",
    "futgenie alternative",
    "futgenie.gg review",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/futgenie-vs-elitefutbot" },
  openGraph: {
    title: "FUTGenie vs Elite FUT SNIPER: SBC Solver vs Sniping Bot",
    description:
      "Compare FUTGenie (5 free AI SBC solves/day, £6.49/mo+tax, iOS/Android) vs Elite FUT SNIPER (€19.90/yr local Chrome sniping, auto-bidding, 2-day free trial).",
    url: "https://www.elitefutbot.com/futgenie-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FUTGenie vs Elite FUT SNIPER: SBC Solver vs Sniping Bot",
    description:
      "Compare FUTGenie (5 free AI SBC solves/day, £6.49/mo+tax, iOS/Android) vs Elite FUT SNIPER (€19.90/yr local Chrome sniping, auto-bidding, 2-day free trial).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={futGenieData} />;
}
