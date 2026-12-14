import { ReactNode } from 'react';
import { useRouter } from 'next/router';
import Image from 'next/image';
import Navbar, { editions } from './Navbar';
import ThemeToggle from './ThemeToggle';
import BackToTop from './BackToTop';
import SEO from './SEO';

export interface LayoutProps {
  children: ReactNode;
  title?: string;
  description?: string;
  ogImage?: string;
  ogType?: 'website' | 'article';
  canonicalPath?: string;
  publishedTime?: string;
  intro?: ReactNode;
}

function Hardware() {
  return <div aria-hidden="true" className="hardware"><i /><i /><i /><i /></div>;
}

export default function Layout({ children, intro, ...seo }: LayoutProps) {
  const { pathname } = useRouter();
  const article = pathname === '/blog/[slug]';
  const { name, type, no } = editions.find(item => item.path === (article ? '/blog' : pathname)) ?? editions[6];
  return (
    <div className={article ? 'console reading' : 'console'} data-pokemon={name}>
      <SEO {...seo} />
      <Hardware />
      <Navbar current={name} />
      <div className="glass">
        <header className="rail">
          <span>{type} type · <strong>{name} edition</strong> · No.{no}</span>
          <i aria-hidden="true" />
          <ThemeToggle />
        </header>
        <main>
          {intro && (
            <section className="hero">
              <div className="copy">{intro}</div>
              <div className="portrait">
                <Hardware />
                <Image src={`/images/pokemon/${name}.jpg`} width={1024} height={1024} priority alt={name} />
              </div>
            </section>
          )}
          {children}
        </main>
      </div>
      <BackToTop />
    </div>
  );
}
