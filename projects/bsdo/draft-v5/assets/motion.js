(() => {
  const timelines = (window.__timelines ||= {});
  const gsap = window.gsap;

  function connectModules(tl, scene, time) {
    tl.fromTo(
      scene.querySelector(".v1-bridge"),
      { opacity: 1 },
      {
        opacity: 0,
        duration: 0.42,
        ease: "sine.inOut",
      },
      0,
    );

    const hub = scene.querySelector(".core");
    tl.fromTo(
      hub,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.18,
        ease: "sine.out",
      },
      0.35,
    );
    scene.querySelectorAll(".modules .glass").forEach((card, index) => {
      const at = index === 5 ? time(16) - 0.36 : time(11 + index) - 0.09;
      tl.fromTo(
        card,
        { opacity: 0, x: index % 2 ? 7 : -7 },
        {
          opacity: 1,
          x: 0,
          duration: index === 5 ? 0.26 : 0.34,
          ease: "sine.out",
        },
        at,
      );
    });
    const line = scene.querySelector(".module-links path");
    const length = line.getTotalLength() / 6 + 20;
    tl.fromTo(
      line,
      { strokeDasharray: length, strokeDashoffset: length, opacity: 0 },
      {
        strokeDashoffset: 0,
        opacity: 1,
        duration: 0.63,
        ease: "power3.out",
      },
      time(17),
    );
  }

  function introduceApp(tl, scene) {
    const surface = scene.querySelectorAll(".app, .feature-label");
    tl.fromTo(
      surface,
      { opacity: 0.58 },
      {
        opacity: 1,
        duration: 0.24,
        ease: "sine.out",
      },
      0,
    );
  }

  function showCrm(tl, scene, time) {
    introduceApp(tl, scene);
    const history = scene.querySelector(".crm-history");
    const summary = scene.querySelector(".crm-summary");
    const placeholder = scene.querySelector(".crm-empty");
    const entries = [
      ["call", 43],
      ["visit", 44],
      ["schedule", 45],
      ["task", 47],
      ["reminder", 48],
    ];
    const historyCard = scene.querySelector(".crm-history-card");
    const states = entries.map(([event, cue]) => ({
      cue,
      card: scene.querySelector('[data-popup="' + event + '"]'),
      row: scene.querySelector('[data-event="' + event + '"]'),
    }));
    tl.fromTo(
      history,
      { opacity: 0.62 },
      {
        opacity: 1,
        duration: 0.26,
        ease: "sine.out",
      },
      0.18,
    );
    tl.to(placeholder, { opacity: 0, duration: 0.14 }, time(43) - 0.14);

    const focusCards = [
      ...states.slice(0, 3),
      { card: historyCard, cue: 46 },
      ...states.slice(3),
      { card: summary, cue: 49 },
    ];
    tl.set(
      focusCards.map(({ card }) => card),
      { opacity: 0 },
      0,
    );
    focusCards.forEach(({ card, cue, row }, index) => {
      const at = time(cue);
      if (index) tl.set(focusCards[index - 1].card, { opacity: 0 }, at);
      tl.fromTo(
        card,
        { opacity: 0.72 },
        {
          opacity: 1,
          duration: 0.18,
          ease: "sine.out",
          immediateRender: false,
        },
        at,
      );
      if (row) {
        tl.fromTo(
          row,
          { opacity: 0, y: -3 },
          {
            opacity: 1,
            y: 0,
            duration: 0.25,
            ease: "sine.out",
          },
          at + 0.1,
        );
        tl.fromTo(
          row,
          { backgroundColor: "#d2f1d7" },
          {
            backgroundColor: "#eaf5ed",
            duration: 0.38,
            ease: "sine.out",
            immediateRender: false,
          },
          at + 0.25,
        );
      }
    });
  }

  function showMetrics(tl, scene, time) {
    introduceApp(tl, scene);
    const charts = scene.querySelectorAll(".ui-main > .ui-split");
    tl.to(charts, { opacity: 0, duration: 0.22, ease: "power2.in" }, time(19) - 0.22);
    const groups = scene.querySelectorAll(".metric-topics span");
    tl.set(groups, { backgroundColor: "#e3eee3", color: "#285338" }, 0);
    [19, 23, 27].forEach((id, index) => {
      const at = time(id);
      if (index)
        tl.to(
          groups[index - 1],
          { backgroundColor: "#e3eee3", color: "#285338", duration: 0.16 },
          at,
        );
      tl.to(groups[index], { backgroundColor: "#005812", color: "#edf4ec", duration: 0.16 }, at);
    });
    const states = scene.querySelectorAll(".overlay-state");
    tl.set(states, { opacity: 0 }, 0);
    states.forEach((state, index) => {
      const at = time(19 + index);
      if (index) tl.set(states[index - 1], { opacity: 0 }, at);
      tl.set(state, { opacity: 1 }, at);
      tl.fromTo(
        state.querySelectorAll(".detail-focus > :is(strong, b, span)"),
        {
          opacity: 0.62,
          y: 4,
        },
        { opacity: 1, y: 0, duration: 0.16, ease: "power3.out" },
        at,
      );
      const data = state.querySelectorAll(".chart i, .meter i");
      if (data.length)
        tl.fromTo(
          data,
          { scaleY: 0.08, transformOrigin: "bottom" },
          {
            scaleY: 1,
            stagger: 0.018,
            duration: 0.25,
            ease: "power3.out",
          },
          at + 0.02,
        );
    });
    const panel = scene.querySelector('[data-state="19"] .detail-focus');
    tl.fromTo(
      panel,
      { clipPath: "inset(42% 0 42% 0 round 8px)" },
      {
        clipPath: "inset(0% 0 0% 0 round 8px)",
        duration: 0.28,
        ease: "power4.out",
      },
      time(19),
    );
    for (let id = 19; id <= 29; id++) {
      const fill = scene.querySelector('[data-state="' + id + '"] .metric-progress');
      const at = time(id);
      const duration = id === 29 ? 2.3 : time(id + 1) - at;
      tl.fromTo(fill, { scaleX: 0 }, { scaleX: 1, duration, ease: "none" }, at);
    }
  }

  function sequence(tl, scene, time, first, last, options = {}) {
    for (let id = first; id <= last; id++) {
      const state = scene.querySelector('[data-state="' + id + '"]');
      if (!state) continue;
      const content = state.children;
      const at = time(id);
      tl.fromTo(
        content,
        { opacity: 0, y: options.offset ?? 6 },
        {
          opacity: 1,
          y: 0,
          duration: options.duration ?? 0.19,
          ease: "power3.out",
        },
        at,
      );
      if (id < last) {
        const tail = options.tail ?? 0.1;
        tl.to(
          content,
          { opacity: 0, y: -2, duration: 0.1, ease: "power1.in" },
          time(id + 1) - tail,
        );
      }
      const bars = state.querySelectorAll(".chart i, .meter i");
      if (bars.length)
        tl.fromTo(
          bars,
          { scaleY: 0.15, transformOrigin: "bottom" },
          {
            scaleY: 1,
            duration: 0.27,
            stagger: 0.023,
            ease: "power3.out",
          },
          at + 0.045,
        );
    }
  }

  function openCustomer(tl, scene, time) {
    introduceApp(tl, scene);
    const docked = scene.querySelector(".screen-overlay > .customer-pin");
    const large = scene.querySelector('[data-state="32"] .customer-pick');
    const pointer = scene.querySelector(".video-pointer");
    const content = scene.querySelectorAll(".ui-main > .ui-tabs, .ui-customer-details");
    const details = scene.querySelector(".ui-customer-analysis");
    const profile = scene.querySelector(".ui-customer-profile");
    tl.set([docked, profile, ...content, details], { opacity: 0 }, 0);
    tl.fromTo(
      large,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.34, ease: "power4.out" },
      time(32),
    );
    tl.fromTo(
      pointer,
      { opacity: 0, x: 42, y: 36 },
      {
        opacity: 1,
        x: 0,
        y: 0,
        duration: 0.6,
        ease: "power3.out",
      },
      time(33) - 0.19,
    );
    const click = time(34) - 0.48;

    const ripple = scene.querySelector(".click-ripple");
    tl.set(ripple, { opacity: 0 }, 0);
    tl.fromTo(
      ripple,
      { opacity: 0.45, scale: 0.73 },
      { opacity: 0, scale: 1.06, duration: 0.23, ease: "power2.out", immediateRender: false },
      click,
    );
    tl.to(pointer, { opacity: 0, duration: 0.16, ease: "sine.out" }, click + 0.1);
    const source = large.getBoundingClientRect();
    const target = docked.getBoundingClientRect();
    const x = target.left + target.width / 2 - source.left - source.width / 2;
    const y = target.top + target.height / 2 - source.top - source.height / 2;
    tl.to(
      large,
      {
        x,
        y,
        scale: target.width / source.width,
        duration: 0.48,
        ease: "power3.inOut",
      },
      time(34) - 0.46,
    );
    tl.set(large, { opacity: 0 }, time(34) + 0.02);
    tl.set(docked, { opacity: 1 }, time(34) + 0.02);
    tl.to(content, { opacity: 1, duration: 0.53, ease: "power2.out" }, time(35));
    const cards = scene.querySelectorAll(".customer-board .glass");
    cards.forEach((card, i) => {
      tl.fromTo(
        card,
        { opacity: 0, y: 4 },
        { opacity: 1, y: 0, duration: 0.31, ease: "sine.out" },
        time(35 + i),
      );
    });
    tl.to(cards, { opacity: 0, y: 6, duration: 0.18 }, time(38) - 0.12);
    sequence(tl, scene, time, 38, 40);
  }

  function showBenefits(tl, scene, time) {
    introduceApp(tl, scene);
    scene.querySelectorAll(".benefits .glass").forEach((card, index) => {
      tl.fromTo(
        card,
        { opacity: 0, y: 5 },
        {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          duration: 0.43,
          ease: "power3.out",
        },
        time(58 + index),
      );
    });
  }

  function signOff(tl, scene, time) {
    tl.fromTo(
      scene.querySelector(".halo"),
      { opacity: 0.12 },
      {
        opacity: 0.7,
        duration: 0.74,
        ease: "power2.out",
      },
      0,
    );
    tl.fromTo(
      scene.querySelector(".outro .wordmark"),
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.43,
        ease: "power3.out",
      },
      time(63),
    );
    tl.fromTo(
      scene.querySelector(".outro p"),
      { opacity: 0 },
      { opacity: 1, duration: 0.28 },
      time(64),
    );
    tl.fromTo(
      scene.querySelector(".outro p span"),
      { opacity: 0 },
      { opacity: 1, duration: 0.28 },
      time(65),
    );
  }

  function showDashboard(tl, scene, _time, phrases) {
    const overlay = scene.querySelector(".screen-overlay").getBoundingClientRect();
    const metrics = scene.querySelector(".ui-main > .ui-stats");
    const panels = scene.querySelector(".ui-dashboard-charts");
    const table = scene.querySelector(".ui-main > .ui-panel");
    const stats = [...metrics.children];
    const charts = [...panels.children];
    const states = [...scene.querySelectorAll(".overlay-state")];
    const targets = [
      [metrics, metrics],
      [panels, table],
      [stats.at(-1), stats.at(-1)],
      [charts[0], charts[1]],
      [table, table],
    ];
    const outlines = states.map((state) => state.querySelector(".screen-highlight"));
    outlines.forEach((outline, index) => {
      const [first, last] = targets[index].map((node) => node.getBoundingClientRect());
      Object.assign(outline.style, {
        inset: "auto",
        left: Math.min(first.left, last.left) - overlay.left - 2 + "px",
        top: first.top - overlay.top - 2 + "px",
        width: Math.max(first.right, last.right) - Math.min(first.left, last.left) + 4 + "px",
        height: last.bottom - first.top + 4 + "px",
      });
    });

    const workspace = scene.querySelector(".app");
    tl.fromTo(
      workspace,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.25,
        ease: "sine.out",
      },
      phrases.dashboard - 0.05,
    );
    tl.fromTo(
      stats,
      { opacity: 0, y: 4 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.065,
        duration: 0.26,
        ease: "sine.out",
      },
      phrases.connect,
    );
    tl.fromTo(
      charts,
      { opacity: 0, y: 4 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.105,
        duration: 0.3,
        ease: "sine.out",
      },
      phrases.overview,
    );
    tl.fromTo(
      table,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.22,
        ease: "sine.out",
      },
      phrases.overview + 0.25,
    );
    const bars = charts[0].querySelectorAll(".chart i");
    tl.fromTo(
      bars,
      { scaleY: 0.05, transformOrigin: "bottom" },
      {
        scaleY: 1,
        stagger: 0.036,
        duration: 0.4,
        ease: "power2.out",
      },
      phrases.overview + 0.12,
    );

    const outlineCues = [
      phrases.indicators,
      phrases.overview + 0.42,
      phrases.monitor,
      phrases.analysis,
      phrases.evidence,
    ];
    tl.set(outlines, { opacity: 0 }, 0);
    outlineCues.forEach((at, index) => {
      if (index) tl.set(outlines[index - 1], { opacity: 0 }, at);
      tl.fromTo(
        outlines[index],
        { opacity: 0.35 },
        {
          opacity: 1,
          duration: 0.17,
          ease: "sine.out",
          immediateRender: false,
        },
        at,
      );
    });
    const decision = states.at(-1).querySelector(".dashboard-callout");
    tl.set(decision, { opacity: 0 }, 0);
    tl.set(scene.querySelector(".ui-header span"), { opacity: 0 }, phrases.decision);
    tl.fromTo(
      decision,
      { opacity: 0.46 },
      {
        opacity: 1,
        duration: 0.23,
        ease: "sine.out",
        immediateRender: false,
      },
      phrases.decision,
    );
  }

  const renderScene = {
    "03": connectModules,
    "04": showMetrics,
    "05": openCustomer,
    "06": showCrm,
    "07": showDashboard,
    "08": showBenefits,
    "09": signOff,
  };

  window.bsdoV5 = {
    mount(key) {
      const id = "scene-" + key;
      const scene = document.getElementById(id).querySelector(".art");
      const { first, end, beats, phrases } = window.bsdoV5Plan[key];
      const duration = (end - first) / 30;
      const tl = gsap.timeline({ paused: true }).to({}, { duration }, 0);
      renderScene[key](tl, scene, (frame) => beats[frame], phrases);
      timelines[id] = tl;
    },
  };
})();
