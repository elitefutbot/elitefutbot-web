import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { futManiaData } from "@/data/competitors/futmania";

export const metadata: Metadata = {
  title: {
    absolute: "FUTMania vs Elite FUT SNIPER: 30%–50% Cut vs €19.90/yr",
  },
  description:
    "FUTMania (cloud bot, 50% Standard / 30% Loyalty cut, iOS/Android panel) vs Elite FUT SNIPER (€19.90/yr local Chrome bot, 0% cut, custom filters, 2-day trial).",
  keywords: [
    "futmania",
    "futmania.gg review",
    "futmania loyalty tier",
    "futmania vs elite fut sniper",
    "futmania commission",
    "futmania alternative",
    "ea fc 27 cloud sniping bot",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/futmania-vs-elitefutbot" },
  openGraph: {
    title: "FUTMania vs Elite FUT SNIPER: 30%–50% Cut vs €19.90/yr",
    description:
      "FUTMania (cloud bot, 50% Standard / 30% Loyalty cut, iOS/Android panel) vs Elite FUT SNIPER (€19.90/yr local Chrome bot, 0% cut, custom filters, 2-day trial).",
    url: "https://www.elitefutbot.com/futmania-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FUTMania vs Elite FUT SNIPER: 30%–50% Cut vs €19.90/yr",
    description:
      "FUTMania (cloud bot, 50% Standard / 30% Loyalty cut, iOS/Android panel) vs Elite FUT SNIPER (€19.90/yr local Chrome bot, 0% cut, custom filters, 2-day trial).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={futManiaData} />;
}
