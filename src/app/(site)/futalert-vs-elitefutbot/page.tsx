import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { futalertData } from "@/data/competitors/futalert";

export const metadata: Metadata = {
  title: {
    absolute: "FUT Alert vs Elite FUT SNIPER: Price Alerts vs Autobuyer",
  },
  description:
    "FUT Alert delivers iOS/Android price alerts, FUTTY AI signals, and P&L tracking without bots. Compare it with Elite FUT SNIPER (€19.90/yr, 2-day trial).",
  keywords: [
    "fut alert vs elite fut sniper",
    "fut alert pricing",
    "fut alert review",
    "fut alert autobuyer",
    "fut alert alternative",
    "fut alert my extension",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/futalert-vs-elitefutbot" },
  openGraph: {
    title: "FUT Alert vs Elite FUT SNIPER: Price Alerts vs Autobuyer",
    description:
      "FUT Alert delivers iOS/Android price alerts, FUTTY AI signals, and P&L tracking without bots. Compare it with Elite FUT SNIPER (€19.90/yr, 2-day trial).",
    url: "https://www.elitefutbot.com/futalert-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FUT Alert vs Elite FUT SNIPER: Price Alerts vs Autobuyer",
    description:
      "FUT Alert delivers iOS/Android price alerts, FUTTY AI signals, and P&L tracking without bots. Compare it with Elite FUT SNIPER (€19.90/yr, 2-day trial).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={futalertData} />;
}
