# Local Data Model

## 数据文件

| 文件 | 类型 | 用途 | 来源 |
| --- | --- | --- | --- |
| `public/assets/data/works.json` | works package | 作品、搜索、筛选、详情 | 项目副本 |
| `project-assets/text/guanmu-official-copy.md` | Markdown | 文案参考 | 统一文字口径副本 |
| `project-assets/works/works.json` | works package | 原始项目副本 | 作品展示资料包副本 |

## Item 字段

- category
- title
- platform
- account
- publish_date
- metrics.likes/favorites/shares/comments
- cover.local_path
- video.url
- source.douyin_id
- selection_reason

## 派生字段

- slug：由 `source.douyin_id` 和 category 派生。
- cleanTitle：去除部分话题标签后的展示标题。
- coverUrl：`/assets/covers/<filename>`

