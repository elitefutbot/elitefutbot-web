import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { eafcSnipingBotData } from "@/data/competitors/eafcsnipingbot";

export const metadata: Metadata = {
  title: {
    absolute: "EAFC Sniping Bot vs Elite FUT SNIPER: 12h vs 48h Trial",
  },
  description:
    "EAFC Sniping Bot offers a 12h trial, FUTWIZ/FUTBIN pricing & Telegram alerts on a one-time FC 27 pass. Compare with Elite FUT SNIPER (€19.90/yr, 48h trial).",
  keywords: [
    "eafcsnipingbot vs elite fut sniper",
    "eafcsnipingbot review",
    "eafcsnipingbot pricing",
    "eafcsnipingbot free trial",
    "eafcsnipingbot alternative",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/eafcsnipingbot-vs-elitefutbot" },
  openGraph: {
    title: "EAFC Sniping Bot vs Elite FUT SNIPER: 12h vs 48h Trial",
    description:
      "EAFC Sniping Bot offers a 12h trial, FUTWIZ/FUTBIN pricing & Telegram alerts on a one-time FC 27 pass. Compare with Elite FUT SNIPER (€19.90/yr, 48h trial).",
    url: "https://www.elitefutbot.com/eafcsnipingbot-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "EAFC Sniping Bot vs Elite FUT SNIPER: 12h vs 48h Trial",
    description:
      "EAFC Sniping Bot offers a 12h trial, FUTWIZ/FUTBIN pricing & Telegram alerts on a one-time FC 27 pass. Compare with Elite FUT SNIPER (€19.90/yr, 48h trial).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={eafcSnipingBotData} />;
}
