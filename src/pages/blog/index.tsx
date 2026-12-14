import { useLanguage } from '@/lib/language';
import React, { useMemo, useState } from 'react';
import { GetStaticProps } from 'next';
import Layout from '@/components/Layout';
import BlogCard from '@/components/BlogCard';
import { getAllPosts, getAllTags, PostMeta } from '@/lib/mdx';

interface BlogPageProps {
  posts: PostMeta[];
  tags: string[];
}

const BlogPage = ({ posts, tags }: BlogPageProps) => {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      const categoryMatch = activeCategory === null || post.tags.includes(activeCategory);
      const searchMatch =
        q === '' ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some((tag) => tag.toLowerCase().includes(q));
      return categoryMatch && searchMatch;
    });
  }, [posts, activeCategory, searchQuery]);

  return (
    <Layout
      title={t('Technical Blog', '技术博客')}
      description={t('In-depth articles on Unity3D client architecture, performance optimization, game economies, and developer tooling.', '分享 Unity3D 游戏客户端架构、性能优化、游戏经济循环与研发工具链的深度长文')}
      canonicalPath="/blog"
      intro={<>
        <h1>{t('Field journal', '研究日志')}</h1>
        <p>{t('Notes on game design, Unity performance and the tools on my desk.', '翻翻我的游戏设计手记、Unity 性能实验和桌上的开发工具。')}</p>
        <div className="search">
          <input type="search" value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
            aria-label={t('Search journal', '搜索日志')} placeholder={t('Search journal…', '搜索日志…')} />
          <select aria-label={t('Tag', '标签')} value={activeCategory ?? ''} onChange={e => setActiveCategory(e.target.value || null)}>
            <option value="">{t('All tags', '全部标签')}</option>
            {tags.map(tag => <option key={tag}>{tag}</option>)}
          </select>
        </div>
        <div role="status" className="caption">{t('Entries', '文章')} · {filteredPosts.length} / {posts.length}</div>
      </>}>
      <div className="tray">
        {filteredPosts.map(post => <BlogCard key={post.slug} post={post} />)}
        {!filteredPosts.length && <>
          <h2>{t('No entries found', '没有找到相关日志')}</h2>
          <button className="key" onClick={() => { setSearchQuery(''); setActiveCategory(null); }}>
            {t('Clear filters', '清除筛选')}
          </button>
        </>}
      </div>
    </Layout>
  );
};

export const getStaticProps: GetStaticProps<BlogPageProps> = async () => {
  const posts = getAllPosts();
  const tags = getAllTags();

  return {
    props: {
      posts,
      tags,
    },
  };
};

export default BlogPage;
