import React from "react";
import { Download } from "lucide-react";
import { SectionFrame } from "./SectionFrame";
import { CTA_DELTA_LOGO, CTA_ZED_LOGO, RawSvg } from "./SvgAssets";
import { Link } from "../router";

export function CtaSection({
  onDownload,
  resolvedDark,
}: {
  onDownload: (product: "Zed" | "Delta") => void;
  resolvedDark: boolean;
}) {
  return (
    <SectionFrame minHeightClass="min-h-fit" bottomNodes={false} gridSide={true}>
      <div
        id="cta-section"
        className="relative isolate overflow-clip size-full px-5 py-10 sm:py-14 flex flex-col items-center justify-center gap-6 sm:gap-7 bg-linear-to-b from-offgray-100/10 dark:from-offgray-700/5 via-transparent to-transparent"
      >
        {/* Overlapping 3D Tilted Delta (front left) + Zed (back right) App Icons — EXACT zed.dev! */}
        <div className="flex items-center justify-center">
          {/* Delta App Icon (front left, z-[2], tilted -6deg) */}
          <div
            className="relative z-[2] -rotate-6 -mr-8 flex shrink-0 items-center justify-center overflow-clip shadow-xl shadow-black/25 dark:shadow-black/60 border-[7px] sm:border-[8px] border-[#1f2127] dark:border-[#22252b] outline outline-white/10 transition-transform duration-300 hover:-rotate-3 hover:scale-105"
            style={{ borderRadius: "40px", height: "160px", width: "160px" }}
          >
            <div
              className="relative select-none isolate flex size-full items-center justify-center border border-delta-400/60 dark:border-white/20 bg-delta-600/80 dark:bg-delta-700/40 bg-radial-[at_120%_75%] from-delta-500/30 via-delta-800/20 to-black/30 overflow-hidden"
              style={{ borderRadius: "32px" }}
            >
              <svg
                className="pointer-events-none absolute inset-0 size-full text-white/12"
                aria-hidden="true"
              >
                <defs>
                  <pattern id="cta-delta-hatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                    <line x1="0" y1="0" x2="0" y2="4" stroke="currentColor" strokeWidth="1.5" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#cta-delta-hatch)" />
              </svg>
              <div className="zed-noise-overlay pointer-events-none absolute inset-0 opacity-[0.06]" />
              <RawSvg spec={CTA_DELTA_LOGO} className="relative z-[1] size-[88px]" />
            </div>
          </div>

          {/* Zed App Icon (back right, z-[1], tilted +6deg) */}
          <div
            className="relative z-[1] rotate-6 flex shrink-0 items-center justify-center overflow-clip shadow-lg shadow-black/20 dark:shadow-black/50 border-[7px] sm:border-[8px] border-[#1f2127] dark:border-[#22252b] outline outline-white/10 transition-transform duration-300 hover:rotate-3 hover:scale-105"
            style={{ borderRadius: "40px", height: "160px", width: "160px" }}
          >
            <div
              className="relative select-none isolate flex size-full items-center justify-center border border-offgray-300 dark:border-white/15 bg-[#121317] overflow-hidden"
              style={{ borderRadius: "32px" }}
            >
              <svg
                className="pointer-events-none absolute inset-0 size-full text-white/10"
                aria-hidden="true"
              >
                <defs>
                  <pattern id="cta-zed-hatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                    <line x1="0" y1="0" x2="0" y2="4" stroke="currentColor" strokeWidth="1.5" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#cta-zed-hatch)" />
              </svg>
              <div className="zed-noise-overlay pointer-events-none absolute inset-0 opacity-[0.06]" />
              <RawSvg
                spec={CTA_ZED_LOGO}
                className={`relative z-[1] size-[82px] ${resolvedDark ? "" : "invert"}`}
              />
            </div>
          </div>
        </div>

        {/* Heading & Subtitle */}
        <div className="flex flex-col items-center text-center gap-2">
          <h2 className="font-plex-serif h2 high-contrast-text text-balance max-w-[300px] sm:max-w-none">
            Get started with Zed and Delta
          </h2>
          <p className="text-[14.5px] sm:text-[15px] text-offgray-600 dark:text-offgray-300 max-w-[300px] sm:max-w-md leading-relaxed">
            Build software together, with your team and your agents.
          </p>
        </div>

        {/* Download Buttons Row */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => onDownload("Delta")}
            className="zed-btn h-9 px-3 sm:pl-3 sm:pr-1.5 rounded-sm border border-delta-500/30 dark:border-delta-300/25 bg-delta-500/10 dark:bg-delta-400/14 hover:bg-delta-500/16 dark:hover:bg-delta-400/20 text-delta-900 dark:text-delta-100 text-sm flex items-center justify-center gap-2 [box-shadow:hsl(8,_66%,_45%,_0.12)_0_-2px_0_0_inset] dark:[box-shadow:hsl(8,_66%,_70%,_0.1)_0_-2px_0_0_inset]"
          >
            <Download className="size-3.5" />
            <span>Download Delta</span>
            <kbd className="hidden sm:flex h-5 min-w-5 px-1 rounded-xs items-center justify-center font-mono text-[.6875rem] border border-delta-500/20 dark:border-delta-300/20 bg-delta-500/10 dark:bg-delta-300/10">
              D
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => onDownload("Zed")}
            className="zed-btn h-9 px-3 sm:pl-3 sm:pr-1.5 rounded-sm border border-blue-500/30 dark:border-blue-300/25 bg-blue-500/10 dark:bg-blue-400/14 hover:bg-blue-500/16 dark:hover:bg-blue-400/20 text-blue-900 dark:text-blue-100 text-sm flex items-center justify-center gap-2 [box-shadow:hsl(219,_80%,_45%,_0.12)_0_-2px_0_0_inset] dark:[box-shadow:hsl(219,_80%,_70%,_0.1)_0_-2px_0_0_inset]"
          >
            <Download className="size-3.5" />
            <span>Download Zed</span>
            <kbd className="hidden sm:flex h-5 min-w-5 px-1 rounded-xs items-center justify-center font-mono text-[.6875rem] border border-blue-500/20 dark:border-blue-300/20 bg-blue-500/10 dark:bg-blue-300/10">
              Z
            </kbd>
          </button>
        </div>
      </div>
    </SectionFrame>
  );
}
