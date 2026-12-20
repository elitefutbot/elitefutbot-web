import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { futMillionaireData } from "@/data/competitors/futmillionaire";

export const metadata: Metadata = {
  title: {
    absolute: "FUTMillionaire vs Elite FUT SNIPER: Legacy Bot vs Extension",
  },
  description:
    "Compare FUTMillionaire (~$22.90–$27.90/mo legacy desktop suite) vs Elite FUT SNIPER (€19.90/yr Chrome Web Store v1.0.23, FC 27/26, 2-day no-card trial).",
  keywords: [
    "futmillionaire",
    "futmillionaire pricing",
    "futmillionaire fc 27",
    "futmillionaire alternative",
    "futmillionaire vs elite fut sniper",
    "futmillionaire status",
    "futmillionaire review",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/futmillionaire-vs-elitefutbot" },
  openGraph: {
    title: "FUTMillionaire vs Elite FUT SNIPER: Legacy Bot vs Extension",
    description:
      "Compare FUTMillionaire (~$22.90–$27.90/mo legacy desktop suite) vs Elite FUT SNIPER (€19.90/yr Chrome Web Store v1.0.23, FC 27/26, 2-day no-card trial).",
    url: "https://www.elitefutbot.com/futmillionaire-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FUTMillionaire vs Elite FUT SNIPER: Legacy Bot vs Extension",
    description:
      "Compare FUTMillionaire (~$22.90–$27.90/mo legacy desktop suite) vs Elite FUT SNIPER (€19.90/yr Chrome Web Store v1.0.23, FC 27/26, 2-day no-card trial).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={futMillionaireData} />;
}
