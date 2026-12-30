import React, { useState, useCallback } from "react";
import {
  ChevronRight,
  Plus,
  ArrowLeft,
  ArrowRight,
  Search,
  Sparkles,
  MousePointer2,
  Settings,
  Columns2,
  Maximize2,
  FolderOpen,
  Folder,
  GitBranch,
  Play,
  StepForward,
  ArrowDownToLine,
  ArrowUpFromLine,
  RotateCcw,
  Power,
  CircleDot,
} from "lucide-react";
import { SectionFrame } from "./SectionFrame";
import { ZedSquareIcon } from "./SvgAssets";
import { ZED_LSP_CODE_HTML } from "../data/extractedAssets";
import { MobileSnapCarousel } from "./MobileSnapCarousel";
import { Link } from "../router";
import { SITE_CONFIG } from "../config/siteConfig";

interface ZedFeatureItem {
  id: string;
  title: string;
  description: string;
}

const ZED_ITEMS: ZedFeatureItem[] = [
  {
    id: "lsp",
    title: "Language Server Protocol",
    description: "Use your language's server for code completion, diagnostics, and navigation.",
  },
  {
    id: "git",
    title: "Native Git Support",
    description: "First-class support for staging, committing, pulling, pushing, viewing diffs, and more.",
  },
  {
    id: "debugger",
    title: "Debugger",
    description: "Built on the Debug Adapter Protocol (DAP), native support for debugging across multiple programming languages.",
  },
  {
    id: "manipulation",
    title: "Text and Line Manipulation",
    description: "Code efficiently with advanced text editing capacities.",
  },
];

const ZED_SUB_FEATURES = [
  { title: "Remote Development", desc: "The UI runs locally, the codebase on a server." },
  { title: "Multibuffer Editing", desc: "Edit multiple excerpts in one place." },
  { title: "Vim & Helix modes", desc: "First-class modal editing, text objects and all." },
  { title: "Dev Containers", desc: "Consistent development environment." },
  { title: "Syntax-aware Selections", desc: "Efficiently select syntax nodes." },
  { title: "Inlay Hints", desc: "Peek through your code." },
  { title: "Built-in REPL", desc: "Run code interactively through Jupyter kernels." },
  { title: "CLI", desc: "Use Zed from the command line." },
];

function EditorChrome({
  filename,
  breadcrumb,
  children,
}: {
  filename: string;
  breadcrumb: string;
  children: React.ReactNode;
}) {
  return (
    <div className="w-full rounded-sm border border-black/15 dark:border-offgray-800 bg-[#f7f7f4] dark:bg-[#131519] shadow-xl dark:shadow-2xl shadow-black/10 dark:shadow-black/50 overflow-hidden font-plex-sans text-[#242529] dark:text-[#acb2be]">
      {/* Tab bar */}
      <div className="h-[26px] flex items-center border-b border-[#ced1cb] dark:border-[#30343a] bg-[#e7e8e5] dark:bg-[#171a1e] text-[11px]">
        <div className="flex items-center gap-1 px-1.5 border-r border-[#ced1cb] dark:border-[#30343a] h-full text-[#58585a] dark:text-[#adb1b7]">
          <ArrowLeft className="size-3" />
          <ArrowRight className="size-3" />
        </div>
        <div className="h-full px-4 flex items-center border-r border-[#ced1cb] dark:border-[#30343a] bg-[#f7f7f4] dark:bg-[#131519] text-[#242529] dark:text-[#dee0e2] -mb-px border-b border-b-transparent">
          {filename}
        </div>
        <div className="flex-1 h-full" />
        <div className="flex items-center gap-1.5 px-2 text-[#58585a] dark:text-[#adb1b7]">
          <Plus className="size-3" />
          <Columns2 className="size-3" />
          <Maximize2 className="size-3" />
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="h-[26px] px-2.5 border-b border-[#dfe1dc] dark:border-[#25292e] flex items-center justify-between text-[11px] text-[#58585a] dark:text-[#878d96]">
        <span className="font-code truncate">{breadcrumb}</span>
        <div className="flex items-center gap-1.5">
          <Search className="size-3" />
          <Sparkles className="size-3" />
          <MousePointer2 className="size-3" />
          <Settings className="size-3" />
        </div>
      </div>

      {/* Editor body */}
      <div className="relative min-h-[225px] sm:min-h-[268px] bg-[#f7f7f4] dark:bg-[#131519] overflow-hidden">
        {children}
      </div>
    </div>
  );
}

function LspPreview() {
  const [selectedCompletion, setSelectedCompletion] = useState(0);
  const completions = [
    { name: "seek", sig: "fn(&mut self, &D, Bias) -> bool" },
    { name: "seek_forward", sig: "fn(&mut self, &D, Bias) -> ..." },
    { name: "search_forward", sig: "fn(&mut self, F)" },
    { name: "search_backward", sig: "fn(&mut self, F)" },
    { name: "slice", sig: "fn(&mut self, &D, Bias) -> SumTre..." },
  ];

  return (
    <EditorChrome filename="movement.rs" breadcrumb="crates/editor/src/movement.rs">
      <div className="relative pt-1.5 font-code text-[10px] sm:text-[11px] leading-[18px] sm:leading-[19px]">
        <pre className="m-0 overflow-x-auto no-scrollbar">
          <code
            className="font-code flex flex-col"
            style={{
              ["--syntax-keyword-color" as string]: "#b477cfff",
              ["--syntax-comment-color" as string]: "#5d636fff",
              ["--syntax-comment-doc-color" as string]: "#878e98ff",
              ["--syntax-string-color" as string]: "#a1c181ff",
              ["--syntax-type-color" as string]: "#6eb4bfff",
              ["--syntax-function-color" as string]: "#73ade9ff",
              ["--syntax-variable-color" as string]: "#acb2beff",
              ["--syntax-variable-parameter-color" as string]: "#acb2beff",
              ["--syntax-variable-special-color" as string]: "#bf956aff",
              ["--syntax-property-color" as string]: "#d07277ff",
              ["--syntax-operator-color" as string]: "#6eb4bfff",
              ["--syntax-punctuation-color" as string]: "#acb2beff",
              ["--syntax-punctuation-bracket-color" as string]: "#b2b9c6ff",
              ["--syntax-punctuation-delimiter-color" as string]: "#b2b9c6ff",
              ["--syntax-punctuation-special-color" as string]: "#b1574bff",
              ["--syntax-number-color" as string]: "#bf956aff",
              ["--syntax-constant-color" as string]: "#dfc184ff",
              ["--editor-line_number" as string]: "#4e5a5f",
            }}
            dangerouslySetInnerHTML={{ __html: ZED_LSP_CODE_HTML }}
          />
        </pre>

        {/* Floating Autocomplete Popup positioned right under line 8 cursor.se */}
        <div className="mt-1.5 sm:mt-0 sm:absolute sm:left-[84px] sm:top-[152px] z-[4] w-[248px] rounded-sm border border-[#ced1cb] dark:border-[#30343a] bg-[#f0f1ee]/95 dark:bg-[#1c2026]/95 backdrop-blur-xs shadow-xl overflow-hidden text-[10.5px]">
          <div className="max-w-full overflow-x-auto no-scrollbar">
            {completions.map((c, idx) => (
              <button
                key={c.name}
                type="button"
                onClick={() => setSelectedCompletion(idx)}
                className={`w-full flex items-center justify-between gap-2 px-2 py-[2px] text-left font-code whitespace-nowrap ${
                  idx === selectedCompletion
                    ? "bg-blue-500/15 dark:bg-[#27374f] text-[#242529] dark:text-white"
                    : "hover:bg-black/5 dark:hover:bg-white/5"
                }`}
              >
                <span className="text-[#5b79e3] dark:text-[#73ade9]">{c.name}</span>
                <span className="text-[9.5px] text-[#7e8086] dark:text-[#878d96]">{c.sig}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Floating Doc Popup */}
        <div className="hidden md:block absolute left-[338px] top-[152px] z-[4] w-[186px] rounded-sm border border-[#ced1cb] dark:border-[#30343a] bg-[#f0f1ee]/95 dark:bg-[#1c2026]/95 backdrop-blur-xs shadow-xl p-2 text-[10.5px] leading-snug font-plex-sans text-[#242529] dark:text-[#dee0e2]">
          Moves the cursor to the first item at or past target. Returns whether an item
          matched it exactly.
        </div>
      </div>
    </EditorChrome>
  );
}

function GitPreview() {
  const [stagedHunk, setStagedHunk] = useState(false);

  return (
    <div className="w-full rounded-sm border border-black/15 dark:border-offgray-800 bg-[#f7f7f4] dark:bg-[#131519] shadow-xl dark:shadow-2xl overflow-hidden font-plex-sans text-[#242529] dark:text-[#acb2be] flex">
      {/* Left Diff Editor */}
      <div className="flex-1 min-w-0 flex flex-col border-r border-[#ced1cb] dark:border-[#30343a]">
        <div className="h-[26px] flex items-center border-b border-[#ced1cb] dark:border-[#30343a] bg-[#e7e8e5] dark:bg-[#171a1e] text-[11px]">
          <div className="px-2 text-[#58585a] dark:text-[#adb1b7] flex items-center gap-1 border-r border-[#ced1cb] dark:border-[#30343a] h-full">
            <ArrowLeft className="size-3" />
            <ArrowRight className="size-3" />
          </div>
          <div className="px-4 h-full flex items-center bg-[#f7f7f4] dark:bg-[#131519] text-[#242529] dark:text-[#dee0e2] border-r border-[#ced1cb] dark:border-[#30343a]">
            coffee.ts
          </div>
          <div className="flex-1" />
          <div className="px-2 flex items-center gap-1.5 text-[#58585a] dark:text-[#adb1b7]">
            <Plus className="size-3" />
            <Columns2 className="size-3" />
            <Maximize2 className="size-3" />
          </div>
        </div>
        <div className="h-[26px] px-2.5 border-b border-[#dfe1dc] dark:border-[#25292e] flex items-center text-[10.5px] font-code text-[#58585a] dark:text-[#878d96]">
          src/services/coffee.ts
        </div>
        <div className="relative flex-1 py-2 font-code text-[10px] sm:text-[10.5px] leading-[18px] sm:leading-[19px] overflow-x-auto no-scrollbar">
          <div className="px-2.5 whitespace-pre"><span className="text-[#a449ab] dark:text-[#b477cf]">import</span> {"{ sleep }"} <span className="text-[#a449ab] dark:text-[#b477cf]">from</span> <span className="text-[#649f57] dark:text-[#a1c181]">&quot;../utils/sleep&quot;</span>;</div>
          <div className="px-2.5 whitespace-pre"><span className="text-[#a449ab] dark:text-[#b477cf]">import</span> {"{ extract, grind }"} <span className="text-[#a449ab] dark:text-[#b477cf]">from</span> <span className="text-[#649f57] dark:text-[#a1c181]">&quot;./espresso&quot;</span>;</div>
          <div className="px-2.5 whitespace-pre"><span className="text-[#a449ab] dark:text-[#b477cf]">import type</span> {"{ Order }"} <span className="text-[#a449ab] dark:text-[#b477cf]">from</span> <span className="text-[#649f57] dark:text-[#a1c181]">&quot;./types&quot;</span>;</div>
          <div className="px-2.5 whitespace-pre text-[#a2a3a7] dark:text-[#5d636f]"><span className="text-[#a449ab] dark:text-[#b477cf]">const</span> MAX_SHOTS = <span className="text-[#ad6e25] dark:text-[#bf956a]">4</span>;</div>
          <div className="px-2.5 whitespace-pre"><span className="text-[#a449ab] dark:text-[#b477cf]">export async function</span> <span className="text-[#5b79e3] dark:text-[#73ade9]">brew</span>(order: <span className="text-[#3882b7] dark:text-[#6eb4bf]">Order</span>) {"{"}</div>
          <div className="relative flex bg-[#f8e6e4] dark:bg-[#381e23]/80 pr-10">
            <span className="w-[2px] bg-[#d03a42] dark:bg-[#d07277] mr-1.5 shrink-0" />
            <span className="w-5 text-right pr-2 text-[#b4b4bb] dark:text-[#4e5a5f] select-none shrink-0">6</span>
            <span className="line-through opacity-75 whitespace-pre">  <span className="text-[#a449ab] dark:text-[#b477cf]">const</span> shots = order.size === <span className="text-[#649f57] dark:text-[#a1c181]">&quot;large&quot;</span> ? <span className="text-[#ad6e25] dark:text-[#bf956a]">2</span> : <span className="text-[#ad6e25] dark:text-[#bf956a]">1</span>;</span>
          </div>
          <div className="relative flex bg-[#e6f4ea] dark:bg-[#1f2e25]/80 pr-10">
            <span className="w-[2px] bg-[#168c28] dark:bg-[#7bd979] mr-1.5 shrink-0" />
            <span className="w-5 text-right pr-2 text-[#44454b] dark:text-[#d0d4da] select-none shrink-0">7</span>
            <span className="whitespace-pre">  <span className="text-[#a449ab] dark:text-[#b477cf]">const</span> shots = Math.<span className="text-[#5b79e3] dark:text-[#73ade9]">min</span>(order.shots ?? <span className="text-[#ad6e25] dark:text-[#bf956a]">2</span>, MAX_SHOTS);</span>
          </div>
          <div className="px-2.5 whitespace-pre">  <span className="text-[#a449ab] dark:text-[#b477cf]">await</span> <span className="text-[#5b79e3] dark:text-[#73ade9]">grind</span>(order.beans);</div>
          <div className="px-2.5 whitespace-pre">  <span className="text-[#a449ab] dark:text-[#b477cf]">await</span> <span className="text-[#5b79e3] dark:text-[#73ade9]">sleep</span>(<span className="text-[#ad6e25] dark:text-[#bf956a]">30_000</span>);</div>
          <div className="relative flex bg-[#f8e6e4] dark:bg-[#381e23]/80 pr-10">
            <span className="w-[2px] bg-[#d03a42] dark:bg-[#d07277] mr-1.5 shrink-0" />
            <span className="w-5 text-right pr-2 text-[#b4b4bb] dark:text-[#4e5a5f] select-none shrink-0">9</span>
            <span className="line-through opacity-75 whitespace-pre">  <span className="text-[#a449ab] dark:text-[#b477cf]">await</span> <span className="text-[#5b79e3] dark:text-[#73ade9]">extract</span>(shots);</span>
            <button
              type="button"
              onClick={() => setStagedHunk(!stagedHunk)}
              className="absolute right-1.5 top-0.5 px-1.5 py-0.5 rounded-xs text-[9.5px] font-plex-sans border border-[#ced1cb] dark:border-[#30343a] bg-[#f0f1ee] dark:bg-[#202328] text-[#242529] dark:text-[#dee0e2] shadow-xs hover:bg-[#e0e4de] dark:hover:bg-[#2a2f37]"
            >
              {stagedHunk ? "Unstage" : "Restore"}
            </button>
          </div>
          <div className="px-2.5 whitespace-pre">  <span className="text-[#a449ab] dark:text-[#b477cf]">return</span> {"{ ...order, shots, readyAt: Date."}<span className="text-[#5b79e3] dark:text-[#73ade9]">now</span>() {"}"};
          </div>
          <div className="px-2.5 whitespace-pre">{"}"}</div>

          <div className="hidden sm:flex items-center gap-1.5 px-3 pt-1 text-[10px] font-plex-sans text-[#58585a] dark:text-[#878d96]">
            <span>You, now • Uncommitted changes</span>
            <button
              type="button"
              onClick={() => setStagedHunk(!stagedHunk)}
              className="px-1.5 py-0.5 rounded-xs border border-[#ced1cb] dark:border-[#30343a] bg-[#f0f1ee] dark:bg-[#202328] text-[#242529] dark:text-[#dee0e2]"
            >
              {stagedHunk ? "Unstage" : "Stage"}
            </button>
          </div>
        </div>
      </div>

      {/* Right Git Panel */}
      <div className="hidden sm:flex w-[172px] shrink-0 bg-[#ecedea] dark:bg-[#191c20] flex-col text-[10.5px]">
        <div className="flex items-center justify-between px-2 py-1.5">
          <span className="text-[#58585a] dark:text-[#878d96]">9 Changes</span>
          <button
            type="button"
            onClick={() => setStagedHunk(!stagedHunk)}
            className="px-1.5 py-0.5 rounded-xs border border-[#ced1cb] dark:border-[#30343a] bg-[#f7f7f4] dark:bg-[#202328] text-[10px] text-[#242529] dark:text-[#dee0e2]"
          >
            {stagedHunk ? "Unstage All" : "Stage All"}
          </button>
        </div>
        <div className="px-2 space-y-0.5 flex-1 text-[#58585a] dark:text-[#adb1b7]">
          <div className="text-[9.5px] opacity-70">Tracked</div>
          <div className="flex items-center gap-1 pl-1"><FolderOpen className="size-3" /> src</div>
          <div className="flex items-center gap-1 pl-3"><FolderOpen className="size-3" /> services</div>
          <div className="flex items-center gap-1 pl-5 py-0.5 rounded-xs bg-[#dde0db] dark:bg-[#272c32] text-[#242529] dark:text-white">
            <span className="text-[#a48819] text-[9px]">□</span> coffee.ts
          </div>
          <div className="flex items-center gap-1 pl-3"><Folder className="size-3" /> utils</div>
          <div className="flex items-center gap-1 pl-5"><span className="text-[#d36151] text-[9px]">□</span> monday.ts</div>
          <div className="flex items-center gap-1 pl-5"><span className="text-[#d36151] text-[9px]">□</span> sleep.ts</div>
          <div className="text-[9.5px] opacity-70 pt-1.5">Untracked</div>
          <div className="flex items-center gap-1 pl-1"><Folder className="size-3" /> src/utils</div>
          <div className="flex items-center gap-1 pl-3"><span className="text-[#669f59] text-[9px]">+</span> excuses.ts</div>
          <div className="flex items-center gap-1 pl-3"><span className="text-[#669f59] text-[9px]">+</span> meeting-survival.ts</div>
        </div>
        <div className="border-t border-[#ced1cb] dark:border-[#30343a] p-1.5 space-y-1.5">
          <div className="flex items-center justify-between text-[9.5px] px-1.5 py-1 rounded-xs border border-[#ced1cb] dark:border-[#30343a] bg-[#f7f7f4] dark:bg-[#131519]">
            <span className="truncate">{SITE_CONFIG.gitRemoteHost}/more-coffee</span>
            <span className="inline-flex items-center gap-0.5"><GitBranch className="size-2.5" />Fetch</span>
          </div>
          <div className="h-12 rounded-xs border border-[#ced1cb] dark:border-[#30343a] bg-[#f7f7f4] dark:bg-[#131519] p-1.5 text-[9.5px] text-[#7e8086]">
            Enter commit message
          </div>
        </div>
      </div>
    </div>
  );
}

function DebuggerPreview() {
  const [selectedFrame, setSelectedFrame] = useState(0);

  return (
    <EditorChrome filename="pane.rs" breadcrumb="">
      <div className="font-code text-[10px] sm:text-[10.5px] leading-[17px] sm:leading-[18px]">
        {[
          { num: "402", code: "pub fn activate_item(&mut self, index: usize, cx: &mut Context<Self>) {" },
          { num: "403", code: "    let prev = self.active_item_index;" },
          { num: "404", code: "    if index >= self.items.len() {" },
          { num: "405", code: "        return;" },
          { num: "406", code: "    }" },
          { num: "407", code: "    self.active_item_index = index;", bp: true, active: true },
          { num: "408", code: "    self.update_toolbar(cx);" },
          { num: "409", code: "    cx.emit(Event::ActivateItem { prev, index });" },
          { num: "410", code: "    cx.notify();" },
          { num: "411", code: "}" },
        ].map((line) => (
          <div
            key={line.num}
            className={`flex items-center px-2 ${
              line.active
                ? "bg-[#ffaa00]/15 dark:bg-[#ffaa00]/15 text-[#242529] dark:text-white"
                : ""
            }`}
          >
            <span className="w-3 flex items-center justify-center mr-1">
              {line.bp && (
                <span className="size-2 rounded-full bg-[#d03a42] dark:bg-[#ff6b6b]" />
              )}
            </span>
            <span className="w-7 text-right pr-2.5 text-[#b4b4bb] dark:text-[#4e5a5f] select-none">
              {line.num}
            </span>
            <span className="whitespace-pre overflow-hidden text-ellipsis">{line.code}</span>
          </div>
        ))}

        {/* Debug Toolbar */}
        <div className="mt-1.5 px-2.5 py-1 border-y border-[#ced1cb] dark:border-[#30343a] bg-[#ecedea] dark:bg-[#171a1e] flex items-center justify-between text-[#58585a] dark:text-[#adb1b7]">
          <div className="flex items-center gap-2.5">
            {[Play, StepForward, ArrowDownToLine, ArrowUpFromLine, RotateCcw, Power].map((Icon, i) => (
              <Icon key={i} className="size-3 hover:text-black dark:hover:text-white cursor-pointer" />
            ))}
          </div>
          <span className="inline-flex items-center gap-1 text-[10px] font-plex-sans">
            <CircleDot className="size-2.5 text-[#d03a42]" />
            cargo test pane_tests
          </span>
        </div>

        {/* Debugger Bottom Split: Frames & Variables */}
        <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#ced1cb] dark:divide-[#30343a] text-[10px] font-plex-sans">
          <div className="p-2 space-y-1">
            <div className="flex gap-2 text-[10px] pb-1 border-b border-[#dfe1dc] dark:border-[#25292e]">
              <span className="px-1.5 py-0.5 rounded-xs bg-[#dde0db] dark:bg-[#272c32] text-[#242529] dark:text-white">Frames</span>
              <span className="px-1.5 py-0.5 text-[#58585a] dark:text-[#878d96]">Breakpoints</span>
            </div>
            {[
              { fn: "Pane::activate_item", loc: "pane.rs:407" },
              { fn: "Pane::activate_next_item", loc: "pane.rs:452" },
              { fn: "Workspace::handle_action", loc: "workspace.rs:1284" },
              { fn: "test_activate_item", loc: "pane_tests.rs:88" },
            ].map((f, idx) => (
              <button
                key={f.fn}
                type="button"
                onClick={() => setSelectedFrame(idx)}
                className={`w-full flex items-center justify-between px-1.5 py-0.5 rounded-xs text-left ${
                  idx === selectedFrame
                    ? "bg-[#dde0db] dark:bg-[#272c32] text-[#242529] dark:text-white"
                    : "text-[#58585a] dark:text-[#878d96] hover:bg-black/5 dark:hover:bg-white/5"
                }`}
              >
                <span className="truncate">{f.fn}</span>
                <span className="font-code text-[9.5px] opacity-75">{f.loc}</span>
              </button>
            ))}
          </div>

          <div className="p-2 space-y-1">
            <div className="flex gap-2 text-[10px] pb-1 border-b border-[#dfe1dc] dark:border-[#25292e]">
              <span className="px-1.5 py-0.5 text-[#58585a] dark:text-[#878d96]">Console</span>
              <span className="px-1.5 py-0.5 rounded-xs bg-[#dde0db] dark:bg-[#272c32] text-[#242529] dark:text-white">Variables</span>
            </div>
            <div className="pt-0.5 font-code text-[10px] space-y-0.5 text-[#58585a] dark:text-[#adb1b7]">
              <div className="text-[#242529] dark:text-[#dee0e2]">⌄ self &amp;mut Pane</div>
              <div className="pl-3">active_item_index: <span className="text-[#ad6e25] dark:text-[#bf956a]">{selectedFrame}</span></div>
              <div className="pl-3">items: Vec&lt;Box&lt;dyn ItemHandle&gt;&gt; [4]</div>
              <div>index: <span className="text-[#ad6e25] dark:text-[#bf956a]">3</span></div>
              <div>prev: <span className="text-[#ad6e25] dark:text-[#bf956a]">1</span></div>
            </div>
          </div>
        </div>
      </div>
    </EditorChrome>
  );
}

function ManipulationPreview() {
  return (
    <EditorChrome filename="tokens.ts" breadcrumb="src/theme/tokens.ts">
      <div className="relative py-2 font-code text-[10.5px] sm:text-[11px] leading-[18px] sm:leading-[19px]">
        {[
          `import { colors } from "./colors";`,
          `import { radii, spacing } from "./scale";`,
          ``,
          `export const tokens = {`,
          `  background: colors.neutral[50],`,
          `  surface: colors.neutral[100],`,
          `  elevated: colors.white,`,
          `  border: colors.neutral[200],`,
          `  borderFocused: colors.blue[400],`,
          `  text: colors.neutral[900],`,
          `  muted: colors.neutral[500],`,
          `  placeholder: colors.neutral[400],`,
          `  accent: colors.blue[600],`,
          `  accentHover: colors.blue[700],`,
          `  success: colors.green[600],`,
          `  warning: colors.amber[500],`,
          `  danger: colors.red[600],`,
          `};`,
        ].map((line, i) => (
          <div
            key={i}
            className="flex px-2 hover:bg-black/[0.03] dark:hover:bg-white/[0.03]"
          >
            <span className="w-7 text-right pr-3 text-[#b4b4bb] dark:text-[#4e5a5f] select-none shrink-0">
              {i + 1}
            </span>
            <span className="whitespace-pre">
              {line.includes("colors") ? (
                <>
                  {line.split("colors").map((part, pi, arr) => (
                    <React.Fragment key={pi}>
                      {part}
                      {pi < arr.length - 1 && (
                        <span className="bg-blue-500/20 dark:bg-[#29446b] text-[#1348dc] dark:text-[#90c5ff] rounded-[2px]">
                          colors
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </>
              ) : (
                line
              )}
            </span>
          </div>
        ))}

        <div className="hidden sm:flex items-center gap-1.5 absolute right-3 bottom-2.5 px-2 py-1 rounded-xs border border-[#ced1cb] dark:border-[#30343a] bg-[#f0f1ee] dark:bg-[#1c2026] text-[10.5px] font-plex-sans text-[#242529] dark:text-[#dee0e2] shadow-md">
          <span>Select All Matches</span>
          <kbd className="font-code text-[10px] opacity-75">⇧⌘L</kbd>
        </div>
      </div>
    </EditorChrome>
  );
}

const ZED_PREVIEWS: Record<string, React.ReactNode> = {
  lsp: <LspPreview />,
  git: <GitPreview />,
  debugger: <DebuggerPreview />,
  manipulation: <ManipulationPreview />,
};

function DesktopZedPanel({ activeId }: { activeId: string }) {
  return (
    <div className="relative flex items-start justify-center p-7 overflow-hidden h-[388px] bg-[#fbfbfa] dark:bg-[#141518]">
      <div className="relative z-[1] w-full max-w-[560px]">
        {ZED_ITEMS.map((item) => {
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
              {ZED_PREVIEWS[item.id]}
            </div>
          );
        })}
        {/* Invisible sizer keeping container height equal to tallest slide (zero layout jump!) */}
        <div className="invisible pointer-events-none" aria-hidden="true">
          {ZED_PREVIEWS.lsp}
        </div>
      </div>
    </div>
  );
}

export function ZedSection({ onDownload }: { onDownload: (p: "Zed" | "Delta") => void }) {
  const [activeId, setActiveId] = useState("lsp");
  const handleSelect = useCallback((id: string) => setActiveId(id), []);

  const mobileSlides = ZED_ITEMS.map((item) => ({
    id: item.id,
    title: item.title,
    description: item.description,
    preview: ZED_PREVIEWS[item.id],
  }));

  return (
    <SectionFrame minHeightClass="min-h-fit" bottomNodes={true}>
      <div id="zed-section" className="relative isolate overflow-clip size-full flex flex-col">
        {/* Header Row (exact 205px desktop height matching zed.dev!) */}
        <div className="px-5 sm:px-8 lg:p-12 py-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-6">
          <div className="space-y-2.5 max-w-xl">
            <div className="inline-flex items-center gap-1.5 font-code text-[11px] uppercase tracking-[0.14em] text-offgray-500 dark:text-offgray-400">
              <ZedSquareIcon className="size-3.5 text-offgray-600 dark:text-offgray-300" />
              <span>ZED</span>
            </div>
            <h2 className="font-plex-serif h1 high-contrast-text">Built with ultimate care</h2>
            <p className="text-[14.5px] sm:text-[15px] text-offgray-600 dark:text-offgray-300 leading-relaxed max-w-md">
              Zed is a minimal code editor crafted for speed and collaboration with humans and AI.
            </p>
          </div>

          <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
            <Link
              to="/releases"
              className="zed-btn h-9 px-3.5 rounded-sm border border-offgray-200/80 dark:border-offgray-700/70 bg-white/60 dark:bg-offgray-300/[0.04] hover:bg-offgray-50 dark:hover:bg-offgray-800/60 text-sm text-black dark:text-offgray-50 flex items-center justify-center [box-shadow:hsl(218,_5%,_50%,_0.1)_0_-2px_0_0_inset] dark:[box-shadow:hsl(218,_5%,_70%,_0.08)_0_-2px_0_0_inset]"
            >
              View Releases
            </Link>
            <button
              type="button"
              onClick={() => onDownload("Zed")}
              className="zed-btn h-9 px-3.5 sm:pl-3.5 sm:pr-1.5 rounded-sm border border-offgray-200/80 dark:border-offgray-700/70 bg-white/60 dark:bg-offgray-300/[0.04] hover:bg-offgray-50 dark:hover:bg-offgray-800/60 text-sm text-black dark:text-offgray-50 flex items-center justify-center gap-2 cursor-pointer [box-shadow:hsl(218,_5%,_50%,_0.1)_0_-2px_0_0_inset] dark:[box-shadow:hsl(218,_5%,_70%,_0.08)_0_-2px_0_0_inset]"
            >
              <span>Download Zed</span>
              <kbd className="hidden sm:flex h-5 min-w-5 px-1 rounded-xs items-center justify-center font-mono text-[.6875rem] text-offgray-600 dark:text-offgray-200 border border-gray-500/20 dark:border-offgray-400/15 bg-gray-50/60 dark:bg-cream-900/20">
                Z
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
            {ZED_ITEMS.map((item) => {
              const isOpen = item.id === activeId;
              return (
                <div key={item.id} className="flex flex-col">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isOpen}
                    onClick={() => setActiveId(item.id)}
                    className={`w-full text-left px-8 lg:px-12 transition-colors duration-200 ${
                      isOpen
                        ? "h-[253px] flex flex-col justify-center cursor-default"
                        : "h-[45px] flex items-center hover:bg-offgray-50/60 dark:hover:bg-white/[0.02] cursor-pointer"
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
                            item.id === "lsp"
                              ? "/languages"
                              : item.id === "git"
                                ? "/git"
                                : item.id === "debugger"
                                  ? "/debugger"
                                  : "/docs/configuration"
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

          <DesktopZedPanel activeId={activeId} />
        </div>

        {/* Exact zed.dev 14px diagonal-hatched divider bar between Accordion and 8-card Grid */}
        <div
          className="hidden lg:block relative h-3.5 w-full border-t border-b border-offgray-200/70 dark:border-offgray-800/70"
          aria-hidden="true"
        >
          <svg className="pointer-events-none absolute inset-0 size-full text-offgray-200/70 dark:text-offgray-400/10 py-[1px] opacity-40 dark:opacity-60">
            <defs>
              <pattern id="zed-inner-divider" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line x1="0" y1="0" x2="0" y2="4" stroke="currentColor" strokeWidth="1.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#zed-inner-divider)" />
          </svg>
        </div>

        {/* 8-Card Feature Grid: clickable cards routing to dedicated feature pages */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-offgray-200/70 dark:border-offgray-800/70">
          {ZED_SUB_FEATURES.map((feat, idx) => (
            <Link
              key={feat.title}
              to={
                idx === 0
                  ? "/remote-development"
                  : idx === 1
                    ? "/docs/getting-started"
                    : idx === 2
                      ? "/docs/configuration"
                      : idx === 3
                        ? "/remote-development"
                        : idx === 4
                          ? "/languages"
                          : idx === 5
                            ? "/languages"
                            : idx === 6
                              ? "/docs/languages"
                              : "/cli"
              }
              className={`block px-5 py-4 sm:p-5 lg:px-6 lg:h-[114px] lg:py-5 hover:bg-offgray-50/40 dark:hover:bg-white/[0.02] transition-colors border-offgray-200/70 dark:border-offgray-800/70 ${
                idx < ZED_SUB_FEATURES.length - 1 ? "border-b sm:border-b-0" : ""
              } ${idx % 2 === 0 ? "sm:border-r" : ""} ${
                idx % 4 !== 3 ? "lg:border-r" : "lg:border-r-0"
              } ${idx < 4 ? "sm:border-b" : ""} ${idx < 6 ? "sm:border-b lg:border-b-0" : ""}`}
            >
              <h3 className="font-plex-serif text-[16px] sm:text-[16.5px] font-normal text-black dark:text-white mb-1 leading-snug">
                {feat.title}
              </h3>
              <p className="text-[12.5px] sm:text-[13px] text-offgray-600 dark:text-offgray-300 leading-snug max-w-[220px]">
                {feat.desc}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </SectionFrame>
  );
}
