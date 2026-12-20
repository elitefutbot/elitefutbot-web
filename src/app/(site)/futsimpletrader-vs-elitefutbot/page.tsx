import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { futSimpleTraderData } from "@/data/competitors/futsimpletrader";

export const metadata: Metadata = {
  title: {
    absolute: "FUT Simple Trader vs Elite FUT SNIPER: €119+VAT vs €19.90",
  },
  description:
    "FUT Simple Trader (Pro €89/yr, Premium €119+VAT w/ SBC, mobile & live filters) vs Elite FUT SNIPER (€19.90/yr Chrome Side Panel sniping, 48h free trial).",
  keywords: [
    "fut simple trader",
    "fut simple trader pricing",
    "fut simple trader premium vs pro",
    "futsimpletrader vs elite fut sniper",
    "fut simple trader review",
    "fut simple trader alternative",
    "futsimpletrader.com vat",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/futsimpletrader-vs-elitefutbot" },
  openGraph: {
    title: "FUT Simple Trader vs Elite FUT SNIPER: €119+VAT vs €19.90",
    description:
      "FUT Simple Trader (Pro €89/yr, Premium €119+VAT w/ SBC, mobile & live filters) vs Elite FUT SNIPER (€19.90/yr Chrome Side Panel sniping, 48h free trial).",
    url: "https://www.elitefutbot.com/futsimpletrader-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FUT Simple Trader vs Elite FUT SNIPER: €119+VAT vs €19.90",
    description:
      "FUT Simple Trader (Pro €89/yr, Premium €119+VAT w/ SBC, mobile & live filters) vs Elite FUT SNIPER (€19.90/yr Chrome Side Panel sniping, 48h free trial).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={futSimpleTraderData} />;
}
