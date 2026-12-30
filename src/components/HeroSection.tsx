import React, { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Plus,
  Columns2,
  Maximize2,
  Search,
  Sparkles,
  MousePointer2,
  Settings,
  Ellipsis,
  ChevronDown,
  ChevronRight,
  Folder,
  FolderOpen,
  GitBranch,
  GitFork,
  CircleDot,
  Play,
  Bug,
  Terminal,
  ListTree,
  Users,
  PanelLeft,
  Bot,
  Undo2,
  Merge,
  Share,
  PanelRight,
  Bell,
  Inbox,
  Send,
  MessageSquare,
  BookOpen,
  Sparkles as SparkleIcon,
} from "lucide-react";
import { SectionFrame } from "./SectionFrame";
import { CTA_DELTA_LOGO, CTA_ZED_LOGO, RawSvg } from "./SvgAssets";
import { HERO_ZED_CODE_HTML } from "../data/extractedAssets";
import { useHeroEntrance } from "../hooks/useZedHooks";
import { SITE_CONFIG } from "../config/siteConfig";

function TrafficLights() {
  return (
    <div className="group flex items-center gap-1.5 px-2">
      <div className="size-2.5 flex-shrink-0 rounded-full" style={{ background: "rgb(255, 92, 87)" }} />
      <div className="size-2.5 flex-shrink-0 rounded-full" style={{ background: "rgb(255, 187, 46)" }} />
      <div className="size-2.5 flex-shrink-0 rounded-full" style={{ background: "rgb(56, 193, 73)" }} />
    </div>
  );
}

function ZedIdeWindow({ interactiveNotify }: { interactiveNotify: (msg: string) => void }) {
  const [activeFile, setActiveFile] = useState<"sum_tree.rs" | "coffee.ts">("sum_tree.rs");
  const [selectedGitFile, setSelectedGitFile] = useState("coffee.ts");
  const [commitMsg, setCommitMsg] = useState("");
  const [staged, setStaged] = useState(false);

  return (
    <div
      id="hero-zed-shell"
      className="theme-preview font-plex-sans size-full flex-1 flex min-w-0 overflow-hidden bg-(--background) text-(--text) select-none"
    >
      <div className="flex size-full min-w-0 flex-col">
        {/* Title bar */}
        <div className="h-[26px] flex shrink-0 items-center border-b border-(--border) bg-(--title_bar-background)">
          <TrafficLights />
          <div className="flex items-center text-[11px]">
            <button
              type="button"
              onClick={() => interactiveNotify("Project: zed")}
              className="px-1 py-px rounded hover:bg-(--ghost_element-hover) text-(--text)"
            >
              zed
            </button>
            <button
              type="button"
              onClick={() => interactiveNotify("Git branch: main")}
              className="px-1 py-px rounded hover:bg-(--ghost_element-hover) text-(--text-muted) flex items-center gap-1"
            >
              <GitBranch className="size-3" />
              main
            </button>
            <span className="text-[10px] text-(--text-muted) opacity-30">/</span>
            <button
              type="button"
              className="px-1 py-px rounded hover:bg-(--ghost_element-hover) text-(--text-muted) flex items-center gap-1"
            >
              <GitFork className="size-3" />
              main
            </button>
          </div>
          <div className="mr-2 ml-auto flex items-center">
            <img
              alt="Zed Avatar"
              src="/media/zed-identicon.png"
              className="size-4 rounded-full bg-transparent"
            />
          </div>
        </div>

        {/* Main editor + Git panel (always flex inside scaled canvas so mobile shows full IDE!) */}
        <div className="flex min-w-0 grow overflow-hidden">
          {/* Editor Pane */}
          <div className="flex min-h-0 flex-1 flex-col bg-(--editor-background) min-w-0">
            {/* Tab bar */}
            <div className="h-[28px] flex shrink-0">
              <div className="flex items-center gap-1 border-r border-b border-(--border) bg-(--tab-inactive_background) px-1">
                <button
                  type="button"
                  aria-label="Go back"
                  className="size-5 inline-flex items-center justify-center rounded hover:bg-(--ghost_element-hover) text-(--icon)"
                >
                  <ArrowLeft className="size-3" />
                </button>
                <button
                  type="button"
                  aria-label="Go forward"
                  className="size-5 inline-flex items-center justify-center rounded hover:bg-(--ghost_element-hover) text-(--icon)"
                >
                  <ArrowRight className="size-3" />
                </button>
              </div>

              <div className="flex divide-x divide-(--border) border-r border-(--border)">
                <div
                  onClick={() => setActiveFile("sum_tree.rs")}
                  className={`group relative flex h-full items-center justify-between px-5 text-xs text-nowrap cursor-pointer border-b border-(--border) ${
                    activeFile === "sum_tree.rs"
                      ? "border-b-transparent! bg-(--tab-active_background) text-(--text)"
                      : "bg-(--tab-inactive_background) text-(--text-muted)"
                  }`}
                >
                  <p>sum_tree.rs</p>
                </div>
              </div>

              <div className="flex grow border-b border-(--border) bg-(--tab-inactive_background)" />

              <div className="ml-auto flex items-center gap-0.5 border-b border-(--border) bg-(--tab-inactive_background) px-0.5">
                {[Plus, Columns2, Maximize2].map((Icon, i) => (
                  <button
                    key={i}
                    type="button"
                    className="size-5 inline-flex items-center justify-center rounded hover:bg-(--ghost_element-hover) text-(--icon)"
                  >
                    <Icon className="size-3" />
                  </button>
                ))}
              </div>
            </div>

            {/* Breadcrumb / Subheader */}
            <div className="border-b border-(--border-variant) bg-(--editor-background) pr-1 pl-2 shrink-0">
              <div className="flex h-[30px] items-center justify-between gap-2">
                <span className="font-code truncate text-[11.5px] text-(--text-muted)">
                  {activeFile === "sum_tree.rs"
                    ? "crates/sum_tree/src/sum_tree.rs"
                    : "src/services/coffee.ts"}
                </span>
                <div className="flex items-center gap-0.5">
                  {[Search, Sparkles, MousePointer2, Settings].map((Icon, i) => (
                    <button
                      key={i}
                      type="button"
                      className="size-5 inline-flex items-center justify-center rounded hover:bg-(--ghost_element-hover) text-(--icon-muted)"
                    >
                      <Icon className="size-3" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Code Viewport */}
            <div className="flex-1 min-h-0 overflow-hidden relative bg-(--editor-background)">
              {activeFile === "sum_tree.rs" ? (
                <pre className="m-0 mt-1 h-full overflow-hidden font-code text-[11.5px] leading-5">
                  <code
                    className="font-code mt-1 flex flex-col text-xs select-text caret-(--players-0-cursor) selection:bg-(--players-0-selection)"
                    dangerouslySetInnerHTML={{ __html: HERO_ZED_CODE_HTML }}
                  />
                </pre>
              ) : (
                <pre className="m-0 p-2 font-code text-[11.5px] leading-5 text-(--editor-foreground)">
                  <code>{`import { sleep } from "../utils/sleep";
import { extract, grind } from "./espresso";
import type { Order } from "./types";

const MAX_SHOTS = 4;

export async function brew(order: Order) {
  const shots = order.size === "large" ? 2 : 1;
  const shots = Math.min(order.shots ?? 2, MAX_SHOTS);
  await grind(order.beans);
  await sleep(30_000);
  await extract(shots);
  return { ...order, shots, readyAt: Date.now() };
}`}</code>
                </pre>
              )}
            </div>
          </div>

          {/* Right Git Panel (visible at all viewports inside scaled canvas!) */}
          <div className="flex w-[186px] shrink-0 border-l border-(--border) bg-(--panel-background) flex-col overflow-hidden">
            <div className="flex items-center justify-between px-2 pt-1.5 pb-1">
              <p className="text-[10px] text-(--text-muted) font-medium">
                {staged ? "0 Changes" : "9 Changes"}
              </p>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  className="size-5 inline-flex items-center justify-center rounded hover:bg-(--ghost_element-hover) text-(--icon-muted)"
                >
                  <Ellipsis className="size-3" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setStaged(!staged);
                    interactiveNotify(staged ? "Unstaged all changes" : "Staged all 9 changes");
                  }}
                  className="text-[10.5px] px-1.5 py-0.5 rounded bg-(--background) border border-(--border) shadow-xs hover:bg-(--element-hover) text-(--text)"
                >
                  {staged ? "Unstage All" : "Stage All"}
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-hidden px-1.5 text-[11px]">
              <p className="text-[9.5px] text-(--text-muted) mb-0.5">Tracked</p>
              <div className="flex items-center gap-1 text-(--text-muted) py-0.5 pl-1">
                <FolderOpen className="size-3 shrink-0" />
                <span>src</span>
              </div>
              <div className="flex items-center gap-1 text-(--text-muted) py-0.5 pl-3">
                <FolderOpen className="size-3 shrink-0" />
                <span>services</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedGitFile("coffee.ts");
                  setActiveFile("coffee.ts");
                }}
                className={`w-full flex items-center gap-1 py-0.5 pl-5 pr-1 rounded-xs text-left ${
                  selectedGitFile === "coffee.ts"
                    ? "bg-(--element-selected) text-(--text)"
                    : "text-(--text-muted) hover:bg-(--ghost_element-hover)"
                }`}
              >
                <span className="text-(--modified) text-[9px]">□</span>
                <span className="truncate">coffee.ts</span>
              </button>
              <div className="flex items-center gap-1 text-(--text-muted) py-0.5 pl-3">
                <Folder className="size-3 shrink-0" />
                <span>utils</span>
              </div>
              {["monday.ts", "sleep.ts"].map((f) => (
                <div key={f} className="flex items-center gap-1 py-0.5 pl-6 text-(--text-muted)">
                  <span className="text-(--deleted) text-[9px]">□</span>
                  <span className="truncate">{f}</span>
                </div>
              ))}

              <p className="text-[9.5px] text-(--text-muted) mt-1.5 mb-0.5">Untracked</p>
              <div className="flex items-center gap-1 text-(--text-muted) py-0.5 pl-2">
                <Folder className="size-3 shrink-0" />
                <span>src/utils</span>
              </div>
              {["excuses.ts", "meeting-survival.ts"].map((f) => (
                <div key={f} className="flex items-center gap-1 py-0.5 pl-4 text-(--text-muted)">
                  <span className="text-(--created) text-[9px]">+</span>
                  <span className="truncate">{f}</span>
                </div>
              ))}
            </div>

            {/* Git Commit Box */}
            <div className="border-t border-(--border) p-1.5 flex flex-col gap-1.5 bg-(--panel-background)">
              <div className="flex items-center justify-between gap-1 rounded border border-(--border) bg-(--elevated_surface-background) px-1.5 py-1 text-[10px]">
                <span className="truncate text-(--text-muted)">{SITE_CONFIG.gitRemoteHost}/</span>
                <span className="truncate text-(--text) font-medium">more-coffee</span>
                <button
                  type="button"
                  onClick={() => interactiveNotify("Fetched origin/more-coffee")}
                  className="ml-auto inline-flex items-center gap-0.5 px-1 py-0.5 rounded bg-(--background) border border-(--border) text-[9.5px] hover:bg-(--element-hover)"
                >
                  <GitBranch className="size-2.5" />
                  Fetch
                </button>
              </div>

              <div className="relative rounded border border-(--border) bg-(--editor-background) p-1.5 h-[62px] flex flex-col justify-between">
                <textarea
                  aria-label="Commit message"
                  value={commitMsg}
                  onChange={(e) => setCommitMsg(e.target.value)}
                  placeholder="Enter commit message"
                  className="w-full h-full resize-none bg-transparent text-[10px] text-(--text) placeholder:text-(--text-placeholder) outline-none font-plex-sans leading-snug"
                />
              </div>

              <div className="flex items-center justify-between gap-1">
                <button
                  type="button"
                  className="size-5 inline-flex items-center justify-center rounded hover:bg-(--ghost_element-hover) text-(--icon-muted)"
                >
                  <Ellipsis className="size-3" />
                </button>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    className="size-5 inline-flex items-center justify-center rounded hover:bg-(--ghost_element-hover) text-(--text-accent)"
                  >
                    <Users className="size-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => interactiveNotify(`Committed: "${commitMsg || "Tracked changes"}"`)}
                    className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-(--background) border border-(--border) text-[10px] text-(--text) hover:bg-(--element-hover)"
                  >
                    Commit Tracked
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1 border-t border-(--border-variant) text-[9.5px] text-(--text-muted)">
                <span className="inline-flex items-center gap-1 truncate">
                  <Undo2 className="size-2.5 shrink-0" />
                  <span className="truncate">Fixed the thing that broke the thing</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Status Bar */}
        <div className="h-[24px] shrink-0 flex items-center justify-between border-t border-(--border) bg-(--status_bar-background) px-1.5 text-[10.5px] text-(--text-muted)">
          <div className="flex items-center gap-1.5">
            {[PanelLeft, Bot, Search, CircleDot].map((Icon, i) => (
              <span key={i} className="inline-flex items-center justify-center size-4">
                <Icon className="size-3" />
              </span>
            ))}
            <span className="inline-flex items-center gap-0.5 text-(--text)">
              <span className="text-(--error)">⊗</span>1
              <span className="text-(--warning)">△</span>5
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-(--text)">Rust</span>
            <GitBranch className="size-2.5" />
            {[Play, Bug, Terminal, ListTree, Users, GitBranch].map((Icon, i) => (
              <span key={i} className="inline-flex items-center justify-center size-4">
                <Icon className="size-3" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function DeltaIdeWindow({ interactiveNotify }: { interactiveNotify: (msg: string) => void }) {
  const [selectedThread, setSelectedThread] = useState("Cache SumTree node summaries");

  const sidebarThreads = [
    { title: "Cache SumTree node summaries", nested: false, active: true },
    { title: "Investigate cache invalidation", nested: true },
    { title: "Trace summary propagation paths", nested: true },
    { title: "Check cursor invalidation callers", nested: true },
    { title: "Fix IME candidate window positioning", nested: false },
    { title: "Add scroll wheel phase events on macOS", nested: false },
    { title: "Simplify Entity subscription cleanup", nested: false },
    { title: "Reproduce stale text after window resize", nested: false },
  ];

  return (
    <div
      data-app-theme="delta"
      className="theme-preview font-plex-sans size-full flex-1 flex min-w-0 overflow-hidden bg-(--background) text-(--text) select-none"
    >
      <div className="flex size-full min-w-0 flex-col">
        {/* Titlebar */}
        <div className="h-[26px] flex shrink-0 items-center justify-between border-b border-(--border) bg-(--title_bar-background) px-2">
          <div className="flex items-center gap-2 min-w-0">
            <TrafficLights />
            <div className="flex items-center gap-1.5 text-(--icon-muted)">
              {[PanelLeft, Search, Bell, Inbox].map((Icon, i) => (
                <Icon key={i} className="size-3" />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-1.5 min-w-0">
            <span className="text-[11px] font-medium text-(--text) truncate">
              {selectedThread}
            </span>
            {/* Collaborator avatars with colored presence underlines (exact zed.dev!) */}
            <div className="flex items-center gap-1">
              {[
                { src: "/img/avatars/nathan.jpg", bar: "#e06c75" },
                { src: "/img/avatars/max.png", bar: "#61afef" },
                { src: "/img/avatars/antonio.jpg", bar: "#e5c07b" },
              ].map((a, i) => (
                <span key={i} className="inline-flex flex-col items-center gap-[1px]">
                  <img
                    src={a.src}
                    alt=""
                    className="size-3.5 rounded-full object-cover"
                  />
                  <span
                    className="w-3 h-[1.5px] rounded-full"
                    style={{ backgroundColor: a.bar }}
                  />
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-[10px] text-(--text-muted) shrink-0">
            <button
              type="button"
              onClick={() => interactiveNotify("Merged thread changes into delta/main")}
              className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-(--ghost_element-hover) text-(--text)"
            >
              <Merge className="size-2.5" />
              Merge
            </button>
            <button
              type="button"
              onClick={() => interactiveNotify("Share link copied to clipboard")}
              className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-(--ghost_element-hover) text-(--text)"
            >
              <Share className="size-2.5" />
              Share
            </button>
            <PanelRight className="size-3 text-(--icon-muted)" />
          </div>
        </div>

        {/* Main Body */}
        <div className="flex min-w-0 grow overflow-hidden">
          {/* Left Sidebar */}
          <div className="w-[180px] shrink-0 border-r border-(--border) bg-(--panel-background) flex flex-col justify-between overflow-hidden">
            <div className="overflow-hidden py-1.5 px-1 text-[10.5px]">
              <div className="px-1.5 pb-1 text-[9.5px] text-(--text-muted) flex items-center justify-between">
                <span>Zed</span>
                <span className="opacity-50">⌄</span>
              </div>
              <div className="flex items-center gap-1 px-1.5 py-1 rounded hover:bg-(--ghost_element-hover) text-(--text-muted)">
                <BookOpen className="size-3" />
                <span>Overview</span>
              </div>

              <p className="px-1.5 pt-2 pb-0.5 text-[9.5px] text-(--text-muted)">Pinned</p>
              {[
                { title: "Trace dropped keystrokes in GPUI", ping: false },
                { title: "Review element cache invalidation", ping: true },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-center gap-1 px-1.5 py-1 text-(--text-muted) truncate"
                >
                  <ChevronRight className="size-2.5 shrink-0 opacity-50" />
                  <span className="truncate">{item.title}</span>
                  {item.ping && (
                    <span className="relative ml-auto flex size-2 shrink-0">
                      <span className="absolute inline-flex size-full rounded-full bg-(--text-accent) animate-delta-ping opacity-40" />
                      <span className="relative inline-flex size-1.5 rounded-full bg-(--text-accent) m-auto" />
                    </span>
                  )}
                </div>
              ))}

              <p className="px-1.5 pt-2 pb-0.5 text-[9.5px] text-(--text-muted)">Projects</p>
              {["zed", "gpui"].map((p) => (
                <div key={p} className="flex items-center gap-1 px-1.5 py-0.5 text-(--text-muted)">
                  <Folder className="size-2.5 shrink-0" />
                  <span>{p}</span>
                </div>
              ))}

              <div className="mt-0.5 space-y-0.5">
                {sidebarThreads.map((th) => (
                  <button
                    key={th.title}
                    type="button"
                    onClick={() => setSelectedThread(th.title)}
                    className={`w-full flex items-center gap-1 py-0.5 text-left rounded-xs truncate ${
                      th.nested ? "pl-4 pr-1" : "px-1.5"
                    } ${
                      th.title === selectedThread
                        ? "bg-(--element-selected) text-(--text)"
                        : "text-(--text-muted) hover:bg-(--ghost_element-hover)"
                    }`}
                  >
                    <span className="opacity-50 text-[9px]">{th.nested ? "└" : "▸"}</span>
                    <span className="truncate">{th.title}</span>
                  </button>
                ))}
              </div>

              <p className="px-1.5 pt-2 pb-0.5 text-[9.5px] text-(--text-muted)">Threads</p>
              {[
                "Summarize feedback on my PR",
                "Find a small rendering issue to fix",
                "Explain retained mode rendering",
                "Compare Metal frame capture",
                "Draft release notes for accessibility",
              ].map((t) => (
                <div key={t} className="px-1.5 py-0.5 text-(--text-muted) truncate opacity-80">
                  {t}
                </div>
              ))}
            </div>

            <div className="h-[24px] shrink-0 border-t border-(--border) px-1.5 flex items-center gap-1 text-[10px]">
              <img
                src="/img/avatars/nathan.jpg"
                alt="nathansobo"
                className="size-3.5 rounded-full object-cover"
              />
              <span className="truncate text-(--text)">nathansobo</span>
              <ChevronDown className="size-2.5 ml-auto text-(--text-muted)" />
            </div>
          </div>

          {/* Right Thread Conversation */}
          <div className="flex-1 min-w-0 flex flex-col bg-(--editor-background)">
            <div className="flex-1 overflow-hidden px-3.5 py-3 space-y-2.5 text-[11px] leading-[1.45]">
              <p className="text-(--text-muted)">
                let&apos;s back that claim with data before we merge — add a criterion benchmark
                that seeks randomly through a tree of a million items.
              </p>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-[10px] text-(--text-muted)">
                  <span className="font-mono font-bold text-[9px]">A\</span>
                  <span>Thought 2 times, read 1 file</span>
                </div>
                <div className="ml-4 rounded border border-(--border) bg-(--panel-background) px-2 py-1 font-mono text-[10px] text-(--text-muted)">
                  cargo bench -p sum_tree -- seek
                </div>
                <p className="pl-4 text-(--text-muted)">
                  Benchmarked on a tree of one million items: random seeks went from 41.2µs to
                  3.4µs (12x), and seek-after-push lands at 5.1µs — the spine invalidation only
                  forces one recompute per level. Criterion configs and the raw numbers are in
                  benches/seek.rs.
                </p>
              </div>

              <div className="flex items-start gap-2">
                <div className="flex -space-x-1 mt-0.5 shrink-0">
                  <img src="/img/avatars/nathan.jpg" alt="" className="size-4 rounded-full ring-1 ring-(--background) object-cover" />
                  <img src="/img/avatars/max.png" alt="" className="size-4 rounded-full ring-1 ring-(--background) object-cover" />
                </div>
                <p className="text-(--text)">
                  nice numbers. before we merge, extract SummaryCache into its own module and
                  re-export it from lib.rs — rope is going to want the same trick for chunk
                  summaries.
                </p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-[10px] text-(--text-muted)">
                  <span className="font-mono font-bold text-[9px]">A\</span>
                  <span>Thought 1 time, ran 1 search</span>
                </div>
                <p className="pl-4 text-(--text-muted)">
                  Extracted — SummaryCache lives in summary_cache.rs now and lib.rs re-exports it,
                  so rope can depend on it without reaching into sum_tree&apos;s internals. No
                  behavior change; the test suite is green.
                </p>
              </div>

              <div className="flex items-start gap-2">
                <img
                  src="/img/avatars/antonio.jpg"
                  alt=""
                  className="size-4 rounded-full mt-0.5 shrink-0 object-cover"
                />
                <p className="text-(--text-muted)">
                  what&apos;s the per-node memory overhead of the cache? we have trees with tens of
                  millions of nodes in large buffers.
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-start gap-1.5 text-[10.5px] text-(--text-muted)">
                  <span className="font-mono font-bold text-[9px] mt-0.5">A\</span>
                  <p>
                    56 bytes per internal node on 64-bit targets: a usize generation plus
                    Option&lt;S&gt; where the niche fits in the summary&apos;s padding for our
                    summary types. Leaves carry nothing. For a 10M-node tree that&apos;s ~160MB in
                    internal nodes — but internal nodes are only ~1/32 of the total at our
                    branching factor, so in practice it&apos;s{" "}
                    <span className="underline text-(--text-accent)">
                      closer to 5MB per 10M items
                    </span>
                    .
                  </p>
                </div>

                <div className="flex items-start gap-2">
                  <img src="/img/avatars/max.png" alt="" className="size-4 rounded-full mt-0.5 shrink-0 object-cover" />
                  <div className="flex-1 space-y-1">
                    <div className="text-[10px] text-(--text-muted) flex items-center gap-1">
                      <MessageSquare className="size-2.5" />
                      <span>1 comment</span>
                    </div>
                    <div className="rounded border border-(--border) bg-(--panel-background) p-2 space-y-1.5">
                      <div className="rounded bg-(--element-background) px-2 py-0.5 text-[10px] text-(--text)">
                        closer to 5MB per 10M items
                      </div>
                      <div className="text-[10.5px] text-(--text-muted)">
                        Can we link the benchmark for this estimate?
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Composer Bar */}
            <div className="h-[24px] shrink-0 border-t border-(--border) bg-(--status_bar-background) px-2 flex items-center justify-between text-[9.5px] text-(--text-muted)">
              <div className="flex items-center gap-1.5">
                <span>delta</span>
                <span>main</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-0.5 text-(--text)">
                  <SparkleIcon className="size-2.5 text-(--text-accent)" />
                  High
                </span>
                <span>Fable 5</span>
                <span className="inline-flex items-center justify-center size-4 rounded bg-(--element-background) text-(--text)">
                  <Send className="size-2.5" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HeroSection({ onDownload }: { onDownload: (product: "Zed" | "Delta") => void }) {
  const { headlineVisible, mockupsVisible, cardsVisible } = useHeroEntrance();
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 2400);
  };

  return (
    <SectionFrame
      minHeightClass="min-h-fit"
      bottomNodes={true}
      topLeftRuler={true}
    >
      <div className="relative isolate overflow-clip size-full pt-12 pb-8 flex flex-col items-center justify-center gap-12 lg:gap-[80px] bg-linear-to-b from-blue-100/10 dark:from-offgray-700/5 via-transparent to-transparent">
        {/* Headline with side horizontal rules + vertical ticks (exact zed.dev) */}
        <div
          className="w-full flex items-center justify-center gap-4 sm:gap-6"
          style={{
            opacity: headlineVisible ? 1 : 0,
            transform: headlineVisible ? "translateY(0px)" : "translateY(-14px)",
            transition: "opacity 1.2s cubic-bezier(0.16, 1, 0.3, 1), transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          <span className="relative hidden lg:block border-t border-offgray-100 dark:border-offgray-800 h-px w-full shrink-0 after:absolute after:bg-offgray-100 dark:after:bg-offgray-800 after:-translate-y-1/2 after:right-0 after:h-6 after:w-px" />
          <h1 className="font-plex-serif text-balance scroll-mt-24 h0 high-contrast-text text-center italic lg:shrink-0">
            Tools for building software together
          </h1>
          <span className="relative hidden lg:block border-t border-offgray-100 dark:border-offgray-800 h-px w-full shrink-0 after:absolute after:bg-offgray-100 dark:after:bg-offgray-800 after:-translate-y-1/2 after:left-0 after:h-6 after:w-px" />
        </div>

        {/* Two Side-by-Side Product Windows + Footer Cards (exact zed.dev 80px desktop gap -> exact 520px cards at y=240!) */}
        <div
          className="relative isolate w-full overflow-hidden flex flex-col gap-5 sm:gap-6 px-4 sm:px-6 lg:flex-row lg:items-start lg:gap-20 lg:px-0 lg:py-0"
          style={{
            opacity: mockupsVisible ? 1 : 0,
            transform: mockupsVisible ? "translateY(0px) scale(1)" : "translateY(14px) scale(0.99)",
            transition: "opacity 1.4s cubic-bezier(0.16, 1, 0.3, 1), transform 1.4s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          {/* LEFT CARD: ZED */}
          <div className="flex w-full lg:w-1/2 flex-col">
            <div className="flex size-full flex-col overflow-hidden rounded-sm border border-black/15 dark:border-offgray-800/80 divide-y divide-black/15 dark:divide-offgray-800/80 shadow-lg lg:shadow-2xl shadow-offgray-500/20 dark:shadow-black/50">
              {/* Zed IDE Viewport (exact 280px mobile / 380px sm / 6:5 lg matching zed.dev!) */}
              <div className="relative overflow-hidden h-[280px] sm:h-[380px] lg:h-auto lg:aspect-[6/5]">
                <div className="absolute top-0 left-0 h-[calc(100%/var(--s))] w-[calc(100%/var(--s))] origin-top-left [--s:0.52] sm:[--s:0.55] lg:[--s:0.58] xl:[--s:0.62] scale-(--s)">
                  <ZedIdeWindow interactiveNotify={notify} />
                </div>
              </div>

              {/* Zed Footer Card (exact 133px mobile / 74px desktop height!) */}
              <div
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 sm:gap-4 p-4 sm:px-4 sm:py-3.5 sm:h-[74px] bg-[#f5f4f3]/90 dark:bg-[#17191d]/95 transition-opacity duration-700"
                style={{ opacity: cardsVisible ? 1 : 0 }}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="relative shrink-0 size-12 sm:size-[54px] rounded-[12px] p-[3px] bg-white dark:bg-[#24272d] border border-black/10 dark:border-white/10 shadow-sm">
                    <div className="relative isolate flex size-full items-center justify-center rounded-[9px] bg-[#15161a] border border-white/10 overflow-hidden">
                      <RawSvg spec={CTA_ZED_LOGO} className="size-7 sm:size-8" />
                    </div>
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-baseline gap-2 flex-nowrap whitespace-nowrap">
                      <span className="font-plex-serif text-[19px] sm:text-[21px] font-normal text-black dark:text-white leading-tight">
                        Zed
                      </span>
                      <span className="text-offgray-300 dark:text-offgray-700 text-xs">——</span>
                      <span className="font-code italic text-[13px] sm:text-[14px] text-offgray-400">
                        Est 2021
                      </span>
                    </div>
                    <p className="text-[13px] sm:text-[14px] text-offgray-600 dark:text-offgray-300 leading-snug mt-0.5 sm:whitespace-nowrap">
                      The world&apos;s fastest IDE. Open source.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onDownload("Zed")}
                  className="zed-btn w-full sm:w-fit shrink-0 h-9 px-3 rounded-sm border border-blue-500/25 dark:border-blue-300/20 bg-blue-500/8 dark:bg-blue-400/12 hover:bg-blue-500/14 dark:hover:bg-blue-400/18 text-blue-900 dark:text-blue-100 text-sm flex items-center justify-center gap-2 [box-shadow:hsl(219,_80%,_45%,_0.12)_0_-2px_0_0_inset] dark:[box-shadow:hsl(219,_80%,_70%,_0.1)_0_-2px_0_0_inset] hover:[box-shadow:none]"
                >
                  <span>Download</span>
                  <kbd className="hidden sm:flex h-5 min-w-5 px-1 rounded-xs items-center justify-center font-mono text-[.6875rem] border border-blue-500/20 dark:border-blue-300/20 bg-blue-500/10 dark:bg-blue-300/10">
                    Z
                  </kbd>
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT CARD: DELTA */}
          <div className="flex w-full lg:w-1/2 flex-col">
            <div className="flex size-full flex-col overflow-hidden rounded-sm border border-black/15 dark:border-offgray-800/80 divide-y divide-black/15 dark:divide-offgray-800/80 shadow-lg lg:shadow-2xl shadow-offgray-500/20 dark:shadow-black/50">
              {/* Delta IDE Viewport (exact 280px mobile / 380px sm / 6:5 lg matching zed.dev!) */}
              <div className="relative overflow-hidden h-[280px] sm:h-[380px] lg:h-auto lg:aspect-[6/5]">
                <div className="absolute top-0 left-0 h-[calc(100%/var(--s))] w-[calc(100%/var(--s))] origin-top-left [--s:0.52] sm:[--s:0.55] lg:[--s:0.58] xl:[--s:0.62] scale-(--s)">
                  <DeltaIdeWindow interactiveNotify={notify} />
                </div>
              </div>

              {/* Delta Footer Card (exact 133px mobile / 74px desktop height!) */}
              <div
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 sm:gap-4 p-4 sm:px-4 sm:py-3.5 sm:h-[74px] bg-[#f5f4f3]/90 dark:bg-[#17191d]/95 transition-opacity duration-700"
                style={{ opacity: cardsVisible ? 1 : 0 }}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="relative shrink-0 size-12 sm:size-[54px] rounded-[12px] p-[3px] bg-white dark:bg-[#24272d] border border-black/10 dark:border-white/10 shadow-sm">
                    <div className="relative isolate flex size-full items-center justify-center rounded-[9px] bg-delta-500/85 dark:bg-delta-500/35 border border-delta-400/60 dark:border-delta-300/25 overflow-hidden">
                      <RawSvg spec={CTA_DELTA_LOGO} className="size-7 sm:size-8" />
                    </div>
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-baseline gap-2 flex-nowrap whitespace-nowrap">
                      <span className="font-plex-serif text-[19px] sm:text-[21px] font-normal text-black dark:text-white leading-tight">
                        Delta
                      </span>
                      <span className="text-offgray-300 dark:text-offgray-700 text-xs">——</span>
                      <span className="font-code italic text-[13px] sm:text-[14px] text-offgray-400">
                        Est 2026
                      </span>
                    </div>
                    <p className="text-[13px] sm:text-[14px] text-offgray-600 dark:text-offgray-300 leading-snug mt-0.5 sm:whitespace-nowrap">
                      A code forge built for agents.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onDownload("Delta")}
                  className="zed-btn w-full sm:w-fit shrink-0 h-9 px-3 rounded-sm border border-delta-500/25 dark:border-delta-300/20 bg-delta-500/8 dark:bg-delta-400/12 hover:bg-delta-500/14 dark:hover:bg-delta-400/18 text-delta-900 dark:text-delta-100 text-sm flex items-center justify-center gap-2 [box-shadow:hsl(8,_66%,_45%,_0.12)_0_-2px_0_0_inset] dark:[box-shadow:hsl(8,_66%,_70%,_0.1)_0_-2px_0_0_inset] hover:[box-shadow:none]"
                >
                  <span>Download</span>
                  <kbd className="hidden sm:flex h-5 min-w-5 px-1 rounded-xs items-center justify-center font-mono text-[.6875rem] border border-delta-500/20 dark:border-delta-300/20 bg-delta-500/10 dark:bg-delta-300/10">
                    D
                  </kbd>
                </button>
              </div>
            </div>
          </div>
        </div>

        {toast && (
          <div className="fixed bottom-5 right-5 z-[250] px-3 py-2 rounded-sm border border-offgray-200 dark:border-offgray-800 bg-white/95 dark:bg-offgray-1000/95 backdrop-blur-md text-xs font-code text-black dark:text-white shadow-lg animate-fade-in">
            {toast}
          </div>
        )}
      </div>
    </SectionFrame>
  );
}
