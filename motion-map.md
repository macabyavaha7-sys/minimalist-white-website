# Motion Map

| ID | 动效名称 | 分类 | 页面/组件 | 触发方式 | 是否资产化 | 库路径 |
| --- | --- | --- | --- | --- | --- | --- |
| MOT-001 | Apple-style reveal | text-reveal/image-reveal | 首页所有 section | scroll | planned | `motion-library/image-reveal/apple-soft-reveal/` |
| MOT-002 | Sticky product nav blur | sticky | 子导航 | scroll | planned | `motion-library/sticky/apple-subnav-blur/` |
| MOT-003 | Feature chapter switch | filter-transition | 功能章节 | click | planned | `motion-library/filter-transition/apple-chapter-crossfade/` |
| MOT-004 | Quiet product card hover | card-hover | 作品卡 | hover | planned | `motion-library/card-hover/apple-lift-card/` |
| MOT-005 | Apple Music lineup loop | marquee | 首页作品阵列 | time hover | implemented | `motion-library/marquee/apple-music-loop/` |

## MOT-005 Apple Music lineup loop

- 参考素材：`project-assets/reference-video/apple-music-lineup-reference.mp4`
- 触发方式：自动循环，鼠标悬停暂停
- 初始状态：作品卡片横向排列在可视窗口外继续延展
- 结束状态：轨道向左移动一个复制组宽度后无缝重复
- 持续时间：38s
- easing：linear
- 属性：transform translateX
- reduced-motion：关闭动画，保留静态横向浏览
- 资产化路径：`website-reproduction-system/motion-library/marquee/apple-music-loop/`

## MOT-001 Apple-style reveal

- 触发方式：元素进入视口
- 初始状态：opacity 0，translateY 28px，scale 0.985
- 结束状态：opacity 1，translateY 0，scale 1
- 持续时间：900ms
- easing：cubic-bezier(0.16, 1, 0.3, 1)
- reduced-motion：直接显示

## MOT-002 Sticky product nav blur

- 触发方式：滚动后粘在顶部
- 状态：背景从透明到半透明 blur
- 属性：position sticky，backdrop-filter，border-bottom
- reduced-motion：无影响

## MOT-003 Feature chapter switch

- 触发方式：点击胶囊按钮
- 初始状态：旧内容 opacity 1
- 结束状态：新内容 opacity 1，旧内容移除
- 属性：opacity、transform
- duration：420ms

## MOT-004 Quiet product card hover

- 触发方式：hover/focus
- 状态：卡片上浮 6px，阴影增强，图片微缩放
- duration：260ms
