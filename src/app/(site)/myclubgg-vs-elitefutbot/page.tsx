import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { myclubggData } from "@/data/competitors/myclubgg";

export const metadata: Metadata = {
  title: {
    absolute: "MyClub.gg vs Elite FUT SNIPER: Club Tracker vs Bot",
  },
  description:
    "MyClub.gg tracks club value, pack history, and SBCs (~$16/yr Premium or free). Compare it with Elite FUT SNIPER (€19.90/yr, auto-sniping, 2-day trial).",
  keywords: [
    "myclub.gg vs elite fut sniper",
    "myclub.gg review",
    "myclub.gg pricing",
    "myclub.gg premium",
    "myclub.gg sbc solver",
    "myclub.gg alternative",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/myclubgg-vs-elitefutbot" },
  openGraph: {
    title: "MyClub.gg vs Elite FUT SNIPER: Club Tracker vs Bot",
    description:
      "MyClub.gg tracks club value, pack history, and SBCs (~$16/yr Premium or free). Compare it with Elite FUT SNIPER (€19.90/yr, auto-sniping, 2-day trial).",
    url: "https://www.elitefutbot.com/myclubgg-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "MyClub.gg vs Elite FUT SNIPER: Club Tracker vs Bot",
    description:
      "MyClub.gg tracks club value, pack history, and SBCs (~$16/yr Premium or free). Compare it with Elite FUT SNIPER (€19.90/yr, auto-sniping, 2-day trial).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={myclubggData} />;
}
