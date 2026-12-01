# WYLONG Portfolio

🌐 **访问网站：[www.wylong.uno](https://www.wylong.uno)**

基于 [nuxt-ui-templates/portfolio](https://github.com/nuxt-ui-templates/portfolio) 演化而来的单页个人作品集，展示个人简介、技术栈、工作履历、项目经验、设计风格与艺术作品集，支持中英文切换和滚动驱动的交互动画。

## 技术栈

- Nuxt 4
- Nuxt UI 4 + Tailwind CSS 4
- Nuxt Content（首页 SEO 文案）
- D3（设计风格世界地图）
- nuxt-bits + Three.js（页脚 Hyperspeed 背景）
- TypeScript
- pnpm

## 本地开发

安装依赖：

```bash
pnpm install
```

启动开发服务器（默认端口 8888）：

```bash
pnpm dev
```

生产构建与代码检查：

```bash
pnpm build
pnpm lint
pnpm typecheck
```

## 内容入口

- 页面数据与中英文文案：`app/data/portfolio.ts`
- 首页 SEO 文案：`content/index.yml`
- 主题色：`app/app.config.ts`
- 图片资源：`public/`

## 部署

推送到 `main` 后由 Vercel 构建（香港区域 `hkg1`），CI 会执行 lint 与 typecheck。
