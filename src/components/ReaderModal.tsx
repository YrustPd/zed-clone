import React, { useState } from "react";
import { X, Download, User, Calendar, Check, Copy, ArrowUpRight, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "../config/siteConfig";

export interface ExtensionModalData {
  kind: "extension";
  name: string;
  downloads: string;
  description: string;
  authors: string;
  slug: string;
}

export interface BlogModalData {
  kind: "blog";
  title: string;
  author: string;
  date: string;
  category: "Zed" | "Delta";
  thumb: string;
  avatar: string;
}

export interface InfoModalData {
  kind: "info";
  badge: string;
  title: string;
  subtitle: string;
  body: string;
  highlights?: string[];
  command?: string;
}

export type ReaderModalPayload = ExtensionModalData | BlogModalData | InfoModalData | null;

export function ReaderModal({
  payload,
  onClose,
  onDownload,
}: {
  payload: ReaderModalPayload;
  onClose: () => void;
  onDownload: (product: "Zed" | "Delta") => void;
}) {
  const [copied, setCopied] = useState(false);

  if (!payload) return null;

  const handleCopy = (text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="fixed inset-0 z-[420]">
      <div
        className="absolute inset-0 bg-black/55 backdrop-blur-[2px] animate-fade-in"
        onClick={onClose}
      />
      <div className="fixed inset-0 z-[421] flex items-center justify-center p-4 pointer-events-none">
        <div
          role="dialog"
          aria-modal="true"
          className="pointer-events-auto w-full max-w-[560px] max-h-[85vh] overflow-y-auto rounded-sm border border-offgray-200 dark:border-offgray-800 bg-[#f8f7f6] dark:bg-[#15171b] shadow-2xl animate-cmd-show"
        >
          {/* Header */}
          <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-5 py-4 border-b border-offgray-200/80 dark:border-offgray-800/80 bg-[#f8f7f6]/95 dark:bg-[#15171b]/95 backdrop-blur-sm">
            <div className="min-w-0">
              <p className="font-code text-[10px] uppercase tracking-[0.14em] text-offgray-400 mb-1">
                {payload.kind === "extension"
                  ? "EXTENSION"
                  : payload.kind === "blog"
                    ? `${payload.category.toUpperCase()} BLOG`
                    : payload.badge}
              </p>
              <h3 className="font-plex-serif text-[20px] text-black dark:text-white leading-snug">
                {payload.kind === "extension"
                  ? payload.name
                  : payload.kind === "blog"
                    ? payload.title
                    : payload.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="size-7 shrink-0 rounded-xs flex items-center justify-center text-offgray-500 hover:text-black dark:hover:text-white hover:bg-offgray-200/60 dark:hover:bg-offgray-800 transition-colors"
            >
              <X className="size-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-5 space-y-4">
            {payload.kind === "extension" && (
              <>
                <p className="text-[14px] text-offgray-700 dark:text-offgray-200 leading-relaxed">
                  {payload.description}
                </p>
                <div className="grid grid-cols-2 gap-3 p-3.5 rounded-sm border border-offgray-200/80 dark:border-offgray-800 bg-white/50 dark:bg-[#101216] text-[12.5px]">
                  <div className="flex items-center gap-2 text-offgray-600 dark:text-offgray-300">
                    <Download className="size-3.5 text-accent-blue dark:text-blue-300" />
                    <span>{payload.downloads} downloads</span>
                  </div>
                  <div className="flex items-center gap-2 text-offgray-600 dark:text-offgray-300 truncate">
                    <User className="size-3.5 shrink-0 text-offgray-400" />
                    <span className="truncate">{payload.authors}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-2 p-3 rounded-sm border border-offgray-200/80 dark:border-offgray-800 bg-white/50 dark:bg-[#101216] font-code text-[12px]">
                  <span className="truncate text-offgray-600 dark:text-offgray-300">
                    {typeof window !== "undefined" ? window.location.origin : ""}/extensions/{payload.slug}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        `${typeof window !== "undefined" ? window.location.origin : ""}/extensions/${payload.slug}`
                      )
                    }
                    className="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-xs border border-offgray-200 dark:border-offgray-700 text-[11px] hover:bg-offgray-100 dark:hover:bg-offgray-800 transition-colors"
                  >
                    {copied ? <Check className="size-3 text-green-500" /> : <Copy className="size-3" />}
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="zed-btn h-9 px-3.5 rounded-sm border border-offgray-200 dark:border-offgray-700 text-sm text-black dark:text-white"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onDownload("Zed");
                    }}
                    className="zed-btn h-9 px-4 rounded-sm bg-accent-blue hover:bg-blue-700 text-white text-sm inline-flex items-center gap-1.5"
                  >
                    <Download className="size-3.5" />
                    Install in Zed
                  </button>
                </div>
              </>
            )}

            {payload.kind === "blog" && (
              <>
                <div className="overflow-hidden rounded-[3px] border border-offgray-200/80 dark:border-offgray-800 bg-offgray-100 dark:bg-[#101216]">
                  <img
                    src={payload.thumb}
                    alt={payload.title}
                    className="w-full aspect-video object-cover"
                  />
                </div>
                <div className="flex items-center justify-between text-[12.5px] text-offgray-500 dark:text-offgray-400">
                  <span className="inline-flex items-center gap-2">
                    <img
                      src={payload.avatar}
                      alt={payload.author}
                      className="size-5 rounded-full object-cover"
                    />
                    <span className="text-black dark:text-white">{payload.author}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-code text-[11.5px]">
                    <Calendar className="size-3.5" />
                    {payload.date}
                  </span>
                </div>
                <div className="space-y-3 text-[14px] text-offgray-700 dark:text-offgray-300 leading-relaxed">
                  <p>
                    This standalone preview demonstrates the full reading experience for{" "}
                    <strong className="text-black dark:text-white font-normal">{payload.title}</strong>.
                    All typography, spacing, and surface tokens match the {SITE_CONFIG.brandName}{" "}
                    editorial design system.
                  </p>
                  <p>
                    You can customize or connect this article view to your own Markdown/MDX backend
                    or CMS through <code className="font-code text-[12.5px]">src/config/siteConfig.ts</code>.
                  </p>
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="zed-btn h-9 px-4 rounded-sm border border-offgray-200 dark:border-offgray-700 text-sm text-black dark:text-white"
                  >
                    Done Reading
                  </button>
                </div>
              </>
            )}

            {payload.kind === "info" && (
              <>
                <p className="text-[13.5px] text-offgray-600 dark:text-offgray-300 leading-relaxed">
                  {payload.subtitle}
                </p>
                <p className="text-[14px] text-offgray-700 dark:text-offgray-200 leading-relaxed">
                  {payload.body}
                </p>
                {payload.highlights && payload.highlights.length > 0 && (
                  <ul className="space-y-2 p-3.5 rounded-sm border border-offgray-200/80 dark:border-offgray-800 bg-white/50 dark:bg-[#101216]">
                    {payload.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-[13px] text-offgray-700 dark:text-offgray-200"
                      >
                        <Sparkles className="size-3.5 text-accent-blue dark:text-blue-300 mt-0.5 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {payload.command && (
                  <div className="flex items-center justify-between gap-2 p-3 rounded-sm border border-offgray-200/80 dark:border-offgray-800 bg-white/60 dark:bg-[#0e1014] font-code text-[12px]">
                    <code className="text-black dark:text-blue-200 truncate">{payload.command}</code>
                    <button
                      type="button"
                      onClick={() => handleCopy(payload.command!)}
                      className="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-xs border border-offgray-200 dark:border-offgray-700 text-[11px] hover:bg-offgray-100 dark:hover:bg-offgray-800"
                    >
                      {copied ? <Check className="size-3 text-green-500" /> : <Copy className="size-3" />}
                      {copied ? "Copied" : "Copy"}
                    </button>
                  </div>
                )}
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="zed-btn h-9 px-3.5 rounded-sm border border-offgray-200 dark:border-offgray-700 text-sm text-black dark:text-white"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onDownload("Zed");
                    }}
                    className="zed-btn h-9 px-4 rounded-sm bg-accent-blue hover:bg-blue-700 text-white text-sm inline-flex items-center gap-1.5"
                  >
                    <span>Download</span>
                    <ArrowUpRight className="size-3.5" />
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
