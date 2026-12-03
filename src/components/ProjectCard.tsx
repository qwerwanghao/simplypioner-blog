import { useLanguage } from '@/lib/language';
import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import type { ProjectItem } from '@/data/portfolio';

interface ProjectCardProps {
  project: ProjectItem;
  defaultExpanded?: boolean;
}

const ACCENT_MAP: Record<ProjectItem['accentColor'], { badge: string; bar: string }> = {
  cobalt: {
    badge: 'bg-[var(--band-cobalt-bg)] text-[var(--band-cobalt-ink)]',
    bar: 'bg-[#2563EB]',
  },
  crimson: {
    badge: 'bg-[var(--band-rose-bg)] text-[var(--band-rose-ink)]',
    bar: 'bg-[#E11D48]',
  },
  emerald: {
    badge: 'bg-[var(--band-mint-bg)] text-[var(--band-mint-ink)]',
    bar: 'bg-[#0E8F6B]',
  },
  amber: {
    badge: 'bg-[var(--band-amber-bg)] text-[var(--band-amber-ink)]',
    bar: 'bg-[#D97706]',
  },
  violet: {
    badge: 'bg-[var(--band-violet-bg)] text-[var(--band-violet-ink)]',
    bar: 'bg-[#7C3AED]',
  },
};

const ProjectCard = ({ project, defaultExpanded = false }: ProjectCardProps) => {
  const { t } = useLanguage();
  const [expanded, setExpanded] = useState(defaultExpanded);
  const [imgFailed, setImgFailed] = useState(false);
  const accent = ACCENT_MAP[project.accentColor];
  const showImage = Boolean(project.image && !imgFailed);

  return (
    <article className="arcade-card arcade-card-interactive overflow-hidden flex flex-col h-full">
      {/* Cover Visual */}
      <div className="relative aspect-[5/3] border-b-2 border-[var(--border-ink)] bg-[var(--bg-tertiary)] overflow-hidden">
        {showImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.image}
            alt={project.title}
            decoding="async"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className={`w-full h-full p-6 flex flex-col justify-between studio-dot-grid ${accent.badge}`}>
            <span className="font-mono text-xs font-extrabold uppercase tracking-widest">
              {project.categoryLabel}
            </span>
            <p className="font-black text-2xl leading-tight">{project.title}</p>
          </div>
        )}

        <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg border-2 border-[var(--border-ink)] bg-[#14141A] text-[#FAF7F2] font-mono text-[11px] font-bold">
          {project.period}
        </span>
      </div>

      {/* Main Content */}
      <div className="p-6 flex flex-col flex-1">
        <div className="mb-3">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span
              className={`px-2 py-0.5 rounded-md border border-[var(--border-ink)] font-mono text-[10px] font-extrabold ${accent.badge}`}
            >
              {project.categoryLabel}
            </span>
            <p className="font-mono text-xs font-bold text-[var(--text-tertiary)] uppercase tracking-wider">
              {project.teamContext}
            </p>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-[var(--text-primary)] tracking-tight leading-snug">
            {project.title}
          </h3>
          <p className="text-sm font-semibold text-[var(--accent-primary)] mt-1">
            {project.role}
          </p>
        </div>

        <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
          {project.description}
        </p>

        {/* Key Metrics */}
        <div className="grid grid-cols-3 gap-2 mb-5">
          {project.metrics.map((metric) => (
            <div
              key={metric.label}
              className="p-2.5 rounded-xl border-2 border-[var(--border-ink)] bg-[var(--bg-tertiary)] text-center"
            >
              <p className="font-mono text-xs sm:text-sm font-black text-[var(--text-primary)] leading-tight break-words">
                {metric.value}
              </p>
              <p className="text-[11px] text-[var(--text-tertiary)] mt-1 leading-tight break-words">
                {metric.label}
              </p>
            </div>
          ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-0.5 rounded-md border border-[var(--border-ink)]/60 bg-[var(--bg-primary)] font-mono text-[11px] font-bold text-[var(--text-primary)]"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Expandable Technical Details */}
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden mb-5"
            >
              <div className="p-4 rounded-xl border-2 border-[var(--border-ink)] bg-[var(--bg-tertiary)] space-y-3">
                <div>
                  <h4 className="font-mono text-xs font-extrabold uppercase tracking-wider text-[var(--text-primary)] mb-2">
                    {t('CORE CONTRIBUTIONS', '核心贡献')}
                  </h4>
                  <ul className="space-y-1.5 text-sm text-[var(--text-secondary)]">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className={`w-2 h-2 rounded-full mt-2 shrink-0 ${accent.bar}`} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-2.5 border-t border-[var(--border-subtle)] text-xs text-[var(--text-secondary)] leading-relaxed">
                  <strong className="text-[var(--text-primary)]">{t('Architecture notes: ', '架构思考：')}</strong>
                  {project.architectureNote}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Actions Footer */}
        <div className="mt-auto pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border-2 border-[var(--border-ink)] bg-[var(--bg-primary)] text-xs font-extrabold text-[var(--text-primary)] shadow-[2px_2px_0_0_var(--shadow-ink)] hover:-translate-y-0.5 transition-transform"
          >
            {expanded ? t('Hide technical details', '收起技术细节') : t('Show technical details', '展开技术亮点')}
            <svg
              className={`w-3.5 h-3.5 transition-transform ${expanded ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border-2 border-[var(--border-ink)] bg-[var(--bg-secondary)] text-xs font-bold text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-colors"
                aria-label={`${project.title} GitHub`}
              >
                <FiGithub className="w-3.5 h-3.5" />
                <span>{t('Source', '源码')}</span>
              </a>
            )}
            {project.liveUrl &&
              (project.liveUrl.startsWith('/') ? (
                <Link
                  href={project.liveUrl}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border-2 border-[var(--border-ink)] bg-[#14141A] text-[#FAF7F2] dark:bg-[#34D399] dark:text-[#0B1914] text-xs font-bold"
                >
                  <span>{t('Visit', '访问')}</span>
                  <FiExternalLink className="w-3.5 h-3.5" />
                </Link>
              ) : (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border-2 border-[var(--border-ink)] bg-[#14141A] text-[#FAF7F2] dark:bg-[#34D399] dark:text-[#0B1914] text-xs font-bold"
                >
                  <span>{t('Official website', '官网')}</span>
                  <FiExternalLink className="w-3.5 h-3.5" />
                </a>
              ))}
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
