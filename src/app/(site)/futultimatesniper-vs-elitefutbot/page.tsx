import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { futUltimateSniperData } from "@/data/competitors/futultimatesniper";

export const metadata: Metadata = {
  title: {
    absolute: "FUT Ultimate Sniper vs Elite: Modular Packs vs Flat Fee",
  },
  description:
    "Compare FUT Ultimate Sniper ($14.99 T. Plus, $20.99 T. Auto, SBC tools) with Elite FUT SNIPER (€19.90/yr flat, Chrome Web Store, auto-updates & HUD).",
  keywords: [
    "futultimatesniper",
    "fut ultimate sniper",
    "fus t auto price",
    "fut ultimate sniper vs elite fut sniper",
    "fut ultimate sniper zip install",
    "fut ultimate sniper alternative",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/futultimatesniper-vs-elitefutbot" },
  openGraph: {
    title: "FUT Ultimate Sniper vs Elite: Modular Packs vs Flat Fee",
    description:
      "Compare FUT Ultimate Sniper ($14.99 T. Plus, $20.99 T. Auto, SBC tools) with Elite FUT SNIPER (€19.90/yr flat, Chrome Web Store, auto-updates & HUD).",
    url: "https://www.elitefutbot.com/futultimatesniper-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FUT Ultimate Sniper vs Elite: Modular Packs vs Flat Fee",
    description:
      "Compare FUT Ultimate Sniper ($14.99 T. Plus, $20.99 T. Auto, SBC tools) with Elite FUT SNIPER (€19.90/yr flat, Chrome Web Store, auto-updates & HUD).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={futUltimateSniperData} />;
}
