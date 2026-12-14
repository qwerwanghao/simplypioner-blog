import { createContext, useContext } from 'react';
import { FiMoon, FiSun, FiVolume2, FiVolumeX } from 'react-icons/fi';

import { useTheme } from '@/hooks/useTheme';
import { useLanguage } from '@/lib/language';

export const Sound = createContext({ enabled: false, toggle: () => {} });
export default function ThemeToggle() {
  const { t, language, setLanguage } = useLanguage();
  const { isDark, toggleTheme } = useTheme();
  const { enabled, toggle } = useContext(Sound);
  return (
    <div className="controls">
      <button onClick={toggle} aria-label={t('Sound', '音效')} aria-pressed={enabled}>
        {enabled ? <FiVolume2 /> : <FiVolumeX />}
      </button>
      <button onClick={toggleTheme} aria-label={t('Dark mode', '深色模式')} aria-pressed={isDark}>
        {isDark ? <FiSun /> : <FiMoon />}
      </button>
      <button onClick={() => setLanguage(language === 'en' ? 'zh-CN' : 'en')}
        aria-label={t('Switch to Chinese', '切换至英语')}>{t('中', 'EN')}</button>
    </div>
  );
}
