import type { Metadata } from "next";
import CompetitorComparisonPage from "@/components/CompetitorComparisonPage";
import { futLockerData } from "@/data/competitors/futlocker";

export const metadata: Metadata = {
  title: {
    absolute: "FUT Locker vs Elite FUT SNIPER: Transfer Bot vs Sniper",
  },
  description:
    "FUT Locker (Win/Mac/Linux coin-transfer app, 12h Discord trial, crypto/PayPal) vs Elite FUT SNIPER (€19.90/yr single-club Chrome sniping, 48h instant trial).",
  keywords: [
    "futlocker",
    "fut locker review",
    "fut locker pricing",
    "futlocker vs elite fut sniper",
    "fut locker free trial",
    "ea fc coin transfer bot",
    "futlocker.com alternative",
  ],
  alternates: { canonical: "https://www.elitefutbot.com/futlocker-vs-elitefutbot" },
  openGraph: {
    title: "FUT Locker vs Elite FUT SNIPER: Transfer Bot vs Sniper",
    description:
      "FUT Locker (Win/Mac/Linux coin-transfer app, 12h Discord trial, crypto/PayPal) vs Elite FUT SNIPER (€19.90/yr single-club Chrome sniping, 48h instant trial).",
    url: "https://www.elitefutbot.com/futlocker-vs-elitefutbot",
    siteName: "Elite FUT SNIPER",
    type: "article",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FUT Locker vs Elite FUT SNIPER: Transfer Bot vs Sniper",
    description:
      "FUT Locker (Win/Mac/Linux coin-transfer app, 12h Discord trial, crypto/PayPal) vs Elite FUT SNIPER (€19.90/yr single-club Chrome sniping, 48h instant trial).",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function Page() {
  return <CompetitorComparisonPage data={futLockerData} />;
}
