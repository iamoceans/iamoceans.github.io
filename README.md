# iamoceans.github.io

Ocean 的纯静态个人主页，基于 Astro 与 Tailwind CSS 构建，通过 GitHub Actions 自动部署到 GitHub Pages。

- 线上地址: https://iamoceans.github.io/

## 本地开发

```bash
npm install
npm run dev
```

构建纯静态产物到 `dist/`:

```bash
npm run build
npm run preview
```

## 自动部署

每次推送到 `main` 分支后，GitHub Actions 会自动执行 `npm install --no-audit --no-fund` 与 `npm run build`，并将 `dist/` 发布到 GitHub Pages。

## 版权与许可

Copyright (c) 2026 Ocean. All Rights Reserved. 详见 [LICENSE](LICENSE)。未经作者事先书面许可，禁止复制、修改、再分发或复用本仓库的代码、页面样式、文案及图片素材。
