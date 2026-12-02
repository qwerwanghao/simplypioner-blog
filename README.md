# 王浩的个人博客

基于 Next.js 14 + TypeScript + Tailwind CSS 构建的现代化个人博客网站。

🌐 **在线预览**: [https://simplypioner-blog.vercel.app](https://simplypioner-blog.vercel.app)

## ✨ 特色功能

- 🌓 **深色模式** - 支持浅色/深色主题切换，自动跟随系统偏好
- 📱 **响应式设计** - 完美适配移动端、平板和桌面端
- ⚡ **高性能** - 使用 Next.js 静态生成，加载速度极快
- 🎨 **现代 UI** - Apple 风格的渐变背景和流畅动画效果
- 🔍 **SEO 优化** - 完善的 Meta 标签、Open Graph 和结构化数据
- 📊 **Sitemap** - 自动生成站点地图，优化搜索引擎收录

## 🛠️ 技术栈

| 技术 | 版本 | 说明 |
|------|------|------|
| Next.js | 14.x | React 框架（Pages Router） |
| TypeScript | 5.2 | 类型安全 |
| Tailwind CSS | 3.3 | 原子化 CSS |
| Framer Motion | 10.16 | 动画库 |
| React Icons | 4.11 | 图标库 |

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 运行开发服务器

```bash
npm run dev
```

在浏览器中打开 [http://localhost:3000](http://localhost:3000) 查看效果。

### 构建生产版本

```bash
npm run build
npm start
```

### 代码检查

```bash
npm run lint
```

## 📁 项目结构

```
personal-blog/
├── public/                  # 静态资源
│   ├── robots.txt          # 爬虫配置
│   └── images/             # 图片资源
├── src/
│   ├── components/         # 可复用组件
│   │   ├── Layout.tsx      # 主布局组件
│   │   ├── Navbar.tsx      # 导航栏（含主题切换）
│   │   ├── Footer.tsx      # 页脚
│   │   ├── BlogCard.tsx    # 博客卡片
│   │   ├── BackToTop.tsx   # 返回顶部
│   │   ├── ThemeToggle.tsx # 主题切换按钮
│   │   ├── SEO.tsx         # SEO 组件
│   │   └── MDXComponents.tsx # MDX 自定义组件
│   ├── content/            # 内容目录
│   │   └── blog/           # 博客文章（.mdx 文件）
│   ├── hooks/              # 自定义 Hooks
│   │   └── useTheme.ts     # 主题管理
│   ├── lib/                # 工具库
│   │   └── mdx.ts          # MDX 文章读取
│   ├── pages/              # 页面路由
│   │   ├── index.tsx       # 首页
│   │   ├── about.tsx       # 关于我
│   │   ├── projects.tsx    # 项目展示
│   │   ├── skills.tsx      # 技能展示
│   │   ├── contact.tsx     # 联系方式
│   │   ├── sitemap.xml.tsx # 站点地图
│   │   └── blog/
│   │       ├── index.tsx   # 博客列表
│   │       └── [slug].tsx  # 博客详情（MDX 渲染）
│   ├── styles/             # 样式文件
│   │   └── globals.css     # 全局样式
│   └── types/              # TypeScript 类型定义
├── tailwind.config.js      # Tailwind 配置
├── tsconfig.json           # TypeScript 配置
└── package.json
```

## 📝 写博客文章（MDX）

博客系统使用 MDX 格式，支持 Markdown + React 组件。文章存放在 `src/content/blog/` 目录。

### 创建新文章

1. 在 `src/content/blog/` 目录下新建 `.mdx` 文件，如 `my-new-post.mdx`
2. 文件名即为 URL slug，如访问路径为 `/blog/my-new-post`

### 文章格式

```mdx
---
title: 文章标题
date: 2024-01-20
excerpt: 这里是文章摘要，会显示在博客列表页...
coverImage: /images/blog/cover.jpg
readingTime: 10 分钟
tags:
  - Unity
  - 游戏开发
---

# 正文从这里开始

支持所有 Markdown 语法：**加粗**、*斜体*、`行内代码`...

## 代码高亮

\`\`\`csharp
public class Example : MonoBehaviour
{
    void Start()
    {
        Debug.Log("Hello World!");
    }
}
\`\`\`

## 提示框组件

<Callout type="tip">
  这是一个提示，type 可选：info / warning / tip / danger
</Callout>
```

### Frontmatter 字段说明

| 字段 | 必填 | 说明 |
|------|------|------|
| `title` | ✅ | 文章标题 |
| `date` | ✅ | 发布日期（YYYY-MM-DD） |
| `excerpt` | ✅ | 文章摘要 |
| `readingTime` | ✅ | 阅读时长 |
| `tags` | ✅ | 标签数组 |
| `coverImage` | ❌ | 封面图片路径 |

### 可用组件

- `<Callout type="info|warning|tip|danger">` - 提示框
- 更多组件可在 `src/components/MDXComponents.tsx` 中添加

## 🌐 部署

推荐使用 [Vercel](https://vercel.com) 进行部署：

1. 将代码推送到 GitHub
2. 在 Vercel 中导入项目
3. Vercel 会自动检测 Next.js 并进行部署

### 环境变量（可选）

```env
NEXT_PUBLIC_SITE_URL=https://simplypioner-blog.vercel.app
```

## 📄 许可证

MIT License

---

## 👨‍💻 关于作者

**王浩** - Unity3D 高级开发工程师

- 📧 邮箱: [qwerwanghao@gmail.com](mailto:qwerwanghao@gmail.com)
- 📱 电话: 186-3986-1974
- 🐙 GitHub: [github.com/qwerwanghao](https://github.com/qwerwanghao)
- 📍 位置: 中国·深圳

### 工作经历

- **外派腾讯天美 · 宝可梦大集结** (2020.07 - 至今)
- **易帆互动 · 真三国无双霸** (2019.04 - 2020.06)

### 技术专长

- Unity3D / C# / Lua
- MOBA & ARPG 游戏开发
- 游戏性能优化
- 跨平台开发（Android/iOS/Switch）
- 开发工具定制
