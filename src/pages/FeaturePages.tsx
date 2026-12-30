import React, { useState } from "react";
import {
  ChevronDown,
  Sparkles,
  Palette,
  ArrowRight,
  Play,
  Check,
  Search,
} from "lucide-react";
import { PageHero, PageBand, CodeBlock, PageCtaStrip } from "../components/PageShell";
import { SectionFrame } from "../components/SectionFrame";
import { FeatureLayout, MockScreenshot } from "./RealLayouts";
import { ZedSquareIcon, CTA_ZED_LOGO, RawSvg } from "../components/SvgAssets";
import { Link } from "../router";
import { FAQ_ENTRIES } from "../data/sitePagesData";
import { SITE_CONFIG } from "../config/siteConfig";

/* ==================== /themes (INTERACTIVE THEME BUILDER) ==================== */
const THEME_PRESETS = [
  { name: "Delta Dark", bg: "#131519", panel: "#191c20", border: "#30343a", text: "#dee0e2", keyword: "#b477cf", fn: "#73ade9", string: "#a1c181", number: "#dfc184", comment: "#5d636f", accent: "#74ade8" },
  { name: "Delta Light", bg: "#f7f7f4", panel: "#eceeea", border: "#ced1cb", text: "#242529", keyword: "#a449ab", fn: "#5b79e3", string: "#649f57", number: "#ad6e25", comment: "#a2a3a7", accent: "#5c78e2" },
  { name: "Tokyo Night", bg: "#1a1b26", panel: "#16161e", border: "#292e42", text: "#c0caf5", keyword: "#bb9af7", fn: "#7aa2f7", string: "#9ece6a", number: "#ff9e64", comment: "#565f89", accent: "#7dcfff" },
  { name: "Catppuccin Mocha", bg: "#1e1e2e", panel: "#181825", border: "#313244", text: "#cdd6f4", keyword: "#cba6f7", fn: "#89b4fa", string: "#a6e3a1", number: "#fab387", comment: "#6c7086", accent: "#89dceb" },
  { name: "Nord Frost", bg: "#2e3440", panel: "#272c36", border: "#434c5e", text: "#eceff4", keyword: "#81a1c1", fn: "#88c0d0", string: "#a3be8c", number: "#ebcb8b", comment: "#616e88", accent: "#88c0d0" },
];

export function ThemeBuilderPage() {
  const [preset, setPreset] = useState(THEME_PRESETS[0]);

  const themeJson = JSON.stringify(
    {
      name: preset.name,
      author: "Theme Builder",
      themes: [
        {
          name: preset.name,
          appearance: preset.bg.startsWith("#f") ? "light" : "dark",
          style: {
            "editor.background": preset.bg,
            "panel.background": preset.panel,
            border: preset.border,
            "editor.foreground": preset.text,
            syntax: {
              keyword: { color: preset.keyword },
              function: { color: preset.fn },
              string: { color: preset.string },
              number: { color: preset.number },
              comment: { color: preset.comment },
            },
          },
        },
      ],
    },
    null,
    2
  );

  return (
    <>
      <PageHero
        title={<span className="text-[#8cb4ff]">Theme Builder</span> as unknown as string}
        subtitle="Design your Zed theme live — pick a palette or customize syntax tokens and export JSON."
        align="center"
      />
      <PageBand className="p-5 sm:p-8 lg:p-10 space-y-6">
        <div className="flex flex-wrap gap-2">
          {THEME_PRESETS.map((p) => (
            <button
              key={p.name}
              type="button"
              onClick={() => setPreset(p)}
              className={`h-8 px-3 rounded-sm border text-[12.5px] inline-flex items-center gap-2 transition-colors ${
                preset.name === p.name
                  ? "border-blue-500/50 bg-blue-500/12 text-black dark:text-white"
                  : "border-offgray-200 dark:border-offgray-800 text-offgray-600 dark:text-offgray-300"
              }`}
            >
              <span className="size-3 rounded-full border border-white/20" style={{ backgroundColor: p.bg }} />
              {p.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div
            className="rounded-sm border overflow-hidden shadow-xl font-code text-[12px] leading-6"
            style={{ backgroundColor: preset.bg, borderColor: preset.border, color: preset.text }}
          >
            <div
              className="px-4 py-2 border-b text-[11px] flex items-center justify-between"
              style={{ backgroundColor: preset.panel, borderColor: preset.border }}
            >
              <span>sum_tree.rs — {preset.name}</span>
              <span style={{ color: preset.accent }}>Rust · LSP Ready</span>
            </div>
            <pre className="m-0 p-4 overflow-x-auto">
              <code>
                <span style={{ color: preset.comment }}>{"// GPU-accelerated B+ tree summary cache\n"}</span>
                <span style={{ color: preset.keyword }}>pub struct</span>{" "}
                <span style={{ color: preset.fn }}>SummaryCache</span>&lt;S&gt; {"{\n"}
                {"    "}generation: <span style={{ color: preset.fn }}>usize</span>,{"\n"}
                {"    "}cached: <span style={{ color: preset.fn }}>Option</span>&lt;S&gt;,{"\n"}
                {"}\n\n"}
                <span style={{ color: preset.keyword }}>const</span> MAX_BRANCH ={" "}
                <span style={{ color: preset.number }}>32</span>;{"\n"}
                <span style={{ color: preset.keyword }}>const</span> ENGINE ={" "}
                <span style={{ color: preset.string }}>&quot;gpui-metal-120hz&quot;</span>;
              </code>
            </pre>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 rounded-sm border border-offgray-200/80 dark:border-offgray-800 bg-white/40 dark:bg-[#121418]">
              {(
                [
                  ["bg", "Editor BG"],
                  ["panel", "Panel BG"],
                  ["border", "Border"],
                  ["text", "Foreground"],
                  ["keyword", "Keyword"],
                  ["fn", "Function"],
                  ["string", "String"],
                  ["number", "Number"],
                  ["comment", "Comment"],
                  ["accent", "Accent"],
                ] as const
              ).map(([key, label]) => (
                <label
                  key={key}
                  className="flex items-center justify-between gap-2 p-2 rounded-xs border border-offgray-200/70 dark:border-offgray-800 text-[12px]"
                >
                  <span className="text-offgray-600 dark:text-offgray-300">{label}</span>
                  <input
                    type="color"
                    value={preset[key]}
                    onChange={(e) => setPreset((cur) => ({ ...cur, [key]: e.target.value }))}
                    className="size-6 rounded-xs cursor-pointer bg-transparent border-0"
                  />
                </label>
              ))}
            </div>
            <CodeBlock label="Generated Zed Theme JSON" language="json" code={themeJson} />
          </div>
        </div>
      </PageBand>
    </>
  );
}

/* ==================== /compare (EXACT zed.dev/compare 2-col Zed × Rival cards!) ==================== */
export function ComparePage() {
  const comparisons = [
    {
      rival: "Sublime Text",
      mark: "S",
      desc: "Sublime Text set the bar for performance. Zed raises it without sacrificing modern features.",
    },
    {
      rival: "VS Code",
      mark: "VS",
      desc: "VS Code won by being good enough for everyone. Zed wins by being excellent for developers who refuse to compromise on speed.",
    },
    {
      rival: "IntelliJ IDEA",
      mark: "IJ",
      desc: "IntelliJ offers the deepest Java and Kotlin tooling available. Zed trades that depth for instant performance across any language.",
    },
    {
      rival: "Cursor",
      mark: "⬡",
      desc: "Two AI-powered editors, two philosophies: Cursor extends VS Code around AI, while Zed pairs first-class agentic coding with native speed, collaboration, and control.",
    },
    {
      rival: "PyCharm",
      mark: "PC",
      desc: "PyCharm excels at heavy Python environments. Zed delivers sub-millisecond rendering and fast LSP + DAP debugging with a fraction of the RAM.",
    },
    {
      rival: "Neovim",
      mark: "NV",
      desc: "Neovim gives you ultimate terminal hackability. Zed gives you first-class Vim & Helix modes out of the box with zero-config LSP and multiplayer.",
    },
  ];

  return (
    <>
      <PageHero
        badge="EDITOR COMPARISONS"
        title={<span className="text-[#8cb4ff]">Zed vs. Every Editor</span> as unknown as string}
        subtitle="Honest, up-to-date comparisons of Zed against the editors developers use most. No marketing fluff — just trade-offs."
        align="center"
      />
      <PageBand className="p-5 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-[960px] mx-auto">
          {comparisons.map((c) => (
            <Link
              key={c.rival}
              to="/download"
              className="group rounded-sm border border-offgray-200/80 dark:border-offgray-800 bg-white/40 dark:bg-[#121418] hover:border-blue-400/50 transition-all overflow-hidden flex flex-col"
            >
              <div className="h-28 flex items-center justify-center gap-5 border-b border-offgray-200/70 dark:border-offgray-800/80 bg-offgray-50/30 dark:bg-[#15181e]/60">
                <ZedSquareIcon className="size-9 text-offgray-400 group-hover:text-white transition-colors" />
                <span className="text-offgray-500 text-sm">×</span>
                <span className="font-plex-serif text-[30px] font-light text-offgray-300 group-hover:text-blue-300 transition-colors">
                  {c.mark}
                </span>
              </div>
              <div className="p-5 space-y-1.5 flex-1">
                <h3 className="font-plex-serif text-[19px] text-black dark:text-white group-hover:text-blue-300 transition-colors">
                  Zed vs. {c.rival}
                </h3>
                <p className="text-[13px] text-offgray-600 dark:text-offgray-400 leading-relaxed">
                  {c.desc}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </PageBand>
    </>
  );
}

/* ==================== /agent-metrics (EXACT zed.dev/agent-metrics!) ==================== */
const METRICS_BAR_DATA = [
  { agent: "GitHub Copilot", p50: "31.9s", width: "32%", sessions: "148K" },
  { agent: "Cursor", p50: "38.4s", width: "40%", sessions: "112K" },
  { agent: "Claude Agent", p50: "44.2s", width: "48%", sessions: "320K" },
  { agent: "Codex CLI", p50: "51.6s", width: "56%", sessions: "99K" },
  { agent: "Zed Agent", p50: "36.1s", width: "37%", sessions: "285K" },
];

export function AgentMetricsPage() {
  const [groupBy, setGroupBy] = useState<"Agent" | "Model">("Agent");
  const [range, setRange] = useState<"Last 30 days" | "Last 90 days">("Last 30 days");

  return (
    <>
      <PageHero
        badge="AGENT METRICS"
        title={<span className="text-[#8cb4ff]">Which AI coding agent is fastest?</span> as unknown as string}
        subtitle="Turn times and usage for 15 AI coding agents, from 6.5M+ turns in Zed. Updated weekly."
        align="center"
      />

      <PageBand className="p-6 sm:p-8 lg:p-10 space-y-6">
        <div className="max-w-[960px] mx-auto space-y-6">
          <div className="space-y-3">
            <p className="font-code text-[11px] text-offgray-400">
              Last updated: December 14th, 2026
            </p>
            <h2 className="font-plex-serif text-[26px] font-light text-black dark:text-white">
              Key Findings
            </h2>
            <ul className="space-y-2 text-[14px] text-offgray-600 dark:text-offgray-300 list-disc pl-5">
              <li>
                GitHub Copilot had the fastest median turn time among the 10 most-used agents, at{" "}
                <strong className="text-black dark:text-white font-normal">31.9 seconds</strong>.
              </li>
              <li>
                External agents accounted for 58% of sessions, led by Claude Agent (320K) and Codex
                CLI (99K).
              </li>
              <li>
                <span className="text-blue-400">Local models</span> ranked fifth among models used
                with Zed Agent, with 21K sessions.
              </li>
            </ul>
          </div>

          {/* Interactive Filter Toolbar (exact zed.dev/agent-metrics!) */}
          <div className="flex flex-wrap items-center gap-2 pt-2 font-code text-[11.5px]">
            <button
              type="button"
              onClick={() => setGroupBy(groupBy === "Agent" ? "Model" : "Agent")}
              className="px-3 py-1.5 rounded-sm border border-offgray-200 dark:border-offgray-700 bg-white/60 dark:bg-[#14171d] text-offgray-700 dark:text-offgray-200"
            >
              Group by <span className="text-blue-400 ml-1">{groupBy}</span>
            </button>
            <span className="px-3 py-1.5 rounded-sm border border-offgray-200 dark:border-offgray-800 text-offgray-400">
              Agents <span className="text-black dark:text-white ml-1">10 selected</span>
            </span>
            <button
              type="button"
              onClick={() => setRange(range === "Last 30 days" ? "Last 90 days" : "Last 30 days")}
              className="px-3 py-1.5 rounded-sm border border-offgray-200 dark:border-offgray-700 bg-white/60 dark:bg-[#14171d] text-offgray-700 dark:text-offgray-200"
            >
              Range <span className="text-blue-400 ml-1">{range}</span>
            </button>
            <span className="px-3 py-1.5 rounded-sm border border-offgray-200 dark:border-offgray-800 text-offgray-400">
              Sort by <span className="text-black dark:text-white ml-1">Sessions</span>
            </span>
          </div>

          {/* Fastest AI Coding Agents Bar Visualization */}
          <div className="rounded-sm border border-offgray-200/80 dark:border-offgray-800 bg-white/40 dark:bg-[#121418] p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="font-plex-serif text-[24px] font-light text-black dark:text-white">
                  Fastest AI Coding Agents by Turn Time
                </h3>
                <p className="text-[13px] text-offgray-400 mt-1">
                  Median (p50) turn time for the selected agents over the {range.toLowerCase()},
                  fastest first.
                </p>
              </div>
              <Link
                to="/docs/ai-agents"
                className="zed-btn h-8 px-3 rounded-sm border border-offgray-200 dark:border-offgray-700 text-[12px] text-offgray-300 inline-flex items-center gap-1"
              >
                Explore Full Methodology <ArrowRight className="size-3" />
              </Link>
            </div>

            <div className="space-y-3.5 pt-2">
              {METRICS_BAR_DATA.map((row) => (
                <div key={row.agent} className="space-y-1">
                  <div className="flex items-center justify-between text-[12.5px] font-code">
                    <span className="text-black dark:text-white">{row.agent}</span>
                    <span className="text-offgray-400">
                      p50: <span className="text-blue-400">{row.p50}</span> · {row.sessions} sessions
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-xs bg-offgray-200/60 dark:bg-[#1c2028] overflow-hidden">
                    <div
                      className="h-full rounded-xs bg-gradient-to-r from-blue-600 to-sky-400 transition-all duration-500"
                      style={{ width: row.width }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </PageBand>
    </>
  );
}

/* ==================== /languages (EXACT zed.dev/languages!) ==================== */
const LSP_LANGUAGES = [
  "Ansible", "Astro", "Bash", "Biome", "C", "C#", "C++", "Clojure", "CSS", "Dart",
  "Deno", "Dockerfile", "Elixir", "Elm", "Emmet", "Erlang", "Gleam", "Go", "GraphQL",
  "Haskell", "HTML", "Java", "JavaScript", "JSON", "Julia", "Kotlin", "LaTeX", "Lua",
  "Markdown", "Nix", "OCaml", "Odin", "PHP", "Prisma", "Proto", "Python", "R", "Ruby",
  "Rust", "Scala", "SCSS", "SQL", "Svelte", "Swift", "Terraform", "TOML", "TSX",
  "TypeScript", "Typst", "Vue", "XML", "YAML", "Zig",
];

export function LanguagesPage({ onDownload }: { onDownload: (p: "Zed" | "Delta") => void }) {
  const [q, setQ] = useState("");
  const filtered = LSP_LANGUAGES.filter((l) => l.toLowerCase().includes(q.toLowerCase()));

  return (
    <>
      <PageHero
        title={<span className="text-[#8cb4ff]">Languages in Zed</span> as unknown as string}
        subtitle="Explore officially supported and community-maintained languages."
        align="center"
      />
      <PageBand className="p-5 sm:p-8 lg:p-10 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-plex-serif text-[23px] text-black dark:text-white">
              Language Server Support
            </h2>
            <p className="font-code text-[11px] uppercase tracking-wider text-offgray-400 mt-1">
              {LSP_LANGUAGES.length} LANGUAGES
            </p>
            <p className="text-[13.5px] text-offgray-500 dark:text-offgray-400 mt-1">
              Languages with built-in or extension-provided LSP support.
            </p>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="size-3.5 text-offgray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Filter languages..."
              className="w-full h-9 pl-9 pr-3 rounded-sm border border-offgray-200 dark:border-offgray-800 bg-white dark:bg-[#101216] text-[13px] text-black dark:text-white outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
          {filtered.map((lang) => (
            <Link
              key={lang}
              to="/extensions"
              className="px-3.5 py-2.5 rounded-sm border border-offgray-200/80 dark:border-offgray-800 bg-white/40 dark:bg-[#121418] hover:border-blue-400/50 text-[13px] text-black dark:text-offgray-100 hover:text-blue-400 transition-colors text-center truncate"
            >
              {lang}
            </Link>
          ))}
        </div>
      </PageBand>
      <PageCtaStrip onDownload={onDownload} />
    </>
  );
}

/* ==================== /debugger, /git, /remote-development, /windows (EXACT FeatureLayout!) ==================== */
export function ZedFeaturePage({
  kind,
}: {
  kind: "debugger" | "git" | "remote" | "windows";
}) {
  const configs = {
    debugger: {
      title: "The Debugger",
      subtitle: "It's finally here: Native support for debugging across multiple programming languages, out now in Zed.",
      blogHref: "/blog",
      sections: [
        {
          heading: "Thoughtfully integrated into Zed",
          sub: "From the seamless setup experience to the minimal UI, every part of Zed's debugger has been meticulously crafted.",
          blocks: [
            {
              title: "Zero Setup",
              desc: "Get debugging in seconds, not hours, with minimal setup and full flexibility when you want it.",
            },
            {
              title: "Consistent debugging across multiple languages",
              desc: "Built on the Debug Adapter Protocol (DAP) with native support for Rust, Go, Python, TypeScript, C, and C++.",
            },
          ],
        },
      ],
    },
    git: {
      title: "Native Git Support",
      subtitle: "First-class support for staging, committing, pulling, pushing, viewing diffs, and more. All natively built into Zed.",
      blogHref: "/blog",
      sections: [
        {
          heading: "The fundamentals of Git, now in Zed",
          sub: "Tightly integrated into the Zed experience with zero Electron overhead.",
          blocks: [
            {
              title: "An elegant Git GUI implementation",
              desc: "Stage individual lines or entire hunks, view inline blame, switch branches, and commit without touching the mouse.",
            },
            {
              title: "Project-wide Diff Multibuffer",
              desc: "Review every modified file across your working tree in one unified, keyboard-navigable multibuffer.",
            },
          ],
        },
      ],
    },
    remote: {
      title: "Remote Development",
      subtitle: "Open a project on any machine you can SSH into, while utilizing the remote server's power for computing.",
      blogHref: "/blog",
      sections: [
        {
          heading: "Code at the speed of thought, even while remote",
          sub: "With remote development, your machine only runs the Zed UI while language servers, terminals, and builds run natively on the remote host.",
          blocks: [
            {
              title: "Local Zed",
              desc: "120fps GPU-accelerated rendering stays completely local so typing and scrolling never wait on network round-trips.",
            },
            {
              title: "Zed Remote Server",
              desc: "Zero-config headless remote daemon automatically installs over SSH with full Dev Container and port forwarding support.",
            },
          ],
        },
      ],
    },
    windows: {
      title: "Zed for Windows",
      subtitle: "It's here—fast, native, and ready for your team.",
      blogHref: "/blog",
      sections: [
        {
          heading: "Built from Scratch",
          sub: "So over-engineered, Zed on Windows is more native than Microsoft's own editor.",
          blocks: [
            {
              title: "DirectWrite & DirectX 11 Rendering",
              desc: "Custom GPUI Direct3D 11 backend and DirectWrite glyph rasterization built from the ground up for Windows 11.",
            },
            {
              title: "Direct Integration with WSL",
              desc: "Open Linux repositories inside WSL2 with native remote LSP forwarding and ConPTY terminal support.",
            },
          ],
        },
      ],
    },
  }[kind];

  return (
    <FeatureLayout
      title={configs.title}
      subtitle={configs.subtitle}
      blogHref={configs.blogHref}
      media={<MockScreenshot seed={kind} />}
      sections={configs.sections}
    />
  );
}

/* ==================== /migrate, /faq, /status, /community, /support, /education, /user-stories, /agentic-engineering, /press, /events, /recaps ==================== */
export function MigratePage() {
  return (
    <>
      <PageHero
        badge="MIGRATE"
        title={<span className="text-[#8cb4ff]">Migrate from VS Code or Cursor</span> as unknown as string}
        subtitle="Bring your keybindings, themes, extensions, and language server settings with you automatically."
        align="center"
      />
      <PageBand className="p-5 sm:p-8 lg:p-10 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            { step: "01", title: "Import Settings & Keymap", desc: "Switch to built-in VS Code, JetBrains, or Sublime keymaps in one click." },
            { step: "02", title: "Auto-Install Language Extensions", desc: "Open any repo and Zed automatically detects and installs matching LSP + Tree-sitter extensions." },
            { step: "03", title: "Connect Your Agents via ACP", desc: "Bring Claude Code, Codex, or local models directly into Zed's Agent Panel and Delta." },
          ].map((s) => (
            <div key={s.step} className="p-6 rounded-sm border border-offgray-200/80 dark:border-offgray-800 bg-white/40 dark:bg-[#121418] space-y-2">
              <span className="font-code text-[11px] text-blue-400">STEP {s.step}</span>
              <h3 className="font-plex-serif text-[19px] text-black dark:text-white">{s.title}</h3>
              <p className="text-[13.5px] text-offgray-600 dark:text-offgray-300 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
        <CodeBlock
          label="VS Code Keymap (~/.config/zed/settings.json)"
          code={`{\n  "base_keymap": "VSCode",\n  "theme": "Delta Dark",\n  "vim_mode": true\n}`}
        />
      </PageBand>
    </>
  );
}

export function JobsPage({ onOpenSignUp }: { onOpenSignUp: () => void }) {
  return (
    <PageHero
      badge="CAREERS"
      title="Join the Zed Team"
      subtitle="Explore open roles on our Jobs page."
      actions={
        <button
          type="button"
          onClick={onOpenSignUp}
          className="zed-btn h-9 px-4 rounded-sm bg-blue-600 text-white text-sm"
        >
          Get in touch
        </button>
      }
    />
  );
}

export function FaqPage() {
  const [activeTopic, setActiveTopic] = useState<string>("All");
  const [openId, setOpenId] = useState<string | null>(FAQ_ENTRIES[0].id);
  const topics = ["All", "Pricing", "Delta", "Platforms", "Editing", "AI & Agents", "Privacy"];

  const visible =
    activeTopic === "All" ? FAQ_ENTRIES : FAQ_ENTRIES.filter((f) => f.category === activeTopic);

  return (
    <SectionFrame minHeightClass="min-h-fit" bottomNodes={true}>
      <div className="grid grid-cols-1 lg:grid-cols-[225px_1fr] min-h-[720px]">
        <aside className="border-b lg:border-b-0 lg:border-r border-offgray-200/70 dark:border-offgray-800/70 p-5 space-y-1">
          <p className="font-code text-[10.5px] uppercase tracking-[0.14em] text-offgray-400 px-3 pb-2">
            FAQ TOPICS
          </p>
          {topics.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setActiveTopic(t)}
              className={`w-full text-left px-3 py-1.5 rounded-xs text-[13.5px] transition-colors ${
                activeTopic === t
                  ? "bg-blue-600/20 text-blue-300 font-medium"
                  : "text-offgray-500 dark:text-offgray-300 hover:bg-offgray-100 dark:hover:bg-white/5"
              }`}
            >
              {t}
            </button>
          ))}
        </aside>

        <div className="p-6 sm:p-10 lg:p-12 space-y-6 max-w-3xl">
          <h1 className="font-plex-serif text-[36px] font-light text-[#8cb4ff]">
            Frequently Asked Questions
          </h1>
          <div className="divide-y divide-offgray-200/70 dark:divide-offgray-800/70 border-y border-offgray-200/70 dark:border-offgray-800/70">
            {visible.map((item) => {
              const open = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => setOpenId(open ? null : item.id)}
                    className="w-full py-4 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="font-plex-serif text-[18px] text-black dark:text-white">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`size-4 text-offgray-400 shrink-0 transition-transform ${
                        open ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {open && (
                    <p className="pb-4 text-[14px] text-offgray-600 dark:text-offgray-300 leading-relaxed animate-accordion-in">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </SectionFrame>
  );
}

export function StatusPage() {
  const services = [
    { name: "Zed Collaboration & Channels", uptime: "99.98%", latency: "24 ms" },
    { name: "DeltaDB Replicated Graph", uptime: "99.99%", latency: "18 ms" },
    { name: "Delta Cloud Runners (US / EU)", uptime: "99.95%", latency: "41 ms" },
    { name: "Extension Registry & CDN", uptime: "100.0%", latency: "12 ms" },
    { name: "Release Auto-Updater", uptime: "99.99%", latency: "19 ms" },
  ];
  return (
    <>
      <PageHero
        badge="SYSTEM STATUS"
        title={<span className="text-[#8cb4ff]">All systems operational</span> as unknown as string}
        subtitle="Live uptime and latency metrics across Zed collaboration servers, DeltaDB, and Cloud Runners."
        align="center"
      />
      <PageBand className="p-5 sm:p-8 lg:p-10">
        <div className="divide-y divide-offgray-200/70 dark:divide-offgray-800/70 rounded-sm border border-offgray-200/80 dark:border-offgray-800 bg-white/40 dark:bg-[#121418] max-w-3xl mx-auto">
          {services.map((s) => (
            <div key={s.name} className="p-4 sm:px-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-[14.5px] text-black dark:text-white">{s.name}</p>
                <p className="font-code text-[11.5px] text-offgray-400 mt-0.5">
                  90-day uptime: {s.uptime} · p50 latency: {s.latency}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xs border border-green-500/30 bg-green-500/10 text-green-500 font-code text-[11.5px]">
                <span className="size-2 rounded-full bg-green-500" />
                Operational
              </span>
            </div>
          ))}
        </div>
      </PageBand>
    </>
  );
}

export function EducationPage({ onOpenSignUp }: { onOpenSignUp: () => void }) {
  return (
    <>
      <PageHero
        title={<span className="text-[#8cb4ff]">Zed for Students</span> as unknown as string}
        subtitle="AI credits and unlimited edit predictions. Free for one year."
        align="center"
        actions={
          <button
            type="button"
            onClick={onOpenSignUp}
            className="zed-btn h-9 px-5 rounded-sm bg-blue-600 hover:bg-blue-500 text-white text-sm"
          >
            Apply Right Now
          </button>
        }
      />
      <PageBand className="p-5 sm:p-8 lg:p-10 space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="font-plex-serif text-[26px] font-light text-black dark:text-white">
            Built for how students work
          </h2>
          <p className="text-[14px] text-offgray-600 dark:text-offgray-300 leading-relaxed">
            Group projects, study sessions, pair programming practice, hackathon sprints — Zed
            brings native multiplayer collaboration and AI right into your editor.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            { title: "Free Pro AI Credits", desc: "Monthly hosted agent credits and unlimited Zeta edit predictions for verified students." },
            { title: "Live Pair Programming", desc: "Share workspaces and voice channels with classmates without laggy screen sharing." },
            { title: "Zed Campus Ambassadors", desc: "Host hackathons and workshops on your campus with direct support from Zed Industries." },
          ].map((c) => (
            <div key={c.title} className="p-6 rounded-sm border border-offgray-200/80 dark:border-offgray-800 bg-white/40 dark:bg-[#121418] space-y-2">
              <h3 className="font-plex-serif text-[19px] text-black dark:text-white">{c.title}</h3>
              <p className="text-[13.5px] text-offgray-600 dark:text-offgray-300 leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </PageBand>
    </>
  );
}

export function GenericContentPage({
  pageKey,
  onDownload,
  onOpenSignUp,
}: {
  pageKey:
    | "community"
    | "events"
    | "press"
    | "support"
    | "user-stories"
    | "agentic-engineering"
    | "recaps";
  onDownload: (p: "Zed" | "Delta") => void;
  onOpenSignUp: () => void;
}) {
  const pages = {
    community: {
      badge: "COMMUNITY",
      title: "Welcome to the Zed Community",
      subtitle: "Get help, become a contributor, and meet other users building Zed in the open.",
      cards: [
        { title: "Built In The Open", desc: "We believe the only way to build the world's best editor is alongside our users." },
        { title: "Good First Issues", desc: "Curated Rust, GPUI, and extension issues ready for your first pull request." },
        { title: "Upcoming Events", desc: "Weekly office hours, contributor streams, and local meetups worldwide." },
      ],
    },
    events: {
      badge: "EVENTS",
      title: "Meet the Zed team",
      subtitle: "Conferences, live Agentic Engineering workshops, and community hackathons.",
      cards: [
        { title: "Systems Conf · San Francisco", desc: "Live deep dive on GPUI 120Hz GPU rendering and DeltaDB CRDTs — Jan 2027." },
        { title: "Delta Agents Hackathon · Remote", desc: "Build custom ACP agents and compete on real-world benchmarks — Feb 2027." },
        { title: "Rust Developer Summit · Berlin", desc: "Hands-on workshop: Writing GPU-accelerated desktop apps in GPUI — Mar 2027." },
      ],
    },
    press: {
      badge: "PRESS & MEDIA",
      title: "Press & Media",
      subtitle: "See all podcasts, interviews, and talks featuring Zed in the wild.",
      cards: [
        { title: "Why IDEs Won't Die in the Age of AI Coding", desc: "Sequoia Capital Podcast · Dec 02, 2025" },
        { title: "Building the Agent Client Protocol", desc: "GDG Berlin · Nov 19, 2025" },
        { title: "Why Aren't We GUI Yet?", desc: "RustConf Keynote · Oct 14, 2025" },
      ],
    },
    support: {
      badge: "SUPPORT",
      title: "Support",
      subtitle: "If you're having trouble with Zed, reach out through the right channel below.",
      cards: [
        { title: "Billing and Sales", desc: "Sales inquiries & subscription support — include your GitHub username for fast verification." },
        { title: "Security", desc: "Responsible disclosure and enterprise security questionnaires." },
        { title: "Editor and Open Source Support", desc: "Troubleshooting guides, docs, and community discussions." },
      ],
    },
    "user-stories": {
      badge: "USER STORIES",
      title: "Meet Zed's Users",
      subtitle: "We're proud to have users from the most demanding product teams & companies daily driving Zed.",
      cards: [
        { title: "Linear", desc: "Engineering teams rely on Zed for sub-millisecond responsiveness across massive TypeScript monorepos." },
        { title: "Vercel", desc: "Fast native editing paired with instant remote Linux workspaces and Vim/Helix ergonomics." },
        { title: "Cloudflare", desc: "Systems engineers run Rust, Workers, and remote debugging workflows natively inside Zed." },
      ],
    },
    "agentic-engineering": {
      badge: "AGENTIC ENGINEERING",
      title: "Leverage, not magic",
      subtitle: "Practical application of AI to create quality software — between hype and skepticism.",
      cards: [
        { title: "Beyond Pull Requests", desc: "Why sharing live agent conversations scales review quality better than static diffs." },
        { title: "The Agent Client Protocol", desc: "How an open JSON-RPC standard keeps developers in control of their favorite editor." },
        { title: "Causal History in DeltaDB", desc: "Making every line of generated code traceable back to human intent and benchmarks." },
      ],
    },
    recaps: {
      badge: "YEARLY RECAPS",
      title: "Yearly Recaps",
      subtitle: "A look back at everything shipped across Zed, GPUI, Tree-sitter, and Delta.",
      cards: [
        { title: "2025 Recap", desc: "52 Wednesday releases, Windows GA, Native DAP Debugger, and Delta Public Beta." },
        { title: "2024 Recap", desc: "Open-sourcing Zed, GPUI debut, Linux support, and multiplayer channels." },
        { title: "129,391 GitHub Stars", desc: "Over 3,165 contributors and 864 pull requests merged in the last month alone." },
      ],
    },
  }[pageKey];

  return (
    <>
      <PageHero
        badge={pages.badge}
        title={<span className="text-[#8cb4ff]">{pages.title}</span> as unknown as string}
        subtitle={pages.subtitle}
        align="center"
      />
      <PageBand className="p-5 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {pages.cards.map((card) => (
            <div
              key={card.title}
              className="p-6 rounded-sm border border-offgray-200/80 dark:border-offgray-800 bg-white/40 dark:bg-[#121418] space-y-2"
            >
              <h3 className="font-plex-serif text-[19px] text-black dark:text-white">{card.title}</h3>
              <p className="text-[13.5px] text-offgray-600 dark:text-offgray-300 leading-relaxed">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </PageBand>
      <PageCtaStrip onDownload={onDownload} />
    </>
  );
}
