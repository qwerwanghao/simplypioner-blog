import { formatReadingTime, useLanguage } from '@/lib/language';
import React, { useEffect, useState } from 'react';
import { GetStaticPaths } from 'next';
import Link from 'next/link';
import { MDXRemote, MDXRemoteSerializeResult } from 'next-mdx-remote';
import { serialize } from 'next-mdx-remote/serialize';
import rehypeHighlight from 'rehype-highlight';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';
import Layout from '@/components/Layout';
import { MDXComponents } from '@/components/MDXComponents';
import Comments from '@/components/Comments';
import {
  extractHeadings,
  getAllPosts,
  getAllSlugs,
  getPostBySlug,
  PostMeta,
  TocHeading,
} from '@/lib/mdx';

interface PostPageProps {
  meta: PostMeta;
  source: MDXRemoteSerializeResult;
  headings: TocHeading[];
  prevPost: PostMeta | null;
  nextPost: PostMeta | null;
}

const PostPage = ({ meta, source, headings, prevPost, nextPost }: PostPageProps) => {
  const { t } = useLanguage();
  const [readProgress, setReadProgress] = useState(0);
  const [coverFailed, setCoverFailed] = useState(false);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight <= 0) {
        setReadProgress(0);
        return;
      }
      setReadProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, [meta.slug]);

  useEffect(() => {
    setCoverFailed(false);
    setMobileTocOpen(false);
  }, [meta.slug]);

  const showCover = Boolean(meta.coverImage && meta.coverImage.trim().length > 0 && !coverFailed);

  return (
    <Layout
      title={meta.title}
      description={meta.excerpt}
      ogImage={showCover ? meta.coverImage : undefined}
      ogType="article"
      canonicalPath={`/blog/${meta.slug}`}
      publishedTime={meta.date}
    >
      {/* Fixed Reading Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed top-16 left-0 right-0 h-1.5 z-40 bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-[#10B981] transition-[width] duration-75"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      {/* Article Header Band */}
      <section className="bg-[var(--band-mint-bg)] studio-dot-grid border-b-2 border-[var(--border-ink)]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <div className="mb-6">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border-2 border-[var(--border-ink)] bg-[var(--bg-secondary)] text-xs font-mono font-extrabold text-[var(--text-primary)] shadow-[2px_2px_0_0_var(--shadow-ink)] hover:-translate-y-0.5 transition-transform"
            >
              <span>{t('← Back to blog', '← 返回博客列表')}</span>
            </Link>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {meta.tags.map((tag) => (
              <span lang={meta.language} key={tag} className="arcade-chip">
                #{tag}
              </span>
            ))}
          </div>

          <h1 lang={meta.language} className="text-3xl sm:text-4xl lg:text-[2.6rem] font-black tracking-tight leading-[1.2] text-[var(--text-primary)] mb-5">
            {meta.title}
          </h1>

          <p lang={meta.language} className="text-sm sm:text-base text-[var(--text-primary)]/80 leading-relaxed max-w-3xl mb-6">
            {meta.excerpt}
          </p>

          <div className="flex flex-wrap items-center gap-3 font-mono text-xs font-bold text-[var(--band-mint-ink)]">
            <span className="px-3 py-1 rounded-lg border-2 border-[var(--border-ink)] bg-[var(--bg-secondary)] text-[var(--text-primary)]">
              {t('DATE', '日期')}: <time dateTime={meta.date}>{meta.date}</time>
            </span>
            {meta.readingTime && (
              <span className="px-3 py-1 rounded-lg border-2 border-[var(--border-ink)] bg-[#14141A] text-[#34D399]">
                {formatReadingTime(meta.readingTime, t)}
              </span>
            )}
            <span className="px-3 py-1 rounded-lg border-2 border-[var(--border-ink)] bg-[var(--bg-secondary)] text-[var(--text-primary)]">
              {t('AUTHOR: Wang Hao', '作者：王浩')}
            </span>
          </div>
        </div>
      </section>

      {/* Article Body + TOC */}
      <article className="bg-[var(--bg-primary)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
          {/* Optional Cover Banner (graceful omission when absent) */}
          {showCover && (
            <div className="max-w-4xl mx-auto mb-10 rounded-2xl overflow-hidden border-2 border-[var(--border-ink)] shadow-[5px_5px_0_0_var(--shadow-ink)] bg-[var(--bg-secondary)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={meta.coverImage}
                alt={meta.title}
                lang={meta.language}
                onError={() => setCoverFailed(true)}
                className="w-full max-h-[420px] object-cover block"
              />
            </div>
          )}

          {/* Mobile TOC Collapsible */}
          {headings.length > 0 && (
            <div className="xl:hidden max-w-3xl mx-auto mb-8">
              <div className="arcade-card overflow-hidden">
                <button
                  type="button"
                  onClick={() => setMobileTocOpen((prev) => !prev)}
                  aria-expanded={mobileTocOpen}
                  className="w-full px-5 py-3.5 flex items-center justify-between text-sm font-black text-[var(--text-primary)] bg-[var(--bg-tertiary)]"
                >
                  <span className="font-mono">{t(`Contents (${headings.length})`, `目录大纲 (${headings.length})`)}</span>
                  <span>{mobileTocOpen ? t('▲ Collapse', '▲ 收起') : t('▼ Expand', '▼ 展开')}</span>
                </button>
                {mobileTocOpen && (
                  <nav aria-label={t('Table of contents', '文章目录')} className="p-4 border-t-2 border-[var(--border-ink)]">
                    <ul className="space-y-2 text-sm">
                      {headings.map((h) => (
                        <li key={h.id} className={h.level === 3 ? 'pl-4' : ''}>
                          <a
                            href={`#${h.id}`}
                            lang={meta.language}
                            onClick={() => setMobileTocOpen(false)}
                            className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors block py-0.5"
                          >
                            {h.text}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                )}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 items-start">
            {/* Main Prose Column */}
            <div className="xl:col-span-8 xl:col-start-2 min-w-0">
              <div className="arcade-card p-6 sm:p-10 bg-[var(--bg-secondary)]">
                <div lang={meta.language} className="studio-prose">
                  <MDXRemote {...source} components={MDXComponents} />
                </div>
              </div>

              {/* Prev / Next Navigation */}
              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {prevPost ? (
                  <Link
                    href={`/blog/${prevPost.slug}`}
                    className="arcade-card arcade-card-interactive p-5 block"
                  >
                    <span className="font-mono text-[11px] font-bold text-[var(--text-tertiary)] block mb-1">
                      {t('← Previous post', '← 上一篇')}
                    </span>
                    <span lang={prevPost.language} className="font-extrabold text-sm text-[var(--text-primary)] line-clamp-2">
                      {prevPost.title}
                    </span>
                  </Link>
                ) : (
                  <div className="hidden sm:block" />
                )}

                {nextPost && (
                  <Link
                    href={`/blog/${nextPost.slug}`}
                    className="arcade-card arcade-card-interactive p-5 block sm:text-right"
                  >
                    <span className="font-mono text-[11px] font-bold text-[var(--text-tertiary)] block mb-1">
                      {t('Next post →', '下一篇 →')}
                    </span>
                    <span lang={nextPost.language} className="font-extrabold text-sm text-[var(--text-primary)] line-clamp-2">
                      {nextPost.title}
                    </span>
                  </Link>
                )}
              </div>

              {/* Giscus Comments */}
              <Comments />
            </div>

            {/* Desktop Sticky TOC */}
            {headings.length > 0 && (
              <aside className="hidden xl:block xl:col-span-3 sticky top-24">
                <div className="arcade-card p-5 bg-[var(--bg-secondary)]">
                  <p className="font-mono text-xs font-black uppercase tracking-widest text-[var(--accent-primary)] mb-3 pb-2 border-b border-[var(--border-subtle)]">
                    {t('TABLE OF CONTENTS', '文章目录')}
                  </p>
                  <nav aria-label={t('Table of contents', '文章目录')}>
                    <ul className="space-y-2 text-xs leading-relaxed max-h-[65vh] overflow-y-auto pr-1">
                      {headings.map((h) => (
                        <li key={h.id} className={h.level === 3 ? 'pl-3.5' : ''}>
                          <a
                            href={`#${h.id}`}
                            lang={meta.language}
                            className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors block py-0.5"
                          >
                            {h.text}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>
              </aside>
            )}
          </div>
        </div>
      </article>
    </Layout>
  );
};

export const getStaticPaths: GetStaticPaths = async () => {
  const slugs = getAllSlugs();
  const paths = slugs.map((slug) => ({
    params: { slug },
  }));

  return {
    paths,
    fallback: false,
  };
};

export const getStaticProps = async ({ params }: { params?: { slug?: string } }) => {
  const slug = String(params?.slug || '');
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      notFound: true as const,
    };
  }

  const allPosts = getAllPosts();
  const currentIndex = allPosts.findIndex((item) => item.slug === slug);
  const prevPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null;
  const nextPost =
    currentIndex >= 0 && currentIndex < allPosts.length - 1 ? allPosts[currentIndex + 1] : null;

  const headings = extractHeadings(post.content);

  const mdxSource = await serialize(post.content, {
    mdxOptions: {
      remarkPlugins: [remarkGfm],
      rehypePlugins: [rehypeHighlight, rehypeSlug],
    },
  });

  const { content, ...meta } = post;
  void content;

  return {
    props: {
      meta,
      source: mdxSource,
      headings,
      prevPost,
      nextPost,
    },
  };
};

export default PostPage;
