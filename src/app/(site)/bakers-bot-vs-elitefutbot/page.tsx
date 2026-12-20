import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { bakersBotData } from "@/data/competitors/bakers-bot";

export const metadata: Metadata = {
  title: {
    absolute: "Baker's Bot vs Elite FUT SNIPER: Pricing, SBC Solver & Review",
  },
  description:
    "Compare Baker's Bot (£25.50/yr + £9.99/mo Pro, live SBC solver, no trial) vs Elite FUT SNIPER (€19.90/yr Chrome Web Store extension, 2-day free trial).",
  keywords: [
    "baker's bot",
    "bakers bot",
    "bakers-bot.com",
    "bakers bot alternative",
    "bakers bot pricing",
    "bakers bot vs elitefutbot",
    "bakers bot review",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/bakers-bot-vs-elitefutbot" },
  openGraph: {
    title: "Baker's Bot vs Elite FUT SNIPER: Pricing, SBC Solver & Review",
    description:
      "Compare Baker's Bot (£25.50/yr + £9.99/mo Pro, live SBC solver, no trial) vs Elite FUT SNIPER (€19.90/yr Chrome Web Store extension, 2-day free trial).",
    url: "https://www.elitefutbot.com/bakers-bot-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Baker's Bot vs Elite FUT SNIPER: Pricing, SBC Solver & Review",
    description:
      "Compare Baker's Bot (£25.50/yr + £9.99/mo Pro, live SBC solver, no trial) vs Elite FUT SNIPER (€19.90/yr Chrome Web Store extension, 2-day free trial).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={bakersBotData} />;
}
