import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { magicBuyerData } from "@/data/competitors/magicbuyer";

export const metadata: Metadata = {
  title: {
    absolute: "MagicBuyer-UT vs Elite FUT SNIPER: Script or Extension?",
  },
  description:
    "Compare open-source Tampermonkey script MagicBuyer-UT with Elite FUT SNIPER (€19.90/yr): SBC tools, setup effort, maintenance, and EA risk trade-offs.",
  keywords: [
    "magicbuyer-ut",
    "magicbuyer github",
    "magicbuyer tampermonkey",
    "magicbuyer vs elite fut sniper",
    "magicbuyer alternative",
    "amine1921 magicbuyer",
    "fc 27 userscript vs chrome extension",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/magicbuyer-vs-elitefutbot" },
  openGraph: {
    title: "MagicBuyer-UT vs Elite FUT SNIPER: Script or Extension?",
    description:
      "Compare open-source Tampermonkey script MagicBuyer-UT with Elite FUT SNIPER (€19.90/yr): SBC tools, setup effort, maintenance, and EA risk trade-offs.",
    url: "https://www.elitefutbot.com/magicbuyer-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "MagicBuyer-UT vs Elite FUT SNIPER: Script or Extension?",
    description:
      "Compare open-source Tampermonkey script MagicBuyer-UT with Elite FUT SNIPER (€19.90/yr): SBC tools, setup effort, maintenance, and EA risk trade-offs.",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={magicBuyerData} />;
}
