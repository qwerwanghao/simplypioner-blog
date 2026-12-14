import { useState } from 'react';
import Layout from '@/components/Layout';
import SkillBar from '@/components/SkillBar';
import { getSkillGroups, getPlatforms, getDevTools } from '@/data/portfolio';
import { useLanguage } from '@/lib/language';

export default function Skills() {
  const { t } = useLanguage();
  const [idea, setIdea] = useState(false);
  const [tier, setTier] = useState('');
  const groups = getSkillGroups(t);
  return (
    <Layout title={t('Skills', '技能')} canonicalPath="/skills" intro={<>
      <h1>{t('Psyduck’s toolkit', '可达鸭的工具箱')}</h1>
      <p aria-live="polite">{idea
        ? t('Confusion worked! The frame spike was a garbage collection. Time to check allocations.', '念力爆发！原来掉帧时触发了垃圾回收。去查查谁在反复分配内存。')
        : t('One frame just took forever. Psyduck is holding its head. Which tool should we reach for?', '这一帧怎么这么久？可达鸭抱住了脑袋。该掏出哪件工具？')}</p>
      <button className="key insight" aria-pressed={idea} onClick={() => setIdea(!idea)}>
        {idea ? t('Try again', '再想想') : t('Open Unity Profiler', '打开 Unity Profiler')}
      </button>
    </>}>
      <section className="tray">
        <select aria-label={t('Skill group', '技能分组')} value={tier} onChange={e => setTier(e.target.value)}>
          <option value="">{t('All skills', '全部技能')}</option>
          {groups.map(g => <option value={g.id} key={g.id}>{g.title}</option>)}
        </select>
        {groups.filter(g => !tier || tier === g.id).map(g => (
          <section className="group" key={g.id}>
            <h2>{g.title}</h2>
            <p>{g.description}</p>
            {g.skills.map(skill => <SkillBar key={skill.code} {...skill} />)}
          </section>
        ))}
        <h2>{t('Platforms', '平台')}</h2>
        {getPlatforms(t).map(p => <p key={p.code}><b>{p.name} · {p.years}</b> {p.detail}</p>)}
        <h2>{t('Tools', '开发工具')}</h2>
        <p>{getDevTools(t).join(' / ')}</p>
      </section>
    </Layout>
  );
}
