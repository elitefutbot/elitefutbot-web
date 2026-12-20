import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { futtbotData } from "@/data/competitors/futtbot";

export const metadata: Metadata = {
  title: {
    absolute: "FUTTBOT vs Elite FUT SNIPER: Subscription Cost Audit",
  },
  description:
    "Compare FUTTBOT (€7.49/mo–€59.99/yr sale pricing, browser & mobile beta) with Elite FUT SNIPER (€19.90/yr flat, Chrome Web Store, 2-day no-card trial).",
  keywords: [
    "futtbot",
    "futtbot.com",
    "futtbot pricing",
    "futtbot vs elite fut sniper",
    "fut trade bot review",
    "futtbot promo cost",
    "futtbot alternative",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/futtbot-vs-elitefutbot" },
  openGraph: {
    title: "FUTTBOT vs Elite FUT SNIPER: Subscription Cost Audit",
    description:
      "Compare FUTTBOT (€7.49/mo–€59.99/yr sale pricing, browser & mobile beta) with Elite FUT SNIPER (€19.90/yr flat, Chrome Web Store, 2-day no-card trial).",
    url: "https://www.elitefutbot.com/futtbot-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FUTTBOT vs Elite FUT SNIPER: Subscription Cost Audit",
    description:
      "Compare FUTTBOT (€7.49/mo–€59.99/yr sale pricing, browser & mobile beta) with Elite FUT SNIPER (€19.90/yr flat, Chrome Web Store, 2-day no-card trial).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={futtbotData} />;
}
