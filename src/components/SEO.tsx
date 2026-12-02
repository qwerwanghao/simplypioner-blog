import React from 'react';
import Head from 'next/head';
import { SITE_META, SITE_URL } from '@/lib/siteConfig';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
  ogType?: 'website' | 'article';
  canonicalPath?: string;
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
}

const SEO = ({
  title = SITE_META.name,
  description = SITE_META.defaultDescription,
  keywords = SITE_META.defaultKeywords,
  ogImage = SITE_META.ogImage,
  ogType = 'website',
  canonicalPath,
  publishedTime,
  modifiedTime,
  author = SITE_META.author,
}: SEOProps) => {
  const fullTitle = title.includes(SITE_META.shortName) || title === SITE_META.name
    ? title
    : `${title} | ${SITE_META.name}`;
  const fullOgImage = ogImage.startsWith('http') ? ogImage : `${SITE_URL}${ogImage}`;
  const canonicalUrl = canonicalPath
    ? `${SITE_URL}${canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`}`
    : undefined;

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content={author} />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta charSet="utf-8" />

      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}

      {/* Open Graph */}
      <meta property="og:type" content={ogType} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={fullOgImage} />
      <meta property="og:site_name" content={SITE_META.name} />
      <meta property="og:locale" content="zh_CN" />
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={fullOgImage} />

      {/* Article Meta */}
      {ogType === 'article' && publishedTime && (
        <meta property="article:published_time" content={publishedTime} />
      )}
      {ogType === 'article' && modifiedTime && (
        <meta property="article:modified_time" content={modifiedTime} />
      )}
      {ogType === 'article' && author && (
        <meta property="article:author" content={author} />
      )}

      {/* Icons & Manifest (all exist in /public) */}
      <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      <link rel="icon" href="/favicon.ico" />
      <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
      <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
      <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
      <link rel="manifest" href="/site.webmanifest" />

      <meta name="theme-color" content="#D9F7EA" media="(prefers-color-scheme: light)" />
      <meta name="theme-color" content="#0E1017" media="(prefers-color-scheme: dark)" />

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: SITE_META.author,
            alternateName: SITE_META.shortName,
            url: SITE_URL,
            jobTitle: SITE_META.role,
            email: SITE_META.email,
            sameAs: [SITE_META.githubUrl],
            knowsAbout: [
              'Unity3D',
              'C#',
              'Lua',
              'Game Development',
              'MOBA Games',
              'ARPG Games',
              'Performance Optimization',
              'Unity Editor Tools',
            ],
          }),
        }}
      />
    </Head>
  );
};

export default SEO;
