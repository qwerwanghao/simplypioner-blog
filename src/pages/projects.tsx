import { useState } from 'react';
import Layout from '@/components/Layout';
import ProjectCard from '@/components/ProjectCard';
import { getProjects } from '@/data/portfolio';
import { useLanguage } from '@/lib/language';

export default function Projects() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState('all');
  const filters = { all: t('All', '全部'), game: t('Games', '游戏'), tool: t('Tools', '工具'), web: t('Web', '网站') };
  const projects = getProjects(t).filter(p => filter === 'all' || p.category === filter);
  return (
    <Layout title={t('Projects', '作品')} canonicalPath="/projects" intro={<>
      <h1>{t('Project Pokédex', '作品图鉴')}</h1>
      <p>{t('From Pokémon UNITE to the tools I use to catch bugs. Open a cartridge for the story behind each build.', '从《宝可梦大集结》到抓虫用的开发工具。打开卡带，看看每个项目背后的工程细节。')}</p>
      <div className="actions">{Object.entries(filters).map(([key, label]) =>
        <button className="key" key={key} aria-pressed={filter === key} onClick={() => setFilter(key)}>{label}</button>)}</div>
    </>}>
      <div className="tray projects">{projects.map(p => <ProjectCard project={p} key={p.id} />)}</div>
    </Layout>
  );
}
