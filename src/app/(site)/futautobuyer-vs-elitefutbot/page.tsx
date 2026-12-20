import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { futAutoBuyerData } from "@/data/competitors/futautobuyer";

export const metadata: Metadata = {
  title: {
    absolute: "FUT Auto Buyer vs Elite FUT SNIPER: Script Risks & Pricing",
  },
  description:
    "Check futautobuyer.com vs fcautobuyer.com before buying scripts. Compare unverified FC 27 script terms with Elite FUT SNIPER (€19.90/yr, Chrome Web Store).",
  keywords: [
    "futautobuyer vs elite fut sniper",
    "futautobuyer.com review",
    "fut auto buyer pricing",
    "futautobuyer alternative",
    "futautobuyer vs fcautobuyer",
    "legacy fut autobuyer scripts",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/futautobuyer-vs-elitefutbot" },
  openGraph: {
    title: "FUT Auto Buyer vs Elite FUT SNIPER: Script Risks & Pricing",
    description:
      "Check futautobuyer.com vs fcautobuyer.com before buying scripts. Compare unverified FC 27 script terms with Elite FUT SNIPER (€19.90/yr, Chrome Web Store).",
    url: "https://www.elitefutbot.com/futautobuyer-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FUT Auto Buyer vs Elite FUT SNIPER: Script Risks & Pricing",
    description:
      "Check futautobuyer.com vs fcautobuyer.com before buying scripts. Compare unverified FC 27 script terms with Elite FUT SNIPER (€19.90/yr, Chrome Web Store).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={futAutoBuyerData} />;
}
