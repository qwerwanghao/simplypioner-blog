import Link from 'next/link';
import Layout from '@/components/Layout';
import { getCareerTimeline } from '@/data/portfolio';
import { getSiteCopy } from '@/lib/siteConfig';
import { useLanguage } from '@/lib/language';

export default function About() {
  const { t } = useLanguage();
  const site = getSiteCopy(t);
  return (
    <Layout title={t('About', '关于我')} canonicalPath="/about" intro={<>
      <h1>{t('Hi, I’m SimplyPioner', '你好，我是 SimplyPioner')}</h1>
      <p>{t('I love Pokémon. Like Eevee, I like having more than one path. I make games, build tools and write about both.', '我是宝可梦爱好者。和伊布一样，我喜欢有好几条进化路线。做游戏，造工具，再把其中的故事写下来。')}</p>
      <div className="caption">{site.author} · {site.location}</div>
      <div className="tree">
        <Link href="/projects">{t('Making games', '做游戏')}</Link>
        <Link href="/skills">{t('Building tools', '造工具')}</Link>
        <Link href="/blog">{t('Writing', '写日志')}</Link>
      </div>
    </>}>
      <section className="tray timeline">
        <h2>{t('Evolution tree', '成长与进化')}</h2>
        {getCareerTimeline(t).map(job => <section key={job.company}>
          <div className="caption">{job.period}</div>
          <h2>{job.company}</h2>
          <b>{job.role}</b>
          <p>{job.summary}</p>
          <ul>{job.bullets.map(line => <li key={line}>{line}</li>)}</ul>
        </section>)}
        <section>
          <h2>{t('Zhengzhou University of Science and Technology', '郑州科技学院')}</h2>
          <p>{t('Building Environment and Energy Engineering · Bachelor’s degree · Ranked in the top 5–20%', '建筑环境与能源应用工程 · 本科 · 成绩排名 5%–20%')}</p>
        </section>
      </section>
    </Layout>
  );
}
