const app = document.getElementById("app");

const rawBasePath = import.meta.env.BASE_URL || "/";
const appBasePath = rawBasePath === "/" ? "" : `/${rawBasePath.replace(/^\/+|\/+$/g, "")}`;

function withBase(path) {
  if (!path.startsWith("/")) return path;
  if (!appBasePath) return path;
  return path === "/" ? `${appBasePath}/` : `${appBasePath}${path}`;
}

function routeFromUrl(href) {
  const url = new URL(href, location.origin);
  let path = url.pathname;
  if (appBasePath && (path === appBasePath || path.startsWith(`${appBasePath}/`))) {
    path = path.slice(appBasePath.length) || "/";
  }
  return `${path}${url.search}${url.hash}`;
}

function currentRoutePath() {
  let path = location.pathname;
  if (appBasePath && (path === appBasePath || path.startsWith(`${appBasePath}/`))) {
    path = path.slice(appBasePath.length) || "/";
  }
  return path || "/";
}

function assetPath(path) {
  return withBase(path);
}

function rewriteLocalLinks() {
  document.querySelectorAll("[data-link]").forEach((link) => {
    const href = link.getAttribute("href");
    if (href?.startsWith("/")) link.setAttribute("href", withBase(href));
  });
}

let works = [];
let activeFeature = 0;
let mobileMenuOpen = false;

const navItems = [
  ["概览", "/"],
  ["作品", "/gallery"],
  ["方法", "/culture"],
  ["规格", "/specs"],
];

const trajectoryItems = [
  {
    index: "01",
    slug: "mingting-tea",
    name: "名庭茶友会",
    period: "2023.10月-12月",
    days: "90天",
    account: "名庭茶友会",
    intro: "极具饱和的每一秒.看到就是赚到.一见爱上传统文化.欢迎茶友们一起来分享茶知识",
    avatarUrl: assetPath("/assets/accounts/mingting-tea-avatar.png"),
    homeUrl: "https://v.douyin.com/QyIAbLu339I/",
    followers: "100万+",
    playCount: "5000万+",
    representativeCount: "3条",
    interactionRate: "8.7%",
    categories: ["茶叶", "咖啡", "饮品"],
  },
  {
    index: "02",
    slug: "guocui",
    name: "国粹儿",
    period: "2024.4月-6月",
    days: "90天",
    account: "国粹儿",
    intro: "让文化插上科技的翅膀.与过去对话.与现在结合",
    avatarUrl: assetPath("/assets/accounts/guocui-avatar.png"),
    homeUrl: "https://v.douyin.com/FSuC1Ww5gxI/",
    followers: "100万+",
    playCount: "5000万+",
    representativeCount: "3条",
    interactionRate: "8.7%",
    categories: ["汉服", "围棋", "京剧", "舞狮", "古琴"],
  },
  {
    index: "03",
    slug: "silk-road",
    name: "丝路",
    period: "2024.10月-2025.2月",
    days: "120天",
    account: "丝路",
    intro: "全是细糠",
    avatarUrl: assetPath("/assets/accounts/silk-road-avatar.png"),
    homeUrl: "https://v.douyin.com/uo2qT0wBGjA/",
    followers: "待补充",
    playCount: "待补充",
    representativeCount: "待补充",
    interactionRate: "待补充",
    categories: ["象棋", "皮影", "书法"],
  },
  {
    index: "04",
    slug: "guanmu-lab",
    name: "灌木新媒体实验室",
    period: "2026",
    days: "持续生长",
    account: "灌木新媒体实验室",
    intro: "以网站复刻.内容系统和交互动效资产化为核心.持续沉淀文化内容表达方法",
    avatarUrl: assetPath("/assets/accounts/guanmu-lab-avatar.png"),
    homeUrl: "",
    followers: "待补充",
    playCount: "待补充",
    representativeCount: "待补充",
    interactionRate: "待补充",
    categories: [],
  },
];

const featureCopy = [
  {
    label: "影像叙事",
    title: "把传统文化压缩成可以被看懂、记住、转发的短片。",
    body: "从选题、脚本、镜头到封面，灌木把复杂文化内容拆成清晰的观看路径。",
  },
  {
    label: "作品系统",
    title: "每条作品都能进入索引、筛选、详情和数据复盘。",
    body: "本地作品库记录分类、账号、播放入口和互动数据，适合持续扩展成完整档案。",
  },
  {
    label: "传播反馈",
    title: "用点赞、收藏、转发和评论判断内容是否真正进入公共语境。",
    body: "数据不是装饰，而是下一次选题和表达方式的反馈入口。",
  },
];

function normalizeWork(work) {
  const id = work.source?.douyin_id || work.title;
  const slug = `${work.category}-${id}`.toLowerCase().replace(/\s+/g, "-");
  const filename = work.cover?.local_path?.split("/").pop();
  return {
    ...work,
    id,
    slug,
    cleanTitle: work.title.replace(/#[^#]+/g, "").replace(/\s+/g, " ").trim(),
    coverUrl: assetPath(`/assets/covers/${filename}`),
  };
}

function formatNumber(value) {
  if (!value) return "0";
  if (value >= 10000) {
    const unitValue = value / 10000;
    return `${Number.isInteger(unitValue) ? unitValue : unitValue.toFixed(1)}万`;
  }
  return String(value);
}

function summary() {
  return works.reduce(
    (acc, item) => {
      acc.likes += item.metrics?.likes_number || 0;
      acc.favorites += item.metrics?.favorites_number || 0;
      acc.shares += item.metrics?.shares_number || 0;
      acc.comments += item.metrics?.comments_number || 0;
      acc.categories.add(item.category);
      return acc;
    },
    { likes: 0, favorites: 0, shares: 0, comments: 0, categories: new Set() },
  );
}

function teamWorks(team) {
  if (!team) return [];
  const matched = team.categories.length
    ? works.filter((item) => team.categories.includes(item.category))
    : works;
  return matched.length ? matched : works.slice(0, 4);
}

function teamStats(team) {
  const items = teamWorks(team);
  const sum = (field) => items.reduce((total, item) => total + (item.metrics?.[field] || 0), 0);
  return {
    count: items.length,
    likes: sum("likes_number"),
    favorites: sum("favorites_number"),
    shares: sum("shares_number"),
    comments: sum("comments_number"),
  };
}

function teamCover(team) {
  return teamWorks(team)[0]?.coverUrl || works[0]?.coverUrl || "";
}

function findTeam(slug) {
  return trajectoryItems.find((item) => item.slug === slug);
}

function go(path) {
  history.pushState({}, "", withBase(path));
  render();
  const hash = path.includes("#") ? path.split("#")[1] : "";
  if (hash) {
    requestAnimationFrame(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
    });
    return;
  }
  window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function displayText(value) {
  return String(value ?? "")
    .replace(/[，、。；：！？!?,;:\/\\]/g, ".")
    .replace(/[（）()【】《》“”‘’"']/g, "")
    .replace(/\s*\.\s*/g, ".")
    .replace(/\.{2,}/g, ".")
    .replace(/^\.+|\.+$/g, "");
}

function compactPeriod(value) {
  return displayText(value).replace(/月/g, "");
}

function shortLineupTitle(value, maxLength = 16) {
  const clean = displayText(value);
  const firstSegment = clean.split(".").find(Boolean) || clean;
  return firstSegment.length > maxLength ? firstSegment.slice(0, maxLength) : firstSegment;
}

function repeatItems(items, count = 3) {
  return Array.from({ length: count }, () => items).flat();
}

function shell(content, theme = "light") {
  const activePath = currentRoutePath();
  return `
    <header class="global-nav ${theme === "dark" ? "global-nav-dark" : ""}">
      <a class="brand-link" href="/" data-link aria-label="apple灌木首页">
        <span class="brand-mark">G</span>
        <span>灌木新媒体实验室</span>
      </a>
      <nav class="desktop-nav" aria-label="主导航">
        ${navItems
          .map(([label, href]) => `<a href="${href}" data-link class="${activePath === href ? "is-active" : ""}">${label}</a>`)
          .join("")}
      </nav>
      <button class="menu-toggle" type="button" aria-label="打开菜单" aria-expanded="${mobileMenuOpen}">
        <span></span><span></span>
      </button>
    </header>
    <div class="mobile-panel ${mobileMenuOpen ? "is-open" : ""}">
      ${navItems.map(([label, href]) => `<a href="${href}" data-link>${label}</a>`).join("")}
    </div>
    ${content}
  `;
}

function productSubnav() {
  return `
    <div class="product-subnav">
      <a href="/" data-link class="product-name">灌木新媒体实验室</a>
      <div class="product-actions">
        <button type="button" data-scroll-target="highlights">亮点</button>
        <button type="button" data-scroll-target="works">作品</button>
        <button type="button" data-scroll-target="buy">进入作品库</button>
      </div>
    </div>
  `;
}

function bioMaskScene() {
  return `
    <div class="bio-mask-scene" data-bio-mask aria-label="灌木数字遮罩动效">
      <div class="bio-field-glow"></div>
      <div class="bio-particles" data-bio-particles aria-hidden="true"></div>
      <div class="shrub-crown" data-bio-surface>
        <img
          class="bio-art-layer bio-natural-layer"
          src="${assetPath("/assets/hero/guanmu-rock-natural-cutout.png")}"
          alt="夜晚灯光中的悬浮灌木岩石"
          draggable="false"
        />
        <img
          class="bio-art-layer bio-binary-image"
          src="${assetPath("/assets/hero/guanmu-rock-binary-cutout.png")}"
          alt=""
          aria-hidden="true"
          draggable="false"
        />
      </div>
      <div class="bio-scan-ring" data-bio-ring aria-hidden="true"></div>
    </div>
  `;
}

function lineupMarquee(items) {
  const selected = repeatItems(items, 3);
  return `
    <div class="lineup-loop" aria-label="循环作品阵列">
      <div class="lineup-track">
        ${selected
          .map((item) => {
            const title = displayText(item.cleanTitle);
            const shortTitle = shortLineupTitle(item.cleanTitle);
            const likes = item.metrics?.likes || formatNumber(item.metrics?.likes_number);
            const favorites = item.metrics?.favorites || formatNumber(item.metrics?.favorites_number);
            const shares = item.metrics?.shares || formatNumber(item.metrics?.shares_number);
            return `
              <a class="lineup-card" href="/work/${item.slug}" data-link>
                <div class="lineup-visual">
                  <img src="${item.coverUrl}" alt="${item.cover?.alt || item.cleanTitle}" />
                  <div class="lineup-card-overlay">
                    <p class="lineup-card-title">${shortTitle}</p>
                    <span class="lineup-card-likes">${likes} 点赞</span>
                  </div>
                </div>
                <div class="lineup-data-card" aria-hidden="true">
                  <strong>${title}</strong>
                  <div class="lineup-data-row">
                    <span><b>${likes}</b><small>点赞</small></span>
                    <span><b>${favorites}</b><small>收藏</small></span>
                    <span><b>${shares}</b><small>转发</small></span>
                  </div>
                </div>
              </a>
            `;
          })
          .join("")}
      </div>
    </div>
  `;
}

function trajectorySection() {
  return `
    <section class="trajectory-section reveal" id="trajectory">
      <div class="trajectory-head">
        <p>TEAM TRAJECTORY</p>
        <h2 class="single-line-title">团队历程</h2>
      </div>
      <div class="trajectory-grid">
        ${trajectoryItems
          .map((team) => {
            const stats = teamStats(team);
            const cover = teamCover(team);
            return `
              <a class="trajectory-card" href="/trajectory/${team.slug}" data-link>
                <div class="trajectory-idle">
                  <span>${team.index}</span>
                  <strong>${team.name}</strong>
                  <small>${team.period}</small>
                </div>
                <div class="trajectory-live">
                  <img src="${cover}" alt="${team.name} 代表作品封面" />
                  <div class="trajectory-avatar">${team.name.slice(0, 1)}</div>
                  <strong>${team.name}</strong>
                  <small>${team.period}</small>
                  <div class="trajectory-card-stats">
                    <span><b>${team.playCount}</b><small>总播放</small></span>
                    <span><b>${team.days}</b><small>起号周期</small></span>
                    <span><b>${stats.count}条</b><small>内容数量</small></span>
                  </div>
                </div>
              </a>
            `;
          })
          .join("")}
      </div>
    </section>
  `;
}

function renderHome() {
  return shell(`
    <main>
      <section class="hero-section reveal">
        <h1 class="single-line-title hero-title">灌木为文化内容而生</h1>
        <div class="hero-actions">
          <a class="blue-button" href="/gallery" data-link>查看作品库</a>
          <a class="text-button" href="/culture" data-link>了解方法</a>
        </div>
        ${bioMaskScene()}
      </section>

      <section class="lineup-section reveal" id="works">
        <div class="section-head">
          <h2 class="single-line-title">探索每一种文化题材</h2>
          <a href="/gallery" data-link>浏览全部作品</a>
        </div>
        ${lineupMarquee(works.slice(0, 12))}
      </section>

      ${trajectorySection()}

      <section class="buy-section reveal" id="buy">
        <h2 class="single-line-title">在 Apple 式页面节奏里.进入灌木自己的内容</h2>
        <div class="buy-grid">
          <a href="/gallery" data-link><strong>作品库</strong><span>搜索.筛选.分页和详情页</span></a>
          <a href="/culture" data-link><strong>方法</strong><span>低解释密度的文化内容工作法</span></a>
          <a href="/specs" data-link><strong>规格</strong><span>账号.作品.互动和素材状态</span></a>
        </div>
      </section>
    </main>
  `);
}

function galleryState() {
  const params = new URLSearchParams(location.search);
  return {
    q: params.get("q") || "",
    category: params.get("category") || "全部",
    page: Math.max(1, Number(params.get("page") || 1)),
  };
}

function filteredWorks(state) {
  const q = state.q.trim().toLowerCase();
  return works.filter((item) => {
    const haystack = [item.cleanTitle, item.category, item.account, item.selection_reason].join(" ").toLowerCase();
    const matchQ = !q || haystack.includes(q);
    const matchCategory = state.category === "全部" || item.category === state.category;
    return matchQ && matchCategory;
  });
}

function setGalleryState(next) {
  const state = { ...galleryState(), ...next };
  const params = new URLSearchParams();
  if (state.q) params.set("q", state.q);
  if (state.category && state.category !== "全部") params.set("category", state.category);
  if (state.page > 1) params.set("page", String(state.page));
  history.pushState({}, "", withBase(`/gallery${params.toString() ? `?${params}` : ""}`));
  render();
}

function renderGallery() {
  const state = galleryState();
  const categories = ["全部", ...new Set(works.map((item) => item.category))];
  const results = filteredWorks(state);
  const pageSize = 6;
  const totalPages = Math.max(1, Math.ceil(results.length / pageSize));
  const page = Math.min(state.page, totalPages);
  const visible = results.slice((page - 1) * pageSize, page * pageSize);

  return shell(`
    <main class="page page-gallery">
      <section class="page-hero reveal">
        <p class="eyebrow">Gallery</p>
        <h1 class="single-line-title">灌木作品库</h1>
        <p>搜索.筛选.分页和详情页都在本地运行.这里不是摆设列表</p>
      </section>

      <section class="gallery-tools reveal" aria-label="作品筛选">
        <label class="search-box">
          <span>搜索</span>
          <input type="search" value="${escapeHtml(state.q)}" placeholder="搜索作品.分类或账号" data-search-input />
        </label>
        <div class="filter-pills" aria-label="分类筛选">
          ${categories
            .map(
              (category) => `
                <button type="button" class="${category === state.category ? "is-active" : ""}" data-category="${category}">
                  ${category}
                </button>
              `,
            )
            .join("")}
        </div>
        <button class="clear-button" type="button" data-clear-filters>清空筛选</button>
      </section>

      <section class="results-meta">
        <span>${results.length} 个结果</span>
        <span>第 ${page} 页.共 ${totalPages} 页</span>
      </section>

      <section class="work-grid reveal" aria-live="polite">
        ${
          visible.length
            ? visible
                .map(
                  (item) => `
                    <a class="work-card" href="/work/${item.slug}" data-link>
                      <img src="${item.coverUrl}" alt="${item.cover?.alt || item.cleanTitle}" />
                      <div class="work-card-copy">
                        <span>${displayText(item.category)}.${displayText(item.account)}</span>
                        <h2>${displayText(item.cleanTitle)}</h2>
                        <p>${displayText(item.selection_reason)}</p>
                        <div class="work-card-stats" aria-label="作品互动数据">
                          <span><strong>${item.metrics.likes}</strong><small>点赞</small></span>
                          <span><strong>${item.metrics.favorites}</strong><small>收藏</small></span>
                          <span><strong>${item.metrics.shares}</strong><small>转发</small></span>
                        </div>
                      </div>
                    </a>
                  `,
                )
                .join("")
            : `<div class="empty-state"><h2>没有匹配结果</h2><p>换一个关键词.或清空筛选</p></div>`
        }
      </section>

      <nav class="pagination" aria-label="分页">
        <button type="button" data-page="${Math.max(1, page - 1)}" ${page === 1 ? "disabled" : ""}>上一页</button>
        <button type="button" data-page="${Math.min(totalPages, page + 1)}" ${page === totalPages ? "disabled" : ""}>下一页</button>
      </nav>
    </main>
  `);
}

function renderWorkDetail(slug) {
  const item = works.find((work) => work.slug === slug);
  if (!item) {
    return shell(`
      <main class="page detail-page">
        <section class="empty-state">
          <h1>没有找到这个作品</h1>
          <a class="blue-button" href="/gallery" data-link>返回作品库</a>
        </section>
      </main>
    `, "dark");
  }

  return shell(`
    <main class="detail-page">
      <section class="detail-hero">
        <div class="detail-copy reveal">
          <a class="back-link" href="/gallery${location.search || ""}" data-link>返回作品库</a>
          <p class="eyebrow">${displayText(item.category)}.${displayText(item.account)}</p>
          <h1>${displayText(item.cleanTitle)}</h1>
          <p>${displayText(item.selection_reason)}</p>
          <div class="detail-actions">
            <a class="blue-button" href="${item.video.url}" target="_blank" rel="noreferrer">打开播放页</a>
            <a class="text-button light" href="/specs" data-link>查看数据规格</a>
          </div>
        </div>
        <div class="detail-phone reveal">
          <img src="${item.coverUrl}" alt="${item.cover?.alt || item.cleanTitle}" />
        </div>
      </section>
      <section class="detail-stats reveal">
        <div><strong>${item.metrics.likes}</strong><span>点赞</span></div>
        <div><strong>${item.metrics.favorites}</strong><span>收藏</span></div>
        <div><strong>${item.metrics.shares}</strong><span>转发</span></div>
        <div><strong>${item.metrics.comments}</strong><span>评论</span></div>
      </section>
    </main>
  `, "dark");
}

function renderTrajectoryAccount(slug) {
  const team = findTeam(slug);
  if (!team) return renderNotFound();
  const items = teamWorks(team);
  const stats = teamStats(team);
  const visibleItems = items.slice(0, 8);

  return shell(`
    <main class="trajectory-page trajectory-account-page">
      <section class="account-profile-shell reveal">
        <a class="back-link" href="/#trajectory" data-link>返回团队历程</a>
        <div class="account-profile-title">
          <h1>团队历程</h1>
          <span>/ TEAM MILESTONES</span>
          <p>账号档案 / ACCOUNT PROFILE</p>
        </div>
        <div class="account-profile-board">
          <nav class="account-tabs" aria-label="账号切换">
            ${trajectoryItems
              .map(
                (item) => `
                  <a class="${item.slug === team.slug ? "is-active" : ""}" href="/trajectory/${item.slug}" data-link>
                    ${item.name}
                  </a>
                `,
              )
              .join("")}
          </nav>
          <div class="account-profile-layout">
            <aside class="account-sidebar">
              <h2>${team.name}</h2>
              <img class="account-avatar-img" src="${team.avatarUrl}" alt="${team.name} 账号头像" />
              <p>${displayText(team.intro)}</p>
              <span class="account-divider"></span>
              <div class="account-data-grid" aria-label="${team.name}账号数据">
                <div><span>周期</span><strong>${compactPeriod(team.period)}</strong></div>
                <div><span>内容数</span><strong>${stats.count}条</strong></div>
                <div><span>播放量</span><strong>${team.playCount}</strong></div>
                <div><span>粉丝增长</span><strong>${team.followers}</strong></div>
                <div><span>爆款作品</span><strong>${team.representativeCount}</strong></div>
                <div><span>互动率</span><strong>${team.interactionRate}</strong></div>
              </div>
              <small>* 数据统计周期：${team.period}</small>
              ${team.homeUrl ? `<a class="account-home-link" href="${team.homeUrl}" target="_blank" rel="noreferrer">打开账号主页</a>` : ""}
            </aside>
            <section class="account-work-panel">
              <div class="account-work-head">
                <div>
                  <h2>阶段案例</h2>
                  <span>/ 代表作品</span>
                </div>
                <a href="/gallery" data-link>全部作品 →</a>
              </div>
              <div class="account-work-grid">
                ${visibleItems
                  .map(
                    (item) => `
                      <a class="account-work-card" href="/trajectory/${team.slug}/work/${item.slug}" data-link>
                        <img src="${item.coverUrl}" alt="${item.cover?.alt || item.cleanTitle}" />
                        <span class="account-play-count">▷ ${item.metrics.likes}</span>
                        <strong>${shortLineupTitle(item.cleanTitle, 12)}</strong>
                        <small>${(item.publish_date || "").slice(0, 10).replace(/-/g, ".")}</small>
                      </a>
                    `,
                  )
                  .join("")}
              </div>
            </section>
          </div>
        </div>
      </section>
    </main>
  `);
}

function renderTrajectoryWork(teamSlug, workSlug) {
  const team = findTeam(teamSlug);
  const item = works.find((work) => work.slug === workSlug);
  if (!team || !item) return renderNotFound();

  return shell(`
    <main class="trajectory-page">
      <section class="trajectory-player reveal">
        <a class="back-link" href="/trajectory/${team.slug}" data-link>返回${team.name}</a>
        <div class="trajectory-phone">
          <img src="${item.coverUrl}" alt="${item.cover?.alt || item.cleanTitle}" />
        </div>
        <aside class="trajectory-work-info">
          <p class="eyebrow">WORK DATA</p>
          <h1>${displayText(item.cleanTitle)}</h1>
          <p>${displayText(item.selection_reason)}</p>
          <div class="trajectory-work-table">
            <div><span>所属账号</span><strong>${team.name}</strong></div>
            <div><span>话题标签</span><strong>${displayText(item.category)}</strong></div>
            <div><span>作品时长</span><strong>待补充</strong></div>
            <div><span>发布日期</span><strong>${item.publish_date || "待补充"}</strong></div>
            <div><span>点赞</span><strong>${item.metrics.likes}</strong></div>
            <div><span>收藏</span><strong>${item.metrics.favorites}</strong></div>
            <div><span>转发</span><strong>${item.metrics.shares}</strong></div>
            <div><span>评论</span><strong>${item.metrics.comments}</strong></div>
          </div>
          <a class="blue-button" href="${item.video.url}" target="_blank" rel="noreferrer">打开原始播放链接</a>
        </aside>
      </section>
    </main>
  `, "dark");
}

function renderCulture() {
  return shell(`
    <main class="page">
      <section class="page-hero reveal">
        <p class="eyebrow">Culture</p>
        <h1 class="single-line-title">不是复古.是重新组织观看方式</h1>
        <p>灌木把传统文化题材拆成可观看.可理解.可传播的影像结构</p>
      </section>
      <section class="method-grid reveal">
        <article><span>01</span><h2>慢观察</h2><p>先进入现场.再决定镜头.把观看时间留给动作.器物和环境本身</p></article>
        <article><span>02</span><h2>低解释</h2><p>不把信息塞满画面.用少量文字提供判断入口.让影像承担主要表达</p></article>
        <article><span>03</span><h2>可传播</h2><p>让传统题材进入短视频.图文.展陈和网页.不牺牲质感.也不拒绝流动</p></article>
      </section>
    </main>
  `);
}

function renderSpecs() {
  const stats = summary();
  return shell(`
    <main class="page specs-page">
      <section class="page-hero reveal">
        <p class="eyebrow">Specs</p>
        <h1 class="single-line-title">灌木内容系统规格</h1>
        <p>用产品规格页的方式.整理作品数量.账号.分类和互动数据</p>
      </section>
      <section class="spec-table reveal">
        <div><span>精选作品</span><strong>${works.length}</strong></div>
        <div><span>内容分类</span><strong>${stats.categories.size}</strong></div>
        <div><span>总点赞</span><strong>${formatNumber(stats.likes)}</strong></div>
        <div><span>总收藏</span><strong>${formatNumber(stats.favorites)}</strong></div>
        <div><span>总转发</span><strong>${formatNumber(stats.shares)}</strong></div>
        <div><span>总评论</span><strong>${formatNumber(stats.comments)}</strong></div>
      </section>
    </main>
  `);
}

function renderNotFound() {
  return shell(`
    <main class="page">
      <section class="empty-state">
        <h1>页面不存在</h1>
        <a class="blue-button" href="/" data-link>返回首页</a>
      </section>
    </main>
  `);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char];
  });
}

function render() {
  const path = currentRoutePath();
  mobileMenuOpen = false;

  if (path === "/") app.innerHTML = renderHome();
  else if (path === "/gallery") app.innerHTML = renderGallery();
  else if (path === "/culture") app.innerHTML = renderCulture();
  else if (path === "/specs") app.innerHTML = renderSpecs();
  else if (path.startsWith("/trajectory/") && path.includes("/work/")) {
    const [, , teamSlug, , workSlug] = path.split("/");
    app.innerHTML = renderTrajectoryWork(decodeURIComponent(teamSlug), decodeURIComponent(workSlug));
  }
  else if (path.startsWith("/trajectory/")) app.innerHTML = renderTrajectoryAccount(decodeURIComponent(path.split("/trajectory/")[1]));
  else if (path.startsWith("/work/")) app.innerHTML = renderWorkDetail(decodeURIComponent(path.split("/work/")[1]));
  else app.innerHTML = renderNotFound();

  bindEvents();
  requestAnimationFrame(observeReveals);
}

function bindEvents() {
  rewriteLocalLinks();
  document.querySelectorAll("[data-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href");
      if (!href || href.startsWith("http")) return;
      event.preventDefault();
      go(routeFromUrl(href));
    });
  });

  document.querySelector(".menu-toggle")?.addEventListener("click", () => {
    mobileMenuOpen = !mobileMenuOpen;
    const panel = document.querySelector(".mobile-panel");
    const button = document.querySelector(".menu-toggle");
    panel?.classList.toggle("is-open", mobileMenuOpen);
    button?.setAttribute("aria-expanded", String(mobileMenuOpen));
  });

  document.querySelectorAll("[data-scroll-target]").forEach((button) => {
    button.addEventListener("click", () => {
      document.getElementById(button.dataset.scrollTarget)?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
    });
  });

  document.querySelectorAll("[data-feature]").forEach((button) => {
    button.addEventListener("click", () => {
      activeFeature = Number(button.dataset.feature);
      render();
      document.getElementById("highlights")?.scrollIntoView({ behavior: "auto", block: "start" });
    });
  });

  document.querySelector("[data-search-input]")?.addEventListener("input", (event) => {
    setGalleryState({ q: event.target.value, page: 1 });
  });

  document.querySelectorAll("[data-category]").forEach((button) => {
    button.addEventListener("click", () => setGalleryState({ category: button.dataset.category, page: 1 }));
  });

  document.querySelector("[data-clear-filters]")?.addEventListener("click", () => setGalleryState({ q: "", category: "全部", page: 1 }));

  document.querySelectorAll("[data-page]").forEach((button) => {
    button.addEventListener("click", () => setGalleryState({ page: Number(button.dataset.page) }));
  });

  initBioMaskScenes();
}

function initBioMaskScenes() {
  document.querySelectorAll("[data-bio-mask]").forEach((scene) => {
    const crown = scene.querySelector(".shrub-crown");
    const particles = scene.querySelector("[data-bio-particles]");
    const ring = scene.querySelector("[data-bio-ring]");
    if (!crown || !particles) return;

    let last = { x: 0, y: 0, time: 0 };
    let lastEmit = 0;

    const setMask = (event) => {
      const rect = crown.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const xPct = (x / rect.width) * 100;
      const yPct = (y / rect.height) * 100;
      const now = performance.now();
      const velocity = last.time
        ? Math.hypot(x - last.x, y - last.y) / Math.max(1, now - last.time)
        : 0;

      scene.classList.add("is-scanning");
      scene.style.setProperty("--mask-x", `${xPct}%`);
      scene.style.setProperty("--mask-y", `${yPct}%`);
      scene.style.setProperty("--ring-x", `${event.clientX - scene.getBoundingClientRect().left}px`);
      scene.style.setProperty("--ring-y", `${event.clientY - scene.getBoundingClientRect().top}px`);

      if (ring) ring.style.opacity = "1";
      if (now - lastEmit > 46) {
        const count = event.type === "pointerenter" ? 4 : Math.max(2, Math.min(6, Math.ceil(velocity * 8)));
        emitBinaryParticles(particles, event, scene, count);
        lastEmit = now;
      }
      last = { x, y, time: now };
    };

    crown.addEventListener("pointerenter", setMask);
    crown.addEventListener("pointermove", setMask);
    crown.addEventListener("pointerleave", () => {
      scene.classList.remove("is-scanning");
      if (ring) ring.style.opacity = "0";
      last = { x: 0, y: 0, time: 0 };
      lastEmit = 0;
    });
  });
}

function emitBinaryParticles(container, event, scene, count) {
  const rect = scene.getBoundingClientRect();
  for (let i = 0; i < count; i += 1) {
    const particle = document.createElement("span");
    particle.textContent = Math.random() > 0.5 ? "1" : "0";
    particle.style.left = `${event.clientX - rect.left + (Math.random() - 0.5) * 34}px`;
    particle.style.top = `${event.clientY - rect.top + (Math.random() - 0.5) * 20}px`;
    particle.style.setProperty("--drift", `${(Math.random() - 0.5) * 90}px`);
    particle.style.setProperty("--rise", `${70 + Math.random() * 70}px`);
    container.appendChild(particle);
    window.setTimeout(() => particle.remove(), 900);
  }
}

function observeReveals() {
  const revealItems = document.querySelectorAll(".reveal");
  if (prefersReducedMotion()) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 },
  );

  revealItems.forEach((item) => observer.observe(item));
}

async function init() {
  const response = await fetch(assetPath("/assets/data/works.json"));
  const data = await response.json();
  works = data.works.map(normalizeWork);
  render();
}

window.addEventListener("popstate", render);
init().catch((error) => {
  console.error(error);
  app.innerHTML = `<main class="page"><section class="empty-state"><h1>数据加载失败</h1><p>${escapeHtml(displayText(error.message))}</p></section></main>`;
});
