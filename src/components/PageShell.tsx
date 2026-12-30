import React, { useState } from "react";
import { Copy, Check, ChevronRight } from "lucide-react";
import { SectionFrame, SectionDivider } from "./SectionFrame";
import { Link } from "../router";

export function PageHero({
  badge,
  badgeIcon,
  title,
  subtitle,
  actions,
  align = "left",
}: {
  badge?: string;
  badgeIcon?: React.ReactNode;
  title: React.ReactNode;
  subtitle: string;
  actions?: React.ReactNode;
  align?: "left" | "center";
}) {
  const centered = align === "center";
  return (
    <SectionFrame minHeightClass="min-h-fit" bottomNodes={true}>
      <div
        className={`relative isolate overflow-clip px-5 sm:px-8 lg:px-10 py-10 sm:py-14 lg:py-16 bg-linear-to-b from-blue-100/10 dark:from-offgray-700/5 via-transparent to-transparent ${
          centered ? "flex flex-col items-center text-center" : ""
        }`}
      >
        {badge && (
          <div className="inline-flex items-center gap-1.5 font-code text-[11px] uppercase tracking-[0.14em] text-offgray-500 dark:text-offgray-400 mb-3">
            {badgeIcon}
            <span>{badge}</span>
          </div>
        )}
        <div
          className={`flex flex-col ${
            centered ? "items-center gap-5" : "lg:flex-row lg:items-end justify-between gap-6"
          }`}
        >
          <div className={centered ? "max-w-2xl space-y-3" : "max-w-2xl space-y-3"}>
            <h1 className="font-plex-serif h0 high-contrast-text text-balance">{title}</h1>
            <p className="text-[15px] sm:text-[16px] text-offgray-600 dark:text-offgray-300 leading-relaxed max-w-xl">
              {subtitle}
            </p>
          </div>
          {actions && (
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">{actions}</div>
          )}
        </div>
      </div>
    </SectionFrame>
  );
}

export function PageBand({
  id,
  children,
  className = "",
  gridSide = false,
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
  gridSide?: boolean;
}) {
  return (
    <>
      <SectionDivider />
      <SectionFrame minHeightClass="min-h-fit" bottomNodes={true} gridSide={gridSide}>
        <div id={id} className={`relative isolate overflow-clip ${className}`}>
          {children}
        </div>
      </SectionFrame>
    </>
  );
}

export function CodeBlock({
  code,
  language = "bash",
  label,
}: {
  code: string;
  language?: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="rounded-sm border border-offgray-200/80 dark:border-offgray-800/80 bg-[#f7f7f4] dark:bg-[#101216] overflow-hidden">
      <div className="flex items-center justify-between px-3.5 py-2 border-b border-offgray-200/70 dark:border-offgray-800/70 bg-offgray-50/70 dark:bg-[#16191e]">
        <span className="font-code text-[10.5px] uppercase tracking-[0.12em] text-offgray-500 dark:text-offgray-400">
          {label || language}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-xs border border-offgray-200 dark:border-offgray-700 bg-white dark:bg-offgray-900 text-[11px] font-code text-offgray-600 dark:text-offgray-200 hover:text-black dark:hover:text-white transition-colors"
        >
          {copied ? <Check className="size-3 text-green-500" /> : <Copy className="size-3" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="m-0 p-4 overflow-x-auto font-code text-[12.5px] leading-6 text-[#242529] dark:text-[#d5dae2]">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function Breadcrumbs({
  items,
}: {
  items: Array<{ label: string; to?: string }>;
}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="flex items-center flex-wrap gap-1.5 font-code text-[11.5px] text-offgray-500 dark:text-offgray-400 mb-4"
    >
      {items.map((item, idx) => (
        <React.Fragment key={item.label}>
          {idx > 0 && <ChevronRight className="size-3 opacity-50" />}
          {item.to && idx < items.length - 1 ? (
            <Link
              to={item.to}
              className="hover:text-black dark:hover:text-white transition-colors"
            >
              {item.label}
            </Link>
          ) : (
            <span className="text-black dark:text-offgray-100">{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}

export function PageCtaStrip({
  onDownload,
}: {
  onDownload: (product: "Zed" | "Delta") => void;
}) {
  // onDownload must open the download modal (or navigate to /download) — never a dead button
  return (
    <PageBand className="px-5 sm:px-8 lg:px-10 py-12 flex flex-col items-center text-center gap-5 bg-linear-to-b from-offgray-100/10 dark:from-offgray-700/5 via-transparent to-transparent">
      <h2 className="font-plex-serif h1 high-contrast-text text-balance">
        Ready to build software together?
      </h2>
      <p className="text-[14.5px] text-offgray-600 dark:text-offgray-300 max-w-md">
        Download Zed and Delta for macOS, Linux, and Windows — free for individual developers.
      </p>
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
        <button
          type="button"
          onClick={() => onDownload("Delta")}
          className="zed-btn h-9 px-4 rounded-sm border border-delta-500/30 dark:border-delta-300/25 bg-delta-500/10 dark:bg-delta-400/14 hover:bg-delta-500/16 dark:hover:bg-delta-400/20 text-delta-900 dark:text-delta-100 text-sm flex items-center justify-center gap-2 cursor-pointer"
        >
          Download Delta
        </button>
        <button
          type="button"
          onClick={() => onDownload("Zed")}
          className="zed-btn h-9 px-4 rounded-sm border border-blue-500/30 dark:border-blue-300/25 bg-blue-500/10 dark:bg-blue-400/14 hover:bg-blue-500/16 dark:hover:bg-blue-400/20 text-blue-900 dark:text-blue-100 text-sm flex items-center justify-center gap-2 cursor-pointer"
        >
          Download Zed
        </button>
      </div>
    </PageBand>
  );
}
