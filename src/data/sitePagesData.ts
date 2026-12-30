import { ZED_BLOG_POSTS, DELTA_BLOG_POSTS } from "./blogPosts";

export interface ReleaseEntry {
  version: string;
  channel: "stable" | "preview";
  date: string;
  headline: string;
  highlights: string[];
  breaking?: string;
}

export const RELEASES_DATA: ReleaseEntry[] = [
  {
    version: "0.218.4",
    channel: "stable",
    date: "Dec 10, 2026",
    headline: "Parallel Agent Threads & GPUI Standalone Support",
    highlights: [
      "Run multiple isolated agent threads concurrently across separate git worktrees.",
      "Reduced input latency on 120Hz ProMotion displays by 18% via frame-pacing improvements in GPUI.",
      "Added native inline git hunk blame overlays powered by DeltaDB causal metadata.",
      "Improved Vim & Helix surround text objects (`ys`, `cs`, `ds`) with tree-sitter awareness.",
    ],
  },
  {
    version: "0.217.2",
    channel: "stable",
    date: "Dec 3, 2026",
    headline: "Native DAP Debugger Watches & Remote Dev Containers",
    highlights: [
      "Added conditional breakpoints, logpoints, and watch expressions in the built-in DAP debugger.",
      "Dev Containers now automatically forward LSP, debugger, and preview ports over SSH.",
      "Faster workspace indexing for Rust, TypeScript, Go, and Python monorepos.",
      "Added 14 new community icon themes including Catppuccin Icons v2.",
    ],
  },
  {
    version: "0.216.0",
    channel: "stable",
    date: "Nov 26, 2026",
    headline: "Delta Public Beta Integration & Agent Blame",
    highlights: [
      "Seamless handoff between Zed editor buffers and Delta collaborative agent threads.",
      "Introducing Agent Blame: inspect the exact conversation and prompt behind any line of code.",
      "New Theme Builder with live syntax token preview and one-click JSON export.",
      "Windows ARM64 native builds now reach full parity with macOS and Linux.",
    ],
  },
  {
    version: "0.219.0-pre",
    channel: "preview",
    date: "Dec 14, 2026",
    headline: "Preview: Multi-Buffer Diagnostic Actions & Zero-Copy Tree-sitter Queries",
    highlights: [
      "Experimental zero-copy Tree-sitter query cache cutting large-file highlight time by 40%.",
      "Inline test runner gutter buttons for Cargo, Vitest, Pytest, and Go test.",
      "Updated Agent Client Protocol (ACP) v0.4 support for custom local model endpoints.",
    ],
  },
];

export interface RoadmapItem {
  id: string;
  title: string;
  area: "Editor" | "Delta" | "GPUI" | "AI & Agents" | "Platform";
  status: "Shipped" | "In Progress" | "Planned";
  quarter: string;
  description: string;
  votes: number;
}

export const INITIAL_ROADMAP: RoadmapItem[] = [
  {
    id: "rm-1",
    title: "Collaborative Multi-Agent Merge Queue in Delta",
    area: "Delta",
    status: "In Progress",
    quarter: "Q1 2027",
    description: "Coordinate parallel agent branches with automatic semantic conflict verification and causal blame.",
    votes: 412,
  },
  {
    id: "rm-2",
    title: "Native Notebooks & Rich Interactive REPL Outputs",
    area: "Editor",
    status: "In Progress",
    quarter: "Q1 2027",
    description: "First-class Jupyter notebook editing with inline plots, tables, and GPU-rendered outputs.",
    votes: 389,
  },
  {
    id: "rm-3",
    title: "GPUI WebAssembly Target for Browser-Native Delta",
    area: "GPUI",
    status: "In Progress",
    quarter: "Q2 2027",
    description: "Compile GPUI surfaces directly to WebGPU so Delta threads render identically in any browser.",
    votes: 528,
  },
  {
    id: "rm-4",
    title: "Visual Merge Conflict 3-Way Resolution Tool",
    area: "Editor",
    status: "Planned",
    quarter: "Q1 2027",
    description: "Built-in 3-way merge editor with syntax-aware hunk staging and Delta conversation context.",
    votes: 344,
  },
  {
    id: "rm-5",
    title: "Plugin Sandbox API for Custom Dock Panels",
    area: "Platform",
    status: "Planned",
    quarter: "Q2 2027",
    description: "WASM-sandboxed extension hooks allowing custom panels, LSP enrichers, and status widgets.",
    votes: 296,
  },
  {
    id: "rm-6",
    title: "Direct Cloud Runner Snapshot Forking",
    area: "Delta",
    status: "Shipped",
    quarter: "Q4 2026",
    description: "Fork a live cloud runner environment with memory and disk state preserved in under 2 seconds.",
    votes: 618,
  },
];

export interface DocSection {
  id: string;
  category: string;
  title: string;
  summary: string;
  paragraphs: string[];
  code?: { label: string; lang: string; content: string };
  tips?: string[];
}

export const DOCS_SECTIONS: DocSection[] = [
  {
    id: "getting-started",
    category: "Getting Started",
    title: "Getting Started with Zed",
    summary: "Install Zed on macOS, Linux, or Windows, open your first workspace, and import settings in under two minutes.",
    paragraphs: [
      "Zed is engineered from the ground up in Rust to render every frame on the GPU via GPUI. Startup times stay under 80ms even on workspaces with hundreds of thousands of files.",
      "When you first launch Zed, it automatically detects existing language servers on your PATH and offers to install recommended extensions for languages in your project.",
      "Press Ctrl+Shift+P (Cmd+Shift+P on macOS) at any time to open the Command Palette — every action, theme switch, and panel is searchable from your keyboard.",
    ],
    code: {
      label: "Quick Launch CLI",
      lang: "bash",
      content: `# Open current directory in Zed\nzed .\n\n# Open a diff between two files or git revisions\nzed --diff src/old.rs src/new.rs`,
    },
    tips: [
      "Use Cmd+O / Ctrl+O to switch recent projects without touching the mouse.",
      "Sign in with GitHub to unlock multiplayer channels, voice chat, and cloud settings sync.",
    ],
  },
  {
    id: "configuration",
    category: "Configuring Zed",
    title: "Configuring settings.json",
    summary: "Customize fonts, themes, keybindings, Vim mode, language servers, and AI assistant behavior.",
    paragraphs: [
      "Zed stores user configuration in a clean JSONC file (JSON with comments) located at ~/.config/zed/settings.json. Changes apply instantaneously as soon as you save.",
      "Project-specific overrides can be placed inside .zed/settings.json at the root of any repository, making it easy to share formatter rules and LSP arguments with your entire team.",
    ],
    code: {
      label: "~/.config/zed/settings.json",
      lang: "json",
      content: `{\n  "theme": "Delta Dark",\n  "ui_font_family": "IBM Plex Sans",\n  "buffer_font_family": "Lilex",\n  "buffer_font_size": 14,\n  "vim_mode": true,\n  "format_on_save": "on",\n  "languages": {\n    "Rust": {\n      "inlay_hints": { "enabled": true },\n      "show_inline_completions": true\n    }\n  }\n}`,
    },
  },
  {
    id: "languages",
    category: "Languages & LSP",
    title: "Language Server Protocol & Tree-sitter",
    summary: "Configure rust-analyzer, typescript-language-server, pyright, gopls, and Tree-sitter grammars.",
    paragraphs: [
      "Zed separates syntax highlighting (powered by Tree-sitter) from semantic intelligence (powered by LSP and DAP). This ensures editing remains instantaneous even while a language server is indexing.",
      "Extensions bundle Tree-sitter queries, language servers, debug adapters, and snippets into a single package compiled cleanly to WebAssembly.",
    ],
    code: {
      label: "LSP Override Example",
      lang: "json",
      content: `{\n  "lsp": {\n    "rust-analyzer": {\n      "initialization_options": {\n        "check": { "command": "clippy" },\n        "cargo": { "allFeatures": true }\n      }\n    }\n  }\n}`,
    },
  },
  {
    id: "ai-agents",
    category: "AI & Agent Panel",
    title: "Parallel Agents & Agent Client Protocol",
    summary: "Run Claude Code, Codex, Gemini, or custom ACP agents side-by-side inside isolated worktrees.",
    paragraphs: [
      "Zed's Agent Panel speaks the open Agent Client Protocol (ACP), letting you connect any compliant coding agent without editor lock-in.",
      "Each agent thread can optionally check out its own git worktree so multiple agents edit, run tests, and iterate in parallel without clobbering your active buffer.",
    ],
    code: {
      label: "ACP Agent Profile",
      lang: "json",
      content: `{\n  "agent": {\n    "default_profile": "write",\n    "worktree_isolation": true,\n    "providers": ["anthropic", "openai", "ollama"]\n  }\n}`,
    },
  },
  {
    id: "remote-development",
    category: "Remote & Containers",
    title: "Remote Development & Dev Containers",
    summary: "Keep the native GPU UI on your laptop while language servers, terminals, and builds run on remote Linux hosts.",
    paragraphs: [
      "Zed's remote architecture runs only a lightweight headless server daemon on the remote machine. UI rendering, input handling, and window compositing remain 100% local.",
      "Dev Containers (`devcontainer.json`) are detected automatically when opening a repository, with seamless port forwarding and credential helper integration.",
    ],
    code: {
      label: "SSH Host Config",
      lang: "json",
      content: `{\n  "ssh_connections": [\n    {\n      "host": "dev-box.internal",\n      "username": "dev",\n      "port": 22,\n      "projects": [{ "paths": ["/srv/workspace/zed"] }]\n    }\n  ]\n}`,
    },
  },
  {
    id: "extensions",
    category: "Extensions",
    title: "Developing Extensions for Zed",
    summary: "Build and publish language packs, themes, icon themes, and MCP servers to the Zed extension registry.",
    paragraphs: [
      "Zed extensions compile to sandboxed WebAssembly using the Rust `zed_extension_api` crate. No local Rust toolchain is needed for users installing your extension.",
      "To test locally, open the Command Palette and run `zed: install dev extension` pointing to your extension directory.",
    ],
    code: {
      label: "extension.toml",
      lang: "toml",
      content: `id = "my-language"\nname = "My Language"\nversion = "0.1.0"\nschema_version = 1\nauthors = ["Your Name"]\ndescription = "Syntax highlighting and LSP support"\nrepository = "https://origin.dev/extensions/my-language"\n\n[grammars.my-lang]\nrepository = "https://origin.dev/grammars/tree-sitter-my-lang"\nrev = "main"`,
    },
  },
  {
    id: "deltadb",
    category: "Delta & DeltaDB",
    title: "DeltaDB Causal History & Agent Blame",
    summary: "Understand how DeltaDB stores code and conversations together in a cryptographic causal graph.",
    paragraphs: [
      "Traditional Git records snapshots of files, stripping away the reasoning, prompts, tool calls, and teammate review threads that produced the change.",
      "DeltaDB attaches every edit operation to a causal conversation node. Running Agent Blame on any line lets you inspect the exact thread, benchmark output, and reviewer feedback that shaped it.",
    ],
    code: {
      label: "Delta CLI",
      lang: "bash",
      content: `# Inspect causal conversation history for a file\ndelta blame crates/sum_tree/src/cursor.rs\n\n# Start an isolated cloud runner for the current thread\ndelta runner spawn --size medium`,
    },
  },
];

export interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  summary: string;
  requirements: string[];
}

export const JOB_OPENINGS: JobOpening[] = [
  {
    id: "gpui-graphics",
    title: "Staff Graphics & GPU Systems Engineer (GPUI)",
    department: "Core Engineering",
    location: "San Francisco / Remote (US & EU)",
    type: "Full-time",
    summary: "Architect GPUI's Metal, Vulkan, and WebGPU renderers powering 120fps text rendering across macOS, Linux, Windows, and Web.",
    requirements: [
      "Deep fluency in Rust, C++, or systems programming with zero-allocation hot paths",
      "Experience with Metal, Vulkan, DX12, or WebGPU shader pipelines",
      "Obsession with frame pacing, font rasterization, and sub-millisecond input latency",
    ],
  },
  {
    id: "delta-distributed",
    title: "Senior Distributed Systems Engineer (DeltaDB)",
    department: "Delta Forge",
    location: "Boulder, CO / Remote",
    type: "Full-time",
    summary: "Design CRDT replication, causal history indexing, and global sync for DeltaDB across desktop, web, and cloud runners.",
    requirements: [
      "Production experience building replicated databases or sync engines",
      "Strong Rust background and familiarity with B+ trees, SumTrees, and CRDTs",
      "Passion for developer tools and multiplayer collaboration",
    ],
  },
  {
    id: "editor-lsp",
    title: "Editor & Language Tooling Engineer",
    department: "Core Engineering",
    location: "Remote (Global)",
    type: "Full-time",
    summary: "Push the boundaries of multibuffer editing, Vim/Helix modal engines, DAP debugging, and Tree-sitter integration.",
    requirements: [
      "Experience contributing to code editors, LSPs, or Tree-sitter grammars",
      "Strong command of Rust async runtimes and concurrent data structures",
      "High craft bar for micro-interactions and keyboard ergonomics",
    ],
  },
  {
    id: "design-systems",
    title: "Senior Design Engineer (Web & Brand)",
    department: "Design",
    location: "San Francisco / Remote",
    type: "Full-time",
    summary: "Craft architectural interfaces, interactive product demos, and tactile design systems across Zed and Delta.",
    requirements: [
      "Mastery of TypeScript, CSS architecture, typography, and motion design",
      "Portfolio demonstrating precision engineering tools or editorial web craft",
      "Love for high-contrast aesthetics and fast, accessible web experiences",
    ],
  },
  {
    id: "windows-platform",
    title: "Windows Platform & DirectX Engineer",
    department: "Platform",
    location: "Remote (Global)",
    type: "Full-time",
    summary: "Polish Zed's native DirectWrite, DirectComposition, ConPTY, and WSL integration on Windows 11.",
    requirements: [
      "Strong Win32, DirectWrite, and Direct3D 11/12 experience",
      "Familiarity with PowerShell, ConPTY, and WSL2 networking",
      "Commitment to making Windows feel like a first-class Zed citizen",
    ],
  },
  {
    id: "cloud-infra",
    title: "Site Reliability & Cloud Runners Engineer",
    department: "Infrastructure",
    location: "Remote (US / EU)",
    type: "Full-time",
    summary: "Scale Firecracker microVM orchestration for Delta's instant cloud runners across global edge regions.",
    requirements: [
      "Experience operating Linux microVMs, networking overlays, and low-latency storage",
      "Rust or Go systems background with strong observability instincts",
      "Focus on reliability, cold-start speed, and isolation security",
    ],
  },
];

export interface FaqEntry {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export const FAQ_ENTRIES: FaqEntry[] = [
  {
    id: "free",
    category: "Pricing",
    question: "Is Zed free to use?",
    answer: "Yes. Zed Personal is completely free forever for individual developers, including full LSP support, Git integration, DAP debugging, Vim/Helix modes, extensions, multiplayer collaboration, and BYOK AI agents.",
  },
  {
    id: "delta-vs-zed",
    category: "Delta",
    question: "What is the difference between Zed and Delta?",
    answer: "Zed is our ultra-fast native IDE for writing and navigating code. Delta is our collaborative code forge built for teams working alongside coding agents — combining shared agent threads, causal code history (DeltaDB), and instant cloud runners.",
  },
  {
    id: "linux-windows",
    category: "Platforms",
    question: "Which operating systems does Zed support?",
    answer: "Zed runs natively on macOS (Apple Silicon & Intel), Linux (Wayland & X11 on x86_64 and ARM64), and Windows 10/11 (x86_64 & ARM64 with DirectWrite and WSL support).",
  },
  {
    id: "vim",
    category: "Editing",
    question: "Does Zed support Vim or Helix keybindings?",
    answer: "Both! Enable `vim_mode: true` in settings.json for full Vim modal editing including text objects, registers, macros, and ex commands — or switch to built-in Helix mode for selection-first modal editing.",
  },
  {
    id: "acp",
    category: "AI & Agents",
    question: "Can I bring my own AI models or local LLMs?",
    answer: "Yes. Through the open Agent Client Protocol (ACP) and built-in provider settings, you can use Anthropic, OpenAI, Google Gemini, OpenRouter, or local Ollama/LM Studio models with zero markup.",
  },
  {
    id: "telemetry",
    category: "Privacy",
    question: "Does Zed train AI models on my private code?",
    answer: "Never. Zero-data-retention agreements apply to all hosted model endpoints, and local/collaboration workspaces never use your source code for model training. You can also disable telemetry completely in settings.json.",
  },
];

export interface StatusService {
  name: string;
  status: "Operational" | "Degraded";
  uptime: string;
  latency: string;
}

export const STATUS_SERVICES: StatusService[] = [
  { name: "Zed Collaboration & Channels", status: "Operational", uptime: "99.98%", latency: "24 ms" },
  { name: "DeltaDB Replicated Graph", status: "Operational", uptime: "99.99%", latency: "18 ms" },
  { name: "Delta Cloud Runners (US / EU)", status: "Operational", uptime: "99.95%", latency: "41 ms" },
  { name: "Extension Registry & CDN", status: "Operational", uptime: "100.0%", latency: "12 ms" },
  { name: "Release Auto-Updater", status: "Operational", uptime: "99.99%", latency: "19 ms" },
  { name: "Authentication & Team SSO", status: "Operational", uptime: "99.97%", latency: "28 ms" },
];

export interface AgentMetricRow {
  model: string;
  agent: string;
  passRate: string;
  medianTime: string;
  tokensAvg: string;
  costPerTask: string;
}

export const AGENT_METRICS_DATA: AgentMetricRow[] = [
  { model: "Claude Sonnet 4.5", agent: "Zed Agent / ACP", passRate: "84.6%", medianTime: "1m 18s", tokensAvg: "42.1k", costPerTask: "$0.24" },
  { model: "GPT-5 Codex", agent: "Codex CLI (ACP)", passRate: "83.2%", medianTime: "1m 34s", tokensAvg: "38.7k", costPerTask: "$0.21" },
  { model: "Claude Opus 4.1", agent: "Zed Agent / ACP", passRate: "87.9%", medianTime: "1m 52s", tokensAvg: "56.4k", costPerTask: "$0.68" },
  { model: "Gemini 2.5 Pro", agent: "Custom ACP Agent", passRate: "80.4%", medianTime: "1m 12s", tokensAvg: "49.0k", costPerTask: "$0.18" },
  { model: "DeepSeek R2 Local", agent: "Ollama (ACP)", passRate: "74.8%", medianTime: "2m 08s", tokensAvg: "44.3k", costPerTask: "$0.00" },
];

export const ALL_BLOG_POSTS = [...ZED_BLOG_POSTS, ...DELTA_BLOG_POSTS];
