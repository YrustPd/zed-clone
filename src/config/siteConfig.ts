/**
 * Central site configuration — edit this single file to rebrand or connect your own domain/links.
 * By default, all links stay inside the standalone app with zero external zed.dev / delta.dev dependency.
 */
export const SITE_CONFIG = {
  brandName: "Zed",
  companyName: "Zed Industries",
  copyrightYear: 2026,
  siteTitle: "Zed — Your last next editor",
  siteDescription:
    "Zed is a high-performance, multiplayer code editor from the creators of Atom and Tree-sitter.",
  gitRemoteHost: "origin.dev",
  socialLinks: {
    twitter: "#footer",
    bluesky: "#footer",
    instagram: "#footer",
    youtube: "#footer",
    discord: "#footer",
    reddit: "#footer",
  },
  repoLinks: {
    github: "#opensource-section",
    discussions: "#opensource-section",
    status: "#footer",
    acp: "#opensource-section",
    gpui: "#opensource-section",
    treeSitter: "#opensource-section",
  },
} as const;
