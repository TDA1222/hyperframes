(() => {
  const { gsap, bsdoPlan } = window;
  const main = gsap.timeline({ paused: true });
  window.__timelines.main = main;

  function fade(tl, node, at, duration = 0.29, from = {}) {
    tl.fromTo(
      node,
      { opacity: 0, ...from },
      { opacity: 1, y: 0, x: 0, scale: 1, duration, ease: "power3.out" },
      at,
    );
  }

  function opening(tl, one, all, at) {
    all(".fragment").forEach((card, i) => {
      fade(tl, card, 0.08 + i * 0.24, 0.72, {
        x: (i % 2 ? 1 : -1) * 75,
        y: i < 2 ? -17 : 17,
        scale: 0.9,
      });
    });
    fade(tl, one(".problem"), at(2), 0.52, { y: 17 });
    tl.fromTo(
      all(".broken path, .broken text"),
      { opacity: 0 },
      { opacity: 0.8, duration: 0.38, stagger: 0.13, ease: "sine.out" },
      at(3),
    );
    tl.to(one(".problem em"), { color: "#f9fff8", duration: 0.55, yoyo: true, repeat: 1 }, at(4));
    tl.to(
      [one(".problem"), one(".broken")],
      { opacity: 0, duration: 0.35, ease: "sine.inOut" },
      5.92,
    );
  }

  function platform(tl, one, all, at) {
    const destinations = [
      [189, 73],
      [-178, 70],
      [191, -76],
      [-191, -74],
    ];
    all(".fragment").forEach((card, i) => {
      const dx = destinations[i][0];
      const dy = destinations[i][1];
      tl.to(
        card,
        {
          x: dx * 0.48,
          y: dy * 1.05,
          scale: 0.83,
          rotation: i % 2 ? -11 : 11,
          duration: 0.42,
          ease: "sine.in",
        },
        i * 0.035,
      );
      tl.to(
        card,
        {
          x: dx,
          y: dy,
          scale: 0.2,
          rotation: 0,
          opacity: 0,
          duration: 0.46,
          ease: "power2.in",
          overwrite: false,
        },
        0.42 + i * 0.035,
      );
    });
    tl.fromTo(
      one(".laptop"),
      { opacity: 0, scale: 0.82, y: 18, filter: "brightness(1.42)" },
      { opacity: 1, scale: 1, y: 0, filter: "brightness(1)", duration: 0.74, ease: "expo.out" },
      at(7) + 0.14,
    );
    fade(tl, one(".intro-line"), at(8), 0.46, { y: 8 });
  }

  function modules(tl, one, all, at) {
    fade(tl, one(".hub"), 0.03, 0.38, { y: 9, scale: 0.95 });
    all(".module").forEach((card, i) => {
      const enter = i === 5 ? at(16) - 0.43 : at(11 + i);
      fade(tl, card, enter, 0.27, { x: i > 2 ? 18 : -18 });
    });
    const paths = all(".wires path");
    paths.forEach((path, i) => {
      const length = path.getTotalLength() + 2;
      tl.fromTo(
        path,
        { strokeDasharray: length, strokeDashoffset: length },
        { strokeDashoffset: 0, duration: 0.45, ease: "power2.inOut" },
        at(17) + i * 0.07,
      );
    });
  }

  function analysis(tl, one, all, at, timing) {
    const mask = one(".type-mask");
    tl.fromTo(
      one(".type-bars"),
      { x: -40 },
      { x: 24, duration: timing.lead, ease: "sine.inOut" },
      0,
    );
    tl.to(
      mask.querySelector("svg"),
      { scale: 9, transformOrigin: "62% 55%", duration: 0.56, ease: "expo.in" },
      0.36,
    );
    tl.to(mask, { opacity: 0, duration: 0.3, ease: "sine.inOut" }, 0.8);
    all(".keyword").forEach((card, i) => {
      const start = at(19 + i);
      const next = i < 10 ? at(20 + i) : 10.65;
      tl.fromTo(
        card,
        { opacity: 0, y: 15, clipPath: "inset(78% 0 0 0 round 12px)" },
        {
          opacity: 1,
          y: 0,
          clipPath: "inset(0% 0 0 0 round 12px)",
          duration: 0.22,
          ease: "power3.out",
        },
        start,
      );
      tl.to(card, { opacity: 0, y: -6, duration: 0.15, ease: "sine.in" }, next - 0.15);
    });
    all(".bars rect").forEach((bar, i) => {
      tl.fromTo(
        bar,
        { scaleY: 0.15, transformOrigin: "50% 100%" },
        { scaleY: 1, duration: 0.43, ease: "power2.out" },
        at(27) + i * 0.026,
      );
    });
  }

  function customer(tl, one, all, at) {
    const selected = one(".person");
    const click = at(33) - 0.34;
    fade(tl, selected, at(32), 0.46, { y: 17, scale: 0.93 });
    tl.fromTo(
      one(".person i"),
      { opacity: 1, scale: 0.55 },
      { opacity: 0, scale: 2.25, duration: 0.38, ease: "power2.out", immediateRender: false },
      click,
    );
    tl.to(
      selected,
      { boxShadow: "0 16px 25px #123f316e", duration: 0.12, ease: "sine.out" },
      click,
    );
    tl.to(
      selected,
      {
        x: -83,
        y: -66,
        scale: 0.86,
        boxShadow: "0 3px 8px #123f3125",
        duration: 0.64,
        ease: "power3.inOut",
      },
      click + 0.11,
    );
    tl.to(one(".search"), { opacity: 0, duration: 0.17 }, click + 0.11);
    all(".profile-grid .panel").forEach((card, i) =>
      fade(tl, card, at(35 + i), 0.42, { y: 16, scale: 0.96 }),
    );
    const summary = one(".profile-summary");
    const labels = ["Hiểu rõ khách hàng", "Nắm bắt nhu cầu", "Phát hiện tiềm năng phát triển"];
    labels.forEach((label, i) => tl.set(summary, { textContent: label }, at(38 + i)));
    fade(tl, summary, at(38), 0.3, { y: 8 });
  }

  function relationship(tl, one, all, at) {
    const rows = all("li");
    const panels = all(".crm-focus>div");
    [43, 44, 45, 47, 48, 49].forEach((cue, i) => {
      const start = at(cue);
      if (i) tl.to(panels[i - 1], { opacity: 0, duration: 0.13 }, start);
      fade(tl, panels[i], start, 0.28, { y: 9, scale: 0.97 });
      if (i === rows.length) return;
      const row = rows[i];
      tl.fromTo(
        row,
        { opacity: 0, y: -24, scale: 1.05, boxShadow: "0 10px 16px #1565445c" },
        {
          opacity: 1,
          y: 1,
          scale: 0.99,
          boxShadow: "0 1px 2px #15654427",
          duration: 0.34,
          ease: "power1.in",
        },
        start + 0.19,
      );
      tl.to(row, { y: 0, scale: 1, duration: 0.13, ease: "sine.out" }, start + 0.53);
    });
    tl.to(
      one(".crm-columns ol"),
      { backgroundColor: "#c0f3cd", duration: 0.34, yoyo: true, repeat: 1 },
      at(46),
    );
  }

  function dashboard(tl, one, all, _at, timing) {
    const p = timing.phrases;
    const root = one(".dash-stage .app");
    const stats = one(".stats");
    const slices = [stats, ...all(".charts .panel"), one(".regional")];
    fade(tl, root, 0.12, 0.55, { y: 16, scale: 0.95 });
    all(".stats>div").forEach((card, i) => fade(tl, card, p.connect + i * 0.11, 0.34, { y: 9 }));
    slices.slice(1).forEach((slice, i) => fade(tl, slice, p.overview + i * 0.13, 0.4, { y: 8 }));
    const start = p.overview + 0.45;
    const settle = p.monitor - 0.7;
    const flatDetails = all(".app-top, nav span");
    tl.to(flatDetails, { opacity: 0, duration: 0.23, ease: "sine.inOut" }, start);
    tl.to(flatDetails, { opacity: 1, duration: 0.23, ease: "sine.inOut" }, settle + 0.38);
    tl.to(
      root,
      {
        x: -52,
        y: 9,
        rotationX: 37,
        rotationZ: -19,
        scale: 0.67,
        duration: 0.77,
        ease: "power2.inOut",
      },
      start,
    );
    tl.to(
      root,
      { x: 0, y: 0, rotationX: 0, rotationZ: 0, scale: 1, duration: 0.63, ease: "power3.inOut" },
      settle,
    );
    slices.forEach((slice, i) => {
      const z = [120, 70, 70, 24][i];
      tl.to(slice, { z, y: -8, duration: 0.65, ease: "power3.inOut" }, start + 0.17 + i * 0.08);
      tl.to(slice, { z: 0, y: 0, duration: 0.53, ease: "power3.inOut" }, settle + i * 0.025);
    });
    all(".dash-labels span").forEach((label, i) => {
      fade(tl, label, start + 0.65 + i * 0.16, 0.27, { x: i > 1 ? -10 : 10 });
      tl.to(label, { opacity: 0, duration: 0.2 }, settle - 0.08);
    });
    const note = one(".dash-note");
    const cues = [
      [p.monitor, "Theo dõi chỉ số"],
      [p.analysis, "Phân tích xu hướng"],
      [p.decision, "Ra quyết định kịp thời"],
      [p.evidence, "Dựa trên dữ liệu"],
    ];
    cues.forEach(([time, label], i) => {
      tl.set(note, { textContent: label }, time);
      const area = [stats, one(".charts"), one(".regional"), one(".regional")][i];
      tl.fromTo(
        area,
        { outline: "2px solid #299342" },
        { outline: "2px solid #29934200", duration: 0.52, ease: "sine.in", immediateRender: false },
        time,
      );
    });
    fade(tl, note, p.monitor, 0.23, { y: 7 });
  }

  function benefits(tl, one, all, at) {
    all(".benefit").forEach((card, i) => {
      const time = at(58 + i);
      const trace = card.querySelector("rect");
      tl.fromTo(
        card,
        { opacity: 0.19, y: 9 },
        { opacity: 1, y: 0, duration: 0.52, ease: "power3.out" },
        time,
      );
      tl.fromTo(
        trace,
        { strokeDashoffset: 100, opacity: 1 },
        { strokeDashoffset: 0, duration: 0.48, ease: "power2.inOut" },
        time,
      );
      tl.to(trace, { opacity: 0.29, duration: 0.47 }, time + 0.49);
    });
  }

  function spline(a, b, c, d, t) {
    return (
      0.5 *
      (2 * b +
        (-a + c) * t +
        (2 * a - 5 * b + 4 * c - d) * t * t +
        (-a + 3 * b - 3 * c + d) * t * t * t)
    );
  }

  function finale(tl, one, all, at, timing) {
    const lead = timing.lead;
    const slots = [
      [-145.25, -49.75],
      [145.25, -49.75],
      [-145.25, 77.75],
      [145.25, 77.75],
    ];
    all(".flock-card").forEach((card, i) => {
      const [x, y] = slots[i];
      const side = Math.sign(x);
      const poses = [
        [x, y, 0, 0, 1],
        [x + side * 70, y * 1.55, side * 81, -79, 0.87],
        [(i - 1.5) * 43, (i % 2 ? 1 : -1) * 12, (i - 1.5) * 9, 25, 0.75],
        [0, 0, (i - 1.5) * 14, -112, 0.43],
      ];
      const amount = { value: 0 };
      const update = () => {
        const segment = Math.min(2, Math.floor(amount.value));
        const t = amount.value - segment;
        const [left, top, angle, z, scale] = poses[0].map((_, axis) =>
          spline(
            poses[Math.max(0, segment - 1)][axis],
            poses[segment][axis],
            poses[segment + 1][axis],
            poses[Math.min(3, segment + 2)][axis],
            t,
          ),
        );
        gsap.set(card, { x: left, y: top, rotationY: angle, rotationZ: angle * 0.17, z, scale });
      };
      update();
      tl.to(
        amount,
        { value: 3, duration: 1.23, ease: "power1.inOut", onUpdate: update },
        i * 0.042,
      );
      tl.to(card, { opacity: 0, duration: 0.29 }, 1.01 + i * 0.042);
    });
    tl.to(one(".chapter"), { opacity: 0, duration: 0.31, ease: "sine.inOut" }, 0.04);
    tl.fromTo(one(".closing-background"), { opacity: 0 }, { opacity: 1, duration: 0.64 }, 0.08);
    const ring = one(".ring");
    tl.fromTo(
      ring,
      { opacity: 0, scale: 0.25 },
      { opacity: 1, scale: 0.8, duration: 0.35, ease: "expo.out" },
      1.09,
    );
    tl.to(ring, { opacity: 0, scale: 1.42, duration: 0.84, ease: "power2.out" }, 1.44);
    all(".word-tunnel span").forEach((word, i) => {
      const angle = i * Math.PI * (3 - Math.sqrt(5));
      const cycle = 3.05;
      const offset = (i % 8) * 0.105;
      const x = Math.cos(angle) * (290 + (i % 4) * 19);
      const y = Math.sin(angle) * (156 + (i % 5) * 12);
      for (let wave = 0; wave < 2; wave++) {
        const start = lead - 0.06 + offset + cycle * wave;
        const phase = { value: 0 };
        tl.to(
          phase,
          {
            value: 1,
            duration: cycle,
            ease: "none",
            onUpdate: () => {
              const depth = phase.value;
              const reach = 0.47 + 1.24 * depth ** 2.5;
              const clearance = Math.max(Math.abs(x * reach) / 154, Math.abs(y * reach) / 104);
              const edgeFade = gsap.utils.clamp(0, 1, (clearance - 0.95) * 2.8);
              const opacity = Math.min(1, depth * 7) * (1 - depth) * 0.62 * edgeFade;
              gsap.set(word, {
                x: x * reach,
                y: y * reach,
                scale: 0.52 + depth ** 2.3,
                opacity,
                xPercent: -50,
                yPercent: -50,
              });
            },
          },
          start,
        );
      }
      gsap.set(word, { opacity: 0 });
    });
    fade(tl, one(".end-brand"), at(63) - 0.09, 0.65, { scale: 0.88, y: 8 });
    const msg = one(".end-brand p");
    const closer = msg.querySelector("em");
    fade(tl, msg, at(64), 0.42, { y: 8 });
    fade(tl, closer, at(65), 0.42, { y: 8 });
  }

  const motions = [
    opening,
    platform,
    modules,
    analysis,
    customer,
    relationship,
    dashboard,
    benefits,
    finale,
  ];
  Object.entries(bsdoPlan)
    .sort()
    .forEach(([key, timing], i) => {
      const root = document.getElementById("s" + key);
      const one = (selector) => root.querySelector(selector);
      const all = (selector) => [...root.querySelectorAll(selector)];
      const tl = gsap.timeline();
      motions[i](tl, one, all, (beat) => timing.beats[beat], timing);
      main.add(tl, timing.start / 30);
    });
})();
