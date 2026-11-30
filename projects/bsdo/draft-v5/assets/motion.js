(() => {
  const timelines = (window.__timelines ||= {});
  const gsap = window.gsap;

  function openWindows(tl, scene, time) {
    const windows = [...scene.querySelectorAll(".fragment")];
    windows.forEach((panel, i) => {
      const at = [0, 0.2, time(2), time(2) + 0.17][i];
      tl.fromTo(
        panel,
        { x: i % 2 ? 15 : -15, opacity: i === 0 ? 0.9 : 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.42,
          ease: "power4.out",
        },
        at,
      );
    });
    const breaks = scene.querySelector(".breaks");
    tl.fromTo(breaks, { opacity: 0 }, { opacity: 1, duration: 0.25 }, time(3));
    tl.to(breaks, { opacity: 0, duration: 0.24 }, time(5));
    const centerX = scene.clientWidth / 2;
    const centerY = scene.clientHeight / 2;
    const routes = scene.querySelectorAll(".gather-paths path");
    const gather = time(5);
    windows.forEach((panel, index) => {
      const x = panel.offsetLeft + panel.offsetWidth / 2;
      const y = panel.offsetTop + panel.offsetHeight / 2;
      const dx = centerX - x;
      const dy = centerY - y;
      const bendX = dx * 0.5 - dy * 0.58;
      const bendY = dy * 0.5 + dx * 0.58;
      const route = routes[index];
      route.setAttribute(
        "d",
        "M" + x + " " + y + " Q" + (x + bendX) + " " + (y + bendY) + " " + centerX + " " + centerY,
      );
      const length = route.getTotalLength();
      const at = gather + index * 0.075;
      tl.fromTo(
        route,
        { strokeDasharray: length, strokeDashoffset: length, opacity: 0 },
        {
          strokeDashoffset: 0,
          opacity: 0.66,
          duration: 0.31,
          ease: "power2.out",
        },
        at,
      );
      tl.to(
        route,
        { strokeDashoffset: -length, opacity: 0, duration: 0.42, ease: "power2.in" },
        at + 0.85,
      );
      const progress = { value: 0 };
      const place = gsap.quickSetter(panel, "css");
      tl.to(
        progress,
        {
          value: 1,
          duration: 1.06,
          ease: "power2.inOut",
          onUpdate() {
            const t = progress.value;
            const bend = 2 * t * (1 - t);
            place({
              x: bend * bendX + t * t * dx,
              y: bend * bendY + t * t * dy,
              scale: 1 - 0.92 * t,
              opacity: 1 - t * t,
            });
          },
        },
        at + 0.18,
      );
    });
    const circles = scene.querySelectorAll(".gather-orbits i");
    circles.forEach((circle, index) => {
      const sign = index === 0 ? 1 : -1;
      tl.fromTo(
        circle,
        { rotation: -38 * sign, opacity: 0, scale: 1.35 },
        {
          rotation: 84 * sign,
          opacity: 0.72,
          scale: 0.82,
          duration: 0.92,
          ease: "power2.inOut",
        },
        gather + index * 0.12,
      );
      tl.to(
        circle,
        { scale: 0.38, opacity: 0, duration: 0.49, ease: "power3.inOut" },
        gather + 1.06,
      );
    });
    const flare = scene.querySelector(".gather-beam");
    tl.fromTo(
      flare,
      { scaleX: 0.05, opacity: 0 },
      {
        scaleX: 1,
        opacity: 0.95,
        duration: 0.48,
        ease: "power3.inOut",
      },
      gather + 1.04,
    );
    tl.to(scene.querySelector(".opening-title"), { opacity: 0, duration: 0.28 }, time(5) + 0.32);
    tl.fromTo(
      scene.querySelector(".merge-light"),
      { opacity: 0, scale: 0.2 },
      {
        opacity: 1,
        scale: 1.22,
        duration: 0.76,
        ease: "power3.inOut",
      },
      time(5) + 0.81,
    );
  }

  function revealLaptop(tl, scene, time) {
    const rig = scene.querySelector(".hero-rig");
    const device = scene.querySelector(".device");
    const stand = scene.querySelector(".stand");
    const orbit = scene.querySelector(".hero-orbit");
    const flare = scene.querySelector(".gather-beam");
    tl.fromTo(
      flare,
      { scaleX: 1, opacity: 0.95 },
      {
        scaleX: 1.18,
        opacity: 0,
        duration: 0.38,
        ease: "power2.out",
      },
      0,
    );
    tl.fromTo(
      orbit,
      { opacity: 0.16, scale: 0.68 },
      {
        opacity: 0.83,
        scale: 1,
        duration: 0.85,
        ease: "power3.out",
      },
      0,
    );
    tl.fromTo(
      rig,
      { scale: 0.37, y: 15 },
      {
        scale: 1,
        y: 0,
        duration: 0.92,
        ease: "power4.out",
      },
      0,
    );
    tl.fromTo(device, { opacity: 0.67 }, { opacity: 1, duration: 0.42, ease: "power2.out" }, 0);
    tl.fromTo(
      stand,
      { opacity: 0, scaleX: 0.7 },
      {
        opacity: 1,
        scaleX: 1,
        duration: 0.44,
        ease: "power3.out",
      },
      0.25,
    );
    tl.fromTo(
      scene.querySelector(".wordmark"),
      { opacity: 0, y: 5 },
      {
        opacity: 1,
        y: 0,
        duration: 0.38,
        ease: "power3.out",
      },
      time(7),
    );
    const sweep = device.querySelector(".hero-glass-sweep");
    tl.fromTo(
      sweep,
      { opacity: 0, xPercent: -72 },
      {
        opacity: 0.85,
        xPercent: 85,
        duration: 1.18,
        ease: "power2.inOut",
      },
      time(8) + 0.55,
    );
    tl.to(sweep, { opacity: 0, duration: 0.24 }, time(8) + 1.67);
    const beam = scene.querySelector(".beam");
    tl.fromTo(
      beam,
      { opacity: 0.38, rotation: -6 },
      {
        opacity: 0.72,
        rotation: 7,
        ease: "power2.inOut",
        duration: 1.63,
      },
      time(8) + 0.27,
    );
    tl.to(
      rig,
      { scale: 1.26, x: -10, y: -5, duration: 1.64, ease: "power2.inOut" },
      time(8) + 0.28,
    );
    tl.to(beam, { opacity: 0.42, duration: 0.72, ease: "power2.out" }, time(9) + 0.12);

    const fold = tl.duration() - 0.74;
    tl.to(stand, { opacity: 0, duration: 0.36, ease: "power2.in" }, fold);
    tl.to(rig, { scale: 0.59, x: 0, y: 15, duration: 0.72, ease: "power3.inOut" }, fold);
    tl.to(scene.querySelector(".hero-floor"), { opacity: 0, duration: 0.38 }, fold);
  }

  function connectModules(tl, scene, time) {
    const hub = scene.querySelector(".core");
    tl.fromTo(hub, { scale: 1.03 }, { scale: 1, duration: 0.32, ease: "power3.out" }, 0);
    const cards = [...scene.querySelectorAll(".modules .glass")];
    const sourceX = scene.clientWidth / 2;
    const sourceY = scene.clientHeight / 2;
    const release = time(11) - 0.16;
    tl.to(hub, { scale: 0.96, duration: 0.12, ease: "power2.in" }, release - 0.12);
    tl.to(hub, { scale: 1, duration: 0.27, ease: "power3.out" }, release);
    cards.forEach((card, index) => {
      const grid = card.parentElement;
      const x = sourceX - grid.offsetLeft - card.offsetLeft - card.offsetWidth / 2;
      const y = sourceY - grid.offsetTop - card.offsetTop - card.offsetHeight / 2;
      const at = index === 5 ? time(16) - 0.42 : time(11 + index) - 0.14;
      const duration = index === 5 ? 0.35 : 0.45;
      tl.fromTo(
        card,
        { x, y, opacity: 0, scale: 0.42 },
        {
          x: 0,
          y: 0,
          opacity: 1,
          scale: 1,
          duration,
          ease: "power3.out",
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

  function introduceApp(tl, scene, direction = 1, duration = 0.56) {
    const app = scene.querySelector(".app");
    const title = scene.querySelector(".feature-label");
    tl.fromTo(
      title,
      { opacity: 0.38, x: direction * 12 },
      {
        opacity: 1,
        x: 0,
        duration: 0.42,
        ease: "power3.out",
      },
      0.025,
    );
    const outline = scene.querySelector(".promo-outline");
    tl.fromTo(
      outline,
      { x: direction * 34, scale: 0.91, opacity: 0.54 },
      {
        x: -direction * 13,
        scale: 1.03,
        opacity: 0,
        duration: duration + 0.15,
        ease: "power2.out",
      },
      0,
    );
    tl.fromTo(
      app,
      { opacity: 0.66, scale: 0.895, x: direction * 31 },
      {
        opacity: 1,
        scale: 1,
        x: 0,
        duration,
        ease: "power3.out",
      },
      0.04,
    );
  }

  function finishApp(tl, scene, direction, end) {
    tl.to(
      scene.querySelector(".app"),
      {
        x: 26 * direction,
        opacity: 0.55,
        scale: 0.97,
        duration: 0.26,
        ease: "power2.in",
      },
      end - 0.26,
    );
  }

  function showCrm(tl, scene, time) {
    introduceApp(tl, scene, 1, 0.64);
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
      { x: -17, opacity: 0.5 },
      {
        x: 0,
        opacity: 1,
        duration: 0.48,
        ease: "power4.out",
      },
      time(42) - 0.13,
    );
    tl.to(placeholder, { opacity: 0, duration: 0.23 }, time(43) - 0.09);
    states.forEach(({ card, row, cue }, index) => {
      const at = time(cue);
      const next = index === 2 ? time(46) : time(states[index + 1]?.cue ?? 49);
      const settle = Math.min(0.3, (next - at) * 0.42);
      tl.fromTo(
        card,
        { x: 18, opacity: 0, clipPath: "inset(0 0 0 18% round 10px)" },
        {
          x: 0,
          opacity: 1,
          clipPath: "inset(0 0 0 0% round 10px)",
          duration: settle,
          ease: "power4.out",
        },
        at,
      );
      tl.to(card, { x: -9, opacity: 0, duration: 0.11, ease: "power2.in" }, next - 0.11);
      tl.fromTo(
        row,
        { y: -8, opacity: 0, scale: 1.025 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.27,
          ease: "power2.inOut",
        },
        at + 0.11,
      );
      tl.fromTo(
        row,
        { borderBottomColor: "#52be67", backgroundColor: "#cff7d4" },
        {
          borderBottomColor: "transparent",
          backgroundColor: "#eaf5ed",
          duration: 0.52,
          ease: "power2.out",
          immediateRender: false,
        },
        at + 0.36,
      );
    });
    tl.fromTo(
      historyCard,
      { x: 18, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.35,
        ease: "power3.out",
      },
      time(46),
    );
    tl.to(historyCard, { x: -9, opacity: 0, duration: 0.16, ease: "power2.in" }, time(47) - 0.16);
    tl.fromTo(
      summary,
      { x: 18, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.36,
        ease: "power3.out",
      },
      time(49),
    );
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
    introduceApp(tl, scene, -1);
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
    tl.to(pointer, { scale: 0.82, duration: 0.08 }, click);
    const ripple = scene.querySelector(".click-ripple");
    tl.set(ripple, { opacity: 0 }, 0);
    tl.fromTo(
      ripple,
      { opacity: 0.76, scale: 0.43 },
      { opacity: 0, scale: 1.28, duration: 0.26, ease: "power2.out", immediateRender: false },
      click,
    );
    tl.to(pointer, { scale: 1, opacity: 0, duration: 0.18, ease: "power2.out" }, click + 0.08);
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
        { opacity: 0, y: -10, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.31, ease: "power3.out" },
        time(35 + i),
      );
    });
    tl.to(cards, { opacity: 0, y: 6, duration: 0.18 }, time(38) - 0.12);
    sequence(tl, scene, time, 38, 40);
  }

  function showBenefits(tl, scene, time) {
    introduceApp(tl, scene, 1, 0.56);
    scene.querySelectorAll(".benefits .glass").forEach((card, index) => {
      tl.fromTo(
        card,
        { opacity: 0, x: 11, y: 8, scale: 0.94 },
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
      { opacity: 0.2, scale: 0.28 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.74,
        ease: "power2.out",
      },
      0,
    );
    tl.fromTo(
      scene.querySelector(".outro .wordmark"),
      { opacity: 0, scale: 0.88 },
      {
        opacity: 1,
        scale: 1,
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

  function showDashboard(tl, scene, time) {
    const app = scene.querySelector(".app");
    const overlay = scene.querySelector(".screen-overlay").getBoundingClientRect();
    const metrics = scene.querySelector(".ui-main > .ui-stats");
    const panels = scene.querySelector(".ui-dashboard-charts");
    const lastPanel = scene.querySelector(".ui-main > .ui-panel");
    const overview = [metrics, lastPanel];
    const targets = [
      [metrics, metrics],
      overview,
      [metrics.firstElementChild, metrics.firstElementChild],
      [panels.firstElementChild, panels.firstElementChild],
      overview,
    ];
    scene.querySelectorAll(".screen-highlight").forEach((outline, index) => {
      const [start, end] = targets[index].map((node) => node.getBoundingClientRect());
      Object.assign(outline.style, {
        inset: "auto",
        left: Math.min(start.left, end.left) - overlay.left - 2 + "px",
        top: start.top - overlay.top - 2 + "px",
        width: Math.max(start.right, end.right) - Math.min(start.left, end.left) + 4 + "px",
        height: end.bottom - start.top + 4 + "px",
      });
    });
    introduceApp(tl, scene, -1, 0.68);
    tl.set(scene.querySelector(".ui-header span"), { opacity: 0 }, time(56));
    const stats = scene.querySelectorAll(".ui-main > .ui-stats > .ui-stat");
    const visuals = scene.querySelectorAll(".ui-main > .ui-dashboard-charts > .ui-panel");
    const table = scene.querySelector(".ui-main > .ui-panel");
    const bars = scene.querySelectorAll(".ui-dashboard-charts .chart i");
    tl.fromTo(
      bars,
      { scaleY: 0.06, transformOrigin: "bottom" },
      {
        scaleY: 1,
        stagger: 0.055,
        duration: 0.56,
        ease: "power3.out",
      },
      time(51) + 0.36,
    );

    tl.fromTo(
      stats,
      { opacity: 0, y: 9 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.11,
        duration: 0.47,
        ease: "power3.out",
      },
      time(51) - 0.12,
    );
    tl.fromTo(
      visuals,
      { opacity: 0, y: 12 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.11,
        duration: 0.51,
        ease: "power3.out",
      },
      time(51) + 0.32,
    );
    tl.fromTo(
      table,
      { opacity: 0, y: 10 },
      {
        opacity: 1,
        y: 0,
        duration: 0.46,
        ease: "power3.out",
      },
      time(51) + 0.67,
    );
    tl.to(app, { scale: 1.035, x: -8, duration: 0.98, ease: "power2.inOut" }, time(52) - 0.26);
    tl.to(app, { scale: 1, x: 0, duration: 0.72, ease: "power2.inOut" }, time(54) - 0.21);
    sequence(tl, scene, time, 52, 56, { offset: 0, duration: 0.13 });
  }

  const renderScene = {
    "01": openWindows,
    "02": revealLaptop,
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
      const { first, end, beats } = window.bsdoV5Plan[key];
      const duration = (end - first) / 30;
      const tl = gsap.timeline({ paused: true }).to({}, { duration }, 0);
      renderScene[key](tl, scene, (frame) => beats[frame]);
      const exit = { "04": -1, "05": 1, "06": -1, "07": 1 }[key];
      if (exit) finishApp(tl, scene, exit, duration);
      timelines[id] = tl;
    },
  };
})();
