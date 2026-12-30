import React from "react";
import { ArrowUpRight } from "lucide-react";
import { SectionFrame } from "./SectionFrame";
import { CONTRIB_ROW_1, CONTRIB_ROW_2 } from "../data/contributors";
import { Link } from "../router";

const OPEN_SOURCE_PROJECTS = [
  {
    id: "acp",
    title: "Agent Client Protocol",
    desc: "Connect any client to any agent.",
    highlights: [
      "Open JSON-RPC protocol bridging editors and AI coding agents",
      "Works with any ACP-compatible agent inside Zed and Delta",
      "MIT / Apache-2.0 licensed with community-maintained SDKs",
    ],
  },
  {
    id: "gpui",
    title: "GPUI",
    desc: "A fast, GPU-accelerated UI framework for Rust.",
    highlights: [
      "Hybrid immediate + retained mode rendering at 120fps",
      "Native Metal, DirectX, and Vulkan GPU backends",
      "Powers both the Zed editor and Delta desktop app",
    ],
  },
  {
    id: "tree-sitter",
    title: "Tree-sitter",
    desc: "Incremental parsing for programming languages.",
    highlights: [
      "Sub-millisecond incremental syntax tree updates on every keystroke",
      "Powers syntax highlighting, outline view, and structural selections",
      "Shared across Zed, Delta, and hundreds of language extensions",
    ],
  },
];

const OPEN_SOURCE_STATS = [
  { value: "15,765", label: "Forks" },
  { value: "129,391", label: "Stars" },
  { value: "3,165", label: "Contributors" },
  { value: "864", label: "PRs merged last month" },
];

export function OpenSourceSection() {
  return (
    <SectionFrame minHeightClass="min-h-fit" bottomNodes={true} gridSide={true}>
      <div
        id="opensource-section"
        className="relative isolate overflow-clip size-full flex flex-col bg-linear-to-b from-offgray-100/15 dark:from-offgray-800/10 via-transparent to-transparent"
      >
        {/* Top Heading */}
        <div className="px-5 py-8 sm:py-9 flex flex-col items-center text-center gap-2.5">
          <h2 className="font-plex-serif h1 high-contrast-text text-balance">
            Zed builds tools developers love
          </h2>
          <p className="text-[14px] sm:text-[14.5px] text-offgray-600 dark:text-offgray-300 max-w-[330px] leading-relaxed">
            We build and maintain open technologies that the wider developer ecosystem relies on.
          </p>
        </div>

        {/* 3 Project Links Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-y border-offgray-200/70 dark:border-offgray-800/70 divide-y md:divide-y-0 md:divide-x divide-offgray-200/70 dark:divide-offgray-800/70">
          {OPEN_SOURCE_PROJECTS.map((proj) => (
            <Link
              key={proj.id}
              to={proj.id === "acp" ? "/agentic-engineering" : proj.id === "gpui" ? "/about" : "/languages"}
              className="group text-left px-5 py-4 sm:px-8 sm:py-6 hover:bg-offgray-50/50 dark:hover:bg-white/[0.02] transition-colors"
            >
              <div className="flex items-center gap-1 font-plex-serif text-[17px] text-black dark:text-white group-hover:text-accent-blue dark:group-hover:text-blue-300 transition-colors">
                <span>{proj.title}</span>
                <ArrowUpRight className="size-3.5 text-offgray-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
              <p className="mt-1 text-[13px] text-offgray-600 dark:text-offgray-300 leading-relaxed">
                {proj.desc}
              </p>
            </Link>
          ))}
        </div>

        {/* Top Contributor Avatar Marquee with Zed logo tile every 5th slot (exact zed.dev pattern!) */}
        <div className="relative overflow-hidden py-1.5 border-b border-offgray-200/70 dark:border-offgray-800/70 [mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]">
          <div className="flex items-center w-max animate-marquee">
            {[...CONTRIB_ROW_1, ...CONTRIB_ROW_1, ...CONTRIB_ROW_1, ...CONTRIB_ROW_1].map(
              (item, idx) => {
                const showZedMark = item.isZed || idx % 5 === 4;
                return (
                  <div
                    key={idx}
                    className={`mx-1 size-6 shrink-0 rounded-[3px] overflow-hidden border border-black/10 dark:border-white/10 flex items-center justify-center ${
                      showZedMark
                        ? "bg-offgray-100/80 dark:bg-[#191c22] p-1"
                        : "bg-offgray-200/50 dark:bg-offgray-900"
                    }`}
                  >
                    <img
                      src={showZedMark ? "/media/logo-icon.webp" : item.src}
                      alt="Contributor"
                      loading="lazy"
                      className={`size-full ${showZedMark ? "object-contain opacity-55 dark:invert" : "object-cover"}`}
                    />
                  </div>
                );
              }
            )}
          </div>
        </div>

        {/* 4 Stats Grid (2x2 mobile, 4 cols desktop) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-offgray-200/70 dark:divide-offgray-800/70 border-b border-offgray-200/70 dark:border-offgray-800/70">
          {OPEN_SOURCE_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`py-4 sm:py-6 px-4 flex flex-col items-center justify-center text-center ${
                idx % 2 === 0 ? "border-l-0" : ""
              } ${idx < 2 ? "border-t-0" : ""}`}
            >
              <span className="font-plex-serif text-[24px] sm:text-[30px] font-light text-black dark:text-white tracking-tight tabular-nums">
                {stat.value}
              </span>
              <span className="mt-0.5 text-[12.5px] sm:text-[13px] text-offgray-500 dark:text-offgray-400">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Bottom Contributor Avatar Marquee (reverse direction with Zed mark every 5th tile) */}
        <div className="relative overflow-hidden py-1.5 [mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]">
          <div
            className="flex items-center w-max animate-marquee"
            style={{ animationDirection: "reverse" }}
          >
            {[...CONTRIB_ROW_2, ...CONTRIB_ROW_2, ...CONTRIB_ROW_2, ...CONTRIB_ROW_2].map(
              (item, idx) => {
                const showZedMark = item.isZed || idx % 5 === 4;
                return (
                  <div
                    key={idx}
                    className={`mx-1 size-6 shrink-0 rounded-[3px] overflow-hidden border border-black/10 dark:border-white/10 flex items-center justify-center ${
                      showZedMark
                        ? "bg-offgray-100/80 dark:bg-[#191c22] p-1"
                        : "bg-offgray-200/50 dark:bg-offgray-900"
                    }`}
                  >
                    <img
                      src={showZedMark ? "/media/logo-icon.webp" : item.src}
                      alt="Contributor"
                      loading="lazy"
                      className={`size-full ${showZedMark ? "object-contain opacity-55 dark:invert" : "object-cover"}`}
                    />
                  </div>
                );
              }
            )}
          </div>
        </div>

        {/* Caption */}
        <div className="px-5 pt-2.5 pb-4 text-center">
          <p className="font-code italic text-[12px] text-offgray-500 dark:text-offgray-400">
            Stats across all Zed Industries open source projects
          </p>
        </div>
      </div>
    </SectionFrame>
  );
}
