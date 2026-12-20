import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { futclubaiData } from "@/data/competitors/futclubai";

export const metadata: Metadata = {
  title: {
    absolute: "FUT Club AI vs Elite FUT SNIPER: Free Beta vs v1.0.23",
  },
  description:
    "FUT Club AI offers a free beta Chrome extension with Trader Remote & SBC solver. Compare it against Elite FUT SNIPER (€19.90/yr, 2-day free trial).",
  keywords: [
    "fut club ai vs elite fut sniper",
    "fut club ai beta",
    "fut club ai trader remote",
    "fut club ai pricing",
    "fut club ai review",
    "fut club ai alternative",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/futclubai-vs-elitefutbot" },
  openGraph: {
    title: "FUT Club AI vs Elite FUT SNIPER: Free Beta vs v1.0.23",
    description:
      "FUT Club AI offers a free beta Chrome extension with Trader Remote & SBC solver. Compare it against Elite FUT SNIPER (€19.90/yr, 2-day free trial).",
    url: "https://www.elitefutbot.com/futclubai-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FUT Club AI vs Elite FUT SNIPER: Free Beta vs v1.0.23",
    description:
      "FUT Club AI offers a free beta Chrome extension with Trader Remote & SBC solver. Compare it against Elite FUT SNIPER (€19.90/yr, 2-day free trial).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={futclubaiData} />;
}
