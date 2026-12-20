import type { NextConfig } from "next";
import path from "path";
import { ACTIVE_ROUTED_LOCALES } from "./src/data/locales/registry";

const BACKEND_API_URL =
  process.env.BACKEND_API_URL ?? "https://elitefutbot-backend-three.vercel.app";

// Translated pages (/<locale>) have their own root layout, which server-renders
// the correct <html lang> and dir. Also send a Content-Language header so
// non-rendering crawlers (Bing/Copilot, AI search fetchers) see the language
// in the raw response too.
const localeLanguageHeaders = ACTIVE_ROUTED_LOCALES.flatMap((locale) =>
  [`/${locale.prefix}`, `/${locale.prefix}/:path*`].map((source) => ({
    source,
    headers: [{ key: "Content-Language", value: locale.hreflang }],
  }))
);

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  reactStrictMode: true,
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${BACKEND_API_URL}/api/:path*`,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
      },
    ],
    formats: ['image/avif', 'image/webp'],
    qualities: [75, 85],
    minimumCacheTTL: 31536000,
  },
  turbopack: {
    root: __dirname,
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          // Minimal CSP: framing control plus two directives that block plugin
          // content (object-src) and <base> tag hijacking (base-uri). The site
          // uses neither, so nothing breaks. Deliberately no script-src etc. —
          // a full policy would risk breaking GA, Clarity, YouTube embeds,
          // Firebase and Stripe.
          {
            key: 'Content-Security-Policy',
            value: "frame-ancestors 'self'; object-src 'none'; base-uri 'self'",
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), payment=()',
          },
        ],
      },
      {
        source: '/(.*)\\.(webp|png|jpg|jpeg|svg|ico|woff|woff2)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      ...localeLanguageHeaders,
    ];
  },
  async redirects() {
    return [
      // There is no /pricing route; pricing lives in the homepage #pricing
      // section. Catch old/external links instead of serving a 404.
      {
        source: "/pricing",
        destination: "/#pricing",
        permanent: true,
      },
      {
        source: "/support",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/socials",
        destination: "/bio",
        permanent: true,
      },
      {
        source: "/linktree",
        destination: "/bio",
        permanent: true,
      },
      {
        source: "/guide/linking-club",
        destination: "/",
        permanent: true,
      },
      {
        source: "/sbc-solver",
        destination: "/",
        permanent: true,
      },
      {
        source: "/ai-sbc-solver",
        destination: "/",
        permanent: true,
      },
      {
        source: "/ai-sbc-solver/engineering",
        destination: "/",
        permanent: true,
      },
      {
        source: "/ai-sbc-solver/tactical",
        destination: "/",
        permanent: true,
      },
      {
        source: "/ai-sbc-solver/command",
        destination: "/",
        permanent: true,
      },
      {
        source: "/blog",
        destination: "/tools/sniping-guide",
        permanent: true,
      },
      {
        source: "/article",
        destination: "/tools/sniping-guide",
        permanent: true,
      },
      {
        source: "/article/tactical-intel",
        destination: "/tools/sniping-guide",
        permanent: true,
      },
      {
        source: "/volt-velocity",
        destination: "/",
        permanent: true,
      },
      {
        source: "/links",
        destination: "/",
        permanent: true,
      },
      {
        source: "/bakers-bot-developer",
        destination: "/bakers-bot-vs-elitefutbot",
        permanent: true,
      },
      {
        source: "/futcoinbuddy-vs-elitefutbot",
        destination: "/tools/comparison-guide",
        permanent: true,
      },
      {
        source: "/futdroid-vs-elitefutbot",
        destination: "/tools/comparison-guide",
        permanent: true,
      },
      {
        source: "/futsnipingbot24-vs-elitefutbot",
        destination: "/tools/comparison-guide",
        permanent: true,
      },
      {
        source: "/futtradebuddy-vs-elitefutbot",
        destination: "/tools/comparison-guide",
        permanent: true,
      },
      {
        source: "/fc27-fut-sniping-bout-utobuyer-features",
        destination: "/fc27-fut-sniping-bot-autobuyer-features",
        permanent: true,
      },
      {
        source: "/fc26enhancer-vs-elitefutbot",
        destination: "/fcenhancer-vs-elitefutbot",
        permanent: true,
      },
      {
        source: "/futsnipe-vs-elitefutbot",
        destination: "/eafcsniper-vs-elitefutbot",
        permanent: true,
      },
      {
        source: "/futinatorplus-vs-elitefutbot",
        destination: "/futinator-vs-elitefutbot",
        permanent: true,
      },
      {
        source: "/paledroid-vs-elitefutbot",
        destination: "/paletools-vs-elitefutbot",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

