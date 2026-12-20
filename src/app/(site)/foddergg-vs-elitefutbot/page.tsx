import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { fodderggData } from "@/data/competitors/foddergg";

export const metadata: Metadata = {
  title: {
    absolute: "fodder.gg vs Elite FUT SNIPER: $5 SBC Pass vs Sniping",
  },
  description:
    "fodder.gg offers free SBC solving and a $5/cycle Gold pass with pack stats. Compare it to Elite FUT SNIPER (€19.90/yr, 2-day trial) for auto-sniping.",
  keywords: [
    "fodder gg vs elite fut sniper",
    "fodder gg gold price",
    "fodder gg review",
    "fodder gg sbc solver",
    "fodder gg sniping bot",
    "fodder gg alternative",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/foddergg-vs-elitefutbot" },
  openGraph: {
    title: "fodder.gg vs Elite FUT SNIPER: $5 SBC Pass vs Sniping",
    description:
      "fodder.gg offers free SBC solving and a $5/cycle Gold pass with pack stats. Compare it to Elite FUT SNIPER (€19.90/yr, 2-day trial) for auto-sniping.",
    url: "https://www.elitefutbot.com/foddergg-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "fodder.gg vs Elite FUT SNIPER: $5 SBC Pass vs Sniping",
    description:
      "fodder.gg offers free SBC solving and a $5/cycle Gold pass with pack stats. Compare it to Elite FUT SNIPER (€19.90/yr, 2-day trial) for auto-sniping.",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={fodderggData} />;
}
