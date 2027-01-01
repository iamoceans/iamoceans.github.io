export type Locale = 'zh' | 'en';

export interface ProfileData {
  name: string;
  role: string;
  motto: string;
  bio: string;
  coverImage: string;
  avatarImage: string;
}

export interface ContactItem {
  name: string;
  icon: 'mail' | 'github' | 'linkedin' | 'chat' | 'book';
  href: string;
  value: string;
  hint?: string;
  copy?: boolean;
}

export interface WorkItem {
  category: string;
  meta?: string;
  icon: 'database' | 'gauge' | 'video' | 'prism';
  title: string;
  description: string;
  highlights: string[];
  tech: string[];
  cta: string;
  href: string;
  repoUrl?: string;
  repoLabel?: string;
}

export interface SkillGroup {
  title: string;
  scope: string;
  items: string[];
}

export interface ExperienceItem {
  category: string;
  title: string;
  summary: string;
  metrics: string[];
  highlights: string[];
  tech: string[];
}

export interface OpenSourceLink {
  label: string;
  href: string;
}

export interface OpenSourceItem {
  project: string;
  badge: string;
  role: string;
  summary: string;
  links: OpenSourceLink[];
}

export interface WikiCard {
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  cta: string;
}

export interface NavItem {
  id: string;
  label: string;
  meta?: string;
}

export interface SiteMeta {
  htmlLang: string;
  ogLocale: string;
  title: string;
  description: string;
}

export interface SiteUI {
  skipToMain: string;
  profileAria: string;
  avatarAlt: string;
  mainNavAria: string;
  mobileNavAria: string;
  contactsAria: string;
  themeToDark: string;
  themeToLight: string;
  switchLangLabel: string;
  switchLangHref: string;
  switchLangAria: string;
  navItems: NavItem[];
  bottomTabs: NavItem[];
  stack: {
    eyebrow: string;
    title: string;
    lead: string;
    listAriaSuffix: string;
  };
  experience: {
    eyebrow: string;
    title: string;
    lead: string;
    countLabel: (count: number) => string;
    metricsAria: string;
    techAria: string;
  };
  works: {
    eyebrow: string;
    title: string;
    lead: string;
    countLabel: (count: number) => string;
    techAria: string;
    prevLabel: string;
    nextLabel: string;
    dotsAria: string;
    dotLabel: (index: number) => string;
  };
  opensource: {
    eyebrow: string;
    title: string;
    lead: string;
    countLabel: (count: number) => string;
  };
  now: {
    eyebrow: string;
    title: string;
    cardTitle: string;
    pill: string;
  };
  footerNote: string;
}

export interface SiteContent {
  meta: SiteMeta;
  ui: SiteUI;
  profile: ProfileData;
  contacts: ContactItem[];
  skillGroups: SkillGroup[];
  experiences: ExperienceItem[];
  works: WorkItem[];
  openSourceContributions: OpenSourceItem[];
  nowFocus: string[];
  wikiCard: WikiCard;
}

const SHARED_COVER = '/hero-bg.webp';
const SHARED_AVATAR = '/profile-picture.webp';
const SHARED_WIKI_URL = 'https://my.feishu.cn/wiki/Sk6awRd8xip3uQktBIscmL54nkh?fromScene=spaceOverview';

export const siteContent: Record<Locale, SiteContent> = {
  zh: {
    meta: {
      htmlLang: 'zh-CN',
      ogLocale: 'zh_CN',
      title: 'Ocean · 数据平台与 AI 工程师',
      description: 'Ocean，常驻新加坡的数据与 AI 平台工程师，拥有近六年大规模数据工程经验。曾主导 15 PB+ 企业湖仓建设，专注数据平台可靠性与 AI-Native 数据研发，独立开发 Oceanus，参与 Apache 社区贡献。',
    },
    ui: {
      skipToMain: '跳到主要内容',
      profileAria: '个人名片',
      avatarAlt: 'Ocean 的头像',
      mainNavAria: '主内容导航',
      mobileNavAria: '页面导航',
      contactsAria: '联系方式',
      themeToDark: '切换到深色外观',
      themeToLight: '切换到浅色外观',
      switchLangLabel: 'EN',
      switchLangHref: '/en/',
      switchLangAria: 'Switch to English',
      navItems: [
        { id: 'experience', label: '代表工程实践', meta: '01' },
        { id: 'works', label: '个人项目', meta: '02' },
        { id: 'opensource', label: '开源社区贡献', meta: '03' },
        { id: 'stack', label: '技术栈与能力', meta: '04' },
        { id: 'now', label: '近期聚焦与笔记', meta: '05' },
      ],
      bottomTabs: [
        { id: 'profile', label: '名片' },
        { id: 'experience', label: '经历' },
        { id: 'works', label: '项目' },
        { id: 'opensource', label: '开源' },
        { id: 'stack', label: '能力' },
      ],
      stack: {
        eyebrow: 'STACK / 04',
        title: '技术栈与工程能力',
        lead: '覆盖 PB 级湖仓架构、实时可靠性、平台服务与受治理的 AI Agent。',
        listAriaSuffix: '相关技术',
      },
      experience: {
        eyebrow: 'EXPERIENCE / 01',
        title: '代表工程实践',
        lead: '覆盖 PB 级湖仓建设、实时数据可靠性与 AI-Native 研发落地。',
        countLabel: (count) => `${count} ${count === 1 ? 'Track' : 'Tracks'}`,
        metricsAria: '核心结果',
        techAria: '涉及技术',
      },
      works: {
        eyebrow: 'WORKS / 02',
        title: '个人项目',
        lead: '独立设计与维护的 AI-Native 数据分析平台与日常效率工具。',
        countLabel: (count) => `${count} ${count === 1 ? 'Project' : 'Projects'}`,
        techAria: '技术栈',
        prevLabel: '上一个项目',
        nextLabel: '下一个项目',
        dotsAria: '项目分页指示器',
        dotLabel: (index) => `查看第 ${index} 个项目`,
      },
      opensource: {
        eyebrow: 'OPEN SOURCE / 03',
        title: '开源社区贡献',
        lead: '以可公开核验的 PR、评审与故障排查记录参与上游数据及 Agent 生态。',
        countLabel: (count) => `${count} ${count === 1 ? 'Project' : 'Projects'}`,
      },
      now: {
        eyebrow: 'NOW / 05',
        title: '近期聚焦与笔记',
        cardTitle: '近期在做',
        pill: 'Now',
      },
      footerNote: 'Built with Astro · Tailwind CSS',
    },
    profile: {
      name: 'Ocean',
      role: 'DATA × AI ENGINEER',
      motto: '「勇气是人类的赞歌」',
      bio: '常驻新加坡，近六年大规模数据工程经验。曾主导 15 PB+ 企业湖仓建设，现将生产级研发/排障 Agent 与共用 CLI 落地数据平台。独立开发 Oceanus，参与 Apache Gravitino 与 Doris 社区。',
      coverImage: SHARED_COVER,
      avatarImage: SHARED_AVATAR,
    },
    contacts: [
      {
        name: 'Email',
        icon: 'mail',
        href: 'mailto:northoceanus@gmail.com',
        value: 'northoceanus@gmail.com',
      },
      {
        name: 'GitHub',
        icon: 'github',
        href: 'https://github.com/iamoceans',
        value: '@iamoceans',
      },
      {
        name: 'LinkedIn',
        icon: 'linkedin',
        href: 'https://www.linkedin.com/in/xiang-li-29b9151a4/',
        value: 'Xiang Li',
      },
    ],
    skillGroups: [
      {
        title: '数据平台与湖仓架构',
        scope: '设计 PB 级湖仓架构与数仓模型，优化数据存储与批处理性能。',
        items: ['Spark', 'Hudi', 'Doris', 'Lakehouse'],
      },
      {
        title: '实时计算与可靠性',
        scope: '建设实时数据链路，监控任务状态，排查延迟、数据缺失与写入异常。',
        items: ['Flink', 'Flink CDC', 'Kafka', 'Prometheus', 'Grafana'],
      },
      {
        title: '平台服务与软件工程',
        scope: '开发数据访问服务，管理异步任务与访问权限，用自动化测试验证关键流程。',
        items: ['Python', 'FastAPI', 'PostgreSQL', 'Docker', 'TypeScript'],
      },
      {
        title: 'AI Agent 与数据治理',
        scope: '让 Agent 按统一的指标口径查询数据，记录工具调用并核验分析结果。',
        items: ['Agent Harness', 'MCP', 'SQLGlot', 'DataHub', 'Text2SQL'],
      },
    ],
    experiences: [
      {
        category: '消费级产品 · 数据平台与 AI',
        title: 'AI-Native 数据研发与实时数据体系',
        summary: '负责多款全球化消费产品的数据工程交付与小型数据团队协作，支撑 10 PB+ 数据仓库，覆盖实时链路、增长与商业化指标治理、计算性能优化及 AI-Native 研发基础设施建设。',
        metrics: ['生产 Agent 跨团队复用', '人机共用研发 CLI', '跨产品实时可观测性', '核心日报约 10× 加速'],
        highlights: [
          '基于 Agent Harness 落地跨团队复用的数据研发与巡检排障 Agent：按需检索需求/报表 SQL、追溯依赖与核验文件；定时巡检过滤瞬时告警，仅在确认失败或延迟后结合日志与上游数据归因并通知团队。',
          '自研面向工程师与 AI Agent 共用的数据研发 CLI 工具链，将需求管理、任务调度、报表查询与文件核验封装为结构化命令，工程师可在终端直接执行，Agent 可在工作流中组合编排；关键写操作支持预演、确认、审计与写后回读核验。',
          '基于 Kafka 与 Flink 建设实时数据链路，解析业务日志为风控系统提供实时数据，并对日志进行清洗、分流与异常记录隔离，实时写入 Doris 支撑业务分析。',
          '基于 Prometheus 与 Grafana 搭建跨业务线实时监控体系，统一不同 Flink 版本指标口径，关联 Kafka 消费积压、Flink 检查点与 Doris 写入质量，主动识别作业缺失与检查点停滞等异常。',
          '搭建批量 SQL 诊断与等价改写流水线，完成数百份报表巡检与历史数据一致性验证：核心日报耗时从约 100 分钟降至 10 分钟，同等口径下重点跟踪报表日累计执行耗时降低约 60%。',
        ],
        tech: ['Agent Harness', 'Python', 'Spark', 'Flink', 'Kafka', 'Doris', 'Prometheus', 'Grafana'],
      },
      {
        category: '企业级数据平台 · 架构与交付',
        title: '大规模湖仓建设与计算性能优化',
        summary: '担任零售企业湖仓项目技术负责人，主导从零交付；负责云服务财经数仓核心建模与计算优化。',
        metrics: ['0→1 落地 15 PB+ 湖仓', '存储成本降低 40%+', 'Hudi 文件访问降约 90%', 'Spark 调优 12h → 7min'],
        highlights: [
          '指导 6 名以上工程师从零建设 15 PB+ 零售湖仓，支撑 500 余项标准化任务，通过存算分离将存储成本降低 40% 以上。',
          '拆分倾斜键并启用 Spark 自适应查询执行（AQE），将核心毛利核算作业从 4 小时缩短至 10 分钟；优化 Hudi 分区与 Compaction 策略，使每日文件访问量降低约 90%。',
          '基于 Flink CDC 与 Doris 构建零售实时分析链路，销售与会员看板查询响应时间低于 2 秒。',
          '在云服务财经数仓中按四层模型重构 20 余项核心指标，结合动态分区剪枝与 SQL 改写，将核心 Spark 作业从 12 小时缩短至 7 分钟，同时降低计算资源规格 50%。',
        ],
        tech: ['Spark', 'Hudi', 'Doris', 'Flink CDC', 'Lakehouse', 'OneData'],
      },
    ],
    works: [
      {
        category: '独立开发',
        meta: 'FastAPI · React · Docker',
        icon: 'database',
        title: 'Oceanus · AI-Native Data Platform',
        description: '支持本地部署的多数据源查询与 AI 分析平台。用户和 AI Agent 可以在授权范围内用自然语言查询多个数据源、拆解指标并复核结论，内置可复现的合成数据场景。',
        highlights: [
          '面向 PostgreSQL、MySQL 与 Doris 的统一只读查询网关，支持异步执行、超时控制与任务取消。',
          '按数据集实施权限控制，结合 SQLGlot AST 校验 SQL 语法并全程留存审计记录；撤销授权时自动取消正在执行的相关查询。',
          '集成 DataHub 元数据与血缘检索，按版本管理指标定义并通过确定性计算拆解指标变化，保留分析依据以支持重算与回归测试。',
        ],
        tech: ['Python', 'FastAPI', 'React', 'SQLGlot', 'DataHub', 'Doris'],
        cta: '查看 GitHub 仓库',
        href: 'https://github.com/iamoceans/ai-native-data-platform',
        repoUrl: 'https://github.com/iamoceans/ai-native-data-platform',
        repoLabel: 'iamoceans/ai-native-data-platform',
      },
      {
        category: 'Antigravity 插件',
        meta: 'MCP Apps · v1.1.0',
        icon: 'prism',
        title: 'Prism · Generative UI Plugin',
        description: '为 Google Antigravity 打造的独立交互式 UI 插件，基于 MCP Apps（SEP-1865）在对话内直接渲染图表、表格、公式与互动组件，内置侧边栏 Studio 工作台。',
        highlights: [
          '内置 KPI 统计卡、可排序筛选表格、13 类 ECharts 图表、可拖拽数学函数图、Mermaid 流程图、KaTeX 公式、甘特图与随堂自测。',
          '对话内联渲染与侧边栏 Studio 联动，支持全界面中英双语、卡片固定、历史回溯及 10 套原创模板预览。',
          '将 ECharts、Mermaid 与 KaTeX 离线内联打包进自包含 ui://prism 资源并按需懒加载，兼容严格 CSP，支持 Windows / macOS / Linux 零依赖运行。',
        ],
        tech: ['TypeScript', 'React', 'MCP Apps', 'ECharts', 'Mermaid', 'KaTeX'],
        cta: '查看 GitHub 仓库',
        href: 'https://github.com/iamoceans/agy-prism',
        repoUrl: 'https://github.com/iamoceans/agy-prism',
        repoLabel: 'iamoceans/agy-prism',
      },
      {
        category: '浏览器插件',
        meta: 'Chrome / Edge · v1.0.4',
        icon: 'gauge',
        title: 'Gemini Quota HUD',
        description: '在 Gemini Web 界面右下角叠加轻量可拖动悬浮条，实时显示 5 小时滚动窗口剩余额度、每周配额与重置倒计时。',
        highlights: [
          '复用当前 Gemini 登录态，无需手动配置 Cookie 或 API Key，不向任何第三方服务器发送数据。',
          '实时展示 5 小时短周期与 7 天每周额度及秒级倒计时，对话生成结束后自动刷新，支持多账号分账户缓存。',
          'Shadow DOM 样式隔离并自适应明暗主题，支持拖动悬浮位置、剩余/已用切换与原始响应诊断。',
        ],
        tech: ['JavaScript', 'Manifest V3', 'Shadow DOM', 'Chrome Extension'],
        cta: '查看 GitHub 仓库',
        href: 'https://github.com/iamoceans/gemini-quota-hud',
        repoUrl: 'https://github.com/iamoceans/gemini-quota-hud',
        repoLabel: 'iamoceans/gemini-quota-hud',
      },
      {
        category: 'CLI · Agent Skill',
        meta: 'Python · yt-dlp · ffmpeg',
        icon: 'video',
        title: 'Video Downloader',
        description: '单入口下载抖音、B站、YouTube 与 X 公开视频的 Python CLI 及 Agent Skill，输出结构化 JSON 并自动校验成片。',
        highlights: [
          '抖音走移动端分享页 SSR 与播放直链，免 Cookie 探测多档流并按体积优选最优画质。',
          'B站 / YouTube / X 封装 yt-dlp 与 ffmpeg 合并音视频，支持 --dry-run、清晰度上限与自有 Cookie 登录态。',
          '仅依赖 Python 标准库（非抖音平台配合 yt-dlp/ffmpeg），下载后自动执行 ffprobe 与 SHA-256 校验，可选全片解码。',
        ],
        tech: ['Python', 'Agent Skill', 'yt-dlp', 'ffmpeg'],
        cta: '查看 GitHub 仓库',
        href: 'https://github.com/iamoceans/video-downloader',
        repoUrl: 'https://github.com/iamoceans/video-downloader',
        repoLabel: 'iamoceans/video-downloader',
      },
    ],
    openSourceContributions: [
      {
        project: 'Apache Gravitino',
        badge: 'Contributor · v2.0.0',
        role: 'MCP Gateway 审计分析与 Web V2 认证修复',
        summary: '在 Gravitino MCP Gateway 中设计与实现调用审计分析（按用户/服务/工具统计调用量、错误率与时延分位）及管理员闲置授权巡检接口（PR #66，含完整测试覆盖）；另在主仓修复默认 OAuth 提供方令牌定时刷新逻辑（PR #13380 随 v2.0.0 发布，PR #15403 回移至 1.3 维护分支）。',
        links: [
          { label: 'MCP Gateway PR #66', href: 'https://github.com/apache/gravitino-mcp-gateway/pull/66' },
          { label: 'PR #13380', href: 'https://github.com/apache/gravitino/pull/13380' },
          { label: 'PR #15403', href: 'https://github.com/apache/gravitino/pull/15403' },
          { label: 'v2.0.0 Release', href: 'https://github.com/apache/gravitino/releases/tag/v2.0.0' },
        ],
      },
      {
        project: 'Apache Doris',
        badge: 'Upstream Review',
        role: 'Flink Connector / 官网文档深度评审',
        summary: '在 Flink Connector #706 评审中指出新校验会误拒 PostgreSQL CDC 已支持的 committed-offset 模式，获作者采纳并补齐五库测试；在官网 #4424 评审中协助清理归档版本冲突与多版本示例，PR 已合入主干。',
        links: [
          { label: 'Flink Connector #706', href: 'https://github.com/apache/doris-flink-connector/pull/706#pullrequestreview-6063171957' },
          { label: 'Website #4424', href: 'https://github.com/apache/doris-website/pull/4424' },
        ],
      },
      {
        project: 'Hermes Agent',
        badge: 'P1 Root Cause · Fixed',
        role: 'WhatsApp Bridge 并发串扰排查',
        summary: '在并发长任务场景下发现并报告 P1 级跨会话消息错投（Issue #33360）：通过生产日志证实 gateway 入站与响应的 chat_id 均正确，排除上游路由假设并将范围收敛至下游发送层，协助维护者确认共享 Baileys Socket 并发竞态并通过 FIFO 串行发送队列合入修复（PR #54062）。',
        links: [
          { label: 'Issue #33360', href: 'https://github.com/NousResearch/hermes-agent/issues/33360' },
          { label: 'Fix PR #54062', href: 'https://github.com/NousResearch/hermes-agent/pull/54062' },
        ],
      },
    ],
    nowFocus: [
      '研究 AI Agent 执行数据任务时如何校验权限、记录操作、从失败中恢复并验证结果。',
      '在 Oceanus 中完善多源查询和指标定义，用可复现的场景评测分析结果。',
      '持续参与 Apache Gravitino（含 MCP Gateway 审计与治理）与 Doris 连接器社区贡献。',
      '学习概率论与统计推断，探索它们在实验分析和 AI Agent 评测中的应用。',
    ],
    wikiCard: {
      eyebrow: 'KNOWLEDGE BASE',
      title: '飞书知识库',
      description: '持续整理数据平台架构、实时数仓调优、系统工程与 AI-Native 数据研发笔记，方便随时复盘与分享。',
      href: SHARED_WIKI_URL,
      cta: '打开知识库',
    },
  },
  en: {
    meta: {
      htmlLang: 'en',
      ogLocale: 'en_US',
      title: 'Ocean · Data & AI Platform Engineer',
      description: 'Ocean is a Singapore-based Data & AI Platform Engineer with nearly 6 years of experience in petabyte-scale lakehouses, real-time pipelines, production AI agents for data engineering, Oceanus, and Apache open-source contributions.',
    },
    ui: {
      skipToMain: 'Skip to main content',
      profileAria: 'Profile card',
      avatarAlt: "Ocean's avatar",
      mainNavAria: 'Section navigation',
      mobileNavAria: 'Page navigation',
      contactsAria: 'Contact links',
      themeToDark: 'Switch to dark mode',
      themeToLight: 'Switch to light mode',
      switchLangLabel: '中文',
      switchLangHref: '/',
      switchLangAria: '切换到中文版',
      navItems: [
        { id: 'experience', label: 'Selected Impact', meta: '01' },
        { id: 'works', label: 'Selected Projects', meta: '02' },
        { id: 'opensource', label: 'Upstream Contributions', meta: '03' },
        { id: 'stack', label: 'Skills & Stack', meta: '04' },
        { id: 'now', label: 'Focus & Notes', meta: '05' },
      ],
      bottomTabs: [
        { id: 'profile', label: 'Profile' },
        { id: 'experience', label: 'Work' },
        { id: 'works', label: 'Projects' },
        { id: 'opensource', label: 'OSS' },
        { id: 'stack', label: 'Stack' },
      ],
      stack: {
        eyebrow: 'STACK / 04',
        title: 'Skills & Engineering Stack',
        lead: 'Petabyte-scale lakehouses, streaming reliability, platform services, and AI agents.',
        listAriaSuffix: ' technologies',
      },
      experience: {
        eyebrow: 'EXPERIENCE / 01',
        title: 'Selected Engineering Impact',
        lead: 'PB-scale lakehouses, real-time data reliability, and production AI-Native workflows.',
        countLabel: (count) => `${count} ${count === 1 ? 'Track' : 'Tracks'}`,
        metricsAria: 'Key outcomes',
        techAria: 'Technologies used',
      },
      works: {
        eyebrow: 'WORKS / 02',
        title: 'Selected Projects',
        lead: 'Independently built AI-Native analytics platform and developer productivity tools.',
        countLabel: (count) => `${count} ${count === 1 ? 'Project' : 'Projects'}`,
        techAria: 'Tech stack',
        prevLabel: 'Previous project',
        nextLabel: 'Next project',
        dotsAria: 'Project pagination',
        dotLabel: (index) => `View project ${index}`,
      },
      opensource: {
        eyebrow: 'OPEN SOURCE / 03',
        title: 'Upstream Contributions',
        lead: 'Verifiable PRs, code reviews, and root-cause analyses in data and agent ecosystems.',
        countLabel: (count) => `${count} ${count === 1 ? 'Project' : 'Projects'}`,
      },
      now: {
        eyebrow: 'NOW / 05',
        title: 'Current Focus & Notes',
        cardTitle: 'What I Am Focused On',
        pill: 'Now',
      },
      footerNote: 'Built with Astro · Tailwind CSS',
    },
    profile: {
      name: 'Ocean',
      role: 'DATA × AI ENGINEER',
      motto: '"Courage is the hymn of humanity."',
      bio: 'Singapore-based engineer with nearly 6 years in data platforms. Led a 15 PB+ lakehouse and ship production data agents and CLI tooling. Creator of Oceanus; contributor to Apache Gravitino & Doris.',
      coverImage: SHARED_COVER,
      avatarImage: SHARED_AVATAR,
    },
    contacts: [
      {
        name: 'Email',
        icon: 'mail',
        href: 'mailto:northoceanus@gmail.com',
        value: 'northoceanus@gmail.com',
      },
      {
        name: 'GitHub',
        icon: 'github',
        href: 'https://github.com/iamoceans',
        value: '@iamoceans',
      },
      {
        name: 'LinkedIn',
        icon: 'linkedin',
        href: 'https://www.linkedin.com/in/xiang-li-29b9151a4/',
        value: 'Xiang Li',
      },
    ],
    skillGroups: [
      {
        title: 'Data Platforms & Lakehouse Architecture',
        scope: 'Designing petabyte-scale lakehouses and warehouse models, and tuning storage and batch processing.',
        items: ['Spark', 'Hudi', 'Doris', 'Lakehouse'],
      },
      {
        title: 'Stream Processing & Reliability',
        scope: 'Building streaming pipelines, monitoring jobs, and diagnosing delays, missing data, and failed writes.',
        items: ['Flink', 'Flink CDC', 'Kafka', 'Prometheus', 'Grafana'],
      },
      {
        title: 'Platform Services & Software Engineering',
        scope: 'Building data access services, managing asynchronous jobs and permissions, and verifying critical workflows with automated tests.',
        items: ['Python', 'FastAPI', 'PostgreSQL', 'Docker', 'TypeScript'],
      },
      {
        title: 'AI Agents & Data Governance',
        scope: 'Enabling agents to query governed metrics with consistent definitions, audited tool calls, and verifiable outputs.',
        items: ['Agent Harness', 'MCP', 'SQLGlot', 'DataHub', 'Text2SQL'],
      },
    ],
    experiences: [
      {
        category: 'Consumer Apps · Data Platform & AI',
        title: 'AI-Native Data Engineering & Real-Time Data Systems',
        summary: 'Lead data engineering delivery and coordinate a small data team across global consumer apps backed by a 10 PB+ data warehouse, spanning real-time pipelines, growth and monetization metrics, performance governance, and AI-Native developer infrastructure.',
        metrics: ['Cross-Team AI Agents', 'Human-Agent CLI', 'Streaming Observability', '~10× Faster Daily Report'],
        highlights: [
          'Shipped cross-team data engineering and incident-triage agents on an agent harness: engineers query specs, report SQL, job dependencies, and upstream files on demand, while scheduled checks filter transient alerts and trigger log/upstream root-cause analysis only on confirmed failures or delays.',
          'Designed and built a shared CLI toolchain for data engineers and AI agents covering requirement lookups, job scheduling, report queries, and upstream file checks; engineers run structured commands in the terminal while agents compose the same interface in workflows, with dry runs, confirmation, audit logs, and read-back verification for critical writes.',
          'Built Kafka and Flink streaming pipelines to parse application logs for real-time risk systems, cleaning and routing events, isolating malformed records, and streaming clean data into Doris for business analytics.',
          'Built cross-product observability with Prometheus and Grafana, standardizing metrics across Flink versions and correlating Kafka consumer lag, Flink checkpoints, and Doris sink quality to catch missing jobs and stalled checkpoints.',
          'Built a batch SQL diagnosis and equivalence-rewrite pipeline across hundreds of reports with historical data validation, cutting a core daily report from ~100 minutes to 10 minutes and reducing combined daily runtime by ~60% across the tracked report set.',
        ],
        tech: ['Agent Harness', 'Python', 'Spark', 'Flink', 'Kafka', 'Doris', 'Prometheus', 'Grafana'],
      },
      {
        category: 'Enterprise Data Platforms · Architecture & Delivery',
        title: 'Large-Scale Lakehouses & Performance Tuning',
        summary: 'Technical lead for a greenfield enterprise retail lakehouse; led modeling and compute tuning for a cloud finance warehouse.',
        metrics: ['0-to-1 15 PB+ Lakehouse', '40%+ Lower Storage Cost', '~90% Fewer Hudi File Reads', 'Spark Tuning 12h → 7min'],
        highlights: [
          'Guided 6+ engineers in building a 15 PB+ retail lakehouse from scratch to support 500+ standardized jobs, cutting storage costs by over 40% through compute-storage separation.',
          'Split skewed keys and enabled Spark Adaptive Query Execution (AQE) to cut a core gross margin calculation job from 4 hours to 10 minutes; tuned Hudi partitioning and compaction to reduce daily file accesses by ~90%.',
          'Built real-time analytics pipelines with Flink CDC and Doris for retail sales and membership dashboards, delivering sub-2-second query latency.',
          'Redesigned 20+ core metrics across a four-layer cloud finance data warehouse; applied dynamic partition pruning and SQL rewrites to cut a Spark job from 12 hours to 7 minutes while halving compute resources.',
        ],
        tech: ['Spark', 'Hudi', 'Doris', 'Flink CDC', 'Lakehouse', 'Data Modeling'],
      },
    ],
    works: [
      {
        category: 'Independent Project',
        meta: 'FastAPI · React · Docker',
        icon: 'database',
        title: 'Oceanus · AI-Native Data Platform',
        description: 'A locally deployable multi-source query and AI analytics platform where engineers and AI agents explore data in natural language, decompose metrics, and verify conclusions within strict access boundaries, complete with reproducible synthetic scenarios.',
        highlights: [
          'Unified read-only query gateway for PostgreSQL, MySQL, and Doris supporting asynchronous execution, timeouts, and job cancellation.',
          'Enforces dataset-level permissions, validates SQL syntax trees with SQLGlot, and logs every stage of execution; revoking access automatically cancels affected queries in progress.',
          'Integrates DataHub metadata and lineage search with versioned metric definitions and deterministic driver decomposition, preserving evidence for recomputation and regression testing.',
        ],
        tech: ['Python', 'FastAPI', 'React', 'SQLGlot', 'DataHub', 'Doris'],
        cta: 'View on GitHub',
        href: 'https://github.com/iamoceans/ai-native-data-platform',
        repoUrl: 'https://github.com/iamoceans/ai-native-data-platform',
        repoLabel: 'iamoceans/ai-native-data-platform',
      },
      {
        category: 'Antigravity Plugin',
        meta: 'MCP Apps · v1.1.0',
        icon: 'prism',
        title: 'Prism · Generative UI Plugin',
        description: 'A standalone Generative UI plugin for Google Antigravity built on MCP Apps (SEP-1865), rendering interactive charts, tables, math, and widgets inline with a side-pane Studio.',
        highlights: [
          'Renders KPI cards, sortable/filterable tables, 13 ECharts presets, draggable math plots, Mermaid diagrams, KaTeX math, Gantt timelines, and self-grading quizzes.',
          'Pairs inline conversation rendering with a bilingual (EN/ZH) side-pane Studio for pinning cards, recalling history, and previewing 10 built-in templates.',
          'Offline-bundles ECharts, Mermaid, and KaTeX inside self-contained ui://prism resources with lazy viewport loading for strict CSP safety, running zero-dependency across Windows, macOS, and Linux.',
        ],
        tech: ['TypeScript', 'React', 'MCP Apps', 'ECharts', 'Mermaid', 'KaTeX'],
        cta: 'View on GitHub',
        href: 'https://github.com/iamoceans/agy-prism',
        repoUrl: 'https://github.com/iamoceans/agy-prism',
        repoLabel: 'iamoceans/agy-prism',
      },
      {
        category: 'Browser Extension',
        meta: 'Chrome / Edge · v1.0.4',
        icon: 'gauge',
        title: 'Gemini Quota HUD',
        description: 'A lightweight draggable overlay for Gemini Web that tracks your remaining 5-hour rolling quota, weekly usage limit, and live reset countdowns.',
        highlights: [
          'Uses your existing same-origin Gemini session—no manual cookie setup or API keys required, and no data sent to third-party servers.',
          'Displays 5-hour and 7-day quotas with per-second countdowns, auto-refreshes after responses, and caches per account.',
          'Shadow DOM style isolation with adaptive light/dark themes, draggable positioning, remaining/used toggle, and raw response diagnostics.',
        ],
        tech: ['JavaScript', 'Manifest V3', 'Shadow DOM', 'Chrome Extension'],
        cta: 'View on GitHub',
        href: 'https://github.com/iamoceans/gemini-quota-hud',
        repoUrl: 'https://github.com/iamoceans/gemini-quota-hud',
        repoLabel: 'iamoceans/gemini-quota-hud',
      },
      {
        category: 'CLI · Agent Skill',
        meta: 'Python · yt-dlp · ffmpeg',
        icon: 'video',
        title: 'Video Downloader',
        description: 'A unified Python CLI and Agent Skill for downloading public videos from Douyin, Bilibili, YouTube, and X with structured JSON output and media verification.',
        highlights: [
          'Cookie-free Douyin extraction via mobile share-page SSR and direct play endpoints, probing multiple ratios to select the largest stream.',
          'Wraps yt-dlp and ffmpeg for Bilibili, YouTube, and X with --dry-run format listing, resolution caps, and optional user browser cookies.',
          'Uses Python standard library only (plus yt-dlp/ffmpeg for non-Douyin sites), running ffprobe and SHA-256 checks with optional full-decode verification.',
        ],
        tech: ['Python', 'Agent Skill', 'yt-dlp', 'ffmpeg'],
        cta: 'View on GitHub',
        href: 'https://github.com/iamoceans/video-downloader',
        repoUrl: 'https://github.com/iamoceans/video-downloader',
        repoLabel: 'iamoceans/video-downloader',
      },
    ],
    openSourceContributions: [
      {
        project: 'Apache Gravitino',
        badge: 'Contributor · v2.0.0',
        role: 'MCP Gateway Audit Analytics & Web V2 OAuth Fix',
        summary: 'Implemented usage analytics (per user/server/tool call volume, error rate, and latency percentiles) and admin unused-grant auditing endpoints in Gravitino MCP Gateway (PR #66, with full test coverage); also fixed default OAuth scheduled token refresh in core Web V2 (PR #13380 in v2.0.0, backported via PR #15403 to branch-1.3).',
        links: [
          { label: 'MCP Gateway PR #66', href: 'https://github.com/apache/gravitino-mcp-gateway/pull/66' },
          { label: 'PR #13380', href: 'https://github.com/apache/gravitino/pull/13380' },
          { label: 'PR #15403', href: 'https://github.com/apache/gravitino/pull/15403' },
          { label: 'v2.0.0 Release', href: 'https://github.com/apache/gravitino/releases/tag/v2.0.0' },
        ],
      },
      {
        project: 'Apache Doris',
        badge: 'Upstream Review',
        role: 'Flink Connector & Docs Code Review',
        summary: 'Caught a PostgreSQL CDC regression in Flink Connector #706 that would have rejected the supported committed-offset mode; the author adopted the fix with tests across five databases. Reviewed versioned docs sync in Website #4424 (merged).',
        links: [
          { label: 'Flink Connector #706', href: 'https://github.com/apache/doris-flink-connector/pull/706#pullrequestreview-6063171957' },
          { label: 'Website #4424', href: 'https://github.com/apache/doris-website/pull/4424' },
        ],
      },
      {
        project: 'Hermes Agent',
        badge: 'P1 Root Cause · Fixed',
        role: 'WhatsApp Bridge Concurrency Investigation',
        summary: 'Reported a P1 cross-chat reply misdelivery under concurrent long-running tasks (Issue #33360). Production logs proved the gateway recorded the right chat_id for both inbound and outbound events, ruling out upstream routing and narrowing the fault to the send layer—enabling maintainers to confirm a shared Baileys socket race and ship a FIFO send-queue fix (PR #54062).',
        links: [
          { label: 'Issue #33360', href: 'https://github.com/NousResearch/hermes-agent/issues/33360' },
          { label: 'Fix PR #54062', href: 'https://github.com/NousResearch/hermes-agent/pull/54062' },
        ],
      },
    ],
    nowFocus: [
      'Exploring permission checks, action auditing, failure recovery, and result verification when AI agents execute data workflows.',
      'Improving multi-source queries and versioned metric definitions in Oceanus, with reproducible scenarios for evaluating analysis quality.',
      'Continuing upstream contributions to Apache Gravitino (including MCP Gateway governance and auditing) and Apache Doris connectors.',
      'Studying probability and statistical inference for experimentation analysis and AI agent evaluation.',
    ],
    wikiCard: {
      eyebrow: 'KNOWLEDGE BASE',
      title: 'Feishu Knowledge Base',
      description: 'Ongoing engineering notes in Chinese covering data platform architecture, real-time warehouse tuning, systems engineering, and AI-Native data workflows.',
      href: SHARED_WIKI_URL,
      cta: 'Open Wiki',
    },
  },
};

export function getSiteContent(lang: Locale = 'zh'): SiteContent {
  return siteContent[lang];
}
