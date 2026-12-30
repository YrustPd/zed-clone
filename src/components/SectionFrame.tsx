import React from "react";

export function SectionDivider() {
  return (
    <section
      id="divider-slash"
      className="relative h-3.5 w-full before:absolute before:top-0 before:-left-[100vw] before:[z-index:-1] before:h-px before:w-[200vw] default-border-before-color after:absolute after:bottom-0 after:-left-[100vw] after:[z-index:-1] after:h-px after:w-[200vw] default-border-after-color"
    >
      <svg
        className="pointer-events-none absolute inset-0 [z-index:-1] size-full select-none text-offgray-200/70 dark:text-offgray-400/10 py-[1px] !opacity-30 dark:!opacity-60"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="zed-divider-slash-pattern"
            width="4"
            height="4"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <line x1="0" y1="0" x2="0" y2="4" stroke="currentColor" strokeWidth="1.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#zed-divider-slash-pattern)" />
      </svg>
    </section>
  );
}

export function GridSideTexture() {
  return (
    <svg
      data-texture="grid"
      className="pointer-events-none absolute inset-0 size-full"
      width="100%"
      height="100%"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id="zed-grid-texture-pattern"
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
          className="text-accent-blue/15 dark:text-blue-300/5"
        >
          <path
            d="M0 0V-1H-1V0H0ZM0 0V1H24V0V-1H0V0ZM0 24H1V0H0H-1V24H0Z"
            fill="currentColor"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#zed-grid-texture-pattern)" />
    </svg>
  );
}

export function VerticalDashedLine({ segments }: { segments: Array<{ flex: number; dashed?: boolean }> }) {
  return (
    <div
      className="absolute top-0 bottom-0 default-border-text-color"
      style={{ width: "10px", height: "100%", right: "-0.5px", transform: "translateX(50%)" }}
    >
      <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 flex flex-col" style={{ width: "1px" }}>
        {segments.map((seg, i) => (
          <div
            key={i}
            style={{
              flex: seg.flex,
              width: "1px",
              backgroundImage: seg.dashed
                ? "repeating-linear-gradient(to bottom, currentColor 0px, currentColor 4px, transparent 4px, transparent 8px)"
                : undefined,
              backgroundColor: seg.dashed ? undefined : "currentColor",
            }}
          />
        ))}
      </div>
    </div>
  );
}

function HorizontalRulerMarks() {
  // Exact ruler ticks SVG matching zed.dev Hero left gutter
  return (
    <div className="absolute top-0 bottom-0" style={{ width: "32px", height: "100%", right: "-1px" }}>
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className="default-border-text-color">
        <pattern
          id="zed-hero-ruler-ticks"
          width="32"
          height="200"
          patternUnits="userSpaceOnUse"
        >
          <rect x="19" y="0.75" width="13" height="1" fill="currentColor" />
          <rect x="21" y="10.23" width="11" height="1" fill="currentColor" />
          <rect x="23" y="19.86" width="9" height="1" fill="currentColor" />
          <rect x="19" y="28.94" width="13" height="1" fill="currentColor" />
          <rect x="16" y="38.17" width="16" height="1" fill="currentColor" />
          <rect x="13" y="43.88" width="19" height="1" fill="currentColor" />
          <rect x="11" y="53.14" width="21" height="1" fill="currentColor" />
          <rect x="6" y="62.76" width="26" height="1" fill="currentColor" />
          <rect x="4" y="71.14" width="28" height="1" fill="currentColor" />
          <rect x="7" y="82.59" width="25" height="1" fill="currentColor" />
          <rect x="7" y="89.14" width="25" height="1" fill="currentColor" />
          <rect x="16" y="101.78" width="16" height="1" fill="currentColor" />
          <rect x="18" y="107.93" width="14" height="1" fill="currentColor" />
          <rect x="21" y="117.26" width="11" height="1" fill="currentColor" />
          <rect x="24" y="129.00" width="8" height="1" fill="currentColor" />
          <rect x="21" y="138.11" width="11" height="1" fill="currentColor" />
          <rect x="21" y="144.66" width="11" height="1" fill="currentColor" />
          <rect x="14" y="156.07" width="18" height="1" fill="currentColor" />
          <rect x="11" y="162.79" width="21" height="1" fill="currentColor" />
          <rect x="5" y="174.33" width="27" height="1" fill="currentColor" />
          <rect x="4" y="182.37" width="28" height="1" fill="currentColor" />
          <rect x="4" y="190.57" width="28" height="1" fill="currentColor" />
        </pattern>
        <rect width="100%" height="100%" fill="url(#zed-hero-ruler-ticks)" />
      </svg>
    </div>
  );
}

interface CornerNodeProps {
  pos: "tl" | "tr" | "bl" | "br";
  hiddenMobile?: boolean;
}

export function CornerNode({ pos, hiddenMobile }: CornerNodeProps) {
  const posClasses = {
    tl: "top-[calc(-1*var(--node-vertical-offset))] left-[var(--node-horizontal-offset)]",
    tr: "top-[calc(-1*var(--node-vertical-offset))] right-[var(--node-horizontal-offset)]",
    bl: "bottom-[calc(-1*var(--node-vertical-offset))] left-[var(--node-horizontal-offset)]",
    br: "bottom-[calc(-1*var(--node-vertical-offset))] right-[var(--node-horizontal-offset)]",
  };
  return (
    <div
      className={`absolute z-[99] size-1.5 rotate-45 border border-offgray-100 bg-white dark:border-offgray-900 dark:bg-offgray-1000 ${posClasses[pos]} ${
        hiddenMobile ? "hidden lg:block" : ""
      }`}
    />
  );
}

interface SectionFrameProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  minHeightClass?: string;
  bottomNodes?: boolean;
  topLeftRuler?: boolean;
  gridSide?: boolean;
  noOuterBorder?: boolean;
}

export function SectionFrame({
  id,
  children,
  className = "",
  minHeightClass = "min-h-fit",
  bottomNodes = true,
  topLeftRuler = false,
  gridSide = false,
  noOuterBorder = false,
}: SectionFrameProps) {
  return (
    <section
      id={id}
      className={`relative flex min-w-0 outer-section-node-offset ${minHeightClass} ${className}`}
    >
      {/* Outer corner diamonds */}
      <CornerNode pos="tl" />
      <CornerNode pos="tr" />
      {bottomNodes && (
        <>
          <CornerNode pos="bl" />
          <CornerNode pos="br" />
        </>
      )}

      {/* Left gutter */}
      <span className="relative z-[1] w-4 sm:w-6 md:w-12 shrink-0 border-r lg:border-r-0 border-transparent">
        {gridSide && <GridSideTexture />}
        <div className="hidden lg:block">
          <VerticalDashedLine
            segments={
              gridSide
                ? [
                    { flex: 2.2, dashed: true },
                    { flex: 2.1 },
                    { flex: 3.5, dashed: true },
                    { flex: 4.6 },
                  ]
                : [
                    { flex: 2.4 },
                    { flex: 2.5, dashed: true },
                    { flex: 2.9 },
                  ]
            }
          />
          {topLeftRuler && <HorizontalRulerMarks />}
        </div>
      </span>

      {/* Desktop flexible left spacer */}
      <span className="relative z-[1] hidden flex-1 lg:block border-x border-transparent">
        {topLeftRuler && <VerticalDashedLine segments={[{ flex: 1.2 }, { flex: 3.0 }, { flex: 4.3 }]} />}
        {topLeftRuler && <HorizontalRulerMarks />}
      </span>

      {/* Main centered container */}
      <div className="relative container-max-w max-md:min-w-0 flex-1 [--node-horizontal-offset:-3.5px]">
        <CornerNode pos="tl" hiddenMobile />
        <CornerNode pos="tr" hiddenMobile />
        {bottomNodes && (
          <>
            <CornerNode pos="bl" hiddenMobile />
            <CornerNode pos="br" hiddenMobile />
          </>
        )}
        {children}
      </div>

      {/* Desktop flexible right spacer */}
      <span className="relative z-[1] hidden flex-1 lg:block border-x border-transparent" />

      {/* Right gutter */}
      <span className="relative z-[1] w-4 sm:w-6 md:w-12 shrink-0 border-l lg:border-l-0 border-transparent">
        {gridSide && <GridSideTexture />}
      </span>
    </section>
  );
}
