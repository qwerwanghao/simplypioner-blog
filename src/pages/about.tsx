import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Layout from '@/components/Layout';
import { CAREER_TIMELINE } from '@/data/portfolio';
import { SITE_META } from '@/lib/siteConfig';

const MASTER_TAGS = [
  'Unity3D',
  'C#',
  'UGUI',
  'Lua',
  'OOP',
  '活动系统架构',
  'Editor 工具开发',
  '代码重构',
  'AI 辅助工具',
];

const FAMILIAR_TAGS = [
  'ECS / JobSystem',
  '网络同步',
  '热更新',
  'AssetBundle',
  'CI/CD (Jenkins)',
  '性能优化',
  'Shader',
  'RenderDoc',
];

const AboutPage = () => {
  return (
    <Layout
      title="关于我 | 王浩 · SimplyPioner"
      description="Unity3D 高级客户端工程师王浩的履历档案、项目经历与核心成就"
      canonicalPath="/about"
    >
      {/* Hero Band */}
      <section className="bg-[var(--band-mint-bg)] studio-dot-grid border-b-2 border-[var(--border-ink)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-18">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-8 space-y-4">
              <span className="arcade-kicker">CHARACTER PROFILE · ABOUT ME</span>
              <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-[var(--band-mint-ink)]">
                你好，我是{SITE_META.author}
              </h1>
              <p className="text-base sm:text-lg text-[var(--text-primary)]/85 leading-relaxed max-w-2xl">
                Unity3D 高级客户端工程师，5.5+ 年移动与主机平台游戏开发经验。精通 Unity3D、C#、UGUI 框架与可配置化活动系统架构，具备丰富跨端适配、底层性能攻坚与自研工具提效实战经验。
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="arcade-card p-5 bg-[var(--bg-secondary)] space-y-3 font-mono text-xs">
                <div className="flex justify-between pb-2 border-b border-[var(--border-subtle)]">
                  <span className="text-[var(--text-tertiary)]">NICKNAME</span>
                  <span className="font-black text-[var(--text-primary)]">SimplyPioner</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-[var(--border-subtle)]">
                  <span className="text-[var(--text-tertiary)]">LOCATION</span>
                  <span className="font-black text-[var(--text-primary)]">{SITE_META.location}</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-[var(--border-subtle)]">
                  <span className="text-[var(--text-tertiary)]">EXPERIENCE</span>
                  <span className="font-black text-[var(--accent-primary)]">5.5+ YEARS</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--text-tertiary)]">SPECIALTY</span>
                  <span className="font-black text-[var(--text-primary)]">MOBA · ARPG</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Achievements & Tech Loadout */}
      <section className="bg-[var(--bg-primary)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16 space-y-14">
          {/* Core Achievements */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-6">
              关键工程成就
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="arcade-card p-6 bg-[var(--band-cobalt-bg)]">
                <p className="font-mono text-xs font-black text-[var(--band-cobalt-ink)] mb-2">
                  ACHIEVEMENT 01
                </p>
                <p className="text-3xl font-black font-mono text-[var(--text-primary)]">千万级 DAU</p>
                <p className="text-sm text-[var(--text-primary)]/80 mt-2 leading-relaxed">
                  2 款大型商业游戏成功上线运行，覆盖移动端与 Nintendo Switch 海量玩家。
                </p>
              </div>
              <div className="arcade-card p-6 bg-[var(--band-amber-bg)]">
                <p className="font-mono text-xs font-black text-[var(--band-amber-ink)] mb-2">
                  ACHIEVEMENT 02
                </p>
                <p className="text-3xl font-black font-mono text-[var(--text-primary)]">200+ 人天</p>
                <p className="text-sm text-[var(--text-primary)]/80 mt-2 leading-relaxed">
                  自研多款 Unity Editor 质检工具与 SVN 合线机器人，大幅降低人工成本与资产出错率。
                </p>
              </div>
              <div className="arcade-card p-6 bg-[var(--band-rose-bg)]">
                <p className="font-mono text-xs font-black text-[var(--band-rose-ink)] mb-2">
                  ACHIEVEMENT 03
                </p>
                <p className="text-3xl font-black font-mono text-[var(--text-primary)]">FPS +20%</p>
                <p className="text-sm text-[var(--text-primary)]/80 mt-2 leading-relaxed">
                  深度优化低端机型帧率与高频战斗飘字内存，GC Alloc 显著降低 70%。
                </p>
              </div>
            </div>
          </div>

          {/* Tech Loadout */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight">技术装备栏</h2>
              <Link
                href="/skills"
                className="font-mono text-xs font-extrabold text-[var(--accent-primary)] hover:underline"
              >
                查看完整技能树与熟练度 →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="arcade-card p-6">
                <span className="inline-block px-2.5 py-1 rounded-lg border-2 border-[var(--border-ink)] bg-[var(--band-mint-bg)] text-[var(--band-mint-ink)] font-mono text-xs font-black mb-4">
                  PRIMARY · 精通
                </span>
                <div className="flex flex-wrap gap-2">
                  {MASTER_TAGS.map((skill) => (
                    <span key={skill} className="arcade-chip">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div className="arcade-card p-6">
                <span className="inline-block px-2.5 py-1 rounded-lg border-2 border-[var(--border-ink)] bg-[var(--band-cobalt-bg)] text-[var(--band-cobalt-ink)] font-mono text-xs font-black mb-4">
                  SECONDARY · 熟悉
                </span>
                <div className="flex flex-wrap gap-2">
                  {FAMILIAR_TAGS.map((skill) => (
                    <span key={skill} className="arcade-chip">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Career Timeline */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-6">
              职业成长时间线
            </h2>
            <div className="space-y-6">
              {CAREER_TIMELINE.map((item) => (
                <div key={item.company} className="arcade-card p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                    <div>
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-md border border-[var(--border-ink)] font-mono text-[11px] font-black mb-2 ${
                          item.accent === 'cobalt'
                            ? 'bg-[var(--band-cobalt-bg)] text-[var(--band-cobalt-ink)]'
                            : 'bg-[var(--band-rose-bg)] text-[var(--band-rose-ink)]'
                        }`}
                      >
                        {item.badge}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-black text-[var(--text-primary)]">
                        {item.company}
                      </h3>
                      <p className="text-sm font-bold text-[var(--accent-primary)] mt-0.5">
                        {item.role}
                      </p>
                    </div>
                    <span className="self-start sm:self-center px-3 py-1.5 rounded-xl border-2 border-[var(--border-ink)] bg-[var(--bg-tertiary)] font-mono text-xs font-extrabold">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] mb-4">{item.summary}</p>
                  <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span className="font-mono font-black text-[var(--accent-primary)]">▸</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-6">教育背景</h2>
            <div className="arcade-card p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="font-mono text-xs font-bold text-[var(--text-tertiary)]">
                  BACHELOR DEGREE
                </span>
                <h3 className="text-xl font-black text-[var(--text-primary)] mt-1">郑州科技学院</h3>
                <p className="text-sm text-[var(--text-secondary)] mt-1">
                  建筑环境与能源应用工程 · 本科 · 成绩排名：5%–20%
                </p>
              </div>
              <span className="self-start sm:self-center px-3.5 py-1.5 rounded-xl border-2 border-[var(--border-ink)] bg-[var(--band-amber-bg)] text-[var(--band-amber-ink)] font-mono text-xs font-black">
                2016.09 – 2020.06
              </span>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default AboutPage;
