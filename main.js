/* WILD · animações e interações (JavaScript Vanilla + GSAP + ScrollTrigger + Lenis) */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canAnim = !!(window.gsap && window.ScrollTrigger && window.Lenis) && !reduce;
  let lenis = null;

  // Ano no rodapé
  $('#ano').textContent = new Date().getFullYear();

  // Scroll suave (Lenis) ligado ao GSAP
  if (canAnim) {
    gsap.registerPlugin(ScrollTrigger);
    lenis = new Lenis({ lerp: 0.09 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // Menu móvel
  const menuBtn = $('#menu-btn');
  const setMenu = (open) => {
    document.body.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    menuBtn.firstElementChild.className = 'ph-light ' + (open ? 'ph-x' : 'ph-list');
    if (lenis) open ? lenis.stop() : lenis.start();
  };
  menuBtn.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));

  // Links âncora com scroll suave
  $$('a[href^="#"]').forEach((a) =>
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      const alvo = id.length > 1 ? $(id) : null;
      if (!alvo) return;
      e.preventDefault();
      if (document.body.classList.contains('menu-open')) setMenu(false);
      if (lenis) lenis.scrollTo(alvo, { offset: -64, duration: 1.4 });
      else alvo.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    })
  );

  // Cabeçalho: esconde ao descer, mostra ao subir
  const bar = $('#bar');
  let lastY = 0;
  addEventListener('scroll', () => {
    const y = scrollY;
    bar.classList.toggle('hide', y > 200 && y > lastY && !document.body.classList.contains('menu-open'));
    lastY = y;
  }, { passive: true });

  // Animações de entrada e scroll
  if (canAnim) {
    // Hero: letras a subir, depois o resto
    gsap.from('.ch', { yPercent: 115, duration: 1.2, ease: 'expo.out', stagger: 0.08, delay: 0.1 });
    gsap.from('.meta > *, .lead, .hero .cta > *', { y: 24, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08, delay: 0.55 });

    // Revelações progressivas
    gsap.set('[data-r]', { y: 40, opacity: 0 });
    ScrollTrigger.batch('[data-r]', {
      start: 'top 90%',
      once: true,
      onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.1 }),
    });

    // Imagens: revelação por recorte + parallax
    $$('.rv').forEach((el) => {
      gsap.fromTo(el, { clipPath: 'inset(14% 10% 14% 10%)' }, {
        clipPath: 'inset(0% 0% 0% 0%)', ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 98%', end: 'top 45%', scrub: true },
      });
      gsap.fromTo($('img', el), { yPercent: -7 }, {
        yPercent: 7, ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
      });
    });

    // Deslocamento subtil dos projetos (alturas diferentes)
    [['.w2', -60], ['.w4', -40]].forEach(([sel, y]) =>
      gsap.to(sel, { y, ease: 'none', scrollTrigger: { trigger: sel, start: 'top bottom', end: 'bottom top', scrub: true } })
    );
  }

  // Marquee infinito, reage à direção e velocidade do scroll
  const track = $('.track');
  if (track) {
    track.append(track.firstElementChild.cloneNode(true));
    if (canAnim) {
      track.classList.add('gs');
      const tween = gsap.to(track, { xPercent: -50, repeat: -1, duration: 30, ease: 'none' });
      let dir = 1, boost = 0;
      lenis.on('scroll', ({ velocity }) => {
        if (velocity) dir = velocity < 0 ? -1 : 1;
        boost = Math.min(Math.abs(velocity) * 0.4, 6);
      });
      gsap.ticker.add(() => { boost *= 0.92; tween.timeScale(dir * (1 + boost)); });
    }
  }

  // Copiar email com aviso "Copiado!"
  const copiar = $('#copiar'), toast = $('#toast'), txt = $('#copiar-txt'), ico = $('#copiar-ico');
  let timer;
  copiar.addEventListener('click', async () => {
    const email = copiar.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
    } catch (e) {
      const c = document.createElement('textarea');
      c.value = email; c.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(c); c.select(); document.execCommand('copy'); c.remove();
    }
    toast.textContent = 'Copiado!';
    ico.className = 'ph-light ph-check';
    clearTimeout(timer);
    timer = setTimeout(() => { toast.textContent = ''; ico.className = 'ph-light ph-copy'; }, 2200);
  });

  // Política de Privacidade e Termos e Condições
  $$('[data-abrir]').forEach((b) =>
    b.addEventListener('click', () => {
      const d = document.getElementById(b.dataset.abrir);
      d.showModal();
      if (lenis) lenis.stop();
    })
  );
  $$('dialog.modal').forEach((d) => {
    d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
    d.addEventListener('close', () => lenis && lenis.start());
    $$('[data-fechar]', d).forEach((b) => b.addEventListener('click', () => d.close()));
  });

  addEventListener('load', () => window.ScrollTrigger && ScrollTrigger.refresh());
})();
