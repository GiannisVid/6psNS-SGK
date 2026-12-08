/* 6th-vibes · event template — χωρίς βιβλιοθήκες.
   Διαβάζει τα στοιχεία από <script id="event-data" type="application/json">. */
(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const event = readEventData();

  function readEventData() {
    const el = document.getElementById("event-data");
    if (!el) return null;
    try { return JSON.parse(el.textContent); }
    catch (e) { console.error("Λάθος JSON στο #event-data", e); return null; }
  }

  /* ---------- Countdown ---------- */
  function initCountdown() {
    const box = document.querySelector("[data-countdown]");
    if (!box || !event?.start) return;
    const done = document.querySelector("[data-countdown-done]");
    const target = new Date(event.start).getTime();
    const end = event.end ? new Date(event.end).getTime() : target + 3 * 3600e3;
    const parts = {
      days: box.querySelector('[data-cd="days"]'),
      hours: box.querySelector('[data-cd="hours"]'),
      minutes: box.querySelector('[data-cd="minutes"]'),
      seconds: box.querySelector('[data-cd="seconds"]'),
    };
    const pad = (n) => String(n).padStart(2, "0");

    const tick = () => {
      const now = Date.now();
      let diff = Math.max(0, target - now);
      if (diff === 0) {
        box.hidden = true;
        if (done) {
          done.hidden = false;
          if (now > end) done.textContent = "Ευχαριστούμε όλους που ήρθατε! 💛";
        }
        return false;
      }
      const s = Math.floor(diff / 1000);
      parts.days.textContent = Math.floor(s / 86400);
      parts.hours.textContent = pad(Math.floor((s % 86400) / 3600));
      parts.minutes.textContent = pad(Math.floor((s % 3600) / 60));
      parts.seconds.textContent = pad(s % 60);
      return true;
    };
    if (tick()) {
      const id = setInterval(() => { if (!tick()) clearInterval(id); }, 1000);
    }
  }

  /* ---------- Προσθήκη στο ημερολόγιο (.ics) ---------- */
  function addToCalendar() {
    if (!event?.start) return;
    const toICS = (d) => new Date(d).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    const esc = (t = "") => String(t).replace(/\\/g, "\\\\").replace(/([,;])/g, "\\$1").replace(/\n/g, "\\n");
    const end = event.end || new Date(new Date(event.start).getTime() + 2 * 3600e3).toISOString();
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//6th-vibes//event//EL",
      "CALSCALE:GREGORIAN",
      "BEGIN:VEVENT",
      `UID:${toICS(event.start)}-${Math.random().toString(36).slice(2)}@6th-vibes`,
      `DTSTAMP:${toICS(Date.now())}`,
      `DTSTART:${toICS(event.start)}`,
      `DTEND:${toICS(end)}`,
      `SUMMARY:${esc(event.title)}`,
      `LOCATION:${esc(event.location)}`,
      `DESCRIPTION:${esc((event.description || "") + "\n" + location.href)}`,
      "BEGIN:VALARM",
      "TRIGGER:-PT2H",
      "ACTION:DISPLAY",
      `DESCRIPTION:${esc(event.title)}`,
      "END:VALARM",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const a = Object.assign(document.createElement("a"), {
      href: URL.createObjectURL(blob),
      download: "ekdilosi.ics",
    });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  /* ---------- Share ---------- */
  async function share(btn) {
    const data = { title: document.title, text: event?.title || document.title, url: location.href };
    try {
      if (navigator.share) return await navigator.share(data);
      await navigator.clipboard.writeText(location.href);
      const old = btn.textContent;
      btn.textContent = "✅ Το link αντιγράφηκε!";
      setTimeout(() => (btn.textContent = old), 2000);
    } catch { /* ο χρήστης ακύρωσε */ }
  }

  /* ---------- Confetti (ελαφρύ, canvas) ---------- */
  function confetti() {
    if (reduceMotion) return;
    const canvas = document.querySelector(".confetti-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    ctx.scale(dpr, dpr);

    const css = getComputedStyle(document.documentElement);
    const colors = ["--primary", "--accent", "--pop"].map((v) => css.getPropertyValue(v).trim()).concat("#ffffff");
    const pieces = Array.from({ length: 140 }, () => ({
      x: innerWidth / 2 + (Math.random() - 0.5) * 120,
      y: innerHeight * 0.65,
      vx: (Math.random() - 0.5) * 14,
      vy: -Math.random() * 16 - 8,
      size: Math.random() * 8 + 5,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.3,
      color: colors[Math.floor(Math.random() * colors.length)],
      round: Math.random() > 0.6,
    }));

    let frame = 0;
    (function draw() {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      for (const p of pieces) {
        p.vy += 0.35;
        p.vx *= 0.99;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.round) { ctx.beginPath(); ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2); ctx.fill(); }
        else ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        ctx.restore();
      }
      if (++frame < 220) requestAnimationFrame(draw);
      else ctx.clearRect(0, 0, innerWidth, innerHeight);
    })();
  }

  /* ---------- Reveal on scroll ---------- */
  function initReveal() {
    const items = document.querySelectorAll(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    items.forEach((el, i) => { el.style.transitionDelay = `${(i % 3) * 80}ms`; io.observe(el); });
  }

  /* ---------- Marquee: διπλασιασμός για συνεχή κύλιση ---------- */
  function initMarquee() {
    document.querySelectorAll(".marquee__track").forEach((t) => { t.innerHTML += t.innerHTML; });
  }

  /* ---------- Buttons ---------- */
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const action = btn.dataset.action;
    if (action === "add-to-calendar") { addToCalendar(); confetti(); }
    if (action === "confetti") confetti();
    if (action === "share") share(btn);
  });

  initCountdown();
  initReveal();
  initMarquee();
})();
