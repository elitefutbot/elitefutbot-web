import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { fctoolsData } from "@/data/competitors/fctools";

export const metadata: Metadata = {
  title: {
    absolute: "FCtools.gg vs Elite FUT SNIPER: Free Toolkit vs Pro Bot",
  },
  description:
    "FCtools.gg is a free FC 27 extension with SBC solving, Gallery, and Rivals tracking. Compare it to Elite FUT SNIPER (€19.90/yr, 2-day trial) for sniping.",
  keywords: [
    "fctools gg vs elite fut sniper",
    "fctools gg review",
    "fctools gg fc 27",
    "fctools gg sniping bot",
    "fctools gg alternative",
    "fctools sbc solver",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/fctools-vs-elitefutbot" },
  openGraph: {
    title: "FCtools.gg vs Elite FUT SNIPER: Free Toolkit vs Pro Bot",
    description:
      "FCtools.gg is a free FC 27 extension with SBC solving, Gallery, and Rivals tracking. Compare it to Elite FUT SNIPER (€19.90/yr, 2-day trial) for sniping.",
    url: "https://www.elitefutbot.com/fctools-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FCtools.gg vs Elite FUT SNIPER: Free Toolkit vs Pro Bot",
    description:
      "FCtools.gg is a free FC 27 extension with SBC solving, Gallery, and Rivals tracking. Compare it to Elite FUT SNIPER (€19.90/yr, 2-day trial) for sniping.",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={fctoolsData} />;
}
