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
    const center = scene.getBoundingClientRect();
    windows.forEach((panel, i) => {
      const box = panel.getBoundingClientRect();
      const x = center.left + center.width / 2 - box.left - box.width / 2;
      const y = center.top + center.height * 0.5 - box.top - box.height / 2;
      const at = time(5) + i * 0.055;
      tl.to(panel, { x, y, scale: 0.16, opacity: 0, duration: 1.48, ease: "power3.inOut" }, at);
    });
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
    const device = scene.querySelector(".device");
    tl.fromTo(
      scene.querySelector(".hero-orbit"),
      { opacity: 0.18, scale: 0.35 },
      {
        opacity: 1,
        scale: 1,
        duration: 1,
        ease: "power3.out",
      },
      0,
    );
    tl.fromTo(
      device,
      { opacity: 0.32, scaleX: 0.2, scaleY: 0.065, y: 8 },
      {
        opacity: 1,
        scaleX: 1,
        scaleY: 1,
        y: 0,
        ease: "power4.out",
        duration: 0.73,
      },
      0,
    );
    tl.fromTo(
      scene.querySelector(".stand"),
      { opacity: 0, scaleX: 0.2 },
      {
        opacity: 1,
        scaleX: 1,
        duration: 0.47,
        ease: "power3.out",
      },
      0.24,
    );
    tl.fromTo(
      scene.querySelector(".wordmark"),
      { opacity: 0, y: 6 },
      {
        opacity: 1,
        y: 0,
        duration: 0.42,
        ease: "power3.out",
      },
      time(7),
    );
    const beam = scene.querySelector(".beam");
    tl.fromTo(
      beam,
      { opacity: 0.34, rotation: -8 },
      {
        opacity: 0.93,
        rotation: 8,
        ease: "power2.inOut",
        duration: 1,
      },
      time(8),
    );
    tl.to(beam, { opacity: 0.45, duration: 0.7, ease: "power2.out" }, time(9));
    const fold = tl.duration() - 0.56;
    tl.to(device, { scale: 0.59, y: 15, duration: 0.55, ease: "power3.inOut" }, fold);
    tl.to(
      scene.querySelectorAll(".stand, .hero-floor"),
      {
        opacity: 0,
        duration: 0.32,
        ease: "power2.in",
      },
      fold,
    );
  }

  function connectModules(tl, scene, time) {
    const hub = scene.querySelector(".core");
    tl.fromTo(hub, { scale: 1.03 }, { scale: 1, duration: 0.32, ease: "power3.out" }, 0);
    const cards = [...scene.querySelectorAll(".modules .glass")];
    cards.forEach((card, index) => {
      if (index === 5) {
        tl.fromTo(
          card,
          { opacity: 0 },
          { opacity: 1, duration: 0.16, ease: "power2.out" },
          time(16) - 0.23,
        );
      } else {
        tl.fromTo(
          card,
          { x: index % 2 ? 12 : -12, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.33,
            ease: "power4.out",
          },
          time(11 + index),
        );
      }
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
    const app = scene.querySelector(".app");
    tl.fromTo(
      app,
      { opacity: 0.85, scale: 0.965, y: 11 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        ease: "power4.out",
        duration: 0.36,
      },
      0,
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
    sequence(tl, scene, time, 19, 29, { offset: 3, duration: 0.11, tail: 0.035 });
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
        { opacity: 0, y: 11 },
        { opacity: 1, y: 0, duration: 0.28, ease: "power3.out" },
        time(35 + i),
      );
    });
    tl.to(cards, { opacity: 0, y: 6, duration: 0.18 }, time(38) - 0.12);
    sequence(tl, scene, time, 38, 40);
  }

  function showBenefits(tl, scene, time) {
    scene.querySelectorAll(".benefits .glass").forEach((card, i) => {
      tl.fromTo(
        card,
        { opacity: 0, x: i % 2 ? 13 : -13 },
        {
          opacity: 1,
          x: 0,
          duration: 0.37,
          ease: "power4.out",
        },
        time(58 + i),
      );
    });
  }

  function signOff(tl, scene, time) {
    tl.fromTo(
      scene.querySelector(".halo"),
      { opacity: 0.22, scale: 0.68 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.72,
        ease: "power3.out",
      },
      0,
    );
    tl.fromTo(
      scene.querySelector(".outro .wordmark"),
      { opacity: 0, scale: 0.94 },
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

  const renderScene = {
    "01": openWindows,
    "02": revealLaptop,
    "03": connectModules,
    "04": showMetrics,
    "05": openCustomer,
    "06": (tl, scene, time) => {
      introduceApp(tl, scene);
      sequence(tl, scene, time, 43, 49);
    },
    "07": (tl, scene, time) => {
      introduceApp(tl, scene);
      sequence(tl, scene, time, 52, 56, { offset: 0, duration: 0.13 });
    },
    "08": showBenefits,
    "09": signOff,
  };

  window.bsdoV5 = {
    mount(key) {
      const id = "scene-" + key;
      const scene = document.getElementById(id).querySelector(".art");
      const { first, end, beats } = window.bsdoV5Plan[key];
      const tl = gsap.timeline({ paused: true }).to({}, { duration: (end - first) / 30 }, 0);
      renderScene[key](tl, scene, (frame) => beats[frame]);
      timelines[id] = tl;
    },
  };
})();
