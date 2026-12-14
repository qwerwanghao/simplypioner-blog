import Link from 'next/link';
import type { PostMeta } from '@/lib/mdx';
import type { ProjectItem } from '@/data/portfolio';
import { useLanguage } from '@/lib/language';
import { SITE_META } from '@/lib/siteConfig';

export default function Footer({ posts, projects }: { posts: PostMeta[]; projects: ProjectItem[] }) {
  const { t } = useLanguage();
  return (
    <footer className="tray">
      <details>
        <summary>{t('Latest entries & featured work', '近期日志与精选作品')}</summary>
        {posts.map(post => <Link className="row" key={post.slug} href={`/blog/${post.slug}`}>{post.title}</Link>)}
        {projects.map(item => <Link className="row" key={item.id} href={`/projects#${item.id}`}>{item.title}</Link>)}
        <div className="quick">
          <a href={SITE_META.githubUrl}>GitHub</a>
          <a href={`mailto:${SITE_META.email}`}>{t('Email', '邮箱')}</a>
          <a href={SITE_META.phoneHref}>{SITE_META.phone}</a>
        </div>
      </details>
    </footer>
  );
}
