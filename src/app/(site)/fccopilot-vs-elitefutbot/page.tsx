import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { fcCopilotData } from "@/data/competitors/fccopilot";

export const metadata: Metadata = {
  title: {
    absolute: "FC Copilot vs Elite FUT SNIPER: FCP Points vs €19.90/yr",
  },
  description:
    "FC Copilot uses modular FCP point tiers (from €8/mo, FREE basic tier) via FutBotManager. Compare it with Elite FUT SNIPER (€19.90/yr flat, 2-day trial).",
  keywords: [
    "fccopilot vs elite fut sniper",
    "fc copilot pricing fcp",
    "fc copilot review",
    "fccopilot.com futbotmanager",
    "fc copilot alternative",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/fccopilot-vs-elitefutbot" },
  openGraph: {
    title: "FC Copilot vs Elite FUT SNIPER: FCP Points vs €19.90/yr",
    description:
      "FC Copilot uses modular FCP point tiers (from €8/mo, FREE basic tier) via FutBotManager. Compare it with Elite FUT SNIPER (€19.90/yr flat, 2-day trial).",
    url: "https://www.elitefutbot.com/fccopilot-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FC Copilot vs Elite FUT SNIPER: FCP Points vs €19.90/yr",
    description:
      "FC Copilot uses modular FCP point tiers (from €8/mo, FREE basic tier) via FutBotManager. Compare it with Elite FUT SNIPER (€19.90/yr flat, 2-day trial).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={fcCopilotData} />;
}
