import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { futBotManagerData } from "@/data/competitors/futbotmanager";

export const metadata: Metadata = {
  title: {
    absolute: "FutBotManager vs Elite FUT SNIPER: Desktop vs Chrome",
  },
  description:
    "FutBotManager Pro runs multi-account Windows fleets from €11.99/mo per account. Compare it to Elite FUT SNIPER (€19.90/yr Chrome extension, Mac/Win).",
  keywords: [
    "futbotmanager vs elite fut sniper",
    "futbotmanager pro pricing",
    "futbotmanager review",
    "futbotmanager vs fc copilot",
    "futbotmanager alternative",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/futbotmanager-vs-elitefutbot" },
  openGraph: {
    title: "FutBotManager vs Elite FUT SNIPER: Desktop vs Chrome",
    description:
      "FutBotManager Pro runs multi-account Windows fleets from €11.99/mo per account. Compare it to Elite FUT SNIPER (€19.90/yr Chrome extension, Mac/Win).",
    url: "https://www.elitefutbot.com/futbotmanager-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FutBotManager vs Elite FUT SNIPER: Desktop vs Chrome",
    description:
      "FutBotManager Pro runs multi-account Windows fleets from €11.99/mo per account. Compare it to Elite FUT SNIPER (€19.90/yr Chrome extension, Mac/Win).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={futBotManagerData} />;
}
