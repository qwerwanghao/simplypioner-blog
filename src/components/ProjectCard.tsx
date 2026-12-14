import Image from 'next/image';
import type { ProjectItem } from '@/data/portfolio';
import { useLanguage } from '@/lib/language';

export default function ProjectCard({ project: p }: { project: ProjectItem }) {
  const { t } = useLanguage();
  return (
    <article className="module" id={p.id}>
      <div className="caption">{p.categoryLabel} · {p.period}</div>
      <h2>{p.title}</h2>
      <p>{p.description}</p>
      <details>
        <summary>{t('Inside the cartridge', '查看卡带详情')}</summary>
        {p.image && <Image src={p.image} alt={p.subtitle} width={800} height={450} />}
        <p>{p.role} · {p.teamContext}</p>
        <p>{p.tags.join(' / ')}</p>
        {p.metrics.map(m => <p key={m.label}>{m.label} <b>{m.value}</b></p>)}
        <ul>{p.highlights.map(line => <li key={line}>{line}</li>)}</ul>
        <p>{p.architectureNote}</p>
        <div className="quick">
          {p.liveUrl && <a href={p.liveUrl}>{t('Visit site', '访问网站')} ↗</a>}
          {p.githubUrl && <a href={p.githubUrl}>GitHub ↗</a>}
        </div>
      </details>
    </article>
  );
}
