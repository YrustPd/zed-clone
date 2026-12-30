import React, { useState, useEffect } from "react";
import { SectionFrame } from "./SectionFrame";
import { TRUSTED_LOGOS, RawSvg } from "./SvgAssets";
import { useCycle, useInView } from "../hooks/useZedHooks";

export function TrustedBySection() {
  const cycle = useCycle(2, 4200, true);
  const [displayed, setDisplayed] = useState(0);

  useEffect(() => {
    setDisplayed(cycle);
  }, [cycle]);

  return (
    <SectionFrame minHeightClass="!min-h-fit" bottomNodes={true}>
      <div className="relative isolate overflow-clip size-full px-4 py-10 sm:p-8 lg:p-12 flex flex-col items-center justify-center gap-6 lg:gap-8">
        <hgroup className="mx-auto flex w-full max-w-xl flex-col items-center gap-1">
          <h2 className="font-plex-serif text-balance scroll-mt-24 h2 high-contrast-text mb-1 text-center">
            Trusted by world-class developers &amp; industry leading teams
          </h2>
        </hgroup>

        {/* 6 columns desktop / 3x2 grid mobile with vertical flip-blur transition (exact zed.dev) */}
        <div className="h-auto w-full overflow-clip md:h-[48px] grid grid-cols-3 items-center gap-y-4 gap-x-5 sm:gap-4 md:grid-cols-6 [mask-image:linear-gradient(180deg,transparent,black_10%,black_90%,transparent)]">
          {TRUSTED_LOGOS.map((pair, slotIdx) => (
            <div
              key={slotIdx}
              className="relative isolate flex h-[50px] items-center justify-center sm:h-auto"
            >
              {pair.map((svgSpec, logoIdx) => {
                const isActive = logoIdx === displayed;
                return (
                  <div
                    key={logoIdx}
                    aria-hidden={!isActive}
                    className="absolute inset-0 flex items-center justify-center text-black/80 dark:text-offgray-200/90 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{
                      opacity: isActive ? 1 : 0,
                      filter: isActive ? "blur(0px)" : "blur(4px)",
                      transform: isActive
                        ? "translateY(0px) scale(1)"
                        : "translateY(-48px) scale(0.9)",
                    }}
                  >
                    <RawSvg
                      spec={svgSpec}
                      fill="currentColor"
                      style={{ width: `${svgSpec.width}px`, maxWidth: "82%", height: "auto" }}
                    />
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </SectionFrame>
  );
}
