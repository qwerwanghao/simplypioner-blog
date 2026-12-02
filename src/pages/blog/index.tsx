import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { GetStaticProps } from 'next';
import Layout from '@/components/Layout';
import BlogCard from '@/components/BlogCard';
import { getAllPosts, getAllTags, PostMeta } from '@/lib/mdx';

interface BlogPageProps {
  posts: PostMeta[];
  tags: string[];
}

const BlogPage = ({ posts, tags }: BlogPageProps) => {
  const categories = useMemo(() => ['全部', ...tags], [tags]);
  const [activeCategory, setActiveCategory] = useState('全部');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      const categoryMatch = activeCategory === '全部' || post.tags.includes(activeCategory);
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
      title="技术博客 | 王浩 · SimplyPioner"
      description="分享 Unity3D 游戏客户端架构、性能优化、游戏经济循环与研发工具链的深度长文"
      canonicalPath="/blog"
    >
      {/* Header & Controls Band */}
      <section className="bg-[var(--band-cobalt-bg)] studio-dot-grid border-b-2 border-[var(--border-ink)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-18">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-3xl space-y-4"
          >
            <span className="arcade-kicker">DEV BLOG · {posts.length} ARTICLES</span>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-[var(--band-cobalt-ink)]">
              游戏研发与系统设计博客
            </h1>
            <p className="text-base sm:text-lg text-[var(--text-primary)]/85 leading-relaxed">
              收录 Unity 性能实战、UGUI 渲染优化、服务器高并发治理、ARPG 经济循环与情绪杠杆等原创长文，支持实时检索与标签筛选。
            </p>
          </motion.div>

          {/* Search Input */}
          <div className="mt-8 max-w-xl">
            <div className="relative">
              <input
                type="text"
                aria-label="搜索文章"
                placeholder="搜索标题、摘要或标签（例如 Unity、性能、暗黑）..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-20 py-3.5 rounded-xl border-2 border-[var(--border-ink)] bg-[var(--bg-secondary)] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] shadow-[3px_3px_0_0_var(--shadow-ink)] font-medium text-sm sm:text-base focus:outline-none"
              />
              <svg
                className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--text-tertiary)]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-tertiary)] font-mono text-xs font-bold text-[var(--text-primary)]"
                >
                  清除
                </button>
              )}
            </div>
          </div>

          {/* Tag Pills */}
          <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="文章标签筛选">
            {categories.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-1.5 rounded-xl border-2 border-[var(--border-ink)] text-xs sm:text-sm font-bold transition-all ${
                    active
                      ? 'bg-[#14141A] text-[#FAF7F2] dark:bg-[#34D399] dark:text-[#0B1914] shadow-[2px_2px_0_0_var(--shadow-ink)]'
                      : 'bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:-translate-y-0.5'
                  }`}
                >
                  {category === '全部' ? `全部 (${posts.length})` : `#${category}`}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="bg-[var(--bg-primary)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
          <div className="flex items-center justify-between mb-6 text-xs font-mono font-bold text-[var(--text-tertiary)]">
            <span>
              SHOWING {filteredPosts.length} OF {posts.length} POSTS
            </span>
            {(activeCategory !== '全部' || searchQuery.trim() !== '') && (
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('全部');
                  setSearchQuery('');
                }}
                className="text-[var(--accent-cobalt)] hover:underline"
              >
                重置筛选
              </button>
            )}
          </div>

          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post) => (
                <BlogCard key={post.slug} {...post} />
              ))}
            </div>
          ) : (
            <div className="arcade-card p-12 text-center max-w-lg mx-auto">
              <p className="font-mono text-sm font-black text-[var(--accent-crimson)] mb-2">
                NO MATCH FOUND
              </p>
              <p className="text-lg font-bold text-[var(--text-primary)] mb-2">
                没有找到符合条件的文章
              </p>
              <p className="text-sm text-[var(--text-secondary)] mb-6">
                试试更换关键词，或切换回全部标签浏览全部 {posts.length} 篇长文。
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('全部');
                }}
                className="arcade-btn arcade-btn-primary"
              >
                查看全部文章
              </button>
            </div>
          )}
        </div>
      </section>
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
