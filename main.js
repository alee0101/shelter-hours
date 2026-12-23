/* Shelter Hours: interactions. No libraries. */
(() => {
  "use strict";

  // Paste the Google Form link here once it exists. Until then, Volunteer buttons open an email.
  const VOLUNTEER_FORM_URL = "";
  const EMAIL = "anthonyjlee0511@gmail.com";

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ---------- volunteer links ---------- */
  const volunteerHref = VOLUNTEER_FORM_URL ||
    `mailto:${EMAIL}?subject=${encodeURIComponent("Volunteering with Shelter Hours")}&body=${encodeURIComponent("Name:\nEmail:\n")}`;
  $$("[data-volunteer]").forEach(a => {
    a.href = volunteerHref;
    if (VOLUNTEER_FORM_URL) { a.target = "_blank"; a.rel = "noopener"; }
  });

  /* ---------- nav ---------- */
  const nav = $("#nav");
  const toggle = $(".menu-toggle");
  const setMenu = open => {
    document.body.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  toggle.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
  $$("#menu a").forEach(a => a.addEventListener("click", () => setMenu(false)));
  addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

  /* ---------- reveal on scroll ---------- */
  const revealIO = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add("in");
      revealIO.unobserve(en.target);
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
  $$("[data-reveal]").forEach(el => revealIO.observe(el));

  /* ---------- door sign: settles gently on load, then a slight sway ---------- */
  const rig = $("#signRig"), sign = $("#sign"), art = $(".hero__art");
  let angle = reduce ? 0 : 9, vel = 0, last = null, running = false, heroVisible = true;
  function swing(t) {
    if (last == null) last = t;
    const dt = Math.min(3, (t - last) / 16.67); last = t;
    const sway = Math.sin(t / 1800) * 0.6;
    vel += (-0.014 * (angle - sway) - 0.045 * vel) * dt;
    angle += vel * dt;
    rig.style.transform = `rotate(${angle.toFixed(3)}deg)`;
    if (heroVisible) requestAnimationFrame(swing); else { running = false; last = null; }
  }
  if (!reduce) {
    new IntersectionObserver(([en]) => {
      heroVisible = en.isIntersecting;
      if (heroVisible && !running) { running = true; requestAnimationFrame(swing); }
    }).observe(art);
  }
  sign.addEventListener("click", () => {
    const flipped = sign.getAttribute("aria-pressed") === "true";
    sign.setAttribute("aria-pressed", String(!flipped));
    sign.setAttribute("aria-label", flipped
      ? "Door sign: the doctor is in. Press to turn it over."
      : "Door sign: back next week, same time, same room. Press to turn it over.");
    vel += flipped ? -0.8 : 0.8;
  });

  /* ---------- nav shadow + timeline progress (one scroll handler) ---------- */
  const stepsEl = $("#steps"), steps = $$(".step"), now = $("#stepNow");
  let current = 0, ticking = false;
  function onScroll() {
    ticking = false;
    nav.classList.toggle("scrolled", scrollY > 10);

    const r = stepsEl.getBoundingClientRect();
    const mid = innerHeight * 0.55;
    const p = Math.max(0, Math.min(1, (mid - r.top) / r.height));
    stepsEl.style.setProperty("--p", reduce ? 1 : p.toFixed(4));

    let active = 0;
    steps.forEach((s, i) => { if (s.getBoundingClientRect().top < mid) active = i + 1; });
    if (active !== current) {
      current = active;
      steps.forEach((s, i) => {
        s.classList.toggle("active", i + 1 === active);
        s.classList.toggle("done", i + 1 < active);
      });
      const label = String(Math.max(1, active)).padStart(2, "0");
      if (now.textContent !== label) {
        now.classList.add("tick");
        setTimeout(() => { now.textContent = label; now.classList.remove("tick"); }, 150);
      }
    }
  }
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener("resize", onScroll);
  onScroll();

  /* ---------- accordion with smooth open/close ---------- */
  $$(".accordion details").forEach(d => {
    $("summary", d).addEventListener("click", e => {
      if (reduce) return;
      e.preventDefault();
      if (d.open) {
        d.classList.add("closing");
        setTimeout(() => { d.open = false; d.classList.remove("closing"); }, 400);
      } else {
        d.classList.add("pre");
        d.open = true;
        void d.offsetHeight;          // let the closed state paint first
        d.classList.remove("pre");
      }
    });
  });

  /* ---------- contact form: opens the visitor's email app ---------- */
  const form = $("#contactForm");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const data = new FormData(form);
    const name = (data.get("name") || "").trim();
    const email = (data.get("email") || "").trim();
    const message = (data.get("message") || "").trim();
    const role = data.get("role") || "";
    const err = $("#formError");
    if (!name || !message || !/^\S+@\S+\.\S+$/.test(email)) { err.hidden = false; return; }
    err.hidden = true;
    const subject = `Shelter Hours: message from ${name} (${role})`;
    const body = `${message}\n\nName: ${name}\nEmail: ${email}\nI'm a: ${role}`;
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const ok = $("#formSuccess");
    ok.hidden = false; ok.focus();
  });
})();
