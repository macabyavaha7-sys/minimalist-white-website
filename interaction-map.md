# Interaction Map

| ID | 元素名称 | 页面 | 原站行为 | 本地复刻行为 | 路由 | 状态管理 | 本地数据 | 动效 | 响应式 | Playwright |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| INT-001 | 全局导航 | 全站 | 进入不同 Apple 栏目 | 进入 `/`、`/gallery`、`/culture`、`/specs` | 是 | 否 | 否 | hover | 是 | 是 |
| INT-002 | 移动端菜单 | 全站 | 展开导航 | 打开/关闭本地菜单并导航 | 是 | 是 | 否 | menu fade | 是 | 是 |
| INT-003 | 产品子导航 | 首页 | 粘性跳转章节 | 滚动到本页章节 | 否 | 是 | 否 | sticky blur | 是 | 是 |
| INT-004 | Hero CTA | 首页 | 查看/购买 | 跳转 `/gallery` | 是 | 否 | 否 | press | 是 | 是 |
| INT-005 | 章节胶囊 | 首页 | 切换产品功能内容 | 切换灌木作品章节 | 否 | 是 | works | opacity/slide | 是 | 是 |
| INT-006 | 横向作品卡 | 首页/作品页 | 产品卡点击 | 进入 `/work/:slug` | 是 | 否 | works | card hover | 是 | 是 |
| INT-007 | 搜索框 | 作品页 | 搜索内容 | 基于 title/category/account/selection_reason 过滤 | 否 | URL query | works | results fade | 是 | 是 |
| INT-008 | 分类筛选 | 作品页 | 筛选产品/主题 | 多条件中的 category 筛选 | 否 | URL query | works | pill active | 是 | 是 |
| INT-009 | 分页 | 作品页 | 翻页/横滑 | 基于筛选结果分页 | 否 | URL query | works | fade | 是 | 是 |
| INT-010 | 详情返回 | 详情页 | 返回产品列表 | 浏览器返回保留 query state | 是 | History | works | route fade | 是 | 是 |
| INT-011 | 外部播放链接 | 详情页 | 跳转服务 | 新窗口打开抖音链接 | 外链 | 否 | works | button | 是 | 否 |

## 禁止状态

本项目不允许 `href="#"`。不可用入口必须改为真实本地路由、真实 section scroll，或非交互元素。

