import { useLanguage } from '@/lib/language';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const CustomLink = ({
  href,
  children,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement>) => {
  const isInternalLink = href && (href.startsWith('/') || href.startsWith('#'));

  if (isInternalLink) {
    return (
      <Link
        href={href}
        className="font-semibold text-[var(--accent-cobalt)] underline decoration-2 underline-offset-4 hover:opacity-80 transition-opacity"
        {...props}
      >
        {children}
      </Link>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-semibold text-[var(--accent-cobalt)] underline decoration-2 underline-offset-4 hover:opacity-80 transition-opacity"
      {...props}
    >
      {children}
    </a>
  );
};

const CustomImage = ({
  src,
  alt,
  ...props
}: React.ImgHTMLAttributes<HTMLImageElement>) => {
  const [failedSrc, setFailedSrc] = React.useState('');
  if (!src) return null;
  if (failedSrc === src) return <CustomLink href={src}>{alt || src} ↗</CustomLink>;
  const isExternal = src.startsWith('http');

  return (
    <span className="block my-8">
      <span className="block overflow-hidden rounded-2xl border-2 border-[var(--border-ink)] shadow-[4px_4px_0_0_var(--shadow-ink)] bg-[var(--bg-secondary)]">
        {isExternal ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={alt || ''}
            decoding="async"
            onError={() => setFailedSrc(src)}
            className="w-full h-auto block"
            {...props}
          />
        ) : (
          <Image
            src={src}
            alt={alt || ''}
            width={960}
            height={540}
            loading="eager"
            unoptimized
            className="w-full h-auto block"
            style={{ maxWidth: '100%', height: 'auto' }}
            {...props}
          />
        )}
      </span>
      {alt && (
        <span className="block text-center text-xs font-mono text-[var(--text-tertiary)] mt-2.5">
          ▲ {alt}
        </span>
      )}
    </span>
  );
};

const CustomPre = ({ children, ...props }: React.HTMLAttributes<HTMLPreElement>) => {
  return (
    <pre
      className="my-7 p-5 rounded-2xl overflow-x-auto text-sm leading-relaxed border-2 border-[var(--border-ink)] shadow-[4px_4px_0_0_var(--shadow-ink)] bg-[#111420] text-[#E6EDF3]"
      {...props}
    >
      {children}
    </pre>
  );
};

const CustomCode = ({
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) => {
  if (className) {
    return (
      <code className={className} {...props}>
        {children}
      </code>
    );
  }

  return (
    <code
      className="px-1.5 py-0.5 rounded-md text-[0.875em] font-mono font-semibold border border-[var(--border-ink)]/30 bg-[var(--bg-tertiary)] text-[var(--accent-crimson)]"
      {...props}
    >
      {children}
    </code>
  );
};

interface CalloutProps {
  type?: 'info' | 'warning' | 'tip' | 'danger' | 'important';
  children: React.ReactNode;
}

const CALLOUT_STYLES: Record<
  NonNullable<CalloutProps['type']>,
  { label: string; chineseLabel: string; bg: string; ink: string; badgeBg: string }
> = {
  info: {
    label: 'INFO',
    chineseLabel: '信息',
    bg: 'bg-[var(--band-cobalt-bg)]',
    ink: 'text-[var(--band-cobalt-ink)]',
    badgeBg: 'bg-[#2563EB] text-white',
  },
  warning: {
    label: 'WARNING',
    chineseLabel: '警告',
    bg: 'bg-[var(--band-amber-bg)]',
    ink: 'text-[var(--band-amber-ink)]',
    badgeBg: 'bg-[#D97706] text-white',
  },
  tip: {
    label: 'PRO TIP',
    chineseLabel: '技巧',
    bg: 'bg-[var(--band-mint-bg)]',
    ink: 'text-[var(--band-mint-ink)]',
    badgeBg: 'bg-[#0E8F6B] text-white',
  },
  danger: {
    label: 'DANGER',
    chineseLabel: '危险',
    bg: 'bg-[var(--band-rose-bg)]',
    ink: 'text-[var(--band-rose-ink)]',
    badgeBg: 'bg-[#E11D48] text-white',
  },
  important: {
    label: 'IMPORTANT',
    chineseLabel: '重要',
    bg: 'bg-[var(--band-violet-bg)]',
    ink: 'text-[var(--band-violet-ink)]',
    badgeBg: 'bg-[#7C3AED] text-white',
  },
};

const Callout = ({ type = 'info', children }: CalloutProps) => {
  const { language, t } = useLanguage();
  const style = CALLOUT_STYLES[type] ?? CALLOUT_STYLES.info;

  return (
    <aside
      className={`my-7 p-5 rounded-2xl border-2 border-[var(--border-ink)] shadow-[4px_4px_0_0_var(--shadow-ink)] ${style.bg}`}
    >
      <div className="mb-2">
        <span
          lang={language}
          className={`inline-block px-2.5 py-0.5 rounded-md font-mono text-[11px] font-black tracking-wider ${style.badgeBg}`}
        >
          {t(style.label, style.chineseLabel)}
        </span>
      </div>
      <div className={`text-sm sm:text-[15px] leading-relaxed font-medium ${style.ink} [&>p]:my-2 [&>p:first-child]:mt-0 [&>p:last-child]:mb-0`}>
        {children}
      </div>
    </aside>
  );
};

export const MDXComponents = {
  a: CustomLink,
  img: CustomImage,
  pre: CustomPre,
  code: CustomCode,
  Callout,
  h1: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h1
      className="text-3xl font-black mt-12 mb-5 tracking-tight text-[var(--text-primary)]"
      {...props}
    />
  ),
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2
      className="text-2xl font-black mt-12 mb-4 tracking-tight pb-2.5 border-b-2 border-[var(--border-ink)] text-[var(--text-primary)]"
      {...props}
    />
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3
      className="text-xl font-extrabold mt-9 mb-3 tracking-tight text-[var(--text-primary)]"
      {...props}
    />
  ),
  h4: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h4
      className="text-lg font-bold mt-6 mb-2 text-[var(--text-primary)]"
      {...props}
    />
  ),
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p className="my-5 leading-[1.85] text-[var(--text-secondary)]" {...props} />
  ),
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul
      className="my-5 pl-6 list-disc space-y-2 text-[var(--text-secondary)] marker:text-[var(--accent-primary)]"
      {...props}
    />
  ),
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
    <ol
      className="my-5 pl-6 list-decimal space-y-2 text-[var(--text-secondary)] marker:font-mono marker:font-bold"
      {...props}
    />
  ),
  li: (props: React.HTMLAttributes<HTMLLIElement>) => (
    <li className="leading-[1.8]" {...props} />
  ),
  blockquote: (props: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote
      className="my-7 pl-5 py-3 pr-4 rounded-r-xl border-l-4 border-[var(--accent-primary)] bg-[var(--bg-tertiary)] text-[var(--text-secondary)] italic"
      {...props}
    />
  ),
  hr: () => <hr className="my-10 border-t-2 border-[var(--border-ink)]/25" />,
  table: (props: React.HTMLAttributes<HTMLTableElement>) => (
    <div className="my-8 overflow-x-auto rounded-2xl border-2 border-[var(--border-ink)] shadow-[3px_3px_0_0_var(--shadow-ink)]">
      <table className="min-w-full bg-[var(--bg-secondary)]" {...props} />
    </div>
  ),
  th: (props: React.HTMLAttributes<HTMLTableCellElement>) => (
    <th
      className="px-4 py-3 text-left text-xs font-mono font-extrabold uppercase tracking-wider bg-[var(--bg-tertiary)] text-[var(--text-primary)] border-b-2 border-[var(--border-ink)]"
      {...props}
    />
  ),
  td: (props: React.HTMLAttributes<HTMLTableCellElement>) => (
    <td
      className="px-4 py-3 text-sm text-[var(--text-secondary)] border-t border-[var(--border-subtle)]"
      {...props}
    />
  ),
};

export default MDXComponents;
