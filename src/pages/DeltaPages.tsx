import React, { useState } from "react";
import { Terminal, GitBranch, Play, Check, Cpu, Sparkles, ArrowRight } from "lucide-react";
import { PageHero, PageBand, CodeBlock, PageCtaStrip } from "../components/PageShell";
import { DeltaTriangleIcon } from "../components/SvgAssets";
import { Link } from "../router";

/* ==================== /delta ==================== */
export function DeltaOverviewPage({ onDownload }: { onDownload: (p: "Zed" | "Delta") => void }) {
  return (
    <>
      <PageHero
        badge="DELTA CODE FORGE"
        badgeIcon={<DeltaTriangleIcon className="size-3.5 text-delta-500" />}
        title="A code forge built for agents"
        subtitle="Stop reviewing raw snapshot diffs in the dark. Delta brings agents, teammates, benchmarks, and causal code history into one shared workspace."
        align="center"
        actions={
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => onDownload("Delta")}
              className="zed-btn h-9 px-4 rounded-sm bg-delta-600 hover:bg-delta-500 text-white text-sm inline-flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto"
            >
              Download Delta
            </button>
            <Link
              to="/deltadb"
              className="zed-btn h-9 px-4 rounded-sm border border-offgray-200/80 dark:border-offgray-700/70 bg-white/60 dark:bg-offgray-300/[0.04] hover:bg-offgray-50 dark:hover:bg-offgray-800/60 text-sm text-black dark:text-white inline-flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto [box-shadow:hsl(218,_5%,_50%,_0.1)_0_-2px_0_0_inset] dark:[box-shadow:hsl(218,_5%,_70%,_0.08)_0_-2px_0_0_inset]"
            >
              Explore DeltaDB
            </Link>
          </div>
        }
      />

      <PageBand className="p-5 sm:p-8 lg:p-10 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              title: "Shared Agent Threads",
              desc: "Invite reviewers directly into the live agent conversation. Anyone can steer, inspect tool calls, or branch the thread.",
              to: "/agentic-engineering",
            },
            {
              title: "DeltaDB Causal Graph",
              desc: "Every edit, test run, and discussion is linked permanently so Agent Blame always answers why a line exists.",
              to: "/deltadb",
            },
            {
              title: "Instant Cloud Runners",
              desc: "Move active agent threads seamlessly from your laptop to 16-core cloud microVMs and back again.",
              to: "/cli",
            },
          ].map((card) => (
            <Link
              key={card.title}
              to={card.to}
              className="group p-6 rounded-sm border border-offgray-200/80 dark:border-offgray-800 bg-white/40 dark:bg-[#14161a] hover:border-delta-400/50 transition-colors flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <h3 className="font-plex-serif text-[20px] text-black dark:text-white group-hover:text-delta-400 transition-colors">
                  {card.title}
                </h3>
                <p className="text-[13.5px] text-offgray-600 dark:text-offgray-300 leading-relaxed">
                  {card.desc}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-[13px] text-delta-500 dark:text-delta-300">
                Learn more <ArrowRight className="size-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </PageBand>

      <PageCtaStrip onDownload={onDownload} />
    </>
  );
}

/* ==================== /deltadb ==================== */
export function DeltaDbPage({ onDownload }: { onDownload: (p: "Zed" | "Delta") => void }) {
  const [selectedNode, setSelectedNode] = useState("n3");

  const nodes = [
    {
      id: "n1",
      author: "nathansobo",
      role: "Prompt",
      label: "Cache SumTree internal summaries",
      detail:
        "Cursor::seek recomputes every internal node summary on each descent. Can we attach a generation-keyed SummaryCache?",
      diff: "+ concept: SummaryCache { generation: usize, summary: Option<S> }",
    },
    {
      id: "n2",
      author: "Agent (Claude Sonnet)",
      role: "Edit + Test",
      label: "Implement SummaryCache in cursor.rs",
      detail:
        "Added generation counter bumped on structural edits and rebalances. Verified with `cargo test -p sum_tree`.",
      diff: "- let s = node.compute_summary(cx);\n+ let s = node.cached_summary(self.generation, cx);",
    },
    {
      id: "n3",
      author: "maxbrunsfeld",
      role: "Review + Benchmark",
      label: "Verify 1M-item seek latency",
      detail:
        "Criterion benchmark across 1,000,000 nodes confirmed 12x speedup (41.2µs → 3.4µs) and ~5MB memory overhead.",
      diff: "bench seek_random_1m ... 41.2µs -> 3.4µs (12.1x faster)",
    },
    {
      id: "n4",
      author: "antonioscandurra",
      role: "Refactor + Merge",
      label: "Extract SummaryCache into lib.rs",
      detail:
        "Moved SummaryCache into its own module so `rope` can reuse the exact same generation cache pattern.",
      diff: "M  crates/sum_tree/src/summary_cache.rs\nM  crates/sum_tree/src/lib.rs",
    },
  ];

  const current = nodes.find((n) => n.id === selectedNode) || nodes[0];

  return (
    <>
      <PageHero
        badge="DELTADB"
        badgeIcon={<DeltaTriangleIcon className="size-3.5 text-delta-500" />}
        title="Code and conversation in one causal graph"
        subtitle="Click any node in the causal history graph below to see how DeltaDB links code edits directly to prompts, benchmarks, and review discussions."
      />

      <PageBand className="p-5 sm:p-8 lg:p-10 space-y-6">
        {/* Interactive Causal Graph Nodes */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {nodes.map((node, i) => (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedNode(node.id)}
              className={`p-4 rounded-sm border text-left transition-all ${
                node.id === selectedNode
                  ? "border-delta-500/60 bg-delta-500/10"
                  : "border-offgray-200/80 dark:border-offgray-800 bg-white/40 dark:bg-[#14161a] hover:border-offgray-400"
              }`}
            >
              <div className="flex items-center justify-between font-code text-[10px] text-offgray-400 mb-1.5">
                <span>NODE 0{i + 1}</span>
                <span>{node.role}</span>
              </div>
              <p className="font-plex-serif text-[15px] text-black dark:text-white">{node.label}</p>
              <p className="text-[11.5px] text-offgray-500 dark:text-offgray-400 mt-1">
                {node.author}
              </p>
            </button>
          ))}
        </div>

        {/* Selected Node Inspector */}
        <div className="p-6 rounded-sm border border-offgray-200/80 dark:border-offgray-800 bg-[#f7f7f4] dark:bg-[#101216] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-code text-[10.5px] uppercase tracking-wider text-delta-500 dark:text-delta-300">
                {current.role} · {current.author}
              </span>
              <h3 className="font-plex-serif text-[22px] text-black dark:text-white mt-0.5">
                {current.label}
              </h3>
            </div>
            <span className="inline-flex items-center gap-1 font-code text-[11px] text-offgray-400">
              <GitBranch className="size-3.5" />
              delta/main
            </span>
          </div>
          <p className="text-[14px] text-offgray-700 dark:text-offgray-300 leading-relaxed">
            {current.detail}
          </p>
          <CodeBlock label="Causal Operation Payload" code={current.diff} />
        </div>
      </PageBand>

      <PageCtaStrip onDownload={onDownload} />
    </>
  );
}

/* ==================== /cli ==================== */
interface TermLine {
  kind: "cmd" | "out" | "ok";
  text: string;
}

export function DeltaCliPage({ onDownload }: { onDownload: (p: "Zed" | "Delta") => void }) {
  const [lines, setLines] = useState<TermLine[]>([
    { kind: "ok", text: "Delta CLI v0.9.2 — connected to delta/main (3 active threads)" },
    { kind: "out", text: "Type a command below (e.g. `delta status`, `delta threads`, `delta bench`, `delta blame`, `help`)" },
  ]);
  const [input, setInput] = useState("");

  const runCommand = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;
    const next: TermLine[] = [{ kind: "cmd", text: `$ ${cmd}` }];

    if (cmd === "help" || cmd === "delta help") {
      next.push({
        kind: "out",
        text: "Commands: delta status | delta threads | delta bench | delta blame | delta runner spawn | clear",
      });
    } else if (cmd.includes("status")) {
      next.push({
        kind: "ok",
        text: "Branch: delta/main · Workspace: zed · Sync: 100% (DeltaDB causal head #4921)",
      });
    } else if (cmd.includes("threads")) {
      next.push({
        kind: "out",
        text: "● Cache SumTree node summaries   [Active · 3 teammates · 12x seek speedup]\n● Review element cache rules     [Pinned · awaiting review]\n● Trace GPUI dropped keystrokes  [Pinned · 2 nested sub-threads]",
      });
    } else if (cmd.includes("bench")) {
      next.push({
        kind: "ok",
        text: "Running criterion seek_random_1m... 41.2µs → 3.4µs (12.1x faster, p < 0.001)",
      });
    } else if (cmd.includes("blame")) {
      next.push({
        kind: "out",
        text: "crates/sum_tree/src/cursor.rs:218 → Thread #418 (nathansobo + Agent): generation-keyed SummaryCache",
      });
    } else if (cmd.includes("runner")) {
      next.push({
        kind: "ok",
        text: "Spawned cloud runner `delta-run-8f2a` (Medium · 8GB RAM · 4 vCPU · ready in 1.4s)",
      });
    } else if (cmd === "clear") {
      setLines([]);
      setInput("");
      return;
    } else {
      next.push({
        kind: "out",
        text: `Executed "${cmd}" (exit 0). Try: delta status, delta threads, delta bench, delta blame`,
      });
    }

    setLines((prev) => [...prev, ...next]);
    setInput("");
  };

  return (
    <>
      <PageHero
        badge="DELTA CLI"
        badgeIcon={<Terminal className="size-3.5 text-delta-500" />}
        title="Bring Delta to any terminal"
        subtitle="Orchestrate agent threads, spawn cloud runners, and inspect causal blame directly from your shell."
      />

      <PageBand className="p-5 sm:p-8 lg:p-10 space-y-6">
        {/* Interactive Terminal Emulator */}
        <div className="rounded-sm border border-offgray-200/80 dark:border-offgray-800 bg-[#101216] text-[#d5dae2] overflow-hidden shadow-2xl">
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-offgray-800 bg-[#16191f]">
            <div className="flex items-center gap-2">
              <span className="size-2.5 rounded-full bg-[#ff5c57]" />
              <span className="size-2.5 rounded-full bg-[#febc2e]" />
              <span className="size-2.5 rounded-full bg-[#38c149]" />
              <span className="ml-2 font-code text-[11px] text-offgray-400">
                delta-cli — zsh — /workspace/zed
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {["delta status", "delta threads", "delta bench", "delta blame"].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => runCommand(preset)}
                  className="px-2 py-0.5 rounded-xs border border-offgray-700 bg-offgray-900 font-code text-[10.5px] text-offgray-200 hover:text-white hover:border-blue-400 transition-colors"
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 font-code text-[12.5px] leading-6 min-h-[240px] max-h-[360px] overflow-y-auto space-y-1.5">
            {lines.map((l, i) => (
              <div
                key={i}
                className={`whitespace-pre-wrap ${
                  l.kind === "cmd"
                    ? "text-blue-300 font-bold"
                    : l.kind === "ok"
                      ? "text-green-400"
                      : "text-offgray-300"
                }`}
              >
                {l.text}
              </div>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              runCommand(input);
            }}
            className="flex items-center gap-2 px-4 py-2.5 border-t border-offgray-800 bg-[#14171d]"
          >
            <span className="font-code text-[12.5px] text-blue-400">$</span>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a command (try: delta status)..."
              className="flex-1 bg-transparent font-code text-[12.5px] text-white outline-none placeholder:text-offgray-500"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xs bg-blue-600 text-white font-code text-[11px]"
            >
              <Play className="size-3" />
              Run
            </button>
          </form>
        </div>

        <CodeBlock
          label="Install Delta CLI"
          code={`curl -f https://origin.dev/install-delta.sh | sh\ndelta auth login\ndelta threads`}
        />
      </PageBand>

      <PageCtaStrip onDownload={onDownload} />
    </>
  );
}
