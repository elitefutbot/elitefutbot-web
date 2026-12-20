import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { snipeSenseiData } from "@/data/competitors/snipesensei";

export const metadata: Metadata = {
  title: {
    absolute: "Snipe Sensei vs Elite FUT SNIPER: £24.99 vs €19.90/yr",
  },
  description:
    "Compare Snipe Sensei (£24.99 one-time, email license key, guides) with Elite FUT SNIPER (€19.90/yr Chrome Web Store, 2-day trial, Side Panel HUD).",
  keywords: [
    "snipe sensei",
    "snipesensei.com",
    "snipe sensei price",
    "snipe sensei vs elite fut sniper",
    "snipe sensei review",
    "snipe sensei alternative",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/snipesensei-vs-elitefutbot" },
  openGraph: {
    title: "Snipe Sensei vs Elite FUT SNIPER: £24.99 vs €19.90/yr",
    description:
      "Compare Snipe Sensei (£24.99 one-time, email license key, guides) with Elite FUT SNIPER (€19.90/yr Chrome Web Store, 2-day trial, Side Panel HUD).",
    url: "https://www.elitefutbot.com/snipesensei-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Snipe Sensei vs Elite FUT SNIPER: £24.99 vs €19.90/yr",
    description:
      "Compare Snipe Sensei (£24.99 one-time, email license key, guides) with Elite FUT SNIPER (€19.90/yr Chrome Web Store, 2-day trial, Side Panel HUD).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={snipeSenseiData} />;
}
