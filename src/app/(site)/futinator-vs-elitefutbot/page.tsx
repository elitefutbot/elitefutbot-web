import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { futinatorData } from "@/data/competitors/futinator";

export const metadata: Metadata = {
  title: {
    absolute: "Futinator vs Elite FUT SNIPER: €42–€49 Season vs €19.90",
  },
  description:
    "Futinator (€0/€2.79 manual hotkeys, ~€42–€49 Futinator+ autobuyer) vs Elite FUT SNIPER (€19.90/yr full Chrome Web Store sniping, FC 27 & 26, 2-day trial).",
  keywords: [
    "futinator",
    "futinator plus pricing",
    "futinator review",
    "futinator vs elite fut sniper",
    "futinator free vs plus",
    "futinator.com alternative",
    "futinator fc 27",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/futinator-vs-elitefutbot" },
  openGraph: {
    title: "Futinator vs Elite FUT SNIPER: €42–€49 Season vs €19.90",
    description:
      "Futinator (€0/€2.79 manual hotkeys, ~€42–€49 Futinator+ autobuyer) vs Elite FUT SNIPER (€19.90/yr full Chrome Web Store sniping, FC 27 & 26, 2-day trial).",
    url: "https://www.elitefutbot.com/futinator-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Futinator vs Elite FUT SNIPER: €42–€49 Season vs €19.90",
    description:
      "Futinator (€0/€2.79 manual hotkeys, ~€42–€49 Futinator+ autobuyer) vs Elite FUT SNIPER (€19.90/yr full Chrome Web Store sniping, FC 27 & 26, 2-day trial).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={futinatorData} />;
}
