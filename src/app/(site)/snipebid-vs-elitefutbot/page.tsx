import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { snipebidData } from "@/data/competitors/snipebid";

export const metadata: Metadata = {
  title: {
    absolute: "SnipeBid vs Elite FUT SNIPER: $14.99/mo vs €19.90/yr",
  },
  description:
    "SnipeBid charges $14.99/mo with Chrome + Android, SBC solver, and a 3-day trial. Compare vs Elite FUT SNIPER (€19.90/yr, Side Panel HUD, 2-day trial).",
  keywords: [
    "snipebid vs elite fut sniper",
    "snipebid review",
    "snipebid pricing",
    "snipebid alternative",
    "snipebid android app",
    "snipebid free trial",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/snipebid-vs-elitefutbot" },
  openGraph: {
    title: "SnipeBid vs Elite FUT SNIPER: $14.99/mo vs €19.90/yr",
    description:
      "SnipeBid charges $14.99/mo with Chrome + Android, SBC solver, and a 3-day trial. Compare vs Elite FUT SNIPER (€19.90/yr, Side Panel HUD, 2-day trial).",
    url: "https://www.elitefutbot.com/snipebid-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SnipeBid vs Elite FUT SNIPER: $14.99/mo vs €19.90/yr",
    description:
      "SnipeBid charges $14.99/mo with Chrome + Android, SBC solver, and a 3-day trial. Compare vs Elite FUT SNIPER (€19.90/yr, Side Panel HUD, 2-day trial).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={snipebidData} />;
}
