import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { remxData } from "@/data/competitors/remx";

export const metadata: Metadata = {
  title: {
    absolute: "RemX vs Elite FUT SNIPER: £12.99–£20.99 Bundles Compared",
  },
  description:
    "Compare RemX (snipingboteafc.com: £12.99 mobile, £14.99 PC+SBC, £20.99 bundle) with Elite FUT SNIPER (€19.90/yr, 2-day trial, Chrome Web Store).",
  keywords: [
    "remx sniping bot",
    "rx autobuyer",
    "snipingboteafc.com",
    "remx pricing",
    "remx vs elite fut sniper",
    "remx mobile bundle",
    "remx alternative",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/remx-vs-elitefutbot" },
  openGraph: {
    title: "RemX vs Elite FUT SNIPER: £12.99–£20.99 Bundles Compared",
    description:
      "Compare RemX (snipingboteafc.com: £12.99 mobile, £14.99 PC+SBC, £20.99 bundle) with Elite FUT SNIPER (€19.90/yr, 2-day trial, Chrome Web Store).",
    url: "https://www.elitefutbot.com/remx-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "RemX vs Elite FUT SNIPER: £12.99–£20.99 Bundles Compared",
    description:
      "Compare RemX (snipingboteafc.com: £12.99 mobile, £14.99 PC+SBC, £20.99 bundle) with Elite FUT SNIPER (€19.90/yr, 2-day trial, Chrome Web Store).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={remxData} />;
}
