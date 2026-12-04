import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import BackToTop from './BackToTop';
import SEO from './SEO';

export interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
  ogImage?: string;
  ogType?: 'website' | 'article';
  canonicalPath?: string;
  publishedTime?: string;
}

const Layout = ({
  children,
  title,
  description,
  ogImage,
  ogType,
  canonicalPath,
  publishedTime,
}: LayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-200">
      <SEO
        title={title}
        description={description}
        ogImage={ogImage}
        ogType={ogType}
        canonicalPath={canonicalPath}
        publishedTime={publishedTime}
      />

      <Navbar />

      <div className="flex-grow pt-16">{children}</div>

      <Footer />
      <BackToTop />
    </div>
  );
};

export default Layout;
