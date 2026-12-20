import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { fcEnhancerData } from "@/data/competitors/fcenhancer";

export const metadata: Metadata = {
  title: {
    absolute: "FC Enhancer vs Elite FUT SNIPER: SBC Toolkit vs Trading",
  },
  description:
    "FC27 Enhancer (~200k users, 4.5★) dominates SBCs, Evos & shortcuts (FUTNext IAP ~$10/mo). Compare with Elite FUT SNIPER (€19.90/yr sniping & bidding).",
  keywords: [
    "fcenhancer vs elite fut sniper",
    "fc27 enhancer review",
    "futnext pricing",
    "fc enhancer autobuyer",
    "fc enhancer alternative",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/fcenhancer-vs-elitefutbot" },
  openGraph: {
    title: "FC Enhancer vs Elite FUT SNIPER: SBC Toolkit vs Trading",
    description:
      "FC27 Enhancer (~200k users, 4.5★) dominates SBCs, Evos & shortcuts (FUTNext IAP ~$10/mo). Compare with Elite FUT SNIPER (€19.90/yr sniping & bidding).",
    url: "https://www.elitefutbot.com/fcenhancer-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FC Enhancer vs Elite FUT SNIPER: SBC Toolkit vs Trading",
    description:
      "FC27 Enhancer (~200k users, 4.5★) dominates SBCs, Evos & shortcuts (FUTNext IAP ~$10/mo). Compare with Elite FUT SNIPER (€19.90/yr sniping & bidding).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={fcEnhancerData} />;
}
