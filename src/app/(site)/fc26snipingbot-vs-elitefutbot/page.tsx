import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { fc26SnipingBotData } from "@/data/competitors/fc26snipingbot";

export const metadata: Metadata = {
  title: {
    absolute: "FC26 Sniping Bot vs Elite FUT SNIPER: Waitlist vs Live",
  },
  description:
    "FC26 Sniping Bot PRO+ sits on an FC 26 waitlist & promotes coin selling. Compare it with Elite FUT SNIPER: live on Chrome Web Store, €19.90/yr, FC 27 ready.",
  keywords: [
    "fc26snipingbot vs elite fut sniper",
    "fc26 sniping bot pro+",
    "fc26snipingbot.com review",
    "fc26snipingbot alternative",
    "futreveal sniping bot",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/fc26snipingbot-vs-elitefutbot" },
  openGraph: {
    title: "FC26 Sniping Bot vs Elite FUT SNIPER: Waitlist vs Live",
    description:
      "FC26 Sniping Bot PRO+ sits on an FC 26 waitlist & promotes coin selling. Compare it with Elite FUT SNIPER: live on Chrome Web Store, €19.90/yr, FC 27 ready.",
    url: "https://www.elitefutbot.com/fc26snipingbot-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FC26 Sniping Bot vs Elite FUT SNIPER: Waitlist vs Live",
    description:
      "FC26 Sniping Bot PRO+ sits on an FC 26 waitlist & promotes coin selling. Compare it with Elite FUT SNIPER: live on Chrome Web Store, €19.90/yr, FC 27 ready.",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={fc26SnipingBotData} />;
}
