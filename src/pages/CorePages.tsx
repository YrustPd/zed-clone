import React, { useState, useMemo } from "react";
import {
  Download,
  Search,
  Check,
  ThumbsUp,
  Calendar,
  User,
  Sparkles,
  ChevronDown,
  ChevronRight,
  Copy,
  Settings,
  ArrowRight,
  Pin,
} from "lucide-react";
import { PageHero, PageBand, CodeBlock, Breadcrumbs, PageCtaStrip } from "../components/PageShell";
import { SectionFrame } from "../components/SectionFrame";
import { CTA_ZED_LOGO, RawSvg, ZedSquareIcon, TRUSTED_LOGOS } from "../components/SvgAssets";
import { Link } from "../router";
import { ZED_EXTENSIONS } from "../data/extensions";
import {
  ALL_BLOG_POSTS,
  RELEASES_DATA,
  INITIAL_ROADMAP,
  DOCS_SECTIONS,
} from "../data/sitePagesData";
import { SITE_CONFIG } from "../config/siteConfig";

/* ==================== /download (EXACT zed.dev/download layout!) ==================== */
export function DownloadPage({
  onDownload,
}: {
  onDownload: (p: "Zed" | "Delta") => void;
}) {
  const [channel, setChannel] = useState<"stable" | "preview">("stable");
  const [macArch, setMacArch] = useState<"Apple Silicon" | "Intel">("Apple Silicon");
  const [winArch, setWinArch] = useState<"Intel/AMD" | "ARM64">("Intel/AMD");
  const [copiedCurl, setCopiedCurl] = useState(false);
  const [nlChecks, setNlChecks] = useState({
    release: true,
    beta: false,
    agentic: false,
  });
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const version = channel === "stable" ? "1.32.0" : "1.33.0-pre";
  const dateLabel = channel === "stable" ? "December 09, 2026" : "December 14, 2026";
  const curlCmd = `curl -f https://${SITE_CONFIG.gitRemoteHost}/install.sh | sh`;

  const copyCurl = () => {
    navigator.clipboard?.writeText(curlCmd).catch(() => {});
    setCopiedCurl(true);
    setTimeout(() => setCopiedCurl(false), 1800);
  };

  return (
    <SectionFrame minHeightClass="min-h-fit" bottomNodes={true}>
      <div className="relative isolate overflow-clip px-5 sm:px-8 lg:px-12 py-12 lg:py-16 bg-linear-to-b from-blue-100/10 dark:from-offgray-700/5 via-transparent to-transparent">
        <div className="max-w-[980px] mx-auto grid grid-cols-1 lg:grid-cols-[1.45fr_1fr] gap-10 lg:gap-12 items-start">
          {/* Left: Icon + Version + Stable/Preview + OS Download Cards */}
          <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-start">
            {/* Big 3D Zed App Icon */}
            <div
              className="relative shrink-0 flex items-center justify-center overflow-clip shadow-2xl shadow-black/50 border-[6px] border-[#1f2127] dark:border-[#22252b] outline outline-white/10"
              style={{ borderRadius: "30px", height: "152px", width: "152px" }}
            >
              <div
                className="relative isolate flex size-full items-center justify-center border border-white/15 bg-[#121317] overflow-hidden"
                style={{ borderRadius: "24px" }}
              >
                <div className="zed-noise-overlay pointer-events-none absolute inset-0 opacity-[0.06]" />
                <RawSvg spec={CTA_ZED_LOGO} className="relative z-[1] size-[82px]" />
              </div>
            </div>

            <div className="flex-1 min-w-0 w-full space-y-5">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h1 className="font-plex-serif text-[34px] font-light text-white leading-none tracking-tight">
                    {version}
                  </h1>
                </div>
                <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-[13px]">
                  <span className="text-offgray-400">{dateLabel}</span>
                  <Link
                    to="/releases"
                    className="text-blue-300 hover:text-blue-200 transition-colors inline-flex items-center gap-1"
                  >
                    View changelog <ArrowRight className="size-3" />
                  </Link>
                </div>
              </div>

              {/* Stable / Preview Segmented Control */}
              <div className="grid grid-cols-2 rounded-sm border border-offgray-200/80 dark:border-offgray-800 bg-offgray-100/60 dark:bg-[#121418] p-0.5">
                {(["stable", "preview"] as const).map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => setChannel(ch)}
                    className={`h-8 rounded-xs text-[13px] capitalize transition-colors ${
                      channel === ch
                        ? "bg-offgray-200/90 dark:bg-[#212731] text-black dark:text-white shadow-xs"
                        : "text-offgray-500 dark:text-offgray-400 hover:text-black dark:hover:text-white"
                    }`}
                  >
                    {ch === "stable" ? "Stable" : "Preview"}
                  </button>
                ))}
              </div>

              {/* macOS */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[13px]">
                  <span className="text-black dark:text-white font-medium">macOS</span>
                  <button
                    type="button"
                    onClick={() =>
                      setMacArch(macArch === "Apple Silicon" ? "Intel" : "Apple Silicon")
                    }
                    className="text-blue-400 hover:text-blue-300 inline-flex items-center gap-1 text-[12px]"
                  >
                    {macArch} <ChevronDown className="size-3" />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => onDownload("Zed")}
                  className="zed-btn w-full h-9 rounded-sm border border-blue-500/30 dark:border-blue-300/25 bg-blue-500/10 dark:bg-blue-400/14 hover:bg-blue-500/16 dark:hover:bg-blue-400/20 text-blue-900 dark:text-blue-100 text-sm flex items-center justify-center gap-2 [box-shadow:hsl(219,_80%,_45%,_0.12)_0_-2px_0_0_inset] dark:[box-shadow:hsl(219,_80%,_70%,_0.1)_0_-2px_0_0_inset]"
                >
                  <Download className="size-3.5" />
                  Download Now
                </button>
                <p className="text-[11.5px] text-offgray-400">Requires version 12.0 or later</p>
              </div>

              {/* Windows */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[13px]">
                  <span className="text-black dark:text-white font-medium">Windows</span>
                  <button
                    type="button"
                    onClick={() => setWinArch(winArch === "Intel/AMD" ? "ARM64" : "Intel/AMD")}
                    className="text-blue-400 hover:text-blue-300 inline-flex items-center gap-1 text-[12px]"
                  >
                    {winArch} <ChevronDown className="size-3" />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => onDownload("Zed")}
                  className="zed-btn w-full h-9 rounded-sm border border-offgray-300/80 dark:border-offgray-700/80 bg-white/70 dark:bg-[#171c23] hover:bg-offgray-50 dark:hover:bg-[#1e242d] text-black dark:text-offgray-100 text-sm flex items-center justify-center gap-2"
                >
                  <Download className="size-3.5" />
                  Download Now
                </button>
              </div>

              {/* Linux */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[13px]">
                  <span className="text-black dark:text-white font-medium">Linux</span>
                </div>
                <div className="flex items-center justify-between gap-2 px-3 h-10 rounded-sm border border-offgray-200 dark:border-offgray-800 bg-[#f7f7f4] dark:bg-[#0e1014] font-code text-[12px] text-black dark:text-offgray-100">
                  <code className="truncate">{curlCmd}</code>
                  <button
                    type="button"
                    onClick={copyCurl}
                    aria-label="Copy install command"
                    className="shrink-0 p-1 text-offgray-400 hover:text-black dark:hover:text-white"
                  >
                    {copiedCurl ? <Check className="size-3.5 text-green-500" /> : <Copy className="size-3.5" />}
                  </button>
                </div>
                <p className="text-[11.5px] text-offgray-400">
                  You can also check{" "}
                  <Link to="/docs/installation" className="text-blue-400 hover:underline">
                    other ways to install Zed on Linux →
                  </Link>
                </p>
              </div>

              <p className="pt-2 text-[11.5px] text-offgray-400 leading-relaxed">
                By downloading and using Zed, you agree to its{" "}
                <Link to="/terms" className="text-blue-400 hover:underline">
                  terms and conditions
                </Link>
                .
              </p>
            </div>
          </div>

          {/* Right: Stay ahead with Zed Newsletter Box (exact zed.dev!) */}
          <div className="rounded-sm border border-offgray-200/80 dark:border-offgray-800/90 bg-white/40 dark:bg-[#12151a]/80 p-6 space-y-5">
            <div className="space-y-2">
              <h2 className="font-plex-serif text-[21px] text-black dark:text-white">
                Stay ahead with Zed
              </h2>
              <p className="text-[13px] text-offgray-600 dark:text-offgray-400 leading-relaxed">
                Stay up to date with the latest Zed news and releases. Get only what you want. No
                spam.
              </p>
            </div>

            {subscribed ? (
              <div className="p-4 rounded-sm border border-green-500/30 bg-green-500/10 text-[13px] text-green-600 dark:text-green-300 flex items-center gap-2 animate-fade-in">
                <Check className="size-4 shrink-0" />
                <span>Subscribed {email} to Zed releases!</span>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email.trim()) setSubscribed(true);
                }}
                className="space-y-4"
              >
                <div className="space-y-2.5 text-[13px] text-offgray-700 dark:text-offgray-200">
                  {(
                    [
                      ["release", "Release notes"],
                      ["beta", "Beta invites"],
                      ["agentic", "Agentic Engineering"],
                    ] as const
                  ).map(([key, label]) => (
                    <label key={key} className="flex items-center gap-2.5 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={nlChecks[key]}
                        onChange={() =>
                          setNlChecks((prev) => ({ ...prev, [key]: !prev[key] }))
                        }
                        className="size-4 rounded-xs accent-blue-600"
                      />
                      <span>{label}</span>
                    </label>
                  ))}
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[12.5px] text-offgray-600 dark:text-offgray-300">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="example@company.com"
                    className="w-full h-9 px-3 rounded-sm border border-offgray-200 dark:border-offgray-800 bg-white dark:bg-[#0e1014] text-[13px] text-black dark:text-white placeholder:text-offgray-400 outline-none focus:border-blue-500"
                  />
                </div>

                <button
                  type="submit"
                  className="zed-btn w-full h-9 rounded-sm border border-offgray-300/80 dark:border-offgray-700 bg-offgray-100 dark:bg-[#1b1f26] hover:bg-offgray-200/80 dark:hover:bg-[#232831] text-[13px] text-black dark:text-offgray-200 transition-colors"
                >
                  Subscribe to Zed&apos;s newsletter
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </SectionFrame>
  );
}

/* ==================== /pricing (EXACT zed.dev/pricing layout!) ==================== */
export function PricingPage({
  onDownload,
  onOpenSignUp,
}: {
  onDownload: (p: "Zed" | "Delta") => void;
  onOpenSignUp: () => void;
}) {
  const [freeTrial, setFreeTrial] = useState(true);

  return (
    <>
      <PageHero
        title="Build better with Zed"
        subtitle="All options include fast performance, multiplayer collaboration, and weekly releases that level up how you build."
        align="center"
      />

      <PageBand className="p-5 sm:p-8 lg:p-12 space-y-10">
        {/* Exact zed.dev/pricing scrolling enterprise logo marquee above pricing cards */}
        <div className="relative overflow-hidden max-w-[980px] mx-auto [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
          <div className="flex items-center gap-12 w-max animate-marquee text-black/75 dark:text-offgray-200/80">
            {[...TRUSTED_LOGOS, ...TRUSTED_LOGOS].map((pair, i) => (
              <div key={i} className="flex items-center gap-12 shrink-0">
                {pair.map((spec, j) => (
                  <RawSvg
                    key={j}
                    spec={spec}
                    fill="currentColor"
                    style={{ width: `${spec.width}px`, height: "auto" }}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* 3 Pricing Cards: PERSONAL ($0 forever), PRO ($10/mo + FREE TRIAL switch), BUSINESS ($30/seat) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 max-w-[980px] mx-auto">
          {/* PERSONAL */}
          <div className="p-6 sm:p-7 rounded-sm border border-offgray-200/80 dark:border-offgray-800 bg-white/40 dark:bg-[#121418] flex flex-col justify-between gap-7 min-h-[450px]">
            <div className="space-y-4">
              <p className="font-code text-[11px] uppercase tracking-[0.14em] text-offgray-400">
                PERSONAL
              </p>
              <div className="flex items-baseline gap-2">
                <span className="font-plex-serif text-[36px] font-light text-black dark:text-white leading-none">
                  $0
                </span>
                <span className="text-[13px] text-offgray-400">forever</span>
              </div>
              <p className="text-[13.5px] text-offgray-600 dark:text-offgray-300 leading-relaxed">
                The next-generation code editor. Free forever.
              </p>
              <ul className="space-y-2.5 pt-2 text-[13.5px] text-offgray-700 dark:text-offgray-200">
                <li className="flex items-start gap-2.5">
                  <Check className="size-4 text-blue-400 mt-0.5 shrink-0" />
                  <span>Unlimited use with your API keys or external agents like Claude Agent, Codex CLI, and more</span>
                </li>
              </ul>
            </div>
            <Link
              to="/download"
              onClick={() => onDownload("Zed")}
              className="zed-btn w-full h-10 rounded-sm border border-offgray-300/80 dark:border-offgray-700 bg-white dark:bg-[#1a1d23] hover:bg-offgray-50 dark:hover:bg-[#22262e] text-black dark:text-white text-sm flex items-center justify-center"
            >
              Download Now
            </Link>
          </div>

          {/* PRO (Highlighted Blue Border + Subtle Grid + FREE TRIAL toggle) */}
          <div className="relative p-6 sm:p-7 rounded-sm border border-blue-500/50 dark:border-blue-400/45 bg-blue-500/[0.04] dark:bg-[#121722] shadow-xl shadow-blue-950/20 flex flex-col justify-between gap-7 min-h-[450px]">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <p className="font-code text-[11px] uppercase tracking-[0.14em] text-blue-400">
                  PRO
                </p>
                <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={freeTrial}
                    onClick={() => setFreeTrial(!freeTrial)}
                    className={`w-8 h-4.5 rounded-full p-0.5 transition-colors flex items-center ${
                      freeTrial ? "bg-blue-500/40 border border-blue-400/60 justify-end" : "bg-offgray-800 justify-start"
                    }`}
                  >
                    <span className="size-3 rounded-full bg-white block" />
                  </button>
                  <span className="font-code text-[10.5px] uppercase tracking-[0.12em] text-offgray-200">
                    FREE TRIAL
                  </span>
                </label>
              </div>

              <div className="flex items-baseline gap-2">
                <span className="font-plex-serif text-[36px] font-light text-blue-400 leading-none">
                  {freeTrial ? "$10" : "$14"}
                </span>
                <span className="text-[13px] text-offgray-400">per month</span>
              </div>
              <p className="text-[13.5px] text-offgray-600 dark:text-offgray-300 leading-relaxed">
                The next-generation code editor + AI. Supercharge your development.
              </p>
              <ul className="space-y-2.5 pt-2 text-[13.5px] text-offgray-700 dark:text-offgray-200">
                {[
                  "Unlimited edit predictions",
                  "$5 of tokens included",
                  "Usage-based billing beyond $5",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="size-4 text-blue-400 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={onOpenSignUp}
              className="zed-btn w-full h-10 rounded-sm bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium flex items-center justify-center shadow-md shadow-blue-900/30"
            >
              Get Started
            </button>
          </div>

          {/* BUSINESS */}
          <div className="p-6 sm:p-7 rounded-sm border border-offgray-200/80 dark:border-offgray-800 bg-white/40 dark:bg-[#121418] flex flex-col justify-between gap-7 min-h-[450px]">
            <div className="space-y-4">
              <p className="font-code text-[11px] uppercase tracking-[0.14em] text-offgray-400">
                BUSINESS
              </p>
              <div className="flex items-baseline gap-2">
                <span className="font-plex-serif text-[36px] font-light text-blue-400 leading-none">
                  $30
                </span>
                <span className="text-[13px] text-offgray-400">per seat, per month</span>
              </div>
              <p className="text-[13.5px] text-offgray-600 dark:text-offgray-300 leading-relaxed">
                The editor your team loves, with the org-level controls you need.
              </p>
              <ul className="space-y-2.5 pt-2 text-[13.5px] text-offgray-700 dark:text-offgray-200">
                {[
                  "Org-wide AI model policies",
                  "Data governance controls",
                  "Unified spend visibility",
                  "Unlimited edit predictions",
                  "Role-based access controls",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="size-4 text-blue-400 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <p className="text-center text-[11.5px] text-offgray-400">
                Order forms available at 25+ seats.
              </p>
              <button
                type="button"
                onClick={onOpenSignUp}
                className="zed-btn w-full h-10 rounded-sm border border-blue-500/30 dark:border-blue-400/25 bg-blue-500/10 dark:bg-blue-400/10 hover:bg-blue-500/16 text-blue-900 dark:text-blue-100 text-sm flex items-center justify-center"
              >
                Get started
              </button>
            </div>
          </div>
        </div>
      </PageBand>

      <PageCtaStrip onDownload={onDownload} />
    </>
  );
}

/* ==================== /business ==================== */
export function BusinessPage({ onOpenSignUp }: { onOpenSignUp: () => void }) {
  return (
    <>
      <PageHero
        badge="ENTERPRISE"
        title="The editor your team loves. The controls your org needs."
        subtitle="Deploy Zed and Delta across your organization with centralized policy controls, zero-data-retention AI, SAML SSO, and dedicated cloud runners."
        align="center"
        actions={
          <button
            type="button"
            onClick={onOpenSignUp}
            className="zed-btn h-9 px-5 rounded-sm bg-blue-600 hover:bg-blue-500 text-white text-sm"
          >
            Contact Sales
          </button>
        }
      />

      <PageBand className="p-5 sm:p-8 lg:p-10 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              title: "Org-wide AI Model Policies",
              desc: "Enforce zero-data-retention agreements and restrict approved model providers across every developer workstation.",
            },
            {
              title: "Data Governance Controls",
              desc: "SAML SSO, SCIM provisioning, role-based access controls, and audit logs built for security-conscious teams.",
            },
            {
              title: "Unified Spend Visibility",
              desc: "Track token consumption and edit prediction usage per team with predictable caps and order forms at 25+ seats.",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="p-6 rounded-sm border border-offgray-200/80 dark:border-offgray-800 bg-white/40 dark:bg-[#121418] space-y-2"
            >
              <h3 className="font-plex-serif text-[19px] text-black dark:text-white">{f.title}</h3>
              <p className="text-[13.5px] text-offgray-600 dark:text-offgray-300 leading-relaxed">
                {f.desc}
              </p>
            </div>
          ))}
        </div>

        <CodeBlock
          label="Enterprise Managed Policy (.zed/policy.json)"
          code={`{\n  "organization": "acme-corp",\n  "ai": {\n    "zero_data_retention": true,\n    "allowed_providers": ["anthropic-enterprise", "bedrock", "internal-vllm"]\n  },\n  "telemetry": { "metrics": false }\n}`}
        />
      </PageBand>

      <PageCtaStrip onDownload={onOpenSignUp} />
    </>
  );
}

/* ==================== /extensions & /extensions/:slug (EXACT zed.dev/extensions!) ==================== */
const EXT_CATEGORIES = [
  "All",
  "Languages",
  "Language Servers",
  "MCP Servers",
  "Agent Servers",
  "Themes",
  "Icon Themes",
  "Debug Adapters",
  "Snippets",
] as const;

export function ExtensionsDirectoryPage({ initialSlug }: { initialSlug?: string }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof EXT_CATEGORIES)[number]>("All");

  const getKind = (ext: (typeof ZED_EXTENSIONS)[number]) => {
    const n = ext.name.toLowerCase();
    if (n.includes("icon")) return "Icon Themes";
    if (n.includes("theme") || n.includes("catppuccin") || n.includes("tokyo") || n.includes("macos"))
      return "Themes";
    return "Languages";
  };

  const filtered = useMemo(() => {
    return ZED_EXTENSIONS.filter((ext) => {
      const matchesCat = category === "All" || getKind(ext) === category;
      const q = query.trim().toLowerCase();
      const matchesQ =
        !q ||
        ext.name.toLowerCase().includes(q) ||
        ext.description.toLowerCase().includes(q) ||
        ext.authors.toLowerCase().includes(q);
      return matchesCat && matchesQ;
    });
  }, [query, category]);

  const selectedExt = initialSlug
    ? ZED_EXTENSIONS.find((e) => e.slug === initialSlug)
    : undefined;

  if (selectedExt) {
    return (
      <>
        <PageHero
          badge="EXTENSION"
          title={selectedExt.name}
          subtitle={selectedExt.description}
          align="center"
          actions={
            <Link
              to="/download"
              className="zed-btn h-9 px-4 rounded-sm bg-blue-600 hover:bg-blue-500 text-white text-sm inline-flex items-center gap-1.5"
            >
              <Download className="size-3.5" />
              Install in Zed
            </Link>
          }
        />
        <PageBand className="p-5 sm:p-8 lg:p-10 space-y-6">
          <Breadcrumbs
            items={[
              { label: "Home", to: "/" },
              { label: "Extensions", to: "/extensions" },
              { label: selectedExt.name },
            ]}
          />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-sm border border-offgray-200/80 dark:border-offgray-800 bg-white/40 dark:bg-[#121418]">
              <p className="font-code text-[10.5px] uppercase text-offgray-400">Downloads</p>
              <p className="font-plex-serif text-[26px] text-black dark:text-white mt-1">
                {selectedExt.downloads}
              </p>
            </div>
            <div className="p-4 rounded-sm border border-offgray-200/80 dark:border-offgray-800 bg-white/40 dark:bg-[#121418]">
              <p className="font-code text-[10.5px] uppercase text-offgray-400">Category</p>
              <p className="font-plex-serif text-[26px] text-black dark:text-white mt-1">
                {getKind(selectedExt)}
              </p>
            </div>
            <div className="p-4 rounded-sm border border-offgray-200/80 dark:border-offgray-800 bg-white/40 dark:bg-[#121418]">
              <p className="font-code text-[10.5px] uppercase text-offgray-400">Authors</p>
              <p className="text-[15px] text-black dark:text-white mt-2 truncate">
                {selectedExt.authors}
              </p>
            </div>
          </div>
          <CodeBlock
            label="Install via Command Palette"
            code={`zed: install extension -> "${selectedExt.slug}"`}
          />
          <Link
            to="/extensions"
            className="inline-flex items-center gap-1 text-sm text-blue-400 hover:underline"
          >
            ← Back to all extensions
          </Link>
        </PageBand>
      </>
    );
  }

  return (
    <>
      <PageHero
        title="Extensions"
        subtitle="Choose from the hundreds of community-created extensions to enhance your Zed experience."
        align="center"
        actions={
          <Link
            to="/docs/extensions"
            className="zed-btn h-9 px-4 rounded-sm border border-offgray-200/80 dark:border-offgray-700/80 bg-white/70 dark:bg-[#16191f] text-sm text-black dark:text-offgray-100 inline-flex items-center gap-1.5"
          >
            <span>Create Extension</span>
            <ChevronRight className="size-3.5" />
          </Link>
        }
      />

      <PageBand className="p-5 sm:p-8 lg:p-10 space-y-5">
        {/* Exact zed.dev/extensions blue-ringed search bar */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="size-4 text-offgray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search 1017 extensions..."
              className="w-full h-10 pl-10 pr-3 rounded-sm border-2 border-blue-500/60 dark:border-blue-400/50 bg-white dark:bg-[#101318] text-[14px] text-black dark:text-white placeholder:italic placeholder:text-offgray-400 outline-none focus:border-blue-400"
            />
          </div>
          <button
            type="button"
            className="zed-btn h-10 px-4 rounded-sm border border-offgray-200 dark:border-offgray-700 bg-white dark:bg-[#16191f] text-sm text-black dark:text-offgray-100"
          >
            Search
          </button>
        </div>

        {/* Exact 9 category filter tabs */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px]">
          {EXT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-2 py-1 rounded-xs transition-colors ${
                category === cat
                  ? "bg-blue-500/15 text-blue-300 font-medium"
                  : "text-offgray-500 dark:text-offgray-400 hover:text-black dark:hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 4-column extensions grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 pt-1">
          {filtered.map((ext) => (
            <Link
              key={ext.slug}
              to={`/extensions/${ext.slug}`}
              className="group p-4 rounded-sm border border-offgray-200/80 dark:border-offgray-800 bg-white/40 dark:bg-[#121418] hover:border-blue-400/50 dark:hover:border-blue-400/40 transition-all flex flex-col justify-between min-h-[108px]"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-[14.5px] text-black dark:text-white group-hover:text-blue-400 transition-colors truncate">
                    {ext.name}
                  </h3>
                  <span className="inline-flex items-center gap-1 font-code text-[11px] text-offgray-400 shrink-0">
                    <Download className="size-3" />
                    {ext.downloads}
                  </span>
                </div>
                <p className="mt-1 text-[12.5px] text-offgray-600 dark:text-offgray-400 truncate">
                  {ext.description}
                </p>
              </div>
              <div className="mt-3 flex items-center gap-1.5 text-[11.5px] text-offgray-400">
                <User className="size-3 shrink-0" />
                <span className="truncate">{ext.authors}</span>
              </div>
            </Link>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="py-12 text-center text-offgray-400">
            No extensions match &ldquo;{query}&rdquo; in {category}.
          </div>
        )}
      </PageBand>
    </>
  );
}

/* ==================== /docs & /docs/:section (EXACT 3-column zed.dev/docs!) ==================== */
const DOCS_TREE = [
  {
    group: "Welcome",
    items: [
      { label: "Getting Started", id: "getting-started" },
      { label: "Installation", id: "configuration" },
      { label: "Troubleshooting", id: "languages" },
    ],
  },
  {
    group: "Working with Code",
    items: [
      { label: "Editing Code", id: "languages" },
      { label: "AI & Agent Panel", id: "ai-agents" },
      { label: "Extensions", id: "extensions" },
      { label: "Remote & Dev Containers", id: "remote-development" },
    ],
  },
  {
    group: "Delta & DeltaDB",
    items: [
      { label: "DeltaDB Causal History", id: "deltadb" },
      { label: "Delta CLI", id: "deltadb" },
    ],
  },
];

export function DocsPage({ sectionId }: { sectionId?: string }) {
  const [query, setQuery] = useState("");
  const [themeDark, setThemeDark] = useState(true);
  const active = DOCS_SECTIONS.find((s) => s.id === sectionId) || DOCS_SECTIONS[0];

  const filteredNav = DOCS_SECTIONS.filter(
    (s) =>
      !query.trim() ||
      s.title.toLowerCase().includes(query.toLowerCase()) ||
      s.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="min-h-[820px] flex flex-col bg-[#f8f7f6] dark:bg-[#101216]">
      {/* Dedicated Docs Top Bar (exact zed.dev/docs!) */}
      <div className="sticky top-0 z-[110] h-[54px] px-4 sm:px-6 border-b border-offgray-200/80 dark:border-offgray-800/80 bg-[#f5f4f3]/95 dark:bg-[#101216]/95 backdrop-blur-md flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 text-blue-400">
          <ZedSquareIcon className="size-6" />
        </Link>

        <div className="relative flex-1 max-w-[380px]">
          <Search className="size-3.5 text-offgray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search docs..."
            className="w-full h-8 pl-9 pr-8 rounded-sm border border-offgray-200 dark:border-offgray-800 bg-white dark:bg-[#15181e] text-[13px] text-black dark:text-white placeholder:text-offgray-400 outline-none focus:border-blue-500"
          />
          <kbd className="hidden sm:flex absolute right-2 top-1/2 -translate-y-1/2 h-5 min-w-5 px-1 rounded-xs items-center justify-center font-mono text-[10.5px] text-offgray-400 border border-offgray-200 dark:border-offgray-700">
            S
          </kbd>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              setThemeDark(!themeDark);
              document.documentElement.classList.toggle("dark");
            }}
            aria-label="Toggle docs theme"
            className="size-8 rounded-sm flex items-center justify-center text-offgray-500 dark:text-offgray-300 hover:bg-offgray-200/60 dark:hover:bg-offgray-800"
          >
            <Settings className="size-4" />
          </button>
          <Link
            to="/download"
            className="zed-btn h-8 px-3.5 rounded-sm bg-blue-700 hover:bg-blue-600 text-white text-[13px] inline-flex items-center"
          >
            Download
          </Link>
        </div>
      </div>

      {/* 3-Column Docs Body: Tree Sidebar | Article | On This Page */}
      <div className="flex-1 max-w-[1440px] w-full mx-auto grid grid-cols-1 lg:grid-cols-[250px_1fr_220px]">
        {/* Left Tree */}
        <aside className="border-b lg:border-b-0 lg:border-r border-offgray-200/70 dark:border-offgray-800/70 p-5 space-y-5 text-[13px]">
          {DOCS_TREE.map((grp) => (
            <div key={grp.group} className="space-y-1">
              <p className="px-2 pb-1 text-[12px] font-medium text-offgray-400 flex items-center justify-between">
                <span>{grp.group}</span>
                <ChevronDown className="size-3.5 opacity-60" />
              </p>
              {grp.items.map((item) => {
                const isActive = item.id === active.id && item.label === active.title;
                return (
                  <Link
                    key={item.label}
                    to={`/docs/${item.id}`}
                    className={`block px-2.5 py-1.5 rounded-xs transition-colors ${
                      isActive
                        ? "bg-blue-600/20 text-blue-300 font-medium"
                        : "text-offgray-600 dark:text-offgray-300 hover:bg-offgray-200/50 dark:hover:bg-white/5"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          ))}
        </aside>

        {/* Center Article */}
        <article className="px-6 sm:px-10 lg:px-14 py-8 sm:py-10 space-y-6 max-w-3xl">
          <div className="flex items-start justify-between gap-4">
            <h1 className="font-plex-serif text-[34px] font-light text-blue-600 dark:text-[#8cb4ff] leading-tight">
              {active.title}
            </h1>
            <button
              type="button"
              onClick={() => navigator.clipboard?.writeText(window.location.href).catch(() => {})}
              title="Copy page link"
              className="size-8 shrink-0 rounded-sm border border-offgray-200 dark:border-offgray-800 flex items-center justify-center text-offgray-400 hover:text-black dark:hover:text-white"
            >
              <Copy className="size-3.5" />
            </button>
          </div>

          <p className="text-[15px] text-offgray-700 dark:text-offgray-300 leading-relaxed">
            {active.summary}
          </p>

          <div className="space-y-5 pt-2">
            <h2 className="font-plex-serif text-[24px] text-black dark:text-white pb-2 border-b border-offgray-200/70 dark:border-offgray-800/70">
              Quick Start
            </h2>
            {active.paragraphs.map((p, i) => (
              <p key={i} className="text-[14.5px] text-offgray-700 dark:text-offgray-300 leading-relaxed">
                {p}
              </p>
            ))}
          </div>

          {active.code && (
            <CodeBlock label={active.code.label} language={active.code.lang} code={active.code.content} />
          )}

          {active.tips && (
            <div className="p-4 rounded-sm border border-blue-500/25 bg-blue-500/[0.05] space-y-2">
              <p className="font-code text-[10.5px] uppercase tracking-wider text-blue-400">
                Key Highlights
              </p>
              <ul className="space-y-1.5 text-[13.5px] text-offgray-700 dark:text-offgray-200">
                {active.tips.map((t) => (
                  <li key={t} className="flex items-start gap-2">
                    <Sparkles className="size-3.5 text-blue-400 mt-0.5 shrink-0" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="pt-6 border-t border-offgray-200/70 dark:border-offgray-800 flex items-center justify-between text-[13px]">
            {filteredNav.findIndex((s) => s.id === active.id) > 0 ? (
              <Link
                to={`/docs/${filteredNav[filteredNav.findIndex((s) => s.id === active.id) - 1].id}`}
                className="text-blue-400 hover:underline"
              >
                ← {filteredNav[filteredNav.findIndex((s) => s.id === active.id) - 1].title}
              </Link>
            ) : (
              <span />
            )}
            {filteredNav.findIndex((s) => s.id === active.id) < filteredNav.length - 1 && (
              <Link
                to={`/docs/${filteredNav[filteredNav.findIndex((s) => s.id === active.id) + 1].id}`}
                className="text-blue-400 hover:underline"
              >
                {filteredNav[filteredNav.findIndex((s) => s.id === active.id) + 1].title} →
              </Link>
            )}
          </div>
        </article>

        {/* Right On This Page TOC */}
        <aside className="hidden lg:block p-6 pt-10 text-[12.5px] space-y-3">
          <p className="font-medium text-black dark:text-white">On This Page</p>
          <ul className="space-y-2 text-offgray-500 dark:text-offgray-400 border-l border-offgray-200 dark:border-offgray-800 pl-3">
            <li className="text-blue-400">Quick Start</li>
            <li>Welcome Page</li>
            <li>1. Open a Project</li>
            <li>2. Learn Essential Commands</li>
            <li>3. Configure Your Editor</li>
            <li>4. Set Up Your Language</li>
            <li>5. Try AI Features</li>
          </ul>
        </aside>
      </div>
    </div>
  );
}

/* ==================== /blog & /blog/:slug (EXACT zed.dev/blog!) ==================== */
const BLOG_CATEGORIES = [
  "All Posts",
  "Featured Posts",
  "Agentic Engineering",
  "Zed Decoded",
  "Tips and Tricks",
  "Zed Weekly",
] as const;

export function BlogPage({ slug }: { slug?: string }) {
  const [category, setCategory] = useState<(typeof BLOG_CATEGORIES)[number]>("All Posts");

  if (slug) {
    const post = ALL_BLOG_POSTS.find((p) => p.id === slug);
    if (post) {
      return (
        <>
          <PageHero badge={`${post.category.toUpperCase()} BLOG`} title={post.title} subtitle={post.date} />
          <PageBand className="p-5 sm:p-8 lg:p-10 space-y-6">
            <Breadcrumbs
              items={[
                { label: "Home", to: "/" },
                { label: "Blog", to: "/blog" },
                { label: post.title },
              ]}
            />
            <div className="max-w-3xl mx-auto space-y-6">
              <div className="rounded-sm border border-offgray-200/80 dark:border-offgray-800 overflow-hidden">
                <img src={post.thumbDark} alt={post.title} className="w-full aspect-video object-cover" />
              </div>
              <div className="flex items-center gap-2.5 text-[13px] text-offgray-400">
                <img src={post.avatar} alt={post.author} className="size-6 rounded-full object-cover" />
                <span className="text-black dark:text-white">{post.author}</span>
                <span>·</span>
                <span className="font-code text-[12px]">{post.date}</span>
              </div>
              <div className="space-y-4 text-[15px] text-offgray-700 dark:text-offgray-200 leading-relaxed">
                <p>{post.summary}</p>
                <p>
                  Every release of {SITE_CONFIG.brandName} and Delta focuses on keeping developers in
                  flow: sub-millisecond GPU rendering, transparent agent collaboration, and causal
                  history that preserves the full context of why every change was made.
                </p>
              </div>
              <Link to="/blog" className="inline-block text-sm text-blue-400 hover:underline">
                ← Back to all posts
              </Link>
            </div>
          </PageBand>
        </>
      );
    }
  }

  return (
    <>
      <PageHero
        title="From The Blog"
        subtitle="Keep up with news about Zed."
        align="center"
      />

      {/* Top 3 Featured Cards */}
      <PageBand className="p-5 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {ALL_BLOG_POSTS.slice(0, 3).map((post, idx) => (
            <Link
              key={post.id}
              to={`/blog/${post.id}`}
              className="group flex flex-col rounded-sm border border-offgray-200/80 dark:border-offgray-800 bg-white/40 dark:bg-[#121418] hover:border-blue-400/40 overflow-hidden transition-all"
            >
              <div className="p-1.5 pb-0">
                <div className="aspect-video rounded-[3px] overflow-hidden border border-offgray-200/70 dark:border-offgray-800">
                  <img
                    src={post.thumbDark}
                    alt={post.title}
                    className="size-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <h3 className="font-plex-serif text-[17px] text-black dark:text-white group-hover:text-blue-400 transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-1.5 text-[12.5px] text-offgray-500 dark:text-offgray-400 line-clamp-2">
                    {post.summary}
                  </p>
                </div>
                <div className="flex items-center justify-between text-[12px] text-offgray-400 pt-1">
                  <span className="inline-flex items-center gap-1.5">
                    <img src={post.avatar} alt="" className="size-4 rounded-full object-cover" />
                    {post.author}
                  </span>
                  <span className="inline-flex items-center gap-2 font-code text-[11px]">
                    {idx === 0 && (
                      <span className="px-1.5 py-0.5 rounded-xs bg-blue-500/15 text-blue-300 border border-blue-500/25">
                        Newest
                      </span>
                    )}
                    {post.date}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </PageBand>

      {/* Bottom Categories Sidebar + Post List (exact zed.dev/blog!) */}
      <PageBand className="p-5 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-[230px_1fr] gap-8">
          <aside className="space-y-2">
            <p className="font-code text-[10.5px] uppercase tracking-[0.14em] text-offgray-400 px-3 pb-1">
              CATEGORIES
            </p>
            {BLOG_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`w-full text-left px-3 py-2 rounded-xs text-[13.5px] transition-colors ${
                  category === cat
                    ? "bg-blue-600/20 text-blue-300 border-l-2 border-blue-400"
                    : "text-offgray-600 dark:text-offgray-300 hover:bg-offgray-100 dark:hover:bg-white/5"
                }`}
              >
                {cat}
              </button>
            ))}
          </aside>

          <div className="divide-y divide-offgray-200/70 dark:divide-offgray-800/70">
            {ALL_BLOG_POSTS.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.id}`}
                className="group py-3.5 flex flex-wrap items-center justify-between gap-4 hover:bg-offgray-50/40 dark:hover:bg-white/[0.02] px-2 rounded-xs transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="font-plex-serif text-[17px] text-black dark:text-white group-hover:text-blue-400 transition-colors truncate">
                    {post.title}
                  </span>
                  <img
                    src={post.avatar}
                    alt={post.author}
                    className="size-5 rounded-full object-cover shrink-0"
                  />
                </div>
                <div className="flex items-center gap-3 shrink-0 font-code text-[11.5px] text-offgray-400">
                  <span className="px-2 py-0.5 rounded-xs border border-green-500/30 bg-green-500/10 text-green-400 text-[10.5px]">
                    Featured
                  </span>
                  <span>{post.date}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </PageBand>
    </>
  );
}

/* ==================== /releases (EXACT 3-column zed.dev/releases!) ==================== */
const RELEASE_VERSIONS = [
  "1.32.0", "1.31.0", "1.30.2", "1.29.3", "1.29.2", "1.29.1",
  "1.28.1", "1.27.0", "1.26.2", "1.25.3", "1.25.2", "1.24.4",
];

export function ReleasesPage() {
  const [channel, setChannel] = useState<"stable" | "preview">("stable");
  const [selectedVer, setSelectedVer] = useState("1.32.0");

  const current =
    RELEASES_DATA.find((r) => r.version === selectedVer) ||
    (channel === "preview" ? RELEASES_DATA[3] : RELEASES_DATA[0]);

  return (
    <>
      <PageHero
        title={<span className="text-[#8cb4ff]">Releases</span> as unknown as string}
        subtitle="Keep up with the weekly Zed releases."
        align="center"
      />

      <SectionFrame minHeightClass="min-h-fit" bottomNodes={true}>
        <div className="grid grid-cols-1 lg:grid-cols-[210px_1fr_220px] min-h-[760px]">
          {/* Left: Channel & Version List */}
          <aside className="border-b lg:border-b-0 lg:border-r border-offgray-200/70 dark:border-offgray-800/70 p-5 space-y-6 text-[13px]">
            <div className="space-y-1">
              <p className="font-code text-[10px] uppercase tracking-[0.14em] text-offgray-400 px-2 pb-1">
                CHANNEL
              </p>
              {(["stable", "preview"] as const).map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onClick={() => {
                    setChannel(ch);
                    setSelectedVer(ch === "stable" ? "1.32.0" : "0.219.0-pre");
                  }}
                  className={`w-full text-left px-2.5 py-1.5 rounded-xs transition-colors ${
                    channel === ch
                      ? "bg-blue-600/20 text-blue-300 border-l-2 border-blue-400"
                      : "text-offgray-500 dark:text-offgray-300 hover:bg-offgray-100 dark:hover:bg-white/5"
                  }`}
                >
                  {ch === "stable" ? "Stable Releases" : "Preview Releases"}
                </button>
              ))}
            </div>

            <div className="space-y-0.5">
              <p className="font-code text-[10px] uppercase tracking-[0.14em] text-offgray-400 px-2 pb-1">
                VERSIONS
              </p>
              <div className="max-h-[420px] overflow-y-auto space-y-0.5 no-scrollbar">
                {RELEASE_VERSIONS.map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setSelectedVer(v)}
                    className={`block w-full text-left px-2.5 py-1 rounded-xs font-code text-[12.5px] transition-colors ${
                      selectedVer === v
                        ? "bg-blue-600/15 text-blue-300"
                        : "text-offgray-500 dark:text-offgray-400 hover:text-black dark:hover:text-white"
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Center: Month heading + Download Matrix + Features & Bug Fixes */}
          <article className="p-6 sm:p-8 lg:p-10 space-y-6 min-w-0">
            <p className="font-code text-[12.5px] text-offgray-400 pb-2 border-b border-offgray-200/70 dark:border-offgray-800/70">
              December 2026
            </p>

            <div className="rounded-sm border border-offgray-200/80 dark:border-offgray-800 bg-white/40 dark:bg-[#121418] p-5 sm:p-6 space-y-5">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-code text-[18px] text-black dark:text-white">
                  {selectedVer}
                </h2>
                <span className="font-code text-[12px] text-offgray-400">{current.date}</span>
              </div>

              {/* 3-OS Quick Download Matrix (exact zed.dev/releases!) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { os: "macOS", a: "Apple Silicon", b: "Intel Chip" },
                  { os: "Windows", a: "Intel/AMD", b: "ARM64" },
                  { os: "Linux", a: "X86_64", b: "AArch64" },
                ].map((card) => (
                  <div
                    key={card.os}
                    className="rounded-sm border border-offgray-200/80 dark:border-offgray-800 overflow-hidden text-center text-[12px]"
                  >
                    <div className="py-2 bg-offgray-100/70 dark:bg-[#171a20] text-black dark:text-white font-medium">
                      {card.os}
                    </div>
                    <Link
                      to="/download"
                      className="block py-2 text-blue-400 hover:bg-blue-500/10 border-t border-offgray-200/70 dark:border-offgray-800 transition-colors"
                    >
                      ↓ {card.a}
                    </Link>
                    <Link
                      to="/download"
                      className="block py-2 text-blue-400 hover:bg-blue-500/10 border-t border-offgray-200/70 dark:border-offgray-800 transition-colors"
                    >
                      ↓ {card.b}
                    </Link>
                  </div>
                ))}
              </div>

              <p className="text-[14px] text-offgray-600 dark:text-offgray-300 leading-relaxed">
                This week&apos;s release includes a quick way to compare new themes with your
                current one as you browse the theme picker, a way to switch between staged and
                unstaged changes in a single-file Git diff, and performance improvements across the
                app.
              </p>

              <div className="space-y-3 pt-2">
                <h3 className="font-plex-serif text-[22px] text-black dark:text-white">Features</h3>
                <div className="space-y-2 text-[13.5px] text-offgray-600 dark:text-offgray-300">
                  <p className="font-plex-serif text-[16px] text-black dark:text-white">Git</p>
                  <ul className="space-y-2 list-disc pl-5">
                    {current.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </article>

          {/* Right: Pin Board & Recent Big Releases (exact zed.dev!) */}
          <aside className="hidden lg:block p-6 space-y-6 text-[13px]">
            <div className="space-y-3">
              <Link
                to="/roadmap"
                className="inline-flex items-center gap-1.5 text-black dark:text-white hover:text-blue-400 transition-colors"
              >
                <Pin className="size-3.5 text-blue-400" />
                <span>Pin Board</span>
              </Link>

              <div className="space-y-2">
                <p className="text-offgray-400">General:</p>
                <ul className="space-y-1.5 text-blue-400">
                  <li><Link to="/roadmap" className="hover:underline">↳ View Roadmap</Link></li>
                  <li><Link to="/faq" className="hover:underline">↳ View FAQ</Link></li>
                  <li><Link to="/community" className="hover:underline">↳ Join the Community</Link></li>
                </ul>
              </div>

              <div className="space-y-2 pt-3 border-t border-offgray-200/70 dark:border-offgray-800">
                <p className="text-offgray-400">Recent Big Releases:</p>
                <ul className="space-y-1.5 text-blue-400">
                  <li><Link to="/delta" className="hover:underline">↳ Parallel Agents</Link></li>
                  <li><Link to="/blog" className="hover:underline">↳ Zeta 2</Link></li>
                  <li><Link to="/windows" className="hover:underline">↳ Zed for Windows</Link></li>
                  <li><Link to="/debugger" className="hover:underline">↳ The Debugger</Link></li>
                  <li><Link to="/git" className="hover:underline">↳ Git Support</Link></li>
                  <li><Link to="/remote-development" className="hover:underline">↳ Remote Development</Link></li>
                </ul>
              </div>

              <div className="space-y-2 pt-3 border-t border-offgray-200/70 dark:border-offgray-800">
                <p className="text-offgray-400">Yearly Recaps:</p>
                <ul className="space-y-1.5 text-blue-400">
                  <li><Link to="/recaps" className="hover:underline">↳ 2024</Link></li>
                  <li><Link to="/recaps" className="hover:underline">↳ 2025</Link></li>
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </SectionFrame>
    </>
  );
}

/* ==================== /roadmap (EXACT 2-column zed.dev/roadmap!) ==================== */
const ROADMAP_IN_PROGRESS = [
  { title: "Instant Sharing", status: "In Progress", desc: "Hand out a link to let anyone view/edit the code that you're working on." },
  { title: "Code History as Context", status: "In Progress", desc: "See exactly how the code evolved, and the conversations that shaped it." },
  { title: "Async Collaboration", status: "In Progress", desc: "Work together on a branch even when you're not online at the same time." },
  { title: "Edit Tool Improvements", status: "Done", desc: "A leaner, more capable edit tool with targeted replace and delete operations." },
  { title: "Skills", status: "Done", desc: "Let the Zed Agent leverage skills to handle tasks the way you want." },
  { title: "UI for Terminal Agents", status: "Done", desc: "Leverage Zed's sidebar while running parallel terminal agents." },
];

const ROADMAP_NEXT = [
  { title: "ACP improvements", desc: "Smoother ACP interactions for Claude Agent and Codex." },
  { title: "Zed on the Web", desc: "Open projects from any device. The power of Zed wherever you are." },
  { title: "Plan Mode", desc: "Let the Zed agent plan before making changes to your code." },
  { title: "Notebooks", desc: "Interactive ways to visualize and manipulate data." },
  { title: "Hands-Free Coding", desc: "Voice commands and built-in calling for a more accessible workflow." },
];

export function RoadmapPage() {
  return (
    <>
      <PageHero
        title={<span className="text-[#8cb4ff]">Roadmap</span> as unknown as string}
        subtitle="Keep up with what the Zed team is building next."
        align="center"
        actions={
          <>
            <Link
              to="/community"
              className="zed-btn h-9 px-4 rounded-sm border border-offgray-200 dark:border-offgray-700 bg-white/70 dark:bg-[#16191f] text-sm text-black dark:text-offgray-100 inline-flex items-center gap-1.5"
            >
              Contribute to Zed <ChevronRight className="size-3.5" />
            </Link>
            <Link
              to="/jobs"
              className="zed-btn h-9 px-4 rounded-sm border border-offgray-200 dark:border-offgray-700 bg-white/70 dark:bg-[#16191f] text-sm text-black dark:text-offgray-100 inline-flex items-center gap-1.5"
            >
              Join Us <ChevronRight className="size-3.5" />
            </Link>
          </>
        }
      />

      <SectionFrame minHeightClass="min-h-fit" bottomNodes={true}>
        <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-offgray-200/70 dark:divide-offgray-800/70">
          {/* Column 1: Currently Working On */}
          <div className="p-5 sm:p-8 lg:p-10 space-y-4">
            <div className="flex items-center justify-between pb-1">
              <h2 className="font-plex-serif italic text-[15px] text-offgray-300">
                Currently Working On
              </h2>
              <span className="font-code text-[11.5px] text-offgray-400">
                {ROADMAP_IN_PROGRESS.length}
              </span>
            </div>
            <div className="space-y-3">
              {ROADMAP_IN_PROGRESS.map((item) => (
                <div
                  key={item.title}
                  className="p-4 rounded-sm border border-offgray-200/80 dark:border-offgray-800 bg-white/40 dark:bg-[#121418] space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-plex-serif text-[17px] text-black dark:text-white">
                      {item.title}
                    </h3>
                    <span
                      className={`font-code text-[11px] shrink-0 ${
                        item.status === "Done" ? "text-green-400" : "text-offgray-400"
                      }`}
                    >
                      {item.status === "Done" ? "✓ Done" : "◷ In Progress"}
                    </span>
                  </div>
                  <p className="text-[13px] text-offgray-600 dark:text-offgray-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Coming Up Next */}
          <div className="p-5 sm:p-8 lg:p-10 space-y-4">
            <div className="flex items-center justify-between pb-1">
              <h2 className="font-plex-serif italic text-[15px] text-offgray-300">
                Coming Up Next
              </h2>
              <span className="font-code text-[11.5px] text-offgray-400">
                {ROADMAP_NEXT.length}
              </span>
            </div>
            <div className="space-y-3">
              {ROADMAP_NEXT.map((item) => (
                <div
                  key={item.title}
                  className="p-4 rounded-sm border border-offgray-200/80 dark:border-offgray-800 bg-white/40 dark:bg-[#121418] space-y-1.5"
                >
                  <h3 className="font-plex-serif text-[17px] text-black dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-[13px] text-offgray-600 dark:text-offgray-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionFrame>
    </>
  );
}
