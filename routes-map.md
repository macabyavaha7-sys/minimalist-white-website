# Routes Map

| 路由 | 页面 | 数据来源 | 入口 | 是否必需 | 测试 |
| --- | --- | --- | --- | --- | --- |
| `/` | 首页 | works.json | 首页访问 | 是 | 是 |
| `/gallery` | 作品库 | works.json | 导航、Hero CTA | 是 | 是 |
| `/culture` | 灌木方法 | 静态文案 + works summary | 导航 | 是 | 是 |
| `/specs` | 能力规格 | works summary | 导航 | 是 | 是 |
| `/work/:slug` | 作品详情 | works.json | 卡片点击 | 是 | 是 |

## Query State

| 参数 | 含义 | 示例 |
| --- | --- | --- |
| `q` | 搜索词 | `/gallery?q=茶` |
| `category` | 分类 | `/gallery?category=汉服` |
| `page` | 页码 | `/gallery?page=2` |

