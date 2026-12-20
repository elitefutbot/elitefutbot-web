import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { ravenData } from "@/data/competitors/raven";

export const metadata: Metadata = {
  title: {
    absolute: "Raven for FIFA vs Elite FUT SNIPER: GitHub Script Audit",
  },
  description:
    "Compare Raven (XTUFE/raven-for-fifa) Tampermonkey script with Elite FUT SNIPER (€19.90/yr): SBC solving, setup friction, maintenance, and safety notes.",
  keywords: [
    "raven for fifa",
    "xtufe raven-for-fifa",
    "raven.js tampermonkey",
    "raven vs elite fut sniper",
    "raven fifa alternative",
    "open source fut sniper",
    "fc 27 tampermonkey script",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/raven-vs-elitefutbot" },
  openGraph: {
    title: "Raven for FIFA vs Elite FUT SNIPER: GitHub Script Audit",
    description:
      "Compare Raven (XTUFE/raven-for-fifa) Tampermonkey script with Elite FUT SNIPER (€19.90/yr): SBC solving, setup friction, maintenance, and safety notes.",
    url: "https://www.elitefutbot.com/raven-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Raven for FIFA vs Elite FUT SNIPER: GitHub Script Audit",
    description:
      "Compare Raven (XTUFE/raven-for-fifa) Tampermonkey script with Elite FUT SNIPER (€19.90/yr): SBC solving, setup friction, maintenance, and safety notes.",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={ravenData} />;
}
