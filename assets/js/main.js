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


  /* ---------- WILD desenhado como num programa vetorial ---------- */
  const NS = "http://www.w3.org/2000/svg";
  const svgEl = (tag, attrs, pai) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); pai && pai.appendChild(e); return e; };
  const LETRAS = [
    { d: "M0 20 L68 20 L108 180 L148 20 L200 20 L240 180 L280 20 L348 20 L272 280 L212 280 L174 130 L136 280 L76 280 Z",
      nos: [[0,20],[68,20],[108,180],[148,20],[200,20],[240,180],[280,20],[348,20],[272,280],[212,280],[174,130],[136,280],[76,280]], alcas: [] },
    { d: "M380 20 L450 20 L450 280 L380 280 Z", nos: [[380,20],[450,20],[450,280],[380,280]], alcas: [] },
    { d: "M485 20 L555 20 L555 215 L665 215 L665 280 L485 280 Z", nos: [[485,20],[555,20],[555,215],[665,215],[665,280],[485,280]], alcas: [] },
    { d: "M695 20 L820 20 C905 20 960 75 960 150 C960 225 905 280 820 280 L695 280 Z M765 85 L765 215 L815 215 C862 215 888 190 888 150 C888 110 862 85 815 85 Z",
      nos: [[695,20],[820,20],[960,150],[820,280],[695,280],[765,85],[765,215],[815,215],[888,150],[815,85]],
      alcas: [[820,20,905,20],[960,150,960,75],[960,150,960,225],[820,280,905,280],[815,215,862,215],[888,150,888,190],[888,150,888,110],[815,85,862,85]] }
  ];
  const gL = $("#letras"), gN = $("#nos"), gG = $("#guias"), gS = $("#selecao"), pena = $("#pena");
  const paths = LETRAS.map(l => svgEl("path", { d: l.d, class: "letra", "fill-rule": "evenodd", "fill-opacity": 0, "stroke-width": 2.5 }, gL));
  [[-60,20,1020,20],[-60,280,1020,280],[0,-40,0,340],[960,-40,960,340]].forEach(([x1,y1,x2,y2]) => svgEl("line", { x1, y1, x2, y2 }, gG));
  const nosPorLetra = LETRAS.map(l => {
    const alc = l.alcas.map(([x1,y1,x2,y2]) => { const g = svgEl("g", { class: "alca" }, gN); svgEl("line", { x1, y1, x2, y2 }, g); svgEl("circle", { cx: x2, cy: y2, r: 5 }, g); return g; });
    const nos = l.nos.map(([x,y]) => svgEl("rect", { x: x - 6, y: y - 6, width: 12, height: 12 }, gN));
    return { nos, alc };
  });
  svgEl("rect", { x: -20, y: 0, width: 1000, height: 300 }, gS);
  [[-20,0],[480,0],[980,0],[-20,150],[980,150],[-20,300],[480,300],[980,300]].forEach(([x,y]) => svgEl("rect", { x: x - 7, y: y - 7, width: 14, height: 14, class: "pega" }, gS));
  svgEl("text", { x: -20, y: -14 }, gS).textContent = "4 objetos selecionados · Camada 1";

  /* ---------- como trabalho ---------- */
  $("#passos").innerHTML = (C.processo?.passos || []).map((p, i) => `
    <li class="passo reveal"><span class="no" aria-hidden="true"></span><span class="num mono">Passo 0${i + 1}</span>
      <h3>${esc(p.titulo)}</h3><p>${esc(p.texto)}</p></li>`).join("");

  /* ---------- faixa em onda (texto a correr na curva) ---------- */
  const tp = $("#onda-tp");
  const unidade = (C.servicos || []).map(s => s.titulo).join("  ✳  ") + "  ✳  ";
  const REP = 6;
  tp.textContent = unidade.repeat(REP);
  let ondaOffset = 0, ondaU = 0, ondaVel = 0;
  const medirOnda = () => { ondaU = tp.parentNode.getComputedTextLength() / REP; };
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(medirOnda);
  const passoOnda = () => {
    if (ondaU) {
      ondaOffset -= 1.1 + ondaVel;
      ondaVel *= .92;
      if (ondaOffset <= -ondaU) ondaOffset += ondaU;
      if (ondaOffset > 0) ondaOffset -= ondaU;
      tp.setAttribute("startOffset", ondaOffset);
    }
    requestAnimationFrame(passoOnda);
  };
  if (!calmo) requestAnimationFrame(passoOnda);

  /* as fitas e a onda aceleram com o scroll */
  let yAnt = scrollY;
  const anims = () => $$(".fita-track").flatMap(el => el.getAnimations ? el.getAnimations() : []);
  addEventListener("scroll", () => {
    const dy = scrollY - yAnt; yAnt = scrollY;
    ondaVel = Math.max(-14, Math.min(14, ondaVel + dy * .25));
    anims().forEach(a => { a.playbackRate = 1 + Math.min(4, Math.abs(dy) * .15); });
    clearTimeout(window.__fitas);
    window.__fitas = setTimeout(() => anims().forEach(a => { a.playbackRate = 1; }), 160);
  }, { passive: true });

  /* ---------- números ---------- */
  $("#numeros").innerHTML = (C.sobre?.numeros || [])
    .map(n => `<li class="reveal"><b>${esc(n.valor)}</b><span>${esc(n.legenda)}</span></li>`).join("");

  /* ---------- faixas ---------- */
  const faixa = itens => { const s = itens.map(t => `<span>${esc(t)}</span>`).join(""); return s + s; };
  $$("[data-strip]").forEach(el => {
    const itens = C.ferramentas || [];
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
    const imgs = (p.imagens && p.imagens.length ? p.imagens : [p.capa]).filter(Boolean);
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

  /* ---------- impressão: põe as imagens se existirem ---------- */
  const imp = C.impressao || {};
  const comImagem = (el, src) => { if (el && src) { el.style.backgroundImage = `url("${encodeURI(src)}")`; el.classList.add("com-imagem"); } };
  comImagem($("#cartao-frente"), imp.cartoes?.frente);
  comImagem($("#cartao-verso"), imp.cartoes?.verso);
  const imgsPosters = (imp.posters?.imagens || []).filter(Boolean).slice(0, 5);
  if (imgsPosters.length) {
    $("#posters").innerHTML = imgsPosters.map(() => `<div class="poster"></div>`).join("");
    $$("#posters .poster").forEach((el, i) => comImagem(el, imgsPosters[i]));
  }
  // espalha os pósters em leque: o do meio à frente
  const ps = $$("#posters .poster"), meio = (ps.length - 1) / 2;
  ps.forEach((el, i) => {
    const d = i - meio, passo = ps.length > 3 ? 9 : 12;
    el.style.setProperty("--r", d * passo);
    el.style.setProperty("--x", d * (ps.length > 3 ? 18 : 22));
    el.style.setProperty("--y", 8 - Math.abs(d) * 3);
    el.style.zIndex = 10 - Math.round(Math.abs(d) * 2);
  });
  // flyers: pilha com o primeiro por cima (sempre 3 folhas para dar volume)
  const imgsFlyers = (imp.flyers?.imagens || []).filter(Boolean).slice(0, 3);
  const folhas = [0, 1, 2].map(i => imgsFlyers[i] || imgsFlyers[0] || "");
  $("#pilha").innerHTML = folhas.map(src => `<div class="folha${src ? "" : " vazia"}"${src ? ` style="background-image:url('${encodeURI(src)}')"` : ""}></div>`).join("");
  $$("#pilha .folha").forEach((f, i) => { f.style.zIndex = 3 - i; });
  if (imgsFlyers.length) $("#bloco-flyers").addEventListener("click", () => {
    $("#p-titulo").textContent = imp.flyers.nome;
    $("#p-corpo").innerHTML = `<p class="lead">${esc(imp.flyers.texto)}</p>
      <div class="gallery ao-alto">${imgsFlyers.map(src => `<img src="${esc(src)}" alt="Flyer" loading="lazy" />`).join("")}</div>`;
    abrir($("#m-projeto"));
  });
  // clicar nos pósters abre a galeria
  if (imgsPosters.length) $(".print-posters").addEventListener("click", () => {
    $("#p-titulo").textContent = imp.posters.nome;
    $("#p-corpo").innerHTML = `<p class="lead">${esc(imp.posters.texto)}</p>
      <div class="gallery ao-alto">${imgsPosters.map(src => `<img src="${esc(src)}" alt="Póster" loading="lazy" />`).join("")}</div>`;
    abrir($("#m-projeto"));
  });
  // no telemóvel, tocar vira o cartão / abre os pósters
  $$(".print-box").forEach(b => { b.tabIndex = 0; });
  if (toque) $$(".dica").forEach(d => { d.textContent = d.textContent.replace("Passa o rato para", "Toca para").replace(" · clica para ver todos", "").replace(" · clica para ver", ""); });

  /* ---------- contactos ---------- */
  const k = C.contactos || {};
  const wa = $("#btn-whatsapp");
  if (k.whatsapp && !/X/i.test(k.whatsapp)) wa.href = `https://wa.me/${k.whatsapp}?text=${encodeURIComponent(k.mensagemWhatsapp || "")}`;
  else wa.hidden = true;
  if (!wa.hidden) { $("#wa-fixo").href = wa.href; $("#wa-fixo").hidden = false; }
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
  if (calmo || !window.gsap) {
    [gG, gN, gS, pena].forEach(g => g.style.opacity = 0);
    paths.forEach(p => { p.setAttribute("fill-opacity", 1); p.setAttribute("stroke-width", 0); });
    return;
  }
  gsap.registerPlugin(ScrollTrigger);

  /* desenho do WILD: guias → caneta → nós e alças → seleção → preenchimento → letras a flutuar */
  const estado = $("#estado");
  const flutuar = () => {
    paths.forEach((p, i) => {
      gsap.to(p, { y: i % 2 ? 14 : -14, rotation: i % 2 ? 2 : -2, duration: 2.6 + i * .35, ease: "sine.inOut", yoyo: true, repeat: -1 });
    });
    if (!toque) addEventListener("pointermove", e => {
      const nx = e.clientX / innerWidth - .5, ny = e.clientY / innerHeight - .5;
      paths.forEach((p, i) => gsap.to(p, { x: nx * (18 + i * 10), duration: 1.2, ease: "power3.out", overwrite: "auto" }));
    }, { passive: true });
  };
  const comp = paths.map(p => p.getTotalLength());
  paths.forEach((p, i) => gsap.set(p, { attr: { "stroke-dasharray": comp[i], "stroke-dashoffset": comp[i] } }));
  gsap.set([...gN.children, ...gS.children], { opacity: 0 });
  gsap.set(gG.children, { opacity: 0 });
  gsap.set(pena, { opacity: 0 });
  gsap.set("#cena", { opacity: 0 });
  gsap.set(".tag", { scale: 0 });
  const msg = txt => () => { estado.textContent = txt; };

  const tl = gsap.timeline({ delay: .3, onComplete: flutuar });
  tl.to(estado, { opacity: 1, duration: .3, onStart: msg("Ferramenta Caneta · a desenhar") })
    .to(gG.children, { opacity: 1, duration: .5, stagger: .08 }, "<")
    .to(pena, { opacity: 1, duration: .2 }, "<.2");
  paths.forEach((p, i) => {
    const prog = { v: 0 };
    const { nos, alc } = nosPorLetra[i];
    tl.to(prog, { v: 1, duration: .55 + comp[i] / 2600, ease: "power1.inOut",
        onUpdate() {
          p.setAttribute("stroke-dashoffset", comp[i] * (1 - prog.v));
          const pt = p.getPointAtLength(comp[i] * prog.v);
          pena.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
        } })
      .to(nos, { opacity: 1, duration: .15, stagger: .04, ease: "back.out(3)" }, "<.1");
    if (alc.length) tl.to(alc, { opacity: 1, duration: .25, stagger: .06 }, ">-.2");
  });
  tl.to(pena, { opacity: 0, duration: .2 })
    .add(msg("Ferramenta Seleção · 4 objetos"))
    .to(gS.children, { opacity: 1, duration: .2, stagger: .03 })
    .add(msg("Preenchimento uniforme · #111111"), "+=.35")
    .to(paths, { attr: { "fill-opacity": 1 }, duration: .6, stagger: .1, ease: "power2.out" })
    .to(paths, { attr: { "stroke-width": 0 }, duration: .4 }, "<.3")
    .to([gN, gG, gS, estado], { opacity: 0, duration: .5 }, "<")
    .fromTo("#cena", { opacity: 0, scale: .85 }, { opacity: 1, scale: 1, duration: 1.4, ease: "expo.out" }, "<")
    .to(".tag", { scale: 1, duration: 1, ease: "back.out(2)", stagger: .1 }, "<.3");
  gsap.from(".hero-foot > *", { y: 30, opacity: 0, duration: 1, ease: "expo.out", stagger: .08, delay: .5 });

  // as letras afastam-se ao descer
  gsap.to(".hero-word", { yPercent: -18, scale: .9, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

  $$(".reveal").forEach(el => {
    gsap.from(el, { y: 70, opacity: 0, rotate: 1.5, duration: 1.2, ease: "expo.out",
      scrollTrigger: { trigger: el, start: "top 88%" } });
  });

  // linha do "Como trabalho" desenha-se ao descer
  gsap.fromTo("#passos", { "--linha": 0 }, { "--linha": 1, ease: "none", scrollTrigger: { trigger: "#passos", start: "top 80%", end: "bottom 60%", scrub: true } });
  gsap.from("#passos .no", { scale: 0, rotate: 45, duration: .6, ease: "back.out(3)", stagger: .2, scrollTrigger: { trigger: "#passos", start: "top 75%" } });

  gsap.from(".contact-title", { yPercent: 30, opacity: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: ".contact", start: "top 75%" } });
  gsap.from(".foot-logo", { yPercent: 25, opacity: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: ".foot", start: "top 90%" } });
})();
