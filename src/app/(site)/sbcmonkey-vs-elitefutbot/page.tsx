import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { sbcmonkeyData } from "@/data/competitors/sbcmonkey";

export const metadata: Metadata = {
  title: {
    absolute: "SBC Monkey vs Elite FUT SNIPER: ~$3/mo vs €19.90/yr",
  },
  description:
    "SBC Monkey gives 3 free SBC solves/day (~$3/mo for 400/day) with card weighting. Compare with Elite FUT SNIPER (€19.90/yr, sniping & bidding, no SBCs).",
  keywords: [
    "sbc monkey vs elite fut sniper",
    "sbc monkey review",
    "sbc monkey pricing",
    "sbc monkey free limit",
    "sbc monkey alternative",
    "use monkey sbc extension",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/sbcmonkey-vs-elitefutbot" },
  openGraph: {
    title: "SBC Monkey vs Elite FUT SNIPER: ~$3/mo vs €19.90/yr",
    description:
      "SBC Monkey gives 3 free SBC solves/day (~$3/mo for 400/day) with card weighting. Compare with Elite FUT SNIPER (€19.90/yr, sniping & bidding, no SBCs).",
    url: "https://www.elitefutbot.com/sbcmonkey-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SBC Monkey vs Elite FUT SNIPER: ~$3/mo vs €19.90/yr",
    description:
      "SBC Monkey gives 3 free SBC solves/day (~$3/mo for 400/day) with card weighting. Compare with Elite FUT SNIPER (€19.90/yr, sniping & bidding, no SBCs).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={sbcmonkeyData} />;
}
