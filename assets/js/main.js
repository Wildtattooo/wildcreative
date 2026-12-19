/* =====================================================================
   WILD · monta o site a partir de conteudo.js e trata das animações.
   Normalmente NÃO precisas de mexer aqui — muda o conteudo.js.
   ===================================================================== */
(() => {
  const C = window.CONTEUDO || {};
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (t = "") => String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const get = path => path.split(".").reduce((o, k) => (o ? o[k] : ""), C);
  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const toque = matchMedia("(hover: none)").matches;

  /* ---------- textos simples ---------- */
  $$("[data-c]").forEach(el => { el.textContent = get(el.dataset.c) || ""; });
  $("#ano").textContent = new Date().getFullYear();

  /* ---------- números ---------- */
  $("#numeros").innerHTML = (C.sobre?.numeros || [])
    .map(n => `<li class="reveal"><b>${esc(n.valor)}</b><span>${esc(n.legenda)}</span></li>`).join("");

  /* ---------- faixas ---------- */
  const faixa = itens => { const s = itens.map(t => `<span>${esc(t)}</span>`).join(""); return s + s; };
  $$("[data-strip]").forEach(el => {
    const itens = el.dataset.strip === "servicos" ? (C.servicos || []).map(s => s.titulo) : (C.ferramentas || []);
    el.innerHTML = faixa([...itens, ...itens]);
  });

  /* ---------- serviços ---------- */
  $("#servicos-lista").innerHTML = (C.servicos || []).map((s, i) => `
    <article class="svc c-${esc(s.cor)} reveal" data-tilt>
      <span class="ico"><i class="ph ${esc(s.icone)}"></i></span>
      <span class="num mono">0${i + 1}</span>
      <div><h3>${esc(s.titulo)}</h3><p>${esc(s.texto)}</p></div>
    </article>`).join("");

  /* ---------- projetos ---------- */
  const icones = { "Lojas online": "ph-storefront", "Redes sociais": "ph-instagram-logo", "Websites": "ph-browser", "Design": "ph-pen-nib" };
  const projetos = (C.projetos || []).filter(p => p.mostrar !== false);
  $("#projetos-lista").innerHTML = projetos.map((p, i) => `
    <article class="proj reveal" data-cat="${esc(p.categoria)}">
      <button class="proj-btn" type="button" data-proj="${i}" aria-label="Ver projeto ${esc(p.titulo)}">
        <div class="proj-card c-${esc(p.cor || "bege")}" data-tilt>
          ${p.capa
            ? `<img src="${esc(p.capa)}" alt="${esc(p.titulo)}" loading="lazy" />`
            : `<div class="proj-ph"><i class="ph-fill ${icones[p.categoria] || "ph-sparkle"}"></i><small>Imagens em breve</small></div>`}
          <span class="proj-go"><i class="ph ph-arrow-up-right"></i></span>
        </div>
        <div class="proj-info"><h3>${esc(p.titulo)}</h3><span class="mono">${esc(p.categoria)}</span></div>
      </button>
    </article>`).join("");

  const cats = ["Todos", ...new Set(projetos.map(p => p.categoria))];
  $("#filtros").innerHTML = cats.map((c, i) => `<button type="button" aria-pressed="${i === 0}" data-f="${esc(c)}">${esc(c)}</button>`).join("");
  $("#filtros").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    $$("#filtros button").forEach(x => x.setAttribute("aria-pressed", x === b));
    $$(".proj").forEach(p => p.classList.toggle("is-hidden", b.dataset.f !== "Todos" && p.dataset.cat !== b.dataset.f));
    window.ScrollTrigger && ScrollTrigger.refresh();
  });

  const mProj = $("#m-projeto");
  $("#projetos-lista").addEventListener("click", e => {
    const b = e.target.closest("[data-proj]"); if (!b) return;
    const p = projetos[+b.dataset.proj];
    $("#p-titulo").textContent = p.titulo;
    const imgs = [p.capa, ...(p.imagens || [])].filter(Boolean);
    $("#p-corpo").innerHTML = `
      <p class="mono">${esc(p.categoria)}</p>
      <p class="lead" style="margin-top:.75rem">${esc(p.descricao)}</p>
      <div class="tags">${(p.etiquetas || []).map(t => `<span>${esc(t)}</span>`).join("")}</div>
      ${p.link ? `<a class="pill pill-dark" href="${esc(p.link)}" target="_blank" rel="noopener noreferrer">Visitar <i class="ph ph-arrow-up-right"></i></a>` : ""}
      ${imgs.length
        ? `<div class="gallery">${imgs.map(src => `<img src="${esc(src)}" alt="${esc(p.titulo)}" loading="lazy" />`).join("")}</div>`
        : `<div class="empty mono">As imagens deste projeto chegam em breve.</div>`}`;
    abrir(mProj);
  });

  /* ---------- contactos ---------- */
  const k = C.contactos || {};
  const wa = $("#btn-whatsapp");
  if (k.whatsapp && !/X/i.test(k.whatsapp)) wa.href = `https://wa.me/${k.whatsapp}?text=${encodeURIComponent(k.mensagemWhatsapp || "")}`;
  else wa.hidden = true;
  $("#btn-email").href = `mailto:${k.email}`; $("#email-txt").textContent = k.email;
  [["#btn-instagram", k.instagram], ["#btn-facebook", k.facebook]].forEach(([s, url]) => { if (url) $(s).href = url; else $(s).hidden = true; });

  /* ---------- janelas ---------- */
  let lenis;
  function abrir(d) { d.showModal(); lenis && lenis.stop(); }
  $$("dialog").forEach(d => {
    d.addEventListener("close", () => lenis && lenis.start());
    d.addEventListener("click", e => { if (e.target === d || e.target.closest("[data-fechar]")) d.close(); });
  });
  $$("[data-abrir]").forEach(b => b.addEventListener("click", () => abrir($("#" + b.dataset.abrir))));

  /* ---------- menu do telemóvel ---------- */
  const mb = $("#menu-btn"), menu = $("#menu");
  const setMenu = open => {
    document.body.classList.toggle("menu-open", open);
    mb.setAttribute("aria-expanded", open); menu.setAttribute("aria-hidden", !open);
    mb.innerHTML = `<i class="ph ${open ? "ph-x" : "ph-list"}"></i>`;
    open ? lenis?.stop() : lenis?.start();
  };
  mb.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
  $$("#menu a").forEach(a => a.addEventListener("click", () => setMenu(false)));

  /* ---------- inclinação 3D ao passar o rato ---------- */
  if (!toque && !calmo) {
    $$("[data-tilt]").forEach(el => {
      el.addEventListener("pointermove", e => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        el.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
      });
      el.addEventListener("pointerleave", () => { el.style.transform = ""; });
    });
  }

  /* ---------- scroll suave + cabeçalho ---------- */
  if (!calmo && window.Lenis) {
    lenis = new Lenis({ lerp: .1 });
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    $$('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
      const alvo = $(a.getAttribute("href")); if (!alvo) return;
      e.preventDefault(); lenis.scrollTo(alvo, { offset: 0 });
    }));
    window.ScrollTrigger && lenis.on("scroll", ScrollTrigger.update);
  }
  let ultimo = 0;
  addEventListener("scroll", () => {
    const y = scrollY;
    $("#bar").classList.toggle("hide", y > ultimo && y > 300 && !document.body.classList.contains("menu-open"));
    ultimo = y;
  }, { passive: true });

  /* ---------- animações GSAP ---------- */
  if (calmo || !window.gsap) return;
  gsap.registerPlugin(ScrollTrigger);

  gsap.from(".hero-word span", { yPercent: 110, rotate: 8, duration: 1.4, ease: "expo.out", stagger: .08, delay: .15 });
  gsap.from(".tag", { scale: 0, duration: 1, ease: "back.out(2)", stagger: .1, delay: .7 });
  gsap.from(".hero-foot > *", { y: 30, opacity: 0, duration: 1, ease: "expo.out", stagger: .08, delay: .5 });

  // as letras afastam-se ao descer
  gsap.to(".hero-word", { yPercent: -18, scale: .9, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

  $$(".reveal").forEach(el => {
    gsap.from(el, { y: 70, opacity: 0, rotate: 1.5, duration: 1.2, ease: "expo.out",
      scrollTrigger: { trigger: el, start: "top 88%" } });
  });

  gsap.from(".contact-title", { yPercent: 30, opacity: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: ".contact", start: "top 75%" } });
  gsap.from(".foot-logo", { yPercent: 25, opacity: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: ".foot", start: "top 90%" } });
})();
