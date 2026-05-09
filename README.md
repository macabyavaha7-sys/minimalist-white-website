# apple灌木

参考苹果 iPhone 17 产品页录屏，建立 Apple 风格的灌木本地功能型复刻项目。

## 项目

- 编号：001
- 名称：apple灌木
- 参考素材：`project-assets/reference-video/apple-iphone17-reference.mp4`
- 风格方向：Apple product page inspired
- 本地预览地址：http://127.0.0.1:5220/
- 端口：5220
- 启动命令：`npm run dev -- --host 127.0.0.1 --port 5220 --strictPort`

## 目标

复刻参考录屏中的产品页节奏：白底入口、黑底沉浸式介绍、粘性产品导航、横向内容卡、章节胶囊切换、购买/作品卡片、技术规格式信息整理，并替换为灌木的新媒体实验室、作品库和文化内容。

## 本地功能

- 真实本地路由：`/`、`/gallery`、`/culture`、`/specs`、`/work/:slug`
- 真实本地数据：`public/assets/data/works.json`
- 搜索：作品标题、分类、账号、说明
- 筛选：作品分类
- 分页：筛选结果分页
- 详情页：每个作品有独立详情路由
- 移动端菜单：可打开、关闭、导航
- URL query state：`/gallery?q=&category=&page=`

## 素材

素材清单见 `asset-manifest.md`。本项目只使用复制到本目录的素材副本。

原始素材来源只读：

- `C:/Users/Administrator/Documents/New project/灌木文字信息统一口径.md`
- `E:/L-One知识库/L-One知识库/灌木办公/灌木作品库.base`
- `E:/L-One知识库/L-One知识库/灌木办公/作品展示资料包/`

## 测试

测试文件：`tests/run-smoke.mjs`

## 云端部署

- GitHub 仓库：`https://github.com/macabyavaha7-sys/minimalist-white-website.git`
- 部署方式：GitHub Pages + GitHub Actions
- 线上基础路径：`/minimalist-white-website/`
- 构建命令：`VITE_BASE_PATH=/minimalist-white-website/ npm run build`
- 发布产物：`dist/`
- SPA 回退：构建后自动复制 `dist/index.html` 为 `dist/404.html`
- 工作流文件：`.github/workflows/deploy-pages.yml`

本地验证 GitHub Pages 子路径：

```bash
VITE_BASE_PATH=/minimalist-white-website/ npm run build
npx vite preview --host 127.0.0.1 --port 5221 --strictPort
PREVIEW_URL=http://127.0.0.1:5221/minimalist-white-website/ npm run test:smoke
```
