(() => {
  "use strict";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = (t) => 1 - Math.pow(1 - t, 3);
  const smooth = (t) => t * t * (3 - 2 * t);
  const AUTOPLAY_MS = 7600;

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));

  /* ---------- theme ---------- */
  const themeToggle = document.getElementById("themeToggle");
  const themeColor = document.getElementById("themeColor");
  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
  }
  function applyTheme(theme, persist) {
    const next = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    if (themeColor) themeColor.setAttribute("content", next === "light" ? "#f4efe6" : "#070708");
    if (themeToggle) {
      const light = next === "light";
      themeToggle.setAttribute("aria-pressed", light ? "true" : "false");
      themeToggle.setAttribute("aria-label", light ? "Включить тёмную тему" : "Включить светлую тему");
    }
    if (persist) {
      try { localStorage.setItem("xvigay-theme", next); } catch (e) {}
    }
  }
  applyTheme(currentTheme(), false);
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const root = document.documentElement;
      root.classList.add("theme-anim");
      applyTheme(currentTheme() === "light" ? "dark" : "light", true);
      window.setTimeout(() => root.classList.remove("theme-anim"), 500);
    });
  }

  /* ---------- nav ---------- */
  const nav = document.getElementById("nav");
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const progress = document.getElementById("progress");
  const navLinks = [...document.querySelectorAll(".nav nav a")];
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);

  function setMenu(open) {
    nav.classList.toggle("open", open);
    document.body.classList.toggle("nav-open", open);
    if (navToggle) {
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      navToggle.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
    }
  }
  if (navToggle) {
    navToggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
    navMenu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
    addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
  }

  /* ---------- dust particles ---------- */
  const canvas = document.getElementById("dust");
  const ctx = canvas && canvas.getContext("2d", { alpha: true });
  let W = 0, H = 0, parts = [];
  function resizeCanvas() {
    if (!canvas) return;
    const dpr = Math.min(devicePixelRatio || 1, innerWidth < 700 ? 1.25 : 1.75);
    W = innerWidth; H = innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = reduce ? 0 : (W < 700 ? 22 : 48);
    parts = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.3 + 0.3,
      vx: (Math.random() - 0.5) * 0.1, vy: -Math.random() * 0.16 - 0.03,
      a: Math.random() * 0.45 + 0.12, p: Math.random() * Math.PI * 2,
    }));
  }
  resizeCanvas();
  addEventListener("resize", resizeCanvas, { passive: true });

  /* ---------- pointer ---------- */
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
  if (fine) addEventListener("pointermove", (e) => {
    pointer.tx = (e.clientX / innerWidth - 0.5) * 2;
    pointer.ty = (e.clientY / innerHeight - 0.5) * 2;
  }, { passive: true });

  document.querySelectorAll("[data-tiltcard]").forEach((card) => {
    if (!fine || reduce) return;
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      card.style.setProperty("--mx", x + "px");
      card.style.setProperty("--my", y + "px");
      const rx = ((y / r.height) - 0.5) * -6, ry = ((x / r.width) - 0.5) * 6;
      card.style.transform = "perspective(1000px) rotateX(" + rx + "deg) rotateY(" + ry + "deg) translateZ(0)";
    });
    card.addEventListener("pointerleave", () => { card.style.transform = ""; });
  });

  /* ---------- scenes ---------- */
  const hero = document.querySelector(".hero");
  const heroPhone = document.getElementById("heroPhone");
  const heroGiant = hero.querySelector(".giant");
  const heroCopy = hero.querySelector(".hero-copy");
  const chips = [...hero.querySelectorAll(".chip")];

  const tour = document.querySelector(".tour");
  const tourStage = document.getElementById("tourStage");
  const tourPhone = document.getElementById("tourPhone");
  const tourPhoneInner = tourPhone && tourPhone.querySelector(".phone");
  const tourImgs = tourPhone ? [...tourPhone.querySelectorAll("img")] : [];
  const steps = [...document.querySelectorAll(".tour-copy .step")];
  const callouts = [...document.querySelectorAll(".callout")];
  const dots = [...document.querySelectorAll("#tourDots button")];
  const tourGiant = document.getElementById("tourGiant");
  const tourNames = ["ЦДЗ", "ДЗ", "НЕЙРОНКА", "НАСТРОЙКИ"];
  const poses = [
    { rx: 5, ry: -16, rz: -3, tx: -10 },
    { rx: -3, ry: 16, rz: 3, tx: 10 },
    { rx: 4, ry: -14, rz: -2, tx: -8 },
    { rx: -2, ry: 14, rz: 2, tx: 8 },
  ];

  const finale = document.querySelector(".finale");
  const fPhones = [...finale.querySelectorAll(".phones .phone")];
  const giants = [...document.querySelectorAll(".giant[data-gx]")];
  const pars = [...document.querySelectorAll("[data-par]")];

  let sy = scrollY, smoothY = scrollY, last = performance.now(), t0 = performance.now();
  let heroOn = true, tourOn = false, finaleOn = false, pageOn = !document.hidden;
  let activeStep = 0, autoplayOn = false, autoplayStart = 0, autoplayPausedAt = 0, holding = false;
  let raf = 0;
  let tourScrollStep = 0, scrollSyncing = false, screenStep = 0;
  const poseNow = { rx: 5, ry: -16, rz: -3, tx: -10, ty: 0 };

  addEventListener("scroll", () => { sy = scrollY; }, { passive: true });
  document.addEventListener("visibilitychange", () => {
    pageOn = !document.hidden;
    if (pageOn) startLoop();
    else pauseAutoplay();
  });

  const vis = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.target === hero) heroOn = e.isIntersecting;
      if (e.target === tour) {
        tourOn = e.isIntersecting;
        if (tourOn) resumeAutoplay(true);
        else pauseAutoplay();
      }
      if (e.target === finale) finaleOn = e.isIntersecting;
    }
  }, { threshold: 0.18 });
  if (hero) vis.observe(hero);
  if (tour) vis.observe(tour);
  if (finale) vis.observe(finale);

  function tourPinned() {
    if (!tour) return false;
    const r = tour.getBoundingClientRect();
    return r.top <= 2 && r.bottom >= innerHeight - 2;
  }

  function tourSpan() {
    return Math.max(1, tour.offsetHeight - innerHeight);
  }

  function stepFromScroll() {
    const p = clamp((scrollY - tour.offsetTop) / tourSpan(), 0, 0.999);
    return Math.min(3, Math.floor(p * 4));
  }

  function scrollTopForStep(i) {
    return tour.offsetTop + tourSpan() * ((i + 0.5) / 4);
  }

  function syncScrollToStep(i) {
    if (!tourPinned()) return;
    const y = scrollTopForStep(i);
    if (Math.abs(scrollY - y) < 3) return;
    scrollSyncing = true;
    const html = document.documentElement;
    const prev = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";
    scrollTo(0, y);
    html.style.scrollBehavior = prev;
    sy = y;
    requestAnimationFrame(() => { scrollSyncing = false; });
  }

  function syncStepFromScroll() {
    if (!tour || scrollSyncing || !tourPinned()) return;
    const s = stepFromScroll();
    if (s === tourScrollStep) return;
    tourScrollStep = s;
    setStep(s, true);
  }

  function setProgress(p) {
    dots.forEach((d, k) => d.style.setProperty("--p", k === activeStep ? String(p) : "0"));
  }

  let stepSwap = 0;

  function paintStep(next) {
    steps.forEach((s) => {
      const on = +s.dataset.step === next;
      s.classList.toggle("on", on);
      if (on) s.classList.remove("out");
    });
    clearTimeout(paintStep.outTimer);
    paintStep.outTimer = setTimeout(() => {
      steps.forEach((s) => { if (!s.classList.contains("on")) s.classList.remove("out"); });
    }, 920);
    callouts.forEach((c) => c.classList.toggle("on", +c.dataset.for === next));
    if (tourGiant) {
      tourGiant.textContent = tourNames[next];
      tourGiant.classList.remove("swap");
    }
    if (tour) {
      tour.classList.toggle("copy-right", next % 2 === 0);
      tour.classList.toggle("copy-left", next % 2 === 1);
    }
    positionCallouts();
  }

  function showScreen(next) {
    const incoming = tourImgs[next];
    const reveal = () => {
      if (activeStep !== next) return;
      tourImgs.forEach((im, k) => {
        im.classList.toggle("prev", k === screenStep && k !== next);
        im.classList.toggle("on", k === next);
      });
      screenStep = next;
      clearTimeout(showScreen.timer);
      showScreen.timer = setTimeout(() => {
        tourImgs.forEach((im) => im.classList.remove("prev"));
      }, 1200);
    };
    if (incoming.complete && incoming.naturalWidth) reveal();
    else incoming.decode().then(reveal).catch(reveal);
  }

  function setStep(i, fromUser) {
    const next = ((i % 4) + 4) % 4;
    const changed = next !== activeStep;
    if (!changed && !stepSwap) return;
    const outgoing = activeStep;
    activeStep = next;
    tourScrollStep = next;
    showScreen(next);
    dots.forEach((d, k) => {
      d.classList.toggle("on", k === next);
      d.setAttribute("aria-selected", k === next ? "true" : "false");
    });
    if (fromUser || changed) restartAutoplay();
    if (!changed || reduce) {
      clearTimeout(stepSwap);
      stepSwap = 0;
      paintStep(next);
      return;
    }
    steps.forEach((s) => {
      const was = +s.dataset.step === outgoing;
      s.classList.toggle("out", was);
      if (was) s.classList.remove("on");
    });
    callouts.forEach((c) => c.classList.remove("on"));
    if (tourGiant) tourGiant.classList.add("swap");
    clearTimeout(stepSwap);
    stepSwap = setTimeout(() => {
      stepSwap = 0;
      paintStep(next);
    }, 420);
  }

  function restartAutoplay() {
    autoplayStart = performance.now();
    autoplayPausedAt = 0;
    setProgress(reduce ? 1 : 0);
    autoplayOn = tourOn && pageOn && !reduce && !holding;
  }
  function pauseAutoplay() {
    if (!autoplayOn) return;
    autoplayOn = false;
    autoplayPausedAt = performance.now();
  }
  function resumeAutoplay(resetIfIdle) {
    if (reduce || !tourOn || !pageOn || holding) return;
    if (autoplayPausedAt) {
      autoplayStart += performance.now() - autoplayPausedAt;
      autoplayPausedAt = 0;
    } else if (resetIfIdle && !autoplayStart) {
      autoplayStart = performance.now();
    }
    autoplayOn = true;
  }

  function go(delta, fromUser) {
    const next = clamp(activeStep + delta, 0, 3);
    setStep(next, fromUser);
    syncScrollToStep(next);
  }

  dots.forEach((d) => d.addEventListener("click", () => {
    const i = +d.dataset.go;
    setStep(i, true);
    syncScrollToStep(i);
  }));

  addEventListener("scroll", () => { syncStepFromScroll(); }, { passive: true });

  let drag = null;
  const tourControl = "a,button,input,textarea,select,label,[role='tab'],[role='button']";
  function stopTourDrag() {
    drag = null;
    holding = false;
    if (tourStage) tourStage.classList.remove("is-dragging");
  }
  function finishTourDrag(e, cancelled) {
    if (!drag) return;
    const startX = drag.x, startY = drag.y;
    stopTourDrag();
    if (cancelled) { resumeAutoplay(false); return; }
    const dx = e.clientX - startX, dy = e.clientY - startY;
    const adx = Math.abs(dx), ady = Math.abs(dy);
    if (adx > 42 && adx > ady * 1.15) {
      const before = activeStep;
      go(dx < 0 ? 1 : -1, true);
      if (activeStep === before) resumeAutoplay(false);
      return;
    }
    if (adx < 12 && ady < 12 && tourStage) {
      const rect = tourStage.getBoundingClientRect();
      const x = startX - rect.left;
      const before = activeStep;
      if (x < rect.width * 0.5) go(-1, true);
      else go(1, true);
      if (activeStep === before) resumeAutoplay(false);
      return;
    }
    resumeAutoplay(false);
  }
  if (tourStage) {
    tourStage.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      const node = e.target instanceof Element ? e.target : e.target.parentElement;
      if (node && node.closest(tourControl)) return;
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
      holding = true;
      pauseAutoplay();
      tourStage.classList.add("is-dragging");
      if (e.pointerType === "mouse") e.preventDefault();
      try { tourStage.setPointerCapture(e.pointerId); } catch (_) {}
    });
    tourStage.addEventListener("pointerup", (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      finishTourDrag(e, false);
    });
    tourStage.addEventListener("pointercancel", (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      finishTourDrag(e, true);
    });
  }

  addEventListener("keydown", (e) => {
    if (!tourOn) return;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      const next = Math.min(3, activeStep + 1);
      setStep(next, true);
      syncScrollToStep(next);
    }
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.max(0, activeStep - 1);
      setStep(next, true);
      syncScrollToStep(next);
    }
  });

  const calloutPos = [
    [{ sel: 0, side: "l", y: 0.10 }, { sel: 1, side: "r", y: 0.27 }],
    [{ sel: 2, side: "l", y: 0.12 }, { sel: 3, side: "r", y: 0.19 }],
    [{ sel: 4, side: "l", y: 0.14 }, { sel: 5, side: "r", y: 0.84 }],
    [{ sel: 6, side: "l", y: 0.12 }, { sel: 7, side: "r", y: 0.74 }],
  ];
  function positionCallouts() {
    if (innerWidth <= 860 || !tourPhone) return;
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

  function updateChrome() {
    nav.classList.toggle("scrolled", sy > 24);
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = "scaleX(" + (max > 0 ? sy / max : 0) + ")";
    let cur = -1;
    sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= innerHeight * 0.45) cur = i; });
    navLinks.forEach((a, i) => a.classList.toggle("on", i === cur));
  }

  function frame(now) {
    raf = 0;
    if (!pageOn) return;
    const dt = Math.min(64, now - last) / 16.667; last = now;
    const time = (now - t0) / 1000;
    const k = reduce ? 1 : 1 - Math.pow(1 - 0.14, dt);
    smoothY = lerp(smoothY, sy, k);
    pointer.x = lerp(pointer.x, pointer.tx, 0.08 * dt);
    pointer.y = lerp(pointer.y, pointer.ty, 0.08 * dt);
    const vh = innerHeight, vw = innerWidth;
    const mobile = vw <= 860;

    updateChrome();
    syncStepFromScroll();

    if (heroOn && heroPhone) {
      const hp = clamp(smoothY / vh, 0, 1.2);
      const he = smooth(clamp(hp, 0, 1));
      const intro = reduce ? 1 : ease(clamp(time / 1.4, 0, 1));
      const ry = lerp(-22, 0, intro) + pointer.x * 8 + he * (mobile ? 14 : 28);
      const rx = lerp(14, 0, intro) - pointer.y * 6 + he * 10;
      const rz = lerp(-4, 0, intro) + he * -6;
      const sc = lerp(0.88, 1, intro) * (1 - he * 0.22);
      const ty = (1 - intro) * 56 - he * vh * (mobile ? 0.16 : 0.28);
      const tx = he * (mobile ? 0 : vw * 0.1);
      heroPhone.style.transform = "translate3d(" + tx + "px," + ty + "px,0) scale(" + sc + ")";
      heroPhone.firstElementChild.style.transform = "rotateX(" + rx + "deg) rotateY(" + ry + "deg) rotateZ(" + rz + "deg)";
      heroPhone.style.opacity = String(1 - clamp((hp - 0.55) / 0.5, 0, 1));
      if (heroGiant) heroGiant.style.transform = "translate(-50%,-50%) translate3d(" + (-he * vw * 0.18) + "px," + (-he * vh * 0.08) + "px,0) scale(" + (1 + he * 0.1) + ")";
      if (heroCopy) { heroCopy.style.opacity = String(1 - clamp(hp / 0.6, 0, 1)); heroCopy.style.transform = "translate3d(" + (-he * 48) + "px,0,0)"; }
      chips.forEach((c, i) => {
        const dir = i % 2 ? 1 : -1;
        c.style.transform = "translate3d(" + (dir * he * vw * 0.22) + "px," + (-he * 40) + "px,0)";
        c.style.opacity = String(1 - clamp(hp / 0.5, 0, 1));
      });
    }

    if (tourPhone && tourPhoneInner) {
      const p = poses[activeStep];
      const tilt = mobile ? 0.55 : 1;
      const k = reduce ? 1 : 1 - Math.pow(1 - 0.026, dt);
      poseNow.rx = lerp(poseNow.rx, p.rx * tilt, k);
      poseNow.ry = lerp(poseNow.ry, p.ry * tilt, k);
      poseNow.rz = lerp(poseNow.rz, p.rz * tilt, k);
      poseNow.tx = lerp(poseNow.tx, mobile ? 0 : p.tx, k);
      const breathX = reduce ? 0 : Math.sin(time * 0.62) * 1.7;
      const breathY = reduce ? 0 : Math.cos(time * 0.47) * 2.3;
      const floatY = reduce ? 0 : Math.sin(time * 0.86) * 8;
      const parX = fine && !reduce ? pointer.x * 4 : 0;
      const parY = fine && !reduce ? pointer.y * 3 : 0;
      tourPhone.style.transform = "translate3d(" + poseNow.tx + "px," + floatY + "px,0)";
      tourPhoneInner.style.transform = "rotateX(" + (poseNow.rx + breathX - parY) + "deg) rotateY(" + (poseNow.ry + breathY + parX) + "deg) rotateZ(" + poseNow.rz + "deg)";
      if (tourGiant && !reduce) {
        tourGiant.style.transform = "translate(-50%,-50%) translate3d(" + (Math.sin(time * 0.22) * 22) + "px," + (Math.cos(time * 0.17) * 12) + "px,0)";
      }
    }

    if (autoplayOn) {
      const p = clamp((now - autoplayStart) / AUTOPLAY_MS, 0, 1);
      setProgress(p);
      if (p >= 1 && activeStep < 3) {
        setStep(activeStep + 1, false);
        syncScrollToStep(activeStep);
      } else if (p >= 1) {
        autoplayOn = false;
        setProgress(1);
      }
    }

    if (finaleOn) {
      const r = finale.getBoundingClientRect();
      const p = clamp(1 - r.top / vh, 0, 1);
      const e = ease(p);
      const [p2, p3, p1] = fPhones;
      if (p1) {
        p1.style.transform = "translateX(-50%) translate3d(0," + ((1 - e) * 120) + "px,0) scale(" + lerp(0.86, 1, e) + ") rotateX(" + ((1 - e) * 22) + "deg)";
        p2.style.transform = "translateX(calc(-50% - " + lerp(40, mobile ? 95 : 120, e) + "%)) translateY(" + (40 + (1 - e) * 80) + "px) rotateY(" + lerp(48, 28, e) + "deg) rotateZ(" + lerp(-14, -6, e) + "deg) scale(.9)";
        p3.style.transform = "translateX(calc(-50% + " + lerp(40, mobile ? 95 : 120, e) + "%)) translateY(" + (40 + (1 - e) * 80) + "px) rotateY(" + lerp(-48, -28, e) + "deg) rotateZ(" + lerp(14, 6, e) + "deg) scale(.9)";
        p2.style.opacity = p3.style.opacity = String(0.35 + e * 0.5);
      }
    }

    giants.forEach((g) => {
      if (g === tourGiant) return;
      const r = g.parentElement.getBoundingClientRect();
      if (r.bottom < -160 || r.top > vh + 160) return;
      const c = (r.top + r.height / 2 - vh / 2) / vh;
      g.style.transform = "translate(-50%,-50%) translate3d(" + (c * vw * parseFloat(g.dataset.gx) * 0.7) + "px," + (-c * 24) + "px,0)";
    });
    if (fine) pars.forEach((el) => {
      const s = parseFloat(el.dataset.par);
      el.style.translate = (pointer.x * s * 220) + "px " + (smoothY * s * 0.6 + pointer.y * s * 140) + "px";
    });

    if (ctx && !reduce && parts.length) {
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
    startLoop();
  }

  function startLoop() {
    if (!raf && pageOn) raf = requestAnimationFrame(frame);
  }

  if (heroPhone) heroPhone.firstElementChild.style.transformStyle = "preserve-3d";
  if (tourPhone) {
    tourImgs.forEach((img) => { if (img.decode) img.decode().catch(() => {}); });
    paintStep(0);
    showScreen(0);
    positionCallouts();
  }
  addEventListener("resize", () => {
    positionCallouts();
  }, { passive: true });
  startLoop();
})();
