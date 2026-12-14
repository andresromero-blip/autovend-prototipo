/* Bimbo Autovend · Prototipo v2 — interacciones */
(function () {
  "use strict";

  /* ---------- Medición (eventos del wireframe) ---------- */
  window.dataLayer = window.dataLayer || [];
  const toastEl = document.querySelector(".toast");
  let toastTimer;
  function track(event, data) {
    const payload = Object.assign({ event: event }, data || {});
    window.dataLayer.push(payload);
    console.log("[Autovend track]", payload);
    if (document.body.classList.contains("annotations") && toastEl) {
      toastEl.textContent = "📊 " + event + (data && data.label ? " · " + data.label : "");
      toastEl.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toastEl.classList.remove("show"), 1800);
    }
  }
  window.autovendTrack = track;
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-track]");
    if (el) track(el.dataset.track, { label: el.dataset.trackLabel || "" });
  });

  /* ---------- Anotaciones ---------- */
  const annBtn = document.querySelector("[data-toggle-annotations]");
  try { if (localStorage.getItem("av-annotations") === "1") document.body.classList.add("annotations"); } catch (e) {}
  if (annBtn) annBtn.addEventListener("click", () => {
    const on = document.body.classList.toggle("annotations");
    try { localStorage.setItem("av-annotations", on ? "1" : "0"); } catch (e) {}
  });

  /* ---------- Menú móvil y dropdown ---------- */
  const toggle = document.querySelector(".menu-toggle");
  if (toggle) toggle.addEventListener("click", () => {
    const open = document.body.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", open);
  });
  document.querySelectorAll(".main-nav a").forEach((a) => a.addEventListener("click", () => {
    document.body.classList.remove("nav-open");
    document.querySelectorAll(".dropdown").forEach((d) => d.classList.remove("open"));
  }));
  document.querySelectorAll(".dropdown > button").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const dd = btn.parentElement;
      const open = dd.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
  });
  document.addEventListener("click", () => document.querySelectorAll(".dropdown.open").forEach((d) => d.classList.remove("open")));

  /* ---------- Estados de México ---------- */
  const STATES = ["Aguascalientes","Baja California","Baja California Sur","Campeche","Chiapas","Chihuahua","Ciudad de México","Coahuila","Colima","Durango","Estado de México","Guanajuato","Guerrero","Hidalgo","Jalisco","Michoacán","Morelos","Nayarit","Nuevo León","Oaxaca","Puebla","Querétaro","Quintana Roo","San Luis Potosí","Sinaloa","Sonora","Tabasco","Tamaulipas","Tlaxcala","Veracruz","Yucatán","Zacatecas"];
  // Ejemplo: cobertura simulada (la lista real debe venir de Autovend)
  const COVERED = ["Aguascalientes","Baja California","Chihuahua","Ciudad de México","Coahuila","Estado de México","Guanajuato","Hidalgo","Jalisco","Michoacán","Morelos","Nuevo León","Puebla","Querétaro","Quintana Roo","San Luis Potosí","Sinaloa","Sonora","Tamaulipas","Veracruz","Yucatán"];
  document.querySelectorAll("[data-states]").forEach((sel) => {
    STATES.forEach((s) => { const o = document.createElement("option"); o.value = s; o.textContent = s; sel.appendChild(o); });
  });

  /* ---------- Tabs genéricas ---------- */
  document.querySelectorAll('[role="tablist"]').forEach((list) => {
    const tabs = [...list.querySelectorAll('[role="tab"]')];
    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => select(i));
      tab.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") { select((i + 1) % tabs.length); tabs[(i + 1) % tabs.length].focus(); }
        if (e.key === "ArrowLeft") { select((i - 1 + tabs.length) % tabs.length); tabs[(i - 1 + tabs.length) % tabs.length].focus(); }
      });
    });
    function select(idx) {
      tabs.forEach((t, j) => {
        t.setAttribute("aria-selected", j === idx);
        const panel = document.getElementById(t.getAttribute("aria-controls"));
        if (panel) panel.hidden = j !== idx;
      });
    }
  });

  /* ---------- Slider de máquinas ---------- */
  const IMG = "https://autovend.com.mx/themes/custom/autovend/assets/images/";
  const SLIDES = [
    { kicker: "Máquinas de productos", title: "Alimentos, botanas y snacks", text: "Gran variedad de snacks, alimentos y botanas de las mejores marcas para satisfacer cada antojo.", img: IMG + "ourQualities/AutoVend2A.png", model: "Máquina de productos", chips: ["Snacks y botanas", "Alimentos", "Pago con tarjeta y efectivo", "24/7"] },
    { kicker: "Máquinas de bebidas", title: "Bebidas frías", text: "Refrescos, agua, jugos y bebidas energéticas siempre a la temperatura ideal, disponibles 24/7.", img: IMG + "machines/AutoVend1A.png", model: "Máquina de bebidas", chips: ["Bebidas frías", "Refrescos y agua", "Pago con tarjeta y efectivo", "24/7"] },
    { kicker: "Máquinas mixtas", title: "Snacks y bebidas en un solo equipo", text: "Un modelo ideal para tu oficina, corporativo o edificio de departamentos, con tecnología innovadora y fáciles opciones de pago.", img: IMG + "machines/AutoVend1A.png", model: "Máquina mixta", chips: ["Snacks + bebidas", "Ideal para oficinas", "Pago de servicios", "24/7"] }
  ];
  const slider = document.querySelector("[data-slider]");
  if (slider) {
    const img = slider.querySelector("[data-slide-img]");
    const k = slider.querySelector("[data-slide-kicker]");
    const t = slider.querySelector("[data-slide-title]");
    const p = slider.querySelector("[data-slide-text]");
    const dots = slider.querySelector("[data-dots]");
    const chips = slider.querySelector("[data-slide-chips]");
    const pick = slider.querySelector("[data-pick-model]");
    let cur = 0;
    SLIDES.forEach((s, i) => {
      const b = document.createElement("button");
      b.type = "button"; b.setAttribute("aria-label", "Ir a " + s.title);
      b.addEventListener("click", () => go(i));
      dots.appendChild(b);
    });
    function go(i) {
      cur = (i + SLIDES.length) % SLIDES.length;
      const s = SLIDES[cur];
      img.style.opacity = 0;
      setTimeout(() => { img.src = s.img; img.alt = s.title; img.style.opacity = 1; }, 150);
      k.textContent = s.kicker; t.textContent = s.title; p.textContent = s.text;
      chips.innerHTML = ""; s.chips.forEach((c) => { const li = document.createElement("li"); li.textContent = c; chips.appendChild(li); });
      [...dots.children].forEach((d, j) => d.setAttribute("aria-current", j === cur));
    }
    slider.querySelector("[data-prev]").addEventListener("click", () => go(cur - 1));
    slider.querySelector("[data-next]").addEventListener("click", () => go(cur + 1));
    let x0 = null;
    slider.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    slider.addEventListener("touchend", (e) => {
      if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1)); x0 = null;
    });
    pick.addEventListener("click", () => { const m = document.getElementById("f-modelo"); if (m) m.value = SLIDES[cur].model; });
    document.querySelectorAll("[data-goto-slide]").forEach((a) => a.addEventListener("click", () => go(+a.dataset.gotoSlide)));
    go(0);
  }

  /* ---------- Video ---------- */
  const modal = document.getElementById("video-modal");
  if (modal) {
    const video = modal.querySelector("video");
    const close = () => { modal.classList.remove("open"); video.pause(); };
    document.querySelectorAll("[data-open-video]").forEach((b) => b.addEventListener("click", () => {
      modal.classList.add("open"); video.play().catch(() => {}); track("video_play");
    }));
    modal.querySelector("[data-close-video]").addEventListener("click", close);
    modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
  }

  /* ---------- Formulario de solicitud ---------- */
  const form = document.getElementById("lead-form");
  if (form) {
    let started = false;
    form.addEventListener("focusin", () => { if (!started) { started = true; track("form_start"); } });
    const tel = form.querySelector("#f-tel");
    tel.addEventListener("input", () => { tel.value = tel.value.replace(/\D/g, "").slice(0, 10); });
    form.querySelectorAll("input, select").forEach((el) => el.addEventListener("input", () => {
      const f = el.closest(".field"); if (f && el.checkValidity()) f.classList.remove("invalid");
      if (el.type === "checkbox") document.getElementById("privacy-wrap").classList.remove("invalid");
    }));
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let firstBad = null;
      form.querySelectorAll(".field input, .field select").forEach((el) => {
        const ok = el.checkValidity();
        el.closest(".field").classList.toggle("invalid", !ok);
        if (!ok && !firstBad) firstBad = el;
      });
      const priv = form.querySelector("#f-privacy");
      document.getElementById("privacy-wrap").classList.toggle("invalid", !priv.checked);
      if (!priv.checked && !firstBad) firstBad = priv;
      if (firstBad) { firstBad.focus(); return; }
      const data = Object.fromEntries(new FormData(form));
      track("form_submit", { label: data.estado, negocio: data.negocio });
      try { sessionStorage.setItem("av-lead", JSON.stringify({ nombre: data.nombre, estado: data.estado })); } catch (err) {}
      const btn = form.querySelector('button[type="submit"]');
      btn.disabled = true; btn.textContent = "Enviando…";
      setTimeout(() => { window.location.href = "gracias.html"; }, 600);
    });
  }

  /* ---------- Cobertura ---------- */
  const cov = document.getElementById("coverage-form");
  if (cov) {
    cov.addEventListener("submit", (e) => {
      e.preventDefault();
      const st = cov.querySelector("#c-estado").value;
      const out = cov.querySelector(".coverage-result");
      out.className = "coverage-result";
      if (!st) { out.classList.add("no"); out.textContent = "Selecciona tu estado para consultar."; return; }
      track("coverage_check", { label: st });
      if (COVERED.includes(st)) {
        out.classList.add("ok");
        out.innerHTML = "¡Sí llegamos a " + st + "! <a href=\"#solicita\" data-track=\"cta_click\" data-track-label=\"cobertura\">Solicita tu máquina →</a>";
        const sel = document.getElementById("f-estado"); if (sel) sel.value = st;
      } else {
        out.classList.add("no");
        out.innerHTML = "Aún no tenemos cobertura confirmada en " + st + ". Déjanos tus datos y te avisamos: <a href=\"#solicita\">Solicitar</a>";
      }
    });
  }

  /* ---------- Página de gracias ---------- */
  const hello = document.querySelector("[data-lead-name]");
  if (hello) {
    try {
      const lead = JSON.parse(sessionStorage.getItem("av-lead") || "null");
      if (lead && lead.nombre) hello.textContent = ", " + lead.nombre.split(" ")[0];
    } catch (e) {}
  }
})();
