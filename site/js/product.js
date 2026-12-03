/* =========================================================
   ÁVORA — Página de produto (produto.html?p=<slug>)
   Galeria em grade + compra fixa à direita + editorial
   ========================================================= */
(() => {
  const root = document.querySelector('[data-pdp]');
  if (!root) return;

  const params = new URLSearchParams(location.search);
  const product = AVORA.find(params.get('p')) || AVORA.CATALOG[0];
  let v = Math.min(Number(params.get('v')) || 0, product.variants.length - 1);
  let qty = 1;

  const $ = (sel) => root.querySelector(sel);
  const isEla = product.line === 'ela';
  const lineLabel = isEla ? 'Para ela' : 'Para ele';
  const fullName = `${product.name} ${product.sub.toLowerCase()}`;
  const photoOf = (p) => p.white || `assets/img/cut/${p.slug}.png`;

  /* ---------- Textos fixos ---------- */
  document.title = `${fullName} — Ávora`;
  $('[data-crumb-line]').textContent = lineLabel;
  $('[data-crumb-name]').textContent = product.name;
  $('[data-eyebrow]').textContent = `${lineLabel} · ${product.category}`;
  $('[data-name]').textContent = product.name;
  $('[data-sub]').textContent = product.sub.toLowerCase();
  $('[data-about]').textContent = product.short;

  /* ---------- Galeria (2 colunas) ---------- */
  const videoFor = { 'tonico-capilar': 'hero-3', capsulas: 'hero-1' };
  const video = videoFor[product.slug] || (isEla ? 'hero-2' : 'hero-1');
  const lifestyle = isEla ? 'assets/img/hero-3.jpg' : 'assets/img/hero-4.jpg';
  const gallery = [
    `<figure class="pd__tile pd__tile--soft"><img class="${product.white ? 'is-photo' : 'is-cut'}" src="${photoOf(product)}" alt="${fullName} Ávora em fundo claro"></figure>`,
    `<figure class="pd__tile"><img class="is-cover" src="${product.img}" alt="${fullName} Ávora em cena" style="--pos: ${product.pos}"></figure>`,
    `<figure class="pd__tile pd__tile--video">
       <video src="assets/video/${video}.mp4" poster="assets/video/${video}-poster.jpg" muted loop playsinline preload="metadata" aria-label="Vídeo do produto"></video>
       <button class="pd__play" type="button" aria-label="Reproduzir vídeo" data-play>
         <svg class="i-play" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3l8 5-8 5V3Z"/></svg>
         <svg class="i-pause" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3v10M11 3v10"/></svg>
       </button>
     </figure>`,
    `<figure class="pd__tile pd__tile--sand"><img class="is-cover" src="${lifestyle}" alt="Pessoa com produto Ávora" style="--pos: 50% 40%"></figure>`,
  ];
  $('[data-gallery]').innerHTML = gallery.join('');

  const vid = $('.pd__tile--video video');
  const playBtn = $('[data-play]');
  const setPlaying = (on) => {
    playBtn.closest('.pd__tile').classList.toggle('is-playing', on);
    playBtn.setAttribute('aria-label', on ? 'Pausar vídeo' : 'Reproduzir vídeo');
  };
  playBtn.addEventListener('click', () => {
    if (vid.paused) { vid.play().catch(() => {}); setPlaying(true); }
    else { vid.pause(); setPlaying(false); }
  });
  // começa a tocar sozinho (sem som) quando aparece na tela
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { vid.play().then(() => setPlaying(true)).catch(() => {}); }
      else { vid.pause(); setPlaying(false); }
    }), { threshold: 0.4 }).observe(vid);
  }

  /* ---------- Apresentação, preço e quantidade ---------- */
  const sizes = $('[data-variants]');
  sizes.innerHTML = product.variants.map((x, i) =>
    `<button type="button" role="radio" class="pd__size" data-v="${i}">${x.label}</button>`).join('');

  const render = () => {
    const price = product.variants[v].price;
    sizes.querySelectorAll('[data-v]').forEach((b) => {
      const on = Number(b.dataset.v) === v;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-checked', String(on));
    });
    $('[data-variant-label]').textContent = product.variants[v].label;
    $('[data-price]').innerHTML = AVORA.money(price * qty);
    $('[data-install]').innerHTML = `ou 3x de ${AVORA.money((price * qty) / 3)} sem juros`;
    $('[data-qty-out]').textContent = qty;
    const url = new URL(location.href);
    url.searchParams.set('p', product.slug);
    if (v) url.searchParams.set('v', v); else url.searchParams.delete('v');
    history.replaceState(null, '', url);
  };
  sizes.addEventListener('click', (e) => {
    const b = e.target.closest('[data-v]');
    if (b) { v = Number(b.dataset.v); render(); }
  });
  root.querySelectorAll('[data-qty]').forEach((b) => b.addEventListener('click', () => {
    qty = Math.max(1, Math.min(99, qty + Number(b.dataset.qty)));
    render();
  }));

  /* ---------- Sacola ---------- */
  $('[data-add]').addEventListener('click', () => {
    AVORA.cart.add(product.slug, v, qty);
    AVORA.toast(`${product.name} · ${product.variants[v].label} adicionado à sacola`);
  });
  $('[data-buy]').addEventListener('click', () => {
    AVORA.hideToast();
    AVORA.cart.add(product.slug, v, qty);
    AVORA.cart.open();
  });

  /* ---------- Acordeões de detalhes ---------- */
  const acc = [
    ['Sobre o produto', `<p>${product.about}</p>`],
    ['Composição', `<p>${product.composition}</p>`],
    ['Como usar', `<p>${product.howto}</p>`],
    ['Cuidados', `<p>${product.care}</p>`],
    ['Entrega', `<ul><li>Preparo e prazo informados depois da conferência farmacêutica.</li><li>Entrega padrão em 3 a 5 dias úteis após o preparo.</li><li>Frete calculado pelo CEP na sacola.</li></ul>`],
  ];
  const accEl = $('[data-acc]');
  accEl.innerHTML = acc.map(([t, body], i) => `
    <div class="faq__item${i === 0 ? ' is-open' : ''}">
      <h3><button type="button" aria-expanded="${i === 0}">${t}<span class="faq__icon" aria-hidden="true"></span></button></h3>
      <div class="faq__panel"><div>${body}</div></div>
    </div>`).join('');
  accEl.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const item = btn.closest('.faq__item');
    const open = !item.classList.contains('is-open');
    item.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
  });

  /* ---------- Editorial ---------- */
  const others = AVORA.CATALOG.filter((p) => p.slug !== product.slug);
  const sameLine = others.filter((p) => p.line === product.line);
  const otherLine = others.filter((p) => p.line !== product.line);
  const pick2 = sameLine[0];
  const productCard = (p, cls = '') => `
      <span class="ed__thumb${cls}"><img class="${p.white ? 'is-photo' : 'is-cut'}" src="${photoOf(p)}" alt="" loading="lazy"></span>
      <span class="ed__cap"><b>${p.cardName || p.name}</b><span>a partir de ${AVORA.money(p.variants[0].price)}</span></span>`;

  $('[data-ed-1]').textContent = product.name;
  $('[data-ed-text]').textContent = `${product.about} Cada pedido leva o seu nome no rótulo e passa por conferência farmacêutica antes de sair da Ávora.`;

  const edProduct = $('[data-ed-product]');
  edProduct.href = '#conteudo';
  edProduct.innerHTML = productCard(product);
  const edProduct2 = $('[data-ed-product-2]');
  edProduct2.href = AVORA.productUrl(pick2.slug);
  edProduct2.innerHTML = productCard(pick2, ' ed__thumb--round');

  $('[data-ed-more]').innerHTML = [...sameLine.slice(1), ...otherLine.slice(0, 2)].slice(0, 4).map((p) => `
    <li><a href="${AVORA.productUrl(p.slug)}">${p.cardName || p.name}<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 11 11 5M6 5h5v5"/></svg></a></li>`).join('');

  const big = $('[data-ed-big]');
  big.src = isEla ? 'assets/img/hero-1.jpg' : 'assets/img/hero-3.jpg';
  big.alt = 'Pessoa sorrindo com produto Ávora';
  $('[data-ed-big-cap]').innerHTML = `<b>${fullName}</b><span>Preparado para a sua rotina</span>`;

  const wide = $('[data-ed-wide]');
  wide.src = product.img;
  wide.alt = `${fullName} Ávora`;
  wide.style.setProperty('--pos', product.pos);
  $('[data-ed-wide-cap]').innerHTML = `<b>Precisão em cada detalhe</b><span>Conferência farmacêutica antes do preparo</span>`;

  const tall = $('[data-ed-tall]');
  tall.src = otherLine[0].img;
  tall.alt = `${otherLine[0].name} Ávora`;
  tall.style.setProperty('--pos', otherLine[0].posCard);

  /* ---------- Relacionados (mesma linha) ---------- */
  const bag = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1.2 11.1a2 2 0 0 1-2 1.9H8.2a2 2 0 0 1-2-1.9L5 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>';
  const related = $('[data-related]');
  related.classList.add('shop__grid');
  related.innerHTML = sameLine.map((p) => `
    <article class="pcard-shop">
      <a class="pcard-shop__media" href="${AVORA.productUrl(p.slug)}" aria-label="${p.name}">
        ${p.white ? `<img class="is-photo" src="${p.white}" alt="${p.name} Ávora" loading="lazy">` : `<img class="is-cut" src="assets/img/cut/${p.slug}.png" alt="${p.name} Ávora" loading="lazy" style="--s: ${p.cutScale || 1}">`}
      </a>
      <button class="pcard-shop__add" type="button" data-add-slug="${p.slug}" aria-label="Adicionar ${p.name} à sacola">${bag}<span>Adicionar à sacola</span></button>
      <div class="pcard-shop__body">
        <h3 class="pcard-shop__title"><a href="${AVORA.productUrl(p.slug)}">${p.cardName || p.name}</a></h3>
        <p class="pcard-shop__price">${AVORA.money(p.variants[0].price)}</p>
        <p class="pcard-shop__desc">${p.cardDesc || p.short}</p>
      </div>
    </article>`).join('');
  related.addEventListener('click', (e) => {
    const b = e.target.closest('[data-add-slug]');
    if (!b) return;
    const p = AVORA.find(b.dataset.addSlug);
    AVORA.cart.add(p.slug, 0, 1);
    AVORA.toast(`${p.name} · ${p.variants[0].label} adicionado à sacola`);
  });

  render();
})();
