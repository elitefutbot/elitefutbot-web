import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { utSniperData } from "@/data/competitors/utsniper";

export const metadata: Metadata = {
  title: {
    absolute: "UTSniper vs Elite FUT SNIPER: €4.99/mo + UTVPS Audited",
  },
  description:
    "Compare UTSniper (from €4.99/mo, 7-day trial, optional €9.99/mo UTVPS & SBC) with Elite FUT SNIPER (€19.90/yr local Chrome Web Store extension).",
  keywords: [
    "utsniper",
    "utsniper.com",
    "utvps pricing",
    "utsniper vs elite fut sniper",
    "utsniper gold sbc solver",
    "utsniper alternative",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/utsniper-vs-elitefutbot" },
  openGraph: {
    title: "UTSniper vs Elite FUT SNIPER: €4.99/mo + UTVPS Audited",
    description:
      "Compare UTSniper (from €4.99/mo, 7-day trial, optional €9.99/mo UTVPS & SBC) with Elite FUT SNIPER (€19.90/yr local Chrome Web Store extension).",
    url: "https://www.elitefutbot.com/utsniper-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "UTSniper vs Elite FUT SNIPER: €4.99/mo + UTVPS Audited",
    description:
      "Compare UTSniper (from €4.99/mo, 7-day trial, optional €9.99/mo UTVPS & SBC) with Elite FUT SNIPER (€19.90/yr local Chrome Web Store extension).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={utSniperData} />;
}
