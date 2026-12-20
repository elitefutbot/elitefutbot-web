"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  ExternalLink,
  Minus,
  Scale,
  X,
} from "lucide-react";
import type { CompetitorData } from "@/data/competitors/types";

const CHROME_WEB_STORE_URL =
  "https://chromewebstore.google.com/detail/fc27-fut-sniping-bot-elit/mpagdplacbjpamnegeadoababpdijabk";
const SITE_URL = "https://www.elitefutbot.com";

function formatDisplayDate(dateStr?: string): string {
  if (!dateStr) return "";
  const parsed = new Date(dateStr.includes("T") ? dateStr : `${dateStr}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function formatCompetitorType(type: CompetitorData["competitorType"]): string {
  const labels: Record<CompetitorData["competitorType"], string> = {
    cloud: "Cloud-hosted bot",
    local: "Local tool",
    extension: "Browser extension",
    "web-app": "Web app",
    userscript: "Userscript / overlay",
    "desktop-app": "Desktop application",
    database: "Price & card database",
    "discord-alerts": "Discord alert service",
  };
  return labels[type] ?? type;
}

export default function CompetitorComparisonPage({ data }: { data: CompetitorData }) {
  const [filterMode, setFilterMode] = useState<"all" | "diff" | "tie">("all");

  const comparisonRows = data?.comparisonRows ?? [];
  const faqs = data?.faqs ?? [];
  const citations = data?.citations ?? [];
  const deepDiveSections = data?.deepDiveSections ?? [];
  const relatedSlugs = data?.relatedSlugs ?? [];
  const competitorPros = data?.competitorPros ?? [];
  const competitorCons = data?.competitorCons ?? [];
  const elitePros = data?.elitePros ?? [];

  const filteredRows = comparisonRows.filter((row) => {
    if (filterMode === "diff") return String(row.elite) !== String(row.competitor);
    if (filterMode === "tie") return row.winner === "tie";
    return true;
  });

  const eliteCount = comparisonRows.filter((r) => r.winner === "elite").length;
  const competitorCount = comparisonRows.filter((r) => r.winner === "competitor").length;
  const tieCount = comparisonRows.filter((r) => r.winner === "tie").length;

  const updatedLabel = formatDisplayDate(data.modifiedDate);
  const lastCheckedLabel = formatDisplayDate(data.lastChecked);

  const summaryText =
    data.summaryPassage ||
    `${data.competitorName} (${formatCompetitorType(data.competitorType)}) and Elite FUT SNIPER (local Chrome Web Store extension, v1.0.23) take different approaches to EA FC 27 and FC 26 trading. This review compares features, pricing, architecture, and practical trade-offs.`;

  const renderCellValue = (val: string | boolean, isPreferred: boolean) => {
    if (typeof val === "boolean") {
      return val ? (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300">
          <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          Yes
        </span>
      ) : (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-400">
          <X className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          No
        </span>
      );
    }

    return (
      <span
        className={`text-sm leading-snug ${
          isPreferred ? "text-white font-semibold" : "text-gray-300"
        }`}
      >
        {val}
      </span>
    );
  };

  const renderWinnerLabel = (winner: "elite" | "competitor" | "tie") => {
    if (winner === "elite") {
      return <span className="text-primary font-medium">Elite FUT SNIPER</span>;
    }
    if (winner === "competitor") {
      return <span className="text-gray-200 font-medium">{data.competitorName}</span>;
    }
    return (
      <span className="inline-flex items-center gap-1 text-gray-400">
        <Minus className="w-3 h-3" aria-hidden="true" />
        Even
      </span>
    );
  };

  const schemaJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: `${data.competitorName} vs Elite FUT SNIPER: Comparison & Review`,
        description: data.summaryPassage || data.verdict || "",
        image: `${SITE_URL}/og-image.png`,
        datePublished: data.publishedDate || "2026-08-01",
        dateModified: data.modifiedDate || "2026-12-21",
        mainEntityOfPage: `${SITE_URL}/${data.slug}`,
        citation: citations.map((cite) => cite.url),
        author: {
          "@type": "Organization",
          name: "Elite FUT SNIPER",
          url: SITE_URL,
        },
        publisher: {
          "@type": "Organization",
          name: "Elite FUT SNIPER",
          logo: {
            "@type": "ImageObject",
            url: `${SITE_URL}/logo-elite.png`,
          },
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Compare",
            item: `${SITE_URL}/tools/comparison-guide`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: `${data.competitorName} vs Elite FUT SNIPER`,
            item: `${SITE_URL}/${data.slug}`,
          },
        ],
      },
      {
        "@type": "SoftwareApplication",
        name: "Elite FUT SNIPER",
        applicationCategory: "BrowserApplication",
        operatingSystem: "Windows, macOS, ChromeOS, Linux (Google Chrome)",
        softwareVersion: "1.0.23",
        dateModified: data.modifiedDate || "2026-12-21",
        downloadUrl: CHROME_WEB_STORE_URL,
        installUrl: CHROME_WEB_STORE_URL,
        image: `${SITE_URL}/og-image.png`,
        description:
          "Local Chrome Web Store extension for EA FC 27 and FC 26 with docked Side Panel HUD, auto-sniping, auto-bidding, multi-filter and consumables search, live FUTBIN/FUTGG price badges, batch relisting with 5% tax calculation, live session profit tracking, and Humanization++ timing controls.",
        brand: {
          "@type": "Brand",
          name: "Elite FUT SNIPER",
        },
        offers: {
          "@type": "Offer",
          url: `${SITE_URL}/#pricing`,
          price: "19.90",
          priceCurrency: "EUR",
          priceValidUntil: "2027-12-31",
          availability: "https://schema.org/InStock",
        },
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/${data.slug}`,
        url: `${SITE_URL}/${data.slug}`,
        name: `${data.competitorName} vs Elite FUT SNIPER`,
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: [
            "h1",
            "[aria-label='Quick Summary'] p",
            "[aria-label='Verdict'] p",
          ],
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJsonLd) }}
      />

      <main className="min-h-screen bg-dark text-gray-200 pt-28 pb-24 font-body selection:bg-primary selection:text-black">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Breadcrumb */}
          <nav
            className="flex flex-wrap items-center gap-2 text-xs text-gray-400 font-mono"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <span className="text-gray-600" aria-hidden="true">
              /
            </span>
            <Link
              href="/tools/comparison-guide"
              className="hover:text-primary transition-colors"
            >
              Compare
            </Link>
            <span className="text-gray-600" aria-hidden="true">
              /
            </span>
            <span className="text-gray-300">
              {data.competitorName} vs Elite FUT SNIPER
            </span>
          </nav>

          {/* Header */}
          <header className="space-y-5 border-b border-white/10 pb-10">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-gray-400">
              <span className="inline-flex items-center gap-1.5 text-primary">
                <Scale className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                {formatCompetitorType(data.competitorType)}
              </span>
              {updatedLabel && (
                <span>
                  Updated{" "}
                  <time dateTime={data.modifiedDate}>{updatedLabel}</time>
                </span>
              )}
              {lastCheckedLabel && (
                <span>
                  Last checked{" "}
                  <time dateTime={data.lastChecked}>{lastCheckedLabel}</time>
                </span>
              )}
              {data.competitorWebsite && (
                <a
                  href={data.competitorWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-gray-300 hover:text-primary transition-colors underline decoration-white/25 underline-offset-4"
                >
                  Official site
                  <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                </a>
              )}
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-[1.12] font-headline">
              {data.competitorName} vs Elite FUT SNIPER
            </h1>

            <p className="text-base sm:text-lg text-gray-300 leading-relaxed max-w-3xl">
              {data.tagline}
            </p>

            {data.fc27SupportNote && (
              <p className="text-sm text-gray-300 leading-relaxed pl-4 border-l-2 border-primary/50 bg-white/[0.02] py-2.5 pr-4 rounded-r-lg">
                <span className="font-semibold text-white">FC 27 status: </span>
                {data.fc27SupportNote}
              </p>
            )}
          </header>

          {/* Quick Summary (speakable) */}
          <section
            aria-label="Quick Summary"
            className="space-y-2 p-6 rounded-2xl bg-white/[0.02] border border-white/10"
          >
            <h2 className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
              Quick Summary
            </h2>
            <p className="text-gray-200 text-base leading-relaxed">
              {summaryText}
            </p>
          </section>

          {/* Key Facts Strip */}
          {data.keyStatistics.length > 0 && (
            <section aria-label="Key Facts" className="space-y-3">
              <h2 className="sr-only">Key Facts</h2>
              <dl className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {data.keyStatistics.map((stat, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-1"
                  >
                    <dt className="text-[11px] text-gray-400 uppercase tracking-wider font-mono">
                      {stat.label}
                    </dt>
                    <dd className="text-lg sm:text-xl font-bold text-white font-headline">
                      {stat.value}
                    </dd>
                    {stat.source && (
                      <p className="text-[11px] text-gray-500 leading-snug">
                        Source: {stat.source}
                      </p>
                    )}
                  </div>
                ))}
              </dl>
            </section>
          )}

          {/* Balanced Verdict */}
          <section
            aria-label="Verdict"
            className="space-y-2 p-6 sm:p-7 rounded-2xl bg-primary/[0.04] border border-primary/25"
          >
            <h2 className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
              Bottom Line
            </h2>
            <p className="text-gray-100 text-base leading-relaxed">
              {data.verdict}
            </p>
          </section>

          {/* Side-by-Side Comparison Table */}
          {comparisonRows.length > 0 && (
            <section aria-label="Side-by-Side Comparison" className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-1">
                  <h2 className="text-2xl font-bold font-headline text-white">
                    Side-by-Side Comparison
                  </h2>
                  <p className="text-sm text-gray-400">
                    {comparisonRows.length} criteria compared: {eliteCount} favor
                    Elite FUT SNIPER, {competitorCount} favor{" "}
                    {data.competitorName}
                    {tieCount > 0 ? `, ${tieCount} even` : ""}.
                  </p>
                </div>

                <div
                  className="inline-flex items-center gap-1 p-1 rounded-lg bg-white/[0.03] border border-white/10 font-mono text-xs self-start sm:self-auto"
                  role="group"
                  aria-label="Filter comparison rows"
                >
                  {(
                    [
                      { key: "all", label: "All" },
                      { key: "diff", label: "Differences" },
                      { key: "tie", label: "Even" },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setFilterMode(item.key)}
                      aria-pressed={filterMode === item.key}
                      className={`px-3 py-1.5 rounded-md transition-colors ${
                        filterMode === item.key
                          ? "bg-white/15 text-white font-semibold"
                          : "text-gray-400 hover:text-gray-200"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Desktop Table */}
              <div className="hidden md:block overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.015]">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 bg-black/40 text-xs font-mono uppercase tracking-wider text-gray-300">
                      <th className="px-5 py-4 font-semibold w-[28%]">
                        Criterion
                      </th>
                      <th className="px-5 py-4 font-semibold w-[28%]">
                        {data.competitorName}
                      </th>
                      <th className="px-5 py-4 font-semibold w-[28%] text-primary">
                        Elite FUT SNIPER
                      </th>
                      <th className="px-5 py-4 font-semibold w-[16%]">
                        Edge
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {filteredRows.length > 0 ? (
                      filteredRows.map((row, i) => (
                        <tr
                          key={i}
                          className="hover:bg-white/[0.02] transition-colors align-top"
                        >
                          <th
                            scope="row"
                            className="px-5 py-4 text-sm font-medium text-gray-100"
                          >
                            {row.feature}
                          </th>
                          <td className="px-5 py-4">
                            {renderCellValue(
                              row.competitor,
                              row.winner === "competitor"
                            )}
                          </td>
                          <td className="px-5 py-4">
                            {renderCellValue(row.elite, row.winner === "elite")}
                          </td>
                          <td className="px-5 py-4 text-xs font-mono whitespace-nowrap">
                            {renderWinnerLabel(row.winner)}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan={4}
                          className="px-5 py-8 text-center text-sm text-gray-400"
                        >
                          No rows match this filter.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards */}
              <div className="md:hidden space-y-3">
                {filteredRows.length > 0 ? (
                  filteredRows.map((row, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-xl border border-white/10 bg-white/[0.02] space-y-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-semibold text-white">
                          {row.feature}
                        </h3>
                        <span className="text-[11px] font-mono shrink-0">
                          {renderWinnerLabel(row.winner)}
                        </span>
                      </div>
                      <dl className="grid grid-cols-1 gap-2 text-sm pt-2 border-t border-white/5">
                        <div className="flex justify-between gap-4">
                          <dt className="text-xs font-mono text-gray-400 shrink-0">
                            {data.competitorName}
                          </dt>
                          <dd className="text-right">
                            {renderCellValue(
                              row.competitor,
                              row.winner === "competitor"
                            )}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-xs font-mono text-primary shrink-0">
                            Elite FUT SNIPER
                          </dt>
                          <dd className="text-right">
                            {renderCellValue(row.elite, row.winner === "elite")}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  ))
                ) : (
                  <p className="p-6 text-center text-sm text-gray-400 border border-white/10 rounded-xl">
                    No rows match this filter.
                  </p>
                )}
              </div>
            </section>
          )}

          {/* Honest Competitor Overview + Pros/Cons + Best Suited For */}
          {(data.competitorOverview ||
            competitorPros.length > 0 ||
            competitorCons.length > 0 ||
            elitePros.length > 0 ||
            data.idealFor) && (
            <section
              aria-label="Competitor Overview"
              className="space-y-6 pt-2"
            >
              <div className="space-y-3">
                <h2 className="text-2xl font-bold font-headline text-white">
                  Overview of {data.competitorName}
                </h2>
                {data.competitorOverview && (
                  <p className="text-gray-300 text-base leading-relaxed">
                    {data.competitorOverview}
                  </p>
                )}
              </div>

              {(competitorPros.length > 0 || competitorCons.length > 0) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {competitorPros.length > 0 && (
                    <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-3">
                      <h3 className="text-sm font-semibold text-white">
                        {data.competitorName} Strengths
                      </h3>
                      <ul className="space-y-2">
                        {competitorPros.map((pro, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2.5 text-sm text-gray-300 leading-relaxed"
                          >
                            <Check
                              className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{pro}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {competitorCons.length > 0 && (
                    <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-3">
                      <h3 className="text-sm font-semibold text-white">
                        {data.competitorName} Limitations
                      </h3>
                      <ul className="space-y-2">
                        {competitorCons.map((con, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2.5 text-sm text-gray-300 leading-relaxed"
                          >
                            <X
                              className="w-4 h-4 text-gray-400 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{con}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {elitePros.length > 0 && (
                <div className="p-5 rounded-xl bg-primary/[0.03] border border-primary/20 space-y-3">
                  <h3 className="text-sm font-semibold text-white">
                    Where Elite FUT SNIPER Stands Out
                  </h3>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
                    {elitePros.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm text-gray-200 leading-relaxed"
                      >
                        <Check
                          className="w-4 h-4 text-primary shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {data.idealFor && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-1.5">
                    <h3 className="text-xs font-mono uppercase tracking-wider text-gray-400">
                      Best Suited For {data.competitorName}
                    </h3>
                    <p className="text-sm text-gray-200 leading-relaxed">
                      {data.idealFor.competitor}
                    </p>
                  </div>
                  <div className="p-5 rounded-xl bg-primary/[0.04] border border-primary/25 space-y-1.5">
                    <h3 className="text-xs font-mono uppercase tracking-wider text-primary">
                      Best Suited For Elite FUT SNIPER
                    </h3>
                    <p className="text-sm text-gray-100 leading-relaxed">
                      {data.idealFor.elite}
                    </p>
                  </div>
                </div>
              )}
            </section>
          )}

          {/* Optional Developer Context Note */}
          {data.developerOriginNote && (
            <section
              aria-label="Background Context"
              className="p-6 rounded-2xl bg-white/[0.03] border border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1.5">
                <span className="text-[11px] font-mono uppercase tracking-wider text-primary">
                  {data.developerOriginNote.badge}
                </span>
                <h2 className="text-lg font-bold text-white font-headline">
                  {data.developerOriginNote.headline}
                </h2>
                <p className="text-sm text-gray-300 leading-relaxed max-w-2xl">
                  {data.developerOriginNote.text}
                </p>
              </div>
              {data.developerOriginNote.linkUrl && (
                <Link
                  href={data.developerOriginNote.linkUrl}
                  className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/15 text-white text-xs font-semibold transition-colors"
                >
                  <span>{data.developerOriginNote.linkText}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              )}
            </section>
          )}

          {/* Per-Competitor Deep Dive Sections */}
          {deepDiveSections.length > 0 && (
            <section aria-label="Detailed Analysis" className="space-y-8">
              {deepDiveSections.map((sec, idx) => (
                <div
                  key={idx}
                  className="space-y-2.5 border-l-2 border-white/15 pl-5"
                >
                  <h2 className="text-xl font-bold font-headline text-white">
                    {sec.heading}
                  </h2>
                  <p className="text-gray-300 text-base leading-relaxed">
                    {sec.body}
                  </p>
                </div>
              ))}
            </section>
          )}

          {/* Optional Per-Competitor Architecture Note */}
          {data.architectureDeepDive && (
            <section
              aria-label="Architecture Notes"
              className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2"
            >
              <h2 className="text-xl font-bold font-headline text-white">
                {data.architectureDeepDive.title}
              </h2>
              <p className="text-gray-300 text-base leading-relaxed">
                {data.architectureDeepDive.explanation}
              </p>
            </section>
          )}

          {/* Key Trade-Offs (communityIssuesAudit rendered neutrally) */}
          {data.communityIssuesAudit && (
            <section aria-label="Key Trade-Offs" className="space-y-5">
              <div className="space-y-1.5">
                <h2 className="text-2xl font-bold font-headline text-white">
                  {data.communityIssuesAudit.headline}
                </h2>
                <p className="text-sm text-gray-300 leading-relaxed max-w-3xl">
                  {data.communityIssuesAudit.subheadline}
                </p>
              </div>

              <div className="space-y-4">
                {data.communityIssuesAudit.issues.map((issue, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base font-semibold text-white">
                        {issue.title}
                      </h3>
                      <span className="text-[11px] font-mono text-gray-400 px-2.5 py-0.5 rounded-full border border-white/10 bg-white/[0.03]">
                        {issue.badge}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div className="space-y-1">
                        <p className="text-xs font-mono uppercase tracking-wider text-gray-400">
                          {data.competitorName}
                        </p>
                        <p className="text-gray-300 leading-relaxed">
                          {issue.competitorFlaw}
                        </p>
                      </div>
                      <div className="space-y-1 md:pl-4 md:border-l md:border-white/10">
                        <p className="text-xs font-mono uppercase tracking-wider text-primary">
                          Elite FUT SNIPER
                        </p>
                        <p className="text-gray-200 leading-relaxed">
                          {issue.eliteSolution}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Optional UI Comparison */}
          {data.uiComparison && (
            <section aria-label="Interface Comparison" className="space-y-5">
              <div className="space-y-1.5">
                <h2 className="text-2xl font-bold font-headline text-white">
                  {data.uiComparison.headline}
                </h2>
                <p className="text-sm text-gray-300 leading-relaxed max-w-3xl">
                  {data.uiComparison.subheadline}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-semibold text-white">
                      {data.uiComparison.competitorUi.title}
                    </h3>
                    <span className="text-[11px] font-mono text-gray-400">
                      {data.uiComparison.competitorUi.badge}
                    </span>
                  </div>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {data.uiComparison.competitorUi.description}
                  </p>
                  <ul className="space-y-1.5 pt-2 border-t border-white/5">
                    {data.uiComparison.competitorUi.drawbacks.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-sm text-gray-300"
                      >
                        <Minus
                          className="w-3.5 h-3.5 text-gray-500 shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 rounded-xl bg-primary/[0.03] border border-primary/20 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-semibold text-white">
                      {data.uiComparison.eliteUi.title}
                    </h3>
                    <span className="text-[11px] font-mono text-primary">
                      {data.uiComparison.eliteUi.badge}
                    </span>
                  </div>
                  <p className="text-sm text-gray-200 leading-relaxed">
                    {data.uiComparison.eliteUi.description}
                  </p>
                  <ul className="space-y-1.5 pt-2 border-t border-primary/15">
                    {data.uiComparison.eliteUi.benefits.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-sm text-gray-200"
                      >
                        <Check
                          className="w-3.5 h-3.5 text-primary shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          )}

          {/* Feature Breakdown (advertisedFeaturesAudit rendered neutrally) */}
          {data.advertisedFeaturesAudit && (
            <section aria-label="Feature Breakdown" className="space-y-5">
              <div className="space-y-1.5">
                <h2 className="text-2xl font-bold font-headline text-white">
                  {data.advertisedFeaturesAudit.headline}
                </h2>
                <p className="text-sm text-gray-300 leading-relaxed max-w-3xl">
                  {data.advertisedFeaturesAudit.subheadline}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {data.advertisedFeaturesAudit.features.map((feat, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-3"
                  >
                    <h3 className="text-sm font-semibold text-white">
                      {feat.advertisedName}
                    </h3>
                    <div className="space-y-2.5 text-sm">
                      <div>
                        <p className="text-[11px] font-mono uppercase tracking-wider text-gray-400">
                          {data.competitorName}
                        </p>
                        <p className="text-gray-300 leading-relaxed">
                          {feat.competitorReality}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-white/5">
                        <p className="text-[11px] font-mono uppercase tracking-wider text-primary">
                          Elite FUT SNIPER
                        </p>
                        <p className="text-gray-200 leading-relaxed">
                          {feat.eliteAdvantage}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Pricing Breakdown */}
          {data.pricingTeardown ? (
            <section aria-label="Pricing Breakdown" className="space-y-5">
              <div className="space-y-1.5">
                <h2 className="text-2xl font-bold font-headline text-white">
                  {data.pricingTeardown.headline}
                </h2>
                <p className="text-sm text-gray-300 leading-relaxed max-w-3xl">
                  {data.pricingTeardown.subheadline}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-3">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-sm font-semibold text-white">
                      {data.pricingTeardown.competitorModel.title}
                    </h3>
                    <span className="text-xs font-mono text-gray-300 shrink-0">
                      {data.pricingTeardown.competitorModel.price}
                    </span>
                  </div>
                  <ul className="space-y-1.5 pt-2 border-t border-white/5">
                    {data.pricingTeardown.competitorModel.hiddenCosts.map(
                      (cost, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-sm text-gray-300"
                        >
                          <Minus
                            className="w-3.5 h-3.5 text-gray-500 shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <span>{cost}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>

                <div className="p-5 rounded-xl bg-primary/[0.03] border border-primary/25 space-y-3">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-sm font-semibold text-white">
                      {data.pricingTeardown.eliteModel.title}
                    </h3>
                    <span className="text-xs font-mono text-primary font-semibold shrink-0">
                      {data.pricingTeardown.eliteModel.price}
                    </span>
                  </div>
                  <ul className="space-y-1.5 pt-2 border-t border-primary/15">
                    {data.pricingTeardown.eliteModel.inclusions.map(
                      (inc, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-sm text-gray-200"
                        >
                          <Check
                            className="w-3.5 h-3.5 text-primary shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <span>{inc}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>
              </div>

              <p className="text-sm text-gray-300 leading-relaxed p-4 rounded-xl bg-white/[0.02] border border-white/10">
                <strong className="text-white font-semibold">Pricing summary: </strong>
                {data.pricingTeardown.summary}
              </p>
            </section>
          ) : data.pricingComparison ? (
            <section aria-label="Pricing Breakdown" className="space-y-4">
              <h2 className="text-2xl font-bold font-headline text-white">
                Pricing Comparison
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-1">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-gray-400">
                    {data.competitorName}
                  </h3>
                  <p className="text-sm text-gray-200 leading-relaxed">
                    {data.pricingComparison.competitorPricing}
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-primary/[0.03] border border-primary/25 space-y-1">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-primary">
                    Elite FUT SNIPER
                  </h3>
                  <p className="text-sm text-gray-100 leading-relaxed">
                    {data.pricingComparison.elitePricing}
                  </p>
                </div>
              </div>
              <p className="text-sm text-gray-300 leading-relaxed">
                {data.pricingComparison.difference}
              </p>
            </section>
          ) : null}

          {/* FAQs (crawlable <details open> matched 1:1 with FAQPage JSON-LD) */}
          {faqs.length > 0 && (
            <section
              aria-label="Frequently Asked Questions"
              className="space-y-4"
            >
              <h2 className="text-2xl font-bold font-headline text-white">
                Frequently Asked Questions
              </h2>
              <div className="space-y-3">
                {faqs.map((faq, i) => (
                  <details
                    key={i}
                    open
                    className="group rounded-xl border border-white/10 bg-white/[0.02] overflow-hidden"
                  >
                    <summary className="flex items-center justify-between gap-4 p-5 cursor-pointer list-none font-semibold text-white text-base leading-snug hover:text-primary transition-colors">
                      <span>{faq.question}</span>
                      <ChevronDown
                        className="w-4 h-4 text-gray-400 shrink-0 transition-transform group-open:rotate-180"
                        aria-hidden="true"
                      />
                    </summary>
                    <div className="px-5 pb-5 pt-1 text-sm text-gray-300 leading-relaxed border-t border-white/5">
                      {faq.answer}
                    </div>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* Verified Review Quotes (hidden when empty) */}
          {data.reviewQuotes.length > 0 && (
            <section aria-label="User Feedback" className="space-y-4">
              <h2 className="text-2xl font-bold font-headline text-white">
                User Feedback
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {data.reviewQuotes.map((quote, i) => (
                  <blockquote
                    key={i}
                    className="p-5 rounded-xl bg-white/[0.02] border border-white/10 flex flex-col justify-between gap-3"
                  >
                    <p className="text-sm text-gray-200 leading-relaxed">
                      &ldquo;{quote.text}&rdquo;
                    </p>
                    <footer className="text-xs text-gray-400 font-mono pt-2 border-t border-white/5">
                      <span>{quote.author}</span>
                      {quote.platform && (
                        <span className="text-gray-500"> · {quote.platform}</span>
                      )}
                    </footer>
                  </blockquote>
                ))}
              </div>
            </section>
          )}

          {/* Clean CTA */}
          <section
            aria-label="Try Elite FUT SNIPER"
            className="p-8 rounded-2xl bg-white/[0.03] border border-primary/25 space-y-5"
          >
            <div className="space-y-2 max-w-2xl">
              <h2 className="text-2xl font-bold font-headline text-white">
                Test Elite FUT SNIPER on FC 27 &amp; FC 26
              </h2>
              <p className="text-sm text-gray-300 leading-relaxed">
                Install v1.0.23 directly from the Chrome Web Store. Every new
                account starts with a 2-day free trial (no card required); Pro
                is €19.90/year (cancel anytime, non-refundable). Humanization++
                varies timing and mouse movement to reduce detection risk,
                though any automation carries risk under EA&apos;s terms.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-dark font-bold text-sm hover:opacity-90 transition-opacity"
              >
                Start 2-Day Free Trial
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href={CHROME_WEB_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 border border-white/15 text-white font-semibold text-sm hover:bg-white/15 transition-colors"
              >
                Add to Chrome
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <Link
                href="/tools/comparison-guide"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-gray-300 hover:text-primary font-medium text-sm transition-colors"
              >
                Compare All Tools
              </Link>
            </div>
          </section>

          {/* Related Comparisons */}
          {relatedSlugs.length > 0 && (
            <section
              aria-label="Related Comparisons"
              className="space-y-3 pt-2 border-t border-white/10"
            >
              <h2 className="text-sm font-mono uppercase tracking-wider text-gray-400">
                Related Comparisons
              </h2>
              <div className="flex flex-wrap gap-2">
                {relatedSlugs.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/${rel.slug}`}
                    className="px-3.5 py-2 rounded-lg bg-white/[0.03] border border-white/10 text-xs text-gray-200 hover:border-primary/40 hover:text-primary transition-colors"
                  >
                    {rel.label}
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Sources */}
          {citations.length > 0 && (
            <footer className="pt-6 border-t border-white/10 space-y-2">
              <h2 className="text-xs font-mono uppercase tracking-wider text-gray-400">
                Sources &amp; References
              </h2>
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-gray-400">
                {citations.map((cite, i) => (
                  <li key={i}>
                    <a
                      href={cite.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary transition-colors underline decoration-white/20 underline-offset-4"
                    >
                      {cite.label}
                    </a>
                  </li>
                ))}
              </ul>
            </footer>
          )}
        </article>
      </main>
    </>
  );
}
