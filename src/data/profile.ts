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
  icon: 'mail' | 'github' | 'chat' | 'book';
  href: string;
  value: string;
  hint: string;
  copy?: boolean;
}

export interface WorkItem {
  category: string;
  meta?: string;
  icon: 'gauge';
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

export interface WikiCard {
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  cta: string;
}

export const profile: ProfileData = {
  name: 'Ocean',
  role: 'DATA ENGINEER / VIBE CODING',
  motto: '「勇气是人类的赞歌」',
  bio: '多年大数据平台开发经验，专注实时数仓建设与数据管道优化；工作之外热衷探索 AI 编程，把日常想法做成顺手的效率插件与工具。',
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
];

export const works: WorkItem[] = [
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

export const skillGroups: SkillGroup[] = [
  {
    title: '数据平台与实时计算',
    scope: '专注实时数仓建模、流批一体数据管道开发，关注链路稳定性、湖仓存储与查询性能调优。',
    items: ['Hadoop', 'Spark', 'Flink', 'Doris', 'Hudi'],
  },
  {
    title: '全栈与 AI 工程实践',
    scope: '结合 Vibe Coding 与现代 Web 技术栈，把日常高频需求快速落地为开箱即用的工具与轻量服务。',
    items: ['Python', 'Node.js', 'Harness'],
  },
];

export const nowFocus: string[] = [
  '打磨实时数仓与湖仓一体链路的稳定性与查询性能',
  '探索 AI 辅助开发工作流，持续迭代实用在线小工具',
  '在飞书知识库沉淀数据工程架构与日常踩坑笔记',
];

export const wikiCard: WikiCard = {
  eyebrow: 'KNOWLEDGE BASE',
  title: '飞书知识库',
  description: '持续整理大数据平台架构、实时数仓调优、工程实践与 AI 编程笔记，方便随时复盘与分享。',
  href: 'https://my.feishu.cn/wiki/Sk6awRd8xip3uQktBIscmL54nkh?fromScene=spaceOverview',
  cta: '打开知识库',
};
