export interface BlogPost {
  id: string;
  title: string;
  author: string;
  date: string;
  category: "Zed" | "Delta";
  summary: string;
  thumbLight: string;
  thumbDark: string;
  avatar: string;
  aspect: "video" | "2/1";
}

export const ZED_BLOG_POSTS: BlogPost[] = [
  {
    id: "gpui-own-repository",
    title: "GPUI Has Its Own Repository",
    author: "Nathan Sobo",
    date: "Dec 9, 2026",
    category: "Zed",
    summary: "Moving GPUI into its own standalone repository for faster iteration and ecosystem adoption.",
    thumbLight: "/img/blog/gpui-repo.webp",
    thumbDark: "/img/blog/gpui-repo.webp",
    avatar: "/img/avatars/nathan-gh.png",
    aspect: "video",
  },
  {
    id: "delta-public-beta",
    title: "Replace PRs with Delta – Now in Public Beta",
    author: "Nathan Sobo",
    date: "Sep 16, 2026",
    category: "Zed",
    summary: "Delta enters public beta — bringing agentic threads and causal version history to every team.",
    thumbLight: "/img/blog/delta-public-beta.webp",
    thumbDark: "/img/blog/delta-public-beta.webp",
    avatar: "/img/avatars/nathan-gh.png",
    aspect: "video",
  },
  {
    id: "agentic-xanadu",
    title: "Xanadu Was Waiting for Agents",
    author: "Nathan Sobo",
    date: "Sep 1, 2026",
    category: "Zed",
    summary: "Why bidirectional links and living documents finally click in the era of collaborative coding agents.",
    thumbLight: "/img/blog/agentic-xanadu.webp",
    thumbDark: "/img/blog/agentic-xanadu.webp",
    avatar: "/img/avatars/nathan-gh.png",
    aspect: "video",
  },
];

export const DELTA_BLOG_POSTS: BlogPost[] = [
  {
    id: "pull-requests-the-good-parts",
    title: "Pull Requests: The Good Parts",
    author: "Richard Feldman",
    date: "Dec 8, 2026",
    category: "Delta",
    summary: "Keeping the review discipline that made PRs great while leaving snapshot diff friction behind.",
    thumbLight: "/img/blog/pr-good-parts-l.webp",
    thumbDark: "/img/blog/pr-good-parts-d.webp",
    avatar: "/img/avatars/richard-gh.png",
    aspect: "2/1",
  },
  {
    id: "the-diff-2026-11",
    title: "The Diff: November 2026",
    author: "Joseph Lyons",
    date: "Dec 4, 2026",
    category: "Delta",
    summary: "Monthly engineering roundup covering Delta Desktop, DeltaDB replication, and CLI runners.",
    thumbLight: "/img/blog/diff-2026-11-l.webp",
    thumbDark: "/img/blog/diff-2026-11-d.webp",
    avatar: "/img/avatars/joseph-gh.png",
    aspect: "2/1",
  },
  {
    id: "agent-blame",
    title: "Introducing Agent Blame: Find the conversation behind the change",
    author: "Franciska Dethlefsen",
    date: "Dec 3, 2026",
    category: "Delta",
    summary: "Trace any line of code back to the exact agent conversation and teammates that shaped it.",
    thumbLight: "/img/blog/agent-blame-l.webp",
    thumbDark: "/img/blog/agent-blame-d.webp",
    avatar: "/img/avatars/franciska-gh.png",
    aspect: "2/1",
  },
];
