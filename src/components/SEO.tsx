import React from 'react';
import Head from 'next/head';
import { useLanguage } from '@/lib/language';
import { getSiteCopy, SITE_META, SITE_URL } from '@/lib/siteConfig';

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
  title,
  description,
  keywords,
  ogImage = SITE_META.ogImage,
  ogType = 'website',
  canonicalPath,
  publishedTime,
  modifiedTime,
  author,
}: SEOProps) => {
  const { t } = useLanguage();
  const site = getSiteCopy(t);
  const fullTitle = title ? `${title} | ${site.name}` : site.name;
  const pageDescription = description ?? site.defaultDescription;
  const pageAuthor = author ?? site.author;
  const fullOgImage = ogImage.startsWith('http') ? ogImage : `${SITE_URL}${ogImage}`;
  const canonicalUrl = canonicalPath
    ? `${SITE_URL}${canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`}`
    : undefined;

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta name="keywords" content={keywords ?? site.defaultKeywords} />
      <meta name="author" content={pageAuthor} />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta charSet="utf-8" />

      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}

      {/* Open Graph */}
      <meta property="og:type" content={ogType} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:image" content={fullOgImage} />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:locale" content={t('en_US', 'zh_CN')} />
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content={fullOgImage} />

      {/* Article Meta */}
      {ogType === 'article' && publishedTime && (
        <meta property="article:published_time" content={publishedTime} />
      )}
      {ogType === 'article' && modifiedTime && (
        <meta property="article:modified_time" content={modifiedTime} />
      )}
      {ogType === 'article' && pageAuthor && (
        <meta property="article:author" content={pageAuthor} />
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
            name: site.author,
            alternateName: SITE_META.shortName,
            url: SITE_URL,
            jobTitle: site.role,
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
