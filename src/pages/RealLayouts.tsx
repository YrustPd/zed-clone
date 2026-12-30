import React, { useState } from "react";
import { Link } from "../router";
import { SectionDivider, SectionFrame } from "../components/SectionFrame";

/* ============================================================
   SHARED LAYOUTS — exact replicas of zed.dev's real page shells
   ============================================================ */

/** Company pages: /about /team /values /jobs /brand */
export function CompanyLayout({
  active,
  children,
}: {
  active: "About" | "Team" | "Values" | "Jobs" | "Brand";
  children: React.ReactNode;
}) {
  const tabs = ["About", "Team", "Values", "Jobs", "Brand"] as const;
  return (
    <SectionFrame minHeightClass="min-h-fit" bottomNodes={true}>
      <div className="grid grid-cols-1 lg:grid-cols-[225px_1fr] min-h-[720px]">
        {/* Left Company Tabs (exact zed.dev) */}
        <aside className="border-b lg:border-b-0 lg:border-r border-offgray-200/70 dark:border-offgray-800/70 p-5">
          <p className="font-code text-[10.5px] uppercase tracking-[0.14em] text-offgray-400 px-3 pb-3">
            ZED INDUSTRIES
          </p>
          <nav className="space-y-0.5">
            {tabs.map((t) => (
              <Link
                key={t}
                to={`/${t.toLowerCase()}`}
                className={`block px-3 py-1.5 rounded-xs text-[13.5px] transition-colors ${
                  active === t
                    ? "bg-blue-600/20 text-blue-300 font-medium"
                    : "text-offgray-500 dark:text-offgray-300 hover:bg-offgray-100 dark:hover:bg-white/5"
                }`}
              >
                {t}
              </Link>
            ))}
          </nav>
        </aside>
        <article className="p-6 sm:p-10 lg:p-12 min-w-0">{children}</article>
      </div>
    </SectionFrame>
  );
}

/** Legal pages: /terms /privacy /attributions /cla */
export function LegalLayout({ children }: { children: React.ReactNode }) {
  const service = [
    ["General Terms of Service", "/terms"],
    ["Zed Product Terms", "/terms"],
    ["Privacy Policy", "/privacy"],
    ["Acceptable Use Policies", "/terms"],
    ["Subprocessors", "/terms"],
    ["Cookie Policy", "/privacy"],
    ["DMCA Policy", "/terms"],
  ] as const;
  const software = [
    ["Attributions", "/attributions"],
    ["CLA", "/cla"],
    ["License: GPL-3.0", "/terms"],
    ["License: Apache-2.0", "/terms"],
  ] as const;

  return (
    <SectionFrame minHeightClass="min-h-fit" bottomNodes={true}>
      <div className="grid grid-cols-1 lg:grid-cols-[225px_1fr] min-h-[720px]">
        <aside className="border-b lg:border-b-0 lg:border-r border-offgray-200/70 dark:border-offgray-800/70 p-5 space-y-5">
          <div>
            <p className="font-code text-[10.5px] uppercase tracking-[0.14em] text-offgray-400 px-3 pb-2">
              SERVICE
            </p>
            <nav className="space-y-0.5">
              {service.map(([label, to]) => (
                <Link
                  key={label}
                  to={to}
                  className="block px-3 py-1.5 rounded-xs text-[13.5px] text-offgray-500 dark:text-offgray-300 hover:bg-offgray-100 dark:hover:bg-white/5 transition-colors"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>
          <div>
            <p className="font-code text-[10.5px] uppercase tracking-[0.14em] text-offgray-400 px-3 pb-2">
              SOFTWARE
            </p>
            <nav className="space-y-0.5">
              {software.map(([label, to]) => (
                <Link
                  key={label}
                  to={to}
                  className="block px-3 py-1.5 rounded-xs text-[13.5px] text-offgray-500 dark:text-offgray-300 hover:bg-offgray-100 dark:hover:bg-white/5 transition-colors"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        </aside>
        <article className="p-6 sm:p-10 lg:p-12 min-w-0 max-w-4xl">{children}</article>
      </div>
    </SectionFrame>
  );
}

/** Feature pages: /git /debugger /remote-development /windows */
export function FeatureLayout({
  title,
  subtitle,
  media,
  sections,
  blogHref,
}: {
  title: string;
  subtitle: string;
  media: React.ReactNode;
  sections: Array<{
    heading: string;
    sub?: string;
    blocks: Array<{ title: string; desc: string; media?: React.ReactNode }>;
  }>;
  blogHref?: string;
}) {
  return (
    <>
      <SectionFrame minHeightClass="min-h-fit" bottomNodes={true}>
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.25fr] gap-10 lg:gap-14 items-center px-6 sm:px-10 lg:px-16 py-14 lg:py-20">
          {/* Left: title + action buttons (exact zed.dev) */}
          <div className="space-y-6">
            <div className="space-y-3">
              <h1 className="font-plex-serif text-[38px] sm:text-[42px] font-light text-[#8cb4ff] leading-[1.15]">
                {title}
              </h1>
              <p className="text-[15px] text-offgray-600 dark:text-offgray-300 leading-relaxed max-w-md">
                {subtitle}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/download"
                aria-label="Download now"
                className="zed-btn h-10 px-4 rounded-sm bg-blue-600 hover:bg-blue-500 text-white text-sm inline-flex items-center gap-2 shadow-md shadow-blue-950/30"
              >
                <DownloadIcon />
                Download now
                <kbd className="ml-1 h-5 min-w-5 px-1 rounded-xs flex items-center justify-center font-mono text-[10.5px] border border-white/25 bg-white/10">
                  D
                </kbd>
              </Link>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText("git clone https://origin.dev/zed.git").catch(() => {});
                }}
                className="zed-btn h-10 px-4 rounded-sm border border-offgray-300/80 dark:border-offgray-700 bg-white/70 dark:bg-[#171c23] hover:bg-offgray-50 dark:hover:bg-[#1e242d] text-black dark:text-offgray-100 text-sm inline-flex items-center gap-2"
              >
                <GitBranchIcon />
                Clone source
                <kbd className="ml-1 h-5 min-w-5 px-1 rounded-xs flex items-center justify-center font-mono text-[10.5px] border border-offgray-300 dark:border-offgray-700 bg-offgray-100 dark:bg-offgray-900">
                  C
                </kbd>
              </button>
            </div>
            {blogHref && (
              <Link
                to={blogHref}
                className="inline-flex items-center gap-1 text-[14px] text-blue-300 hover:text-blue-200 transition-colors"
              >
                Read the blog post <span className="text-base">→</span>
              </Link>
            )}
          </div>

          {/* Right: media (video / screenshot mock) */}
          <div className="relative">{media}</div>
        </div>
      </SectionFrame>

      <SectionDivider />

      {/* Alternating feature sections */}
      {sections.map((sec, i) => (
        <React.Fragment key={sec.heading}>
          <SectionFrame minHeightClass="min-h-fit" bottomNodes={true}>
            <div className="px-6 sm:px-10 lg:px-16 py-14 lg:py-18 space-y-12">
              <div className="max-w-2xl mx-auto text-center space-y-2">
                <h2 className="font-plex-serif text-[28px] sm:text-[32px] font-light text-black dark:text-white leading-tight whitespace-pre-line">
                  {sec.heading}
                </h2>
                {sec.sub && (
                  <p className="text-[14.5px] text-offgray-600 dark:text-offgray-300 leading-relaxed">
                    {sec.sub}
                  </p>
                )}
              </div>
              {sec.blocks.map((b, j) => (
                <div
                  key={b.title}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-center ${
                    (i + j) % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <div className="space-y-3">
                    <h3 className="font-plex-serif text-[22px] font-normal text-black dark:text-white">
                      {b.title}
                    </h3>
                    <p className="text-[14.5px] text-offgray-600 dark:text-offgray-300 leading-relaxed">
                      {b.desc}
                    </p>
                  </div>
                  <div>{b.media || <MockScreenshot seed={`${i}-${j}`} />}</div>
                </div>
              ))}
            </div>
          </SectionFrame>
          <SectionDivider />
        </React.Fragment>
      ))}
    </>
  );
}

function DownloadIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
    </svg>
  );
}

function GitBranchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="6" cy="6" r="3" />
      <circle cx="18" cy="18" r="3" />
      <path d="M6 9v3a3 3 0 0 0 3 3h6" />
    </svg>
  );
}

/** Stylized real syntax-highlighted editor preview matching zed.dev's feature screenshots */
export function MockScreenshot({ seed }: { seed: string }) {
  const snippets: Record<string, { file: string; lines: string[]; badge: string }> = {
    debugger: {
      file: "package.json",
      badge: "● Paused on breakpoint · server.ts:14",
      lines: [
        `{`,
        `  "name": "server",`,
        `  "version": "1.0.0",`,
        `  "scripts": {`,
        `    "run-server": "ts-node src/server.ts",`,
        `    "build-client": "cd client && npm run build"`,
        `  },`,
        `  "dependencies": {`,
        `    "express": "^5.1.0",`,
        `    "typescript": "^5.8.3"`,
        `  }`,
        `}`,
      ],
    },
    git: {
      file: "src/services/coffee.ts (Diff)",
      badge: "2 staged · 1 unstaged hunk",
      lines: [
        `import { sleep } from "../utils/sleep";`,
        `import { extract, grind } from "./espresso";`,
        `export async function brew(shots: number) {`,
        `- const shots = order.size === "large" ? 2 : 1;`,
        `+ const shots = Math.min(order.shots ?? 2, 4);`,
        `  await grind(order.beans);`,
        `  await sleep(30_000);`,
        `  return { shots, readyAt: Date.now() };`,
        `}`,
      ],
    },
    remote: {
      file: "ssh://dev-box.internal/srv/workspace/zed",
      badge: "SSH Connected · 12ms RTT",
      lines: [
        `$ zed ssh dev-box.internal /srv/workspace/zed`,
        `→ Connecting to dev-box.internal:22...`,
        `✓ Remote Zed Server v1.32.0 ready (local GPU UI)`,
        `✓ Forwarded LSP: rust-analyzer (pid 4812)`,
        `✓ Forwarded DAP: CodeLLDB on port 49210`,
        `✓ Forwarded Dev Server: http://localhost:3000`,
      ],
    },
    windows: {
      file: "PowerShell — WSL2 Ubuntu-24.04",
      badge: "DirectWrite · DirectX 11 · 120Hz",
      lines: [
        `PS C:\\dev\\zed> winget install ZedIndustries.Zed`,
        `Found Zed [ZedIndustries.Zed] Version 1.32.0`,
        `Successfully installed Zed native ARM64/x64`,
        `PS C:\\dev\\zed> zed --wsl ./crates/gpui`,
        `→ Attaching WSL2 Ubuntu-24.04 remote daemon...`,
        `✓ GPUI Direct3D 11 swapchain active (144Hz)`,
      ],
    },
  };
  const data = snippets[seed] || snippets.debugger;

  return (
    <div className="rounded-sm border border-offgray-800 bg-[#101216] overflow-hidden shadow-2xl shadow-black/50 font-code text-[11.5px] leading-6">
      <div className="flex items-center justify-between px-3.5 py-2 border-b border-offgray-800 bg-[#15181e]">
        <div className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-[#ff5c57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#38c149]" />
          <span className="ml-2 text-offgray-300">{data.file}</span>
        </div>
        <span className="text-[10.5px] text-blue-400">{data.badge}</span>
      </div>
      <div className="p-4 space-y-0.5">
        {data.lines.map((line, i) => (
          <div
            key={i}
            className={`flex items-center gap-3 px-2 rounded-[2px] ${
              line.startsWith("+")
                ? "bg-green-500/12 text-green-300"
                : line.startsWith("-")
                  ? "bg-red-500/12 text-red-300"
                  : line.startsWith("✓")
                    ? "text-green-400"
                    : "text-offgray-200"
            }`}
          >
            <span className="w-5 text-right text-[#4e5a5f] select-none shrink-0">{i + 1}</span>
            <span className="whitespace-pre overflow-hidden text-ellipsis">{line}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
