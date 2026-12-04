import { useLanguage } from '@/lib/language';
import React from 'react';
import Link from 'next/link';
import Layout from '@/components/Layout';

const Custom404Page = () => {
  const { t } = useLanguage();
  return (
    <Layout
      title={t('404 Page Not Found', '404 页面未找到')}
      description={t('The page you requested could not be found. Visit the home page, portfolio, or blog.', '您访问的地图关卡不存在，请返回首页、作品集或技术博客')}
    >
      <section className="min-h-[75vh] bg-[var(--band-amber-bg)] studio-dot-grid flex items-center justify-center px-4 py-16">
        <div className="arcade-card p-8 sm:p-12 max-w-xl w-full text-center bg-[var(--bg-secondary)]">
          <span className="inline-block px-3.5 py-1 rounded-full border-2 border-[var(--border-ink)] bg-[#F43F5E] text-white font-mono text-xs font-black tracking-widest mb-5">
            {t('STAGE 404 · OUT OF BOUNDS', '关卡 404 · 超出地图')}
          </span>

          <h1 className="text-6xl sm:text-7xl font-black font-mono tracking-tighter text-[var(--text-primary)] mb-4">
            404
          </h1>

          <h2 className="text-xl sm:text-2xl font-black text-[var(--text-primary)] mb-3">
            {t('Page not found', '当前关卡地图不存在')}
          </h2>

          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed mb-8">
            {t('This page may have moved or the address may be misspelled. Use a link below to get back on the map.', '你访问的页面可能已经移动、路径拼写有误，或者还没被加载进场景。请通过下方传送门返回主地图：')}
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/" className="arcade-btn arcade-btn-primary">
              {t('Back to home', '返回首页')}
            </Link>
            <Link href="/projects" className="arcade-btn arcade-btn-secondary">
              {t('Portfolio', '作品集')}
            </Link>
            <Link href="/blog" className="arcade-btn bg-[#FBBF24] text-[#14141A]">
              {t('Technical blog', '技术博客')}
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Custom404Page;
