import Link from 'next/link';
import { formatReadingTime, useLanguage } from '@/lib/language';
import type { PostMeta } from '@/lib/mdx';

export default function BlogCard({ post }: { post: PostMeta }) {
  const { t } = useLanguage();
  return (
    <Link className="entry" href={`/blog/${post.slug}`}>
      <div className="caption">{post.date} · {formatReadingTime(post.readingTime, t)}</div>
      <h2>{post.title}</h2>
      <p>{post.excerpt}</p>
      <small>{post.tags.join(' / ')}</small>
    </Link>
  );
}
