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

export const PROJECTS: ProjectItem[] = [
  {
    id: 'pokemon-unite',
    title: '宝可梦大集结 (Pokémon UNITE)',
    subtitle: '跨平台 5v5 团队策略 MOBA',
    category: 'game',
    categoryLabel: '商业游戏',
    period: '2020.07 – 至今',
    role: 'Unity 高级客户端工程师（系统组 / 战场组 / 基础体验组）',
    teamContext: '腾讯天美工作室群 × The Pokémon Company',
    description:
      '参与全球化多端上线的大型 MOBA 项目核心研发，横跨登录与活动系统、对战录像回放、UI 组件库、GM 调试工具及构建流水线优化。',
    image: '/images/projects/pokemon-unite.svg',
    accentColor: 'cobalt',
    metrics: [
      { label: '用户规模', value: '千万 DAU' },
      { label: '跨端支持', value: '三端互通' },
      { label: '线上治理', value: '100+ Bug' },
    ],
    tags: ['Unity3D', 'C#', 'Lua', 'MOBA', 'Switch', 'iOS', 'Android'],
    highlights: [
      '设计并实现对战录像回放框架，支持时间轴快进、暂停与关键帧状态同步',
      '开发二维码加好友功能并集成第三方扫码 SDK，优化多端权限与相机回调体验',
      '构建系统级 UI 组件库，统一动效曲线、事件封装与多分辨率适配规范',
      '参与重构战场 GM 工具、小地图实时渲染与技能编辑器，修复线上高频 Bug 100+',
    ],
    architectureNote:
      '核心攻坚方向集中在「系统可配置化」与「低崩溃率工程治理」，将活动与 UI 逻辑沉淀为稳定可复用的业务底座。',
    liveUrl: 'https://unite.pokemon.com/',
  },
  {
    id: 'dynasty-warriors',
    title: '真三国无双霸 (Dynasty Warriors: Overlords)',
    subtitle: '光荣特库摩正版授权动作割草 ARPG',
    category: 'game',
    categoryLabel: '商业游戏',
    period: '2019.04 – 2020.06',
    role: 'Unity 游戏客户端工程师',
    teamContext: '易帆互动 · 正版授权 ARPG 手游',
    description:
      '主导局外核心商业化与社交系统（战令、运营活动、商店、公会），并深入底层战斗表现性能调优，保障百人同屏割草的丝滑帧率。',
    image: '/images/projects/dynasty-warriors.svg',
    accentColor: 'crimson',
    metrics: [
      { label: '低端机帧率', value: 'FPS +20%' },
      { label: '战斗飘字 GC', value: '-70% Alloc' },
      { label: '机型适配', value: '12+ 分辨率' },
    ],
    tags: ['Unity3D', 'C#', 'ARPG', 'Unity Profiler', 'iOS', 'Android'],
    highlights: [
      '基于 Unity Profiler 定位渲染与脚本瓶颈，使低端 Android 机型实战 FPS 提升约 20%',
      '重构高密度战斗飘字系统：引入对象池 + 顶点合批方案，高频场景 GC Alloc 降低 70%',
      '完整落地战令、周期活动、商店与公会模块，支持快速热更新迭代',
      '完成 12+ 异形屏与高低配机型适配，并通过热更新稳定修复线上问题 80+',
    ],
    architectureNote:
      '围绕高强度同屏战斗场景建立性能预算基线，重点解决 UI 重建、对象频繁实例化与内存抖动问题。',
  },
  {
    id: 'svn-robot',
    title: 'SVN 多分支合线机器人',
    subtitle: '多人并行研发自动化合线引擎',
    category: 'tool',
    categoryLabel: '工程工具',
    period: '自研提效工具',
    role: '工具架构设计与独立开发者',
    teamContext: '大型游戏团队多分支并行协作',
    description:
      '面向大型游戏研发多开发线、发布线并行痛点打造的自动化 SVN 合线机器人，支持差异检测、冲突定位与完整审计日志。',
    image: '/images/projects/svn-robot.svg',
    accentColor: 'emerald',
    metrics: [
      { label: '合线提效', value: '自动合线' },
      { label: '冲突处理', value: '智能标记' },
      { label: '研发栈', value: 'Python' },
    ],
    tags: ['Python', 'SVN', 'Automation', 'DevOps', 'CI/CD'],
    highlights: [
      '自动扫描多分支提交差异并按依赖顺序执行批量合线',
      '内置冲突自动标记与处理建议推送，避免人工漏合与误覆盖',
      '沉淀结构化合并历史与回滚索引，方便版本发布前快速追溯',
      '显著降低大版本封板期的人工合线成本与沟通摩擦',
    ],
    architectureNote:
      '将高频重复的版本管理操作抽象为确定性状态机流水线，把研发精力从机械合线中解放出来。',
  },
  {
    id: 'animation-tool',
    title: 'Unity 动画资产检查工具',
    subtitle: 'Editor 级 Animator / Playable 质检扩展',
    category: 'tool',
    categoryLabel: '工程工具',
    period: '自研提效工具',
    role: 'Unity Editor 工具作者',
    teamContext: '美术与程序交接质量保障',
    description:
      '深度集成于 Unity Editor 的静态与结构检查套件，批量排查 Prefab 与 AnimatorController 中的隐性错误，前置拦截线上动画异常。',
    image: '/images/projects/animation-tool.svg',
    accentColor: 'amber',
    metrics: [
      { label: '团队累计节省', value: '200+ 人天' },
      { label: '检查能力', value: '批量扫描 + 一键修复' },
      { label: '覆盖范围', value: 'Prefab / Controller' },
    ],
    tags: ['Unity Editor', 'C#', 'Animator', 'Playable', 'Tools'],
    highlights: [
      '批量扫描全工程 Prefab，自动检出 Animator/Playable 资产引用缺失',
      '识别 AnimatorController 冗余状态参数、悬空过渡与动画 Event 配置错误',
      '自动生成可定位到具体 Asset 与节点的错误报告，支持常见缺陷一键修复',
      '大幅降低美术提交阶段导致的运行时报错与 NullReferenceException',
    ],
    architectureNote:
      '把线上踩过的动画与状态机坑沉淀为自动化检查规则，在资产入库前实现零成本防守。',
  },
  {
    id: 'personal-blog',
    title: 'SimplyPioner · 游戏研发作品集与博客',
    subtitle: 'Next.js 14 高对比街机工作室风个人站',
    category: 'web',
    categoryLabel: 'Web 作品',
    period: '持续迭代',
    role: '全栈设计与独立开发',
    teamContext: '个人技术品牌与知识沉淀平台',
    description:
      '基于 Next.js 14 + TypeScript + Tailwind CSS + Framer Motion 原创打造的个人站，融合原生 HTML5 Canvas 互动小游戏、作品集展厅与 MDX 技术博客。',
    image: '/images/projects/personal-blog.svg',
    accentColor: 'violet',
    metrics: [
      { label: '原创文章', value: '8 篇深度长文' },
      { label: '互动引擎', value: '零依赖 Canvas' },
      { label: '集成能力', value: 'MDX + Giscus + Formspree' },
    ],
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Canvas', 'MDX'],
    highlights: [
      '原创高对比色块与实体描边游戏卡带视觉语言，兼容亮/暗双模式',
      '内置零依赖 HTML5 Canvas 双模式互动小游戏（帧率破壁机 / 像素弹射）',
      '完整 MDX 技术写作管线：支持目录导航、阅读进度条、Callout 与代码高亮',
      '无缝保留 Giscus 评论讨论与 Formspree 联系表单，静态化 SEO 与 Sitemap 完备',
    ],
    architectureNote:
      '在保持零新增第三方依赖和 Vercel 极致构建速度的前提下，实现兼具作品集辨识度与长文可读性的双核架构。',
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

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'master',
    title: '精通核心',
    badge: 'TIER S · CORE',
    description: '日常主力生产栈，具备大型千万 DAU 商业项目架构与落地经验',
    accent: 'emerald',
    skills: [
      { name: 'Unity3D 引擎与架构', level: 95, code: 'U3D', note: '场景/资源/生命周期全链路掌控' },
      { name: 'C# 工程与内存治理', level: 92, code: 'C#', note: '零 GC 编码习惯与高复用模块设计' },
      { name: 'UGUI 深度优化', level: 90, code: 'UI', note: '动静分离、合批、组件库规范化' },
      { name: 'Unity Editor 工具定制', level: 90, code: 'EDT', note: '自动化质检、可视化编辑器开发' },
      { name: 'OOP 与活动系统架构', level: 88, code: 'ARC', note: '配置驱动与业务解耦实践' },
      { name: 'Lua 热更业务开发', level: 85, code: 'LUA', note: '大型在线项目热更新与跨语言桥接' },
    ],
  },
  {
    id: 'proficient',
    title: '熟练进阶',
    badge: 'TIER A · PRO',
    description: '高阶性能调优、底层管线与跨端交付关键能力',
    accent: 'cobalt',
    skills: [
      { name: '性能分析 (Profiler)', level: 85, code: 'PRF', note: 'CPU/内存/DrawCall 瓶颈定位' },
      { name: 'AssetBundle 资源管线', level: 80, code: 'AB', note: '依赖治理、加载策略与包体控制' },
      { name: '热更新与版本发布', level: 78, code: 'HOT', note: '线上缺陷快速止血与灰度验证' },
      { name: 'CI/CD (蓝盾 / Jenkins)', level: 75, code: 'CI', note: '自动化打包、出包流与通知链路' },
      { name: '网络同步基础', level: 72, code: 'NET', note: '帧同步/状态同步及回放机制理解' },
      { name: 'ECS / JobSystem', level: 70, code: 'ECS', note: '面向数据与多线程并发优化实践' },
    ],
  },
  {
    id: 'familiar',
    title: '拓展视野',
    badge: 'TIER B · EXPAND',
    description: '跨界工具链、图形渲染与全栈/AI 研发赋能',
    accent: 'violet',
    skills: [
      { name: 'TypeScript', level: 65, code: 'TS', note: '类型安全的前端与工具脚本开发' },
      { name: 'React / Next.js', level: 60, code: 'WEB', note: '独立构建个人作品集与文档站' },
      { name: 'Python 自动化脚本', level: 60, code: 'PY', note: 'SVN 合线机器人与研发提效脚本' },
      { name: 'SQL 与服务端基础', level: 58, code: 'SQL', note: '游戏服数据库并发与查询调优' },
      { name: 'Shader 与 RenderDoc', level: 55, code: 'GFX', note: '抓帧排查与基础材质表现编写' },
      { name: 'Docker 与 AI 工作流', level: 50, code: 'OPS', note: '容器化与 AI 辅助编码环境定制' },
    ],
  },
];

export const PLATFORMS = [
  { name: 'Android', code: 'AND', years: '5.5 年', detail: '中低端机型性能攻坚与海量碎片化适配' },
  { name: 'iOS', code: 'IOS', years: '5.5 年', detail: 'Xcode 调试、内存红线控制与审核发布' },
  { name: 'Nintendo Switch', code: 'NSW', years: '3 年', detail: '主机手柄交互、画质分级与跨端一致性' },
  { name: 'Windows', code: 'WIN', years: '5.5 年', detail: '高效编辑器工具链与桌面研发环境' },
] as const;

export const DEV_TOOLS = [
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
  '蓝盾 CI/CD',
  'Jenkins',
] as const;

export const CAREER_TIMELINE = [
  {
    company: '腾讯天美 · 宝可梦大集结',
    role: 'Unity 游戏客户端高级开发（外派）',
    period: '2020.07 – 至今',
    badge: 'STAGE 02 · CURRENT',
    accent: 'cobalt' as const,
    summary: '服务千万级 DAU 全球跨端 MOBA 项目，横跨系统组、战场组与基础体验组核心交付。',
    bullets: [
      '系统组：主导活动系统配置化架构、系统级 UI 组件库建设，系统性治理线上 NullRef 等缺陷 100+。',
      '战场组：参与对战回放框架与 GM 调试工具重构，优化小地图实时渲染与技能编辑器交互效率。',
      '基础体验组：搭建并维护 Jenkins 自动化构建流水线，显著缩短版本打包与交付反馈周期。',
    ],
  },
  {
    company: '易帆互动 · 真三国无双霸',
    role: 'Unity 游戏客户端工程师',
    period: '2019.04 – 2020.06',
    badge: 'STAGE 01 · ORIGIN',
    accent: 'crimson' as const,
    summary: '光荣特库摩正版授权 ARPG 手游核心客户端研发，兼顾商业化系统落地与底层帧率调优。',
    bullets: [
      '独立负责战令、运营活动、商店及公会等局外核心系统开发与热更新维护。',
      '基于 Unity Profiler 深度优化 UI 与渲染开销，推动低端测试机型实战 FPS 提升约 20%。',
      '以对象池与顶点合批重构高密战斗飘字，使高强度战斗场景 GC Alloc 降低 70%。',
    ],
  },
];
