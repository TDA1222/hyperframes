const root = document.querySelector("#storyboard");

function node(tag, className = "", content = "") {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.textContent = content;
  return element;
}

function timecode(total) {
  const minutes = Math.floor(total / 1800);
  const seconds = Math.floor(total / 30) % 60;
  return [minutes, seconds, total % 30].map((value) => String(value).padStart(2, "0")).join(":");
}

function revealCount(parent, selector, count) {
  [...parent.querySelectorAll(selector)].slice(count).forEach((element) => {
    element.style.visibility = "hidden";
  });
}

function setText(parent, selector, text) {
  parent.querySelector(selector).textContent = text;
}

function screenImage(key, alt) {
  const image = node("img", "source-screen");
  image.src = "screens/" + key + ".jpg";
  image.alt = alt;
  return image;
}

function appMain(art, key, title) {
  const app = art.querySelector(".app");
  const image = screenImage(key, title + " · Hình " + key + " trong hinh.docx");
  app.replaceChildren(image);
  const overlay = node("div", "screen-overlay");
  app.append(overlay);
  return overlay;
}

function highlight(parent, className) {
  parent.append(node("div", "screen-highlight " + className));
}

function tile(title, value, className = "") {
  const card = node("div", `glass ${className}`.trim());
  card.append(node("strong", "", title));
  if (value) card.append(node("span", "", value));
  return card;
}

function chart(heights = [31, 43, 37, 62, 77, 92]) {
  const element = node("div", "chart");
  element.ariaHidden = "true";
  heights.forEach((height) => {
    const column = node("i");
    column.style.setProperty("--bar", height + "%");
    element.append(column);
  });
  return element;
}

const metrics = {
  revenue: ["Doanh số", "Tổng doanh số", "Theo kỳ báo cáo", "chart"],
  volume: ["Sản lượng", "58.420 tấn", "Tổng sản lượng", "chart"],
  kpi: ["KPI", "105%", "Mức hoàn thành", "progress"],
  growth: ["Tăng trưởng", "+9,8%", "So với kỳ trước", "chart"],
  time: ["Thời gian", "T1 → T6", "6 kỳ báo cáo", "choice"],
  region: ["Khu vực", "Bắc · Trung · Nam", "3 khu vực", "choice"],
  product: ["Sản phẩm", "Thức ăn · Thú y", "2 nhóm sản phẩm", "choice"],
  client: ["Khách hàng", "Khách hàng A", "Lọc theo hồ sơ", "choice"],
  trend: ["Xu hướng", "Qua 6 kỳ", "Theo dõi biến động", "chart"],
  compare: ["So sánh kết quả", "105% / 100%", "Kết quả / mục tiêu", "compare"],
  goal: ["Mục tiêu", "100%", "Kế hoạch kỳ tới", "progress"],
};

function trendLine() {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.classList.add("trend-line");
  svg.setAttribute("viewBox", "0 0 96 45");
  svg.setAttribute("aria-hidden", "true");
  const line = document.createElementNS(ns, "path");
  line.setAttribute("d", "M2 42 L19 31 L36 34 L55 19 L70 22 L94 4");
  svg.append(line);
  return svg;
}

function metricArt(art, stage) {
  const main = appMain(art, "04", "Báo cáo Sản lượng");
  const [title, value, label, graphic] = metrics[stage];
  const panel = node("div", "glass detail-focus");
  panel.append(
    node("strong", "", title),
    node("b", "detail-value", value),
    node("span", "", label),
  );
  if (graphic === "chart") {
    panel.append(
      stage === "growth" || stage === "trend"
        ? trendLine()
        : chart(stage === "volume" ? [22, 39, 49, 58, 72, 98] : undefined),
    );
  } else if (graphic === "progress" || graphic === "compare") {
    const meter = node("div", "meter");
    meter.style.setProperty("--progress", stage === "goal" ? "100%" : "95%");
    meter.append(node("i"));
    if (graphic === "compare") {
      meter.classList.add("comparison");
      meter.append(node("i"));
    }
    panel.append(meter);
  } else {
    panel.classList.add("detail-choice");
  }
  main.append(panel);
  art.querySelector(".art-caption")?.remove();
}

function customerArt(art, stage) {
  const pin = art.querySelector(".customer-pin");
  const board = art.querySelector(".customer-board");
  const overlay = appMain(art, "05", "Customer 360");
  if (stage === "empty") {
    overlay.classList.add("customer-standby");
    return;
  }

  if (stage === "pick" || stage === "click") {
    pin.classList.add("customer-pick");
    pin.querySelector(".glass span").remove();
    const pointer = node("div", "detail-pointer", "➤");
    pointer.ariaHidden = "true";
    if (stage === "click") pin.classList.add("customer-click");
    pin.append(pointer);
    overlay.append(pin);
    return;
  }
  overlay.append(pin);
  if (stage === "dock") return;
  overlay.append(board);
  const fields = ["info", "history", "business"];
  const count = fields.indexOf(stage) + 1;
  board.replaceChildren(
    tile("Đặc điểm", "Thông tin hồ sơ"),
    tile("Lịch sử mua hàng", "Đơn hàng"),
    tile("Tình hình kinh doanh", "Kết quả theo kỳ"),
  );
  if (count) {
    revealCount(board, ".glass", count);
    board.children[count - 1].classList.add("active-detail");
  } else {
    const focusText = {
      overview: ["Tổng quan khách hàng", "Một hồ sơ duy nhất"],
      needs: ["Nhu cầu khách hàng", "Giao hàng đúng lịch"],
      potential: ["Tiềm năng phát triển", "Mở rộng quy mô trang trại"],
    }[stage];
    overlay.append(tile(...focusText, "customer-overlay active-detail"));
  }
}

const crmActions = {
  call: ["Cuộc gọi", "Đã ghi nhận"],
  visit: ["Thăm khách hàng", "Đã hẹn ngày"],
  schedule: ["Lịch làm việc", "Lịch hẹn sắp tới"],
  task: ["Công việc", "Đang theo dõi"],
  reminder: ["Follow-up", "Việc cần làm tiếp"],
  linked: ["Hồ sơ Khách hàng A", "Cuộc gọi · Thăm khách · Follow-up"],
};

function crmArt(art, stage) {
  const overlay = appMain(art, "06", "CRM tích hợp");
  if (stage === "home") return;
  if (stage === "history") {
    highlight(overlay, "crm-activity-region");
    overlay.append(
      tile(
        "Lịch sử tương tác",
        "Cuộc gọi · Thăm khách · Lịch làm việc",
        "crm-callout active-detail",
      ),
    );
  } else {
    highlight(overlay, stage === "linked" ? "crm-customer-region" : "crm-activity-region");
    overlay.append(tile(...crmActions[stage], "crm-callout active-detail"));
  }
}

function dashboardArt(art, stage) {
  const overlay = appMain(art, "07", "Sales Workspace · Dashboard tổng quan");
  if (stage === "performance" || stage === "monitor") {
    highlight(overlay, stage === "monitor" ? "dash-kpi" : "dash-kpis");
  } else if (stage === "overview" || stage === "analysis") {
    highlight(overlay, stage === "analysis" ? "dash-chart" : "dash-overview");
  } else if (stage === "decision") {
    highlight(overlay, "dash-overview");
    overlay.append(tile("Ra quyết định", "Dựa trên dữ liệu", "dashboard-callout active-detail"));
  }
}

function renderArtwork(templates, chapter, frame) {
  const art = templates.querySelector(`#frame-${chapter.art}`).cloneNode(true);
  art.id = `art-${frame.frame}`;
  art.classList.add("detail-art");
  const [kind, stage] = frame.visual.split(":");
  if (kind === "chapter") {
    art.replaceChildren(node("div", "light"), node("div", "detail-chapter-title", stage));
  } else if (kind === "open") {
    art.querySelectorAll(".fragment").forEach((fragment, index) => {
      const label = fragment.querySelector("strong").textContent;
      fragment.replaceChildren(
        screenImage("01-" + "abcd"[index], label + " · Hình 01 trong hinh.docx"),
        node("strong", "", label),
      );
    });
    if (stage === "merge") art.classList.add("open-merge");
    if (stage === "1") revealCount(art, ".fragment", 2);
    if (Number(stage) < 3 || stage === "merge") art.querySelector(".breaks").remove();
    if (stage === "merge") art.append(node("div", "merge-light"));
  } else if (kind === "hero") {
    const laptop = art.querySelector(".device");
    laptop.replaceChildren();
    if (stage !== "build")
      laptop.append(screenImage("02", "Màn hình BSDO · Hình 02 trong hinh.docx"));
    art.classList.add(`hero-${stage}`);
  } else if (kind === "modules") {
    art
      .querySelector(".core")
      .replaceChildren(screenImage("03", "Màn hình BSDO · Hình 03 trong hinh.docx"));
    art.querySelectorAll(".modules .glass strong")[2].textContent = "Nhân viên kinh doanh";
    if (stage !== "link") {
      art.querySelector(".module-links").remove();
      revealCount(art, ".modules .glass", Number(stage));
    }
  } else if (kind === "metric") {
    metricArt(art, stage);
  } else if (kind === "customer") {
    customerArt(art, stage);
  } else if (kind === "crm") {
    crmArt(art, stage);
  } else if (kind === "dash") {
    dashboardArt(art, stage);
  } else if (kind === "benefits") {
    appMain(art, "08", "Sales Workspace");
    revealCount(art, ".benefits .glass", Number(stage));
  } else if (kind === "end") {
    if (stage === "light") art.querySelector(".outro").remove();
    if (stage === "brand") art.querySelector(".outro p").remove();
    if (stage === "first") setText(art, ".outro p", "Kết nối dữ liệu.");
  } else {
    throw new Error("Thiếu khung hình cho " + frame.visual);
  }
  return art;
}

function labelled(label, text, className = "") {
  const row = node("div", `frame-note ${className}`);
  row.append(node("h4", "", label), node("p", "", text));
  return row;
}

function renderFrame(templates, chapter, frame) {
  const row = node("article", "frame-row");
  row.id = "frame-" + frame.frame;
  row.append(renderArtwork(templates, chapter, frame));
  const notes = node("div", "frame-notes");
  const header = node("header", "frame-header");
  const number = String(frame.frame).padStart(2, "0");
  header.append(
    node("span", "frame-number", number),
    node("span", "frame-time", `${timecode(frame.start)} → ${timecode(frame.end)}`),
  );
  notes.append(header, node("h3", "", frame.title));
  if (frame.voice) {
    notes.append(labelled("Lời đọc", `“${frame.voice}”`, "spoken"));
    if (frame.readUntil < frame.end) {
      notes.append(node("p", "voice-end", "Dứt lời · " + timecode(frame.readUntil)));
    }
  } else {
    notes.append(labelled("Âm thanh", "Khoảng nghỉ lời đọc.", "spoken"));
  }
  notes.append(labelled("Trong hình", frame.action), labelled("Chuyển động", frame.transition));
  row.append(notes);
  return row;
}

function renderCover(templates, data) {
  const cover = templates.querySelector(".cover").cloneNode(true);
  cover.classList.add("detail-cover");
  const count = data.chapters.reduce((sum, chapter) => sum + chapter.frames.length, 0);
  setText(cover, "h1", "Storyboard chi tiết theo lời thoại");
  setText(
    cover,
    ".lead",
    `${count} khung minh họa · ${data.chapters.length} phần · ${timecode(data.durationFrames)} · 30 fps`,
  );
  setText(
    cover,
    ".cover-note",
    "Lời đọc và màn hình lấy từ hinh.docx. Mỗi phần có hình gốc để đối chiếu, sau đó là các khung triển khai. Timecode mm:ss:ff dựa trên bản đọc tham chiếu Adam nam miền Nam. Mốc ra là điểm chuyển sang khung kế.",
  );
  const nav = cover.querySelector("nav");
  nav.replaceChildren(
    ...data.chapters.map((chapter) => {
      const link = node("a", "", chapter.chapter + " · " + chapter.title);
      link.href = "#chapter-" + chapter.chapter;
      return link;
    }),
  );
  return cover;
}

function pageHeader(chapter, pageNumber) {
  const header = node("header", "detail-header");
  header.append(
    node("h2", "", chapter.chapter + " · " + chapter.title),
    node("span", "", "BSDO V5 / " + pageNumber),
  );
  return header;
}

function renderReference(chapter, script, pageNumber) {
  const page = node("section", "sheet detail-sheet reference-sheet");
  page.id = "chapter-" + chapter.chapter;
  const grid = node("div", "reference-grid");
  const figure = node("figure");
  const image = node("img", "reference-image");
  image.src = script.reference;
  image.alt = chapter.title + " · Hình " + chapter.chapter + " trong " + script.filename;
  figure.append(
    image,
    node("figcaption", "", "Hình " + chapter.chapter + " trong " + script.filename),
  );
  const copy = node("div", "reference-copy");
  copy.append(node("h3", "", "Lời đọc nguyên văn"), node("p", "", script.voice));
  if (script.notes.length) {
    const list = node("ul");
    list.append(...script.notes.map((note) => node("li", "", note)));
    copy.append(node("h3", "", "Ghi chú trong Word"), list);
  }
  grid.append(figure, copy);
  page.append(pageHeader(chapter, pageNumber), grid);
  return page;
}

async function render() {
  const [source, beats, transcript] = await Promise.all([
    fetch("../index.html"),
    fetch("frames.json"),
    fetch("script-docx.json"),
  ]);
  if (!source.ok || !beats.ok || !transcript.ok) {
    throw new Error("Không đọc được mẫu hình, dữ liệu mốc hoặc lời đọc.");
  }
  const templates = new DOMParser().parseFromString(await source.text(), "text/html");
  const photo = templates.querySelector(".subject");
  photo.setAttribute("src", "../" + photo.getAttribute("src"));
  const data = await beats.json();
  const script = await transcript.json();
  root.append(renderCover(templates, data));
  let pageNumber = 2;
  data.chapters.forEach((chapter, index) => {
    const scene = script.scenes[index];
    root.append(renderReference(chapter, { ...scene, filename: script.source }, pageNumber++));
    for (let i = 0; i < chapter.frames.length; i += 3) {
      const page = node("section", "sheet detail-sheet");
      page.dataset.chapter = chapter.chapter;
      const rows = chapter.frames
        .slice(i, i + 3)
        .map((frame) => renderFrame(templates, chapter, frame));
      page.append(pageHeader(chapter, pageNumber++), ...rows);
      root.append(page);
    }
  });
  root.ariaBusy = "false";
}

render().catch((error) => {
  root.replaceChildren(node("p", "load-error", error.message));
  root.ariaBusy = "false";
  throw error;
});
