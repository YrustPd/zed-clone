import React, { useState } from "react";
import { Check, MapPin, Briefcase, Copy } from "lucide-react";
import { PageBand } from "../components/PageShell";
import { CompanyLayout, LegalLayout } from "./RealLayouts";
import { ZedWordmark, CTA_ZED_LOGO, RawSvg } from "../components/SvgAssets";
import { Link } from "../router";
import { JOB_OPENINGS } from "../data/sitePagesData";

/* ==================== /about (EXACT zed.dev/about) ==================== */
export function AboutPage() {
  const principles = [
    {
      title: "Mission-critical tools should be hyper-responsive",
      body: "When you move the cursor or type a character, you should see pixels on the next refresh of your display—every time. Even sub-perceptual pauses add up over the course of a day to create unnecessary stress.",
    },
    {
      title: "Real-time collaboration produces better software",
      body: "Software is a team sport. Instant multiplayer editing, shared terminals, and voice chat remove the friction between thinking together and building together.",
    },
    {
      title: "Conversations should happen close to code",
      body: "Context gets lost when discussions live far away from the code that sparked them. With Delta and DeltaDB, agent threads and human reviews stay anchored to the codebase permanently.",
    },
    {
      title: "Your editor should disappear",
      body: "The best tools get out of your way so you stay in flow. Minimal chrome, crisp typography, and keyboard-first ergonomics keep your attention on the problem.",
    },
  ];

  return (
    <CompanyLayout active="About">
      <div className="space-y-8 max-w-2xl">
        <h1 className="font-plex-serif text-[36px] font-light text-[#8cb4ff] leading-tight">
          Our Vision
        </h1>

        <div className="space-y-5 text-[15px] text-offgray-600 dark:text-offgray-300 leading-relaxed">
          <p>
            We&apos;re Zed Industries, a small and passionate team with a vision for building the
            world&apos;s best text editor—for you, and for your team.
          </p>
          <p>
            Zed isn&apos;t our first editor. It&apos;s the culmination of more than a decade of
            experience building tools for developers. We created the hackable text editor, Atom,
            and the pioneering software platform that launched an entirely new generation of
            desktop apps, Electron. We also built Tree-sitter, an advanced syntax parsing framework
            used by the most popular editors in the world. Building tools that matter is in our
            DNA.
          </p>
          <p>
            Now, we&apos;re building something new again with that same drive and a new vision. We
            believe the best software is handcrafted, with unparalleled attention to detail. We
            believe software development is better when it&apos;s a shared experience. We believe
            there&apos;s a better way to write software—and this is just the start of the adventure.
          </p>
        </div>

        <hr className="border-offgray-200/70 dark:border-offgray-800/70" />

        <p className="text-[14.5px] text-offgray-500 dark:text-offgray-400">
          We think there&apos;s a better way to write code, and it starts with the following
          assumptions.
        </p>

        <div className="space-y-7 pt-2">
          {principles.map((p) => (
            <section key={p.title} className="space-y-2">
              <h2 className="font-plex-serif text-[23px] font-light text-black dark:text-white">
                {p.title}
              </h2>
              <p className="text-[14.5px] text-offgray-600 dark:text-offgray-300 leading-relaxed">
                {p.body}
              </p>
            </section>
          ))}
        </div>

        <div className="pt-6 border-t border-offgray-200/70 dark:border-offgray-800/70 space-y-3">
          <h2 className="font-plex-serif text-[21px] text-black dark:text-white">Our Investors</h2>
          <div className="flex flex-wrap gap-3 font-code text-[12.5px] text-offgray-400">
            {["Sequoia Capital", "Threshold Ventures", "Root Ventures", "Haystack"].map((inv) => (
              <span
                key={inv}
                className="px-3 py-1.5 rounded-sm border border-offgray-200 dark:border-offgray-800 bg-white/40 dark:bg-[#121418]"
              >
                {inv}
              </span>
            ))}
          </div>
        </div>
      </div>
    </CompanyLayout>
  );
}

/* ==================== /values (EXACT zed.dev/values) ==================== */
export function ValuesPage() {
  const values = [
    { title: "Shipping", line1: "Don't just talk about it. Do it!", line2: "We are only as good as our last ship." },
    { title: "Craftsmanship", line1: "Sweat the details and get it right.", line2: "Leave the codebase better than you found it." },
    { title: "Collaboration", line1: "Build together, not in silos.", line2: "Share context early and review with empathy." },
    { title: "Autonomy", line1: "Own outcomes end to end.", line2: "Trust teammates to make high-leverage decisions." },
    { title: "Intensity", line1: "Care deeply about the mission.", line2: "Focus relentlessly on what moves the needle." },
    { title: "Humility", line1: "Stay curious and keep learning.", line2: "Great ideas can come from anywhere." },
  ];

  return (
    <CompanyLayout active="Values">
      <div className="space-y-8 max-w-2xl">
        <div className="space-y-2">
          <h1 className="font-plex-serif text-[36px] font-light text-[#8cb4ff] leading-tight">
            Our Team Values
          </h1>
          <p className="text-[15px] text-offgray-600 dark:text-offgray-300">
            We work best with teammates who embody the following values.
          </p>
        </div>

        <div className="divide-y divide-offgray-200/70 dark:divide-offgray-800/70">
          {values.map((v) => (
            <section key={v.title} className="py-5 space-y-1.5">
              <h2 className="font-plex-serif text-[22px] font-light text-black dark:text-white">
                {v.title}
              </h2>
              <p className="text-[14.5px] text-offgray-700 dark:text-offgray-200">{v.line1}</p>
              <p className="text-[13.5px] text-offgray-500 dark:text-offgray-400">{v.line2}</p>
            </section>
          ))}
        </div>
      </div>
    </CompanyLayout>
  );
}

/* ==================== /team (EXACT zed.dev/team) ==================== */
export function TeamPage() {
  const members = [
    {
      name: "Nathan Sobo",
      role: "CEO & CO-FOUNDER",
      avatar: "/img/avatars/nathan.jpg",
      bio: "Nathan joined GitHub in late 2011 to build the Atom text editor, and he led the Atom team until 2018. He also co-led development of Teletype for Atom, pioneering one of the first production uses of conflict-free replicated data types for collaborative coding.",
    },
    {
      name: "Antonio Scandurra",
      role: "CO-FOUNDER & PRINCIPAL ENGINEER",
      avatar: "/img/avatars/antonio.jpg",
      bio: "Antonio architects Zed's distributed systems, CRDT synchronization engine, and DeltaDB causal history graph.",
    },
    {
      name: "Max Brunsfeld",
      role: "CTO & CO-FOUNDER",
      avatar: "/img/avatars/max.png",
      bio: "Max created Tree-sitter, the incremental parsing library used across Zed, Delta, GitHub, Neovim, and Helix.",
    },
    {
      name: "Mikayla Maki",
      role: "STAFF ENGINEER",
      avatar: "/img/avatars/nathan-gh.png",
      bio: "Core editor systems, GPUI rendering architecture, and developer ergonomics.",
    },
    {
      name: "Joseph Lyons",
      role: "PRODUCT & ENGINEERING",
      avatar: "/img/avatars/joseph-gh.png",
      bio: "Product direction, monthly Diff roundups, release coordination, and community programs.",
    },
    {
      name: "Richard Feldman",
      role: "SOFTWARE ARCHITECT",
      avatar: "/img/avatars/richard-gh.png",
      bio: "Language tooling, compiler-grade editor workflows, and Delta developer experience.",
    },
  ];

  return (
    <CompanyLayout active="Team">
      <div className="space-y-8">
        <h1 className="font-plex-serif text-[36px] font-light text-[#8cb4ff] leading-tight">
          The Team
        </h1>

        <div className="divide-y divide-offgray-200/70 dark:divide-offgray-800/70">
          {members.map((m) => (
            <section key={m.name} className="py-7 flex flex-col sm:flex-row gap-5 items-start">
              <img
                src={m.avatar}
                alt={m.name}
                className="size-20 rounded-sm object-cover border border-offgray-200 dark:border-offgray-800 shrink-0"
              />
              <div className="space-y-2">
                <div>
                  <h2 className="font-plex-serif text-[23px] font-light text-black dark:text-white">
                    {m.name}
                  </h2>
                  <p className="font-code text-[10.5px] uppercase tracking-[0.14em] text-blue-400 mt-0.5">
                    {m.role}
                  </p>
                </div>
                <p className="text-[14px] text-offgray-600 dark:text-offgray-300 leading-relaxed max-w-xl">
                  {m.bio}
                </p>
              </div>
            </section>
          ))}
        </div>
      </div>
    </CompanyLayout>
  );
}

/* ==================== /jobs (EXACT zed.dev/jobs) ==================== */
export function JobsPage({ onOpenSignUp }: { onOpenSignUp: () => void }) {
  const [applied, setApplied] = useState<string | null>(null);

  return (
    <CompanyLayout active="Jobs">
      <div className="space-y-8 max-w-3xl">
        <h1 className="font-plex-serif text-[36px] font-light text-[#8cb4ff] leading-tight">
          Join the Zed Team
        </h1>

        <div className="space-y-3">
          <h2 className="font-plex-serif text-[22px] text-black dark:text-white">Open Positions</h2>
          <p className="text-[14.5px] text-offgray-600 dark:text-offgray-300 leading-relaxed">
            Zed is a company for developers, by developers. All 3 of our founders have spent years
            in the trenches writing software and still do it almost every single day. We know the
            only way to build the world&apos;s best code editor is by staying close to the craft.
          </p>
        </div>

        <div className="space-y-4">
          {JOB_OPENINGS.map((job) => (
            <div
              key={job.id}
              className="p-5 rounded-sm border border-offgray-200/80 dark:border-offgray-800 bg-white/40 dark:bg-[#121418] space-y-3"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-plex-serif text-[19px] text-black dark:text-white">
                    {job.title}
                  </h3>
                  <div className="flex flex-wrap gap-3 mt-1 text-[12px] text-offgray-400">
                    <span className="inline-flex items-center gap-1">
                      <Briefcase className="size-3" />
                      {job.department}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="size-3" />
                      {job.location}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setApplied(job.id)}
                  className="zed-btn h-8 px-3.5 rounded-sm bg-blue-600 hover:bg-blue-500 text-white text-[13px]"
                >
                  {applied === job.id ? "Started ✓" : "Apply"}
                </button>
              </div>
              <p className="text-[13.5px] text-offgray-600 dark:text-offgray-300 leading-relaxed">
                {job.summary}
              </p>
            </div>
          ))}
        </div>
      </div>
    </CompanyLayout>
  );
}

/* ==================== /brand (EXACT zed.dev/brand) ==================== */
export function BrandPage() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copySvg = (key: string) => {
    const el = document.querySelector("header svg");
    if (el) navigator.clipboard?.writeText(el.outerHTML).catch(() => {});
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1600);
  };

  return (
    <CompanyLayout active="Brand">
      <div className="space-y-8 max-w-2xl">
        <div className="space-y-3">
          <h1 className="font-plex-serif text-[36px] font-light text-[#8cb4ff] leading-tight">
            The Zed Brand
          </h1>
          <p className="text-[14.5px] text-offgray-600 dark:text-offgray-300 leading-relaxed">
            The text editor is called &ldquo;Zed&rdquo;. The company that develops Zed is called
            &ldquo;Zed Industries&rdquo;. Both of them should always be capitalized when referred
            to.
          </p>
        </div>

        <div className="space-y-4 pt-2">
          <h2 className="font-plex-serif text-[22px] text-black dark:text-white">Logo</h2>
          <p className="text-[14px] text-offgray-600 dark:text-offgray-300 leading-relaxed">
            The Zed logo and wordmark can be used in three colors: brand blue, full white, and full
            black. Click any variant below to copy its SVG directly to your clipboard.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { key: "brand", label: "Brand Blue", box: "bg-[#1348dc] text-white" },
              { key: "dark", label: "Dark Surface", box: "bg-[#111216] text-white" },
              { key: "light", label: "Light Surface", box: "bg-[#f5f4f3] text-black" },
            ].map((v) => (
              <button
                key={v.key}
                type="button"
                onClick={() => copySvg(v.key)}
                className={`group rounded-sm border border-offgray-200/80 dark:border-offgray-800 overflow-hidden text-left transition-all hover:border-blue-400 ${v.box}`}
              >
                <div className="h-28 flex items-center justify-center p-6">
                  <ZedWordmark className="h-[28px] w-auto" />
                </div>
                <div className="px-3 py-2 border-t border-current/15 flex items-center justify-between font-code text-[11px]">
                  <span>{v.label}</span>
                  <span className="inline-flex items-center gap-1 opacity-80">
                    {copiedKey === v.key ? <Check className="size-3 text-green-400" /> : <Copy className="size-3" />}
                    {copiedKey === v.key ? "Copied" : "Copy SVG"}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3 pt-4 border-t border-offgray-200/70 dark:border-offgray-800">
          <h2 className="font-plex-serif text-[22px] text-black dark:text-white">Trademark</h2>
          <p className="text-[14px] text-offgray-600 dark:text-offgray-300 leading-relaxed">
            Please do not alter, rotate, or recolor the Zed mark outside the approved variants
            above. Reach out via our Support page for press or partnership usage questions.
          </p>
        </div>
      </div>
    </CompanyLayout>
  );
}

/* ==================== /terms, /privacy, /attributions, /cla (EXACT LegalLayout!) ==================== */
export function LegalPage({ kind }: { kind: "terms" | "privacy" | "attributions" | "cla" }) {
  const content = {
    terms: {
      title: "General Terms of Service",
      sections: [
        {
          h: "1. Definitions",
          p: "These General Terms of Service govern your access to Zed Desktop, Delta Cloud, and related Zed Industries services. By creating an account or downloading Zed, you agree to these terms.",
        },
        {
          h: "2. Use of Products",
          p: "Zed Desktop is open source under GPLv3 and Apache-2.0 licenses. Hosted collaboration, team sync, and Delta Cloud Runners are provided subject to your selected plan.",
        },
        {
          h: "3. Customer Data and Output",
          p: "You retain 100% ownership of all source code, prompts, agent threads, and generated outputs. Zed Industries claims no intellectual property rights over Customer Data.",
        },
        {
          h: "4. Data Sharing and Zero Retention",
          p: "Zero-data-retention agreements apply to all managed AI inference endpoints. Your private repositories are never used to train foundation models.",
        },
      ],
    },
    privacy: {
      title: "Open by design, private by default",
      sections: [
        {
          h: "Diagnostics that help, not data that follows",
          p: "We don't want your data. We want to build a great editor. Zed only collects what's needed to fix bugs and improve performance, and only if you say yes. No tracking, no tricks.",
        },
        {
          h: "Your code stays yours",
          p: "Local files never leave your machine unless you explicitly join a multiplayer channel, connect a remote SSH host, or invoke an AI agent.",
        },
        {
          h: "You're in control",
          p: "Disable telemetry completely at any time by setting `\"telemetry\": { \"metrics\": false, \"diagnostics\": false }` in ~/.config/zed/settings.json.",
        },
      ],
    },
    attributions: {
      title: "Attributions",
      sections: [
        {
          h: "Zed.dev Fonts",
          p: "iA Writer Quattro S — iA (SIL Open Font License 1.1). IBM Plex Sans & IBM Plex Serif — IBM (SIL Open Font License 1.1). Lilex — Mikhael Khrustik (SIL Open Font License 1.1).",
        },
        {
          h: "Open Source Core",
          p: "Tree-sitter (MIT), Tokio (MIT), Language Server Protocol & Debug Adapter Protocol specifications (MIT), Lucide Icons (ISC), and the Rust standard ecosystem.",
        },
      ],
    },
    cla: {
      title: "Zed Contributor License and Feedback Agreement",
      sections: [
        {
          h: "Welcome to our Contributor License Agreement",
          p: "Thank you for your interest in contributing to Zed, GPUI, Tree-sitter, and Delta. This agreement clarifies the intellectual property license granted with contributions from any person or entity.",
        },
        {
          h: "You retain your copyright",
          p: "You remain the full copyright owner of your contributions while granting Zed Industries a perpetual, worldwide, non-exclusive, royalty-free license to distribute your contribution under our open-source licenses.",
        },
      ],
    },
  }[kind];

  return (
    <LegalLayout>
      <div className="space-y-7">
        <h1 className="font-plex-serif text-[34px] font-light text-[#8cb4ff] leading-tight">
          {content.title}
        </h1>
        {content.sections.map((sec) => (
          <section key={sec.h} className="space-y-2">
            <h2 className="font-plex-serif text-[21px] font-light text-black dark:text-white">
              {sec.h}
            </h2>
            <p className="text-[14.5px] text-offgray-600 dark:text-offgray-300 leading-relaxed">
              {sec.p}
            </p>
          </section>
        ))}
      </div>
    </LegalLayout>
  );
}

/* ==================== /sign_up (EXACT zed.dev/sign_up!) ==================== */
export function SignUpPage({ onOpenSignUp }: { onOpenSignUp: () => void }) {
  const [agreed, setAgreed] = useState(true);
  const [updates, setUpdates] = useState(true);

  return (
    <PageBand className="min-h-[calc(100vh-58px)] flex items-center justify-center px-5 py-16">
      <div className="w-full max-w-[400px] rounded-sm border border-offgray-200/80 dark:border-offgray-800 bg-white/60 dark:bg-[#121418] p-7 space-y-5 shadow-2xl">
        <div className="flex flex-col items-center text-center gap-3">
          <div className="size-12 rounded-[11px] bg-[#17181c] border border-white/10 flex items-center justify-center">
            <RawSvg spec={CTA_ZED_LOGO} className="size-7" />
          </div>
          <h1 className="font-plex-serif text-[26px] font-light text-black dark:text-white">
            Welcome to Zed
          </h1>
          <p className="text-[12.5px] text-offgray-500 dark:text-offgray-400 leading-relaxed">
            Before signing up, ensure you agree with Zed&apos;s{" "}
            <Link to="/terms" className="text-blue-400 hover:underline">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link to="/privacy" className="text-blue-400 hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
        </div>

        <div className="space-y-2.5 text-[13px] text-offgray-700 dark:text-offgray-200">
          <label className="flex items-center gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={agreed}
              onChange={() => setAgreed(!agreed)}
              className="size-4 accent-blue-600"
            />
            <span>I agree to the Terms of Service</span>
          </label>
          <label className="flex items-center gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={updates}
              onChange={() => setUpdates(!updates)}
              className="size-4 accent-blue-600"
            />
            <span>Send me release notes and Zed product updates.</span>
          </label>
        </div>

        <button
          type="button"
          disabled={!agreed}
          onClick={onOpenSignUp}
          className="zed-btn w-full h-10 rounded-sm bg-[#1b1f26] hover:bg-[#242933] disabled:opacity-40 border border-offgray-700 text-white text-sm flex items-center justify-center gap-2"
        >
          Sign Up with GitHub
        </button>

        <p className="text-center text-[12.5px] text-offgray-400">
          Already have an account?{" "}
          <button
            type="button"
            onClick={onOpenSignUp}
            className="text-blue-400 hover:underline"
          >
            Sign In
          </button>
          .
        </p>
      </div>
    </PageBand>
  );
}
