import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { fc27AutoTraderData } from "@/data/competitors/fc27autotrader";

export const metadata: Metadata = {
  title: {
    absolute: "FC27 Auto Trader vs Elite FUT SNIPER: CWS Features & Cost",
  },
  description:
    "FC27 Auto Trader (~426 users) adds free Telegram logs with unlisted IAP fees. Compare it to Elite FUT SNIPER (€19.90/yr, auto-bidder, 2-day free trial).",
  keywords: [
    "fc27autotrader vs elite fut sniper",
    "fc27 auto trader review",
    "data menu limited fc27",
    "fc27 auto trader pricing",
    "fc27 auto trader alternative",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/fc27autotrader-vs-elitefutbot" },
  openGraph: {
    title: "FC27 Auto Trader vs Elite FUT SNIPER: CWS Features & Cost",
    description:
      "FC27 Auto Trader (~426 users) adds free Telegram logs with unlisted IAP fees. Compare it to Elite FUT SNIPER (€19.90/yr, auto-bidder, 2-day free trial).",
    url: "https://www.elitefutbot.com/fc27autotrader-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FC27 Auto Trader vs Elite FUT SNIPER: CWS Features & Cost",
    description:
      "FC27 Auto Trader (~426 users) adds free Telegram logs with unlisted IAP fees. Compare it to Elite FUT SNIPER (€19.90/yr, auto-bidder, 2-day free trial).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={fc27AutoTraderData} />;
}
