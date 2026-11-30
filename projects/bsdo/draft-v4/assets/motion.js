(() => {
  const draw = {
    1({ tl, reveal, select, cue }) {
      const gather = cue("unified", 0.43);
      reveal(".scatter", 0, { y: 13, scale: 0.91, duration: 0.47, stagger: 0.17 });
      reveal(".intro-heading, .intro-signal", 0.49, { y: 8, duration: 0.42, stagger: 0.1 });
      tl.to(
        select(".intro-heading, .intro-signal"),
        { opacity: 0, y: -9, duration: 0.3 },
        gather - 0.07,
      );
      tl.to(
        select(".scatter span, .scatter small"),
        {
          opacity: 0,
          duration: 0.17,
          ease: "sine.inOut",
        },
        gather + 0.25,
      );
      tl.to(
        select(".scatter"),
        {
          x: (i) => [172, -171, 181, -178][i],
          y: (i) => [110, 99, -89, -77][i],
          scale: 0.14,
          duration: 0.81,
          stagger: 0.035,
          ease: "power3.inOut",
        },
        gather,
      );
      tl.to(select(".scatter"), { opacity: 0, duration: 0.23, stagger: 0.035 }, gather + 0.56);
      reveal(".intro-seed", gather + 0.7, { scale: 0.4, duration: 0.24 });
      tl.to(select(".intro-seed"), { scale: 1.52, opacity: 0, duration: 0.3 }, gather + 0.94);
      reveal(".intro-device", gather + 0.88, { y: 13, scale: 0.61, duration: 0.57 });
      reveal(".intro-brand", gather + 1.23, { y: 8, duration: 0.34 });
    },
    2({ tl, reveal, select, voiceStart }) {
      tl.to(
        select(".intro-device"),
        {
          scale: 1.036,
          duration: 1.44,
          repeat: 1,
          yoyo: true,
          ease: "sine.inOut",
        },
        0.18,
      );
      tl.to(
        select(".intro-device"),
        {
          x: -91,
          scale: 0.73,
          duration: 0.69,
          ease: "power3.inOut",
        },
        voiceStart + 2.71,
      );
      [3.52, 4.22, 4.74].forEach((at, i) => {
        reveal(`.intro-pillar:nth-child(${i + 1})`, voiceStart + at, {
          x: 19,
          y: 4,
          duration: 0.39,
        });
      });
    },
    3({ reveal, cue, cut, voiceStart }) {
      reveal(".module-brand", cut, { scale: 0.91, duration: 0.32 });
      // The last icon is already at rest by the 19-second review point.
      [0.18, 0.72, 1.34, 2.04, 2.66, 3.22].forEach((at, i) => {
        reveal(`.m${i + 1}`, voiceStart + at, { y: 8, duration: 0.3 });
      });
      reveal(".module-lines", cue("linked"), { duration: 0.43 });
    },
    4({ tl, reveal, select, cut, voiceStart }) {
      reveal(".app", cut, { y: 10, scale: 0.96, duration: 0.42 });
      const entries = [
        ["revenue", 0.22],
        ["volume", 1.62],
        ["kpi", 2.1],
        ["growth", 2.96],
        ["time", 3.58],
        ["area", 4.02],
        ["province", 4.4],
        ["products", 4.88],
        ["customer", 5.7],
        ["trend", 6.74],
        ["compare", 7.56],
        ["target", 9.16],
      ];
      entries.forEach(([key, offset], index) => {
        const at = voiceStart + offset;
        const card = `[data-focus="${key}"]`;
        if (index > 0) {
          const previous = `[data-focus="${entries[index - 1][0]}"]`;
          tl.to(
            select(previous),
            { opacity: 0, y: -3, duration: 0.11, ease: "power1.in" },
            at - 0.11,
          );
        }
        reveal(card, at, { y: 9, scale: 0.979, duration: 0.25 });
        const bars = select(`${card} .focus-bars i`);
        if (bars.length) {
          tl.fromTo(
            bars,
            { scaleY: 0.02 },
            {
              scaleY: 1,
              duration: 0.3,
              stagger: 0.03,
              ease: "power3.out",
            },
            at + 0.06,
          );
        }
        const meter = select(`${card} .focus-meter i`);
        if (meter.length) {
          tl.fromTo(
            meter,
            { scaleX: 0 },
            { scaleX: 1, duration: 0.37, ease: "power3.out" },
            at + 0.07,
          );
        }
      });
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
    6({ tl, reveal, select, cue, cut, popupSequence, voiceStart }) {
      reveal(".app", cut, { y: 8, scale: 0.975, duration: 0.4 });
      reveal(".customer-card", cue("profile", 0.22), { y: 8, scale: 0.94, duration: 0.39 });
      const click = cue("details") - 0.48;
      reveal(".cursor", click - 0.47, { x: 47, y: 19, duration: 0.4 });
      tl.to(select(".cursor"), { scale: 0.86, duration: 0.1 }, click);
      tl.to(select(".cursor"), { opacity: 0, duration: 0.13 }, click + 0.1);
      tl.set(select(".click-ring"), { opacity: 0.72, scale: 0.56 }, click);
      tl.to(
        select(".click-ring"),
        {
          opacity: 0,
          scale: 2.12,
          duration: 0.36,
          ease: "power2.out",
        },
        click,
      );
      tl.to(
        select(".customer-card"),
        {
          scale: 0.69,
          x: -133,
          y: -85,
          duration: 0.42,
          ease: "power3.inOut",
        },
        click + 0.03,
      );

      const details = [
        ["info", cue("details") + 0.02],
        ["farm", voiceStart + 3.86],
        ["history", voiceStart + 5.5],
        ["products", voiceStart + 6.38],
        ["sales", voiceStart + 7.4],
        ["volume", voiceStart + 7.96],
      ];
      details.forEach(([key, at]) => {
        reveal(`[data-detail="${key}"]`, at, { y: 9, scale: 0.96, duration: 0.32 });
      });
      const overview = cue("overview");
      tl.to(select(".detail-grid"), { opacity: 0, y: -4, duration: 0.17 }, overview);
      popupSequence([
        ["overview", overview + 0.17],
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
      tl.to(
        select(".trend"),
        { stroke: "#136b42", strokeWidth: 4, duration: 0.38, ease: "sine.inOut" },
        cue("decisions", 0.58),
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
    const { cut, cues, duration, voice_start: voiceStart } = window.bsdoCues[number];
    const tl = timeline(duration);
    const select = (selector) => Array.from(art.querySelectorAll(selector));
    const cue = (key, fraction = 0) => cues[key].at + cues[key].duration * fraction;
    const reveal = (selector, at, options = {}) => {
      const { duration = 0.34, stagger = 0, ...from } = options;
      const to = Object.fromEntries(
        Object.keys(from).map((key) => [key, key.startsWith("scale") ? 1 : 0]),
      );
      tl.fromTo(
        select(selector),
        { opacity: 0, ...from },
        { opacity: 1, ...to, duration, stagger, ease: "power3.out" },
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
        reveal(`[data-popup="${key}"]`, at, { y: 8, scale: 0.97, duration: 0.25 });
      });

    if (cut && select(".title").length) {
      tl.to(
        select(".title h1, .title .subhead, .title .accent"),
        {
          opacity: 0,
          y: -5,
          duration: 0.14,
          ease: "sine.inOut",
        },
        cut - 0.14,
      );
      tl.set(select(".title"), { opacity: 0 }, cut);
      tl.set(select(".content"), { opacity: 1 }, cut);
    }
    draw[number]({ tl, select, reveal, bars, cue, cut, duration, popupSequence, voiceStart });
    register(id, tl);
  }

  window.bsdo = { mount, root: (duration) => register("main", timeline(duration)) };
})();
