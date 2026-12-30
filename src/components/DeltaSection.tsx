import React, { useState, useCallback } from "react";
import {
  ChevronRight,
  Plus,
  Lock,
  Users,
  Check,
  Copy,
  Folder,
  Cpu,
  Monitor,
  Sparkles,
} from "lucide-react";
import { SectionFrame } from "./SectionFrame";
import { DeltaTriangleIcon } from "./SvgAssets";
import { MobileSnapCarousel } from "./MobileSnapCarousel";
import { Link } from "../router";

interface DeltaItem {
  id: string;
  title: string;
  description: string;
}

const DELTA_ITEMS: DeltaItem[] = [
  {
    id: "share",
    title: "Share Agents Instead of Diffs",
    description:
      "Invite teammates into the same thread to review, comment, and work alongside the agent in real time.",
  },
  {
    id: "deltadb",
    title: "Keep Code and Context Together with DeltaDB",
    description:
      "DeltaDB stores code and conversations together in a causal history, so your team can see what changed and why.",
  },
  {
    id: "review",
    title: "Review in Context",
    description:
      "Comment on the conversation or any line of code. Your feedback stays anchored as the work evolves.",
  },
  {
    id: "machine",
    title: "Pick Up Work on Any Machine",
    description:
      "Your thread stays synchronized as you move between desktop, web, and cloud runners.",
  },
];

function ShareThreadPreview() {
  const [access, setAccess] = useState<"invited" | "everyone">("everyone");
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(`${window.location.origin}/#delta-section`).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="relative min-h-[285px] overflow-hidden rounded-sm border border-black/10 dark:border-offgray-800 bg-[#fbfbfa] dark:bg-[#14161a] shadow-xl dark:shadow-2xl shadow-black/10 dark:shadow-black/50 text-[#242529] dark:text-[#dee0e2]">
      {/* Window Top Bar */}
      <div className="h-8 px-3 border-b border-offgray-200 dark:border-offgray-800 bg-[#f0f1ee] dark:bg-[#191c20] flex items-center justify-between text-[11px]">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-medium truncate">Cache SumTree node summaries</span>
          <div className="hidden sm:flex items-center gap-0.5">
            {[
              { src: "/img/avatars/nathan.jpg", bar: "#e06c75" },
              { src: "/img/avatars/max.png", bar: "#61afef" },
              { src: "/img/avatars/antonio.jpg", bar: "#e5c07b" },
            ].map((a, i) => (
              <span key={i} className="inline-flex flex-col items-center gap-[1px]">
                <img src={a.src} alt="" className="size-3.5 rounded-full object-cover" />
                <span className="w-2.5 h-[1.5px] rounded-full" style={{ backgroundColor: a.bar }} />
              </span>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2 text-[10.5px] text-offgray-500 dark:text-offgray-400 shrink-0">
          <span className="hidden sm:inline">Merge</span>
          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-black/5 dark:bg-white/10 text-black dark:text-white">
            <Users className="size-2.5" />
            Share
          </span>
        </div>
      </div>

      {/* Background faded thread */}
      <div className="absolute inset-x-0 top-8 bottom-0 p-3.5 space-y-2.5 text-[11px] opacity-45 select-none overflow-hidden">
        <div className="flex items-start gap-2">
          <img src="/img/avatars/nathan.jpg" alt="" className="size-4 rounded-full object-cover mt-0.5" />
          <p>Cursor::seek recomputes each internal node&apos;s summary on every descent — can we cache the summaries on the nodes and invalidate on edit?</p>
        </div>
        <div className="flex items-start gap-2">
          <span className="font-mono text-[10px] font-bold mt-0.5">A\</span>
          <p>Thought 3 times, ran 1 search, read 2 files. Done — internal nodes now carry a SummaryCache keyed on a generation counter, and structural edits bump the counter instead of recomputing eagerly.</p>
        </div>
        <div className="flex items-start gap-2">
          <img src="/img/avatars/max.png" alt="" className="size-4 rounded-full object-cover mt-0.5" />
          <p>let&apos;s back that claim with data before we merge — add a criterion benchmark that seeks randomly through a tree of a million items.</p>
        </div>
        <div className="flex items-start gap-2">
          <span className="font-mono text-[10px] font-bold mt-0.5">A\</span>
          <p>Thought 2 times, read 1 file. Benchmarked on a tree of one million items: random seeks went from 41.2µs to 3.4µs (12x).</p>
        </div>
      </div>

      {/* Floating Share Thread Popover */}
      <div className="absolute top-9 right-3 z-10 w-[228px] sm:w-[258px] rounded-md border border-offgray-200 dark:border-offgray-800 bg-white dark:bg-[#1a1d22] shadow-xl p-3 space-y-2.5 text-[11.5px] origin-top-right">
        <div className="flex items-center justify-between">
          <span className="font-medium text-black dark:text-white">Share Thread</span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 text-[10.5px] text-offgray-500 hover:text-black dark:hover:text-white transition-colors"
          >
            {copied ? <Check className="size-3 text-green-500" /> : <Copy className="size-3" />}
            {copied ? "Copied" : "Copy Link"}
          </button>
        </div>

        <div className="flex gap-1.5">
          <input
            type="text"
            placeholder="Invite by email, comma separated"
            className="flex-1 min-w-0 rounded-xs border border-offgray-200 dark:border-offgray-800 bg-offgray-50/60 dark:bg-[#131519] px-2 py-1 text-[11px] outline-none focus:border-accent-blue"
          />
          <button
            type="button"
            className="px-2.5 py-1 rounded-xs border border-offgray-200 dark:border-offgray-700 bg-offgray-50 dark:bg-[#242830] text-[11px] font-medium hover:bg-offgray-100 dark:hover:bg-[#2e333d] active:scale-[0.97] transition-all"
          >
            Invite
          </button>
        </div>

        <div className="flex items-center justify-between py-0.5">
          <div className="flex items-center gap-2">
            <img src="/img/avatars/nathan.jpg" alt="nathansobo" className="size-5 rounded-full object-cover" />
            <span className="font-medium">nathansobo</span>
          </div>
          <span className="text-[10.5px] text-offgray-400">Owner</span>
        </div>

        <div className="pt-2 border-t border-offgray-200/80 dark:border-offgray-800 space-y-0.5">
          <p className="text-[10px] text-offgray-400">General Access</p>
          <button
            type="button"
            onClick={() => setAccess("invited")}
            className="w-full flex items-center justify-between px-2 py-1.5 rounded-xs hover:bg-offgray-100/70 dark:hover:bg-white/5 active:bg-offgray-200/70 dark:active:bg-white/10 transition-colors"
          >
            <span className="flex items-center gap-2 text-[11px]">
              <Lock className="size-3 text-offgray-400" />
              Only people invited
            </span>
            <span
              className={`size-3.5 rounded-full border flex items-center justify-center transition-all ${
                access === "invited" ? "border-accent-blue" : "border-offgray-300 dark:border-offgray-700"
              }`}
            >
              {access === "invited" && <span className="size-1.5 rounded-full bg-accent-blue" />}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setAccess("everyone")}
            className="w-full flex items-center justify-between px-2 py-1.5 rounded-xs hover:bg-offgray-100/70 dark:hover:bg-white/5 active:bg-offgray-200/70 dark:active:bg-white/10 transition-colors"
          >
            <span className="flex items-center gap-2 text-[11px]">
              <Users className="size-3 text-offgray-400" />
              Everyone at Zed
            </span>
            <span
              className={`size-3.5 rounded-full border flex items-center justify-center transition-all ${
                access === "everyone" ? "border-accent-blue" : "border-offgray-300 dark:border-offgray-700"
              }`}
            >
              {access === "everyone" && <span className="size-1.5 rounded-full bg-accent-blue" />}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

function DeltaDbPreview() {
  return (
    <div className="min-h-[285px] rounded-sm border border-black/10 dark:border-offgray-800 bg-[#fbfbfa] dark:bg-[#14161a] shadow-xl dark:shadow-2xl shadow-black/10 dark:shadow-black/50 p-4 sm:p-5 space-y-2.5 text-[11.5px] leading-relaxed text-[#242529] dark:text-[#dee0e2]">
      <div className="flex items-start gap-2.5">
        <span className="font-mono font-bold text-[11px] text-offgray-500 mt-0.5">A\</span>
        <div className="space-y-1.5 flex-1 min-w-0">
          <p className="text-offgray-500 dark:text-offgray-400">Thought 2 times, ran 1 search, read 1 file</p>
          <p className="font-mono text-[10.5px] text-offgray-500">Grep compute_summary (crates/sum_tree/**)</p>
          <p className="font-mono text-[10.5px] text-offgray-500">Read crates/sum_tree/src/cursor.rs</p>
          <p>
            Cursor::seek recomputes every summary it descends through. I&apos;ll cache them on
            the nodes and invalidate with a generation counter that edits bump.
          </p>
          <p className="text-[10.5px] text-offgray-500 underline decoration-offgray-300 dark:decoration-offgray-700">
            Edit crates/sum_tree/src/cursor.rs
          </p>
          <div className="rounded-xs border border-offgray-200 dark:border-offgray-800 overflow-hidden font-code text-[10.5px]">
            <div className="px-2.5 py-1 bg-[#fcebe9] dark:bg-[#381e23] text-[#9e2d24] dark:text-[#e08a86]">
              - <span className="text-[#a449ab] dark:text-[#b477cf]">let</span> summary = node.<span className="text-[#5b79e3] dark:text-[#73ade9]">compute_summary</span>(cx);
            </div>
            <div className="px-2.5 py-1 bg-[#e6f4ea] dark:bg-[#1f2e25] text-[#1d6b34] dark:text-[#8fd194]">
              + <span className="text-[#a449ab] dark:text-[#b477cf]">let</span> summary = node.<span className="text-[#5b79e3] dark:text-[#73ade9]">cached_summary</span>(<span className="text-[#a449ab] dark:text-[#b477cf]">self</span>.generation, cx);
            </div>
          </div>
          <p className="text-offgray-600 dark:text-offgray-300">Now checking that rebalancing still invalidates the cache.</p>
          <div className="rounded-xs border border-offgray-200 dark:border-offgray-800 bg-offgray-50/70 dark:bg-[#191c20] px-2.5 py-1.5 font-mono text-[10.5px] text-offgray-500">
            cargo test -p sum_tree
          </div>
          <p>
            Done — internal nodes now carry a SummaryCache keyed on a generation counter.
            Cursor::seek reads through the cache, so repeated seeks over an unedited region
            are pure cache hits.
          </p>
        </div>
      </div>
    </div>
  );
}

function ReviewPreview() {
  return (
    <div className="min-h-[285px] rounded-sm border border-black/10 dark:border-offgray-800 bg-[#fbfbfa] dark:bg-[#14161a] shadow-xl dark:shadow-2xl shadow-black/10 dark:shadow-black/50 p-4 sm:p-5 space-y-2.5 text-[11.5px] leading-relaxed text-[#242529] dark:text-[#dee0e2]">
      <div className="flex items-start gap-2.5">
        <span className="font-mono font-bold text-[11px] text-offgray-500 mt-0.5">A\</span>
        <div className="space-y-2 flex-1 min-w-0">
          <p>
            Done — internal nodes now carry a SummaryCache keyed on a generation counter.
            Cursor::seek reads through the cache, so{" "}
            <span className="bg-purple-500/15 dark:bg-purple-400/20 text-purple-800 dark:text-purple-200 px-1 rounded-xs">
              repeated seeks over an unedited region
            </span>{" "}
            are pure cache hits.
          </p>

          <div className="rounded-xs border border-offgray-200 dark:border-offgray-800 bg-offgray-50/60 dark:bg-[#191c20] px-2.5 py-2 flex items-center gap-2">
            <img src="/img/avatars/nathan.jpg" alt="" className="size-4 rounded-full object-cover" />
            <span>do we have a benchmark proving this?</span>
          </div>

          <div className="space-y-1.5">
            <p className="text-[10.5px] text-offgray-500 underline">Edit crates/sum_tree/src/sum_tree.rs</p>
            <div className="rounded-xs border border-offgray-200 dark:border-offgray-800 bg-[#f7f7f4] dark:bg-[#101216] p-2.5 font-mono text-[10.5px] leading-5 overflow-x-auto">
              <div>
                <span className="text-[#a449ab] dark:text-[#b477cf]">pub struct</span>{" "}
                <span className="text-[#3882b7] dark:text-[#6eb4bf]">Node</span>&lt;S&gt; {"{"}
              </div>
              <div className="pl-3">
                children: <span className="text-[#3882b7] dark:text-[#6eb4bf]">ArrayVec</span>&lt;
                <span className="text-[#3882b7] dark:text-[#6eb4bf]">Node</span>&lt;S&gt;, MAX&gt;,
              </div>
              <div className="pl-3 -mx-2.5 px-2.5 bg-[#e6f4ea] dark:bg-[#1f2e25] text-[#1d6b34] dark:text-[#8fd194]">
                + <span className="text-offgray-400">/// Cached aggregate, keyed on `generation`.</span>
              </div>
              <div className="pl-3 -mx-2.5 px-2.5 bg-[#e6f4ea] dark:bg-[#1f2e25] text-[#1d6b34] dark:text-[#8fd194]">
                + summary_cache: <span className="text-[#3882b7] dark:text-[#6eb4bf]">SummaryCache</span>&lt;S&gt;,
              </div>
              <div>{"}"}</div>
            </div>
          </div>

          <div className="rounded-xs border border-offgray-200 dark:border-offgray-800 bg-offgray-50/60 dark:bg-[#191c20] px-2.5 py-2 flex items-center gap-2">
            <img src="/img/avatars/antonio.jpg" alt="" className="size-4 rounded-full object-cover" />
            <span>mention that rebalancing also bumps the generation</span>
          </div>

          <p className="text-offgray-600 dark:text-offgray-300">
            Structural edits bump the generation instead of recomputing eagerly, so the cost
            lands on the first seek after an edit rather than on every seek.
          </p>
        </div>
      </div>
    </div>
  );
}

function MachinePreview() {
  const [selectedMachine, setSelectedMachine] = useState("Current Machine");

  return (
    <div className="relative min-h-[285px] flex flex-col justify-between rounded-sm border border-black/10 dark:border-offgray-800 bg-[#fbfbfa] dark:bg-[#14161a] shadow-xl dark:shadow-2xl shadow-black/10 dark:shadow-black/50 text-[#242529] dark:text-[#dee0e2] overflow-hidden">
      <div className="absolute inset-0 p-3.5 space-y-3 text-[11px] opacity-45 select-none overflow-hidden">
        <div className="flex items-start gap-2">
          <img src="/img/avatars/nathan.jpg" alt="" className="size-4 rounded-full object-cover mt-0.5" />
          <p>Cursor::seek recomputes each internal node&apos;s summary on every descent — can we cache the summaries on the nodes and invalidate on edit?</p>
        </div>
        <div className="flex items-start gap-2">
          <span className="font-mono text-[10px] font-bold mt-0.5">A\</span>
          <p>Done — internal nodes now carry a SummaryCache keyed on a generation counter, and structural edits bump the counter instead of recomputing eagerly.</p>
        </div>
        <div className="flex items-start gap-2">
          <img src="/img/avatars/max.png" alt="" className="size-4 rounded-full object-cover mt-0.5" />
          <p>let&apos;s back that claim with data before we merge — add a criterion benchmark that seeks randomly through a tree of a million items.</p>
        </div>
      </div>

      {/* Machine Picker Popover */}
      <div className="relative z-10 mx-3 mt-9 w-[235px] rounded-md border border-offgray-200 dark:border-offgray-800 bg-white dark:bg-[#1a1d22] shadow-2xl p-1.5 text-[11px] self-end">
        {[
          { name: "Current Machine", icon: Monitor },
          { name: "Office's Mac Mini", icon: Monitor },
          { name: "Home Workstation", icon: Monitor },
          { name: "Small", icon: Cpu, meta: "4GB RAM · 2 CPU" },
          { name: "Medium", icon: Cpu, meta: "8GB RAM · 4 CPU" },
          { name: "Large", icon: Cpu, meta: "16GB RAM · 8 CPU" },
        ].map((m) => {
          const Icon = m.icon;
          const active = selectedMachine === m.name;
          return (
            <button
              key={m.name}
              type="button"
              onClick={() => setSelectedMachine(m.name)}
              className={`w-full flex items-center justify-between px-2 py-1.5 rounded-xs text-left transition-colors ${
                active
                  ? "bg-offgray-100 dark:bg-white/10 text-black dark:text-white"
                  : "text-offgray-600 dark:text-offgray-300 hover:bg-offgray-50 dark:hover:bg-white/5"
              }`}
            >
              <span className="flex items-center gap-2">
                <Icon className="size-3 text-offgray-400" />
                <span>{m.name}</span>
              </span>
              <span className="flex items-center gap-1.5 text-[10px] text-offgray-400">
                {m.meta && <span>{m.meta}</span>}
                {active && <Check className="size-3 text-accent-blue" />}
              </span>
            </button>
          );
        })}
      </div>

      {/* Bottom runner status bar */}
      <div className="h-7 px-3 border-t border-offgray-200 dark:border-offgray-800 bg-[#f0f1ee] dark:bg-[#191c20] flex items-center justify-between text-[10px] text-offgray-500 mt-auto">
        <span className="flex items-center gap-1">
          <Folder className="size-3" />
          delta / main
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 text-accent-blue">
            <Sparkles className="size-2.5" />
            High
          </span>
          <span>6.1 Sol</span>
        </span>
      </div>
    </div>
  );
}

const DELTA_PREVIEWS: Record<string, React.ReactNode> = {
  share: <ShareThreadPreview />,
  deltadb: <DeltaDbPreview />,
  review: <ReviewPreview />,
  machine: <MachinePreview />,
};

function DesktopDeltaPanel({ activeId }: { activeId: string }) {
  return (
    <div className="relative flex items-start justify-center p-7 overflow-hidden h-[388px] bg-[#fbfbfa] dark:bg-[#141518]">
      <div className="relative z-[1] w-full max-w-[540px]">
        {DELTA_ITEMS.map((item) => {
          const isActive = item.id === activeId;
          return (
            <div
              key={item.id}
              aria-hidden={!isActive}
              className="absolute top-0 left-0 w-full transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]"
              style={{
                opacity: isActive ? 1 : 0,
                pointerEvents: isActive ? "auto" : "none",
                transform: isActive ? "translateY(0)" : "translateY(6px)",
              }}
            >
              {DELTA_PREVIEWS[item.id]}
            </div>
          );
        })}
        {/* Invisible sizer keeping container height equal to tallest slide (zero layout jump!) */}
        <div className="invisible pointer-events-none" aria-hidden="true">
          {DELTA_PREVIEWS.share}
        </div>
      </div>
    </div>
  );
}

export function DeltaSection({ onDownload }: { onDownload: (p: "Zed" | "Delta") => void }) {
  const [activeId, setActiveId] = useState("share");
  const handleSelect = useCallback((id: string) => setActiveId(id), []);

  const mobileSlides = DELTA_ITEMS.map((item) => ({
    id: item.id,
    title: item.title,
    description: item.description,
    preview: DELTA_PREVIEWS[item.id],
  }));

  return (
    <SectionFrame id="delta-section" minHeightClass="min-h-fit" bottomNodes={true}>
      <div className="relative isolate overflow-clip size-full flex flex-col">
        {/* Header Row */}
        <div className="px-5 sm:px-8 lg:px-10 py-7 sm:py-10 lg:py-12 flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6">
          <div className="space-y-2.5 max-w-xl">
            <div className="inline-flex items-center gap-1.5 font-code text-[11px] uppercase tracking-[0.14em] text-offgray-500 dark:text-offgray-400">
              <DeltaTriangleIcon className="size-3.5 text-offgray-600 dark:text-offgray-300" />
              <span>DELTA</span>
            </div>
            <h2 className="font-plex-serif h1 high-contrast-text">
              A code forge built for agents
            </h2>
            <p className="text-[14.5px] sm:text-[15px] text-offgray-600 dark:text-offgray-300 leading-relaxed max-w-md">
              Ship code with confidence again. Give your team the context behind your agents&apos;
              work.
            </p>
          </div>

          <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
            <Link
              to="/delta"
              className="zed-btn h-9 px-3.5 rounded-sm border border-offgray-200/80 dark:border-offgray-700/70 bg-white/60 dark:bg-offgray-300/[0.04] hover:bg-offgray-50 dark:hover:bg-offgray-800/60 text-sm text-black dark:text-offgray-50 flex items-center justify-center [box-shadow:hsl(218,_5%,_50%,_0.1)_0_-2px_0_0_inset] dark:[box-shadow:hsl(218,_5%,_70%,_0.08)_0_-2px_0_0_inset]"
            >
              Learn about Delta
            </Link>
            <button
              type="button"
              onClick={() => onDownload("Delta")}
              className="zed-btn h-9 px-3.5 sm:pl-3.5 sm:pr-1.5 rounded-sm border border-offgray-200/80 dark:border-offgray-700/70 bg-white/60 dark:bg-offgray-300/[0.04] hover:bg-offgray-50 dark:hover:bg-offgray-800/60 text-sm text-black dark:text-offgray-50 flex items-center justify-center gap-2 cursor-pointer [box-shadow:hsl(218,_5%,_50%,_0.1)_0_-2px_0_0_inset] dark:[box-shadow:hsl(218,_5%,_70%,_0.08)_0_-2px_0_0_inset]"
            >
              <span>Download Delta</span>
              <kbd className="hidden sm:flex h-5 min-w-5 px-1 rounded-xs items-center justify-center font-mono text-[.6875rem] text-offgray-600 dark:text-offgray-200 border border-gray-500/20 dark:border-offgray-400/15 bg-gray-50/60 dark:bg-cream-900/20">
                D
              </kbd>
            </button>
          </div>
        </div>

        {/* MOBILE: Native 60fps Horizontal Scroll-Snap Carousel (exact zed.dev!) */}
        <div className="lg:hidden px-4 pb-6 pt-1">
          <MobileSnapCarousel
            items={mobileSlides}
            activeId={activeId}
            onSelect={handleSelect}
          />
        </div>

        {/* DESKTOP: Zero-shift Accordion Left + Crossfading Preview Right */}
        <div className="hidden lg:grid lg:grid-cols-[400px_1fr] xl:grid-cols-[430px_1fr] border-t border-offgray-200/70 dark:border-offgray-800/70">
          <div className="flex flex-col divide-y divide-offgray-200/70 dark:divide-offgray-800/70 border-r border-offgray-200/70 dark:border-offgray-800/70">
            {DELTA_ITEMS.map((item) => {
              const isOpen = item.id === activeId;
              return (
                <div key={item.id} className="flex flex-col">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isOpen}
                    onClick={() => setActiveId(item.id)}
                    className={`w-full text-left px-8 lg:px-10 transition-colors duration-200 ${
                      isOpen
                        ? "pt-7 pb-6 cursor-default"
                        : "py-4 hover:bg-offgray-50/60 dark:hover:bg-white/[0.02] cursor-pointer"
                    }`}
                  >
                    {isOpen ? (
                      <div className="space-y-3 animate-accordion-in">
                        <h3 className="font-plex-serif text-[19px] sm:text-[20px] font-normal text-black dark:text-white leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-[13.5px] sm:text-[14px] text-offgray-600 dark:text-offgray-300 leading-relaxed">
                          {item.description}
                        </p>
                        <Link
                          to={
                            item.id === "share"
                              ? "/delta"
                              : item.id === "deltadb"
                                ? "/deltadb"
                                : item.id === "review"
                                  ? "/docs/deltadb"
                                  : "/cli"
                          }
                          className="inline-flex items-center gap-1 text-[13.5px] text-accent-blue dark:text-blue-300 hover:underline"
                        >
                          Learn More
                          <ChevronRight className="size-3.5" />
                        </Link>
                      </div>
                    ) : (
                      <div className="flex items-center gap-3">
                        <span className="text-[14px] text-offgray-600 dark:text-offgray-200">
                          {item.title}
                        </span>
                        <Plus className="size-3.5 text-offgray-400 shrink-0" />
                      </div>
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          <DesktopDeltaPanel activeId={activeId} />
        </div>

        {/* Bottom 3 Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-offgray-200/70 dark:border-offgray-800/70 divide-y md:divide-y-0 md:divide-x divide-offgray-200/70 dark:divide-offgray-800/70">
          {[
            { title: "Delta Desktop", desc: "Build and review agent work with your team in the native desktop app." },
            { title: "Delta CLI", desc: "Keep your workflow and bring Delta to your terminal." },
            { title: "DeltaDB", desc: "A replicated database that keeps code and conversations together in a causal history." },
          ].map((card) => (
            <div
              key={card.title}
              className="px-5 py-5 sm:px-7 sm:py-6 hover:bg-offgray-50/40 dark:hover:bg-white/[0.015] transition-colors"
            >
              <h3 className="font-plex-serif text-[17px] font-normal text-black dark:text-white mb-1.5">
                {card.title}
              </h3>
              <p className="text-[13px] text-offgray-600 dark:text-offgray-300 leading-relaxed">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SectionFrame>
  );
}
