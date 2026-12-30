import React from "react";
import { Download, User } from "lucide-react";
import { SectionFrame } from "./SectionFrame";
import { ZED_EXTENSIONS } from "../data/extensions";
import { Link } from "../router";

export function ExtensionsSection() {
  return (
    <SectionFrame minHeightClass="min-h-fit" bottomNodes={true}>
      <div
        id="extensions-section"
        className="relative isolate overflow-clip size-full flex flex-col"
      >
        {/* Header */}
        <div className="px-5 sm:px-8 lg:px-10 py-6 sm:py-8 lg:py-9 flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6">
          <div className="space-y-2.5 max-w-xl">
            <h2 className="font-plex-serif h1 high-contrast-text">
              Growing extensions ecosystem
            </h2>
            <p className="text-[14.5px] sm:text-[15px] text-offgray-600 dark:text-offgray-300 leading-relaxed max-w-lg">
              Choose from hundreds of extensions that broaden language support, add themes, and
              more. Language extensions also power syntax highlighting in Delta.
            </p>
          </div>

          <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
            <Link
              to="/docs/extensions"
              className="zed-btn h-9 px-3.5 rounded-sm border border-offgray-200/80 dark:border-offgray-700/70 bg-white/60 dark:bg-offgray-300/[0.04] hover:bg-offgray-50 dark:hover:bg-offgray-800/60 text-sm text-black dark:text-offgray-50 flex items-center justify-center [box-shadow:hsl(218,_5%,_50%,_0.1)_0_-2px_0_0_inset] dark:[box-shadow:hsl(218,_5%,_70%,_0.08)_0_-2px_0_0_inset]"
            >
              Create Extension
            </Link>
            <Link
              to="/extensions"
              className="zed-btn h-9 px-3.5 rounded-sm border border-offgray-200/80 dark:border-offgray-700/70 bg-white/60 dark:bg-offgray-300/[0.04] hover:bg-offgray-50 dark:hover:bg-offgray-800/60 text-sm text-black dark:text-offgray-50 flex items-center justify-center [box-shadow:hsl(218,_5%,_50%,_0.1)_0_-2px_0_0_inset] dark:[box-shadow:hsl(218,_5%,_70%,_0.08)_0_-2px_0_0_inset]"
            >
              View All Extensions
            </Link>
          </div>
        </div>

        {/* 20 Extensions Grid — Mobile caps to 5 cards with smooth bottom fade, Desktop shows all 20 */}
        <div className="px-5 sm:px-8 lg:px-10 pb-6 sm:pb-9">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 extensions-grid-mask">
            {ZED_EXTENSIONS.map((ext, idx) => (
              <Link
                key={ext.slug}
                to={`/extensions/${ext.slug}`}
                className={`${
                  idx >= 5 ? "hidden sm:flex" : "flex"
                } text-left flex-col justify-between p-3 rounded-sm border border-offgray-200/80 dark:border-offgray-800/80 bg-white/40 dark:bg-offgray-1000/40 hover:bg-white dark:hover:bg-offgray-900/50 hover:border-offgray-300 dark:hover:border-offgray-700 transition-all duration-150 min-h-[90px] group`}
              >
                <div className="w-full">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-[14px] font-normal text-black dark:text-white group-hover:text-accent-blue dark:group-hover:text-blue-300 transition-colors truncate">
                      {ext.name}
                    </h3>
                    <span className="inline-flex items-center gap-1 font-code text-[11px] text-offgray-500 dark:text-offgray-400 shrink-0">
                      <Download className="size-3" />
                      {ext.downloads}
                    </span>
                  </div>
                  <p className="mt-1 text-[12px] text-offgray-600 dark:text-offgray-400 truncate">
                    {ext.description}
                  </p>
                </div>

                <div className="mt-2.5 flex items-center gap-1.5 text-[11.5px] text-offgray-500 dark:text-offgray-400 min-w-0">
                  <User className="size-3 shrink-0 opacity-70" />
                  <span className="truncate">{ext.authors}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </SectionFrame>
  );
}
