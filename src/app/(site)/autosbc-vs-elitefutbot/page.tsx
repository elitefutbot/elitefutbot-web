import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { autosbcData } from "@/data/competitors/autosbc";

export const metadata: Metadata = {
  title: {
    absolute: "AutoSBC vs Elite FUT SNIPER: Free SBC Solver vs Bot",
  },
  description:
    "AutoSBC offers a free Chrome/Firefox SBC solver plus paid AutoSBC+ userscript. Compare it to Elite FUT SNIPER (€19.90/yr, 2-day free trial) for sniping.",
  keywords: [
    "autosbc vs elite fut sniper",
    "autosbc plus pricing",
    "autosbc review",
    "autosbc sniping bot",
    "autosbc alternative",
    "autosbc tampermonkey userscript",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/autosbc-vs-elitefutbot" },
  openGraph: {
    title: "AutoSBC vs Elite FUT SNIPER: Free SBC Solver vs Bot",
    description:
      "AutoSBC offers a free Chrome/Firefox SBC solver plus paid AutoSBC+ userscript. Compare it to Elite FUT SNIPER (€19.90/yr, 2-day free trial) for sniping.",
    url: "https://www.elitefutbot.com/autosbc-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AutoSBC vs Elite FUT SNIPER: Free SBC Solver vs Bot",
    description:
      "AutoSBC offers a free Chrome/Firefox SBC solver plus paid AutoSBC+ userscript. Compare it to Elite FUT SNIPER (€19.90/yr, 2-day free trial) for sniping.",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={autosbcData} />;
}
