/* ============================================================
   LANDING PREMIUM — cinematic engine (brand-agnostic)
   Works by convention on DOM hooks. See references/build-guide.md.
   · loader with asset progress
   · hero pinned canvas scroll-scrub (frames) with still fallback
   · film grain · parallax · reveal-on-scroll · topbar solid
   · cinema background videos: lazy-load + play-in-view
   · card grid: hover / in-view autoplay of a clip
   · lead form: validate → graceful personalized confirmation
   Usually you don't edit this file — you provide the hooks.
   ============================================================ */
(function () {
  "use strict";
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const TOUCH = matchMedia("(hover: none), (pointer: coarse)").matches;
  const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* -------------------- LOADER -------------------- */
  const loader = $("#loader"), loaderFill = $("#loaderFill"), loaderPct = $("#loaderPct");
  let doneCalled = false;
  function finishLoad() {
    if (doneCalled || !loader) { doneCalled = true; return; }
    doneCalled = true;
    if (loaderFill) loaderFill.style.width = "100%";
    if (loaderPct) loaderPct.textContent = "100%";
    setTimeout(() => loader.classList.add("done"), 260);
  }
  function setProgress(p) {
    p = clamp(Math.round(p * 100), 0, 100);
    if (loaderFill) loaderFill.style.width = p + "%";
    if (loaderPct) loaderPct.textContent = p + "%";
  }
  setTimeout(finishLoad, 6500); // safety: never trap the page

  /* -------------------- HERO SCROLL-SCRUB -------------------- */
  const hero = $("#hero"), canvas = $("#heroCanvas"), heroCopy = $("#heroCopy"), scrollcue = $("#scrollcue");
  const ctx = canvas ? canvas.getContext("2d", { alpha: true }) : null;
  let frames = [], frameCount = 0, framesReady = false;
  const DPR = Math.min(window.devicePixelRatio || 1, 2);

  function sizeCanvas() {
    if (!canvas) return;
    canvas.width = Math.round(innerWidth * DPR);
    canvas.height = Math.round(innerHeight * DPR);
  }
  function drawCover(img) {
    if (!ctx || !img || !img.naturalWidth) return;
    const cw = canvas.width, ch = canvas.height;
    const s = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
    const w = img.naturalWidth * s, h = img.naturalHeight * s;
    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
  }
  async function initHeroFrames() {
    if (!hero || !canvas || RM) { finishLoad(); return; }
    let manifest;
    try {
      const res = await fetch("assets/frames/hero/manifest.json", { cache: "no-store" });
      if (!res.ok) throw 0;
      manifest = await res.json();
    } catch (e) { finishLoad(); return; } // no frames yet → keep the poster
    frameCount = manifest.count | 0;
    if (frameCount < 2) { finishLoad(); return; }
    sizeCanvas();
    let loaded = 0;
    await Promise.all(Array.from({ length: frameCount }, (_, i) => new Promise(res => {
      const img = new Image();
      img.onload = img.onerror = () => { loaded++; setProgress(loaded / frameCount); res(); };
      img.src = `assets/frames/hero/f_${String(i + 1).padStart(4, "0")}.jpg`;
      frames[i] = img;
    })));
    framesReady = true;
    canvas.style.display = "block";
    drawCover(frames[0]);
    finishLoad();
    onScroll();
  }
  let smooth = 0, target = 0, rafPending = false;
  function heroProgress() {
    if (!hero) return 0;
    const range = hero.offsetHeight - innerHeight;
    return clamp((scrollY - hero.offsetTop) / (range || 1), 0, 1);
  }
  function renderHero() {
    rafPending = false;
    smooth += (target - smooth) * 0.16;
    if (framesReady) drawCover(frames[clamp(Math.round(smooth * (frameCount - 1)), 0, frameCount - 1)]);
    if (heroCopy) {
      const p = smooth, fade = clamp(1 - p / 0.42, 0, 1);
      heroCopy.style.opacity = fade;
      heroCopy.style.transform = `translateY(${-50 - p * 60}px) scale(${1 - p * 0.06})`;
    }
    if (Math.abs(target - smooth) > 0.0005) requestRAF();
  }
  function requestRAF() { if (!rafPending) { rafPending = true; requestAnimationFrame(renderHero); } }
  function onScroll() { if (hero) { target = heroProgress(); requestRAF(); } }

  /* -------------------- TOPBAR · SCROLLCUE · PARALLAX -------------------- */
  const topbar = $("#topbar"), parallaxEls = $$(".cinema-bg[data-parallax]");
  let ticking = false;
  function globalScroll() {
    const y = scrollY;
    if (topbar) topbar.classList.toggle("solid", y > innerHeight * 0.85);
    if (scrollcue) scrollcue.classList.toggle("hidden", y > 80);
    if (!RM) for (const el of parallaxEls) {
      const rect = el.parentElement.getBoundingClientRect();
      if (rect.bottom < -200 || rect.top > innerHeight + 200) continue;
      const amt = parseFloat(el.dataset.parallax) || 0.15;
      const center = rect.top + rect.height / 2 - innerHeight / 2;
      el.style.transform = `translate3d(0,${(-center * amt).toFixed(1)}px,0)`;
    }
  }
  addEventListener("scroll", () => {
    onScroll();
    if (!ticking) { ticking = true; requestAnimationFrame(() => { globalScroll(); ticking = false; }); }
  }, { passive: true });
  addEventListener("resize", () => { sizeCanvas(); if (framesReady) onScroll(); globalScroll(); });

  /* -------------------- REVEAL ON SCROLL -------------------- */
  const revealIO = new IntersectionObserver(es => {
    for (const e of es) if (e.isIntersecting) { e.target.classList.add("in"); revealIO.unobserve(e.target); }
  }, { threshold: 0.16, rootMargin: "0px 0px -8% 0px" });
  $$(".reveal").forEach(el => revealIO.observe(el));

  /* -------------------- CINEMA BACKGROUND VIDEOS -------------------- */
  const cinemaIO = new IntersectionObserver(es => {
    for (const e of es) {
      const v = e.target;
      if (e.isIntersecting) {
        if (v.preload === "none") { v.preload = "auto"; v.load(); }
        const pr = v.play(); if (pr && pr.catch) pr.catch(() => {});
      } else v.pause();
    }
  }, { threshold: 0.2 });
  $$(".cinema-bg video").forEach(v => cinemaIO.observe(v));

  /* -------------------- CARD GRID: hover / in-view autoplay -------------------- */
  const tiers = $$(".tier");
  function armCard(card) {
    const v = $("video", card);
    if (!v || v.dataset.armed) return;
    v.dataset.armed = "1";
    if (card.dataset.clip) { v.src = card.dataset.clip; v.load(); }
  }
  function playCard(card) {
    armCard(card);
    const v = $("video", card); if (!v) return;
    card.classList.add("playing");
    const pr = v.play(); if (pr && pr.catch) pr.catch(() => {});
  }
  function stopCard(card) {
    const v = $("video", card);
    card.classList.remove("playing");
    if (v) v.pause();
  }
  if (!TOUCH) tiers.forEach(c => {
    c.addEventListener("mouseenter", () => playCard(c));
    c.addEventListener("mouseleave", () => stopCard(c));
  });
  else {
    const cardIO = new IntersectionObserver(es => {
      for (const e of es) (e.isIntersecting && e.intersectionRatio > 0.75) ? playCard(e.target) : stopCard(e.target);
    }, { threshold: [0, 0.75, 1] });
    tiers.forEach(c => cardIO.observe(c));
  }

  /* -------------------- LEAD FORM -------------------- */
  const form = $("#leadForm") || $("form.lead-form");
  if (form) {
    const emailRe = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    form.addEventListener("submit", ev => {
      ev.preventDefault();
      let ok = true;
      $$("input[required], select[required], textarea[required]", form).forEach(el => {
        const valid = el.type === "email" ? emailRe.test(el.value) : !!el.value.trim();
        const field = el.closest(".field") || el;
        field.classList.toggle("invalid", !valid);
        if (!valid) ok = false;
      });
      if (!ok) { const bad = $(".invalid input, .invalid select", form); if (bad) bad.focus(); return; }

      // Best-effort personalization from a name + optional tier/plan select.
      // The default sentence lives in the HTML ([data-success-line]); we prepend
      // a "Grazie, <Nome>." / "Thank you, <Name>." and optionally name the choice.
      const line = $("[data-success-line]", form);
      if (line) {
        const nameEl = $("[name=name]", form);
        const first = nameEl && nameEl.value.trim() ? nameEl.value.trim().split(/\s+/)[0] : "";
        const choiceEl = $("[name=tier], [name=plan]", form);
        const choice = choiceEl && choiceEl.selectedIndex >= 0 ? choiceEl.options[choiceEl.selectedIndex].text : "";
        const base = line.dataset.successLine || line.textContent || "";
        const it = !/thank/i.test(base); // Italian if the base copy isn't English
        if (first) {
          const hi = it ? `Grazie, ${first}.` : `Thank you, ${first}.`;
          const tail = choice
            ? (it ? ` Ti scriviamo a proposito di ${choice} — a breve, in privato.` : ` We'll write to you about ${choice} — privately, and soon.`)
            : (it ? ` Ti scriviamo a breve, in privato.` : ` We'll be in touch privately, and soon.`);
          line.textContent = hi + tail;
        } else line.textContent = base;
      }
      form.classList.add("sent");
      form.scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "center" });
    });
    $$("input, select, textarea", form).forEach(el =>
      el.addEventListener("input", () => (el.closest(".field") || el).classList.remove("invalid")));
  }

  /* -------------------- FILM GRAIN -------------------- */
  const grainEl = $("#grain");
  if (grainEl && !RM) {
    const g = document.createElement("canvas"); g.width = g.height = 180;
    const gc = g.getContext("2d"), id = gc.createImageData(180, 180);
    for (let i = 0; i < id.data.length; i += 4) {
      const v = 20 + Math.random() * 235;
      id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255;
    }
    gc.putImageData(id, 0, 0);
    grainEl.style.backgroundImage = `url(${g.toDataURL()})`;
    let gi = 0;
    setInterval(() => { gi = (gi + 1) % 6; grainEl.style.backgroundPosition = `${(gi * 47) % 180}px ${(gi * 83) % 180}px`; }, 90);
  }

  /* -------------------- BOOT -------------------- */
  sizeCanvas();
  if (canvas) canvas.style.display = "none"; // poster shows until frames ready
  initHeroFrames();
  globalScroll();
})();
