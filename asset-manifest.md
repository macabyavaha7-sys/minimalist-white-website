# Asset Manifest

## 原始来源

| 类型 | 来源路径 | 规则 |
| --- | --- | --- |
| 参考录屏 | `E:/网站模板原始库/视频动效/苹果官网iphone17页面录屏.mp4` | 已复制项目副本，仅作分析 |
| 统一文字口径 | `C:/Users/Administrator/Documents/New project/灌木文字信息统一口径.md` | 已复制项目副本，只读来源 |
| 作品展示资料包 | `E:/L-One知识库/L-One知识库/灌木办公/作品展示资料包/` | 已复制项目副本 |
| 灌木作品库 Base | `E:/L-One知识库/L-One知识库/灌木办公/灌木作品库.base` | 已复制项目副本 |

## 项目素材

| ID | 素材 | 项目内路径 | 用途 | 处理 |
| --- | --- | --- | --- | --- |
| AST-001 | Apple 参考录屏 | `project-assets/reference-video/apple-iphone17-reference.mp4` | 源网站观察 | 不作为页面资源 |
| AST-002 | 灌木统一文案 | `project-assets/text/guanmu-official-copy.md` | 文案替换参考 | 不改原始来源 |
| AST-003 | 作品数据 | `public/assets/data/works.json` | 本地搜索、筛选、详情 | 项目副本 |
| AST-004 | 作品封面 | `public/assets/covers/*.webp` | Hero、卡片、详情图 | 项目副本，object-fit cover |
| AST-005 | Apple Music 排列参考录屏 | `project-assets/reference-video/apple-music-lineup-reference.mp4` | 首页作品阵列循环动效分析 | 仅作分析，不作为页面素材 |
| AST-006 | 本地作品库 20 条作品副本 | `public/assets/data/works.json` and `project-assets/works/works.json` | 作品库、搜索、筛选、分页、详情页 | 由 `scripts/sync-local-works.mjs` 从本地作品库生成 |
| AST-007 | 本地作品库 20 张封面副本 | `public/assets/covers/*.webp` and `project-assets/works/covers/*.webp` | 首页手机阵列、循环阵列、作品库卡片、详情页 | 复制自本地 `灌木作品封面`，不改原始素材 |
