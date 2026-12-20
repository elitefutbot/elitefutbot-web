import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { cheatAsData } from "@/data/competitors/cheatas";

export const metadata: Metadata = {
  title: {
    absolute: "Cheat.as vs Elite FUT SNIPER: $20/mo Cheats vs €19.90/yr",
  },
  description:
    "Cheat.as sells $20/mo Windows gameplay cheats & bots (~$240/yr). Compare it with Elite FUT SNIPER: market-only Chrome extension, €19.90/yr, 2-day free trial.",
  keywords: [
    "cheatas vs elite fut sniper",
    "cheat.as ea fc 27",
    "cheat.as pricing",
    "cheat.as alternative",
    "windows cheat vs chrome extension fut",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/cheatas-vs-elitefutbot" },
  openGraph: {
    title: "Cheat.as vs Elite FUT SNIPER: $20/mo Cheats vs €19.90/yr",
    description:
      "Cheat.as sells $20/mo Windows gameplay cheats & bots (~$240/yr). Compare it with Elite FUT SNIPER: market-only Chrome extension, €19.90/yr, 2-day free trial.",
    url: "https://www.elitefutbot.com/cheatas-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cheat.as vs Elite FUT SNIPER: $20/mo Cheats vs €19.90/yr",
    description:
      "Cheat.as sells $20/mo Windows gameplay cheats & bots (~$240/yr). Compare it with Elite FUT SNIPER: market-only Chrome extension, €19.90/yr, 2-day free trial.",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={cheatAsData} />;
}
