import React, { useEffect, useRef, useState, useCallback } from "react";
import { ChevronDown, ChevronRight, Menu, Search, ArrowLeft } from "lucide-react";
import { ZedWordmark } from "./SvgAssets";
import { CornerNode } from "./SectionFrame";
import { Link, useRouter } from "../router";

interface HeaderProps {
  onOpenCommandMenu: () => void;
  onOpenSignUp: () => void;
  resolvedDark: boolean;
  onToggleTheme: () => void;
  onDownload: (product: "Zed" | "Delta") => void;
  showDownloadButton?: boolean;
}

const NAV_BUTTON_BASE =
  "group select-none text-sm tracking-tight rounded-sm flex gap-1.5 items-center justify-center text-nowrap border fv-style lg:active:not-disabled:translate-y-px lg:active:not-disabled:scale-[.99] text-black dark:text-offgray-50 border-transparent hover:bg-offgray-50/80 dark:hover:bg-offgray-500/10 h-8 transition-colors duration-150";

const PRODUCTS_GROUPS = [
  {
    label: "ZED",
    items: [
      { title: "Debugger", desc: "Native debugging support", href: "/debugger" },
      { title: "Git Support", desc: "Stage, branch, commit, and more", href: "/git" },
      { title: "Remote Development", desc: "Run just Zed in your computer", href: "/remote-development" },
      { title: "Parallel Agents", desc: "Work with multiple isolated agents", href: "/delta" },
      { title: "Windows", desc: "Fast, native, and ready for your team", href: "/windows" },
    ],
  },
  {
    label: "DELTA",
    items: [
      { title: "Code Forge for Agents", desc: "Review and continue work with your agents", href: "/delta" },
      { title: "DeltaDB", desc: "A replicated database for agent work", href: "/deltadb" },
      { title: "CLI", desc: "Bring Delta to your terminal", href: "/cli" },
      { title: "Cloud Runners", desc: "Run your agents in the cloud", href: "/cli" },
      { title: "Docs", desc: "Get started with Delta", href: "/docs/deltadb" },
    ],
  },
];

const RESOURCES_GROUPS = [
  {
    label: "ZED EXTRAS",
    items: [
      { title: "Releases", desc: "New version every Wednesday", href: "/releases" },
      { title: "Roadmap", desc: "What's coming up next", href: "/roadmap" },
      { title: "Theme Builder", desc: "Create your own theme", href: "/themes" },
      { title: "Languages", desc: "All supported languages in Zed", href: "/languages" },
    ],
  },
  {
    label: "CONNECT",
    items: [
      { title: "Blog", desc: "Zed stories and news", href: "/blog" },
      { title: "Community", desc: "Get help and contribute", href: "/community" },
      { title: "Events", desc: "Meet with us", href: "/events" },
      { title: "Education", desc: "Free Zed for students", href: "/education" },
      { title: "Support", desc: "Reach out to us", href: "/support" },
    ],
  },
  {
    label: "LEARN",
    items: [
      { title: "Agentic Engineering", desc: "Conversations about AI & the future", href: "/agentic-engineering" },
      { title: "Agent Metrics", desc: "Performance data about agents & models", href: "/agent-metrics" },
      { title: "User Stories", desc: "World-class developers using Zed", href: "/user-stories" },
      { title: "FAQ", desc: "Everything you want to know", href: "/faq" },
      { title: "Migrate", desc: "From VS Code and others", href: "/migrate" },
    ],
  },
];

function Kbd({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <kbd
      aria-hidden="true"
      className={`h-5 min-w-5 max-w-max rounded-xs px-1 flex items-center justify-center gap-0.5 font-mono text-[.6875rem] text-offgray-600 dark:text-offgray-100 border border-gray-500/20 dark:border-offgray-400/10 bg-gray-50/50 dark:bg-cream-900/20 ${className}`}
    >
      {children}
    </kbd>
  );
}

type MenuGroup = {
  label: string;
  items: Array<{ title: string; desc: string; href: string }>;
};

function MegaMenu({
  groups,
  open,
  onClose,
  anchorRef,
  onMouseEnterMenu,
  onMouseLeaveMenu,
}: {
  groups: MenuGroup[];
  open: boolean;
  onClose: () => void;
  anchorRef: React.RefObject<HTMLButtonElement | null>;
  onMouseEnterMenu: () => void;
  onMouseLeaveMenu: () => void;
}) {
  const [pos, setPos] = useState({ left: 0, top: 0 });
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open || !anchorRef.current) return;
    const updatePos = () => {
      if (!anchorRef.current) return;
      const rect = anchorRef.current.getBoundingClientRect();
      const panelWidth = groups.length * 265;
      setPos({
        left: Math.max(16, Math.min(rect.left, window.innerWidth - panelWidth - 16)),
        top: rect.bottom + 6,
      });
    };
    updatePos();
    const onDoc = (e: MouseEvent) => {
      if (
        panelRef.current &&
        !panelRef.current.contains(e.target as Node) &&
        !anchorRef.current?.contains(e.target as Node)
      ) {
        onClose();
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", updatePos);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", updatePos);
    };
  }, [open, onClose, anchorRef, groups.length]);

  if (!open) return null;

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-label="Navigation menu"
      onMouseEnter={onMouseEnterMenu}
      onMouseLeave={onMouseLeaveMenu}
      className="fixed z-[200] flex bg-[#f5f4f3]/95 dark:bg-[#141518]/95 backdrop-blur-md border border-offgray-200/80 dark:border-offgray-800/80 rounded-sm shadow-2xl shadow-black/15 dark:shadow-black/60 animate-scale-in origin-top"
      style={{ left: pos.left, top: pos.top }}
    >
      {/* Invisible hover bridge above panel so moving mouse from trigger never closes menu */}
      <div className="absolute -top-3 inset-x-0 h-3" />
      {groups.map((g, gi) => (
        <div
          key={g.label}
          className={`w-[265px] py-4 ${
            gi > 0 ? "border-l border-offgray-200/70 dark:border-offgray-800/70" : ""
          }`}
        >
          <p className="px-4 pt-0.5 pb-2 font-code text-[10px] uppercase tracking-[0.14em] text-offgray-400 dark:text-offgray-500">
            {g.label}
          </p>
          <div className="flex flex-col">
            {g.items.map((item) => (
              <Link
                key={item.title}
                to={item.href}
                onClick={onClose}
                className="group/item block px-4 py-2 hover:bg-offgray-100/70 dark:hover:bg-offgray-900/60 transition-colors duration-150"
              >
                <span className="block font-plex-serif text-[14.5px] font-normal text-black dark:text-white group-hover/item:text-accent-blue dark:group-hover/item:text-blue-300 transition-colors">
                  {item.title}
                </span>
                <span className="block text-[12px] text-offgray-500 dark:text-offgray-400 leading-snug">
                  {item.desc}
                </span>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

type DrawerView = "root" | "products" | "resources";

function MobileDrawer({
  open,
  onClose,
  resolvedDark,
  onToggleTheme,
  onOpenCommandMenu,
  onDownload,
}: {
  open: boolean;
  onClose: () => void;
  resolvedDark: boolean;
  onToggleTheme: () => void;
  onOpenCommandMenu: () => void;
  onDownload: (p: "Zed" | "Delta") => void;
}) {
  const [view, setView] = useState<DrawerView>("root");
  const [dragY, setDragY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);
  const dragState = useRef({ startY: 0, startX: 0, active: false, currentY: 0 });

  // Reset to root view cleanly after close transition completes
  useEffect(() => {
    if (!open) {
      setDragY(0);
      setIsDragging(false);
      const t = setTimeout(() => setView("root"), 380);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const scrollBarW = window.innerWidth - document.documentElement.clientWidth;
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    if (scrollBarW > 0) document.body.style.paddingRight = `${scrollBarW}px`;
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    };
  }, [open, onClose]);

  const handleTouchStart = (e: React.TouchEvent) => {
    // Only start swipe-to-dismiss when at top of sheet scroll
    if (sheetRef.current && sheetRef.current.scrollTop > 2) return;
    const touch = e.touches[0];
    dragState.current = {
      startY: touch.clientY,
      startX: touch.clientX,
      active: false,
      currentY: 0,
    };
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    const dy = touch.clientY - dragState.current.startY;
    const dx = Math.abs(touch.clientX - dragState.current.startX);

    // Lock into vertical swipe-down gesture if pulling down more than horizontal
    if (!dragState.current.active) {
      if (dy > 6 && dy > dx) {
        dragState.current.active = true;
        setIsDragging(true);
      } else if (dx > 10 || dy < -10) {
        return;
      } else {
        return;
      }
    }

    if (dragState.current.active && dy > 0) {
      // Subtle rubber-band damping for native iOS/Base-UI drawer feel
      const damped = Math.pow(dy, 0.92);
      dragState.current.currentY = damped;
      setDragY(damped);
    }
  };

  const handleTouchEnd = () => {
    if (!dragState.current.active) return;
    const finalY = dragState.current.currentY;
    dragState.current.active = false;
    setIsDragging(false);
    if (finalY > 95) {
      onClose();
    } else {
      setDragY(0);
    }
  };

  if (!open) return null;

  const progress = Math.min(1, dragY / 320);
  const backdropOpacity = Math.max(0, 1 - progress);
  const pageScale = 0.98 + progress * 0.02;
  const pageTranslateY = 4 * (1 - progress);

  const slideTo = (next: DrawerView) => setView(next);

  return (
    <div className="fixed inset-0 z-[300] lg:hidden select-none">
      {/* Backdrop with swipe-linked opacity (exact Base UI cubic-bezier(0.32,0.72,0,1)) */}
      <div
        className="absolute inset-0 bg-black/45 dark:bg-black/55 backdrop-blur-[2px]"
        onClick={onClose}
        style={{
          opacity: isDragging ? backdropOpacity : undefined,
          transition: isDragging
            ? "none"
            : "opacity 420ms cubic-bezier(0.32, 0.72, 0, 1)",
          animation: !isDragging ? "fadeIn 260ms ease-out both" : undefined,
        }}
      />

      {/* Bottom Sheet Drawer with real 60fps Swipe-to-Dismiss */}
      <div
        ref={sheetRef}
        role="dialog"
        aria-label="Navigation"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
        className="absolute bottom-0 left-0 right-0 max-h-[88vh] overflow-y-auto overscroll-contain rounded-t-2xl bg-[#f5f4f3] dark:bg-[#141518] border-t border-x border-offgray-200 dark:border-offgray-800 shadow-2xl will-change-transform"
        style={{
          transform: open
            ? `translateY(${dragY}px)`
            : "translateY(100%)",
          transition: isDragging
            ? "none"
            : "transform 420ms cubic-bezier(0.32, 0.72, 0, 1)",
          animation: !isDragging
            ? "slideUp 420ms cubic-bezier(0.32, 0.72, 0, 1) both"
            : undefined,
        }}
      >
        {/* Swipe handle bar */}
        <div className="flex justify-center pt-3 pb-2 cursor-grab">
          <div className="w-10 h-1 rounded-full bg-offgray-300 dark:bg-offgray-800" />
        </div>

        {/* Smooth Sliding Multi-View Drawer Content (exact zed.dev mobile UX!) */}
        <div className="overflow-hidden">
          {view === "root" && (
            <nav className="flex flex-col px-4 pt-1 pb-5 divide-y divide-offgray-200/60 dark:divide-offgray-800/60 animate-drawer-view">
              <div className="py-1">
                {[
                  { label: "Home", to: "/" },
                  { label: "Zed", to: "/#zed-section" },
                  { label: "Delta", to: "/delta" },
                ].map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={onClose}
                    className="flex items-center justify-between py-3.5 px-1 text-[16px] text-black dark:text-white active:bg-offgray-200/50 dark:active:bg-white/5 rounded-xs transition-colors"
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="size-4 text-blue-400" />
                  </Link>
                ))}
              </div>

              <div className="py-1">
                {[
                  { label: "Products", view: "products" as DrawerView },
                  { label: "Resources", view: "resources" as DrawerView },
                ].map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => slideTo(item.view)}
                    className="w-full flex items-center justify-between py-3.5 px-1 text-[16px] text-black dark:text-white active:bg-offgray-200/50 dark:active:bg-white/5 rounded-xs transition-colors"
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="size-4 text-blue-400" />
                  </button>
                ))}
              </div>

              <div className="py-1">
                {[
                  { label: "Blog", to: "/blog" },
                  { label: "Extensions", to: "/extensions" },
                  { label: "Docs", to: "/docs" },
                  { label: "Pricing", to: "/pricing" },
                ].map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={onClose}
                    className="flex items-center justify-between py-3.5 px-1 text-[16px] text-black dark:text-white active:bg-offgray-200/50 dark:active:bg-white/5 rounded-xs transition-colors"
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="size-4 text-blue-400" />
                  </Link>
                ))}
              </div>

              <div className="pt-4 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenCommandMenu();
                  }}
                  className="w-full h-11 rounded-sm border border-offgray-200 dark:border-offgray-800 bg-white dark:bg-offgray-1000 text-[14.5px] text-black dark:text-white hover:bg-offgray-100 dark:hover:bg-offgray-900 active:scale-[0.99] transition-all flex items-center justify-center gap-2"
                >
                  <Search className="size-3.5 text-offgray-400" />
                  <span>Command Menu</span>
                  <Kbd>⌘⇧P</Kbd>
                </button>
                <button
                  type="button"
                  onClick={onToggleTheme}
                  className="w-full h-11 rounded-sm border border-offgray-200 dark:border-offgray-800 bg-white dark:bg-offgray-1000 text-[14.5px] text-black dark:text-white hover:bg-offgray-100 dark:hover:bg-offgray-900 active:scale-[0.99] transition-all"
                >
                  {resolvedDark ? "Turn Light Mode On" : "Turn Dark Mode On"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onDownload("Zed");
                  }}
                  className="w-full h-11 rounded-sm border border-blue-500/30 bg-blue-600/90 text-[14.5px] text-white active:scale-[0.99] transition-all"
                >
                  Download Zed
                </button>
              </div>
            </nav>
          )}

          {view === "resources" && (
            <nav className="flex flex-col px-4 pt-1 pb-5 animate-drawer-view">
              <button
                type="button"
                onClick={() => slideTo("root")}
                className="flex items-center gap-2 pb-3 mb-1 border-b border-offgray-200/60 dark:border-offgray-800/60 text-[13px] font-code uppercase tracking-[0.12em] text-offgray-400 hover:text-black dark:hover:text-white"
              >
                <ArrowLeft className="size-3.5 text-blue-400" />
                <span>Back to Menu</span>
              </button>

              <div className="divide-y divide-offgray-200/50 dark:divide-offgray-800/50">
                {RESOURCES_GROUPS.map((group) => (
                  <div key={group.label} className="py-3.5">
                    <p className="px-1 pb-2 font-code text-[10.5px] uppercase tracking-[0.14em] text-offgray-400 dark:text-offgray-500">
                      {group.label}
                    </p>
                    <div className="space-y-0.5">
                      {group.items.map((item) => (
                        <Link
                          key={item.title}
                          to={item.href}
                          onClick={onClose}
                          className="flex items-center justify-between py-3 px-1 text-[16px] text-black dark:text-white active:bg-offgray-200/50 dark:active:bg-white/5 rounded-xs transition-colors"
                        >
                          <span>{item.title}</span>
                          <ChevronRight className="size-4 text-blue-400" />
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => slideTo("root")}
                  className="w-full h-11 rounded-sm border border-offgray-200 dark:border-offgray-800 bg-offgray-100/70 dark:bg-offgray-900/60 text-[14.5px] text-black dark:text-white active:scale-[0.99] transition-all"
                >
                  Close Resources Menu
                </button>
              </div>
            </nav>
          )}

          {view === "products" && (
            <nav className="flex flex-col px-4 pt-1 pb-5 animate-drawer-view">
              <button
                type="button"
                onClick={() => slideTo("root")}
                className="flex items-center gap-2 pb-3 mb-1 border-b border-offgray-200/60 dark:border-offgray-800/60 text-[13px] font-code uppercase tracking-[0.12em] text-offgray-400 hover:text-black dark:hover:text-white"
              >
                <ArrowLeft className="size-3.5 text-blue-400" />
                <span>Back to Menu</span>
              </button>

              <div className="divide-y divide-offgray-200/50 dark:divide-offgray-800/50">
                {PRODUCTS_GROUPS.map((group) => (
                  <div key={group.label} className="py-3.5">
                    <p className="px-1 pb-2 font-code text-[10.5px] uppercase tracking-[0.14em] text-offgray-400 dark:text-offgray-500">
                      {group.label}
                    </p>
                    <div className="space-y-0.5">
                      {group.items.map((item) => (
                        <Link
                          key={item.title}
                          to={item.href}
                          onClick={onClose}
                          className="flex items-center justify-between py-3 px-1 text-[16px] text-black dark:text-white active:bg-offgray-200/50 dark:active:bg-white/5 rounded-xs transition-colors"
                        >
                          <span>{item.title}</span>
                          <ChevronRight className="size-4 text-blue-400" />
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => slideTo("root")}
                  className="w-full h-11 rounded-sm border border-offgray-200 dark:border-offgray-800 bg-offgray-100/70 dark:bg-offgray-900/60 text-[14.5px] text-black dark:text-white active:scale-[0.99] transition-all"
                >
                  Close Products Menu
                </button>
              </div>
            </nav>
          )}
        </div>
      </div>
    </div>
  );
}

export function Header({
  onOpenCommandMenu,
  onOpenSignUp,
  resolvedDark,
  onToggleTheme,
  onDownload,
  showDownloadButton = false,
}: HeaderProps & { showDownloadButton?: boolean }) {
  const { navigate } = useRouter();
  const [openMenu, setOpenMenu] = useState<"products" | "resources" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showCmdTip, setShowCmdTip] = useState(false);
  const productsRef = useRef<HTMLButtonElement>(null);
  const resourcesRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const scheduleCloseMenu = useCallback(() => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenu(null);
    }, 180);
  }, []);

  const cancelCloseMenu = useCallback(() => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const openDesktopMenu = useCallback(
    (menu: "products" | "resources") => {
      cancelCloseMenu();
      setOpenMenu(menu);
    },
    [cancelCloseMenu]
  );

  return (
    <>
      <header className="sticky top-0 z-[100] h-[57px] shrink-0 nav-background flex min-w-0 default-border-color border-b outer-section-node-offset">
        <CornerNode pos="bl" />
        <CornerNode pos="br" />

        {/* Left outer gutter */}
        <span className="w-4 sm:w-6 md:w-12 shrink-0 border-r lg:border-r-0 default-border-color" />
        <span className="hidden flex-1 border-x default-border-color lg:block" />

        {/* Main Nav Container */}
        <nav
          aria-label="Site's main navigation"
          className="w-full relative isolate z-[2] pl-3 lg:pl-3.5 pr-3 container-max-w flex-1 flex items-center justify-between gap-4 lg:gap-0 [--node-horizontal-offset:-3.5px]"
        >
          <CornerNode pos="bl" />
          <CornerNode pos="br" />

          {/* Left: Brand + Desktop Links */}
          <div className="flex flex-none items-center gap-2.5">
            <div className="outline-hidden rounded-xs flex flex-none items-center">
              <Link
                aria-label="Go back to homepage"
                className="fv-style rounded flex items-center"
                to="/"
              >
                <ZedWordmark className="w-auto h-[23px]" />
              </Link>
            </div>

            <ul className="hidden list-none items-center lg:flex gap-0.5 ml-1">
              <li
                onMouseEnter={() => openDesktopMenu("products")}
                onMouseLeave={scheduleCloseMenu}
              >
                <button
                  ref={productsRef}
                  type="button"
                  data-popup-open={openMenu === "products" ? "" : undefined}
                  onClick={() => setOpenMenu(openMenu === "products" ? null : "products")}
                  className={`${NAV_BUTTON_BASE} pl-2.5 pr-2 data-[popup-open]:bg-offgray-100/50 dark:data-[popup-open]:bg-offgray-500/10`}
                  aria-expanded={openMenu === "products"}
                  aria-label="Products"
                >
                  Products
                  <ChevronDown className="size-[14px] transition-transform duration-150 ease-in group-data-[popup-open]:-rotate-180" />
                </button>
              </li>
              <li
                onMouseEnter={() => openDesktopMenu("resources")}
                onMouseLeave={scheduleCloseMenu}
              >
                <button
                  ref={resourcesRef}
                  type="button"
                  data-popup-open={openMenu === "resources" ? "" : undefined}
                  onClick={() => setOpenMenu(openMenu === "resources" ? null : "resources")}
                  className={`${NAV_BUTTON_BASE} pl-2.5 pr-2 data-[popup-open]:bg-offgray-100/50 dark:data-[popup-open]:bg-offgray-500/10`}
                  aria-expanded={openMenu === "resources"}
                  aria-label="Resources"
                >
                  Resources
                  <ChevronDown className="size-[14px] transition-transform duration-150 ease-in group-data-[popup-open]:-rotate-180" />
                </button>
              </li>
              <li>
                <Link
                  to="/extensions"
                  className={`${NAV_BUTTON_BASE} px-2.5`}
                  aria-label="Extensions"
                  onMouseEnter={scheduleCloseMenu}
                >
                  Extensions
                </Link>
              </li>
              <li>
                <Link
                  to="/docs"
                  className={`${NAV_BUTTON_BASE} px-2.5`}
                  aria-label="Docs"
                  onMouseEnter={scheduleCloseMenu}
                >
                  Docs
                </Link>
              </li>
              <li>
                <Link
                  to="/pricing"
                  className={`${NAV_BUTTON_BASE} px-2.5`}
                  aria-label="Pricing"
                  onMouseEnter={scheduleCloseMenu}
                >
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          {/* Right: Command Menu + Sign up + Download (on subpages, exact zed.dev!) */}
          <ul className="ml-auto hidden list-none items-center gap-2 lg:m-0 lg:flex">
            <li className="relative">
              <button
                type="button"
                aria-label="Command menu"
                onClick={onOpenCommandMenu}
                onMouseEnter={() => setShowCmdTip(true)}
                onMouseLeave={() => setShowCmdTip(false)}
                className={`${NAV_BUTTON_BASE} px-2.5 gap-2`}
              >
                <Search className="size-3 text-offgray dark:text-offgray-200" />
                <Kbd>Ctrl + Shift + P</Kbd>
              </button>
              {showCmdTip && (
                <div className="absolute right-0 top-full mt-1.5 px-2 py-1 rounded-xs text-[11px] whitespace-nowrap bg-offgray-1000 dark:bg-offgray-50 text-white dark:text-offgray-1000 shadow-md animate-fade-in pointer-events-none">
                  Command Palette
                </div>
              )}
            </li>
            <li>
              <Link
                to="/sign_up"
                aria-label="Sign up"
                className={`${NAV_BUTTON_BASE} px-2.5 border-offgray-200/50 dark:border-offgray-400/20 bg-white/50 dark:bg-offgray-300/5 hover:bg-offgray-50/50 dark:hover:bg-offgray-200/10 [box-shadow:hsl(218,_5%,_50%,_0.1)_0_-2px_0_0_inset] dark:[box-shadow:hsl(218,_5%,_70%,_0.08)_0_-2px_0_0_inset] hover:[box-shadow:none] dark:hover:[box-shadow:none] pr-1`}
              >
                <span>Sign up</span>
                <Kbd className="hidden leading-none sm:flex">S</Kbd>
              </Link>
            </li>
            {showDownloadButton && (
              <li>
                <Link
                  to="/download"
                  aria-label="Download"
                  className="group select-none text-sm tracking-tight rounded-sm flex gap-1.5 items-center justify-center text-nowrap border h-8 px-2.5 pr-1.5 bg-linear-to-b from-blue-700 to-accent-blue border-transparent text-white [box-shadow:hsl(219,_93%,_30%)_0_-2px_0_0_inset,_hsl(0,_0%,_0%,_0.4)_0_1px_3px_0] hover:[box-shadow:none] transition-all"
                >
                  <span>Download</span>
                  <Kbd className="hidden leading-none sm:flex !border-white/20 !bg-white/10 !text-white">
                    D
                  </Kbd>
                </Link>
              </li>
            )}
          </ul>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden size-8 rounded-sm items-center justify-center border default-border-color text-blue-400 hover:bg-offgray-50 dark:hover:bg-offgray-900/50 active:scale-95 transition-all touch-manipulation"
          >
            <Menu className="size-4" />
          </button>
        </nav>

        {/* Right outer spacer */}
        <span className="hidden flex-1 border-x default-border-color lg:block" />
        <span className="w-4 sm:w-6 md:w-12 shrink-0 border-l lg:border-l-0 default-border-color" />
      </header>

      {/* Desktop Mega Menus */}
      <MegaMenu
        groups={PRODUCTS_GROUPS}
        open={openMenu === "products"}
        onClose={() => setOpenMenu(null)}
        anchorRef={productsRef}
        onMouseEnterMenu={cancelCloseMenu}
        onMouseLeaveMenu={scheduleCloseMenu}
      />
      <MegaMenu
        groups={RESOURCES_GROUPS}
        open={openMenu === "resources"}
        onClose={() => setOpenMenu(null)}
        anchorRef={resourcesRef}
        onMouseEnterMenu={cancelCloseMenu}
        onMouseLeaveMenu={scheduleCloseMenu}
      />

      {/* Mobile Navigation Drawer */}
      <MobileDrawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        resolvedDark={resolvedDark}
        onToggleTheme={onToggleTheme}
        onOpenCommandMenu={onOpenCommandMenu}
        onDownload={onDownload}
      />
    </>
  );
}
