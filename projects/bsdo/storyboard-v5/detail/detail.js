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

const workspaceTitles = {
  volume: "Báo cáo Sản lượng",
  customer: "Customer 360",
  crm: "CRM tích hợp",
  dashboard: "Sales Workspace",
};

const periodLabels = ["T1", "T2", "T3", "T4", "T5", "T6"];

function uiPanel(title, ...content) {
  const panel = node("section", "ui-panel");
  panel.append(node("h4", "", title), ...content);
  return panel;
}

function uiStats(stats) {
  const group = node("div", "ui-stats");
  stats.forEach(([label, value, change]) => {
    const card = node("div", "ui-stat");
    card.append(node("span", "", label), node("b", "", value));
    if (change) card.append(node("small", "", change));
    group.append(card);
  });
  return group;
}

function uiBars(heights) {
  const graph = node("div", "ui-plot");
  const legend = node("div", "ui-plot-labels");
  legend.append(...periodLabels.map((label) => node("span", "", label)));
  graph.append(chart(heights), legend);
  return graph;
}

function uiTable(headers, rows) {
  const table = node("table", "ui-table");
  const header = table.createTHead().insertRow();
  header.append(...headers.map((label) => node("th", "", label)));
  const body = table.createTBody();
  rows.forEach((row) => {
    const line = body.insertRow();
    row.forEach((cell) => line.append(node("td", "", cell)));
  });
  return table;
}

function uiBreakdown() {
  const breakdown = node("div", "ui-breakdown");
  const ring = node("div", "ui-donut");
  ring.ariaHidden = "true";
  breakdown.append(
    ring,
    uiTable(
      ["Nhóm", "Tỷ trọng"],
      [
        ["Thức ăn", "45%"],
        ["Con giống", "35%"],
        ["Thú y", "20%"],
      ],
    ),
  );
  return breakdown;
}

function uiSplit(className, ...content) {
  const row = node("div", "ui-split " + className);
  row.append(...content);
  return row;
}

function volumeReport(main) {
  main.append(
    node("p", "ui-filters", "6 tháng gần nhất　·　Miền Nam　·　Tất cả sản phẩm"),
    uiStats([
      ["Tổng sản lượng", "58.420 tấn", "+12,6%"],
      ["Hoàn thành KPI", "105%", "So với kế hoạch"],
      ["Tăng trưởng", "+9,8%", "So với kỳ trước"],
    ]),
    uiSplit(
      "ui-volume-charts",
      uiPanel("Sản lượng theo thời gian", uiBars([30, 48, 57, 65, 78, 93])),
      uiPanel("Cơ cấu sản lượng", uiBreakdown()),
    ),
    uiSplit(
      "ui-summary",
      uiPanel(
        "Sản lượng theo khu vực",
        uiTable(
          ["Khu vực", "Sản lượng"],
          [
            ["Miền Nam", "38.200 tấn"],
            ["Miền Trung", "11.760 tấn"],
          ],
        ),
      ),
      uiPanel("So sánh sản lượng", uiTable(["Kỳ này", "Kỳ trước"], [["58.420 tấn", "53.220 tấn"]])),
    ),
  );
}

function customerProfile(main) {
  const profile = node("div", "ui-customer-profile");
  profile.append(
    node("span", "ui-avatar", "A"),
    node("div", "ui-profile-name"),
    node("span", "ui-status", "Đang hoạt động"),
  );
  profile.children[1].append(
    node("b", "", "Khách hàng A"),
    node("small", "", "KH000123 · Long An"),
  );
  main.append(
    profile,
    node("p", "ui-tabs", "Tổng quan　　Lịch sử mua hàng　　Doanh số & Sản lượng"),
    uiSplit(
      "ui-customer-details",
      uiPanel(
        "Đặc điểm",
        uiTable(
          ["Hồ sơ", "Thông tin"],
          [
            ["Phân loại", "Trang trại"],
            ["Khu vực", "Long An"],
          ],
        ),
      ),
      uiPanel(
        "Thông tin trang trại",
        uiTable(
          ["Chỉ số", "Giá trị"],
          [
            ["Quy mô", "10.000 con"],
            ["Nhóm sản phẩm", "Thức ăn"],
          ],
        ),
      ),
    ),
    uiSplit(
      "ui-customer-analysis",
      uiPanel("Lịch sử mua hàng", uiBars([27, 37, 43, 58, 64, 82])),
      uiPanel(
        "Tình hình kinh doanh",
        uiStats([
          ["Doanh số 12 tháng", "12,4 tỷ"],
          ["Sản lượng 12 tháng", "2.947 tấn"],
        ]),
      ),
    ),
  );
}

function crmWorkspace(main) {
  main.append(
    node("p", "ui-filters", "Khách hàng A　·　Lịch sử tương tác"),
    uiStats([
      ["Tương tác", "86"],
      ["Cuộc gọi", "34"],
      ["Thăm khách", "28"],
      ["Công việc", "12"],
    ]),
    node("p", "ui-tabs", "Hoạt động　　Lịch làm việc　　Công việc　　Follow-up"),
    uiPanel(
      "Danh sách hoạt động",
      uiTable(
        ["Hoạt động", "Ngày", "Phụ trách", "Trạng thái"],
        [
          ["Gọi xác nhận đơn", "12/06", "Sales A", "Đã hoàn tất"],
          ["Thăm khách hàng", "15/06", "Sales A", "Đã lên lịch"],
          ["Lịch làm việc", "17/06", "Sales A", "Đã lên lịch"],
          ["Theo dõi công việc", "18/06", "Sales B", "Đang xử lý"],
          ["Follow-up", "20/06", "Sales B", "Cần thực hiện"],
        ],
      ),
    ),
  );
}

function salesWorkspace(main) {
  main.append(
    node("p", "ui-filters", "Dashboard tổng quan　·　6 tháng gần nhất"),
    uiStats([
      ["Doanh số (YTD)", "850 tỷ", "+12,5%"],
      ["Sản lượng (YTD)", "52.430 tấn", "+10,8%"],
      ["Khách hàng hoạt động", "360", "+5,0%"],
      ["Đạt kế hoạch", "85%", "Đang theo dõi"],
    ]),
    uiSplit(
      "ui-dashboard-charts",
      uiPanel("Doanh số & sản lượng", uiBars([30, 50, 45, 72, 78, 94])),
      uiPanel(
        "Theo khu vực",
        uiTable(
          ["Khu vực", "Tỷ đồng"],
          [
            ["Bắc", "185"],
            ["Trung", "245"],
            ["Nam", "420"],
          ],
        ),
      ),
      uiPanel("Cơ cấu doanh số", uiBreakdown()),
    ),
    uiPanel(
      "Hiệu quả theo khu vực",
      uiTable(
        ["Khu vực", "Doanh số", "Sản lượng"],
        [
          ["Miền Nam", "420 tỷ", "25.400 tấn"],
          ["Miền Trung", "245 tỷ", "16.800 tấn"],
          ["Miền Bắc", "185 tỷ", "10.230 tấn"],
        ],
      ),
    ),
  );
}

const workspaces = {
  volume: volumeReport,
  customer: customerProfile,
  crm: crmWorkspace,
  dashboard: salesWorkspace,
};

function workspace(view) {
  const screen = node("div", "ui-screen ui-" + view);
  const sidebar = node("div", "ui-sidebar");
  sidebar.append(node("b", "", "BSDO"), node("small", "", "Business Platform"));
  const sections = [
    ["dashboard", "Tổng quan"],
    ["sales", "Doanh số"],
    ["volume", "Sản lượng"],
    ["customer", "Khách hàng"],
    ["crm", "CRM"],
    ["reports", "Báo cáo"],
  ];
  sections.forEach(([key, label]) => {
    sidebar.append(node("span", key === view ? "ui-selected" : "", label));
  });
  const main = node("div", "ui-main");
  const header = node("header", "ui-header");
  header.append(node("b", "", workspaceTitles[view]), node("span", "", "Sales Miền Nam"));
  main.append(header);
  workspaces[view](main);
  screen.append(sidebar, main);
  return screen;
}

function appMain(art, view) {
  const app = art.querySelector(".app");
  const overlay = node("div", "screen-overlay");
  app.replaceChildren(workspace(view), overlay);
  return overlay;
}

function openingWindow(fragment, index) {
  const label = fragment.querySelector("strong").textContent;
  const contents = [
    () =>
      uiTable(
        ["Kỳ", "Doanh số"],
        [
          ["T1", "128 tỷ"],
          ["T2", "142 tỷ"],
        ],
      ),
    () => uiBars([30, 45, 37, 68, 75, 97]),
    () =>
      uiTable(
        ["Hồ sơ", "Khu vực"],
        [
          ["Khách hàng A", "Long An"],
          ["Khách hàng B", "Đồng Nai"],
        ],
      ),
    () =>
      uiTable(
        ["Hoạt động", "Ngày"],
        [
          ["Cuộc gọi", "12/06"],
          ["Thăm khách", "15/06"],
        ],
      ),
  ];
  fragment.replaceChildren(node("strong", "", label), contents[index]());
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
  const main = appMain(art, "volume");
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
  const overlay = appMain(art, "customer");
  overlay.parentElement.dataset.stage = stage;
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
  const overlay = appMain(art, "crm");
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
  const overlay = appMain(art, "dashboard");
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
    art.querySelector(".subject").remove();
    art.querySelectorAll(".fragment").forEach(openingWindow);
    if (stage === "merge") art.classList.add("open-merge");
    if (stage === "1") revealCount(art, ".fragment", 2);
    if (Number(stage) < 3 || stage === "merge") art.querySelector(".breaks").remove();
    if (stage === "merge") art.append(node("div", "merge-light"));
  } else if (kind === "hero") {
    if (stage === "build") art.querySelector(".wordmark").remove();
    art.classList.add(`hero-${stage}`);
  } else if (kind === "modules") {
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
    appMain(art, "dashboard");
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
    "Lời đọc theo hinh.docx. Giao diện được dựng lại chính diện theo bố cục tham chiếu. Mỗi phần có hình gốc để đối chiếu và các khung triển khai theo lời đọc. Timecode mm:ss:ff dựa trên bản đọc tham chiếu Adam nam miền Nam. Mốc ra là điểm chuyển sang khung kế.",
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
  const view = {
    "04": "volume",
    "05": "customer",
    "06": "crm",
    "07": "dashboard",
    "08": "dashboard",
  }[chapter.chapter];
  if (view) {
    const sample = node("figure", "workspace-preview");
    sample.append(workspace(view), node("figcaption", "", "Màn hình dựng lại · Dữ liệu minh họa"));
    copy.append(figure);
    grid.append(sample, copy);
  } else {
    grid.append(figure, copy);
  }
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
