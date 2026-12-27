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
  hint: string;
  copy?: boolean;
}

export interface WorkItem {
  category: string;
  meta?: string;
  icon: 'database' | 'gauge' | 'video';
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
      title: 'Ocean · Data × AI 工程师',
      description: 'Ocean 的个人主页：专注大型湖仓架构、实时数据平台、AI-Native 数据研发工具与 Agent 系统，分享个人开源作品与 Apache 社区贡献。',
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
        { id: 'works', label: '个人开源作品', meta: '02' },
        { id: 'opensource', label: '开源社区贡献', meta: '03' },
        { id: 'stack', label: '技术栈与能力', meta: '04' },
        { id: 'now', label: '近期聚焦与笔记', meta: '05' },
      ],
      bottomTabs: [
        { id: 'profile', label: '名片' },
        { id: 'experience', label: '经历' },
        { id: 'works', label: '作品' },
        { id: 'opensource', label: '开源' },
        { id: 'stack', label: '能力' },
      ],
      stack: {
        eyebrow: 'STACK / 04',
        title: '技术栈与工程能力',
        lead: '覆盖大数据平台建设、实时可观测性与 AI-Native 工具研发。',
        listAriaSuffix: '相关技术',
      },
      experience: {
        eyebrow: 'EXPERIENCE / 01',
        title: '代表工程实践',
        lead: '覆盖消费级产品实时数据与 AI 研发提效，以及企业级湖仓平台从 0 到 1 建设与性能调优。',
        countLabel: (count) => `${count} ${count === 1 ? 'Track' : 'Tracks'}`,
        metricsAria: '核心结果',
        techAria: '涉及技术',
      },
      works: {
        eyebrow: 'WORKS / 02',
        title: '个人开源作品',
        lead: '独立设计与开源维护的 AI-Native 数据分析平台及日常效率工具。',
        countLabel: (count) => `${count} ${count === 1 ? 'Project' : 'Projects'}`,
        techAria: '技术栈',
        prevLabel: '上一个作品',
        nextLabel: '下一个作品',
        dotsAria: '作品分页指示器',
        dotLabel: (index) => `查看第 ${index} 个作品`,
      },
      opensource: {
        eyebrow: 'OPEN SOURCE / 03',
        title: '开源社区贡献',
        lead: '以可公开核验的 PR、代码评审与故障排查记录参与上游数据及 Agent 生态建设。',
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
      bio: '我是 Ocean，一名常驻新加坡的数据工程师。曾参与建设 15PB 级企业湖仓，目前负责多款全球化产品的数据工程与分析交付。最近我在探索如何让 AI Agent 安全地参与数据研发、故障排查和业务分析，同时独立开发 Oceanus，并参与 Apache Gravitino 和 Apache Doris 社区。',
      coverImage: SHARED_COVER,
      avatarImage: SHARED_AVATAR,
    },
    contacts: [
      {
        name: 'Email',
        icon: 'mail',
        href: 'mailto:northoceanus@gmail.com',
        value: 'northoceanus@gmail.com',
        hint: '发邮件',
      },
      {
        name: 'GitHub',
        icon: 'github',
        href: 'https://github.com/iamoceans',
        value: '@iamoceans',
        hint: '主页',
      },
      {
        name: 'LinkedIn',
        icon: 'linkedin',
        href: 'https://www.linkedin.com/in/xiang-li-29b9151a4/',
        value: 'Xiang Li',
        hint: '履历',
      },
    ],
    skillGroups: [
      {
        title: '大数据与湖仓引擎',
        scope: '聚焦 PB 级湖仓一体架构、四层数仓建模与批处理计算引擎调优。',
        items: ['Spark', 'Flink', 'Hudi', 'Doris', 'Hadoop', 'PostgreSQL'],
      },
      {
        title: '实时链路与可观测性',
        scope: '覆盖实时流式链路、跨业务线监控告警、指标体系治理与数据质量保障。',
        items: ['Kafka', 'Flink CDC', 'Prometheus', 'Grafana', 'OneData', 'DataHub'],
      },
      {
        title: 'AI × Data 与 Agent',
        scope: '将自然语言问数、语义层与研发排障 Agent 落到受控、可验证的数据工程链路。',
        items: ['Text2SQL', 'AI Agents', 'MCP', 'RAG', 'SQLGlot', 'Harness'],
      },
      {
        title: '全栈与工具工程',
        scope: '结合现代全栈工程能力，把高频研发与分析场景沉淀为开箱即用的平台与效率工具。',
        items: ['Python', 'FastAPI', 'TypeScript', 'React', 'Astro'],
      },
    ],
    experiences: [
      {
        category: '消费级产品 · 数据与 AI 研发',
        title: 'AI-Native 数据研发与实时数据体系',
        summary: '负责多款全球化消费级产品的数据工程与分析交付，覆盖核心增长、商业化变现指标治理、性能调优与 AI 研发提效。',
        metrics: ['核心日报 10× 加速', '观察窗累计耗时 -60.8%', '跨业务线实时监控'],
        highlights: [
          '搭建面向千级任务的批量 SQL 诊断与等价改写流水线，完成 500+ 份报表巡检筛选与高优任务生产替换，核心日报由 100 分钟降至 10 分钟，稳定观察窗内日累计耗时下降 60.8%',
          '搭建跨业务线 Kafka / Flink / Doris 监控体系，联动消费积压、检查点与下游写入，识别缺失预期作业与检查点停滞异常',
          '自研面向工程师与 Agent 共用的数据研发 CLI 工具链，上线主动巡检排障 Agent，并完成受控业务自助问数助手灰度试点',
        ],
        tech: ['Spark', 'Flink', 'Kafka', 'Doris', 'Prometheus', 'AI Agents'],
      },
      {
        category: '企业级数据中台 · 湖仓架构',
        title: '15PB+ 企业湖仓平台与性能优化',
        summary: '担任技术负责人指导 6+ 名工程师从 0→1 落地企业级湖仓平台，打通多源实时与离线分析链路并完成指标治理。',
        metrics: ['15PB+ 湖仓落地', 'Spark 24× / 103× 加速', '存储成本 -40%+'],
        highlights: [
          '基于 Spark、Hudi、Doris 与 Flink CDC 建设 15PB+ 湖仓底座，支撑 500+ 标准化任务，存算分离与湖仓治理降本 40%+',
          '重构数据倾斜与执行计划瓶颈，核心批处理作业分别实现 24×（4h → 10min）与 103×（12h → 7min）加速，资源规格降低 50%',
          '建设 Flink CDC + Doris 实时分析链路（查询响应 <2s），重构四层数仓模型并统一 20+ 核心指标口径',
        ],
        tech: ['Spark', 'Hudi', 'Doris', 'Flink CDC', 'Lakehouse', 'OneData'],
      },
    ],
    works: [
      {
        category: '个人开源项目',
        meta: 'FastAPI · React · Docker',
        icon: 'database',
        title: 'Oceanus · AI-Native Data Platform',
        description: '可本地部署的受治理自然语言问数与 AI 分析平台，将多源自然语言分析落到可复核、带权限审计的数据查询流程上。',
        highlights: [
          '面向 PostgreSQL、MySQL 与 Doris 的统一只读查询网关，内置 SQLGlot AST 安全校验、默认拒绝权限控制与查询审计',
          '接入 DataHub 元数据与血缘检索，支持确定性指标口径编译、维度贡献拆解与受限 Agent 多轮问数下钻',
          '实现团队与个人记忆隔离、技能包路由及覆盖单测、安全与浏览器回归的本地工程验收链路',
        ],
        tech: ['Python', 'FastAPI', 'React', 'SQLGlot', 'DataHub', 'Doris'],
        cta: '查看 GitHub 仓库',
        href: 'https://github.com/iamoceans/ai-native-data-platform',
        repoUrl: 'https://github.com/iamoceans/ai-native-data-platform',
        repoLabel: 'iamoceans/ai-native-data-platform',
      },
      {
        category: '浏览器插件',
        meta: 'Chrome / Edge · v1.0.4',
        icon: 'gauge',
        title: 'Gemini Quota HUD',
        description: '在 Gemini Web 界面右下角叠加轻量可拖动悬浮条，实时显示 5 小时滚动窗口剩余额度、每周配额与重置倒计时。',
        highlights: [
          '复用当前 Gemini 登录态，无需手动配置 Cookie 或 API Key，不向任何第三方服务器发送数据',
          '实时展示 5 小时短周期与 7 天每周额度及秒级倒计时，对话生成结束后自动刷新，支持多账号分账户缓存',
          'Shadow DOM 样式隔离并自适应明暗主题，支持拖动悬浮位置、剩余/已用切换与原始响应诊断',
        ],
        tech: ['JavaScript', 'Manifest V3', 'Shadow DOM', 'Chrome Extension'],
        cta: '查看 GitHub 仓库',
        href: 'https://github.com/iamoceans/gemini-quota-hud/tree/main',
        repoUrl: 'https://github.com/iamoceans/gemini-quota-hud/tree/main',
        repoLabel: 'iamoceans/gemini-quota-hud',
      },
      {
        category: 'CLI · Agent Skill',
        meta: 'Python · yt-dlp · ffmpeg',
        icon: 'video',
        title: 'Video Downloader',
        description: '单入口下载抖音、B站、YouTube 与 X 公开视频的 Python CLI 及 Agent Skill，输出结构化 JSON 并自动校验成片。',
        highlights: [
          '抖音走移动端分享页 SSR 与播放直链，免 Cookie 探测多档流并按体积优选最优画质',
          'B站 / YouTube / X 封装 yt-dlp 与 ffmpeg 合并音视频，支持 --dry-run、清晰度上限与自有 Cookie 登录态',
          '仅依赖 Python 标准库（非抖音平台配合 yt-dlp/ffmpeg），下载后自动执行 ffprobe 与 SHA-256 校验，可选全片解码',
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
        role: 'Web V2 OAuth 认证刷新修复',
        summary: '修复默认 OAuth 提供方的令牌定时刷新逻辑并补充回归测试，解决刷新失败导致的重复登录问题；PR #13380 已随 2.0.0 正式版发布，PR #15403 已回移至 1.3 维护分支。',
        links: [
          { label: 'PR #13380', href: 'https://github.com/apache/gravitino/pull/13380' },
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
        summary: '在并发长任务场景下发现并报告 P1 级跨会话消息错投（Issue #33360）：通过生产日志证实 gateway 记录的入站与响应 chat_id 均正确，排除上游路由假设并将范围收敛至下游发送层；维护者据此确认共享 Baileys Socket 并发竞态（明确回复根因“正处于日志所指的 gateway 下游”），并通过 FIFO 串行发送队列合入修复（PR #54062）。',
        links: [
          { label: 'Issue #33360', href: 'https://github.com/NousResearch/hermes-agent/issues/33360' },
          { label: 'Fix PR #54062', href: 'https://github.com/NousResearch/hermes-agent/pull/54062' },
        ],
      },
    ],
    nowFocus: [
      '深耕 AI-Native 数据研发工具链与受控 Agent 巡检、问数工作流',
      '持续打磨个人项目 Oceanus 的多源查询体验、演示脚本与端到端验收',
      '持续参与 Apache Gravitino 与 Apache Doris 开源生态，在飞书知识库沉淀工程复盘',
    ],
    wikiCard: {
      eyebrow: 'KNOWLEDGE BASE',
      title: '飞书知识库',
      description: '持续整理大数据平台架构、实时数仓调优、工程实践与 AI 编程笔记，方便随时复盘与分享。',
      href: SHARED_WIKI_URL,
      cta: '打开知识库',
    },
  },
  en: {
    meta: {
      htmlLang: 'en',
      ogLocale: 'en_US',
      title: 'Ocean · Data × AI Engineer',
      description: "Ocean's portfolio: large-scale lakehouse platforms, real-time data pipelines, AI-Native data tooling, Oceanus, and Apache open-source contributions.",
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
        { id: 'works', label: 'Open-Source Projects', meta: '02' },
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
        lead: 'Spanning big-data platform engineering, real-time observability, and AI-Native developer tooling.',
        listAriaSuffix: ' technologies',
      },
      experience: {
        eyebrow: 'EXPERIENCE / 01',
        title: 'Selected Engineering Impact',
        lead: 'Highlights from global consumer-app data & AI workflows and greenfield 15PB+ enterprise lakehouse delivery.',
        countLabel: (count) => `${count} ${count === 1 ? 'Track' : 'Tracks'}`,
        metricsAria: 'Key outcomes',
        techAria: 'Technologies used',
      },
      works: {
        eyebrow: 'WORKS / 02',
        title: 'Open-Source Projects',
        lead: 'Independently designed and maintained AI-Native analytics platform and developer productivity tools.',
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
        lead: 'Publicly verifiable pull requests, code reviews, and root-cause investigations across data and agent ecosystems.',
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
      bio: "I'm Ocean, a data engineer based in Singapore. I've helped build a 15PB enterprise lakehouse and currently lead data engineering and analytics delivery for global consumer apps. I'm exploring how AI agents can safely query data, diagnose production failures, and support engineering workflows, while building Oceanus and contributing to Apache Gravitino and Apache Doris.",
      coverImage: SHARED_COVER,
      avatarImage: SHARED_AVATAR,
    },
    contacts: [
      {
        name: 'Email',
        icon: 'mail',
        href: 'mailto:northoceanus@gmail.com',
        value: 'northoceanus@gmail.com',
        hint: 'Email',
      },
      {
        name: 'GitHub',
        icon: 'github',
        href: 'https://github.com/iamoceans',
        value: '@iamoceans',
        hint: 'Profile',
      },
      {
        name: 'LinkedIn',
        icon: 'linkedin',
        href: 'https://www.linkedin.com/in/xiang-li-29b9151a4/',
        value: 'Xiang Li',
        hint: 'Resume',
      },
    ],
    skillGroups: [
      {
        title: 'Big Data & Lakehouse',
        scope: 'PB-scale lakehouse architecture, layered warehouse modeling, and batch query engine optimization.',
        items: ['Spark', 'Flink', 'Hudi', 'Doris', 'Hadoop', 'PostgreSQL'],
      },
      {
        title: 'Real-Time & Observability',
        scope: 'Real-time streaming pipelines, cross-line monitoring and alerting, metric governance, and data quality.',
        items: ['Kafka', 'Flink CDC', 'Prometheus', 'Grafana', 'OneData', 'DataHub'],
      },
      {
        title: 'AI × Data & Agents',
        scope: 'Bringing Text2SQL, semantic layers, and operational agents into governed, verifiable data workflows.',
        items: ['Text2SQL', 'AI Agents', 'MCP', 'RAG', 'SQLGlot', 'Harness'],
      },
      {
        title: 'Full-Stack & Tooling',
        scope: 'Packaging recurring engineering and analytics workflows into practical, ready-to-use platforms and tools.',
        items: ['Python', 'FastAPI', 'TypeScript', 'React', 'Astro'],
      },
    ],
    experiences: [
      {
        category: 'Consumer Apps · Data & AI Engineering',
        title: 'AI-Native Data Workflows & Real-Time Observability',
        summary: 'Lead data engineering and analytics delivery for global consumer apps across growth, monetization metric governance, performance tuning, and AI-assisted development.',
        metrics: ['10× Core Job Speedup', '-60.8% Daily Runtime', 'Cross-Line Streaming Monitor'],
        highlights: [
          'Built a batch SQL diagnosis and equivalence-rewrite pipeline for 1,000+ scheduled jobs, screening 500+ reports and shipping high-priority rewrites to production—cutting a core daily job from 100 min to 10 min and reducing total daily runtime by 60.8% over a full observation window',
          'Built cross-line Kafka / Flink / Doris monitoring combining consumer lag, checkpoints, and sink writes to catch missing expected jobs and stalled checkpoints',
          'Built a shared CLI toolchain for engineers and agents, shipped proactive failure/delay triage agents, and piloted a governed self-service analytics assistant',
        ],
        tech: ['Spark', 'Flink', 'Kafka', 'Doris', 'Prometheus', 'AI Agents'],
      },
      {
        category: 'Enterprise Data Platform · Lakehouse',
        title: '15PB+ Lakehouse Platform & Performance Tuning',
        summary: 'Guided 6+ engineers as technical lead on a 0-to-1 enterprise lakehouse platform, unifying real-time and batch analytics with standardized metric governance.',
        metrics: ['15PB+ Lakehouse', '24× / 103× Spark Speedup', '-40%+ Storage Cost'],
        highlights: [
          'Built a 15PB+ lakehouse foundation on Spark, Hudi, Doris, and Flink CDC supporting 500+ standardized jobs while cutting storage cost by 40%+',
          'Eliminated skew and execution-plan bottlenecks to accelerate core batch jobs by 24× (4h → 10min) and 103× (12h → 7min) with 50% smaller resource footprints',
          'Delivered Flink CDC + Doris real-time analytics (<2s query latency), redesigned a four-layer warehouse model, and standardized 20+ core business metrics',
        ],
        tech: ['Spark', 'Hudi', 'Doris', 'Flink CDC', 'Lakehouse', 'OneData'],
      },
    ],
    works: [
      {
        category: 'Personal Project',
        meta: 'FastAPI · React · Docker',
        icon: 'database',
        title: 'Oceanus · AI-Native Data Platform',
        description: 'A locally deployable, governed Text2SQL and AI analytics platform that turns natural-language questions into auditable, verifiable data queries.',
        highlights: [
          'Unified read-only query gateway for PostgreSQL, MySQL, and Doris with SQLGlot AST guardrails, deny-by-default access control, and full audit logging',
          'Integrated DataHub catalog and lineage search with versioned metric compilation, driver decomposition, and constrained multi-turn agent drill-downs',
          'Supports isolated team/private memory, skill routing, and automated unit, security, and browser regression verification',
        ],
        tech: ['Python', 'FastAPI', 'React', 'SQLGlot', 'DataHub', 'Doris'],
        cta: 'View on GitHub',
        href: 'https://github.com/iamoceans/ai-native-data-platform',
        repoUrl: 'https://github.com/iamoceans/ai-native-data-platform',
        repoLabel: 'iamoceans/ai-native-data-platform',
      },
      {
        category: 'Browser Extension',
        meta: 'Chrome / Edge · v1.0.4',
        icon: 'gauge',
        title: 'Gemini Quota HUD',
        description: 'A lightweight draggable overlay for Gemini Web that tracks your remaining 5-hour rolling quota, weekly usage limit, and live reset countdowns.',
        highlights: [
          'Uses your existing same-origin Gemini session—no manual cookie setup or API keys required, and no data sent to third-party servers',
          'Displays 5-hour and 7-day quotas with per-second countdowns, auto-refreshes after responses, and caches per account',
          'Shadow DOM style isolation with adaptive light/dark themes, draggable positioning, remaining/used toggle, and raw response diagnostics',
        ],
        tech: ['JavaScript', 'Manifest V3', 'Shadow DOM', 'Chrome Extension'],
        cta: 'View on GitHub',
        href: 'https://github.com/iamoceans/gemini-quota-hud/tree/main',
        repoUrl: 'https://github.com/iamoceans/gemini-quota-hud/tree/main',
        repoLabel: 'iamoceans/gemini-quota-hud',
      },
      {
        category: 'CLI · Agent Skill',
        meta: 'Python · yt-dlp · ffmpeg',
        icon: 'video',
        title: 'Video Downloader',
        description: 'A unified Python CLI and Agent Skill for downloading public videos from Douyin, Bilibili, YouTube, and X with structured JSON output and media verification.',
        highlights: [
          'Cookie-free Douyin extraction via mobile share-page SSR and direct play endpoints, probing multiple ratios to select the largest stream',
          'Wraps yt-dlp and ffmpeg for Bilibili, YouTube, and X with --dry-run format listing, resolution caps, and optional user browser cookies',
          'Uses Python standard library only (plus yt-dlp/ffmpeg for non-Douyin sites), running ffprobe and SHA-256 checks with optional full-decode verification',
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
        role: 'Web V2 OAuth Token Refresh Fix',
        summary: 'Fixed scheduled token refresh for the default OAuth provider and added regression tests to prevent forced re-logins. PR #13380 shipped in v2.0.0, and PR #15403 backported the fix to branch-1.3.',
        links: [
          { label: 'PR #13380', href: 'https://github.com/apache/gravitino/pull/13380' },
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
        summary: 'Reported a P1 cross-chat reply misdelivery under concurrent long-running tasks (Issue #33360). Production logs proved the gateway recorded the right chat_id for both inbound and response events, narrowing the fault downstream; maintainers confirmed a race on the shared Baileys socket ("downstream of the gateway, exactly where your logs pointed") and shipped a FIFO send-queue fix (PR #54062).',
        links: [
          { label: 'Issue #33360', href: 'https://github.com/NousResearch/hermes-agent/issues/33360' },
          { label: 'Fix PR #54062', href: 'https://github.com/NousResearch/hermes-agent/pull/54062' },
        ],
      },
    ],
    nowFocus: [
      'Deepening AI-Native data engineering toolchains and governed agent workflows for triage and analytics',
      'Iterating on Oceanus multi-source query UX, reproducible demos, and end-to-end verification',
      'Contributing to Apache Gravitino and Apache Doris while documenting lessons in a public wiki',
    ],
    wikiCard: {
      eyebrow: 'KNOWLEDGE BASE',
      title: 'Feishu Knowledge Base',
      description: 'Ongoing engineering notes in Chinese covering data platform architecture, real-time warehouse tuning, and AI-assisted development.',
      href: SHARED_WIKI_URL,
      cta: 'Open Wiki',
    },
  },
};

export function getSiteContent(lang: Locale = 'zh'): SiteContent {
  return siteContent[lang];
}
