import React, { useRef, useState, useEffect, useCallback } from "react";

interface MobileSnapCarouselProps {
  items: Array<{
    id: string;
    title: string;
    description: string;
    preview: React.ReactNode;
  }>;
  activeId: string;
  onSelect: (id: string) => void;
}

/**
 * Native horizontal scroll-snap carousel matching zed.dev's exact mobile UX:
 * - Uses native `snap-x snap-mandatory overscroll-x-contain` for silky 60fps touch swipe
 * - Synchronizes the 4 progress bars live with scrollLeft via rAF
 * - Clicking any progress pill smoothly scrolls to that slide
 * - No unmount/remount flicker and zero vertical layout jump
 */
export function MobileSnapCarousel({
  items,
  activeId,
  onSelect,
}: MobileSnapCarouselProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(() =>
    Math.max(0, items.findIndex((i) => i.id === activeId))
  );
  const isProgrammaticScroll = useRef(false);
  const scrollRaf = useRef<number | null>(null);
  const activeIndexRef = useRef(activeIndex);
  activeIndexRef.current = activeIndex;

  // Sync external activeId changes (e.g. resizing from desktop to mobile)
  useEffect(() => {
    const idx = items.findIndex((i) => i.id === activeId);
    if (idx >= 0 && idx !== activeIndexRef.current) {
      setActiveIndex(idx);
      const el = scrollerRef.current;
      if (el) {
        isProgrammaticScroll.current = true;
        el.scrollTo({ left: idx * el.clientWidth, behavior: "instant" as ScrollBehavior });
        requestAnimationFrame(() => {
          isProgrammaticScroll.current = false;
        });
      }
    }
  }, [activeId, items]);

  const handleScroll = useCallback(() => {
    if (isProgrammaticScroll.current) return;
    if (scrollRaf.current !== null) return;
    scrollRaf.current = requestAnimationFrame(() => {
      scrollRaf.current = null;
      const el = scrollerRef.current;
      if (!el || el.clientWidth === 0) return;
      const rawIdx = el.scrollLeft / el.clientWidth;
      const clamped = Math.max(0, Math.min(items.length - 1, Math.round(rawIdx)));
      if (clamped !== activeIndexRef.current) {
        setActiveIndex(clamped);
        onSelect(items[clamped].id);
      }
    });
  }, [items, onSelect]);

  const scrollToIndex = (idx: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    setActiveIndex(idx);
    onSelect(items[idx].id);
    isProgrammaticScroll.current = true;
    el.scrollTo({ left: idx * el.clientWidth, behavior: "smooth" });
    setTimeout(() => {
      isProgrammaticScroll.current = false;
    }, 420);
  };

  useEffect(() => {
    return () => {
      if (scrollRaf.current !== null) cancelAnimationFrame(scrollRaf.current);
    };
  }, []);

  return (
    <div className="w-full flex flex-col">
      {/* Native Horizontal Scroll-Snap Track */}
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className="w-full relative flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain no-scrollbar"
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        {items.map((item, idx) => (
          <div
            key={item.id}
            className="w-full shrink-0 snap-center snap-always flex flex-col gap-3.5 px-1"
          >
            {/* Live Preview */}
            <div className="w-full">{item.preview}</div>

            {/* Active Feature Caption Card */}
            <div className="rounded-sm border border-offgray-200/80 dark:border-offgray-800/80 bg-white/30 dark:bg-white/[0.02] p-4 space-y-2 min-h-[118px]">
              <h3 className="font-plex-serif text-[18px] font-normal text-black dark:text-white leading-snug">
                {item.title}
              </h3>
              <p className="text-[13.5px] text-offgray-600 dark:text-offgray-300 leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* 4 Interactive Progress Dash Bars (exact zed.dev style) */}
      <div
        className="flex items-center justify-center gap-2 pt-4 pb-1"
        role="tablist"
        aria-label="Feature slides"
      >
        {items.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={item.title}
              onClick={() => scrollToIndex(idx)}
              className="py-2.5 px-1.5 group touch-manipulation"
            >
              <span
                className={`block h-[2.5px] rounded-full transition-all duration-300 ease-out ${
                  isActive
                    ? "w-7 bg-blue-400"
                    : "w-4 bg-offgray-300 dark:bg-offgray-700 group-hover:bg-offgray-400 dark:group-hover:bg-offgray-500"
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
