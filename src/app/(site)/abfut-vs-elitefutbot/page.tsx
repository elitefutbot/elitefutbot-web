import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { abFutData } from "@/data/competitors/abfut";

export const metadata: Metadata = {
  title: {
    absolute: "ABFut vs Elite FUT SNIPER: Mobile App vs Desktop Bot",
  },
  description:
    "ABFut blends iOS/Android price alerts, SBC help & a Chrome add-on. Compare its free tier + IAP against Elite FUT SNIPER (€19.90/yr, 2-day free trial).",
  keywords: [
    "abfut vs elite fut sniper",
    "abfut 27 review",
    "abfut chrome extension",
    "abfut pricing",
    "abfut alternative",
    "mobile vs desktop fut autobuyer",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/abfut-vs-elitefutbot" },
  openGraph: {
    title: "ABFut vs Elite FUT SNIPER: Mobile App vs Desktop Bot",
    description:
      "ABFut blends iOS/Android price alerts, SBC help & a Chrome add-on. Compare its free tier + IAP against Elite FUT SNIPER (€19.90/yr, 2-day free trial).",
    url: "https://www.elitefutbot.com/abfut-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ABFut vs Elite FUT SNIPER: Mobile App vs Desktop Bot",
    description:
      "ABFut blends iOS/Android price alerts, SBC help & a Chrome add-on. Compare its free tier + IAP against Elite FUT SNIPER (€19.90/yr, 2-day free trial).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={abFutData} />;
}
