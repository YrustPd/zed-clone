import React, { useState, useEffect, useRef } from "react";
import { Search, Sun, Moon, Monitor, Copy, Check, Download, Sparkles } from "lucide-react";
import { ThemeMode } from "../hooks/useZedHooks";
import { useRouter } from "../router";

interface CommandItem {
  id: string;
  group: string;
  label: string;
  keywords?: string;
  shortcut?: string;
  action: () => void;
  icon?: React.ReactNode;
}

interface CommandMenuProps {
  open: boolean;
  onClose: () => void;
  themeMode: ThemeMode;
  onSetTheme: (mode: ThemeMode) => void;
  resolvedDark: boolean;
  onDownload: (product: "Zed" | "Delta") => void;
  onOpenSignUp: () => void;
}

export function CommandMenu({
  open,
  onClose,
  themeMode,
  onSetTheme,
  resolvedDark,
  onDownload,
  onOpenSignUp,
}: CommandMenuProps) {
  const { navigate } = useRouter();
  const [query, setQuery] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const copySvg = (id: string, svgText: string) => {
    navigator.clipboard?.writeText(svgText).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1600);
  };

  const items: CommandItem[] = [
    {
      id: "theme-light",
      group: "SWITCH THEME",
      label: resolvedDark ? "Turn light mode on" : "Turn dark mode on",
      keywords: "theme dark light mode switch appearance",
      icon: resolvedDark ? <Sun className="size-3.5" /> : <Moon className="size-3.5" />,
      action: () => {
        onSetTheme(resolvedDark ? "light" : "dark");
        onClose();
      },
    },
    {
      id: "theme-system",
      group: "SWITCH THEME",
      label: "Follow the System's settings",
      keywords: "system auto theme appearance",
      icon: <Monitor className="size-3.5" />,
      action: () => {
        onSetTheme("system");
        onClose();
      },
    },
    {
      id: "copy-logo",
      group: "ZED'S BRAND",
      label: "Copy logo as SVG",
      keywords: "brand logo svg copy",
      icon: copiedId === "copy-logo" ? <Check className="size-3.5 text-green-500" /> : <Copy className="size-3.5" />,
      action: () => {
        copySvg(
          "copy-logo",
          `<svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M2.93144 1.95429C2.39177 1.95429 1.95429 2.39177 1.95429 2.93144V24.4286H0V2.93144C0 1.31245 1.31245 0 2.93144 0H29.112C30.4178 0 31.0718 1.57879 30.1484 2.50214L14.0237 18.6268H18.5658V16.6115H20.5201V19.1154C20.5201 19.9249 19.8638 20.5811 19.0543 20.5811H12.0694L8.71049 23.9401H23.9401V11.7257H25.8944V23.9401C25.8944 25.0194 25.0194 25.8944 23.9401 25.8944H6.7562L3.33618 29.3144H28.3372C28.8769 29.3144 29.3144 28.8769 29.3144 28.3372V6.84002H31.2687V28.3372C31.2687 29.9562 29.9562 31.2687 28.3372 31.2687H2.15667C0.850848 31.2687 0.196896 29.6899 1.12024 28.7665L17.1839 12.7029H12.7029V14.6572H10.7486V12.2143C10.7486 11.4048 11.4048 10.7486 12.2143 10.7486H19.1382L22.5582 7.32859H7.32859V19.5429H5.3743V7.32859C5.3743 6.24927 6.24927 5.3743 7.32859 5.3743H24.5125L27.9325 1.95429H2.93144Z" fill="currentColor"/></svg>`
        );
      },
    },
    {
      id: "copy-wordmark",
      group: "ZED'S BRAND",
      label: "Copy wordmark as SVG",
      keywords: "brand wordmark svg copy",
      icon: copiedId === "copy-wordmark" ? <Check className="size-3.5 text-green-500" /> : <Copy className="size-3.5" />,
      action: () => {
        const el = document.querySelector("header svg");
        if (el) copySvg("copy-wordmark", el.outerHTML);
      },
    },
    {
      id: "brand-guidelines",
      group: "ZED'S BRAND",
      label: "View brand guidelines",
      keywords: "brand guidelines press",
      action: () => {
        onClose();
        navigate("/brand");
      },
    },
    {
      id: "nav-home",
      group: "NAVIGATION",
      label: "Home",
      keywords: "home top hero",
      action: () => {
        onClose();
        navigate("/");
      },
    },
    {
      id: "nav-download",
      group: "NAVIGATION",
      label: "Download",
      keywords: "download zed delta install",
      icon: <Download className="size-3.5" />,
      action: () => {
        onClose();
        navigate("/download");
      },
    },
    {
      id: "nav-extensions",
      group: "NAVIGATION",
      label: "Extensions",
      keywords: "extensions plugins themes languages",
      action: () => {
        onClose();
        navigate("/extensions");
      },
    },
    {
      id: "nav-docs",
      group: "NAVIGATION",
      label: "Documentation",
      keywords: "docs guide manual lsp",
      action: () => {
        onClose();
        navigate("/docs");
      },
    },
    {
      id: "nav-pricing",
      group: "NAVIGATION",
      label: "Pricing",
      keywords: "pricing plans pro enterprise",
      action: () => {
        onClose();
        navigate("/pricing");
      },
    },
    {
      id: "nav-themes",
      group: "NAVIGATION",
      label: "Theme Builder",
      keywords: "theme builder editor colors",
      action: () => {
        onClose();
        navigate("/themes");
      },
    },
    {
      id: "nav-signup",
      group: "NAVIGATION",
      label: "Sign up for Zed",
      keywords: "sign up account login register",
      icon: <Sparkles className="size-3.5" />,
      action: () => {
        onClose();
        onOpenSignUp();
      },
    },
  ];

  const filtered = query.trim()
    ? items.filter(
        (it) =>
          it.label.toLowerCase().includes(query.toLowerCase()) ||
          it.group.toLowerCase().includes(query.toLowerCase()) ||
          (it.keywords || "").toLowerCase().includes(query.toLowerCase())
      )
    : items;

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelectedIdx(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIdx((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === "Enter" && filtered[selectedIdx]) {
        e.preventDefault();
        filtered[selectedIdx].action();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose, filtered, selectedIdx]);

  if (!open) return null;

  // Group filtered items preserving order
  const grouped: Array<{ group: string; entries: Array<{ item: CommandItem; flatIndex: number }> }> = [];
  filtered.forEach((item, flatIndex) => {
    const last = grouped[grouped.length - 1];
    if (last && last.group === item.group) {
      last.entries.push({ item, flatIndex });
    } else {
      grouped.push({ group: item.group, entries: [{ item, flatIndex }] });
    }
  });

  return (
    <div className="fixed inset-0 z-[400]">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/45 dark:bg-black/65 backdrop-blur-[2px] animate-fade-in"
        onClick={onClose}
      />

      {/* Dialog — dead-centered via flex wrapper so transform animations never shift it */}
      <div className="fixed inset-0 z-[401] flex items-start justify-center pt-[16vh] px-4 pointer-events-none">
        <div
          role="dialog"
          aria-label="Command menu"
          className="pointer-events-auto w-full max-w-[540px] rounded-md border border-offgray-200 dark:border-offgray-800 bg-[#f8f7f6] dark:bg-[#15171b] shadow-2xl shadow-black/25 dark:shadow-black/70 overflow-hidden animate-cmd-show"
        >
        {/* Search Input */}
        <div className="flex items-center gap-2.5 px-4 h-12 border-b border-offgray-200/80 dark:border-offgray-800/80">
          <Search className="size-4 text-offgray-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Navigate..."
            className="w-full bg-transparent text-[14.5px] text-black dark:text-white placeholder:text-offgray-400 dark:placeholder:text-offgray-500 outline-none"
          />
        </div>

        {/* Command List */}
        <div className="max-h-[340px] overflow-y-auto py-1.5">
          {grouped.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-offgray-400">
              No matching commands found.
            </div>
          ) : (
            grouped.map((g) => (
              <div key={g.group} className="mb-1.5">
                <div className="px-4 py-1.5 font-code text-[10px] uppercase tracking-[0.14em] text-offgray-400 dark:text-offgray-500">
                  {g.group}
                </div>
                {g.entries.map(({ item, flatIndex }) => {
                  const isSelected = flatIndex === selectedIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIdx(flatIndex)}
                      onClick={item.action}
                      className={`w-full flex items-center justify-between gap-3 px-4 py-2.5 text-left text-[14px] transition-colors ${
                        isSelected
                          ? "bg-offgray-200/60 dark:bg-[#23272f] text-black dark:text-white"
                          : "text-offgray-700 dark:text-offgray-200 hover:bg-offgray-200/40 dark:hover:bg-[#1e2128]"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        {item.icon && (
                          <span className="text-offgray-400">{item.icon}</span>
                        )}
                        <span>{item.label}</span>
                      </span>
                      {copiedId === item.id && (
                        <span className="font-code text-[11px] text-green-500">Copied!</span>
                      )}
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        {/* Footer Hints */}
        <div className="h-9 px-3 border-t border-offgray-200/80 dark:border-offgray-800/80 bg-offgray-100/40 dark:bg-[#111317] flex items-center justify-end gap-4 text-[11px] text-offgray-500 dark:text-offgray-400">
          <span className="inline-flex items-center gap-1.5">
            <kbd className="px-1.5 py-0.5 rounded-xs border border-offgray-300/70 dark:border-offgray-700 bg-white dark:bg-offgray-900 font-code text-[10px]">
              esc
            </kbd>
            <span>to dismiss</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <kbd className="px-1.5 py-0.5 rounded-xs border border-offgray-300/70 dark:border-offgray-700 bg-white dark:bg-offgray-900 font-code text-[10px]">
              return
            </kbd>
            <span>to select</span>
          </span>
        </div>
        </div>
      </div>
    </div>
  );
}
