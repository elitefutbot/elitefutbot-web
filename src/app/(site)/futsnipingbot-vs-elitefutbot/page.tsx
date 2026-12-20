import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { futSnipingBotData } from "@/data/competitors/futsnipingbot";

export const metadata: Metadata = {
  title: {
    absolute: "FUT Sniping Bot vs Elite FUT SNIPER: £24.99 vs €19.90",
  },
  description:
    "Compare FUT Sniping Bot (£24.99 one-time, £29.98 w/ mobile) against Elite FUT SNIPER (€19.90/yr, 2-day free trial, FUTBIN/FUTGG badges, Side Panel HUD).",
  keywords: [
    "futsnipingbot",
    "futsnipingbot.com",
    "fut sniping bot price",
    "fut sniping bot vs elite fut sniper",
    "fut sniping bot review",
    "futsnipingbot mobile bundle",
    "futsnipingbot alternative",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/futsnipingbot-vs-elitefutbot" },
  openGraph: {
    title: "FUT Sniping Bot vs Elite FUT SNIPER: £24.99 vs €19.90",
    description:
      "Compare FUT Sniping Bot (£24.99 one-time, £29.98 w/ mobile) against Elite FUT SNIPER (€19.90/yr, 2-day free trial, FUTBIN/FUTGG badges, Side Panel HUD).",
    url: "https://www.elitefutbot.com/futsnipingbot-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FUT Sniping Bot vs Elite FUT SNIPER: £24.99 vs €19.90",
    description:
      "Compare FUT Sniping Bot (£24.99 one-time, £29.98 w/ mobile) against Elite FUT SNIPER (€19.90/yr, 2-day free trial, FUTBIN/FUTGG badges, Side Panel HUD).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={futSnipingBotData} />;
}
