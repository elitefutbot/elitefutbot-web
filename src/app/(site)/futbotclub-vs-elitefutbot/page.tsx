import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { futBotClubData } from "@/data/competitors/futbotclub";

export const metadata: Metadata = {
  title: {
    absolute: "FUT Bot Club vs Elite FUT SNIPER: $49.99/yr vs €19.90",
  },
  description:
    "FUT Bot Club costs $15/mo or $49.99/yr with an SBC Solver & simulated preview. Compare with Elite FUT SNIPER (€19.90/yr, live 48h trial, auto-bidder).",
  keywords: [
    "futbotclub vs elite fut sniper",
    "futbot.club pricing",
    "fut bot club review",
    "futbot club free preview",
    "futbot club alternative",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/futbotclub-vs-elitefutbot" },
  openGraph: {
    title: "FUT Bot Club vs Elite FUT SNIPER: $49.99/yr vs €19.90",
    description:
      "FUT Bot Club costs $15/mo or $49.99/yr with an SBC Solver & simulated preview. Compare with Elite FUT SNIPER (€19.90/yr, live 48h trial, auto-bidder).",
    url: "https://www.elitefutbot.com/futbotclub-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FUT Bot Club vs Elite FUT SNIPER: $49.99/yr vs €19.90",
    description:
      "FUT Bot Club costs $15/mo or $49.99/yr with an SBC Solver & simulated preview. Compare with Elite FUT SNIPER (€19.90/yr, live 48h trial, auto-bidder).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={futBotClubData} />;
}
