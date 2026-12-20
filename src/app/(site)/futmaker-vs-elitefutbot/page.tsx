import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { futMakerData } from "@/data/competitors/futmaker";

export const metadata: Metadata = {
  title: {
    absolute: "FUTMaker vs Elite FUT SNIPER: 20k Trial vs €19.90/yr",
  },
  description:
    "FUTMaker (Windows RUB bot, ~468 RUB base, 20k-coin trial, Telegram & captcha solver) vs Elite FUT SNIPER (€19.90/yr Chrome Web Store, 48h unlimited trial).",
  keywords: [
    "futmaker",
    "futmaker pricing",
    "futmaker 20000 coins trial",
    "futmaker vs elite fut sniper",
    "futmaker.com review",
    "futmaker alternative",
    "russian fut transfer bot",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/futmaker-vs-elitefutbot" },
  openGraph: {
    title: "FUTMaker vs Elite FUT SNIPER: 20k Trial vs €19.90/yr",
    description:
      "FUTMaker (Windows RUB bot, ~468 RUB base, 20k-coin trial, Telegram & captcha solver) vs Elite FUT SNIPER (€19.90/yr Chrome Web Store, 48h unlimited trial).",
    url: "https://www.elitefutbot.com/futmaker-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FUTMaker vs Elite FUT SNIPER: 20k Trial vs €19.90/yr",
    description:
      "FUTMaker (Windows RUB bot, ~468 RUB base, 20k-coin trial, Telegram & captcha solver) vs Elite FUT SNIPER (€19.90/yr Chrome Web Store, 48h unlimited trial).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={futMakerData} />;
}
