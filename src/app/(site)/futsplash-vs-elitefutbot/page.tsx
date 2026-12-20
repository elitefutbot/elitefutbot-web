import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { futsplashData } from "@/data/competitors/futsplash";

export const metadata: Metadata = {
  title: {
    absolute: "FUTSplash vs Elite FUT SNIPER: £49.99 Pass vs €19.90/yr",
  },
  description:
    "FUTSplash costs £9.99/mo or £49.99 Season Pass with card-required 24h trial. Compare it against Elite FUT SNIPER (€19.90/yr, card-free 2-day trial).",
  keywords: [
    "futsplash vs elite fut sniper",
    "futsplash pricing",
    "futsplash season pass",
    "futsplash lifetime",
    "futsplash free trial",
    "futsplash alternative",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/futsplash-vs-elitefutbot" },
  openGraph: {
    title: "FUTSplash vs Elite FUT SNIPER: £49.99 Pass vs €19.90/yr",
    description:
      "FUTSplash costs £9.99/mo or £49.99 Season Pass with card-required 24h trial. Compare it against Elite FUT SNIPER (€19.90/yr, card-free 2-day trial).",
    url: "https://www.elitefutbot.com/futsplash-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FUTSplash vs Elite FUT SNIPER: £49.99 Pass vs €19.90/yr",
    description:
      "FUTSplash costs £9.99/mo or £49.99 Season Pass with card-required 24h trial. Compare it against Elite FUT SNIPER (€19.90/yr, card-free 2-day trial).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={futsplashData} />;
}
