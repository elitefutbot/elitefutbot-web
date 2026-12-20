import type { Metadata } from "next";
import { ReferralContent } from "./ReferralContent";

export const metadata: Metadata = {
  title: "Referral Program",
  description:
    "Share your Elite FUT SNIPER referral link with EA FC 27 & FC 26 traders and earn account credit on every qualified signup from the Chrome Web Store.",
  alternates: { canonical: "https://www.elitefutbot.com/referral" },
  openGraph: {
    title: "Referral Program | Elite FUT SNIPER",
    description:
      "Share your Elite FUT SNIPER referral link with EA FC 27 & FC 26 traders and earn account credit on every qualified signup from the Chrome Web Store.",
    url: "https://www.elitefutbot.com/referral",
    siteName: "Elite FUT SNIPER",
    type: "website",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Referral Program | Elite FUT SNIPER",
    description:
      "Share your Elite FUT SNIPER referral link with EA FC 27 & FC 26 traders and earn account credit on every qualified signup from the Chrome Web Store.",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function ReferralPage() {
  return <ReferralContent />;
}
