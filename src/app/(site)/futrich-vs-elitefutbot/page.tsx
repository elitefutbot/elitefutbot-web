import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { futRichData } from "@/data/competitors/futrich";

export const metadata: Metadata = {
  title: {
    absolute: "FUTRich vs Elite FUT SNIPER: 5-Day Trial vs €19.90/yr",
  },
  description:
    "FUTRich (5-day trial, fixed-term passes, AI SBC & Gallery solver) vs Elite FUT SNIPER (€19.90/yr flat, FC 27/26 Side Panel sniping, 2-day no-card trial).",
  keywords: [
    "futrich",
    "futrich pricing",
    "futrich free trial",
    "futrich vs elite fut sniper",
    "futrich alternative",
    "futrich.com review",
    "futrich ai sbc solver",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/futrich-vs-elitefutbot" },
  openGraph: {
    title: "FUTRich vs Elite FUT SNIPER: 5-Day Trial vs €19.90/yr",
    description:
      "FUTRich (5-day trial, fixed-term passes, AI SBC & Gallery solver) vs Elite FUT SNIPER (€19.90/yr flat, FC 27/26 Side Panel sniping, 2-day no-card trial).",
    url: "https://www.elitefutbot.com/futrich-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FUTRich vs Elite FUT SNIPER: 5-Day Trial vs €19.90/yr",
    description:
      "FUTRich (5-day trial, fixed-term passes, AI SBC & Gallery solver) vs Elite FUT SNIPER (€19.90/yr flat, FC 27/26 Side Panel sniping, 2-day no-card trial).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={futRichData} />;
}
