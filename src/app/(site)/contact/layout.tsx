import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Support",
  description: "Contact Elite FUT SNIPER support for help with your EA FC 27 & FC 26 Chrome extension, 2-day free trial, billing, or Discord community.",
  keywords: "contact elite fut bot, fut snipe bot support, ea fc autobuyer help",
  alternates: {
    canonical: "https://www.elitefutbot.com/contact",
  },
  openGraph: {
    title: "Contact Support | Elite FUT SNIPER",
    description: "Contact Elite FUT SNIPER support for help with your EA FC 27 & FC 26 Chrome extension, 2-day free trial, billing, or Discord community.",
    url: "https://www.elitefutbot.com/contact",
    siteName: "Elite FUT SNIPER",
    type: "website",
    images: [{ url: "https://www.elitefutbot.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Support | Elite FUT SNIPER",
    description: "Contact Elite FUT SNIPER support for help with your EA FC 27 & FC 26 Chrome extension, 2-day free trial, billing, or Discord community.",
    images: ["https://www.elitefutbot.com/og-image.png"],
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
