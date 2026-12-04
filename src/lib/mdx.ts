import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

// 博客文章目录
const postsDirectory = path.join(process.cwd(), 'src/content/blog');

// 博客文章元数据类型
export interface PostMeta {
  slug: string;
  language: string;
  title: string;
  date: string;
  excerpt: string;
  coverImage?: string;
  readingTime: string;
  tags: string[];
}

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

// 博客文章完整数据类型
export interface Post extends PostMeta {
  content: string;
}

/**
 * 与 github-slugger / rehype-slug 保持一致的中文友好标题 slug 生成
 */
export function slugifyHeading(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/[`*_~[\]()]/g, '')
    .replace(/[^\u4e00-\u9fff\u3400-\u4dbfa-z0-9\s-]/gi, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

/**
 * 从 Markdown/MDX 正文提取 H2/H3 目录（忽略代码块内部）
 */
export function extractHeadings(markdown: string): TocHeading[] {
  const headings: TocHeading[] = [];
  const counts = new Map<string, number>();
  let inCodeFence = false;

  for (const rawLine of markdown.split(/\r?\n/)) {
    const trimmed = rawLine.trim();
    if (trimmed.startsWith('```')) {
      inCodeFence = !inCodeFence;
      continue;
    }
    if (inCodeFence) continue;

    const match = /^(#{2,3})\s+(.+?)\s*$/.exec(trimmed);
    if (!match) continue;

    const level = match[1].length as 2 | 3;
    const cleanText = match[2]
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/[`*_~]/g, '')
      .trim();

    const baseId = slugifyHeading(cleanText);
    if (!baseId) continue;

    const prev = counts.get(baseId) ?? 0;
    counts.set(baseId, prev + 1);
    const id = prev === 0 ? baseId : `${baseId}-${prev}`;

    headings.push({ id, text: cleanText, level });
  }

  return headings;
}

/**
 * 获取所有博客文章的 slug
 */
export function getAllSlugs(): string[] {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  const fileNames = fs.readdirSync(postsDirectory);
  return fileNames
    .filter((fileName) => fileName.endsWith('.mdx'))
    .map((fileName) => fileName.replace(/\.mdx$/, ''));
}

/**
 * 根据 slug 获取单篇文章
 */
export function getPostBySlug(slug: string): Post | null {
  const fullPath = path.join(postsDirectory, `${slug}.mdx`);

  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);

  let dateString = '';
  if (data.date) {
    if (data.date instanceof Date) {
      dateString = data.date.toISOString().split('T')[0];
    } else {
      dateString = String(data.date);
    }
  }

  return {
    slug,
    language: typeof data.lang === 'string' && data.lang.trim() ? data.lang.trim() : 'zh-CN',
    title: data.title || '',
    date: dateString,
    excerpt: data.excerpt || '',
    coverImage: data.coverImage || '',
    readingTime: data.readingTime || '',
    tags: Array.isArray(data.tags) ? data.tags : [],
    content,
  };
}

/**
 * 获取所有博客文章（按日期倒序）
 */
export function getAllPosts(): PostMeta[] {
  const slugs = getAllSlugs();
  const posts = slugs
    .map((slug) => {
      const post = getPostBySlug(slug);
      if (!post) return null;

      const { content, ...meta } = post;
      void content;
      return meta;
    })
    .filter((post): post is PostMeta => post !== null);

  return posts.sort((a, b) => {
    if (a.date < b.date) return 1;
    if (a.date > b.date) return -1;
    return a.slug.localeCompare(b.slug);
  });
}

/**
 * 获取所有标签
 */
export function getAllTags(): string[] {
  const posts = getAllPosts();
  const tagsSet = new Set<string>();

  posts.forEach((post) => {
    post.tags.forEach((tag) => tagsSet.add(tag));
  });

  return Array.from(tagsSet).sort();
}
