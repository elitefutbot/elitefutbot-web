import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { easyFutWebData } from "@/data/competitors/easyfutweb";

export const metadata: Metadata = {
  title: {
    absolute: "EasyFutWeb vs Elite FUT SNIPER: Userscript vs MV3 Bot",
  },
  description:
    "EasyFutWeb uses Tampermonkey/Firefox scripts & reseller passes; Elite FUT SNIPER is a Chrome Web Store MV3 bot at €19.90/yr with a 2-day free trial.",
  keywords: [
    "easyfutweb vs elite fut sniper",
    "easyfutweb review",
    "easyfutweb pricing",
    "easyfutweb tampermonkey",
    "easyfutweb alternative",
    "ea fc userscript autobuyer",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/easyfutweb-vs-elitefutbot" },
  openGraph: {
    title: "EasyFutWeb vs Elite FUT SNIPER: Userscript vs MV3 Bot",
    description:
      "EasyFutWeb uses Tampermonkey/Firefox scripts & reseller passes; Elite FUT SNIPER is a Chrome Web Store MV3 bot at €19.90/yr with a 2-day free trial.",
    url: "https://www.elitefutbot.com/easyfutweb-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "EasyFutWeb vs Elite FUT SNIPER: Userscript vs MV3 Bot",
    description:
      "EasyFutWeb uses Tampermonkey/Firefox scripts & reseller passes; Elite FUT SNIPER is a Chrome Web Store MV3 bot at €19.90/yr with a 2-day free trial.",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={easyFutWebData} />;
}
