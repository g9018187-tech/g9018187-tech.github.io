(() => {
  "use strict";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = (t) => 1 - Math.pow(1 - t, 3);
  const smooth = (t) => t * t * (3 - 2 * t);

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));

  /* ---------- nav state + active link ---------- */
  const nav = document.getElementById("nav");
  const progress = document.getElementById("progress");
  const navLinks = [...document.querySelectorAll(".nav nav a")];
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);

  /* ---------- dust particles ---------- */
  const canvas = document.getElementById("dust");
  const ctx = canvas && canvas.getContext("2d");
  let W = 0, H = 0, parts = [];
  function resizeCanvas() {
    if (!canvas) return;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = W < 700 ? 34 : 70;
    parts = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.4 + 0.3,
      vx: (Math.random() - 0.5) * 0.12, vy: -Math.random() * 0.18 - 0.03,
      a: Math.random() * 0.5 + 0.15, p: Math.random() * Math.PI * 2,
    }));
  }
  resizeCanvas();
  addEventListener("resize", resizeCanvas);

  /* ---------- pointer ---------- */
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
  if (fine) addEventListener("pointermove", (e) => {
    pointer.tx = (e.clientX / innerWidth - 0.5) * 2;
    pointer.ty = (e.clientY / innerHeight - 0.5) * 2;
  }, { passive: true });

  /* card spotlight + tilt */
  document.querySelectorAll("[data-tiltcard]").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      card.style.setProperty("--mx", x + "px");
      card.style.setProperty("--my", y + "px");
      if (fine && !reduce) {
        const rx = ((y / r.height) - 0.5) * -8, ry = ((x / r.width) - 0.5) * 8;
        card.style.transform = "perspective(1000px) rotateX(" + rx + "deg) rotateY(" + ry + "deg) translateZ(0)";
      }
    });
    card.addEventListener("pointerleave", () => { card.style.transform = ""; });
  });

  /* ---------- scroll-linked scenes ---------- */
  const hero = document.querySelector(".hero");
  const heroPhone = document.getElementById("heroPhone");
  const heroGiant = hero.querySelector(".giant");
  const heroCopy = hero.querySelector(".hero-copy");
  const chips = [...hero.querySelectorAll(".chip")];

  const tour = document.querySelector(".tour");
  const tourPhone = document.getElementById("tourPhone");
  const tourImgs = [...tourPhone.querySelectorAll("img")];
  const steps = [...document.querySelectorAll(".tour-copy .step")];
  const callouts = [...document.querySelectorAll(".callout")];
  const dots = [...document.querySelectorAll("#tourDots button")];
  const tourGiant = document.getElementById("tourGiant");
  const tourBar = document.getElementById("tourBar");
  const tourNames = ["ЦДЗ", "ДЗ", "НЕЙРОНКА", "НАСТРОЙКИ"];
  let activeStep = -1;

  dots.forEach((d) => d.addEventListener("click", () => {
    const i = +d.dataset.go;
    const top = tour.offsetTop + (tour.offsetHeight - innerHeight) * ((i + 0.5) / 4);
    scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  }));

  const finale = document.querySelector(".finale");
  const fPhones = [...finale.querySelectorAll(".phones .phone")];
  const giants = [...document.querySelectorAll(".giant[data-gx]")];
  const pars = [...document.querySelectorAll("[data-par]")];

  let sy = scrollY, smoothY = scrollY, last = performance.now(), t0 = performance.now();
  addEventListener("scroll", () => { sy = scrollY; }, { passive: true });

  function setStep(i) {
    if (i === activeStep) return;
    activeStep = i;
    tourImgs.forEach((im, k) => im.classList.toggle("on", k === i));
    steps.forEach((s) => s.classList.toggle("on", +s.dataset.step === i));
    callouts.forEach((c) => { c.style.opacity = +c.dataset.for === i ? "1" : "0"; });
    dots.forEach((d, k) => d.classList.toggle("on", k === i));
    tourGiant.textContent = tourNames[i];
  }

  function frame(now) {
    const dt = Math.min(64, now - last) / 16.667; last = now;
    const time = (now - t0) / 1000;
    const k = reduce ? 1 : 1 - Math.pow(1 - 0.12, dt);
    smoothY = lerp(smoothY, sy, k);
    pointer.x = lerp(pointer.x, pointer.tx, 0.06 * dt);
    pointer.y = lerp(pointer.y, pointer.ty, 0.06 * dt);
    const vh = innerHeight, vw = innerWidth;
    const mobile = vw <= 860;

    // nav + progress
    nav.classList.toggle("scrolled", sy > 30);
    const max = document.documentElement.scrollHeight - vh;
    progress.style.transform = "scaleX(" + (max > 0 ? sy / max : 0) + ")";
    let cur = -1;
    sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= vh * 0.45) cur = i; });
    navLinks.forEach((a, i) => a.classList.toggle("on", i === cur));

    // hero: phone flies away, rotates, shrinks as we scroll past
    const hp = clamp(smoothY / vh, 0, 1.2);
    const he = smooth(clamp(hp, 0, 1));
    if (heroPhone) {
      const intro = reduce ? 1 : ease(clamp(time / 1.6, 0, 1));
      const ry = lerp(-28, 0, intro) + pointer.x * 10 + he * (mobile ? 20 : 38);
      const rx = lerp(18, 0, intro) - pointer.y * 8 + he * 14;
      const rz = lerp(-6, 0, intro) + he * -8;
      const sc = lerp(0.82, 1, intro) * (1 - he * 0.28);
      const ty = (1 - intro) * 80 - he * vh * (mobile ? 0.22 : 0.35);
      const tx = he * (mobile ? 0 : vw * 0.12);
      heroPhone.style.transform = "translate3d(" + tx + "px," + ty + "px,0) scale(" + sc + ")";
      heroPhone.firstElementChild.style.transform = "rotateX(" + rx + "deg) rotateY(" + ry + "deg) rotateZ(" + rz + "deg)";
      heroPhone.style.opacity = String(1 - clamp((hp - 0.55) / 0.5, 0, 1));
    }
    if (heroGiant) heroGiant.style.transform = "translate(-50%,-50%) translate3d(" + (-he * vw * 0.25) + "px," + (-he * vh * 0.1) + "px,0) scale(" + (1 + he * 0.15) + ")";
    if (heroCopy) { heroCopy.style.opacity = String(1 - clamp(hp / 0.6, 0, 1)); heroCopy.style.transform = "translate3d(" + (-he * 80) + "px,0,0)"; }
    chips.forEach((c, i) => {
      const dir = i % 2 ? 1 : -1;
      c.style.transform = "translate3d(" + (dir * he * vw * 0.3) + "px," + (-he * 60) + "px,0)";
      c.style.opacity = String(1 - clamp(hp / 0.5, 0, 1));
    });

    // tour
    if (tour) {
      const r = tour.getBoundingClientRect();
      const total = tour.offsetHeight - vh;
      const p = clamp(-r.top / total, 0, 1);
      const visible = r.bottom > 0 && r.top < vh;
      if (visible) {
        const f = p * 4;                       // 0..4
        const idx = clamp(Math.floor(f), 0, 3);
        setStep(idx);
        const local = clamp(f - idx, 0, 1);     // progress within step
        // transition blend between steps
        const enter = smooth(clamp(local / 0.28, 0, 1));
        const exit = smooth(clamp((local - 0.78) / 0.22, 0, 1));
        const side = idx % 2 === 0 ? -1 : 1;    // even: phone leftish, odd: rightish
        const targetX = mobile ? 0 : side * vw * 0.13;
        const fromX = idx === 0 ? 0 : -side * vw * 0.13;
        const x = lerp(fromX + (idx === 0 ? 0 : side * vw * 0.0), targetX, enter) + (exit && idx < 3 ? -side * vw * 0.0 : 0);
        const ry = lerp(-side * 42, side * 14, enter) + exit * side * 30 + pointer.x * 6;
        const rx = lerp(10, -2, enter) + exit * -8 - pointer.y * 5;
        const rz = lerp(-side * 8, side * 2, enter);
        const sc = lerp(0.86, 1, enter) * lerp(1, 0.92, exit);
        const yIn = lerp(vh * 0.12, 0, enter) - exit * vh * 0.1;
        const float = reduce ? 0 : Math.sin(time * 1.1) * 6;
        tourPhone.style.transform = "translate3d(" + x + "px," + (yIn + float + (mobile ? 0 : 0)) + "px,0) scale(" + sc + ")";
        tourPhone.firstElementChild.style.transform = "rotateX(" + rx + "deg) rotateY(" + ry + "deg) rotateZ(" + rz + "deg)";
        tourGiant.style.transform = "translate(-50%,-50%) translate3d(" + ((0.5 - p) * vw * 0.35) + "px,0,0)";
        tourBar.style.transform = "scaleX(" + p + ")";
        // callouts follow phone
        const fade = enter * (1 - exit);
        callouts.forEach((c) => {
          if (+c.dataset.for !== idx) { c.style.opacity = "0"; return; }
          c.style.opacity = String(fade);
        });
        positionCallouts(x);
      }
    }

    // finale phones fly in
    if (finale) {
      const r = finale.getBoundingClientRect();
      const p = clamp(1 - r.top / vh, 0, 1);
      const e = ease(p);
      const [p2, p3, p1] = fPhones;
      if (p1) {
        p1.style.transform = "translateX(-50%) translate3d(0," + ((1 - e) * 160) + "px,0) scale(" + lerp(0.8, 1, e) + ") rotateX(" + ((1 - e) * 30) + "deg)";
        p2.style.transform = "translateX(calc(-50% - " + lerp(20, 120, e) + "%)) translateY(" + (40 + (1 - e) * 120) + "px) rotateY(" + lerp(70, 28, e) + "deg) rotateZ(" + lerp(-20, -6, e) + "deg) scale(.9)";
        p3.style.transform = "translateX(calc(-50% + " + lerp(20, 120, e) + "%)) translateY(" + (40 + (1 - e) * 120) + "px) rotateY(" + lerp(-70, -28, e) + "deg) rotateZ(" + lerp(20, 6, e) + "deg) scale(.9)";
        p2.style.opacity = p3.style.opacity = String(0.25 + e * 0.55);
      }
    }

    // giant words parallax
    giants.forEach((g) => {
      const r = g.parentElement.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      const c = (r.top + r.height / 2 - vh / 2) / vh;
      g.style.transform = "translate(-50%,-50%) translate3d(" + (c * vw * parseFloat(g.dataset.gx)) + "px," + (-c * 40) + "px,0)";
    });
    pars.forEach((el) => {
      const s = parseFloat(el.dataset.par);
      el.style.translate = (pointer.x * s * 300) + "px " + (smoothY * s + pointer.y * s * 200) + "px";
    });

    // dust
    if (ctx && !reduce) {
      ctx.clearRect(0, 0, W, H);
      for (const q of parts) {
        q.x += q.vx; q.y += q.vy; q.p += 0.01;
        if (q.y < -5) { q.y = H + 5; q.x = Math.random() * W; }
        if (q.x < -5) q.x = W + 5; if (q.x > W + 5) q.x = -5;
        ctx.globalAlpha = q.a * (0.6 + 0.4 * Math.sin(q.p));
        ctx.fillStyle = "#efe7d8";
        ctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    requestAnimationFrame(frame);
  }

  // callouts anchored to phone edges
  const calloutPos = [
    [{ sel: 0, side: "l", y: 0.10 }, { sel: 1, side: "r", y: 0.27 }],
    [{ sel: 2, side: "l", y: 0.12 }, { sel: 3, side: "r", y: 0.19 }],
    [{ sel: 4, side: "l", y: 0.14 }, { sel: 5, side: "r", y: 0.84 }],
    [{ sel: 6, side: "l", y: 0.12 }, { sel: 7, side: "r", y: 0.74 }],
  ];
  function positionCallouts() {
    if (innerWidth <= 860) return;
    const stage = tourPhone.parentElement.getBoundingClientRect();
    const pr = tourPhone.getBoundingClientRect();
    calloutPos.forEach((pair) => pair.forEach((c) => {
      const el = callouts[c.sel];
      if (!el) return;
      const top = pr.top - stage.top + pr.height * c.y;
      el.style.top = top + "px";
      if (c.side === "l") { el.style.right = (stage.right - pr.left + 6) + "px"; el.style.left = "auto"; }
      else { el.style.left = (pr.right - stage.left + 6) + "px"; el.style.right = "auto"; }
    }));
  }

  // hero phone inner element needs 3d base
  if (heroPhone) heroPhone.firstElementChild.style.transformStyle = "preserve-3d";
  requestAnimationFrame(frame);
})();
