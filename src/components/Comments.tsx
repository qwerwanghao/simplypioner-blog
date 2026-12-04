'use client';

import { useLanguage } from '@/lib/language';
import Giscus from '@giscus/react';
import { useTheme } from '@/hooks/useTheme';

export default function Comments() {
  const { language, t } = useLanguage();
  const { isDark, mounted } = useTheme();

  if (!mounted) {
    return (
      <section className="mt-16 arcade-card p-6 sm:p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-black text-[var(--text-primary)] tracking-tight">
            {t('Discussion', '读者讨论')}
          </h2>
          <span className="font-mono text-xs text-[var(--text-tertiary)]">GISCUS</span>
        </div>
        <div className="h-32 flex items-center justify-center rounded-xl bg-[var(--bg-tertiary)] border border-[var(--border-subtle)]">
          <span className="text-sm font-mono text-[var(--text-tertiary)]">{t('Loading comments…', '加载评论中...')}</span>
        </div>
      </section>
    );
  }

  return (
    <section className="mt-16 arcade-card p-6 sm:p-8">
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-[var(--border-subtle)]">
        <div>
          <h2 className="text-xl font-black text-[var(--text-primary)] tracking-tight">
            {t('Discussion', '读者讨论')}
          </h2>
          <p className="text-xs text-[var(--text-tertiary)] mt-1">
            {t('Join the conversation about game architecture and performance on GitHub Discussions.', '基于 GitHub Discussions · 欢迎留言交流游戏架构与性能优化')}
          </p>
        </div>
        <span className="px-2.5 py-1 rounded-lg border-2 border-[var(--border-ink)] bg-[var(--band-mint-bg)] text-[var(--band-mint-ink)] font-mono text-[11px] font-extrabold">
          GISCUS
        </span>
      </div>
      <Giscus
        repo="qwerwanghao/simplypioner-blog"
        repoId="R_kgDOOCYWwA"
        category="Announcements"
        categoryId="DIC_kwDOOCYWwM4C1N5Y"
        mapping="pathname"
        strict="0"
        reactionsEnabled="1"
        emitMetadata="0"
        inputPosition="top"
        theme={isDark ? 'dark' : 'light'}
        lang={language}
        loading="lazy"
      />
    </section>
  );
}
