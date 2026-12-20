import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { futCloudData } from "@/data/competitors/futcloud";

export const metadata: Metadata = {
  title: {
    absolute: "FUTCLOUD vs Elite FUT SNIPER: 50/50 Cloud vs Local Tool",
  },
  description:
    "FUTCLOUD ($0 upfront, 50/50 profit split, needs EA backup codes) vs Elite FUT SNIPER (€19.90/yr local Chrome bot, 0% commission, never asks EA password).",
  keywords: [
    "futcloud",
    "futcloud backup codes",
    "futcloud profit share",
    "futcloud vs elite fut sniper",
    "futcloud review",
    "futcloud alternative",
    "ea fc 27 cloud autobuyer",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/futcloud-vs-elitefutbot" },
  openGraph: {
    title: "FUTCLOUD vs Elite FUT SNIPER: 50/50 Cloud vs Local Tool",
    description:
      "FUTCLOUD ($0 upfront, 50/50 profit split, needs EA backup codes) vs Elite FUT SNIPER (€19.90/yr local Chrome bot, 0% commission, never asks EA password).",
    url: "https://www.elitefutbot.com/futcloud-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FUTCLOUD vs Elite FUT SNIPER: 50/50 Cloud vs Local Tool",
    description:
      "FUTCLOUD ($0 upfront, 50/50 profit split, needs EA backup codes) vs Elite FUT SNIPER (€19.90/yr local Chrome bot, 0% commission, never asks EA password).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={futCloudData} />;
}
