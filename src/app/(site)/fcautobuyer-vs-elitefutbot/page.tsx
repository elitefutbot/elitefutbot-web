import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { fcAutoBuyerData } from "@/data/competitors/fcautobuyer";

export const metadata: Metadata = {
  title: {
    absolute: "FC AutoBuyer vs Elite FUT SNIPER: £7.99/mo vs €19.90/yr",
  },
  description:
    "FC AutoBuyer costs £7.99/mo or £29.99/season with loss-prevention caps & a 2h trial. Compare it with Elite FUT SNIPER (€19.90/yr, auto-bidder, 48h trial).",
  keywords: [
    "fcautobuyer vs elite fut sniper",
    "fcautobuyer.com review",
    "fc autobuyer pricing",
    "fc autobuyer free trial",
    "fcautobuyer alternative",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/fcautobuyer-vs-elitefutbot" },
  openGraph: {
    title: "FC AutoBuyer vs Elite FUT SNIPER: £7.99/mo vs €19.90/yr",
    description:
      "FC AutoBuyer costs £7.99/mo or £29.99/season with loss-prevention caps & a 2h trial. Compare it with Elite FUT SNIPER (€19.90/yr, auto-bidder, 48h trial).",
    url: "https://www.elitefutbot.com/fcautobuyer-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FC AutoBuyer vs Elite FUT SNIPER: £7.99/mo vs €19.90/yr",
    description:
      "FC AutoBuyer costs £7.99/mo or £29.99/season with loss-prevention caps & a 2h trial. Compare it with Elite FUT SNIPER (€19.90/yr, auto-bidder, 48h trial).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={fcAutoBuyerData} />;
}
