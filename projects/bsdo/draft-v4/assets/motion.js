(() => {
  const draw = {
    1({ tl, reveal, select, cue, cut }) {
      reveal(".employee", cut, { y: 7 });
      reveal(".scatter", cut + 0.12, { y: 7, stagger: 0.24 });
      reveal(".breaks", cue("scattered", 0.49));
      reveal(".break-mark", cue("scattered", 0.6), { scale: 0.8, stagger: 0.29 });
      tl.to(
        select(".employee"),
        { scale: 1.035, duration: 1.65, ease: "sine.inOut" },
        cue("unified"),
      );
    },
    2({ tl, reveal, select, cut, cue }) {
      reveal(".laptop", cut, { y: 11, scale: 0.9, duration: 0.49 });
      tl.to(
        select(".laptop"),
        { scale: 1.065, duration: 4.4, ease: "sine.inOut" },
        cue("platform", 0.12),
      );
    },
    3({ reveal, cue, cut }) {
      reveal(".module-brand", cut, { scale: 0.91 });
      [0.08, 0.21, 0.32, 0.51, 0.68, 0.8].forEach((fraction, i) => {
        reveal(`.m${i + 1}`, cue("modules", fraction), { y: 9, scale: 0.94 });
      });
      reveal(".module-lines", cue("linked"));
    },
    4({ tl, reveal, select, cue, cut, bars }) {
      const revenue = cue("revenue");
      const volume = cue("volume");
      reveal(".app", cut, { y: 9, scale: 0.95 });
      reveal(".revenue-pane", revenue);
      tl.fromTo(
        select(".revenue-pane"),
        { scale: 0.96 },
        { scale: 1.025, duration: 0.47, ease: "power2.out" },
        revenue,
      );
      bars(".revenue-pane .bar", revenue + 0.13);
      reveal(".revenue-pane .trend", revenue + 0.49);
      reveal(".revenue-pane .metric-value, .revenue-pane .metric-growth", volume - 0.7, {
        duration: 0.2,
      });
      tl.set(select(".revenue-pane, .revenue-title"), { opacity: 0 }, volume);
      tl.set(select(".revenue-nav"), { backgroundColor: "transparent", fontWeight: "400" }, volume);
      tl.set(select(".volume-nav"), { backgroundColor: "#2a7553", fontWeight: "700" }, volume);
      reveal(".volume-title, .volume-pane", volume);
      bars(".volume-pane .bar", volume + 0.06);
      reveal(".volume-pane .metric-value, .volume-pane .metric-growth", volume + 0.55);
      reveal(".volume-pane .target-strip", cue("volume", 0.21), { y: 5 });
      reveal(".volume-pane .filter-strip:not(.target-strip)", cue("volume", 0.42), { y: 5 });
      reveal(".target-line", cue("targets", 0.44), { scaleX: 0, duration: 0.52 });
      tl.to(
        select(".target-strip span:last-child"),
        { backgroundColor: "#c5ecd3", duration: 0.32 },
        cue("targets"),
      );
    },
    5({ tl, reveal, select, cue, cut }) {
      reveal(".team-profile", cut, { y: 13 });
      reveal(".progress-fill", cue("rep", 0.47), { scaleX: 0, duration: 0.56 });
      reveal(".profile-value", cue("rep", 0.76), { y: 4 });
      const pullback = cue("manager");
      tl.to(select(".team-profile"), { opacity: 0, scale: 0.59, y: 31, duration: 0.32 }, pullback);
      reveal(".org", pullback + 0.18, { scale: 1.06, duration: 0.31 });
      reveal(".org-lines, .org-card", pullback + 0.26, { y: 5, stagger: 0.12 });
      const assign = cue("manager", 0.73);
      tl.set(select(".rep-b"), { backgroundColor: "#e0f7ea", borderColor: "#2c925b" }, assign);
      reveal(".checkmark, .assignment", assign, { y: 4, stagger: 0.13 });
    },
    6({ tl, reveal, select, cue, cut, popupSequence }) {
      reveal(".app", cut, { y: 5, duration: 0.26 });
      reveal(".customer-card", cue("profile", 0.22), { scale: 0.91 });
      const click = cue("details") - 0.25;
      reveal(".cursor", click - 0.43, { x: 55, y: 16, duration: 0.37 });
      tl.to(select(".cursor"), { scale: 0.82, duration: 0.08, repeat: 1, yoyo: true }, click);
      tl.to(select(".cursor"), { opacity: 0, duration: 0.16 }, click + 0.18);
      tl.to(select(".customer-card"), { scale: 0.66, y: 15, duration: 0.28 }, click);
      reveal(".customer-links", click + 0.19);
      ["info", "farm", "history", "products", "sales", "volume"].forEach((key, i) => {
        const fraction = [0, 0.07, 0.35, 0.57, 0.79, 0.89][i];
        reveal(`[data-detail="${key}"]`, cue("details", fraction), { y: 4, duration: 0.24 });
      });
      tl.to(
        select(".detail-grid, .customer-card, .customer-links"),
        { opacity: 0, duration: 0.18 },
        cue("overview"),
      );
      popupSequence([
        ["overview", cue("overview")],
        ["needs", cue("needs")],
        ["potential", cue("potential")],
      ]);
    },
    7({ tl, reveal, select, cue, cut, popupSequence }) {
      reveal(".app", cut, { y: 8 });
      reveal(".crm-history", cut + 0.15, { x: -6 });
      const entries = [
        ["call", cue("calls", 0.55)],
        ["visit", cue("calls", 0.71)],
        ["meeting", cue("calls", 0.87)],
        ["schedule", cue("schedule", 0.05)],
        ["task", cue("schedule", 0.34)],
        ["reminder", cue("schedule", 0.67)],
      ];
      popupSequence(entries);
      entries.forEach(([key, at]) => reveal(`[data-event="${key}"]`, at, { x: 5, duration: 0.18 }));
      const history = cue("history", 0.38);
      reveal(".crm-summary", history + 0.22, { x: 7 });
      tl.to(select('[data-popup="reminder"]'), { opacity: 0, duration: 0.2 }, history);
      tl.to(select(".crm-history"), { backgroundColor: "#d4f1e0", duration: 0.28 }, history + 0.16);
    },
    8({ tl, reveal, select, cue, cut, bars }) {
      reveal(".app", cut, { y: 9 });
      reveal(".levels, .stat, .dashboard-chart", cue("metrics", 0.12), { y: 5, stagger: 0.11 });
      bars(".bar", cue("metrics", 0.33));
      reveal(".trend", cue("metrics", 0.48));
      reveal(".kpi-number", cue("metrics", 0.6), { y: 4, stagger: 0.09 });
      const data = [
        ["32,8 tỷ", "1.460 tấn", "320", "40,0 tỷ"],
        ["12,6 tỷ", "580 tấn", "118", "14,0 tỷ"],
        ["4,2 tỷ", "175 tấn", "42", "5,0 tỷ"],
        ["1,20 tỷ", "82 tấn", "1", "1,50 tỷ"],
      ];
      [0, 0.25, 0.48, 0.68].forEach((fraction, i) => {
        const at = cue("levels", fraction);
        tl.set(select(".levels span"), { backgroundColor: "#e5f4eb", color: "#245740" }, at);
        tl.set(select(`[data-level="${i}"]`), { backgroundColor: "#1b744e", color: "#fff" }, at);
        if (i > 0) {
          select(".kpi-number").forEach((element, j) =>
            tl.set(element, { textContent: data[i][j] }, at),
          );
          tl.to(
            select(".bar"),
            { scaleY: (j) => 0.57 + ((j + i) % 4) * 0.14, duration: 0.21, stagger: 0.02 },
            at,
          );
        }
      });
      tl.to(
        select(".stat"),
        { borderColor: "#53a97c", duration: 0.4, stagger: 0.1 },
        cue("decisions"),
      );
    },
    9({ tl, reveal, select, cue, duration }) {
      ["search", "understand", "proactive", "efficient"].forEach((key) => {
        reveal(`[data-value="${key}"]`, cue(key), { y: 9, scale: 0.94 });
      });
      tl.to(select(".benefits"), { opacity: 0, duration: 0.19 }, duration - 0.19);
    },
    10({ reveal, cue }) {
      reveal(".closing p", cue("tagline"), { y: 6, duration: 0.32 });
    },
  };

  function timeline(duration) {
    return gsap.timeline({ paused: true }).to({}, { duration, ease: "none" }, 0);
  }

  function register(id, tl) {
    window.__timelines ??= {};
    window.__timelines[id] = tl;
  }

  function mount(number) {
    const id = `scene-${String(number).padStart(2, "0")}`;
    const art = document.getElementById(`${id}-art`);
    if (!art) throw new Error(`Missing BSDO scene artwork: ${id}`);
    const { cut, cues, duration } = window.bsdoCues[number];
    const tl = timeline(duration);
    const select = (selector) => Array.from(art.querySelectorAll(selector));
    const cue = (key, fraction = 0) => cues[key].at + cues[key].duration * fraction;
    const reveal = (selector, at, options = {}) => {
      const { duration = 0.26, stagger = 0, ...from } = options;
      const to = Object.fromEntries(
        Object.keys(from).map((key) => [key, key.startsWith("scale") ? 1 : 0]),
      );
      tl.fromTo(
        select(selector),
        { opacity: 0, ...from },
        { opacity: 1, ...to, duration, stagger, ease: "power2.out" },
        at,
      );
    };
    const bars = (selector, at) =>
      reveal(selector, at, { scaleY: 0, duration: 0.36, stagger: 0.06 });
    const popupSequence = (entries) =>
      entries.forEach(([key, at], i) => {
        const previous = entries[i - 1]?.[0];
        if (previous)
          tl.to(select(`[data-popup="${previous}"]`), { opacity: 0, duration: 0.12 }, at - 0.12);
        reveal(`[data-popup="${key}"]`, at, { y: 6, duration: 0.18 });
      });

    if (cut) {
      tl.set(select(".title"), { opacity: 0 }, cut);
      tl.set(select(".content"), { opacity: 1 }, cut);
    }
    draw[number]({ tl, select, reveal, bars, cue, cut, duration, popupSequence });
    register(id, tl);
  }

  window.bsdo = { mount, root: (duration) => register("main", timeline(duration)) };
})();
