import { useLanguage } from '@/lib/language';
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Layout from '@/components/Layout';
import SkillBar from '@/components/SkillBar';
import { getDevTools, getPlatforms, getSkillGroups } from '@/data/portfolio';

const SkillsPage = () => {
  const { t } = useLanguage();
  const tierFilters = [
    { key: 'all', label: t('All tiers', '全部层级') },
    { key: 'master', label: t('Core expertise', '精通核心') },
    { key: 'proficient', label: t('Advanced skills', '熟练进阶') },
    { key: 'familiar', label: t('Additional skills', '拓展视野') },
  ];

  const skillGroups = getSkillGroups(t);
  const [activeTier, setActiveTier] = useState('all');

  const visibleGroups =
    activeTier === 'all'
      ? skillGroups
      : skillGroups.filter((group) => group.id === activeTier);

  return (
    <Layout
      title={t('Skill Tree', '技能树')}
      description={t('A skills matrix covering Unity3D, C#, Lua, performance, cross-platform releases, and developer tooling.', 'Unity3D、C#、Lua、性能优化、跨平台交付与研发工具链技能矩阵')}
      canonicalPath="/skills"
    >
      {/* Header Band */}
      <section className="bg-[var(--band-violet-bg)] studio-dot-grid border-b-2 border-[var(--border-ink)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-18">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl space-y-4"
          >
            <span className="arcade-kicker">{t('SKILL TREE · ATTRIBUTE MATRIX', '技能树 · 能力矩阵')}</span>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-[var(--band-violet-ink)]">
              {t('Game Client Engineering Skill Tree', '游戏客户端研发技能树')}
            </h1>
            <p className="text-base sm:text-lg text-[var(--text-primary)]/85 leading-relaxed">
              {t('Over 5.5 years of hands-on game engineering across Unity3D architecture, performance tuning, cross-platform releases, and tooling automation.', '5.5+ 年一线游戏工程实践沉淀，围绕 Unity3D 引擎架构、性能调优、多端发布与工具链自动化持续升级能力点。')}
            </p>
          </motion.div>

          {/* Tier Filter */}
          <div className="mt-8 flex flex-wrap gap-2.5">
            {tierFilters.map((tier) => {
              const active = activeTier === tier.key;
              return (
                <button
                  key={tier.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveTier(tier.key)}
                  className={`px-4 py-2 rounded-xl border-2 border-[var(--border-ink)] text-sm font-bold transition-all ${
                    active
                      ? 'bg-[#14141A] text-[#FAF7F2] dark:bg-[#34D399] dark:text-[#0B1914] shadow-[3px_3px_0_0_var(--shadow-ink)]'
                      : 'bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:-translate-y-0.5'
                  }`}
                >
                  {tier.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Skills Matrix */}
      <section className="bg-[var(--bg-primary)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16 space-y-16">
          <div
            className={`grid grid-cols-1 gap-6 ${
              visibleGroups.length === 1 ? 'max-w-3xl mx-auto' : 'lg:grid-cols-3'
            }`}
          >
            {visibleGroups.map((group) => (
              <div key={group.id} className="arcade-card p-6 flex flex-col">
                <div className="mb-6 pb-4 border-b border-[var(--border-subtle)]">
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-md border border-[var(--border-ink)] font-mono text-[11px] font-black mb-2 ${
                      group.accent === 'emerald'
                        ? 'bg-[var(--band-mint-bg)] text-[var(--band-mint-ink)]'
                        : group.accent === 'cobalt'
                        ? 'bg-[var(--band-cobalt-bg)] text-[var(--band-cobalt-ink)]'
                        : 'bg-[var(--band-violet-bg)] text-[var(--band-violet-ink)]'
                    }`}
                  >
                    {group.badge}
                  </span>
                  <h2 className="text-xl font-black text-[var(--text-primary)]">{group.title}</h2>
                  <p className="text-xs text-[var(--text-tertiary)] mt-1">{group.description}</p>
                </div>

                <div className="space-y-5 flex-1">
                  {group.skills.map((skill) => (
                    <SkillBar
                      key={skill.code}
                      name={skill.name}
                      level={skill.level}
                      code={skill.code}
                      note={skill.note}
                      accent={group.accent}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Target Platforms */}
          <div>
            <div className="mb-6">
              <span className="font-mono text-xs font-black text-[var(--accent-primary)] uppercase tracking-widest">
                {t('CROSS-PLATFORM SHIPPING', '跨平台交付')}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight mt-1">{t('Cross-Platform Release Experience', '多平台发布经验')}</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {getPlatforms(t).map((platform) => (
                <div key={platform.name} className="arcade-card arcade-card-interactive p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-2.5 py-1 rounded-lg border-2 border-[var(--border-ink)] bg-[#14141A] text-[#34D399] font-mono text-xs font-black">
                      {platform.code}
                    </span>
                    <span className="font-mono text-xs font-bold text-[var(--text-tertiary)]">
                      {platform.years}
                    </span>
                  </div>
                  <h3 className="text-lg font-black text-[var(--text-primary)]">{platform.name}</h3>
                  <p className="text-xs text-[var(--text-secondary)] mt-2 leading-relaxed">
                    {platform.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Dev Toolchain */}
          <div className="arcade-card p-6 sm:p-8 bg-[var(--band-mint-bg)]">
            <div className="mb-5">
              <span className="font-mono text-xs font-black text-[var(--band-mint-ink)] uppercase tracking-widest">
                {t('DAILY INVENTORY', '日常装备')}
              </span>
              <h2 className="text-2xl font-black text-[var(--band-mint-ink)] mt-1">{t('Development and Profiling Tools', '常用研发与分析工具')}</h2>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {getDevTools(t).map((tool) => (
                <span
                  key={tool}
                  className="px-3.5 py-2 rounded-xl border-2 border-[var(--border-ink)] bg-[var(--bg-secondary)] text-sm font-bold text-[var(--text-primary)] shadow-[2px_2px_0_0_var(--shadow-ink)]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default SkillsPage;
