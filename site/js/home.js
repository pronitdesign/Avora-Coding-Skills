/* =========================================================
   ÁVORA — Home: carrossel de produtos, grade e FAQ
   ========================================================= */
(() => {
  const plus = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1v10M1 6h10"/></svg>';
  const bag = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1.2 11.1a2 2 0 0 1-2 1.9H8.2a2 2 0 0 1-2-1.9L5 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>';

  /* ---------------- TICKER "Explore a Ávora" (tela inteira, rolando sem parar) ---------------- */
  const strip = document.querySelector('[data-strip]');
  if (strip) {
    const track = strip.querySelector('[data-strip-track]');
    const tile = (p, hidden) => `
      <a class="tile" href="${AVORA.productUrl(p.slug)}"${hidden ? ' aria-hidden="true" tabindex="-1"' : ''}>
        <span class="tile__media"><img src="${p.img}" alt="${hidden ? '' : `${p.name} ${p.sub.toLowerCase()} Ávora`}" loading="lazy" style="--pos: ${p.posCard}" draggable="false"></span>
        <span class="tile__name">${p.name}</span>
      </a>`;
    const render = (filter) => {
      let list = AVORA.CATALOG.filter((p) => filter === 'all' || p.line === filter);
      // garante largura suficiente para o loop: repete a lista até ter pelo menos 8 itens
      while (list.length < 8) list = list.concat(list);
      const half = list.map((p) => tile(p, false)).join('');
      const copy = list.map((p) => tile(p, true)).join('');
      track.innerHTML = `<div class="ticker" style="--dur: ${list.length * 6}s"><div class="ticker__group">${half}</div><div class="ticker__group" aria-hidden="true">${copy}</div></div>`;
    };
    const filters = [...strip.querySelectorAll('[data-filter]')];
    filters.forEach((b) => b.addEventListener('click', () => {
      filters.forEach((x) => { x.classList.toggle('is-active', x === b); x.setAttribute('aria-selected', String(x === b)); });
      render(b.dataset.filter);
    }));
    render('all');
  }

  /* ---------------- GRADE "Todos os produtos" ---------------- */
  const grid = document.querySelector('[data-shop-grid]');
  if (grid) {
    grid.innerHTML = AVORA.CATALOG.map((p) => `
      <article class="pcard-shop">
        <a class="pcard-shop__media" href="${AVORA.productUrl(p.slug)}" aria-label="${p.name} ${p.sub.toLowerCase()}">
          ${p.white ? `<img class="is-photo" src="${p.white}" alt="${p.name} ${p.sub.toLowerCase()} Ávora" loading="lazy">` : `<img class="is-cut" src="assets/img/cut/${p.slug}.png" alt="${p.name} ${p.sub.toLowerCase()} Ávora" loading="lazy" style="--s: ${p.cutScale || 1}">`}
          <span class="pcard-shop__tag">${p.line === 'ela' ? 'Para ela' : 'Para ele'}</span>
        </a>
        <button class="pcard-shop__add" type="button" data-add-slug="${p.slug}" aria-label="Adicionar ${p.name} à sacola">
          ${bag}<span>Adicionar à sacola</span>
        </button>
        <div class="pcard-shop__body">
          <h3 class="pcard-shop__title"><a href="${AVORA.productUrl(p.slug)}">${p.cardName || p.name}</a></h3>
          <p class="pcard-shop__price">${AVORA.money(p.variants[0].price)}</p>
          <p class="pcard-shop__desc">${p.cardDesc || p.short}</p>
        </div>
      </article>`).join('') + `
      <article class="pcard-shop pcard-shop--cta">
        <img src="assets/img/hero-1.jpg" alt="" loading="lazy">
        <div class="pcard-shop__cta">
          <h3>Tem uma receita?</h3>
          <p>Envie pelo site e a nossa equipe prepara a sua fórmula, do jeito que foi prescrita.</p>
          <a class="btn btn--primary" href="#receita">Enviar receita</a>
        </div>
      </article>`;

    grid.addEventListener('click', (e) => {
      const b = e.target.closest('[data-add-slug]');
      if (!b || !AVORA.cart) return;
      const p = AVORA.find(b.dataset.addSlug);
      AVORA.cart.add(p.slug, 0, 1);
      AVORA.toast(`${p.name} · ${p.variants[0].label} adicionado à sacola`);
      b.classList.add('is-done');
      b.querySelector('span').textContent = 'Adicionado';
      setTimeout(() => { b.classList.remove('is-done'); b.querySelector('span').textContent = 'Adicionar à sacola'; }, 1800);
    });
  }

})();

/* ---------------- POR DENTRO DA ÁVORA: vídeo controlado pelo scroll ----------------
   O vídeo virou 144 quadros (assets/img/processo/frames/001..144.jpg).
   O progresso 0→1 da seção escolhe o quadro desenhado no canvas e a etapa do texto. */
(() => {
  const film = document.querySelector('[data-film]');
  if (!film) return;
  const FRAMES = 144;
  const path = (i) => `assets/img/processo/frames/${String(i + 1).padStart(3, '0')}.jpg`;
  const steps = [...film.querySelectorAll('[data-step]')];
  const notes = [...film.querySelectorAll('[data-note]')];
  const canvas = film.querySelector('[data-film-canvas]');
  const ctx = canvas.getContext('2d');
  const INTRO = 0.08; // abertura antes da primeira etapa
  const imgs = new Array(FRAMES);
  let cur = -1, target = 0, shown = 0, raf = 0, drawn = -1;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  // carrega os quadros: primeiro alguns espalhados (para responder rápido), depois o resto
  let started = false;
  const load = () => {
    if (started) return; started = true;
    const order = [];
    for (let step = 16; step >= 1; step = Math.floor(step / 2)) for (let i = 0; i < FRAMES; i += step) if (!order.includes(i)) order.push(i);
    order.forEach((i) => { const im = new Image(); im.decoding = 'async'; im.onload = () => { imgs[i] = im; if (drawn < 0 || Math.abs(i - frameAt(shown)) < Math.abs(drawn - frameAt(shown))) draw(shown, true); }; im.src = path(i); });
  };
  new IntersectionObserver((e) => { if (e[0].isIntersecting) load(); }, { rootMargin: '150% 0px' }).observe(film);

  const size = () => {
    const r = canvas.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(r.width * d); canvas.height = Math.round(r.height * d);
    drawn = -1; draw(shown, true);
  };
  const frameAt = (p) => Math.round(p * (FRAMES - 1));
  const nearest = (i) => { for (let k = 0; k < FRAMES; k++) { if (imgs[i - k]) return i - k; if (imgs[i + k]) return i + k; } return -1; };
  const draw = (p, force) => {
    const i = nearest(frameAt(p));
    if (i < 0 || (i === drawn && !force)) return;
    const im = imgs[i], cw = canvas.width, ch = canvas.height;
    const s = Math.max(cw / im.naturalWidth, ch / im.naturalHeight); // object-fit: cover
    const w = im.naturalWidth * s, h = im.naturalHeight * s;
    ctx.drawImage(im, (cw - w) / 2, (ch - h) / 2, w, h);
    drawn = i; film.classList.add('is-ready');
  };
  const setStep = (i) => {
    if (i === cur) return;
    cur = i;
    steps.forEach((el, k) => { el.classList.toggle('is-active', k === i); el.classList.toggle('is-past', k < i); });
    notes.forEach((el, k) => { el.classList.toggle('is-active', k + 1 === i); el.classList.toggle('is-done', k + 1 < i); });
  };
  const paint = (p) => {
    film.style.setProperty('--p', p.toFixed(4));
    draw(p);
    setStep(p < INTRO ? 0 : Math.min(steps.length - 1, 1 + Math.floor(((p - INTRO) / (1 - INTRO)) * (steps.length - 1) * 0.9999)));
  };
  const progress = () => { const r = film.getBoundingClientRect(); return clamp(-r.top / (r.height - window.innerHeight)); };
  const loop = () => {
    shown += (target - shown) * 0.16;
    if (Math.abs(target - shown) < 0.0004) shown = target;
    paint(shown);
    raf = shown !== target ? requestAnimationFrame(loop) : 0;
  };
  const onScroll = () => { target = progress(); if (!raf) raf = requestAnimationFrame(loop); };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', size);
  size(); onScroll();
})();
