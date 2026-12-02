import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Layout from '@/components/Layout';
import ProjectCard from '@/components/ProjectCard';
import { PROJECTS, ProjectCategory } from '@/data/portfolio';

type FilterKey = 'all' | ProjectCategory;

const FILTERS: { key: FilterKey; label: string; code: string }[] = [
  { key: 'all', label: '全部作品', code: 'ALL' },
  { key: 'game', label: '商业游戏', code: 'GAME' },
  { key: 'tool', label: '工程工具', code: 'TOOL' },
  { key: 'web', label: 'Web 作品', code: 'WEB' },
];

const ProjectsPage = () => {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  const visibleProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <Layout
      title="作品集 | 王浩 · SimplyPioner"
      description="王浩参与研发的商业游戏项目（宝可梦大集结、真三国无双霸）与自研 Unity/DevOps 工具展示"
      canonicalPath="/projects"
    >
      {/* Header Band */}
      <section className="bg-[var(--band-amber-bg)] studio-dot-grid border-b-2 border-[var(--border-ink)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-18">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-3xl space-y-4"
          >
            <span className="arcade-kicker">PORTFOLIO ARCHIVE · {PROJECTS.length} CARTRIDGES</span>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-[var(--band-amber-ink)]">
              游戏研发作品集与自研工具库
            </h1>
            <p className="text-base sm:text-lg text-[var(--text-primary)]/85 leading-relaxed">
              从千万级 DAU 跨平台 MOBA、高密度同屏动作 ARPG，到为团队节省 200+ 人天的自动化质检与合线工具。每张卡片均可展开查看架构亮点与具体贡献。
            </p>
          </motion.div>

          {/* Category Filter Bar */}
          <div className="mt-8 flex flex-wrap gap-2.5" role="tablist" aria-label="项目分类筛选">
            {FILTERS.map((filter) => {
              const count =
                filter.key === 'all'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === filter.key).length;
              const isActive = activeFilter === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.key)}
                  className={`px-4 py-2 rounded-xl border-2 border-[var(--border-ink)] font-bold text-sm transition-all flex items-center gap-2 ${
                    isActive
                      ? 'bg-[#14141A] text-[#FAF7F2] dark:bg-[#34D399] dark:text-[#0B1914] shadow-[3px_3px_0_0_var(--shadow-ink)]'
                      : 'bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:-translate-y-0.5'
                  }`}
                >
                  <span>{filter.label}</span>
                  <span className="font-mono text-xs opacity-75">({count})</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Grid Band */}
      <section className="bg-[var(--bg-primary)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {visibleProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                defaultExpanded={idx < 2 && activeFilter === 'all'}
              />
            ))}
          </div>

          {/* Bottom Link to Blog & Contact */}
          <div className="mt-14 arcade-card p-6 sm:p-8 bg-[var(--band-mint-bg)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-black text-[var(--band-mint-ink)]">
                想深入了解这些项目背后的技术复盘？
              </h2>
              <p className="text-sm text-[var(--text-primary)]/80 mt-1">
                我在技术博客中详细拆解了 Unity Profiler 优化、UGUI 合批与活动系统架构实战。
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link href="/blog" className="arcade-btn arcade-btn-primary">
                阅读技术复盘 →
              </Link>
              <Link href="/contact" className="arcade-btn arcade-btn-secondary">
                联系交流
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ProjectsPage;
