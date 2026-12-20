import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { nokaFutData } from "@/data/competitors/nokafut";

export const metadata: Metadata = {
  title: {
    absolute: "NokaFut vs Elite FUT SNIPER: Freemium & NOK-AI SBC Audit",
  },
  description:
    "Compare NokaFut (free tier + NOK-AI SBC, €5.99/mo or €34.99/yr Premium) with Elite FUT SNIPER (€19.90/yr Chrome Web Store, Side Panel HUD, 2-day trial).",
  keywords: [
    "nokafut",
    "nokafut pricing",
    "nok-ai sbc solver",
    "nokafut vs elite fut sniper",
    "nokalimbo",
    "nokafut super premium",
    "nokafut alternative",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/nokafut-vs-elitefutbot" },
  openGraph: {
    title: "NokaFut vs Elite FUT SNIPER: Freemium & NOK-AI SBC Audit",
    description:
      "Compare NokaFut (free tier + NOK-AI SBC, €5.99/mo or €34.99/yr Premium) with Elite FUT SNIPER (€19.90/yr Chrome Web Store, Side Panel HUD, 2-day trial).",
    url: "https://www.elitefutbot.com/nokafut-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "NokaFut vs Elite FUT SNIPER: Freemium & NOK-AI SBC Audit",
    description:
      "Compare NokaFut (free tier + NOK-AI SBC, €5.99/mo or €34.99/yr Premium) with Elite FUT SNIPER (€19.90/yr Chrome Web Store, Side Panel HUD, 2-day trial).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={nokaFutData} />;
}
