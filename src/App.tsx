import React, { useState, useEffect, useCallback } from "react";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { TrustedBySection } from "./components/TrustedBySection";
import { DeltaSection } from "./components/DeltaSection";
import { ZedSection } from "./components/ZedSection";
import { OpenSourceSection } from "./components/OpenSourceSection";
import { ExtensionsSection } from "./components/ExtensionsSection";
import { BlogSection } from "./components/BlogSection";
import { CtaSection } from "./components/CtaSection";
import { Footer } from "./components/Footer";
import { CommandMenu } from "./components/CommandMenu";
import { ActionModal } from "./components/ActionModal";
import { SectionFrame, SectionDivider } from "./components/SectionFrame";
import { useTheme } from "./hooks/useZedHooks";
import { RouterProvider, useRouter, Link } from "./router";
import {
  DownloadPage,
  PricingPage,
  BusinessPage,
  ExtensionsDirectoryPage,
  DocsPage,
  BlogPage,
  ReleasesPage,
  RoadmapPage,
} from "./pages/CorePages";
import {
  DeltaOverviewPage,
  DeltaDbPage,
  DeltaCliPage,
} from "./pages/DeltaPages";
import {
  ThemeBuilderPage,
  ComparePage,
  MigratePage,
  ZedFeaturePage,
  FaqPage,
  StatusPage,
  AgentMetricsPage,
  LanguagesPage,
  EducationPage,
  GenericContentPage,
} from "./pages/FeaturePages";
import {
  AboutPage,
  ValuesPage,
  TeamPage,
  JobsPage,
  BrandPage,
  LegalPage,
  SignUpPage,
} from "./pages/CompanyAndLegalPages";

function HomePage({
  onDownload,
  resolvedDark,
}: {
  onDownload: (p: "Zed" | "Delta") => void;
  resolvedDark: boolean;
}) {
  return (
    <>
      <HeroSection onDownload={onDownload} />
      <SectionDivider />
      <div id="trusted-section">
        <TrustedBySection />
      </div>
      <SectionDivider />
      <DeltaSection onDownload={onDownload} />
      <SectionDivider />
      <ZedSection onDownload={onDownload} />
      <SectionDivider />
      <OpenSourceSection />
      <SectionDivider />
      <ExtensionsSection />
      <SectionDivider />
      <BlogSection />
      <SectionDivider />
      <CtaSection onDownload={onDownload} resolvedDark={resolvedDark} />
    </>
  );
}

function RouteView({
  onDownload,
  onOpenSignUp,
  resolvedDark,
}: {
  onDownload: (p: "Zed" | "Delta") => void;
  onOpenSignUp: () => void;
  resolvedDark: boolean;
}) {
  const { pathname } = useRouter();

  if (pathname === "/" || pathname === "") {
    return <HomePage onDownload={onDownload} resolvedDark={resolvedDark} />;
  }
  if (pathname === "/download") return <DownloadPage onDownload={onDownload} />;
  if (pathname === "/pricing") return <PricingPage onDownload={onDownload} onOpenSignUp={onOpenSignUp} />;
  if (pathname === "/business") return <BusinessPage onOpenSignUp={onOpenSignUp} />;
  if (pathname === "/extensions") return <ExtensionsDirectoryPage />;
  if (pathname.startsWith("/extensions/")) {
    return <ExtensionsDirectoryPage initialSlug={pathname.slice("/extensions/".length)} />;
  }
  if (pathname === "/docs") return <DocsPage />;
  if (pathname.startsWith("/docs/")) {
    return <DocsPage sectionId={pathname.slice("/docs/".length)} />;
  }
  if (pathname === "/blog") return <BlogPage />;
  if (pathname.startsWith("/blog/")) {
    return <BlogPage slug={pathname.slice("/blog/".length)} />;
  }
  if (pathname === "/releases") return <ReleasesPage />;
  if (pathname === "/roadmap") return <RoadmapPage />;
  if (pathname === "/delta") return <DeltaOverviewPage onDownload={onDownload} />;
  if (pathname === "/deltadb") return <DeltaDbPage onDownload={onDownload} />;
  if (pathname === "/cli") return <DeltaCliPage onDownload={onDownload} />;
  if (pathname === "/themes") return <ThemeBuilderPage />;
  if (pathname === "/compare") return <ComparePage />;
  if (pathname === "/migrate") return <MigratePage />;
  if (pathname === "/debugger") return <ZedFeaturePage kind="debugger" />;
  if (pathname === "/git") return <ZedFeaturePage kind="git" />;
  if (pathname === "/remote-development") return <ZedFeaturePage kind="remote" />;
  if (pathname === "/windows") return <ZedFeaturePage kind="windows" />;
  if (pathname === "/languages") return <LanguagesPage onDownload={onDownload} />;
  if (pathname === "/education") return <EducationPage onOpenSignUp={onOpenSignUp} />;
  if (pathname === "/jobs") return <JobsPage onOpenSignUp={onOpenSignUp} />;
  if (pathname === "/about") return <AboutPage />;
  if (pathname === "/values") return <ValuesPage />;
  if (pathname === "/team") return <TeamPage />;
  if (pathname === "/brand") return <BrandPage />;
  if (pathname === "/terms") return <LegalPage kind="terms" />;
  if (pathname === "/privacy") return <LegalPage kind="privacy" />;
  if (pathname === "/attributions") return <LegalPage kind="attributions" />;
  if (pathname === "/cla") return <LegalPage kind="cla" />;
  if (pathname === "/sign_up" || pathname === "/sign-up") {
    return <SignUpPage onOpenSignUp={onOpenSignUp} />;
  }
  if (pathname === "/faq") return <FaqPage />;
  if (pathname === "/status") return <StatusPage />;
  if (pathname === "/agent-metrics") return <AgentMetricsPage />;

  const genericKeys = [
    "community",
    "events",
    "press",
    "support",
    "user-stories",
    "agentic-engineering",
    "recaps",
  ] as const;

  const matched = genericKeys.find((k) => pathname === `/${k}`);
  if (matched) {
    return (
      <GenericContentPage
        pageKey={matched}
        onDownload={onDownload}
        onOpenSignUp={onOpenSignUp}
      />
    );
  }

  // Friendly 404 fallback inside our architectural frame
  return (
    <SectionFrame minHeightClass="min-h-[520px]" bottomNodes={true}>
      <div className="px-6 py-24 flex flex-col items-center justify-center text-center gap-4">
        <span className="font-code text-[11px] uppercase tracking-[0.14em] text-blue-400">
          404 · PAGE NOT FOUND
        </span>
        <h1 className="font-plex-serif h1 high-contrast-text">
          Nothing lives at {pathname}
        </h1>
        <p className="text-[14.5px] text-offgray-500 dark:text-offgray-400 max-w-md">
          The page you&apos;re looking for doesn&apos;t exist in this standalone Zed workspace.
        </p>
        <Link
          to="/"
          className="zed-btn h-9 px-4 rounded-sm bg-blue-700 hover:bg-blue-600 text-white text-sm inline-flex items-center"
        >
          Return Home
        </Link>
      </div>
    </SectionFrame>
  );
}

function AppShell() {
  const { theme: themeMode, resolvedDark, setTheme, toggleTheme } = useTheme();
  const { pathname } = useRouter();
  const [commandMenuOpen, setCommandMenuOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"signup" | "download" | null>(null);
  const [downloadProduct, setDownloadProduct] = useState<"Zed" | "Delta">("Zed");
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  const showNotice = useCallback((msg: string) => {
    setStatusNotice(msg);
    setTimeout(() => setStatusNotice((cur) => (cur === msg ? null : cur)), 2400);
  }, []);

  const handleDownload = useCallback((product: "Zed" | "Delta") => {
    setDownloadProduct(product);
    setModalMode("download");
  }, []);

  // Global keyboard shortcuts (Cmd/Ctrl+Shift+P, Cmd/Ctrl+K, S, Z, D, Esc)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === "p") {
        e.preventDefault();
        setCommandMenuOpen((v) => !v);
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandMenuOpen((v) => !v);
        return;
      }
      if (e.key === "Escape") {
        setModalMode(null);
        return;
      }
      if (isInput || commandMenuOpen || modalMode) return;

      if (e.key.toLowerCase() === "s" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        setModalMode("signup");
      } else if (e.key.toLowerCase() === "z" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        handleDownload("Zed");
      } else if (e.key.toLowerCase() === "d" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        handleDownload("Delta");
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [commandMenuOpen, modalMode, handleDownload]);

  return (
    <div className="relative overflow-clip min-h-screen">
      {/* Subtle noise grain overlay across entire page */}
      <div className="zed-noise-overlay pointer-events-none fixed inset-0 [z-index:-1] opacity-[0.03] dark:opacity-[0.015]" />

      {/* Architectural left & right nav-background strips */}
      <div className="shrink-0 h-full w-4 sm:w-6 md:w-12 nav-background absolute top-0 z-[-1] left-0" />
      <div className="shrink-0 h-full w-4 sm:w-6 md:w-12 nav-background absolute top-0 z-[-1] right-0" />

      <div className="relative flex min-h-screen w-full flex-none flex-col justify-between overflow-x-clip">
        {!pathname.startsWith("/docs") && (
          <Header
            onOpenCommandMenu={() => setCommandMenuOpen(true)}
            onOpenSignUp={() => setModalMode("signup")}
            resolvedDark={resolvedDark}
            onToggleTheme={toggleTheme}
            onDownload={handleDownload}
            showDownloadButton={pathname !== "/"}
          />
        )}

        <main data-homepage={pathname === "/" ? "true" : undefined} className="flex-1">
          <RouteView
            onDownload={handleDownload}
            onOpenSignUp={() => setModalMode("signup")}
            resolvedDark={resolvedDark}
          />
        </main>

        <Footer
          onOpenCommandMenu={() => setCommandMenuOpen(true)}
          onOpenSignUp={() => setModalMode("signup")}
          variant={pathname === "/" ? "dark" : "accent"}
        />
      </div>

      {/* Global Command Menu */}
      <CommandMenu
        open={commandMenuOpen}
        onClose={() => setCommandMenuOpen(false)}
        themeMode={themeMode}
        onSetTheme={setTheme}
        resolvedDark={resolvedDark}
        onDownload={handleDownload}
        onOpenSignUp={() => setModalMode("signup")}
      />

      {/* Sign Up / Download Modal */}
      <ActionModal
        mode={modalMode}
        product={downloadProduct}
        onClose={() => setModalMode(null)}
      />

      {/* Subtle notification toast */}
      {statusNotice && (
        <div className="fixed bottom-5 right-5 z-[300] px-3.5 py-2 rounded-sm border border-offgray-200 dark:border-offgray-800 bg-white/95 dark:bg-offgray-1000/95 backdrop-blur-md text-xs font-code text-black dark:text-white shadow-xl animate-fade-in">
          {statusNotice}
        </div>
      )}
    </div>
  );
}

export function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}

export default App;
