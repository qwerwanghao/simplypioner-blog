import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { motion, AnimatePresence } from 'framer-motion';
import ThemeToggle from './ThemeToggle';
import useTheme from '@/hooks/useTheme';

const NAV_ITEMS = [
  { href: '/', label: '首页', code: '01' },
  { href: '/projects', label: '作品集', code: '02' },
  { href: '/blog', label: '博客', code: '03' },
  { href: '/skills', label: '技能树', code: '04' },
  { href: '/about', label: '关于我', code: '05' },
  { href: '/contact', label: '联系', code: '06' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isDark, toggleTheme, mounted } = useTheme();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [router.asPath]);

  const isActive = (href: string) => {
    if (href === '/') return router.pathname === '/';
    return router.pathname === href || router.pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 border-b-2 ${
        scrolled
          ? 'border-[var(--border-ink)] shadow-[0_3px_0_0_var(--shadow-ink)]'
          : 'border-[var(--border-ink)]/70'
      }`}
      style={{
        backgroundColor: 'var(--surface-nav)',
        backdropFilter: 'blur(12px)',
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand Emblem */}
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <span className="w-9 h-9 rounded-xl bg-[#10B981] border-2 border-[var(--border-ink)] shadow-[2px_2px_0_0_var(--shadow-ink)] flex items-center justify-center transition-transform group-hover:-translate-y-0.5">
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="4" fill="#FAF7F2" stroke="#14141A" strokeWidth="2.2" />
              <rect x="8" y="8" width="8" height="8" rx="1.8" fill="#FBBF24" stroke="#14141A" strokeWidth="2" />
            </svg>
          </span>
          <div className="leading-none">
            <span className="block font-black text-base tracking-tight text-[var(--text-primary)]">
              SIMPLYPIONER
            </span>
            <span className="block font-mono text-[10px] font-bold tracking-widest text-[var(--text-tertiary)] uppercase mt-0.5">
              WANG HAO · GAME DEV
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="主导航" className="hidden md:flex items-center gap-1.5">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-1.5 rounded-xl text-sm font-bold transition-all border-2 ${
                  active
                    ? 'bg-[#14141A] text-[#FAF7F2] dark:bg-[#34D399] dark:text-[#0B1914] border-[var(--border-ink)] shadow-[2px_2px_0_0_var(--shadow-ink)]'
                    : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right HUD Controls */}
        <div className="flex items-center gap-2.5 shrink-0">
          <span className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border-2 border-[var(--border-ink)] bg-[var(--band-mint-bg)] text-[var(--band-mint-ink)] font-mono text-[11px] font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            UNITY3D · 60FPS
          </span>

          {mounted && <ThemeToggle isDark={isDark} toggleTheme={toggleTheme} />}

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="md:hidden w-10 h-10 rounded-xl border-2 border-[var(--border-ink)] bg-[var(--bg-secondary)] shadow-[2px_2px_0_0_var(--shadow-ink)] flex items-center justify-center text-[var(--text-primary)]"
            aria-label={isOpen ? '关闭菜单' : '打开菜单'}
            aria-expanded={isOpen}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden border-t-2 border-[var(--border-ink)] bg-[var(--bg-primary)]"
          >
            <nav aria-label="移动端导航" className="px-4 py-4 grid grid-cols-2 gap-2.5">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl border-2 border-[var(--border-ink)] font-bold text-sm ${
                      active
                        ? 'bg-[#14141A] text-[#FAF7F2] dark:bg-[#34D399] dark:text-[#0B1914] shadow-[2px_2px_0_0_var(--shadow-ink)]'
                        : 'bg-[var(--bg-secondary)] text-[var(--text-primary)]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[11px] opacity-65">{item.code}</span>
                  </Link>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
