import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { futEarnData } from "@/data/competitors/futearn";

export const metadata: Metadata = {
  title: {
    absolute: "FUTEarn vs Elite FUT SNIPER: Mobile Cloud vs Local Sniping",
  },
  description:
    "FUTEarn (mobile cloud trader, $0 upfront, 50% profit cut, PS/Xbox/PC) vs Elite FUT SNIPER (€19.90/yr local Chrome bot, 0% cut, auto-bidding, 2-day trial).",
  keywords: [
    "futearn",
    "futearn profit share",
    "futearn review",
    "futearn vs elite fut sniper",
    "futearn alternative",
    "futearn.com safe",
    "fc 27 cloud trading bot",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/futearn-vs-elitefutbot" },
  openGraph: {
    title: "FUTEarn vs Elite FUT SNIPER: Mobile Cloud vs Local Sniping",
    description:
      "FUTEarn (mobile cloud trader, $0 upfront, 50% profit cut, PS/Xbox/PC) vs Elite FUT SNIPER (€19.90/yr local Chrome bot, 0% cut, auto-bidding, 2-day trial).",
    url: "https://www.elitefutbot.com/futearn-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FUTEarn vs Elite FUT SNIPER: Mobile Cloud vs Local Sniping",
    description:
      "FUTEarn (mobile cloud trader, $0 upfront, 50% profit cut, PS/Xbox/PC) vs Elite FUT SNIPER (€19.90/yr local Chrome bot, 0% cut, auto-bidding, 2-day trial).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={futEarnData} />;
}
