import React, { useState } from 'react';
import Link from 'next/link';

export interface BlogCardProps {
  title: string;
  excerpt: string;
  slug: string;
  coverImage?: string;
  date: string;
  readingTime: string;
  tags: string[];
}

const FALLBACK_STYLES = [
  { bg: 'bg-[var(--band-mint-bg)]', ink: 'text-[var(--band-mint-ink)]', code: 'DEV LOG' },
  { bg: 'bg-[var(--band-cobalt-bg)]', ink: 'text-[var(--band-cobalt-ink)]', code: 'ENGINE' },
  { bg: 'bg-[var(--band-amber-bg)]', ink: 'text-[var(--band-amber-ink)]', code: 'DESIGN' },
  { bg: 'bg-[var(--band-rose-bg)]', ink: 'text-[var(--band-rose-ink)]', code: 'SYSTEM' },
];

function getFallbackTheme(slug: string) {
  let hash = 0;
  for (let i = 0; i < slug.length; i += 1) {
    hash = (hash * 31 + slug.charCodeAt(i)) >>> 0;
  }
  return FALLBACK_STYLES[hash % FALLBACK_STYLES.length];
}

const BlogCard = ({
  title,
  excerpt,
  slug,
  coverImage,
  date,
  readingTime,
  tags,
}: BlogCardProps) => {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(coverImage && coverImage.trim().length > 0 && !imgFailed);
  const fallback = getFallbackTheme(slug);

  return (
    <Link href={`/blog/${slug}`} className="block h-full group">
      <article className="arcade-card arcade-card-interactive h-full flex flex-col overflow-hidden">
        {/* Cover Area with Graceful Fallback */}
        <div
          className={`relative h-48 border-b-2 border-[var(--border-ink)] overflow-hidden ${
            showImage ? 'bg-[var(--bg-tertiary)]' : `${fallback.bg} studio-dot-grid`
          }`}
        >
          {showImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={coverImage}
              alt={title}
              decoding="async"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className={`w-full h-full p-5 flex flex-col justify-between ${fallback.ink}`}>
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-md border-2 border-current font-mono text-[11px] font-extrabold tracking-widest">
                  {fallback.code}
                </span>
                <span className="font-mono text-xs font-bold opacity-75">MDX</span>
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-widest opacity-70 mb-1">
                  {tags[0] || 'ARTICLE'}
                </p>
                <p className="font-black text-lg leading-snug line-clamp-2">{title}</p>
              </div>
            </div>
          )}

          {readingTime && (
            <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg border-2 border-[var(--border-ink)] bg-[#14141A] text-[#FAF7F2] font-mono text-[11px] font-bold">
              {readingTime}
            </span>
          )}
        </div>

        {/* Body */}
        <div className="p-5 flex flex-col flex-1">
          <div className="flex flex-wrap gap-1.5 mb-3">
            {tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 rounded-md border border-[var(--border-ink)]/60 bg-[var(--bg-tertiary)] text-[var(--text-primary)] font-mono text-[11px] font-semibold"
              >
                #{tag}
              </span>
            ))}
          </div>

          <h3 className="text-lg font-extrabold text-[var(--text-primary)] mb-2 line-clamp-2 leading-snug group-hover:text-[var(--accent-primary)] transition-colors">
            {title}
          </h3>

          <p className="text-sm text-[var(--text-secondary)] line-clamp-3 mb-5 flex-1 leading-relaxed">
            {excerpt}
          </p>

          <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs font-mono text-[var(--text-tertiary)]">
            <span>{date}</span>
            <span className="inline-flex items-center gap-1 font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
              READ POST
              <svg
                className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
};

export default BlogCard;
