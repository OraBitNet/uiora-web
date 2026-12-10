import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const tools = process.env.SHOWCASE_TOOLS;
if (!tools) {
  throw new Error("缺少 SHOWCASE_TOOLS，指向临时工具目录（含 playwright-core 与 ffmpeg-static）");
}

const require = createRequire(import.meta.url);
const { chromium } = require(path.join(tools, "node_modules", "playwright-core"));
const ffmpegPath = require(path.join(tools, "node_modules", "ffmpeg-static"));

const BASE = process.env.SHOWCASE_BASE ?? "http://localhost:3000";
const OUT = path.resolve(".showcase");
const only = process.argv[2];
const shotOnly = process.env.SHOWCASE_SHOT === "1";

const CURSOR_SVG = `<svg viewBox="0 0 20 20" width="20" height="20" fill="none"><path d="M2 2 L2 16.2 L5.9 12.2 L8.4 18.2 L10.7 17.2 L8.2 11.3 L13.2 11.3 Z" fill="#111" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"/></svg>`;

/** 覆盖层左上角到鼠标实际落点的偏移：指针用箭头尖（2px），手指用圆心（半径 15px）。 */
const ANCHORS = { "__showcase-cursor": 2, "__showcase-finger": 15 };
const pointerAt = new Map();

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function run(bin, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(bin, args, { stdio: ["ignore", "ignore", "pipe"] });
    let stderr = "";
    child.stderr.on("data", (chunk) => {
      stderr += chunk;
    });
    child.on("close", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`${path.basename(bin)} failed (${code}): ${stderr.slice(-800)}`));
    });
  });
}

async function installCursor(page) {
  await page.evaluate(
    ({ svg }) => {
      const cursor = document.createElement("div");
      cursor.id = "__showcase-cursor";
      cursor.innerHTML = svg;
      document.body.appendChild(cursor);

      const finger = document.createElement("div");
      finger.id = "__showcase-finger";
      document.body.appendChild(finger);
    },
    { svg: CURSOR_SVG },
  );
}

async function place(page, id, x, y, visible = true) {
  const anchor = ANCHORS[id] ?? 0;
  pointerAt.set(id, { x, y });
  await page.evaluate(
    ({ id, x, y, visible, anchor }) => {
      const el = document.getElementById(id);
      if (!el) return;
      // 隐藏时不要播放位移过渡，否则淡出途中会扫过画面。
      el.style.transition = visible ? "" : "none";
      el.style.opacity = visible ? "1" : "0";
      if (visible) el.style.transform = `translate(${x - anchor}px, ${y - anchor}px)`;
    },
    { id, x, y, visible, anchor },
  );
}

/** 逐帧推进鼠标与覆盖层：Playwright 的 steps 是瞬时的，不会让拖拽在中途被看到。 */
async function moveTo(page, id, x, y, ms = 600, steps) {
  const from = pointerAt.get(id) ?? { x, y };
  const count = steps ?? Math.max(2, Math.round(ms / 20));
  const distance = Math.hypot(x - from.x, y - from.y);
  const total = Math.max(ms, Math.min(1200, distance * 1.2));
  for (let i = 1; i <= count; i += 1) {
    const t = i / count;
    const nx = from.x + (x - from.x) * t;
    const ny = from.y + (y - from.y) * t;
    await page.mouse.move(nx, ny);
    await place(page, id, nx, ny, true);
    await wait(Math.max(8, Math.round(total / count)));
  }
}

async function press(page, id) {
  await page.mouse.down();
  await page.evaluate((id) => {
    document.getElementById(id)?.setAttribute("data-pressed", "true");
  }, id);
}

async function release(page, id) {
  await page.mouse.up();
  await page.evaluate((id) => {
    document.getElementById(id)?.setAttribute("data-pressed", "false");
  }, id);
}

async function resetStage(page) {
  await page.evaluate(() => window.dispatchEvent(new Event("__showcase-reset")));
  await wait(700);
}

const assets = {
  "hold-to-confirm": {
    slug: "hold-to-confirm",
    width: 900,
    height: 560,
    async run(page) {
      const button = page.getByRole("button", { name: /按住撤销访问/ });
      const box = await button.boundingBox();
      if (!box) throw new Error("找不到 hold-to-confirm 按钮");
      const cx = box.x + box.width / 2;
      const cy = box.y + box.height / 2;
      // 按在文字下方，箭头的尾巴朝右下，不会压住标签。
      const pressY = box.y + box.height * 0.78;
      await wait(500);
      await moveTo(page, "__showcase-cursor", cx + 90, cy + 150, 700);
      await wait(250);
      await moveTo(page, "__showcase-cursor", cx, pressY, 450);
      await wait(250);
      await press(page, "__showcase-cursor");
      await wait(1200);
      await release(page, "__showcase-cursor");
      await wait(1200);
      await place(page, "__showcase-cursor", cx + 80, cy + 140, false);
      // 指针仍停在按钮上会留下 hover 底色，收尾前移开，保证与开场同态。
      await page.mouse.move(20, 20);
      await wait(120);
      await resetStage(page);
      await wait(400);
    },
  },

  "swipe-actions": {
    slug: "swipe-actions",
    width: 900,
    height: 560,
    async run(page) {
      const row = page.locator(".s-swipe-row").first();
      const box = await row.boundingBox();
      if (!box) throw new Error("找不到 swipe 行");
      const cy = box.y + box.height / 2;
      const startX = box.x + box.width - 120;
      const endX = startX - 150;

      await page.evaluate(() => {
        const finger = document.getElementById("__showcase-finger");
        finger.style.color = "#111";
      });
      await wait(400);
      await place(page, "__showcase-finger", startX, cy, true);
      await wait(450);
      await page.mouse.move(startX, cy);
      await page.mouse.down();
      await wait(100);
      await moveTo(page, "__showcase-finger", endX, cy, 460, 24);
      await wait(140);
      await page.mouse.up();
      await wait(750);

      // 操作层按钮的 DOM 盒比可见条宽得多，直接点可见条中心（行右侧 24px）。
      const ax = box.x + box.width - 24;
      const ay = cy;
      await moveTo(page, "__showcase-finger", ax, ay, 380, 16);
      await wait(180);
      await page.mouse.down();
      await wait(110);
      await page.mouse.up();
      await wait(1200);

      await place(page, "__showcase-finger", -100, -100, false);
      await resetStage(page);
      await wait(500);
    },
  },

  "scrub-input": {
    slug: "scrub-input",
    width: 900,
    height: 560,
    async run(page) {
      // 拖拽手柄是字段左侧的 label，不是 aria-label 所在的输入框。
      const handle = page.locator('[aria-label="Width"]').locator("xpath=../../label");
      const box = await handle.boundingBox();
      if (!box) throw new Error("找不到 Width 拖拽标签");
      // 压在标签右缘，指针不遮字母。
      const cx = box.x + box.width - 2;
      const cy = box.y + box.height / 2;
      await wait(350);
      await moveTo(page, "__showcase-cursor", cx - 60, cy - 130, 450);
      await wait(120);
      await moveTo(page, "__showcase-cursor", cx, cy, 420);
      await wait(200);
      await press(page, "__showcase-cursor");
      await wait(100);
      await moveTo(page, "__showcase-cursor", cx + 74, cy, 520, 26);
      await wait(120);
      await release(page, "__showcase-cursor");
      await wait(360);
      await moveTo(page, "__showcase-cursor", cx, cy, 300, 14);
      await wait(140);
      await press(page, "__showcase-cursor");
      await wait(100);
      await moveTo(page, "__showcase-cursor", cx - 96, cy, 620, 30);
      await wait(120);
      await release(page, "__showcase-cursor");
      await wait(420);
      await place(page, "__showcase-cursor", cx + 120, cy + 120, false);
      await resetStage(page);
      await wait(400);
    },
  },

  "mega-menu-morph": {
    slug: "mega-menu-morph",
    wide: true,
    width: 1600,
    height: 700,
    gifWidth: 1120,
    fps: 12,
    async run(page) {
      const triggers = page.locator(".s-mm-window [data-mm-trigger]");
      const boxes = [];
      for (let i = 0; i < (await triggers.count()); i += 1) {
        const box = await triggers.nth(i).boundingBox();
        if (box) boxes.push(box);
      }
      if (boxes.length < 3) throw new Error("找不到足够的导航触发器");
      const centre = (box) => ({ x: box.x + box.width / 2, y: box.y + box.height / 2 });

      await wait(400);
      const start = centre(boxes[0]);
      // 从右下空白区进入，避免掠过其它导航项。
      await moveTo(page, "__showcase-cursor", start.x + 430, start.y + 320, 700);
      await wait(300);
      await moveTo(page, "__showcase-cursor", start.x, start.y, 550);
      await wait(1100);
      for (const index of [1, 2]) {
        const point = centre(boxes[index]);
        await moveTo(page, "__showcase-cursor", point.x, point.y, 500);
        await wait(850);
      }
      await moveTo(page, "__showcase-cursor", start.x, start.y, 500);
      await wait(850);
      // 离开菜单区域后它会自动收起，回到与开场一致的静止状态。
      await moveTo(page, "__showcase-cursor", start.x + 430, start.y + 320, 650);
      await wait(800);
      await place(page, "__showcase-cursor", -100, -100, false);
      await wait(200);
    },
  },
};

async function record(asset) {
  const videoDir = path.join(OUT, ".raw", asset.slug);
  await rm(videoDir, { recursive: true, force: true });
  await mkdir(videoDir, { recursive: true });

  const browser = await chromium.launch({ channel: "msedge", headless: true });
  const startedAt = Date.now();
  const context = await browser.newContext({
    viewport: { width: asset.width, height: asset.height },
    deviceScaleFactor: 1,
    colorScheme: "light",
    reducedMotion: "no-preference",
    recordVideo: { dir: videoDir, size: { width: asset.width, height: asset.height } },
  });
  const page = await context.newPage();
  await page.goto(`${BASE}/capture/${asset.slug}${asset.wide ? "?wide=1" : ""}`, {
    waitUntil: "networkidle",
  });
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({ content: "nextjs-portal { display: none !important; }" });
  await installCursor(page);
  await wait(900);

  if (shotOnly) {
    await page.screenshot({ path: path.join(OUT, `${asset.slug}-stage.png`) });
    await context.close();
    await browser.close();
    return;
  }

  // 用墙钟锚定裁剪区间：视频开头包含页面加载，结尾包含 close 开销，按 -sseof 截尾会切到动作中段。
  const runStart = (Date.now() - startedAt) / 1000;
  await asset.run(page);
  const runEnd = (Date.now() - startedAt) / 1000;
  // 录像只从首帧画面开始，比墙钟晚 0.5–1s；多留 1s 前置静态帧，避免切掉入场。
  const seek = Math.max(0, runStart - 1);
  const length = Math.max(1, runEnd + 0.2 - seek);

  const video = page.video();
  await context.close();
  const raw = await video.path();
  await browser.close();

  await encode(asset, videoDir, raw, seek, length);
}

async function encode(asset, videoDir, raw, seek, length) {
  const gif = path.join(OUT, `showcase-${asset.slug}.gif`);
  const mp4 = path.join(OUT, `showcase-${asset.slug}.mp4`);
  // 原始 webm 缺少索引，-ss 会落点漂移；先转成带索引的 CFR 中间片，裁剪才准确。
  const mid = path.join(videoDir, "mid.mp4");

  await run(ffmpegPath, [
    "-y",
    "-i",
    raw,
    "-vf",
    "fps=30",
    "-an",
    "-c:v",
    "libx264",
    "-preset",
    "veryfast",
    "-crf",
    "18",
    "-movflags",
    "+faststart",
    mid,
  ]);

  await run(ffmpegPath, [
    "-y",
    "-ss",
    seek.toFixed(2),
    "-i",
    mid,
    "-t",
    length.toFixed(2),
    "-vf",
    `fps=${asset.fps ?? 15},scale=${asset.gifWidth ?? asset.width}:-1:flags=lanczos,split[a][b];[a]palettegen=stats_mode=diff:max_colors=160[p];[b][p]paletteuse=dither=bayer:bayer_scale=3`,
    gif,
  ]);

  await run(ffmpegPath, [
    "-y",
    "-ss",
    seek.toFixed(2),
    "-i",
    mid,
    "-t",
    length.toFixed(2),
    "-c:v",
    "libx264",
    "-pix_fmt",
    "yuv420p",
    "-crf",
    "21",
    "-movflags",
    "+faststart",
    mp4,
  ]);

  await rm(mid, { force: true });
  await writeFile(path.join(videoDir, "trim.json"), JSON.stringify({ seek, length }));
  console.log(`done ${asset.slug}`);
}

await mkdir(path.join(OUT, ".raw"), { recursive: true });
const targets = only ? [only] : Object.keys(assets);
const reencode = process.env.SHOWCASE_REENCODE === "1";
for (const name of targets) {
  const asset = assets[name];
  if (!asset) throw new Error(`未知素材：${name}`);
  if (!reencode) {
    await record(asset);
    continue;
  }
  const videoDir = path.join(OUT, ".raw", asset.slug);
  const files = await readdir(videoDir);
  const webm = files.find((file) => file.endsWith(".webm"));
  if (!webm) throw new Error(`缺少原始录像：${videoDir}`);
  const trim = JSON.parse(await readFile(path.join(videoDir, "trim.json"), "utf8"));
  await encode(asset, videoDir, path.join(videoDir, webm), trim.seek, trim.length);
  console.log(`done ${asset.slug}`);
}

if (!shotOnly) {
  const files = await readdir(OUT);
  console.log(files.filter((file) => /\.(gif|mp4)$/.test(file)).join("\n"));
}