import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { futfiltersData } from "@/data/competitors/futfilters";

export const metadata: Metadata = {
  title: {
    absolute: "FutFilters vs Elite FUT SNIPER: Userscript vs Extension",
  },
  description:
    "FutFilters charges $3–$6/mo on Patreon for hourly filters & Tampermonkey scripts. Compare it with Elite FUT SNIPER (€19.90/yr, Chrome Web Store).",
  keywords: [
    "futfilters vs elite fut sniper",
    "futfilters pricing",
    "futfilters patreon",
    "futfilters tampermonkey",
    "futfilters test drive",
    "futfilters alternative",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/futfilters-vs-elitefutbot" },
  openGraph: {
    title: "FutFilters vs Elite FUT SNIPER: Userscript vs Extension",
    description:
      "FutFilters charges $3–$6/mo on Patreon for hourly filters & Tampermonkey scripts. Compare it with Elite FUT SNIPER (€19.90/yr, Chrome Web Store).",
    url: "https://www.elitefutbot.com/futfilters-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FutFilters vs Elite FUT SNIPER: Userscript vs Extension",
    description:
      "FutFilters charges $3–$6/mo on Patreon for hourly filters & Tampermonkey scripts. Compare it with Elite FUT SNIPER (€19.90/yr, Chrome Web Store).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={futfiltersData} />;
}
