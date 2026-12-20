import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { paleToolsData } from "@/data/competitors/paletools";

export const metadata: Metadata = {
  title: {
    absolute: "Paletools vs Elite FUT SNIPER: Free Helper vs Autobuyer",
  },
  description:
    "Paletools is a free Web App helper with SBC tools and shortcuts; Elite FUT SNIPER (€19.90/yr) automates sniping and bidding. See when to use either.",
  keywords: [
    "paletools",
    "pale.tools",
    "paletools vs elite fut sniper",
    "paletools autobuyer",
    "paledroid vs chrome extension",
    "paletools sbc templates",
    "paletools alternative for sniping",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/paletools-vs-elitefutbot" },
  openGraph: {
    title: "Paletools vs Elite FUT SNIPER: Free Helper vs Autobuyer",
    description:
      "Paletools is a free Web App helper with SBC tools and shortcuts; Elite FUT SNIPER (€19.90/yr) automates sniping and bidding. See when to use either.",
    url: "https://www.elitefutbot.com/paletools-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Paletools vs Elite FUT SNIPER: Free Helper vs Autobuyer",
    description:
      "Paletools is a free Web App helper with SBC tools and shortcuts; Elite FUT SNIPER (€19.90/yr) automates sniping and bidding. See when to use either.",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={paleToolsData} />;
}
