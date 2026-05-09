# Test Results

## 2026-05-07

命令：

```powershell
npm run build
$env:PREVIEW_URL='http://127.0.0.1:5220/'; npm run test:smoke
```

结果：

- Vite build：passed
- Playwright smoke：passed

覆盖：

- 首页加载
- 主导航真实路由
- 作品库搜索
- 分类筛选
- 清空筛选
- 分页
- 详情页路由
- 浏览器返回
- 移动端菜单
- 无 `href="#"`
- console error 检查
- reduced-motion
- 移动端横向溢出

## 2026-05-07 Homepage Lineup Loop Update

Commands:
```powershell
npm.cmd run build
npm.cmd run test:smoke
```

Result:
- Vite build: passed
- Playwright smoke: passed
- Mobile overflow check: `scrollWidth=390`, `innerWidth=390`

Screenshots:
- `docs/design-references/local-preview/home-lineup-loop-v3.png`
- `docs/design-references/local-preview/home-lineup-section-v2.png`
- `docs/design-references/local-preview/home-mobile-v2.png`

Note:
- PowerShell blocks `npm.ps1`, so verification uses `npm.cmd`.

## 2026-05-07 20 Works Data And Layout Fixes

Commands:
```powershell
node scripts/sync-local-works.mjs
npm.cmd run build
npm.cmd run test:smoke
```

Result:
- Synced 20 works from local library.
- Homepage lineup uses 12 works.
- Vite build: passed.
- Playwright smoke: passed.
- Gallery count: `20 个结果`.
- Pagination text: `第 1 页.共 4 页`.
- Horizontal overflow: false.

Screenshots:
- `docs/design-references/local-preview/home-fixes-20works-v2.png`
- `docs/design-references/local-preview/lineup-12works-loop-v2.png`
- `docs/design-references/local-preview/gallery-20works-v2.png`

## 2026-05-07 Gallery Hover Stats Card

Commands:
```powershell
npm.cmd run build
npm.cmd run test:smoke
```

Result:
- Vite build: passed.
- Playwright smoke: passed.
- Hover stats opacity: `1`.
- Gallery visible cards on page 1: `6`.
- Horizontal overflow: false.

Screenshot:
- `docs/design-references/local-preview/gallery-card-hover-stats.png`

## 2026-05-08 Hero Cutout Alignment Fix

Commands:
```powershell
python scripts/process-hero-cutouts.py
npm.cmd run build
npm.cmd run test:smoke
```

Result:
- Transparent project-local cutout images generated.
- Vite build: passed.
- Playwright smoke: passed.
- Binary mask state: `scanning=true`, `binaryOpacity=1`.
- Binary particles during pointer movement: `10`.
- Horizontal overflow: false.
- Natural layer uses `object-fit: contain`.

Screenshots:
- `docs/design-references/local-preview/home-night-shrub-cutout-natural-v4.png`
- `docs/design-references/local-preview/home-night-shrub-cutout-binary-v4.png`
