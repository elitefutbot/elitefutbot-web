import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { futEasyData } from "@/data/competitors/futeasy";

export const metadata: Metadata = {
  title: {
    absolute: "FUT Easy vs Elite FUT SNIPER: $4/mo SBC Tool vs €19.90/yr",
  },
  description:
    "Compare FUT Easy ($0 free tier, $4/mo SBC & grind extension) vs Elite FUT SNIPER (€19.90/yr Side Panel sniping, auto-bidding, 5% tax relist, 2-day trial).",
  keywords: [
    "futeasy",
    "fut easy review",
    "futeasy pricing",
    "futeasy.ru extension",
    "futeasy vs elite fut sniper",
    "futeasy alternative",
    "ea fc sbc grind extension",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/futeasy-vs-elitefutbot" },
  openGraph: {
    title: "FUT Easy vs Elite FUT SNIPER: $4/mo SBC Tool vs €19.90/yr",
    description:
      "Compare FUT Easy ($0 free tier, $4/mo SBC & grind extension) vs Elite FUT SNIPER (€19.90/yr Side Panel sniping, auto-bidding, 5% tax relist, 2-day trial).",
    url: "https://www.elitefutbot.com/futeasy-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FUT Easy vs Elite FUT SNIPER: $4/mo SBC Tool vs €19.90/yr",
    description:
      "Compare FUT Easy ($0 free tier, $4/mo SBC & grind extension) vs Elite FUT SNIPER (€19.90/yr Side Panel sniping, auto-bidding, 5% tax relist, 2-day trial).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={futEasyData} />;
}
