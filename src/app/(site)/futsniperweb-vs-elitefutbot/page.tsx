import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { futSniperWebData } from "@/data/competitors/futsniperweb";

export const metadata: Metadata = {
  title: {
    absolute: "FutSniperWeb vs Elite FUT SNIPER: Brazil Bot Breakdown",
  },
  description:
    "Compare Brazilian extension FutSniperWeb (3-day trial, Auto DME, Mercado Pago plans) with Elite FUT SNIPER (€19.90/yr, Chrome Web Store, Side Panel HUD).",
  keywords: [
    "futsniperweb",
    "futsniperweb.com.br",
    "futsniperweb vs elite fut sniper",
    "futsniperweb preco",
    "futsniperweb auto dme",
    "futsniperweb alternative",
    "brazilian fc 27 sniping bot",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/futsniperweb-vs-elitefutbot" },
  openGraph: {
    title: "FutSniperWeb vs Elite FUT SNIPER: Brazil Bot Breakdown",
    description:
      "Compare Brazilian extension FutSniperWeb (3-day trial, Auto DME, Mercado Pago plans) with Elite FUT SNIPER (€19.90/yr, Chrome Web Store, Side Panel HUD).",
    url: "https://www.elitefutbot.com/futsniperweb-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FutSniperWeb vs Elite FUT SNIPER: Brazil Bot Breakdown",
    description:
      "Compare Brazilian extension FutSniperWeb (3-day trial, Auto DME, Mercado Pago plans) with Elite FUT SNIPER (€19.90/yr, Chrome Web Store, Side Panel HUD).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={futSniperWebData} />;
}
