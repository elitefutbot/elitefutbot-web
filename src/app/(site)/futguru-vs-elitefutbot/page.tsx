import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { futguruData } from "@/data/competitors/futguru";

export const metadata: Metadata = {
  title: {
    absolute: "FutGuru vs Elite FUT SNIPER: SBC Solver vs Trading Bot",
  },
  description:
    "FutGuru is a $5/mo genetic-algorithm SBC solver (10 free solves/day) with no autobuyer. Compare it with Elite FUT SNIPER (€19.90/yr sniping bot).",
  keywords: [
    "futguru vs elite fut sniper",
    "futguru pricing",
    "futguru sbc solver",
    "futguru pro review",
    "futguru free solves",
    "futguru alternative",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/futguru-vs-elitefutbot" },
  openGraph: {
    title: "FutGuru vs Elite FUT SNIPER: SBC Solver vs Trading Bot",
    description:
      "FutGuru is a $5/mo genetic-algorithm SBC solver (10 free solves/day) with no autobuyer. Compare it with Elite FUT SNIPER (€19.90/yr sniping bot).",
    url: "https://www.elitefutbot.com/futguru-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FutGuru vs Elite FUT SNIPER: SBC Solver vs Trading Bot",
    description:
      "FutGuru is a $5/mo genetic-algorithm SBC solver (10 free solves/day) with no autobuyer. Compare it with Elite FUT SNIPER (€19.90/yr sniping bot).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={futguruData} />;
}
