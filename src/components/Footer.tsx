import { useLanguage } from '@/lib/language';
import React from 'react';
import Link from 'next/link';
import { getSiteCopy, SITE_META } from '@/lib/siteConfig';

const Footer = () => {
  const { t } = useLanguage();
  const site = getSiteCopy(t);
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { label: t('Home', '首页'), href: '/' },
    { label: t('Projects', '作品集'), href: '/projects' },
    { label: t('Technical blog', '技术博客'), href: '/blog' },
    { label: t('Skills', '技能树'), href: '/skills' },
    { label: t('About', '关于我'), href: '/about' },
    { label: t('Contact', '联系我'), href: '/contact' },
  ];

  return (
    <footer className="band-divider bg-[#14141A] text-[#FAF7F2] dark:bg-[#090B10]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          {/* Identity Block */}
          <div className="md:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-[#10B981] border-2 border-[#FAF7F2] flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="4" fill="#FAF7F2" stroke="#14141A" strokeWidth="2.2" />
                  <rect x="8" y="8" width="8" height="8" rx="1.8" fill="#FBBF24" stroke="#14141A" strokeWidth="2" />
                </svg>
              </span>
              <div>
                <p className="font-black text-lg tracking-tight leading-none">
                  {site.author} · {SITE_META.shortName}
                </p>
                <p className="font-mono text-xs text-[#34D399] mt-1">{site.role}</p>
              </div>
            </div>
            <p className="text-sm text-[#B9BFD2] leading-relaxed max-w-md">
              {t('Engineering notes on Unity3D client architecture, MOBA and ARPG performance, and developer automation.', '深耕 Unity3D 客户端架构、MOBA/ARPG 性能优化与研发自动化工具链，持续沉淀工程实战笔记。')}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="px-2.5 py-1 rounded-md bg-white/10 font-mono text-xs text-[#FBBF24]">
                {t(`BASE: ${site.location}`, `所在地：${site.location}`)}
              </span>
              <span className="px-2.5 py-1 rounded-md bg-white/10 font-mono text-xs text-[#60A5FA]">
                {t('EXP: 5.5+ YRS', '经验：5.5+ 年')}
              </span>
            </div>
          </div>

          {/* Site Navigation */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#34D399] mb-4">
              {t('NAVIGATION', '站内导航')}
            </h3>
            <div className="grid grid-cols-2 gap-y-3 gap-x-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-semibold text-[#D6DAE8] hover:text-[#34D399] transition-colors inline-flex items-center gap-1.5"
                >
                  <span className="font-mono text-xs text-[#6C7082]">&gt;</span>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Direct Channels */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#FBBF24] mb-4">
              {t('CONNECT', '联系')}
            </h3>
            <div className="space-y-2.5 text-sm">
              <a
                href={SITE_META.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[#D6DAE8] hover:text-[#34D399] transition-colors"
              >
                <span className="font-mono text-xs px-1.5 py-0.5 rounded bg-white/10">GH</span>
                <span>{SITE_META.githubHandle}</span>
              </a>
              <a
                href={`mailto:${SITE_META.email}`}
                className="flex items-center gap-2.5 text-[#D6DAE8] hover:text-[#34D399] transition-colors break-all"
              >
                <span className="font-mono text-xs px-1.5 py-0.5 rounded bg-white/10">EM</span>
                <span>{SITE_META.email}</span>
              </a>
              <a
                href={SITE_META.phoneHref}
                className="flex items-center gap-2.5 text-[#D6DAE8] hover:text-[#34D399] transition-colors"
              >
                <span className="font-mono text-xs px-1.5 py-0.5 rounded bg-white/10">PH</span>
                <span>{SITE_META.phone}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs font-mono text-[#8790AA]">
          <p>© {currentYear} {site.author} ({SITE_META.shortName}). {t('All rights reserved.', '保留所有权利。')}</p>
          <p>{t('Built with Next.js 14 · Tailwind CSS · HTML5 Canvas', '使用 Next.js 14 · Tailwind CSS · HTML5 Canvas 构建')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
