export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://simplypioner-blog.vercel.app'
).replace(/\/$/, '');

export const SITE_META = {
  name: '王浩 · SimplyPioner',
  shortName: 'SimplyPioner',
  author: '王浩',
  englishName: 'Wang Hao',
  role: 'Unity3D 高级客户端开发工程师',
  tagline: '5.5+ 年 MOBA & ARPG 游戏研发 · 性能优化 · 工具链定制',
  location: '中国·深圳',
  email: 'qwerwanghao@gmail.com',
  phone: '186-3986-1974',
  phoneHref: 'tel:18639861974',
  githubUrl: 'https://github.com/qwerwanghao',
  githubHandle: 'github.com/qwerwanghao',
  repoSlug: 'qwerwanghao/simplypioner-blog',
  defaultDescription:
    '王浩（SimplyPioner）的个人作品集与技术博客：Unity3D 高级开发工程师，5.5+ 年游戏研发经验，聚焦 MOBA/ARPG 客户端架构、性能优化与开发工具定制。',
  defaultKeywords:
    'Unity3D, 游戏开发, C#, Lua, MOBA, ARPG, 性能优化, UGUI, 王浩, SimplyPioner, 游戏客户端工程师',
  ogImage: '/images/og-image.png',
} as const;
