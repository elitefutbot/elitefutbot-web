import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { eafcSniperData } from "@/data/competitors/eafcsniper";

export const metadata: Metadata = {
  title: {
    absolute: "EAFC Sniper vs Elite FUT SNIPER: $38/Season vs €19.90/yr",
  },
  description:
    "EAFC Sniper costs ~$19/3mo or $38/season with Telegram alerts & a 24h trial. Compare it to Elite FUT SNIPER (€19.90/yr, auto-bidder, 48h free trial).",
  keywords: [
    "eafcsniper vs elite fut sniper",
    "eafcsniper pricing",
    "futsnipe review",
    "eafcsniper free trial",
    "eafcsniper alternative",
    "eafcsniper telegram alerts",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/eafcsniper-vs-elitefutbot" },
  openGraph: {
    title: "EAFC Sniper vs Elite FUT SNIPER: $38/Season vs €19.90/yr",
    description:
      "EAFC Sniper costs ~$19/3mo or $38/season with Telegram alerts & a 24h trial. Compare it to Elite FUT SNIPER (€19.90/yr, auto-bidder, 48h free trial).",
    url: "https://www.elitefutbot.com/eafcsniper-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "EAFC Sniper vs Elite FUT SNIPER: $38/Season vs €19.90/yr",
    description:
      "EAFC Sniper costs ~$19/3mo or $38/season with Telegram alerts & a 24h trial. Compare it to Elite FUT SNIPER (€19.90/yr, auto-bidder, 48h free trial).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={eafcSniperData} />;
}
