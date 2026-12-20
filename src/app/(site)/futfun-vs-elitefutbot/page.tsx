import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { futFunData } from "@/data/competitors/futfun";

export const metadata: Metadata = {
  title: {
    absolute: "FutFun vs Elite FUT SNIPER: 30% Profit Share vs €19.90/yr",
  },
  description:
    "FutFun (cloud bot, 30% profit cut, 2 daily time slots, no card) vs Elite FUT SNIPER (€19.90/yr local Chrome bot, 0% cut, no EA security code handoff).",
  keywords: [
    "futfun",
    "futfun 30 percent",
    "futfun review",
    "futfun vs elite fut sniper",
    "futfun chrome extension",
    "futfun alternative",
    "futfun.com pricing",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/futfun-vs-elitefutbot" },
  openGraph: {
    title: "FutFun vs Elite FUT SNIPER: 30% Profit Share vs €19.90/yr",
    description:
      "FutFun (cloud bot, 30% profit cut, 2 daily time slots, no card) vs Elite FUT SNIPER (€19.90/yr local Chrome bot, 0% cut, no EA security code handoff).",
    url: "https://www.elitefutbot.com/futfun-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FutFun vs Elite FUT SNIPER: 30% Profit Share vs €19.90/yr",
    description:
      "FutFun (cloud bot, 30% profit cut, 2 daily time slots, no card) vs Elite FUT SNIPER (€19.90/yr local Chrome bot, 0% cut, no EA security code handoff).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={futFunData} />;
}
