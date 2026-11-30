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

function appMain(art, title) {
  const main = art.querySelector(".app-main");
  const bar = main.querySelector(".app-bar");
  setText(bar, "b", title);
  main.replaceChildren(bar);
  return main;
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
  revenue: ["Doanh số", "1.256 tỷ VNĐ", "Tổng doanh số", "chart"],
  volume: ["Sản lượng", "28.450 tấn", "Tổng sản lượng", "chart"],
  kpi: ["KPI", "92%", "Mức hoàn thành", "progress"],
  growth: ["Tăng trưởng", "+12,8%", "So với kỳ trước", "chart"],
  time: ["Thời gian", "T1 → T6", "6 kỳ báo cáo", "choice"],
  region: ["Khu vực", "Bắc · Trung · Nam", "3 khu vực", "choice"],
  province: ["Tỉnh thành", "Đồng Nai", "Địa bàn minh họa", "choice"],
  product: ["Sản phẩm", "Thức ăn · Thú y", "2 nhóm sản phẩm", "choice"],
  client: ["Khách hàng", "Khách hàng A", "Lọc theo hồ sơ", "choice"],
  trend: ["Xu hướng", "Qua 6 kỳ", "Theo dõi biến động", "chart"],
  compare: ["So sánh kết quả", "92% / 100%", "Kết quả / mục tiêu", "compare"],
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
  const main = appMain(art, "Phân tích kinh doanh");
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
    meter.style.setProperty("--progress", stage === "goal" ? "100%" : "92%");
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

function teamArt(art, stage) {
  const main = appMain(art, "Đội ngũ kinh doanh");
  art.querySelector(".art-caption")?.remove();
  if (stage === "region" || stage === "progress") {
    const profile = tile("Nhân viên B", "Phụ trách khu vực Miền Trung", "team-profile-detail");
    if (stage === "progress") {
      profile.append(node("b", "detail-value", "80%"), node("span", "", "Kết quả thực hiện"));
      const meter = node("div", "meter");
      meter.style.setProperty("--progress", "80%");
      meter.append(node("i"));
      profile.append(meter);
    }
    main.append(profile);
    return;
  }
  const team = node("div", "team-detail");
  if (stage !== "work") team.append(tile("Quản lý", "", "team-lead"));
  const reps = node("div", "team-reps");
  ["Nhân viên A", "Nhân viên B", "Nhân viên C"].forEach((name, index) => {
    const selected = stage === "assign" && index === 1;
    reps.append(
      tile(
        name + (selected ? " ✓" : ""),
        ["Miền Bắc", "Miền Trung", "Miền Nam"][index],
        selected ? "active-detail" : "",
      ),
    );
  });
  team.append(reps);
  if (stage === "work")
    team.append(tile("Theo dõi công việc", "Việc của các khu vực", "team-task"));
  if (stage === "assign") team.append(tile("Nhiệm vụ", "Phát triển 5 khách hàng mới", "team-task"));
  main.append(team);
}

function customerArt(art, stage) {
  const pin = art.querySelector(".customer-pin");
  const board = art.querySelector(".customer-board");
  if (stage === "empty") {
    pin.remove();
    board.remove();
    return;
  }
  if (stage === "pick" || stage === "click") {
    pin.classList.add("customer-pick");
    pin.querySelector(".glass span").remove();
    board.remove();
    const pointer = node("div", "detail-pointer", "➤");
    pointer.ariaHidden = "true";
    if (stage === "click") pin.classList.add("customer-click");
    pin.append(pointer);
    return;
  }
  const fields = ["info", "farm", "history", "product", "revenue", "volume"];
  const count = fields.indexOf(stage) + 1;
  if (count) {
    revealCount(board, ".glass", count);
    board.children[count - 1].classList.add("active-detail");
  } else {
    board.remove();
    const focusText = {
      overview: ["Tổng quan khách hàng", "Một hồ sơ duy nhất."],
      needs: ["Nhu cầu khách hàng", "Giao hàng đúng lịch."],
      potential: ["Tiềm năng phát triển", "Mở rộng quy mô trang trại."],
    }[stage];
    if (focusText)
      art.querySelector(".app-main").append(tile(...focusText, "customer-overlay active-detail"));
  }
}

const crmActions = {
  call: ["Cuộc gọi", "Đã ghi nhận"],
  visit: ["Thăm khách", "Đã hẹn ngày"],
  meeting: ["Cuộc họp", "Đã lên lịch"],
  schedule: ["Lịch làm việc", "Lịch hẹn sắp tới"],
  task: ["Công việc", "Đang theo dõi"],
  reminder: ["Nhắc chăm sóc", "Việc tiếp theo"],
};

function crmArt(art, stage) {
  const list = art.querySelector(".crm-actions");
  const calendar = art.querySelector(".calendar");
  list.replaceChildren();
  calendar.querySelector(".selected")?.classList.remove("selected");
  if (stage === "history") {
    calendar.remove();
    list.classList.add("crm-history-detail");
    list.append(node("b", "", "Lịch sử tương tác"));
    ["Cuộc gọi", "Thăm khách", "Cuộc họp"].forEach((label) => {
      list.append(tile(label, "Đã ghi nhận"));
    });
  } else if (stage !== "home") {
    const day = { call: 9, visit: 17, meeting: 19, schedule: 20, task: 20, reminder: 22 }[stage];
    calendar.children[day - 1].classList.add("selected");
    list.append(tile(...crmActions[stage], "active-detail"));
  }
}

function dashboardArt(art, stage) {
  const main = art.querySelector(".app-main");
  const cards = main.querySelector(".metrics");
  const labels = ["Doanh số", "Sản lượng", "Khách hàng", "Hiệu quả"];
  const defaults = ["32,8 tỷ", "1.460 tấn", "320", "92%"];
  const rows = {
    region: ["12,6 tỷ", "580 tấn", "118", "90%"],
    branch: ["4,2 tỷ", "175 tấn", "42", "86%"],
    customer: ["1,20 tỷ", "82 tấn", "1", "95%"],
  };
  const activeLevel = { nation: 0, region: 1, branch: 2, customer: 3, analysis: 3, decision: 3 }[
    stage
  ];
  const values = rows[stage] || (activeLevel === 3 ? rows.customer : defaults);
  const shown = { base: 0, revenue: 1, volume: 2, client: 3, performance: 4 }[stage] ?? 4;
  const levels = main.querySelector(".levels");
  levels.replaceChildren(
    ...["Toàn quốc", "Khu vực", "Chi nhánh", "Khách hàng"].map((name, i) =>
      node(i === activeLevel ? "b" : "span", "", name),
    ),
  );
  cards.replaceChildren(...labels.map((label, i) => tile(i < shown ? values[i] : "—", label)));
  if (shown && ["revenue", "volume", "client", "performance"].includes(stage)) {
    cards.children[shown - 1].classList.add("active-detail");
  }
  const oldChart = main.querySelector(".chart");
  if (!shown) {
    oldChart.remove();
    return;
  }
  const bars = {
    region: [29, 42, 47, 57, 70, 86],
    branch: [45, 50, 43, 68, 77, 81],
    customer: [21, 36, 47, 66, 60, 89],
  };
  oldChart.replaceWith(chart(bars[stage] || (activeLevel === 3 ? bars.customer : undefined)));
  art.classList.toggle("dashboard-decision", stage === "analysis" || stage === "decision");
  if (stage === "decision") cards.lastElementChild.classList.add("active-detail");
}

function renderArtwork(templates, chapter, frame) {
  const art = templates.querySelector(`#frame-${chapter.art}`).cloneNode(true);
  art.id = `art-${frame.frame}`;
  art.classList.add("detail-art");
  const [kind, stage] = frame.visual.split(":");
  if (kind === "chapter") {
    art.replaceChildren(node("div", "light"), node("div", "detail-chapter-title", stage));
  } else if (kind === "open") {
    if (stage === "merge") art.classList.add("open-merge");
    if (stage === "1") revealCount(art, ".fragment", 2);
    if (Number(stage) < 3 || stage === "merge") art.querySelector(".breaks").remove();
    if (stage === "merge") art.append(node("div", "merge-light"));
  } else if (kind === "hero") {
    if (stage === "build") art.querySelector(".wordmark").remove();
    art.classList.add(`hero-${stage}`);
  } else if (kind === "modules") {
    if (stage !== "link") {
      art.querySelector(".module-links").remove();
      revealCount(art, ".modules .glass", Number(stage));
    }
  } else if (kind === "metric") {
    metricArt(art, stage);
  } else if (kind === "team") {
    teamArt(art, stage);
  } else if (kind === "customer") {
    customerArt(art, stage);
  } else if (kind === "crm") {
    crmArt(art, stage);
  } else if (kind === "dash") {
    dashboardArt(art, stage);
  } else if (kind === "benefits") {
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
    "Timecode theo mm:ss:ff, mốc ra là điểm chuyển sang khung kế. Mốc cụm lời lấy từ bản đọc Adam nam miền Nam; các điểm chia trong câu được căn theo nhận dạng từ cục bộ và là mốc tham chiếu khi dựng. Số liệu và giao diện là minh họa.",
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

async function render() {
  const [source, beats] = await Promise.all([fetch("../index.html"), fetch("frames.json")]);
  if (!source.ok || !beats.ok) throw new Error("Không đọc được storyboard và dữ liệu mốc.");
  const templates = new DOMParser().parseFromString(await source.text(), "text/html");
  const photo = templates.querySelector(".subject");
  photo.setAttribute("src", "../" + photo.getAttribute("src"));
  const data = await beats.json();
  root.append(renderCover(templates, data));
  let pageNumber = 2;
  data.chapters.forEach((chapter) => {
    for (let i = 0; i < chapter.frames.length; i += 3) {
      const page = node("section", "sheet detail-sheet");
      if (!i) page.id = "chapter-" + chapter.chapter;
      const header = node("header", "detail-header");
      header.append(
        node("h2", "", chapter.chapter + " · " + chapter.title),
        node("span", "", "BSDO V5 / " + pageNumber++),
      );
      page.append(header);
      const rows = chapter.frames
        .slice(i, i + 3)
        .map((frame) => renderFrame(templates, chapter, frame));
      page.append(...rows);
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
