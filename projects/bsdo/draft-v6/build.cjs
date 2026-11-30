const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = __dirname;
const shared = path.join(root, "../draft-v5/assets");
const data = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(shared, "timeline.js"), "utf8"), data);
const plan = data.window.bsdoV5Plan;
const script = require("../storyboard-v5/detail/script-docx.json");
const scriptFrames = require("../storyboard-v5/detail/frames.json");

const modules = ["Doanh số", "Sản lượng", "Nhân viên kinh doanh", "Khách hàng", "CRM", "Dashboard"];
const accents = ["lime", "cyan", "violet", "peach", "violet", "lime"];
const paths = [
  "M3 17l5-5 4 2 7-8m-6 0h6v6",
  "M4 18V10m5 8V6m5 12v-5m5 5V3",
  "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 20a8 8 0 0 1 16 0",
  "M4 5h16v14H4zM8 9h3m3 0h3m-9 5h9",
  "M4 5h16v11h-7l-4 4v-4H4z",
  "M4 4h7v7H4zm9 0h7v7h-7zM4 13h7v7H4zm9 0h7v7h-7z",
];

const icon = (i) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[i]}"/></svg>`;
const brand = `<strong>BSDO<span>.</span></strong><small>Business Platform</small>`;
const barChart = `<svg class="bars" viewBox="0 0 200 80" preserveAspectRatio="none" aria-hidden="true"><path d="M0 22H200M0 43H200M0 64H200" class="grid"/>${[22, 30, 27, 40, 37, 48, 44, 63, 55, 70].map((h, i) => `<rect x="${5 + i * 20}" y="${76 - h}" width="12" height="${h}" rx="1"/>`).join("")}</svg>`;
const donut = `<div class="donut"><b>100%</b></div>`;
const route = (number, title, content) => `<section class="app" aria-label="${title}">
  <aside><b>BSDO<span>.</span></b><small>Business Platform</small><nav>${modules.map((label, i) => `<div class="${i === number ? "selected" : ""}">${icon(i)}<span>${label}</span></div>`).join("")}</nav></aside>
  <div class="app-body"><div class="app-top"><b>${title}</b><span>Dữ liệu minh họa</span></div>${content}</div>
</section>`;
const panel = (title, content, cls = "") =>
  `<article class="panel ${cls}"><h3>${title}</h3>${content}</article>`;
const cards = (labels, values) =>
  `<div class="stats">${labels.map((label, i) => `<div><span>${label}</span><strong>${values[i]}</strong></div>`).join("")}</div>`;
const table = `<table><thead><tr><th>Khu vực</th><th>Doanh số</th><th>KPI</th></tr></thead><tbody><tr><td>Miền Nam</td><td>15,2 tỷ</td><td>109%</td></tr><tr><td>Miền Trung</td><td>9,8 tỷ</td><td>98%</td></tr><tr><td>Miền Bắc</td><td>12,6 tỷ</td><td>103%</td></tr></tbody></table>`;
const business = route(
  1,
  "Báo cáo Sản lượng",
  `<div class="filters">Kỳ báo cáo <b>Tháng này</b> Khu vực <b>Tất cả</b> Sản phẩm <b>Tất cả</b></div>${cards(["Doanh số", "Sản lượng", "KPI", "Tăng trưởng"], ["52,43 tỷ", "58.420 tấn", "105%", "+9,8%"])}<div class="charts">${panel("Sản lượng theo thời gian", barChart)}${panel("Cơ cấu theo sản phẩm", donut)}</div>${panel("Kết quả theo khu vực", table)}`,
);
const profile = route(
  3,
  "Customer 360°",
  `<div class="customer-directory"><div class="search">Tìm kiếm khách hàng</div><div class="person"><span>A</span><b>Khách hàng A</b><small>Hồ sơ khách hàng</small><i></i></div></div><div class="profile-grid">${panel("Đặc điểm", "<b>Cơ sở chăn nuôi</b><p>Đang hoạt động · Miền Nam</p>")}${panel("Lịch sử mua hàng", "<b>3 đơn gần nhất</b><p>Đơn hàng theo từng kỳ</p>")}${panel("Tình hình kinh doanh", `${barChart}<p>Sản lượng theo tháng</p>`)}</div><div class="profile-summary"></div>`,
);
const activities = [
  ["Cuộc gọi", "Trao đổi nhu cầu"],
  ["Thăm khách hàng", "Ghi nhận tại cơ sở"],
  ["Lịch làm việc", "Hẹn trao đổi báo giá"],
  ["Công việc", "Cập nhật hồ sơ"],
  ["Nhắc Follow-up", "Liên hệ lại theo lịch"],
];
const crm = route(
  4,
  "CRM · Customer 360",
  `<div class="crm-account"><b>Khách hàng A</b><span>Hồ sơ khách hàng</span></div><div class="crm-columns">${panel("Lịch sử tương tác", `<ol>${activities.map(([label, detail]) => `<li><b>${label}</b><small>${detail}</small></li>`).join("")}</ol>`)}${panel("Hoạt động chăm sóc", `<div class="crm-focus">${activities.map(([label, detail], i) => `<div><span>${icon(i)}</span><b>${label}</b><small>${detail}</small></div>`).join("")}<div><span>${icon(3)}</span><b>Hồ sơ khách hàng</b><small>5 hoạt động đã liên kết</small></div></div>`)}</div>`,
);
const dash = route(
  5,
  "Sales Workspace",
  `${cards(["Doanh số", "Sản lượng", "Khách hàng", "KPI"], ["52,43 tỷ", "850 tấn", "360", "85%"])}<div class="charts">${panel("Doanh số theo kỳ", barChart)}${panel("Cơ cấu doanh số", donut)}</div>${panel("Kết quả theo khu vực", table, "regional")}`,
);
const header = (n, line) => `<div class="chapter"><span>${n} / 09</span><h2>${line}</h2></div>`;
const fragments = `<div class="fragments">${[0, 1, 3, 4].map((i) => `<div class="fragment ${accents[i]}"><b>${icon(i)}${modules[i]}</b><div>${[5, 8, 7, 11, 9, 13].map((h) => `<i style="height:${h}px"></i>`).join("")}</div></div>`).join("")}</div>`;
const connectors = `<svg class="broken" viewBox="0 0 640 360" aria-hidden="true"><path d="M203 104 Q300 98 334 116 M367 124 L422 111 M204 244 Q258 260 294 244 M327 243 Q380 216 431 242"/><text x="340" y="129">×</text><text x="302" y="247">×</text></svg>`;
const moduleMap = `<svg class="wires" viewBox="0 0 640 360" aria-hidden="true">${["M235 165Q213 106 184 107", "M235 181H184", "M235 197Q213 254 184 255", "M405 165Q427 106 456 107", "M405 181H456", "M405 197Q427 254 456 255"].map((d) => `<path d="${d}"/>`).join("")}</svg><div class="hub">${brand}</div><div class="module-grid">${modules.map((label, i) => `<div class="module ${accents[i]}">${icon(i)}<b>${label}</b></div>`).join("")}</div>`;
const metrics = [
  "Doanh số",
  "Sản lượng",
  "KPI",
  "Tăng trưởng",
  "Thời gian",
  "Khu vực",
  "Sản phẩm",
  "Khách hàng",
  "Xu hướng",
  "So sánh kết quả",
  "Mục tiêu trọng tâm",
];
const benefits = [
  ["Ít thời gian tìm kiếm", 5],
  ["Hiểu khách hàng hơn", 3],
  ["Chủ động hơn", 4],
  ["Hiệu quả hơn", 0],
];
const scenes = [
  `${fragments}${connectors}<h1 class="problem">Dữ liệu<br><em>phân tán.</em></h1>`,
  `${fragments}<div class="laptop"><div>${brand}</div><i></i></div><p class="intro-line">Một nền tảng kết nối</p>`,
  `${header("03", "Hệ sinh thái BSDO")}${moduleMap}`,
  `${header("04", "Phân tích kinh doanh")}${business}<div class="keywords">${metrics.map((label, i) => `<div class="keyword ${accents[i % 6]}">${icon(i % 6)}<b>${label}</b></div>`).join("")}</div><div class="type-mask"><svg width="640" height="360" viewBox="0 0 640 360" aria-hidden="true"><defs><clipPath id="sales-mask"><text x="320" y="211" text-anchor="middle">DOANH SỐ</text></clipPath><linearGradient id="type-field"><stop stop-color="#006233"/><stop offset=".55" stop-color="#00E722"/><stop offset="1" stop-color="#65e8ef"/></linearGradient></defs><g clip-path="url(#sales-mask)"><rect width="640" height="360" fill="url(#type-field)"/><g class="type-bars">${Array.from({ length: 20 }, (_, i) => `<rect x="${i * 36 - 20}" y="${220 - (i % 6) * 13}" width="21" height="130"/>`).join("")}<path d="M0 219L90 192 148 217 200 166 260 184 339 140 400 156 480 104 640 126" fill="none"/></g></g></svg></div>`,
  `${header("05", "Hồ sơ khách hàng")}${profile}`,
  `${header("06", "Quản lý tương tác")}${crm}`,
  `${header("07", "Tổng quan kinh doanh")}<div class="dash-stage">${dash}</div><div class="dash-labels"><span>Chỉ số trọng yếu</span><span>Xu hướng</span><span>Theo khu vực</span></div><div class="dash-note"></div>`,
  `${header("08", "Hiệu quả kinh doanh")}<div class="benefit-grid">${benefits.map(([label, i]) => `<article class="benefit ${accents[i]}"><svg viewBox="0 0 246 90" preserveAspectRatio="none" aria-hidden="true"><rect x="1" y="1" width="244" height="88" rx="12" pathLength="100"/></svg>${icon(i)}<b>${label}</b></article>`).join("")}</div>`,
  `${header("08", "Hiệu quả kinh doanh")}<div class="closing-background"></div><div class="flock">${benefits.map(([label, i]) => `<article class="flock-card ${accents[i]}">${icon(i)}<b>${label}</b></article>`).join("")}<svg class="ring" viewBox="0 0 260 260" aria-hidden="true"><filter id="rough"><feTurbulence baseFrequency=".04" numOctaves="3" seed="19"/><feDisplacementMap in="SourceGraphic" scale="22"/></filter><circle cx="130" cy="130" r="90" filter="url(#rough)"/></svg></div><div class="word-tunnel">${[...modules, "Dữ liệu", "Tăng trưởng", "KPI", "Công việc", "Customer 360", "Thời gian", "Xu hướng", "Phân tích", "Khu vực", "Lịch sử"].map((label) => `<span>${label}</span>`).join("")}</div><div class="end-brand">${brand}<p>Kết nối dữ liệu.<br><em>Thúc đẩy kinh doanh.</em></p></div>`,
];

const leads = { "04": 33, "09": 45 };
const timed = {};
let added = 0;
const seconds = (frames) => (frames / 30).toFixed(6);
for (const [chapter, timing] of Object.entries(plan).sort()) {
  const lead = leads[chapter] || 0;
  timed[chapter] = {
    start: timing.first + added,
    end: timing.end + added + lead,
    voice: timing.voice + added + lead,
    duration: timing.duration,
    lead: lead / 30,
    beats: Object.fromEntries(Object.entries(timing.beats).map(([n, t]) => [n, t + lead / 30])),
    phrases: timing.phrases,
  };
  added += lead;
}
fs.writeFileSync(
  path.join(root, "assets/plan.js"),
  `window.bsdoPlan = ${JSON.stringify(timed, null, 2)};\n`,
);
const finalFrame = timed["09"].end;
const elements = Object.entries(timed)
  .sort()
  .map(
    ([chapter, timing], index) => `
<section id="s${chapter}" class="clip scene s${chapter}" data-start="${seconds(timing.start)}" data-duration="${seconds(timing.end - timing.start)}" data-track-index="0">
  ${scenes[index]}
</section>
<audio id="voice-${chapter}" class="clip" src="media/voice/${chapter}.flac" data-start="${seconds(timing.voice)}" data-duration="${timing.duration}" data-track-index="1" data-audio-role="voice" data-volume="1"></audio>`,
  )
  .join("");
fs.writeFileSync(
  path.join(root, "index.html"),
  `<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=640,height=360"><title>BSDO Business Platform · V6</title><link rel="stylesheet" href="assets/design.css"><script src="media/gsap.min.js"></script><script src="assets/plan.js"></script><script>window.__timelines = {};</script></head>
<body><main id="main" data-composition-id="main" data-width="640" data-height="360" data-start="0" data-duration="${seconds(finalFrame)}" data-fps="30">${elements}</main><script src="assets/motion.js"></script></body></html>\n`,
);
fs.mkdirSync(path.join(root, "media"), { recursive: true });
for (const item of ["fonts", "voice", "gsap.min.js"])
  fs.cpSync(path.join(shared, item), path.join(root, "media", item), { recursive: true });

const storyboard = [
  "# BSDO V6 · Storyboard",
  "",
  "Bản nháp 640 × 360, 30 fps. Các mốc dưới đây tính từ đầu video. Lời đọc nguyên văn từ hinh.docx.",
  "",
];
const descriptions = require("./storyboard.json");
for (const [i, { chapter, voice }] of script.scenes.entries()) {
  const timing = timed[chapter];
  const oldChapter = scriptFrames.chapters[i];
  const phraseText = {
    monitor: "theo dõi",
    analysis: "phân tích",
    decision: "ra quyết định kịp thời",
    evidence: "dựa trên dữ liệu",
  };
  storyboard.push(
    `## ${chapter} · ${descriptions[i].title} · ${(timing.start / 30).toFixed(2)}–${(timing.end / 30).toFixed(2)} giây`,
    "",
    `> ${voice}`,
    "",
    "| Giây | Cụm lời | Hình và chuyển động |",
    "| --- | --- | --- |",
  );
  for (const [frame, action] of Object.entries(descriptions[i].beats)) {
    const old = oldChapter.frames.find((f) => f.frame === Number(frame));
    const t = timing.beats[frame];
    const time =
      t === undefined
        ? Number(frame) === 0
          ? timing.start / 30
          : timing.start / 30 + timing.phrases[frame]
        : timing.start / 30 + t;
    storyboard.push(
      `| ${time.toFixed(2)} | ${old?.voice || phraseText[frame] || "Khoảng chuyển hình"} | ${action} |`,
    );
  }
  storyboard.push("");
}
fs.writeFileSync(path.join(root, "STORYBOARD.md"), storyboard.join("\n"));
