const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const { createRequire } = require("node:module");

const project = __dirname;
const repo = path.resolve(project, "../../..");
const puppeteer = createRequire(path.join(repo, "packages/studio/package.json"))("puppeteer-core");
const layout = path.join(project, "../storyboard-v5");
const board = JSON.parse(fs.readFileSync(path.join(layout, "detail/frames.json")));
const fps = board.fps;
const v4Crm = fs.readFileSync(path.join(project, "../draft-v4/compositions/scene-07.html"), "utf8");
const seconds = (frames) => (frames / fps).toFixed(6);

async function build() {
  const url = process.argv[2];
  if (!url) throw new Error("Pass the local URL of storyboard-v5/detail/.");
  const browser = await puppeteer.launch({
    executablePath: process.env.BSDO_CHROMIUM || "/usr/bin/chromium",
    headless: true,
    args: ["--no-sandbox"],
  });
  try {
    const page = await browser.newPage();
    await page.goto(url);
    await page.waitForSelector(".frame-row:last-child .detail-art");
    const frames = await page.evaluate(() =>
      Object.fromEntries(
        Array.from(document.querySelectorAll(".detail-art"), (art) => [
          Number(art.id.slice(4)),
          art.outerHTML,
        ]),
      ),
    );
    const plan = {};
    for (const chapter of board.chapters) {
      const { chapter: key, frames: beats } = chapter;
      const first = beats[0].start;
      const end = beats.at(-1).end;
      const voice = beats.find((beat) => beat.voice).start;
      const audioPath = `assets/voice/${key}.flac`;
      const duration = Number(
        execFileSync(
          "ffprobe",
          [
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "csv=p=0",
            path.join(project, audioPath),
          ],
          { encoding: "utf8" },
        ),
      );
      if (!duration || voice / fps + duration > end / fps) {
        throw new Error("Audio outside scene " + key);
      }
      plan[key] = {
        first,
        end,
        voice,
        duration,
        beats: Object.fromEntries(
          beats.map((beat) => [beat.frame, Number(seconds(beat.start - first))]),
        ),
      };
      const scene = await page.evaluate(
        ({ key, frames, crmTemplate }) => {
          const baseId = {
            "01": 4,
            "02": 8,
            "03": 17,
            "04": 19,
            "05": 37,
            "06": 42,
            "07": 51,
            "08": 61,
            "09": 66,
          }[key];
          const art = (id) => {
            const template = document.createElement("template");
            template.innerHTML = frames[id];
            return template.content.firstElementChild;
          };
          const base = art(baseId);
          base.removeAttribute("id");
          if (key === "01") {
            const flash = document.createElement("div");
            flash.className = "merge-light";
            const paths = document.createElementNS("http://www.w3.org/2000/svg", "svg");
            paths.setAttribute("class", "gather-paths");
            paths.setAttribute("viewBox", "0 0 640 360");
            paths.setAttribute("aria-hidden", "true");
            paths.setAttribute("data-layout-ignore", "");
            for (let i = 0; i < 4; i++)
              paths.append(document.createElementNS(paths.namespaceURI, "path"));
            base.append(paths);
            const orbits = document.createElement("div");
            orbits.className = "gather-orbits";
            orbits.setAttribute("data-layout-ignore", "");
            orbits.ariaHidden = "true";
            orbits.append(document.createElement("i"), document.createElement("i"));
            base.append(orbits, flash);
          }
          if (key === "01" || key === "02") {
            const light = document.createElement("div");
            light.className = "gather-beam";
            light.setAttribute("data-layout-ignore", "");
            light.ariaHidden = "true";
            base.append(light);
          }
          if (key === "02") {
            const device = base.querySelector(".device");
            const rig = document.createElement("div");
            rig.className = "hero-rig";
            device.before(rig);
            rig.append(device, base.querySelector(".stand"));
            const sweep = document.createElement("span");
            sweep.className = "hero-glass-sweep";
            sweep.ariaHidden = "true";
            device.append(sweep);
          }
          const titles = {
            "04": "Phân tích kinh doanh",
            "05": "Hồ sơ khách hàng",
            "06": "Quản lý tương tác",
            "07": "Tổng quan kinh doanh",
            "08": "Hiệu quả kinh doanh",
          };
          if (titles[key]) {
            const heading = document.createElement("h2");
            heading.className = "feature-label";
            heading.textContent = titles[key];
            base.append(heading);
          }
          if (["04", "05", "06", "07"].includes(key)) {
            const badge = document.createElement("span");
            badge.className = "sample-label";
            badge.textContent = "Dữ liệu minh họa";
            base.append(badge);
          }
          if (["04", "05", "06", "07", "08"].includes(key)) {
            const app = base.querySelector(".app");
            const outline = document.createElement("div");
            outline.className = "promo-outline";
            outline.ariaHidden = "true";
            outline.setAttribute("data-layout-ignore", "");
            app.before(outline);
          }
          const overlay = base.querySelector(".screen-overlay");
          const steps =
            {
              "04": [19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29],
              "05": [32, 38, 39, 40],
              "07": [52, 53, 54, 55, 56],
            }[key] || [];
          if (key === "04") {
            const topics = document.createElement("div");
            topics.className = "metric-topics";
            for (const label of ["Kết quả", "Bộ lọc", "Phân tích"]) {
              const topic = document.createElement("span");
              topic.textContent = label;
              topics.append(topic);
            }
            overlay.replaceChildren(topics);
          }
          for (const id of steps) {
            const state = document.createElement("div");
            state.className = "overlay-state";
            state.dataset.state = id;
            const source = art(id).querySelector(".screen-overlay");
            state.append(
              ...source.querySelectorAll(
                ".detail-focus, .screen-highlight, .dashboard-callout, .customer-pick, .customer-overlay",
              ),
            );
            state.querySelector(".detail-pointer")?.remove();
            if (key === "04") {
              const progress = document.createElement("i");
              progress.className = "metric-progress";
              progress.ariaHidden = "true";
              state.querySelector(".detail-focus").append(progress);
            }
            overlay.append(state);
          }
          if (key === "05") {
            base.querySelectorAll(".customer-board .glass").forEach((card) => {
              card.style.removeProperty("visibility");
              card.classList.remove("active-detail");
            });
            const pointer = document.createElement("div");
            pointer.className = "detail-pointer video-pointer";
            pointer.textContent = "➤";
            const ripple = document.createElement("div");
            ripple.className = "click-ripple";
            ripple.ariaHidden = "true";
            overlay.append(pointer, ripple);
          }
          if (key === "06") {
            const template = document.createElement("template");
            template.innerHTML = crmTemplate;
            const panel = template.content
              .querySelector("template")
              .content.querySelector(".crm-panel");
            const header = base.querySelector(".ui-header");
            header.querySelector("b").textContent = "Customer 360 › CRM";
            header.querySelector("span").textContent = "Khách hàng A";
            base.querySelector(".ui-main").replaceChildren(header, panel);
            overlay.remove();
            panel
              .querySelectorAll('[data-popup="meeting"], [data-event="meeting"]')
              .forEach((item) => item.remove());
            panel.querySelector(".crm-summary p").textContent = "5 hoạt động đã ghi nhận";
            panel.querySelector('[data-event="reminder"]').textContent = "Follow-up";
            const reminder = panel.querySelector('[data-popup="reminder"] h3');
            reminder.lastChild.textContent = "Nhắc nhở Follow-up";
            const body = document.createElement("div");
            body.className = "crm-focus";
            body.append(...panel.querySelectorAll(".crm-popup, .crm-summary"));
            const indicator = document.createElement("p");
            indicator.className = "crm-empty";
            indicator.textContent = "Hoạt động chăm sóc";
            const history = document.createElement("article");
            history.className = "crm-popup crm-history-card";
            const historyTitle = document.createElement("h3");
            historyTitle.textContent = "Lịch sử tương tác";
            const historyText = document.createElement("p");
            historyText.textContent = "3 hoạt động đã ghi vào hồ sơ";
            history.append(historyTitle, historyText);
            body.append(indicator, history);
            panel.append(body);
          }
          if (key === "08") {
            for (const card of base.querySelectorAll(".benefits .glass")) {
              const symbol = document.createElement("span");
              symbol.className = "benefit-check";
              symbol.textContent = "✓";
              symbol.ariaHidden = "true";
              card.prepend(symbol);
            }
          }
          if (key === "09") {
            const subtitle = base.querySelector(".outro p");
            const second = document.createElement("span");
            second.textContent = "Thúc đẩy kinh doanh.";
            subtitle.replaceChildren("Kết nối dữ liệu. ", second);
          }
          return base.outerHTML;
        },
        { key, frames, crmTemplate: key === "06" ? v4Crm : "" },
      );
      const id = `scene-${key}`;
      fs.writeFileSync(
        path.join(project, `compositions/${id}.html`),
        `<template>
  <div id="root" data-composition-id="${id}" data-width="640" data-height="360">
    ${scene}
  </div>
  <script>window.bsdoV5.mount("${key}");</script>
</template>
`,
      );
    }
    const css = fs.readFileSync(path.join(layout, "styles.css"), "utf8");
    fs.writeFileSync(
      path.join(project, "assets/storyboard.css"),
      css.replaceAll("../draft-v4/assets/fonts/", "fonts/") +
        "\n" +
        fs.readFileSync(path.join(layout, "detail/detail.css"), "utf8"),
    );
    fs.writeFileSync(
      path.join(project, "assets/timeline.js"),
      `window.bsdoV5Plan = ${JSON.stringify(plan, null, 2)};\n`,
    );
    const start = (frame) => seconds(frame);
    const audio = (id, file, at, duration, track, role, volume) =>
      `<audio id="${id}" class="clip" src="assets/${file}" data-start="${at}" data-duration="${duration}" data-track-index="${track}" data-audio-role="${role}" data-volume="${volume}"></audio>`;
    const clips = Object.entries(plan).flatMap(([key, beat]) => [
      `<div id="scene-${key}" class="clip scene" data-composition-id="scene-${key}" data-composition-src="compositions/scene-${key}.html" data-width="640" data-height="360" data-start="${start(beat.first)}" data-duration="${start(beat.end - beat.first)}" data-track-index="0" data-track-kind="graphics"></div>`,
      audio(`voice-${key}`, `voice/${key}.flac`, start(beat.voice), beat.duration, 1, "voice", 1),
    ]);
    clips.push(
      audio("sfx-converge", "whoosh-short.mp3", start(161), 0.53, 2, "sfx", 0.1),
      audio("sfx-pop", "pop.mp3", start(748), 0.25, 2, "sfx", 0.11),
      audio("sfx-click", "click-soft.mp3", start(1172), 0.2, 2, "sfx", 0.14),
      audio("sfx-outro", "chime.mp3", start(2265), 1.15, 2, "sfx", 0.11),
    );
    fs.writeFileSync(
      path.join(project, "index.html"),
      `<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=640, height=360">
  <title>BSDO Business Platform · Bản nháp V5</title>
  <link rel="stylesheet" href="assets/storyboard.css">
  <link rel="stylesheet" href="assets/video.css">
  <script src="assets/gsap.min.js"></script>
  <script src="assets/timeline.js"></script>
  <script src="assets/motion.js"></script>
</head>
<body>
  <main id="main" data-composition-id="main" data-width="640" data-height="360" data-start="0" data-duration="${seconds(board.durationFrames)}" data-fps="${fps}">
    ${clips.join("\n    ")}
  </main>
  <script>window.__timelines["main"] = gsap.timeline({ paused: true }).to({}, { duration: ${seconds(board.durationFrames)} });</script>
</body>
</html>
`,
    );
  } finally {
    await browser.close();
  }
}

build().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
