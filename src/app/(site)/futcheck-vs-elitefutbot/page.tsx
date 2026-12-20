import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { futcheckData } from "@/data/competitors/futcheck";

export const metadata: Metadata = {
  title: {
    absolute: "FutCheck vs Elite FUT SNIPER: AI SBC Pass vs €19.90/yr",
  },
  description:
    "FutCheck caps free users at 10 sniper cards & 3 SBC solves/day with a promo Gold pass. Compare it with Elite FUT SNIPER (€19.90/yr, 2-day free trial).",
  keywords: [
    "futcheck vs elite fut sniper",
    "futcheck pricing",
    "futcheck gold pass",
    "futcheck ai sbc solver",
    "futcheck sniper limit",
    "futcheck alternative",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/futcheck-vs-elitefutbot" },
  openGraph: {
    title: "FutCheck vs Elite FUT SNIPER: AI SBC Pass vs €19.90/yr",
    description:
      "FutCheck caps free users at 10 sniper cards & 3 SBC solves/day with a promo Gold pass. Compare it with Elite FUT SNIPER (€19.90/yr, 2-day free trial).",
    url: "https://www.elitefutbot.com/futcheck-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FutCheck vs Elite FUT SNIPER: AI SBC Pass vs €19.90/yr",
    description:
      "FutCheck caps free users at 10 sniper cards & 3 SBC solves/day with a promo Gold pass. Compare it with Elite FUT SNIPER (€19.90/yr, 2-day free trial).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={futcheckData} />;
}
