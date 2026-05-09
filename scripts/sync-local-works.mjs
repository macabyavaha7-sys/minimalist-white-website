import fs from "node:fs";
import path from "node:path";

const root = path.resolve("../../..");
const projectRoot = process.cwd();
const sourceWorksDir = "E:/L-One知识库/L-One知识库/灌木办公/作品库";
const sourceCoversDir = "E:/L-One知识库/L-One知识库/灌木办公/灌木作品封面";
const projectWorksDir = path.join(projectRoot, "project-assets/works");
const projectCoversDir = path.join(projectRoot, "project-assets/works/covers");
const publicCoversDir = path.join(projectRoot, "public/assets/covers");
const publicDataDir = path.join(projectRoot, "public/assets/data");
const count = 20;

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function cleanDir(dir) {
  ensureDir(dir);
  for (const entry of fs.readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (fs.statSync(full).isFile()) fs.unlinkSync(full);
  }
}

function parseFrontmatter(markdown) {
  const match = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};
  const data = {};

  for (const line of match[1].split(/\r?\n/)) {
    const pair = line.match(/^([^:#]+):\s*(.*)$/);
    if (!pair) continue;
    const key = pair[1].trim();
    let value = pair[2].trim();
    if (value.startsWith("\"") && value.endsWith("\"")) value = value.slice(1, -1);
    if (/^-?\d+(\.\d+)?$/.test(value)) value = Number(value);
    data[key] = value;
  }

  return data;
}

function inferCategory(title) {
  const rules = [
    ["咖啡", /咖啡/],
    ["甜品", /双皮奶|布丁|牛奶/],
    ["饮品", /夏日特饮|自制饮品|挂进画廊/],
    ["茶叶", /茶|泡茶|茶道|功夫茶|冷泡/],
    ["围棋", /围棋/],
    ["京剧", /京剧|戏曲/],
    ["汉服", /汉服|衣冠|婚礼服饰|云想衣裳/],
    ["书法", /书法/],
    ["皮影", /皮影/],
    ["象棋", /象棋/],
    ["唢呐", /唢呐/],
    ["古琴", /知音|肝肠断/],
    ["舞狮", /醒狮|舞狮/],
    ["非遗", /非遗|蹦迪|盛宴/],
  ];

  return rules.find(([, pattern]) => pattern.test(title))?.[0] || "文化";
}

function stripTags(title) {
  return title.replace(/#[^#]+/g, "").replace(/\s+/g, " ").trim();
}

function makeReason(category) {
  return `${category}题材来自本地灌木作品库，适合用于网站作品陈列和内容能力展示。`;
}

function normalizeWork(file) {
  const id = file.match(/^(\d+)/)?.[1];
  const markdown = fs.readFileSync(path.join(sourceWorksDir, file), "utf8");
  const meta = parseFrontmatter(markdown);
  const title = meta["标题"] || file.replace(/^\d+\s-\s/, "").replace(/\.md$/, "");
  const category = inferCategory(title);
  const coverFile = `${category}-${id}.webp`;
  const sourceCover = path.join(sourceCoversDir, `${id}.webp`);

  if (!fs.existsSync(sourceCover)) {
    throw new Error(`Missing cover for ${id}: ${sourceCover}`);
  }

  for (const targetDir of [projectCoversDir, publicCoversDir]) {
    fs.copyFileSync(sourceCover, path.join(targetDir, coverFile));
  }

  return {
    category,
    title,
    platform: meta["平台"] || "抖音",
    account: meta["账号"] || "灌木",
    publish_date: meta["发布日期"] || "",
    metrics: {
      likes: meta["点赞量"] || "0",
      likes_number: Number(meta["点赞数"] || 0),
      favorites: meta["收藏量"] || "0",
      favorites_number: Number(meta["收藏数"] || 0),
      shares: meta["分享量"] || "0",
      shares_number: Number(meta["分享数"] || 0),
      comments: meta["评论量"] || "0",
      comments_number: Number(meta["评论数"] || 0),
    },
    cover: {
      local_path: `assets/covers/${coverFile}`,
      obsidian_path: `灌木办公/灌木作品封面/${id}.webp`,
      alt: `${category}作品封面 - ${stripTags(title)}`,
    },
    video: {
      type: "external_link",
      provider: "douyin",
      url: meta["链接"] || `https://www.douyin.com/video/${id}`,
      note: "当前使用本地作品库记录的抖音公开链接。若网站需要站内直接播放，需替换为已授权的自托管视频。",
    },
    source: {
      note: `作品库/${file}`,
      douyin_id: id,
      data_updated_at: meta["数据获取日期"] || "2026-04-29",
    },
    selection_reason: makeReason(category),
  };
}

function csvCell(value) {
  return `"${String(value ?? "").replaceAll("\"", "\"\"")}"`;
}

ensureDir(projectWorksDir);
cleanDir(projectCoversDir);
cleanDir(publicCoversDir);
ensureDir(publicDataDir);

const files = fs
  .readdirSync(sourceWorksDir)
  .filter((file) => file.endsWith(".md"))
  .map((file) => ({ file, meta: parseFrontmatter(fs.readFileSync(path.join(sourceWorksDir, file), "utf8")) }))
  .sort((a, b) => Number(b.meta["点赞数"] || 0) - Number(a.meta["点赞数"] || 0))
  .slice(0, count)
  .map(({ file }) => file);

const packageData = {
  package_name: "灌木作品库本地副本",
  generated_at: new Date().toISOString(),
  source: {
    works_dir: sourceWorksDir,
    covers_dir: sourceCoversDir,
    rule: "读取本地作品库 Markdown 与本地封面，复制到当前项目独立素材目录。",
  },
  works: files.map(normalizeWork),
};

const json = `${JSON.stringify(packageData, null, 2)}\n`;
fs.writeFileSync(path.join(publicDataDir, "works.json"), json);
fs.writeFileSync(path.join(projectWorksDir, "works.json"), json);
fs.writeFileSync(
  path.join(projectWorksDir, "works.csv"),
  [
    ["作品ID", "分类", "标题", "账号", "发布日期", "点赞数", "收藏数", "分享数", "评论数", "链接"]
      .map(csvCell)
      .join(","),
    ...packageData.works.map((work) =>
      [
        work.source.douyin_id,
        work.category,
        work.title,
        work.account,
        work.publish_date,
        work.metrics.likes_number,
        work.metrics.favorites_number,
        work.metrics.shares_number,
        work.metrics.comments_number,
        work.video.url,
      ]
        .map(csvCell)
        .join(","),
    ),
  ].join("\n") + "\n",
);
fs.writeFileSync(
  path.join(projectWorksDir, "local-works-manifest.md"),
  `# Local Works Manifest

- Source works: \`${sourceWorksDir}\`
- Source covers: \`${sourceCoversDir}\`
- Synced count: ${packageData.works.length}
- Rule: source files stay read-only; this project uses copied JSON, CSV and WebP covers.

| ID | Category | Title | Cover |
| --- | --- | --- | --- |
${packageData.works
  .map((work) => `| ${work.source.douyin_id} | ${work.category} | ${stripTags(work.title)} | ${work.cover.local_path} |`)
  .join("\n")}
`,
);

console.log(`Synced ${packageData.works.length} works from local library.`);
console.log(packageData.works.map((work) => `${work.category} | ${stripTags(work.title)}`).join("\n"));
