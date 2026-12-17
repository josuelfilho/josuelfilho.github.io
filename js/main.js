(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) { /* armazenamento indisponível */ }
  let lang = saved || (navigator.language || "pt").slice(0, 2);
  if (!["pt", "en"].includes(lang)) lang = "en";
  let activeFilter = "all";
  let activeCode = CODE_SAMPLES[0].id;
  const t = k => (I18N[lang] && I18N[lang][k]) || I18N.pt[k] || k;
  const capName = id => (CAPABILITIES.find(c => c.id === id) || {})[lang]?.[0] || id;

  /* ---------- Renderização ---------- */
  function renderCaps() {
    $("#capGrid").innerHTML = CAPABILITIES.map(c => {
      const n = PROJECTS.filter(p => p.caps.includes(c.id)).length;
      return `<button class="cap reveal" data-cap="${c.id}">
        <div class="cap-icon">${c.icon}</div><h3>${c[lang][0]}</h3><p>${c[lang][1]}</p>
        ${n ? `<div class="cap-count">${n} ${t("cap.projects")} →</div>` : ""}
      </button>`;
    }).join("");
    $$(".cap").forEach(b => b.addEventListener("click", () => {
      setFilter(b.dataset.cap);
      $("#projects").scrollIntoView({ behavior: "smooth" });
    }));
  }

  function renderStack() {
    $("#stackGrid").innerHTML = STACK.map(s => `
      <article class="stack-card reveal">
        <header><h3>${s.name}</h3><span class="lvl">${t("level." + s.level)}</span></header>
        <div class="meter"><i style="--w:${s.w}%"></i></div>
        <p>${s[lang]}</p>
        <div class="chips">${s.chips.map(c => `<span class="tag">${c}</span>`).join("")}</div>
      </article>`).join("") +
      `<article class="stack-card tools-card reveal"><header><h3>${lang === "pt" ? "Ferramentas e plataformas" : "Tools & platforms"}</h3></header>
        <div class="chips">${TOOLS.map(c => `<span class="tag">${c}</span>`).join("")}</div></article>`;
  }

  function renderExperience() {
    const L = x => (typeof x === "string" ? x : x[lang]);
    const period = e => {
      const [m1, y1] = e.from.split("/");
      const end = e.to ? e.to.split("/") : null;
      const d1 = new Date(+y1, +m1 - 1), d2 = end ? new Date(+end[1], +end[0] - 1) : new Date();
      const months = (d2.getFullYear() - d1.getFullYear()) * 12 + d2.getMonth() - d1.getMonth() + 1;
      const y = Math.floor(months / 12), m = months % 12;
      const dur = lang === "pt"
        ? [y && `${y} ano${y > 1 ? "s" : ""}`, m && `${m} ${m > 1 ? "meses" : "mês"}`].filter(Boolean).join(" e ")
        : [y && `${y} yr${y > 1 ? "s" : ""}`, m && `${m} mo`].filter(Boolean).join(" ");
      return `${e.from} – ${e.to || t("exp.current")} · ${dur}`;
    };
    $("#timeline").innerHTML = EXPERIENCE.map(e => `
      <li class="tl-item reveal ${e.to ? "" : "current"}">
        <div class="tl-dot"></div>
        <div class="tl-card">
          <div class="tl-head"><div><h3>${e[lang].role}</h3><span class="tl-company">${e.company}</span></div>
            <span class="tl-date">${period(e)}</span></div>
          <p>${e[lang].desc}</p>
          <div class="chips">${e.tags.map(x => `<span class="tag">${L(x)}</span>`).join("")}</div>
        </div>
      </li>`).join("");
    $("#education").innerHTML = EDUCATION.map(e => `<div class="side-item"><b>${e[lang]}</b><span>${e.school} · ${e.years}</span></div>`).join("");
    $("#certs").innerHTML = CERTS.map(c => `<div class="side-item cert"><span class="tag tag-gold">✓</span><b>${c[lang]}</b></div>`).join("");
    $("#langs").innerHTML = LANGS.map(l => `<div class="side-item row"><b>${l[lang][0]}</b><span>${l[lang][1]}</span></div>`).join("");
    $("#highlights").innerHTML = HIGHLIGHTS[lang].map(h => `<li>${h}</li>`).join("");
  }

  function renderFilters() {
    const used = CAPABILITIES.filter(c => PROJECTS.some(p => p.caps.includes(c.id)));
    $("#filters").innerHTML = `<button class="filter" data-f="all">${t("filter.all")}</button>` +
      used.map(c => `<button class="filter" data-f="${c.id}">${c[lang][0]}</button>`).join("");
    $$(".filter").forEach(b => b.addEventListener("click", () => setFilter(b.dataset.f)));
    markFilter();
  }

  function renderProjects() {
    $("#projectGrid").innerHTML = PROJECTS.map(p => {
      const c = p[lang];
      return `<button class="project reveal" data-id="${p.id}" data-caps="${p.caps.join(" ")}">
        <div class="project-preview">${MOCKUPS[p.mockups[0]]()}</div>
        <div class="project-body">
          <div class="project-meta"><b>${p.segment[lang]}</b> · ${p.caps.length} ${lang === "pt" ? "tipos de customização" : "customization types"}</div>
          <h3>${c.title}</h3><p>${c.summary}</p>
          <div class="tags">${p.caps.map(id => `<span class="tag tag-green">${capName(id)}</span>`).join("")}${p.tech.slice(0, 3).map(x => `<span class="tag">${x}</span>`).join("")}</div>
          <span class="more">${t("project.more")}</span>
        </div></button>`;
    }).join("");
    $$(".project").forEach(b => b.addEventListener("click", () => openProject(b.dataset.id)));
    applyFilter();
  }

  function setFilter(f) { activeFilter = f; markFilter(); applyFilter(); }
  function markFilter() { $$(".filter").forEach(b => b.classList.toggle("active", b.dataset.f === activeFilter)); }
  function applyFilter() {
    $$(".project").forEach(el => {
      const show = activeFilter === "all" || el.dataset.caps.split(" ").includes(activeFilter);
      el.classList.toggle("hidden", !show);
    });
  }

  function renderCode() {
    $("#codeTabs").innerHTML = CODE_SAMPLES.map(s => `<button class="code-tab ${s.id === activeCode ? "active" : ""}" data-c="${s.id}">${s.label[lang]}</button>`).join("");
    const s = CODE_SAMPLES.find(x => x.id === activeCode);
    $("#codeDesc").textContent = s.desc[lang];
    $("#codeBody").innerHTML = s.code;
    $$(".code-tab").forEach(b => b.addEventListener("click", () => { activeCode = b.dataset.c; renderCode(); }));
  }

  /* ---------- Modal ---------- */
  function openProject(id) {
    const p = PROJECTS.find(x => x.id === id), c = p[lang];
    $("#modalContent").innerHTML = `
      <div class="m-head">
        <div class="project-meta"><b>${p.segment[lang]}</b></div>
        <h3 id="modalTitle">${c.title}</h3><p>${c.summary}</p>
        <div class="tags" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:14px">${p.caps.map(x => `<span class="tag tag-green">${capName(x)}</span>`).join("")}${p.tech.map(x => `<span class="tag">${x}</span>`).join("")}</div>
      </div>
      <div class="m-screens">${p.mockups.map(m => `<figure class="m-screen">${MOCKUPS[m]()}<figcaption>${MOCKUP_CAPTIONS[m][lang]}</figcaption></figure>`).join("")}</div>
      <div class="m-cols">
        <div class="m-block"><h4>${t("m.challenge")}</h4><p style="color:var(--muted);font-size:.92rem">${c.challenge}</p></div>
        <div class="m-block"><h4>${t("m.solution")}</h4><p style="color:var(--muted);font-size:.92rem">${c.solution}</p></div>
        <div class="m-block full"><h4>${t("m.delivered")}</h4><ul>${c.delivered.map(d => `<li>${d}</li>`).join("")}</ul></div>
        <div class="m-block full"><h4>${t("m.impact")}</h4><div class="m-impact">${c.impact.map(i => `<div><b>${i[0]}</b><small>${i[1]}</small></div>`).join("")}</div></div>
      </div>`;
    $("#modal").classList.add("open");
    $("#modal").setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    $(".modal-panel").scrollTop = 0;
  }
  function closeModal() {
    $("#modal").classList.remove("open");
    $("#modal").setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  $$("[data-close]").forEach(el => el.addEventListener("click", closeModal));
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

  /* ---------- Idioma ---------- */
  function applyLang() {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    $$("[data-i18n]").forEach(el => {
      // Guarda o texto original do HTML: se faltar uma tradução, ele é mantido em vez de mostrar a chave.
      if (el.dataset.orig === undefined) el.dataset.orig = el.innerHTML;
      const k = el.dataset.i18n;
      el.innerHTML = (I18N[lang] && I18N[lang][k]) || I18N.pt[k] || el.dataset.orig;
    });
    $$(".lang-switch button").forEach(b => b.classList.toggle("active", b.dataset.lang === lang));
    document.title = lang === "pt" ? "Josuel Filho · Desenvolvedor ERP Sankhya" : "Josuel Filho · Sankhya ERP Developer";
    renderCaps(); renderStack(); renderExperience(); renderFilters(); renderProjects(); renderCode();
    observeReveal();
  }
  $$(".lang-switch button").forEach(b => b.addEventListener("click", () => {
    lang = b.dataset.lang;
    try { localStorage.setItem("lang", lang); } catch (e) { /* armazenamento indisponível */ }
    applyLang();
  }));

  /* ---------- Efeitos ---------- */
  let io;
  function observeReveal() {
    if (!io) {
      io = new IntersectionObserver(entries => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
      }), { threshold: .12 });
    }
    $$(".reveal:not(.visible), .stack-card:not(.visible)").forEach(el => io.observe(el));
  }

  function heroBars() {
    const data = [[40, 55], [48, 30], [20, 34], [6, 4], [44, 18], [10, 26], [36, 20], [8, 6], [4, 2], [70, 8], [22, 10], [6, 3]];
    $("#heroBars").innerHTML = data.map(([p, n], i) => `
      <div class="bar-col">
        <div class="half top"><div class="pos" style="height:${p}%;animation-delay:${i * 60}ms"></div></div>
        <div class="half bottom"><div class="neg" style="height:${n}%;animation-delay:${i * 60}ms"></div></div>
      </div>`).join("");
  }

  function counters() {
    $$("[data-count]").forEach(el => {
      const end = +el.dataset.count, start = performance.now(), dur = 1400;
      const step = now => {
        const k = Math.min(1, (now - start) / dur);
        el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }

  function navState() {
    const nav = $("#nav");
    const links = $$(".nav-links a");
    const sections = links.map(a => $(a.getAttribute("href")));
    const onScroll = () => {
      nav.classList.toggle("scrolled", scrollY > 20);
      let cur = null;
      sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top < 140) cur = i; });
      links.forEach((a, i) => a.classList.toggle("active", i === cur));
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    $("#menuBtn").addEventListener("click", () => $("#navLinks").classList.toggle("open"));
    links.forEach(a => a.addEventListener("click", () => $("#navLinks").classList.remove("open")));
  }

  $("#year").textContent = new Date().getFullYear();
  heroBars();
  applyLang();
  counters();
  navState();
})();
