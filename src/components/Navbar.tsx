import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '@/lib/language';

export const editions = [
  { path: '/', name: 'pikachu', no: '025', type: 'Electric', label: 'Home', zh: '首页' },
  { path: '/projects', name: 'lucario', no: '448', type: 'Fighting / Steel', label: 'Projects', zh: '作品' },
  { path: '/blog', name: 'gengar', no: '094', type: 'Ghost / Poison', label: 'Journal', zh: '日志' },
  { path: '/skills', name: 'psyduck', no: '054', type: 'Water', label: 'Skills', zh: '技能' },
  { path: '/about', name: 'eevee', no: '133', type: 'Normal', label: 'About', zh: '关于' },
  { path: '/contact', name: 'jigglypuff', no: '039', type: 'Normal / Fairy', label: 'Contact', zh: '留言' },
  { path: '/404', name: 'snorlax', no: '143', type: 'Normal', label: '404', zh: '404' },
];

export default function Navbar({ current }: { current: string }) {
  const { t } = useLanguage();
  const reduce = useReducedMotion();
  return (
    <nav className="rack" aria-label={t('Cartridges', '卡带导航')}>
      {editions.slice(0, 6).map(({ path, name, label, zh }) => {
        const active = name === current;
        return (
          <Link key={name} href={path} data-pokemon={name} aria-current={active ? 'page' : undefined}>
            <motion.span className="cart" initial={active && !reduce ? { y: 0 } : false}
              animate={{ y: active ? 8 : 0 }}
              whileHover={reduce || active ? undefined : { y: -4 }}
              whileTap={reduce ? undefined : { y: 12 }}
              transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 26 }}>
              <b>{name}</b>
              <span>{t(label, zh)}</span>
            </motion.span>
          </Link>
        );
      })}
    </nav>
  );
}
