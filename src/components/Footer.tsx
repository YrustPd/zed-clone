import React from "react";
import { CornerNode, VerticalDashedLine } from "./SectionFrame";
import { FOOTER_GRID_SVG, FOOTER_WATERMARK_SVG, RawSvg } from "./SvgAssets";
import { SITE_CONFIG } from "../config/siteConfig";
import { Link } from "../router";

const FOOTER_COLUMNS = [
  {
    title: "Zed",
    links: [
      { label: "Download", to: "/download" },
      { label: "Pricing", to: "/pricing" },
      { label: "Business", to: "/business" },
      { label: "Releases", to: "/releases" },
      { label: "Extensions", to: "/extensions" },
      { label: "Roadmap", to: "/roadmap" },
      { label: "Docs", to: "/docs" },
      { label: "Compare", to: "/compare" },
      { label: "GitHub", to: "/community" },
      { label: "Status", to: "/status" },
    ],
  },
  {
    title: "Delta",
    links: [
      { label: "Overview", to: "/delta" },
      { label: "Download", to: "/download" },
      { label: "Pricing", to: "/pricing" },
      { label: "Docs", to: "/docs/deltadb" },
      { label: "DeltaDB", to: "/deltadb" },
      { label: "CLI", to: "/cli" },
      { label: "Blog", to: "/blog" },
      { label: "Roadmap", to: "/roadmap" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "FAQ", to: "/faq" },
      { label: "CLA", to: "/cla" },
      { label: "Community", to: "/community" },
      { label: "Support", to: "/support" },
      { label: "Discussions", to: "/community" },
      { label: "Privacy", to: "/privacy" },
      { label: "Subscribe", to: "/blog" },
      { label: "Theme Builder", to: "/themes" },
      { label: "Yearly Recaps", to: "/recaps" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Blog", to: "/blog" },
      { label: "About", to: "/about" },
      { label: "Values", to: "/values" },
      { label: "Team", to: "/team" },
      { label: "Jobs", to: "/jobs" },
      { label: "Press", to: "/press" },
      { label: "Brand", to: "/brand" },
      { label: "Merch", to: "/brand" },
    ],
  },
];

const SOCIAL_LINKS = [
  { label: "Twitter", to: "/community" },
  { label: "Bluesky", to: "/community" },
  { label: "Instagram", to: "/community" },
  { label: "YouTube", to: "/events" },
  { label: "Discord", to: "/community" },
  { label: "Reddit", to: "/community" },
];

export function Footer({
  onOpenCommandMenu,
  onOpenSignUp,
  variant = "dark",
}: {
  onOpenCommandMenu: () => void;
  onOpenSignUp: () => void;
  variant?: "dark" | "accent";
}) {
  const isAccent = variant === "accent";
  return (
    <footer
      id="footer"
      className={`relative flex min-w-0 outer-section-node-offset border-t overflow-hidden ${
        isAccent
          ? "bg-accent-blue text-offgray-50 border-offgray-50/20"
          : "bg-offgray-975 text-offgray-200 border-offgray-200 dark:border-offgray-600/15"
      }`}
    >
      <CornerNode pos="tl" />
      <CornerNode pos="tr" />

      {/* Left gutter */}
      <span className="relative z-[1] w-4 sm:w-6 md:w-12 shrink-0 border-r border-white/10">
        <div className="hidden lg:block text-white/15">
          <VerticalDashedLine
            segments={[
              { flex: 1.3 },
              { flex: 4.8 },
              { flex: 1.6 },
              { flex: 1.6, dashed: true },
              { flex: 4.8 },
            ]}
          />
        </div>
      </span>

      {/* Desktop left spacer */}
      <span className="relative z-[1] hidden flex-1 lg:block border-x border-transparent" />

      {/* Center container */}
      <div className="relative container-max-w max-md:min-w-0 flex-1 [--node-horizontal-offset:-3.5px]">
        <CornerNode pos="tl" hiddenMobile />
        <CornerNode pos="tr" hiddenMobile />

        <div className="relative isolate overflow-clip flex flex-col">
          {/* Top 5-column grid with hairline vertical dividers */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr] lg:divide-x lg:divide-white/[0.06] px-5 sm:px-8 lg:px-0 py-9 sm:py-10 relative z-[1]">
            {/* Brand & Legal Column */}
            <div className="col-span-2 sm:col-span-3 lg:col-span-1 flex flex-col justify-between gap-8 lg:px-8 pb-6 lg:pb-0 border-b lg:border-b-0 border-white/[0.06]">
              <div className="space-y-4">
                <p className={`font-plex-serif text-[15px] ${isAccent ? "text-white" : "text-offgray-100"}`}>
                  {SITE_CONFIG.companyName} © {SITE_CONFIG.copyrightYear}
                </p>

                <div className={`w-16 h-px ${isAccent ? "bg-white/25" : "bg-offgray-700/60"}`} />

                <div className={`space-y-2 text-[11.5px] leading-relaxed ${isAccent ? "text-blue-100" : "text-offgray-400"}`}>
                  <p>
                    <button
                      type="button"
                      onClick={onOpenSignUp}
                      className="underline underline-offset-2 hover:text-white transition-colors"
                    >
                      Sign Up
                    </button>{" "}
                    <span className="mx-1 opacity-60">•</span> Have an account?{" "}
                    <button
                      type="button"
                      onClick={onOpenSignUp}
                      className="underline underline-offset-2 hover:text-white transition-colors"
                    >
                      Sign In
                    </button>
                  </p>
                  <p>
                    <Link
                      to="/terms"
                      className="underline underline-offset-2 hover:text-white transition-colors"
                    >
                      Terms of Service
                    </Link>{" "}
                    <span className="mx-1 opacity-60">•</span>{" "}
                    <Link
                      to="/attributions"
                      className="underline underline-offset-2 hover:text-white transition-colors"
                    >
                      Attributions
                    </Link>
                  </p>
                  <p>
                    <button
                      type="button"
                      onClick={onOpenCommandMenu}
                      className="underline underline-offset-2 hover:text-white transition-colors"
                    >
                      Manage Site Cookies
                    </button>
                  </p>
                </div>
              </div>

              {/* Social links — all route inside our clone */}
              <div className={`flex flex-wrap gap-x-3 gap-y-1.5 text-[11.5px] ${isAccent ? "text-blue-100" : "text-offgray-400"}`}>
                {SOCIAL_LINKS.map((s) => (
                  <Link
                    key={s.label}
                    to={s.to}
                    className="underline underline-offset-2 hover:text-white transition-colors"
                  >
                    {s.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* 4 Navigation Columns */}
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="space-y-3 lg:px-7">
                <h3
                  className={`font-plex-serif text-[15px] ${
                    isAccent ? "text-white" : "text-offgray-100"
                  }`}
                >
                  {col.title}
                </h3>
                <ul className="space-y-2 text-[12.5px]">
                  {col.links.map((link) => (
                    <li key={`${col.title}-${link.label}`}>
                      <Link
                        to={link.to}
                        className={`inline-flex items-center gap-0.5 underline underline-offset-4 transition-colors ${
                          isAccent
                            ? "decoration-white/40 hover:decoration-white text-blue-100 hover:text-white"
                            : "decoration-offgray-600 hover:decoration-offgray-200 text-offgray-300 hover:text-white"
                        }`}
                      >
                        <span>{link.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom Giant ZED Architectural Watermark + Blueprint Grid */}
          <div className="relative h-[220px] sm:h-[248px] lg:h-[258px] w-full border-t border-white/[0.06] overflow-hidden select-none pointer-events-none">
            <div className="zed-noise-overlay pointer-events-none absolute inset-0 opacity-[0.02]" />
            <RawSvg
              spec={FOOTER_GRID_SVG}
              className="pointer-events-none absolute inset-0 size-full text-white/[0.08]"
            />
            <div className="absolute inset-0 flex items-center justify-center pt-2">
              <RawSvg
                spec={FOOTER_WATERMARK_SVG}
                className="w-[92%] max-w-[824px] h-auto opacity-55 text-offgray-400"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Desktop right spacer */}
      <span className="relative z-[1] hidden flex-1 lg:block border-x border-transparent" />

      {/* Right gutter */}
      <span className="relative z-[1] w-4 sm:w-6 md:w-12 shrink-0 border-l border-white/10">
        <div className="hidden lg:block text-white/15">
          <VerticalDashedLine
            segments={[
              { flex: 2.1 },
              { flex: 2.2 },
              { flex: 3.5, dashed: true },
              { flex: 2.4 },
            ]}
          />
        </div>
      </span>
    </footer>
  );
}
