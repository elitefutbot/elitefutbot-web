import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { easySbcData } from "@/data/competitors/easysbc";

export const metadata: Metadata = {
  title: {
    absolute: "EasySBC vs Elite FUT SNIPER: SBC Solver vs Trading Bot",
  },
  description:
    "EasySBC solves SBCs with daily free AI credits (Pro ~$2/mo, Ultimate $96/yr) & no bot. Compare with Elite FUT SNIPER (€19.90/yr sniping & bidding).",
  keywords: [
    "easysbc vs elite fut sniper",
    "easysbc pricing unlimited",
    "easysbc alternative",
    "easysbc autobuyer",
    "ea fc sbc solver vs sniping bot",
    "easysbc club import",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/easysbc-vs-elitefutbot" },
  openGraph: {
    title: "EasySBC vs Elite FUT SNIPER: SBC Solver vs Trading Bot",
    description:
      "EasySBC solves SBCs with daily free AI credits (Pro ~$2/mo, Ultimate $96/yr) & no bot. Compare with Elite FUT SNIPER (€19.90/yr sniping & bidding).",
    url: "https://www.elitefutbot.com/easysbc-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "EasySBC vs Elite FUT SNIPER: SBC Solver vs Trading Bot",
    description:
      "EasySBC solves SBCs with daily free AI credits (Pro ~$2/mo, Ultimate $96/yr) & no bot. Compare with Elite FUT SNIPER (€19.90/yr sniping & bidding).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={easySbcData} />;
}
