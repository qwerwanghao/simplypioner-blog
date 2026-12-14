import Image from 'next/image';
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

  const squareCover = meta.coverImage === '/images/blog/game-emotional-leverage.jpg';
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
      <div className="progress" style={{ width: `${readProgress}%` }} />
      <div className="paper">
        <Link className="row" href="/blog">← {t('Field journal', '研究日志')}</Link>
        <div className="caption">{meta.date} · {formatReadingTime(meta.readingTime, t)} · {meta.tags.join(' / ')}</div>
        <h1>{meta.title}</h1>
        {showCover && <Image className="cover" src={meta.coverImage!} width={squareCover ? 640 : 800} height={squareCover ? 640 : 450} alt=""
          onError={() => setCoverFailed(true)} />}
        {headings.length > 0 && (
          <details open={mobileTocOpen} onToggle={event => setMobileTocOpen(event.currentTarget.open)}>
            <summary>{t('Contents', '目录')}</summary>
            {headings.map(h => <a className="row" key={h.id} href={`#${h.id}`}>{h.level === 3 && '↳ '}{h.text}</a>)}
          </details>
        )}
        <article lang={meta.language}><MDXRemote {...source} components={MDXComponents} /></article>
        {[prevPost, nextPost].map((post, index) => post && (
          <Link className="row" key={post.slug} href={`/blog/${post.slug}`}>
            {index ? t('Next', '下一篇') : t('Previous', '上一篇')} · {post.title}
          </Link>
        ))}
        <Comments />
      </div>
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
