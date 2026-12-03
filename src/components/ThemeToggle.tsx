import { useLanguage } from '@/lib/language';
import React from 'react';
import { motion } from 'framer-motion';

interface ThemeToggleProps {
  isDark: boolean;
  toggleTheme: () => void;
}

const ThemeToggle = ({ isDark, toggleTheme }: ThemeToggleProps) => {
  const { t } = useLanguage();
  const label = isDark ? t('Switch to light mode', '切换到浅色模式') : t('Switch to dark mode', '切换到深色模式');

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      whileTap={{ scale: 0.94 }}
      className="relative w-14 h-8 rounded-xl border-2 border-[var(--border-ink)] bg-[var(--bg-secondary)] shadow-[2px_2px_0_0_var(--shadow-ink)] p-1 flex items-center cursor-pointer"
      aria-label={label}
      title={label}
    >
      <motion.span
        className={`w-5 h-5 rounded-md border border-[var(--border-ink)] flex items-center justify-center text-[11px] ${
          isDark ? 'bg-[#FBBF24] text-[#14141A]' : 'bg-[#14141A] text-[#FAF7F2]'
        }`}
        animate={{ x: isDark ? 22 : 0 }}
        transition={{ type: 'spring', stiffness: 460, damping: 30 }}
      >
        {isDark ? '☀' : '☾'}
      </motion.span>
    </motion.button>
  );
};

export default ThemeToggle;
