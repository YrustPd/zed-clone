import React from "react";
import { SectionFrame } from "./SectionFrame";
import { ZED_BLOG_POSTS, DELTA_BLOG_POSTS, BlogPost } from "../data/blogPosts";
import { ZedSquareIcon, DeltaTriangleIcon } from "./SvgAssets";
import { Link } from "../router";

export function BlogSection() {
  return (
    <SectionFrame minHeightClass="min-h-fit" bottomNodes={true}>
      <div
        id="blog-section"
        className="relative isolate overflow-clip size-full flex flex-col"
      >
        {/* Top Header */}
        <div className="px-5 sm:px-8 lg:px-10 py-8 sm:py-10 lg:py-12 border-b border-offgray-200/70 dark:border-offgray-800/70">
          <h2 className="font-plex-serif h1 high-contrast-text">
            The latest from Zed Industries
          </h2>
          <p className="mt-2 text-[14.5px] sm:text-[15px] text-offgray-600 dark:text-offgray-300 max-w-lg leading-relaxed">
            Announcements, deep dives, and product updates from the Zed and Delta blogs.
          </p>
        </div>

        {/* ZED Blog Row */}
        <div className="px-5 sm:px-8 lg:px-10 py-6 sm:py-8 border-b border-offgray-200/70 dark:border-offgray-800/70">
          <div className="flex items-center justify-between gap-4 mb-5">
            <div className="inline-flex items-center gap-1.5 font-code text-[11px] uppercase tracking-[0.14em] text-offgray-500 dark:text-offgray-400">
              <ZedSquareIcon className="size-3.5" />
              <span>ZED</span>
            </div>
            <Link
              to="/blog"
              className="zed-btn h-8 px-3 rounded-sm border border-offgray-200/80 dark:border-offgray-700/70 bg-white/60 dark:bg-offgray-300/[0.04] hover:bg-offgray-50 dark:hover:bg-offgray-800/60 text-[13px] text-black dark:text-offgray-50 inline-flex items-center [box-shadow:hsl(218,_5%,_50%,_0.1)_0_-2px_0_0_inset] dark:[box-shadow:hsl(218,_5%,_70%,_0.08)_0_-2px_0_0_inset]"
            >
              Visit the Zed Blog
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {ZED_BLOG_POSTS.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        </div>

        {/* DELTA Blog Row */}
        <div className="px-5 sm:px-8 lg:px-10 py-6 sm:py-8">
          <div className="flex items-center justify-between gap-4 mb-5">
            <div className="inline-flex items-center gap-1.5 font-code text-[11px] uppercase tracking-[0.14em] text-offgray-500 dark:text-offgray-400">
              <DeltaTriangleIcon className="size-3.5" />
              <span>DELTA</span>
            </div>
            <Link
              to="/blog"
              className="zed-btn h-8 px-3 rounded-sm border border-offgray-200/80 dark:border-offgray-700/70 bg-white/60 dark:bg-offgray-300/[0.04] hover:bg-offgray-50 dark:hover:bg-offgray-800/60 text-[13px] text-black dark:text-offgray-50 inline-flex items-center [box-shadow:hsl(218,_5%,_50%,_0.1)_0_-2px_0_0_inset] dark:[box-shadow:hsl(218,_5%,_70%,_0.08)_0_-2px_0_0_inset]"
            >
              Visit the Delta Blog
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {DELTA_BLOG_POSTS.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </div>
    </SectionFrame>
  );
}

function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      to={`/blog/${post.id}`}
      className="group text-left flex flex-col rounded-sm border border-offgray-200/80 dark:border-offgray-800/80 bg-white/40 dark:bg-offgray-1000/40 hover:bg-white/80 dark:hover:bg-offgray-900/40 hover:border-offgray-300 dark:hover:border-offgray-700 overflow-hidden transition-all duration-200"
    >
      {/* Thumbnail inside subtle architectural inset frame */}
      <div className="p-1.5 pb-0 w-full">
        <div
          className={`relative w-full overflow-hidden rounded-[3px] border border-offgray-200/70 dark:border-offgray-800/80 ${
            post.aspect === "2/1"
              ? "aspect-[2/1] bg-[#f0ece6] dark:bg-[#0e0f11]"
              : "aspect-video bg-offgray-100 dark:bg-[#101216]"
          }`}
        >
          <img
            src={post.thumbLight}
            alt={post.title}
            loading="lazy"
            className={`size-full object-cover group-hover:scale-[1.02] transition-transform duration-300 ${
              post.thumbLight !== post.thumbDark ? "dark:hidden" : ""
            }`}
          />
          {post.thumbLight !== post.thumbDark && (
            <img
              src={post.thumbDark}
              alt={post.title}
              loading="lazy"
              className="hidden dark:block size-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
            />
          )}
        </div>
      </div>

      {/* Card Meta */}
      <div className="px-3.5 pb-3.5 pt-3 flex flex-col justify-between flex-1 gap-3 w-full">
        <h3 className="font-plex-serif text-[15.5px] font-normal text-black dark:text-white group-hover:text-accent-blue dark:group-hover:text-blue-300 transition-colors line-clamp-1">
          {post.title}
        </h3>
        <div className="flex items-center justify-between gap-2 text-[12px] text-offgray-500 dark:text-offgray-400">
          <div className="flex items-center gap-2 min-w-0">
            <img
              src={post.avatar}
              alt={post.author}
              className="size-4 rounded-full object-cover shrink-0"
            />
            <span className="truncate">{post.author}</span>
          </div>
          <span className="shrink-0 font-code text-[11px]">{post.date}</span>
        </div>
      </div>
    </Link>
  );
}
