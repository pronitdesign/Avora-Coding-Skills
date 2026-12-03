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

  /* ---------------- FAQ (acordeão) ---------------- */
  document.querySelectorAll('[data-faq] .faq__item button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq__item');
      const open = btn.getAttribute('aria-expanded') !== 'true';
      // um aberto por vez
      item.parentElement.querySelectorAll('.faq__item').forEach((it) => {
        it.classList.remove('is-open');
        it.querySelector('button').setAttribute('aria-expanded', 'false');
      });
      if (open) { item.classList.add('is-open'); btn.setAttribute('aria-expanded', 'true'); }
    });
  });
})();
