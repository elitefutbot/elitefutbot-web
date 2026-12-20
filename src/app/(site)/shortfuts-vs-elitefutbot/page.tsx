import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { shortFutsData } from "@/data/competitors/shortfuts";

export const metadata: Metadata = {
  title: {
    absolute: "Shortfuts vs Elite FUT SNIPER: Hotkeys, $30 Pro & $50 Auto",
  },
  description:
    "Compare Shortfuts (free hotkeys, $3.50/mo or $30/yr Pro, $50 Auto bot) with Elite FUT SNIPER (€19.90/yr all-in-one Chrome Web Store extension).",
  keywords: [
    "shortfuts",
    "shortfuts pricing",
    "shortfuts auto $50",
    "shortfuts premium",
    "shortfuts vs elite fut sniper",
    "shortfuts pc market",
    "shortfuts alternative",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/shortfuts-vs-elitefutbot" },
  openGraph: {
    title: "Shortfuts vs Elite FUT SNIPER: Hotkeys, $30 Pro & $50 Auto",
    description:
      "Compare Shortfuts (free hotkeys, $3.50/mo or $30/yr Pro, $50 Auto bot) with Elite FUT SNIPER (€19.90/yr all-in-one Chrome Web Store extension).",
    url: "https://www.elitefutbot.com/shortfuts-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shortfuts vs Elite FUT SNIPER: Hotkeys, $30 Pro & $50 Auto",
    description:
      "Compare Shortfuts (free hotkeys, $3.50/mo or $30/yr Pro, $50 Auto bot) with Elite FUT SNIPER (€19.90/yr all-in-one Chrome Web Store extension).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={shortFutsData} />;
}
