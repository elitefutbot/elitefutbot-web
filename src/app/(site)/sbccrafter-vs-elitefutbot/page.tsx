import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { sbccrafterData } from "@/data/competitors/sbccrafter";

export const metadata: Metadata = {
  title: {
    absolute: "SbcCrafter vs Elite FUT SNIPER: SBCs vs Sniping",
  },
  description:
    "SbcCrafter offers 20 free SBC solves/day (€2.99/mo Elite) plus Evo and pack tools. Compare with Elite FUT SNIPER (€19.90/yr, auto-sniping, 2-day trial).",
  keywords: [
    "sbccrafter vs elite fut sniper",
    "sbccrafter review",
    "sbccrafter pricing",
    "sbccrafter elite plan",
    "sbccrafter alternative",
    "sbccrafter fc 27",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/sbccrafter-vs-elitefutbot" },
  openGraph: {
    title: "SbcCrafter vs Elite FUT SNIPER: SBCs vs Sniping",
    description:
      "SbcCrafter offers 20 free SBC solves/day (€2.99/mo Elite) plus Evo and pack tools. Compare with Elite FUT SNIPER (€19.90/yr, auto-sniping, 2-day trial).",
    url: "https://www.elitefutbot.com/sbccrafter-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SbcCrafter vs Elite FUT SNIPER: SBCs vs Sniping",
    description:
      "SbcCrafter offers 20 free SBC solves/day (€2.99/mo Elite) plus Evo and pack tools. Compare with Elite FUT SNIPER (€19.90/yr, auto-sniping, 2-day trial).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={sbccrafterData} />;
}
