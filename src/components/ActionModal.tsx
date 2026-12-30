import React, { useState } from "react";
import { X, Download, Check, ArrowRight } from "lucide-react";

export function ActionModal({
  mode,
  product,
  onClose,
}: {
  mode: "signup" | "download" | null;
  product: "Zed" | "Delta";
  onClose: () => void;
}) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!mode) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setEmail("");
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[400]">
      <div
        className="absolute inset-0 bg-black/55 backdrop-blur-[2px] animate-fade-in"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[calc(100%-2rem)] max-w-[440px] rounded-sm border border-offgray-200 dark:border-offgray-800 bg-[#f8f7f6] dark:bg-[#15171b] shadow-2xl p-6 animate-cmd-show"
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <p className="font-code text-[10.5px] uppercase tracking-[0.14em] text-offgray-400 mb-1">
              {mode === "signup" ? "ZED ACCOUNT" : `DOWNLOAD ${product.toUpperCase()}`}
            </p>
            <h3 className="font-plex-serif text-[22px] text-black dark:text-white leading-tight">
              {mode === "signup"
                ? "Start building together"
                : `Get ${product} for your machine`}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="size-7 rounded-xs flex items-center justify-center text-offgray-500 hover:text-black dark:hover:text-white hover:bg-offgray-200/60 dark:hover:bg-offgray-800 transition-colors"
          >
            <X className="size-4" />
          </button>
        </div>

        {mode === "signup" ? (
          submitted ? (
            <div className="py-6 text-center space-y-2 animate-fade-in">
              <div className="mx-auto size-10 rounded-full bg-green-500/15 text-green-500 flex items-center justify-center">
                <Check className="size-5" />
              </div>
              <p className="text-sm text-black dark:text-white">Check your inbox for your sign-in link.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-[13.5px] text-offgray-600 dark:text-offgray-300 leading-relaxed">
                Collaborate in real time, sync settings across devices, and share Delta agent threads with your team.
              </p>
              <div>
                <label className="block text-[12px] text-offgray-500 mb-1.5">Work or GitHub email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.dev"
                  className="w-full h-10 px-3 rounded-xs border border-offgray-300/80 dark:border-offgray-700 bg-white dark:bg-[#101216] text-sm text-black dark:text-white outline-none focus:border-accent-blue"
                />
              </div>
              <button
                type="submit"
                className="zed-btn w-full h-10 rounded-sm bg-accent-blue hover:bg-blue-700 text-white text-sm font-medium flex items-center justify-center gap-2"
              >
                <span>Continue with Email</span>
                <ArrowRight className="size-4" />
              </button>
            </form>
          )
        ) : (
          <div className="space-y-3">
            <p className="text-[13.5px] text-offgray-600 dark:text-offgray-300 leading-relaxed">
              Select your platform to download the latest stable release of {product}.
            </p>
            {[
              { os: "macOS", detail: "Apple Silicon (M1–M4) & Intel · .dmg" },
              { os: "Linux", detail: "x86_64 & aarch64 · .tar.gz / AppImage" },
              { os: "Windows", detail: "x86_64 & ARM64 · .exe installer" },
            ].map((item) => (
              <button
                key={item.os}
                type="button"
                onClick={onClose}
                className="zed-btn w-full flex items-center justify-between p-3 rounded-sm border border-offgray-200 dark:border-offgray-800 bg-white/70 dark:bg-[#1a1d22] hover:border-accent-blue dark:hover:border-blue-400 text-left transition-colors"
              >
                <div>
                  <div className="text-[14px] text-black dark:text-white font-medium">{item.os}</div>
                  <div className="text-[11.5px] text-offgray-500 dark:text-offgray-400">{item.detail}</div>
                </div>
                <Download className="size-4 text-accent-blue dark:text-blue-300" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
