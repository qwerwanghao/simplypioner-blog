import type { Translate } from '@/lib/language';

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://simplypioner-blog.vercel.app'
).replace(/\/$/, '');

export const SITE_META = {
  shortName: 'SimplyPioner',
  englishName: 'Wang Hao',
  email: 'qwerwanghao@gmail.com',
  phone: '186-3986-1974',
  phoneHref: 'tel:18639861974',
  githubUrl: 'https://github.com/qwerwanghao',
  githubHandle: 'github.com/qwerwanghao',
  repoSlug: 'qwerwanghao/simplypioner-blog',
  ogImage: '/images/og-image.png',
} as const;

export function getSiteCopy(t: Translate) {
  return {
    name: t('Wang Hao · SimplyPioner', '王浩 · SimplyPioner'),
    author: t(SITE_META.englishName, '王浩'),
    role: t('Senior Unity3D Client Engineer', 'Unity3D 高级客户端开发工程师'),
    location: t('Shenzhen, China', '中国·深圳'),
    defaultDescription: t(
      'Wang Hao’s portfolio and technical blog. A senior Unity3D client engineer with 5.5+ years in MOBA and ARPG architecture, performance optimization, and developer tooling.',
      '王浩（SimplyPioner）的个人作品集与技术博客：Unity3D 高级开发工程师，5.5+ 年游戏研发经验，聚焦 MOBA/ARPG 客户端架构、性能优化与开发工具定制。',
    ),
    defaultKeywords: t(
      'Unity3D, game development, C#, Lua, MOBA, ARPG, performance optimization, UGUI, Wang Hao, SimplyPioner',
      'Unity3D, 游戏开发, C#, Lua, MOBA, ARPG, 性能优化, UGUI, 王浩, SimplyPioner, 游戏客户端工程师',
    ),
  };
}
