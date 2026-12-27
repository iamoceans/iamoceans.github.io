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
  icon: 'database' | 'gauge';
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

export const profile: ProfileData = {
  name: 'Ocean',
  role: 'DATA × AI ENGINEER',
  motto: '「勇气是人类的赞歌」',
  bio: '专注 Data Engineering × Analytics × AI，拥有大型湖仓与实时数据平台架构及深度调优经验；持续探索 AI-Native 数据研发工具与 Agent 系统，同时活跃于 Apache 开源社区。',
  coverImage: '/hero-bg.webp',
  avatarImage: '/profile-picture.webp',
};

export const contacts: ContactItem[] = [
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
];

export const skillGroups: SkillGroup[] = [
  {
    title: '大数据与湖仓引擎',
    scope: '聚焦 PB 级湖仓一体架构、四层数仓建模与批处理计算引擎深度调优。',
    items: ['Spark', 'Flink', 'Hudi', 'Doris', 'Hadoop', 'PostgreSQL'],
  },
  {
    title: '实时链路与可观测性',
    scope: '覆盖高吞吐流式链路、跨业务线监控告警、指标体系治理与数据质量保障。',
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
];

export const experiences: ExperienceItem[] = [
  {
    category: '消费级产品 · 数据与 AI 研发',
    title: 'AI-Native 数据研发与实时数据体系',
    summary: '负责多款全球化消费级产品的数据工程与分析交付，覆盖核心增长、商业化变现指标治理、性能调优与 AI 研发提效。',
    metrics: ['核心日报 10× 加速', '观察窗累计耗时 -60.8%', '跨业务线实时监控'],
    highlights: [
      '推进 40+ 份报表 SQL 诊断改写与等价验证，核心日报由 100 分钟降至 10 分钟，稳定观察窗内日累计耗时下降 60.8%',
      '搭建跨业务线 Kafka / Flink / Doris 监控体系，联动消费积压、检查点与下游写入，定位静默缺数与检查点停滞异常',
      '自研面向工程师与 Agent 共用的数据研发 CLI 工具链，上线主动巡检排障 Agent，并完成受控业务自助问数助手灰度试点',
    ],
    tech: ['Spark', 'Flink', 'Kafka', 'Doris', 'Prometheus', 'AI Agents'],
  },
  {
    category: '企业级数据中台 · 湖仓架构',
    title: '15PB+ 企业湖仓平台与极限性能治理',
    summary: '担任技术负责人指导 6+ 名工程师从 0→1 落地企业级湖仓平台，打通多源实时与离线分析链路并完成指标治理。',
    metrics: ['15PB+ 湖仓落地', 'Spark 24× / 103× 加速', '存储成本 -40%+'],
    highlights: [
      '基于 Spark、Hudi、Doris 与 Flink CDC 建设 15PB+ 湖仓底座，支撑 500+ 标准化任务，存算分离与湖仓治理降本 40%+',
      '重构数据倾斜与执行计划瓶颈，核心批处理作业分别实现 24×（4h → 10min）与 103×（12h → 7min）加速，资源规格降低 50%',
      '建设 Flink CDC + Doris 实时分析链路（查询响应 <2s），重构四层数仓模型并统一 20+ 核心指标口径',
    ],
    tech: ['Spark', 'Hudi', 'Doris', 'Flink CDC', 'Lakehouse', 'OneData'],
  },
];

export const works: WorkItem[] = [
  {
    category: '个人旗舰项目',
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
      '同源复用当前 Gemini 登录态，无需 Cookie 或 API Key，不向任何第三方服务器发送数据',
      '实时展示 5 小时短周期与 7 天每周额度及秒级倒计时，对话生成结束后自动刷新，支持多账号分账户缓存',
      'Shadow DOM 样式隔离并自适应明暗主题，支持拖动悬浮位置、剩余/已用切换与原始响应诊断',
    ],
    tech: ['JavaScript', 'Manifest V3', 'Shadow DOM', 'Chrome Extension'],
    cta: '查看 GitHub 仓库',
    href: 'https://github.com/iamoceans/gemini-quota-hud/tree/main',
    repoUrl: 'https://github.com/iamoceans/gemini-quota-hud/tree/main',
    repoLabel: 'iamoceans/gemini-quota-hud',
  },
];

export const openSourceContributions: OpenSourceItem[] = [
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
    summary: '在并发长任务场景下发现并报告 P1 级跨会话消息错投（Issue #33360），通过生产日志排除错误假设并提供关键定位证据，协助维护者锁定 Socket 层并发竞态并合入修复（PR #54062）。',
    links: [
      { label: 'Issue #33360', href: 'https://github.com/NousResearch/hermes-agent/issues/33360' },
      { label: 'Fix PR #54062', href: 'https://github.com/NousResearch/hermes-agent/pull/54062' },
    ],
  },
];

export const nowFocus: string[] = [
  '深耕 AI-Native 数据研发工具链与受控 Agent 巡检、问数工作流',
  '持续打磨个人项目 Oceanus 的多源查询体验、演示脚本与端到端验收',
  '持续参与 Apache Gravitino 与 Apache Doris 开源生态，在飞书知识库沉淀工程复盘',
];

export const wikiCard: WikiCard = {
  eyebrow: 'KNOWLEDGE BASE',
  title: '飞书知识库',
  description: '持续整理大数据平台架构、实时数仓调优、工程实践与 AI 编程笔记，方便随时复盘与分享。',
  href: 'https://my.feishu.cn/wiki/Sk6awRd8xip3uQktBIscmL54nkh?fromScene=spaceOverview',
  cta: '打开知识库',
};
