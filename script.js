/* ==========================================================================
   Odlar Yurdu — interaktivlik
   Hər funksiya ayrıca modul kimi yazılıb: init… adı ilə.
   ========================================================================== */
"use strict";

document.documentElement.classList.add("js");

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Tema ---------- */
function initTheme() {
  const btn = $("#theme-toggle");
  const root = document.documentElement;
  const sync = () => btn.setAttribute("aria-pressed", String(root.dataset.theme === "dark"));
  if (!root.dataset.theme) root.dataset.theme = "light";
  sync();
  btn.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) { /* storage bağlıdır */ }
    sync();
  });
}

/* ---------- Header: şəffaf → bərk, aşağı sürüşəndə gizlənir ---------- */
function initHeader() {
  const header = $("#header");
  const hero = $(".hero");
  let lastY = window.scrollY;
  let ticking = false;

  const update = () => {
    const y = window.scrollY;
    const pastHero = y > hero.offsetHeight - 90;
    header.classList.toggle("is-solid", pastHero);
    // Aşağı sürüşəndə gizlət, yuxarı qalxanda göstər (menyu açıq deyilsə)
    const hide = pastHero && y > lastY + 4 && !header.classList.contains("menu-open");
    if (hide) header.classList.add("is-hidden");
    else if (y < lastY - 4 || !pastHero) header.classList.remove("is-hidden");
    lastY = y;
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (!ticking) { requestAnimationFrame(update); ticking = true; }
  }, { passive: true });
  update();
}

/* ---------- Mobil menyu ---------- */
function initMenu() {
  const header = $("#header");
  const burger = $("#burger");
  const nav = $("#nav");

  const setOpen = (open) => {
    nav.classList.toggle("is-open", open);
    header.classList.toggle("menu-open", open);
    document.body.classList.toggle("no-scroll", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Menyunu bağla" : "Menyunu aç");
    if (open) header.classList.remove("is-hidden");
  };

  burger.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));
  $$("a", nav).forEach((a) => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) { setOpen(false); burger.focus(); }
  });
  window.matchMedia("(min-width: 901px)").addEventListener("change", (e) => { if (e.matches) setOpen(false); });
}

/* ---------- Aktiv menyu bəndi ---------- */
function initScrollSpy() {
  const links = $$(".nav__list a");
  const map = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((a) => { a.classList.remove("is-current"); a.removeAttribute("aria-current"); });
      const link = map.get(en.target.id);
      if (link) { link.classList.add("is-current"); link.setAttribute("aria-current", "location"); }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
}

/* ---------- Görünəndə üzə çıxma ---------- */
function initReveal() {
  const els = $$("[data-reveal]");
  if (reduceMotion || !("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("is-in")); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      // Eyni valideyndəki elementlər ardıcıl gecikmə ilə çıxsın
      const siblings = $$(":scope > [data-reveal]", en.target.parentElement);
      en.target.style.transitionDelay = Math.min(siblings.indexOf(en.target), 5) * 90 + "ms";
      en.target.classList.add("is-in");
      io.unobserve(en.target);
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  els.forEach((el) => io.observe(el));
}

/* ---------- Hero rəqəmləri ---------- */
function initCounters() {
  if (reduceMotion) return;
  $$("[data-count]").forEach((el) => {
    const target = Number(el.dataset.count);
    const start = performance.now() + 900; // hero animasiyası bitəndən sonra
    const dur = 1600;
    el.textContent = "0";
    const tick = (now) => {
      const p = Math.max(0, Math.min((now - start) / dur, 1));
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 4)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

/* ---------- İstiqamətlər slayderi ---------- */
function initSlider() {
  const track = $("#dest-track");
  const prev = $("#dest-prev");
  const next = $("#dest-next");
  const bar = $("#dest-bar");
  const step = () => track.querySelector(".dest").offsetWidth + 22;

  const update = () => {
    const max = track.scrollWidth - track.clientWidth;
    const ratio = max > 0 ? track.scrollLeft / max : 1;
    const visible = max > 0 ? track.clientWidth / track.scrollWidth : 1;
    bar.style.width = (visible + (1 - visible) * ratio) * 100 + "%";
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= max - 2;
  };

  prev.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: "smooth" }));
  next.addEventListener("click", () => track.scrollBy({ left: step(), behavior: "smooth" }));
  track.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
  window.addEventListener("resize", update);

  // Klaviatura ilə idarə
  track.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); next.click(); }
    if (e.key === "ArrowLeft") { e.preventDefault(); prev.click(); }
  });

  // Siçan ilə sürükləmə (toxunma ekranlarda brauzer özü idarə edir)
  let down = false, startX = 0, startLeft = 0, moved = false;
  track.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse") return;
    down = true; moved = false; startX = e.clientX; startLeft = track.scrollLeft;
  });
  window.addEventListener("pointermove", (e) => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 5 && !moved) { moved = true; track.classList.add("is-dragging"); }
    if (moved) track.scrollLeft = startLeft - dx;
  });
  window.addEventListener("pointerup", () => {
    if (!down) return;
    down = false;
    if (moved) {
      track.classList.remove("is-dragging");
      // Ən yaxın karta "yapış"
      const s = step();
      track.scrollTo({ left: Math.round(track.scrollLeft / s) * s, behavior: "smooth" });
    }
  });

  update();
}

/* ---------- Təcrübələr: filtr ---------- */
function initFilter() {
  const bento = $("#bento");
  const buttons = $$(".filter");
  buttons.forEach((btn) => btn.addEventListener("click", () => {
    const f = btn.dataset.filter;
    buttons.forEach((b) => {
      const on = b === btn;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    bento.classList.toggle("is-filtered", f !== "all");
    $$(".tile", bento).forEach((tile, i) => {
      tile.hidden = f !== "all" && tile.dataset.cat !== f;
      // Animasiyanı yenidən başlat
      tile.style.animation = "none";
      void tile.offsetWidth;
      tile.style.animation = "";
      tile.style.animationDelay = i * 50 + "ms";
    });
  }));
}

/* ---------- Lightbox qalereya ---------- */
function initLightbox() {
  const dlg = $("#lightbox");
  const img = $("#lb-img");
  const title = $("#lb-title");
  const text = $("#lb-text");
  const count = $("#lb-count");
  let items = [];
  let index = 0;
  let opener = null;

  const show = (i) => {
    index = (i + items.length) % items.length;
    const b = items[index];
    img.classList.add("is-loading");
    img.onload = () => img.classList.remove("is-loading");
    img.src = b.dataset.full;
    img.alt = b.querySelector("img").alt;
    title.textContent = b.dataset.title;
    text.textContent = b.dataset.text;
    count.textContent = String(index + 1).padStart(2, "0") + " / " + String(items.length).padStart(2, "0");
  };

  $("#bento").addEventListener("click", (e) => {
    const btn = e.target.closest(".tile__btn");
    if (!btn) return;
    items = $$(".tile:not([hidden]) .tile__btn");
    opener = btn;
    show(items.indexOf(btn));
    dlg.showModal();
    document.body.classList.add("no-scroll");
  });

  $("#lb-prev").addEventListener("click", () => show(index - 1));
  $("#lb-next").addEventListener("click", () => show(index + 1));
  $("#lb-close").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") show(index + 1);
    if (e.key === "ArrowLeft") show(index - 1);
  });
  dlg.addEventListener("close", () => {
    document.body.classList.remove("no-scroll");
    if (opener) opener.focus();
  });

  // Toxunma ekranında sürüşdürmə
  let sx = null;
  dlg.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
  dlg.addEventListener("touchend", (e) => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
    sx = null;
  });
}

/* ---------- Mətbəx: yemək seçimi (tab) ---------- */
function initDishes() {
  const tabs = $$(".dish");
  const panel = $("#dish-panel");
  const img = $("#dish-img");
  const text = $("#dish-text");

  // Şəkilləri əvvəlcədən yüklə ki, keçid ani olsun
  tabs.forEach((t) => { const i = new Image(); i.src = t.dataset.img; });

  const select = (tab, focus) => {
    if (tab.getAttribute("aria-selected") === "true") return;
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
    });
    panel.setAttribute("aria-labelledby", tab.id);
    if (focus) tab.focus();
    img.classList.add("is-swapping");
    setTimeout(() => {
      img.src = tab.dataset.img;
      img.alt = tab.dataset.alt;
      text.textContent = tab.dataset.text;
      img.classList.remove("is-swapping");
    }, reduceMotion ? 0 : 280);
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => select(tab));
    tab.addEventListener("keydown", (e) => {
      const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
      if (keys[e.key]) { e.preventDefault(); select(tabs[(i + keys[e.key] + tabs.length) % tabs.length], true); }
      if (e.key === "Home") { e.preventDefault(); select(tabs[0], true); }
      if (e.key === "End") { e.preventDefault(); select(tabs[tabs.length - 1], true); }
    });
  });
}

/* ---------- Parallaks (sitat zolağı) ---------- */
function initParallax() {
  if (reduceMotion) return;
  const img = $("[data-parallax]");
  const band = img.closest(".band");
  let ticking = false;
  const update = () => {
    const r = band.getBoundingClientRect();
    if (r.bottom > 0 && r.top < innerHeight) {
      const progress = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      img.style.transform = `translate3d(0, ${progress * -60}px, 0)`;
    }
    ticking = false;
  };
  window.addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(update); ticking = true; } }, { passive: true });
  update();
}

/* ---------- Büdcə planlayıcısı ---------- */
function initPlanner() {
  const form = $("#planner");
  const days = $("#days");
  const daysOut = $("#days-out");
  const people = $("#people");
  const total = $("#total");
  const usd = $("#total-usd");
  const pp = $("#total-pp");
  const RATE = 1.7; // 1 USD ≈ 1.70 AZN
  const fmt = (n) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");

  let frame = 0;
  let shown = 0;
  const animate = (to) => {
    cancelAnimationFrame(frame);
    if (reduceMotion) { shown = to; total.textContent = fmt(to) + " ₼"; return; }
    const from = shown;
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min((now - t0) / 500, 1);
      shown = from + (to - from) * (1 - Math.pow(1 - p, 3));
      total.textContent = fmt(shown) + " ₼";
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  };

  const getPeople = () => {
    const n = Math.min(20, Math.max(1, parseInt(people.value, 10) || 1));
    people.value = n;
    return n;
  };

  const calc = () => {
    const d = Number(days.value);
    const n = getPeople();
    const perDay = Number($('input[name="style"]:checked', form).value);
    let sum = d * n * perDay;
    $$(".opt input:checked", form).forEach((c) => { sum += Number(c.value) * (c.dataset.per === "person" ? n : 1); });

    daysOut.textContent = d + " gün";
    days.style.setProperty("--fill", ((d - days.min) / (days.max - days.min)) * 100 + "%");
    animate(sum);
    usd.textContent = "≈ $" + fmt(sum / RATE);
    pp.textContent = fmt(sum / n) + " ₼ / nəfər";
  };

  $$("[data-step]", form).forEach((b) => b.addEventListener("click", () => {
    people.value = (parseInt(people.value, 10) || 1) + Number(b.dataset.step);
    calc();
  }));
  form.addEventListener("input", calc);
  people.addEventListener("change", calc);
  form.addEventListener("submit", (e) => e.preventDefault());
  calc();
}

/* ---------- Əlaqə forması ---------- */
function initForm() {
  const form = $("#contact-form");
  const ok = $("#form-ok");
  const msg = $("#message");
  const counter = $("#char-count");

  const rules = {
    name: (v) => v.trim().length >= 2 || "Zəhmət olmasa adınızı daxil edin.",
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || "E-poçt ünvanı düzgün deyil.",
    interest: (v) => v !== "" || "Maraq dairəsini seçin.",
    message: (v) => v.trim().length >= 10 || "Mesaj ən azı 10 simvol olmalıdır."
  };

  const validate = (field) => {
    const res = rules[field.name](field.value);
    const valid = res === true;
    const err = $("#" + field.name + "-error");
    field.classList.toggle("is-invalid", !valid);
    field.setAttribute("aria-invalid", String(!valid));
    field.setAttribute("aria-describedby", err.id);
    err.textContent = valid ? "" : res;
    return valid;
  };

  Object.keys(rules).forEach((name) => {
    const f = form.elements[name];
    f.addEventListener("blur", () => validate(f));
    f.addEventListener("input", () => { if (f.classList.contains("is-invalid")) validate(f); });
    f.addEventListener("change", () => { if (f.classList.contains("is-invalid")) validate(f); });
  });

  msg.addEventListener("input", () => { counter.textContent = msg.value.length; });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fields = Object.keys(rules).map((n) => form.elements[n]);
    const results = fields.map(validate);
    const bad = fields[results.indexOf(false)];
    if (bad) { bad.focus(); ok.hidden = true; return; }

    const first = form.elements.name.value.trim().split(/\s+/)[0];
    ok.textContent = `Təşəkkür edirik, ${first}! Sorğunuz qəbul olundu — 24 saat ərzində sizinlə əlaqə saxlayacağıq.`;
    ok.hidden = false;
    form.reset();
    counter.textContent = "0";
    fields.forEach((f) => f.removeAttribute("aria-invalid"));
  });
}

/* ---------- Başlat ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initHeader();
  initMenu();
  initScrollSpy();
  initReveal();
  initCounters();
  initSlider();
  initFilter();
  initLightbox();
  initDishes();
  initParallax();
  initPlanner();
  initForm();
  $("#year").textContent = new Date().getFullYear();
});
