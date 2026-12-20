import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { futSniperData } from "@/data/competitors/futsniper";

export const metadata: Metadata = {
  title: {
    absolute: "FUT Sniper vs Elite FUT SNIPER: $4.99/mo vs €19.90/yr",
  },
  description:
    "Compare FUTSniper (futsniper.online $4.99–$14.99/mo, 3-day trial) and futsniperbot.com (400–900 RUB) vs Elite FUT SNIPER (€19.90/yr flat, no preset caps).",
  keywords: [
    "futsniper",
    "futsniper.online pricing",
    "futsniperbot.com",
    "fut sniper vs elite fut sniper",
    "futsniper free trial",
    "futsniper review",
    "futsniper alternative",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/futsniper-vs-elitefutbot" },
  openGraph: {
    title: "FUT Sniper vs Elite FUT SNIPER: $4.99/mo vs €19.90/yr",
    description:
      "Compare FUTSniper (futsniper.online $4.99–$14.99/mo, 3-day trial) and futsniperbot.com (400–900 RUB) vs Elite FUT SNIPER (€19.90/yr flat, no preset caps).",
    url: "https://www.elitefutbot.com/futsniper-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FUT Sniper vs Elite FUT SNIPER: $4.99/mo vs €19.90/yr",
    description:
      "Compare FUTSniper (futsniper.online $4.99–$14.99/mo, 3-day trial) and futsniperbot.com (400–900 RUB) vs Elite FUT SNIPER (€19.90/yr flat, no preset caps).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={futSniperData} />;
}
