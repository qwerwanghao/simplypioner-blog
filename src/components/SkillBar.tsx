import React from 'react';
import { motion } from 'framer-motion';

interface SkillBarProps {
  name: string;
  level: number;
  code?: string;
  note?: string;
  accent?: 'emerald' | 'cobalt' | 'violet';
}

const FILL_COLORS = {
  emerald: 'bg-[#10B981]',
  cobalt: 'bg-[#3B82F6]',
  violet: 'bg-[#8B5CF6]',
};

const SkillBar = ({ name, level, code, note, accent = 'emerald' }: SkillBarProps) => {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          {code && (
            <span className="px-1.5 py-0.5 rounded-md border border-[var(--border-ink)] bg-[var(--bg-tertiary)] font-mono text-[10px] font-black text-[var(--text-primary)] shrink-0">
              {code}
            </span>
          )}
          <span className="text-sm font-bold text-[var(--text-primary)] break-words min-w-0">{name}</span>
        </div>
        <span className="font-mono text-xs font-black text-[var(--text-secondary)] shrink-0">
          LV.{level}
        </span>
      </div>

      <div className="h-3 rounded-md border-2 border-[var(--border-ink)] bg-[var(--bg-tertiary)] overflow-hidden p-[1px]">
        <motion.div
          className={`h-full rounded-[3px] ${FILL_COLORS[accent]}`}
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
        />
      </div>

      {note && <p className="text-xs text-[var(--text-tertiary)] leading-relaxed">{note}</p>}
    </div>
  );
};

export default SkillBar;
