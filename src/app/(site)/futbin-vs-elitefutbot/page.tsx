import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { futbinData } from "@/data/competitors/futbin";

export const metadata: Metadata = {
  title: {
    absolute: "FUTBIN vs Elite FUT SNIPER: Price Database vs Trading Bot",
  },
  description:
    "FUTBIN leads player prices ($2.99/mo Ad-Free Plus) with no autobuyer. See how Elite FUT SNIPER (€19.90/yr, 2-day trial) pairs live FUTBIN price badges.",
  keywords: [
    "futbin vs elite fut sniper",
    "futbin autobuyer",
    "futbin sniping bot",
    "futbin ad free plus price",
    "futbin price badges chrome extension",
    "futbin trading bot alternative",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/futbin-vs-elitefutbot" },
  openGraph: {
    title: "FUTBIN vs Elite FUT SNIPER: Price Database vs Trading Bot",
    description:
      "FUTBIN leads player prices ($2.99/mo Ad-Free Plus) with no autobuyer. See how Elite FUT SNIPER (€19.90/yr, 2-day trial) pairs live FUTBIN price badges.",
    url: "https://www.elitefutbot.com/futbin-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FUTBIN vs Elite FUT SNIPER: Price Database vs Trading Bot",
    description:
      "FUTBIN leads player prices ($2.99/mo Ad-Free Plus) with no autobuyer. See how Elite FUT SNIPER (€19.90/yr, 2-day trial) pairs live FUTBIN price badges.",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={futbinData} />;
}
