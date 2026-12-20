import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { bakersBotData } from "@/data/competitors/bakers-bot";

export const metadata: Metadata = {
  title: {
    absolute: "Baker's Bot vs Elite FUT SNIPER: £25.50+ vs €19.90/yr",
  },
  description:
    "Baker's Bot costs £25.50/365d (+£9.99/mo Pro) with a live SBC Solver & no trial. Compare it against Elite FUT SNIPER (€19.90/yr, 2-day free trial).",
  keywords: [
    "bakers bot vs elite fut sniper",
    "bakers bot pricing",
    "bakers bot review",
    "bakers bot pro add-on",
    "bakers bot alternative",
    "bakers bot free trial",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/bakers-bot-vs-elitefutbot" },
  openGraph: {
    title: "Baker's Bot vs Elite FUT SNIPER: £25.50+ vs €19.90/yr",
    description:
      "Baker's Bot costs £25.50/365d (+£9.99/mo Pro) with a live SBC Solver & no trial. Compare it against Elite FUT SNIPER (€19.90/yr, 2-day free trial).",
    url: "https://www.elitefutbot.com/bakers-bot-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Baker's Bot vs Elite FUT SNIPER: £25.50+ vs €19.90/yr",
    description:
      "Baker's Bot costs £25.50/365d (+£9.99/mo Pro) with a live SBC Solver & no trial. Compare it against Elite FUT SNIPER (€19.90/yr, 2-day free trial).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={bakersBotData} />;
}
