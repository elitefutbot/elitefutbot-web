import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { futStarzData } from "@/data/competitors/futstarz";

export const metadata: Metadata = {
  title: {
    absolute: "FutStarz vs Elite FUT SNIPER: Cloud ÜV vs Local Sniper",
  },
  description:
    "Compare FutStarz cloud ÜV bot (€12.99–€99.99/30d, 4-day trial) with Elite FUT SNIPER (€19.90/yr local Chrome extension). Full pricing math & trade-offs.",
  keywords: [
    "futstarz",
    "futstarz pricing",
    "futstarz vs elite fut sniper",
    "futstarz uv bot",
    "futstarz alternative",
    "cloud uv trading bot vs local extension",
    "futstarz 10 month cost",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/futstarz-vs-elitefutbot" },
  openGraph: {
    title: "FutStarz vs Elite FUT SNIPER: Cloud ÜV vs Local Sniper",
    description:
      "Compare FutStarz cloud ÜV bot (€12.99–€99.99/30d, 4-day trial) with Elite FUT SNIPER (€19.90/yr local Chrome extension). Full pricing math & trade-offs.",
    url: "https://www.elitefutbot.com/futstarz-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FutStarz vs Elite FUT SNIPER: Cloud ÜV vs Local Sniper",
    description:
      "Compare FutStarz cloud ÜV bot (€12.99–€99.99/30d, 4-day trial) with Elite FUT SNIPER (€19.90/yr local Chrome extension). Full pricing math & trade-offs.",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={futStarzData} />;
}
