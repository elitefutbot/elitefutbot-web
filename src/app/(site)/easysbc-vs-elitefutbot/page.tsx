import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { easySbcData } from "@/data/competitors/easysbc";

export const metadata: Metadata = {
  title: {
    absolute: "EasySBC vs Elite FUT SNIPER: 2026 Review & Comparison",
  },
  description:
    "EasySBC vs Elite FUT SNIPER review: compare EasySBC's squad builder and blueprints with Elite's Chrome Web Store sniping bot and auto-bidder.",
  keywords: [
    "easysbc",
    "easy sbc",
    "easysbc review",
    "easysbc vs elite fut sniper",
    "easysbc alternative",
    "automated sbc builder",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/easysbc-vs-elitefutbot" },
  openGraph: {
    title: "EasySBC vs Elite FUT SNIPER: 2026 Review & Comparison",
    description:
      "EasySBC vs Elite FUT SNIPER review: compare EasySBC's squad builder and blueprints with Elite's Chrome Web Store sniping bot and auto-bidder.",
    url: "https://www.elitefutbot.com/easysbc-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "EasySBC vs Elite FUT SNIPER: 2026 Review & Comparison",
    description:
      "EasySBC vs Elite FUT SNIPER review: compare EasySBC's squad builder and blueprints with Elite's Chrome Web Store sniping bot and auto-bidder.",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={easySbcData} />;
}
