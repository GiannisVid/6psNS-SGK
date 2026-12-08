/* 2026-christmas · χιόνι, λαμπάκια, Άγιος Βασίλης, ώρες συλλογής — χωρίς βιβλιοθήκες. */
(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Λαμπάκια ---------- */
  document.querySelectorAll("[data-lights]").forEach((el) => {
    el.innerHTML = '<span class="bulb"></span>'.repeat(30);
  });

  /* ---------- Χιόνι (canvas, μόνο όταν φαίνεται το hero) ---------- */
  const canvas = document.querySelector("[data-snow]");
  if (canvas && !reduceMotion) {
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0, flakes = [], raf = 0, visible = true;

    const flake = (anywhere) => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : -6,
      r: Math.random() * 2.4 + 1,
      phase: Math.random() * Math.PI * 2,
      o: Math.random() * 0.5 + 0.5,
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width; h = rect.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(150, (w * h) / 7000));
      flakes = Array.from({ length: count }, () => flake(true));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#ffffff";
      for (const f of flakes) {
        f.y += 0.25 + f.r * 0.35;
        f.phase += 0.012;
        f.x += Math.sin(f.phase) * 0.45;
        if (f.y > h + 6) Object.assign(f, flake(false));
        ctx.globalAlpha = f.o;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };

    const start = () => { if (!raf && visible && !document.hidden) raf = requestAnimationFrame(draw); };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };

    resize();
    let t;
    window.addEventListener("resize", () => { clearTimeout(t); t = setTimeout(resize, 200); });
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : stop(); })
        .observe(canvas);
    }
    start();
  }

  /* ---------- Άγιος Βασίλης: «Χο χο χο!» ---------- */
  const santaBtn = document.querySelector("[data-santa]");
  const bubble = document.querySelector("[data-santa-bubble]");
  if (santaBtn && bubble) {
    const lines = ["Χο χο χο! 🎅", "Καλά Χριστούγεννα! 🎄", "Μπισκότο; 🍪", "Τα λέμε στο πάρτυ! ✨"];
    let i = 0, timer;
    santaBtn.addEventListener("click", () => {
      const santa = santaBtn.closest(".santa");
      bubble.textContent = lines[i++ % lines.length];
      santa.classList.add("is-talking");
      clearTimeout(timer);
      timer = setTimeout(() => santa.classList.remove("is-talking"), 2200);
    });
  }

  /* ---------- Ώρες συλλογής που πέρασαν ---------- */
  document.querySelectorAll("[data-until]").forEach((li) => {
    if (Date.now() > new Date(li.dataset.until).getTime()) {
      li.classList.add("is-past");
      li.insertAdjacentHTML("beforeend", '<span class="slots__past">✓ πέρασε</span>');
    }
  });
})();
