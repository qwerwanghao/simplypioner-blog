import { useState } from 'react';
import Link from 'next/link';
import { FiBook, FiZap } from 'react-icons/fi';
import Layout from '@/components/Layout';
import ArcadeBreakout from '@/components/ArcadeBreakout';
import Footer from '@/components/Footer';
import { useLanguage } from '@/lib/language';
import { getAllPosts, PostMeta } from '@/lib/mdx';
import { getProjects } from '@/data/portfolio';

export default function Home({ posts }: { posts: PostMeta[] }) {
  const { t } = useLanguage();
  const [play, setPlay] = useState(false);
  const [spark, setSpark] = useState(0);
  const intro = (
    <>
      <h1>SimplyPioner · No.025<button className="bolt" aria-label={t('Spark', '放电')}
        onClick={() => setSpark(spark + 1)}>
        <FiZap />{spark > 0 && <i key={spark} />}
      </button></h1>
      <p>{t('Pokémon fan and game creator. I make games in Unity and write about how they work.',
        '我是 SimplyPioner，宝可梦爱好者、游戏创作者。用 Unity 做游戏，也把屏幕背后的故事写下来。')}</p>
      <div className="caption">Pokémon UNITE · Unity · C# · Lua</div>
      <div className="actions">
        <Link className="key primary" href="/projects"><FiBook />{t('Open Pokédex', '打开作品图鉴')}</Link>
        <Link className="key" href="/blog">{t('Read Journal', '阅读日志')}</Link>
      </div>
      <div className="quick">
        <button aria-expanded={play} onClick={() => setPlay(!play)}>{play ? t('Close game', '收起游戏') : t('▶ Play Breakout', '▶ 玩打砖块')}</button>
        <Link href="/about">{t('About me', '关于我')}</Link>
        <Link href="/contact">{t('Contact', '留言')}</Link>
      </div>
    </>
  );
  return (
    <Layout canonicalPath="/" intro={intro}>
      {play && <section id="arcade-lab" className="tray"><ArcadeBreakout /></section>}
      <Footer posts={posts} projects={getProjects(t).slice(0, 3)} />
    </Layout>
  );
}

export function getStaticProps() {
  return { props: { posts: getAllPosts().slice(0, 3) } };
}
