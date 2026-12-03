import { useLanguage } from '@/lib/language';
import React from 'react';
import Link from 'next/link';
import { GetStaticProps } from 'next';
import { motion } from 'framer-motion';
import Layout from '@/components/Layout';
import ArcadeBreakout from '@/components/ArcadeBreakout';
import BlogCard from '@/components/BlogCard';
import ProjectCard from '@/components/ProjectCard';
import { getProjects } from '@/data/portfolio';
import { getAllPosts, PostMeta } from '@/lib/mdx';
import { getSiteCopy, SITE_META } from '@/lib/siteConfig';

interface HomePageProps {
  latestPosts: PostMeta[];
  totalPostCount: number;
}

const HomePage = ({ latestPosts, totalPostCount }: HomePageProps) => {
  const { t } = useLanguage();
  const heroStats = [
    { value: '5.5+', label: t('Years in game dev', '年游戏研发'), code: 'EXP' },
    { value: t('10M+', '1000万+'), label: t('DAU in live games', 'DAU 商业项目'), code: 'SCALE' },
    { value: '-70%', label: t('Combat text GC', '战斗飘字 GC'), code: 'PERF' },
    { value: '200+', label: t('Person-days saved', '工具节省人天'), code: 'TOOLS' },
  ];

  const specialties = [
    {
      code: '01 · CLIENT',
      title: t('Unity3D Client Architecture', 'Unity3D 商业客户端架构'),
      desc: t('I’ve helped build MOBA and ARPG titles serving 10M daily players, including event systems, match replays, shared UI, and hot updates.', '深耕千万级 DAU MOBA & ARPG 研发，覆盖活动系统、对战回放、UI 组件库与热更新架构落地。'),
      accent: 'bg-[var(--band-mint-bg)] text-[var(--band-mint-ink)]',
    },
    {
      code: '02 · PERF',
      title: t('Cross-Platform Performance', '极限性能与跨端调优'),
      desc: t('I used Unity Profiler and RenderDoc to raise FPS by 20% on low-end devices and cut GC allocations by 70% in busy scenes.', '基于 Unity Profiler 与 RenderDoc 实战攻坚，推动低端机 FPS 提升 20%、高频场景 GC 降低 70%。'),
      accent: 'bg-[var(--band-cobalt-bg)] text-[var(--band-cobalt-ink)]',
    },
    {
      code: '03 · TOOLING',
      title: t('Developer Tooling and Automation', '自动化工具链与提效'),
      desc: t('I built a Unity Editor animation validator and a Python SVN merge bot that together saved the team over 200 person-days.', '打造 Unity Editor 动画质检套件与 Python SVN 多分支合线机器人，累计为团队节省 200+ 人天。'),
      accent: 'bg-[var(--band-amber-bg)] text-[var(--band-amber-ink)]',
    },
  ];

  const projects = getProjects(t);
  const featuredProjects = projects.slice(0, 3);
  const site = getSiteCopy(t);

  return (
    <Layout
      title={t('Game Development Portfolio and Blog', '游戏开发作品集与技术博客')}
      canonicalPath="/"
    >
      {/* BAND 1: HERO — Electric Mint Game-Dev Studio */}
      <section className="relative bg-[var(--band-mint-bg)] studio-dot-grid overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Identity Copy */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7 space-y-6"
            >
              <span className="arcade-kicker">
                <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
                {t('PLAYER 01 · SHENZHEN · UNITY3D ENGINEER', '玩家 01 · 深圳 · UNITY3D 工程师')}
              </span>

              <div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08] text-[var(--band-mint-ink)]">
                  {t('Hi, I’m Wang Hao', '你好，我是王浩')}
                  <span className="block text-2xl sm:text-3xl lg:text-4xl font-mono font-extrabold mt-2 text-[var(--text-primary)]">
                    {t('SIMPLYPIONER // GAME CLIENT DEV', 'SIMPLYPIONER // 游戏客户端开发')}
                  </span>
                </h1>
              </div>

              <p className="text-base sm:text-lg text-[var(--text-primary)]/85 leading-relaxed max-w-2xl font-medium">
                {t(`${site.role} with `, `${site.role}，拥有 `)}
                <strong>{t('5.5+ years', '5.5+ 年')}</strong>
                {t(' building games for mobile and console, including ', '移动与主机跨端游戏开发经验。参与过')}
                <strong className="underline decoration-2 underline-offset-4">{t('Pokémon UNITE', '《宝可梦大集结》')}</strong>
                {t(' and ', '与')}
                <strong className="underline decoration-2 underline-offset-4">{t('Dynasty Warriors: Overlords', '《真三国无双霸》')}</strong>
                {t('. I enjoy building responsive 60 FPS experiences, developer tools, and writing about how game systems work.', '等大型商业项目，热爱构建丝滑的 60FPS 交互体验、高效研发工具与游戏系统深度剖析。')}
              </p>

              {/* Role Chips */}
              <div className="flex flex-wrap gap-2">
                {['Unity3D / C#', t('Lua hot updates', 'Lua 热更'), 'MOBA & ARPG', 'Switch / iOS / Android', t('Performance optimization', '性能优化'), t('Editor tooling', 'Editor 工具')].map(
                  (chip) => (
                    <span key={chip} className="arcade-chip">
                      {chip}
                    </span>
                  )
                )}
              </div>

              {/* Primary CTAs */}
              <div className="flex flex-wrap gap-3 pt-2">
                <Link href="/projects" className="arcade-btn arcade-btn-primary">
                  <span>{t('Explore projects', '探索作品集')}</span>
                  <span className="font-mono text-xs opacity-80">({projects.length})</span>
                </Link>
                <Link href="/blog" className="arcade-btn arcade-btn-secondary">
                  <span>{t('Read the blog', '阅读技术博客')}</span>
                  <span className="font-mono text-xs text-[var(--accent-primary)]">({totalPostCount})</span>
                </Link>
                <a
                  href="#arcade-lab"
                  className="arcade-btn bg-[#FBBF24] text-[#14141A]"
                >
                  {t('Play the mini-game ↓', '试玩互动小游戏 ↓')}
                </a>
              </div>
            </motion.div>

            {/* Right Character HUD Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="arcade-card overflow-hidden bg-[var(--bg-secondary)]">
                {/* HUD Card Header */}
                <div className="px-5 py-3.5 bg-[#14141A] text-[#FAF7F2] border-b-2 border-[var(--border-ink)] flex items-center justify-between">
                  <span className="font-mono text-xs font-extrabold tracking-widest text-[#34D399]">
                    {t('CHARACTER SHEET', '角色资料')}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[#FBBF24] text-[#14141A] font-mono text-[11px] font-black">
                    LV.5.5+
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6 space-y-5">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl border-2 border-[var(--border-ink)] bg-[#10B981] shadow-[3px_3px_0_0_var(--shadow-ink)] flex items-center justify-center shrink-0">
                      <svg viewBox="0 0 40 40" className="w-10 h-10" fill="none" aria-hidden="true">
                        <rect x="4" y="4" width="32" height="32" rx="7" fill="#FAF7F2" stroke="#14141A" strokeWidth="3" />
                        <rect x="13" y="13" width="14" height="14" rx="3" fill="#FBBF24" stroke="#14141A" strokeWidth="2.5" />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-xl font-black text-[var(--text-primary)] truncate">
                        {t(site.author, `${site.author} · ${SITE_META.englishName}`)}
                      </h2>
                      <p className="text-xs font-mono font-bold text-[var(--accent-primary)] mt-0.5">
                        {t('CLASS: UNITY CLIENT ARCHITECT', '职业：UNITY 客户端架构')}
                      </p>
                      <p className="text-xs text-[var(--text-tertiary)] mt-0.5">
                        {t(`${site.location} · Tencent TiMi (contract) / Yifan Interactive`, `基地：${site.location} · 腾讯天美外派 / 易帆互动`)}
                      </p>
                    </div>
                  </div>

                  {/* Key Metrics Grid */}
                  <div className="grid grid-cols-2 gap-2.5">
                    {heroStats.map((stat) => (
                      <div
                        key={stat.label}
                        className="p-3 rounded-xl border-2 border-[var(--border-ink)] bg-[var(--bg-tertiary)]"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-mono text-[10px] font-bold text-[var(--text-tertiary)]">
                            {stat.code}
                          </span>
                          <span className="w-2 h-2 rounded-full bg-[var(--accent-primary)]" />
                        </div>
                        <p className="text-xl font-black font-mono text-[var(--text-primary)] leading-none">
                          {stat.value}
                        </p>
                        <p className="text-xs text-[var(--text-secondary)] mt-1">{stat.label}</p>
                      </div>
                    ))}
                  </div>

                  {/* Active Quest Footer */}
                  <div className="p-3.5 rounded-xl border-2 border-[var(--border-ink)] bg-[var(--band-amber-bg)] text-[var(--band-amber-ink)] flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] font-black uppercase tracking-wider">
                        {t('ACTIVE QUEST', '当前任务')}
                      </p>
                      <p className="text-xs sm:text-sm font-bold truncate mt-0.5">
                        {t('Game systems · Performance · AI developer tooling', '游戏系统解构 · 性能优化 · AI 研发工具链')}
                      </p>
                    </div>
                    <Link
                      href="/about"
                      className="px-3 py-1.5 rounded-lg border-2 border-[var(--border-ink)] bg-[var(--bg-secondary)] text-[var(--text-primary)] font-mono text-xs font-extrabold shrink-0 hover:-translate-y-0.5 transition-transform"
                    >
                      {t('Profile →', '档案 →')}
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* BAND 2: specialties STRIP */}
      <section className="band-divider bg-[var(--bg-primary)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {specialties.map((item) => (
              <div key={item.code} className="arcade-card p-6 flex flex-col gap-3">
                <span
                  className={`self-start px-2.5 py-1 rounded-lg border-2 border-[var(--border-ink)] font-mono text-[11px] font-black ${item.accent}`}
                >
                  {item.code}
                </span>
                <h2 className="text-xl font-black text-[var(--text-primary)] tracking-tight">
                  {item.title}
                </h2>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BAND 3: INTERACTIVE ARCADE LAB — Cobalt Band */}
      <section id="arcade-lab" className="band-divider bg-[var(--band-cobalt-bg)] studio-dot-grid">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="arcade-kicker mb-3">{t('INTERACTIVE MINI-GAME', '互动小游戏')}</span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[var(--band-cobalt-ink)]">
                {t('Frame Rate Breakout · Interactive Arcade Lab', '帧率破壁机 · 互动街机实验室')}
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-primary)]/80 mt-2 max-w-2xl">
                {t('This original mini-game runs on HTML5 Canvas with zero external physics dependencies. Clear GC and draw-call bottlenecks in Brick Breakout or chain combos in Pixel Rally.', '作为游戏开发者，个人主页当然要能直接玩。零第三方物理引擎、纯 HTML5 Canvas 原创编写，支持「砖块突围」清除 GC/DrawCall 瓶颈与「像素弹射」连击挑战。')}
              </p>
            </div>
            <span className="font-mono text-xs font-bold px-3 py-1.5 rounded-lg border-2 border-[var(--border-ink)] bg-[var(--bg-secondary)] self-start md:self-auto">
              {t('MOUSE · TOUCH · KEYBOARD', '鼠标 · 触屏 · 键盘')}
            </span>
          </div>

          <ArcadeBreakout />
        </div>
      </section>

      {/* BAND 4: FEATURED PORTFOLIO — Amber Cartridge Band */}
      <section className="band-divider bg-[var(--band-amber-bg)] studio-dot-grid">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="arcade-kicker mb-3">{t('SELECTED WORKS', '精选作品')}</span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[var(--band-amber-ink)]">
                {t('Selected Game Development Projects', '精选游研作品集')}
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-primary)]/80 mt-2">
                {t('Cross-platform commercial games with 10M daily players and reusable developer tools', '涵盖千万级 DAU 跨端商业游戏与高复用研发提效工具')}
              </p>
            </div>
            <Link href="/projects" className="arcade-btn arcade-btn-primary self-start sm:self-auto">
              {t(`View all ${projects.length} projects →`, `查看全部 ${projects.length} 个项目 →`)}
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* BAND 5: LATEST TECH BLOG — Studio Paper */}
      <section className="band-divider bg-[var(--bg-primary)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="arcade-kicker mb-3">{t(`TECH BLOG · ${totalPostCount} POSTS`, `技术博客 · ${totalPostCount} 篇文章`)}</span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[var(--text-primary)]">
                {t('Latest Engineering and Game Design Articles', '最新工程与游戏设计长文')}
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-2">
                {t('Notes on Unity performance, server concurrency, ARPG economy loops, and emotional leverage in game design', '持续记录 Unity 性能调优、服务器并发、ARPG 经济循环与情绪杠杆设计')}
              </p>
            </div>
            <Link href="/blog" className="arcade-btn arcade-btn-secondary self-start sm:self-auto">
              {t('Browse all articles →', '浏览全部博客 →')}
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestPosts.map((post) => (
              <BlogCard key={post.slug} {...post} />
            ))}
          </div>
        </div>
      </section>

      {/* BAND 6: DIRECT CONTACT CTA — Rose Accent Band */}
      <section className="band-divider bg-[var(--band-rose-bg)] studio-dot-grid">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
          <div className="arcade-card p-6 sm:p-10 bg-[var(--bg-secondary)] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="font-mono text-xs font-black uppercase tracking-widest text-[var(--accent-crimson)]">
                {t('READY TO COLLABORATE', '欢迎合作')}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[var(--text-primary)]">
                {t('Let’s Talk Unity Architecture, Performance, or Tooling', '聊聊 Unity 客户端架构、性能攻坚或开发工具合作')}
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)]">
                {t('Reach out by email, GitHub, or the contact form. Let’s build better game experiences.', '欢迎通过邮件、GitHub 或在线留言表单联系我，一起打磨更出色的游戏体验。')}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link href="/contact" className="arcade-btn arcade-btn-primary">
                {t('Go to contact page →', '前往联系页 →')}
              </Link>
              <a
                href={`mailto:${SITE_META.email}`}
                className="arcade-btn arcade-btn-secondary font-mono text-xs sm:text-sm"
              >
                {SITE_META.email}
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export const getStaticProps: GetStaticProps<HomePageProps> = async () => {
  const allPosts = getAllPosts();
  return {
    props: {
      latestPosts: allPosts.slice(0, 3),
      totalPostCount: allPosts.length,
    },
  };
};

export default HomePage;
