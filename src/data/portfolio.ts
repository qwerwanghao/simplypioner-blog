import type { Translate } from '@/lib/language';

export type ProjectCategory = 'game' | 'tool' | 'web';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  categoryLabel: string;
  period: string;
  role: string;
  teamContext: string;
  description: string;
  image?: string;
  accentColor: 'cobalt' | 'crimson' | 'emerald' | 'amber' | 'violet';
  metrics: { label: string; value: string }[];
  tags: string[];
  highlights: string[];
  architectureNote: string;
  liveUrl?: string;
  githubUrl?: string;
}

export const getProjects = (t: Translate): ProjectItem[] => [
  {
    id: 'pokemon-unite',
    title: t('Pokémon UNITE', '宝可梦大集结 (Pokémon UNITE)'),
    subtitle: t('Cross-platform 5v5 strategy MOBA', '跨平台 5v5 团队策略 MOBA'),
    category: 'game',
    categoryLabel: t('Commercial game', '商业游戏'),
    period: t('Jul 2020 – Present', '2020.07 – 至今'),
    role: t('Senior Unity Client Engineer (Systems, Battle, and Core Experience)', 'Unity 高级客户端工程师（系统组 / 战场组 / 基础体验组）'),
    teamContext: t('Tencent TiMi Studio Group × The Pokémon Company', '腾讯天美工作室群 × The Pokémon Company'),
    description:
      t('Developed core features for a global cross-platform MOBA, including login and events, match replays, a UI component library, GM debugging tools, and build pipeline improvements.', '参与全球化多端上线的大型 MOBA 项目核心研发，横跨登录与活动系统、对战录像回放、UI 组件库、GM 调试工具及构建流水线优化。'),
    image: t('/images/projects/pokemon-unite.svg', '/images/projects/pokemon-unite.svg#zh-CN'),
    accentColor: 'cobalt',
    metrics: [
      { label: t('Player base', '用户规模'), value: t('10M DAU', '千万 DAU') },
      { label: t('Cross-platform', '跨端支持'), value: t('3 connected platforms', '三端互通') },
      { label: t('Live bug fixes', '线上治理'), value: t('100+ bugs fixed', '100+ Bug') },
    ],
    tags: ['Unity3D', 'C#', 'Lua', 'MOBA', 'Switch', 'iOS', 'Android'],
    highlights: [
      t('Designed and implemented match replays with fast-forward, pause, and keyframe state synchronization.', '设计并实现对战录像回放框架，支持时间轴快进、暂停与关键帧状态同步'),
      t('Built QR-code friend requests, integrated a scanner SDK, and improved permissions and camera callbacks across platforms.', '开发二维码加好友功能并集成第三方扫码 SDK，优化多端权限与相机回调体验'),
      t('Built a shared UI component library with consistent motion curves, event handling, and multi-resolution support.', '构建系统级 UI 组件库，统一动效曲线、事件封装与多分辨率适配规范'),
      t('Helped refactor battle GM tools, live minimap rendering, and the skill editor, and fixed over 100 recurring production bugs.', '参与重构战场 GM 工具、小地图实时渲染与技能编辑器，修复线上高频 Bug 100+'),
    ],
    architectureNote:
      t('Focused on configurable systems and crash reduction by making event and UI logic reusable across features.', '核心攻坚方向集中在「系统可配置化」与「低崩溃率工程治理」，将活动与 UI 逻辑沉淀为稳定可复用的业务底座。'),
    liveUrl: 'https://unite.pokemon.com/',
  },
  {
    id: 'dynasty-warriors',
    title: t('Dynasty Warriors: Overlords', '真三国无双霸 (Dynasty Warriors: Overlords)'),
    subtitle: t('Hack-and-slash action RPG officially licensed by Koei Tecmo', '光荣特库摩正版授权动作割草 ARPG'),
    category: 'game',
    categoryLabel: t('Commercial game', '商业游戏'),
    period: '2019.04 – 2020.06',
    role: t('Unity Client Engineer', 'Unity 游戏客户端工程师'),
    teamContext: t('Yifan Interactive · Licensed mobile ARPG', '易帆互动 · 正版授权 ARPG 手游'),
    description:
      t('Led development of the battle pass, live events, store, and guilds, and tuned combat rendering for smooth action with hundreds of characters on screen.', '主导局外核心商业化与社交系统（战令、运营活动、商店、公会），并深入底层战斗表现性能调优，保障百人同屏割草的丝滑帧率。'),
    image: t('/images/projects/dynasty-warriors.svg', '/images/projects/dynasty-warriors.svg#zh-CN'),
    accentColor: 'crimson',
    metrics: [
      { label: t('Low-end frame rate', '低端机帧率'), value: 'FPS +20%' },
      { label: t('Combat text GC', '战斗飘字 GC'), value: '-70% Alloc' },
      { label: t('Device coverage', '机型适配'), value: t('12+ resolutions', '12+ 分辨率') },
    ],
    tags: ['Unity3D', 'C#', 'ARPG', 'Unity Profiler', 'iOS', 'Android'],
    highlights: [
      t('Used Unity Profiler to find rendering and script bottlenecks, raising in-game FPS by about 20% on low-end Android devices.', '基于 Unity Profiler 定位渲染与脚本瓶颈，使低端 Android 机型实战 FPS 提升约 20%'),
      t('Rebuilt high-volume floating combat text using object pooling and vertex batching, cutting GC allocations by 70% in busy scenes.', '重构高密度战斗飘字系统：引入对象池 + 顶点合批方案，高频场景 GC Alloc 降低 70%'),
      t('Delivered the battle pass, recurring events, store, and guilds with support for rapid hot updates.', '完整落地战令、周期活动、商店与公会模块，支持快速热更新迭代'),
      t('Supported more than 12 screen configurations across low- and high-end devices, and fixed over 80 live issues through hot updates.', '完成 12+ 异形屏与高低配机型适配，并通过热更新稳定修复线上问题 80+'),
    ],
    architectureNote:
      t('Set performance budgets for dense combat scenes and addressed UI rebuilds, frequent object creation, and memory churn.', '围绕高强度同屏战斗场景建立性能预算基线，重点解决 UI 重建、对象频繁实例化与内存抖动问题。'),
  },
  {
    id: 'svn-robot',
    title: t('SVN Branch Merge Bot', 'SVN 多分支合线机器人'),
    subtitle: t('Automated merges for parallel development', '多人并行研发自动化合线引擎'),
    category: 'tool',
    categoryLabel: t('Engineering tool', '工程工具'),
    period: t('In-house productivity tool', '自研提效工具'),
    role: t('Tool architect and solo developer', '工具架构设计与独立开发者'),
    teamContext: t('Parallel development across a large game team', '大型游戏团队多分支并行协作'),
    description:
      t('Automated SVN merges across development and release branches with diff detection, conflict reporting, and a full audit trail.', '面向大型游戏研发多开发线、发布线并行痛点打造的自动化 SVN 合线机器人，支持差异检测、冲突定位与完整审计日志。'),
    image: t('/images/projects/svn-robot.svg', '/images/projects/svn-robot.svg#zh-CN'),
    accentColor: 'emerald',
    metrics: [
      { label: t('Merge workflow', '合线提效'), value: t('Automated merges', '自动合线') },
      { label: t('Conflict handling', '冲突处理'), value: t('Automatic flagging', '智能标记') },
      { label: t('Tech stack', '研发栈'), value: 'Python' },
    ],
    tags: ['Python', 'SVN', 'Automation', 'DevOps', 'CI/CD'],
    highlights: [
      t('Scans branch commits for differences and runs batch merges in dependency order.', '自动扫描多分支提交差异并按依赖顺序执行批量合线'),
      t('Flags conflicts automatically and sends suggested resolutions to prevent missed changes and accidental overwrites.', '内置冲突自动标记与处理建议推送，避免人工漏合与误覆盖'),
      t('Records structured merge history and rollback references for release audits.', '沉淀结构化合并历史与回滚索引，方便版本发布前快速追溯'),
      t('Reduced manual merge effort and coordination during major release freezes.', '显著降低大版本封板期的人工合线成本与沟通摩擦'),
    ],
    architectureNote:
      t('Modeled recurring version-control operations as a deterministic state machine so engineers could spend less time merging changes by hand.', '将高频重复的版本管理操作抽象为确定性状态机流水线，把研发精力从机械合线中解放出来。'),
  },
  {
    id: 'animation-tool',
    title: t('Unity Animation Asset Validator', 'Unity 动画资产检查工具'),
    subtitle: t('Unity Editor checks for Animator and Playable assets', 'Editor 级 Animator / Playable 质检扩展'),
    category: 'tool',
    categoryLabel: t('Engineering tool', '工程工具'),
    period: t('In-house productivity tool', '自研提效工具'),
    role: t('Unity Editor tool developer', 'Unity Editor 工具作者'),
    teamContext: t('Quality checks for art-to-engineering handoffs', '美术与程序交接质量保障'),
    description:
      t('A Unity Editor suite for static and structural checks that catches hidden errors in Prefabs and AnimatorControllers before they reach production.', '深度集成于 Unity Editor 的静态与结构检查套件，批量排查 Prefab 与 AnimatorController 中的隐性错误，前置拦截线上动画异常。'),
    image: t('/images/projects/animation-tool.svg', '/images/projects/animation-tool.svg#zh-CN'),
    accentColor: 'amber',
    metrics: [
      { label: t('Team time saved', '团队累计节省'), value: t('200+ person-days', '200+ 人天') },
      { label: t('Validation', '检查能力'), value: t('Batch scans and one-click fixes', '批量扫描 + 一键修复') },
      { label: t('Coverage', '覆盖范围'), value: 'Prefab / Controller' },
    ],
    tags: ['Unity Editor', 'C#', 'Animator', 'Playable', 'Tools'],
    highlights: [
      t('Scans project Prefabs in batches for missing Animator and Playable references.', '批量扫描全工程 Prefab，自动检出 Animator/Playable 资产引用缺失'),
      t('Flags redundant AnimatorController parameters, dangling transitions, and misconfigured animation events.', '识别 AnimatorController 冗余状态参数、悬空过渡与动画 Event 配置错误'),
      t('Reports the exact asset and node involved, with one-click fixes for common defects.', '自动生成可定位到具体 Asset 与节点的错误报告，支持常见缺陷一键修复'),
      t('Reduced runtime errors and NullReferenceExceptions caused by asset submissions.', '大幅降低美术提交阶段导致的运行时报错与 NullReferenceException'),
    ],
    architectureNote:
      t('Turned past animation and state-machine bugs into checks that run before assets are checked in.', '把线上踩过的动画与状态机坑沉淀为自动化检查规则，在资产入库前实现零成本防守。'),
  },
  {
    id: 'personal-blog',
    title: t('SimplyPioner · Game Development Portfolio and Blog', 'SimplyPioner · 游戏研发作品集与博客'),
    subtitle: t('High-contrast arcade-inspired site built with Next.js 14', 'Next.js 14 高对比街机工作室风个人站'),
    category: 'web',
    categoryLabel: t('Web project', 'Web 作品'),
    period: t('Ongoing', '持续迭代'),
    role: t('Full-stack design and development', '全栈设计与独立开发'),
    teamContext: t('Personal portfolio and engineering notes', '个人技术品牌与知识沉淀平台'),
    description:
      t('A personal site built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion. It includes a native HTML5 Canvas mini-game, a portfolio, and an MDX blog.', '基于 Next.js 14 + TypeScript + Tailwind CSS + Framer Motion 原创打造的个人站，融合原生 HTML5 Canvas 互动小游戏、作品集展厅与 MDX 技术博客。'),
    image: t('/images/projects/personal-blog.svg', '/images/projects/personal-blog.svg#zh-CN'),
    accentColor: 'violet',
    metrics: [
      { label: t('Original articles', '原创文章'), value: t('8 long-form articles', '8 篇深度长文') },
      { label: t('Game engine', '互动引擎'), value: t('Dependency-free Canvas', '零依赖 Canvas') },
      { label: t('Integrations', '集成能力'), value: 'MDX + Giscus + Formspree' },
    ],
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Canvas', 'MDX'],
    highlights: [
      t('High-contrast colors and solid outlines inspired by game cartridges, with light and dark themes.', '原创高对比色块与实体描边游戏卡带视觉语言，兼容亮/暗双模式'),
      t('Built-in HTML5 Canvas game with two modes, Brick Breakout and Pixel Rally, and zero dependencies.', '内置零依赖 HTML5 Canvas 双模式互动小游戏（帧率破壁机 / 像素弹射）'),
      t('MDX publishing with a table of contents, reading progress, callouts, and syntax highlighting.', '完整 MDX 技术写作管线：支持目录导航、阅读进度条、Callout 与代码高亮'),
      t('Giscus discussions and a Formspree contact form, alongside static SEO metadata and a sitemap.', '无缝保留 Giscus 评论讨论与 Formspree 联系表单，静态化 SEO 与 Sitemap 完备'),
    ],
    architectureNote:
      t('Combined a distinctive portfolio with readable long-form articles while keeping Vercel builds fast and adding zero dependencies.', '在保持零新增第三方依赖和 Vercel 极致构建速度的前提下，实现兼具作品集辨识度与长文可读性的双核架构。'),
    liveUrl: '/',
    githubUrl: 'https://github.com/qwerwanghao/simplypioner-blog',
  },
];

export interface SkillGroup {
  id: string;
  title: string;
  badge: string;
  description: string;
  accent: 'emerald' | 'cobalt' | 'violet';
  skills: { name: string; level: number; code: string; note: string }[];
}

export const getSkillGroups = (t: Translate): SkillGroup[] => [
  {
    id: 'master',
    title: t('Core expertise', '精通核心'),
    badge: t('TIER S · CORE', 'S 级 · 核心'),
    description: t('Tools I use daily, backed by experience designing and shipping systems for games with 10M daily active users.', '日常主力生产栈，具备大型千万 DAU 商业项目架构与落地经验'),
    accent: 'emerald',
    skills: [
      { name: t('Unity3D Engine Architecture', 'Unity3D 引擎与架构'), level: 95, code: 'U3D', note: t('Scenes, assets, and the Unity lifecycle', '场景/资源/生命周期全链路掌控') },
      { name: t('C# Engineering and Memory', 'C# 工程与内存治理'), level: 92, code: 'C#', note: t('Allocation-free code and reusable modules', '零 GC 编码习惯与高复用模块设计') },
      { name: t('Advanced UGUI Optimization', 'UGUI 深度优化'), level: 90, code: 'UI', note: t('Static and dynamic UI separation, batching, and component standards', '动静分离、合批、组件库规范化') },
      { name: t('Unity Editor Tooling', 'Unity Editor 工具定制'), level: 90, code: 'EDT', note: t('Automated asset checks and visual editors', '自动化质检、可视化编辑器开发') },
      { name: t('OOP and Event Architecture', 'OOP 与活动系统架构'), level: 88, code: 'ARC', note: t('Configuration-driven design and loose coupling', '配置驱动与业务解耦实践') },
      { name: t('Lua Hot Updates', 'Lua 热更业务开发'), level: 85, code: 'LUA', note: t('Live updates and cross-language integration for large online games', '大型在线项目热更新与跨语言桥接') },
    ],
  },
  {
    id: 'proficient',
    title: t('Advanced skills', '熟练进阶'),
    badge: t('TIER A · PRO', 'A 级 · 进阶'),
    description: t('Performance tuning, pipeline development, and cross-platform releases', '高阶性能调优、底层管线与跨端交付关键能力'),
    accent: 'cobalt',
    skills: [
      { name: t('Performance Profiling', '性能分析 (Profiler)'), level: 85, code: 'PRF', note: t('Diagnosing CPU, memory, and draw-call bottlenecks', 'CPU/内存/DrawCall 瓶颈定位') },
      { name: t('AssetBundle Pipelines', 'AssetBundle 资源管线'), level: 80, code: 'AB', note: t('Dependency management, loading strategies, and package size', '依赖治理、加载策略与包体控制') },
      { name: t('Hot Updates and Releases', '热更新与版本发布'), level: 78, code: 'HOT', note: t('Rapid production fixes and staged rollout validation', '线上缺陷快速止血与灰度验证') },
      { name: t('CI/CD (BlueKing / Jenkins)', 'CI/CD (蓝盾 / Jenkins)'), level: 75, code: 'CI', note: t('Automated packaging, build delivery, and notifications', '自动化打包、出包流与通知链路') },
      { name: t('Network Synchronization', '网络同步基础'), level: 72, code: 'NET', note: t('Frame sync, state sync, and replays', '帧同步/状态同步及回放机制理解') },
      { name: 'ECS / JobSystem', level: 70, code: 'ECS', note: t('Data-oriented design and multithreaded performance tuning', '面向数据与多线程并发优化实践') },
    ],
  },
  {
    id: 'familiar',
    title: t('Additional skills', '拓展视野'),
    badge: t('TIER B · EXPAND', 'B 级 · 拓展'),
    description: t('Tooling, graphics, full-stack development, and AI-assisted workflows', '跨界工具链、图形渲染与全栈/AI 研发赋能'),
    accent: 'violet',
    skills: [
      { name: 'TypeScript', level: 65, code: 'TS', note: t('Type-safe frontends and tooling scripts', '类型安全的前端与工具脚本开发') },
      { name: 'React / Next.js', level: 60, code: 'WEB', note: t('Built a personal portfolio and documentation site', '独立构建个人作品集与文档站') },
      { name: t('Python Automation', 'Python 自动化脚本'), level: 60, code: 'PY', note: t('SVN merge automation and productivity scripts', 'SVN 合线机器人与研发提效脚本') },
      { name: t('SQL and Server Fundamentals', 'SQL 与服务端基础'), level: 58, code: 'SQL', note: t('Database concurrency and query tuning for game servers', '游戏服数据库并发与查询调优') },
      { name: t('Shaders and RenderDoc', 'Shader 与 RenderDoc'), level: 55, code: 'GFX', note: t('Frame capture analysis and basic material effects', '抓帧排查与基础材质表现编写') },
      { name: t('Docker and AI Workflows', 'Docker 与 AI 工作流'), level: 50, code: 'OPS', note: t('Containers and custom AI-assisted coding environments', '容器化与 AI 辅助编码环境定制') },
    ],
  },
];

export const getPlatforms = (t: Translate) => [
  { name: 'Android', code: 'AND', years: t('5.5 years', '5.5 年'), detail: t('Performance tuning and compatibility across low- and mid-range devices', '中低端机型性能攻坚与海量碎片化适配') },
  { name: 'iOS', code: 'IOS', years: t('5.5 years', '5.5 年'), detail: t('Xcode debugging, memory budgets, and App Store releases', 'Xcode 调试、内存红线控制与审核发布') },
  { name: 'Nintendo Switch', code: 'NSW', years: t('3 years', '3 年'), detail: t('Controller input, graphics quality tiers, and cross-platform consistency', '主机手柄交互、画质分级与跨端一致性') },
  { name: 'Windows', code: 'WIN', years: t('5.5 years', '5.5 年'), detail: t('Editor tooling and desktop development environments', '高效编辑器工具链与桌面研发环境') },
] as const;

export const getDevTools = (t: Translate) => [
  'Visual Studio',
  'VS Code',
  'Git',
  'SVN',
  'Jira',
  'Confluence',
  'Unity Profiler',
  'Memory Profiler',
  'RenderDoc',
  'Xcode',
  'Android Studio',
  t('BlueKing CI/CD', '蓝盾 CI/CD'),
  'Jenkins',
] as const;

export const getCareerTimeline = (t: Translate) => [
  {
    company: t('Tencent TiMi · Pokémon UNITE', '腾讯天美 · 宝可梦大集结'),
    role: t('Senior Unity Client Developer (Contract Assignment)', 'Unity 游戏客户端高级开发（外派）'),
    period: t('Jul 2020 – Present', '2020.07 – 至今'),
    badge: t('STAGE 02 · CURRENT', '第 02 阶段 · 当前'),
    accent: 'cobalt' as const,
    summary: t('Delivered core features across the Systems, Battle, and Core Experience teams for a global cross-platform MOBA with 10M daily active users.', '服务千万级 DAU 全球跨端 MOBA 项目，横跨系统组、战场组与基础体验组核心交付。'),
    bullets: [
      t('Systems: Led configurable event architecture and shared UI components, and resolved over 100 live defects, including null references.', '系统组：主导活动系统配置化架构、系统级 UI 组件库建设，系统性治理线上 NullRef 等缺陷 100+。'),
      t('Battle: Helped refactor replays and GM debugging tools, and improved live minimap rendering and skill-editor interaction.', '战场组：参与对战回放框架与 GM 调试工具重构，优化小地图实时渲染与技能编辑器交互效率。'),
      t('Core Experience: Built and maintained Jenkins pipelines that shortened packaging and feedback cycles.', '基础体验组：搭建并维护 Jenkins 自动化构建流水线，显著缩短版本打包与交付反馈周期。'),
    ],
  },
  {
    company: t('Yifan Interactive · Dynasty Warriors: Overlords', '易帆互动 · 真三国无双霸'),
    role: t('Unity Client Engineer', 'Unity 游戏客户端工程师'),
    period: '2019.04 – 2020.06',
    badge: t('STAGE 01 · ORIGIN', '第 01 阶段 · 起点'),
    accent: 'crimson' as const,
    summary: t('Developed core client systems for a Koei Tecmo-licensed mobile action RPG, covering monetization features and low-level frame-rate tuning.', '光荣特库摩正版授权 ARPG 手游核心客户端研发，兼顾商业化系统落地与底层帧率调优。'),
    bullets: [
      t('Owned development and hot updates for the battle pass, live events, store, and guilds.', '独立负责战令、运营活动、商店及公会等局外核心系统开发与热更新维护。'),
      t('Used Unity Profiler to optimize UI and rendering, improving in-game FPS by about 20% on low-end test devices.', '基于 Unity Profiler 深度优化 UI 与渲染开销，推动低端测试机型实战 FPS 提升约 20%。'),
      t('Rebuilt high-volume combat text with object pools and vertex batching, reducing GC allocations by 70% in heavy combat.', '以对象池与顶点合批重构高密战斗飘字，使高强度战斗场景 GC Alloc 降低 70%。'),
    ],
  },
];
