# Visual System

## 色彩

- `#f5f5f7`：Apple 浅灰页面背景
- `#ffffff`：白色卡片和入口段
- `#000000`：黑底沉浸段
- `#1d1d1f`：主文字
- `#6e6e73`：次级文字
- `#0071e3`：Apple 风格蓝色 CTA
- `#86868b`：细线和辅助信息

## 字体

使用系统字体模拟 Apple 字体栈：

```css
font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif;
```

## 排版

- Hero 标题：72-120px，强视觉中心。
- Section 标题：48-80px。
- 卡片标题：24-36px。
- 正文：17-21px。
- 辅助信息：12-14px。

## 布局

- 顶部全局导航 44px。
- 产品子导航 52px sticky。
- 大 section 使用 `min-height: 100vh` 或接近 900px。
- 卡片圆角 28-36px。
- 容器最大宽度 1200-1360px。
- 黑白段落交替。

## 响应式

- 1024px 以上：横向卡片和大图布局。
- 768px：双列转单列，保持大图优先。
- 390px：导航折叠为菜单，Hero 字号降级，卡片单列。

