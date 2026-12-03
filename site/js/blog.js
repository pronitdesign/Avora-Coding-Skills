/* =========================================================
   ÁVORA — Página do blog (Conteúdos Ávora)
   Hero em destaque · busca · categorias · ordenação · 15 por página
   ========================================================= */
(() => {
  const PER_PAGE = 15;
  const posts = AVORA.POSTS;
  const cats = AVORA.BLOG.categories;
  const reviewer = AVORA.BLOG.reviewer;
  const arrow = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

  /* ---------------- HERO: imagem grande + card do destaque ---------------- */
  const hero = document.querySelector('[data-bhero]');
  const slides = AVORA.BLOG_HERO.map((h) => ({ ...h, p: AVORA.findPost(h.post) })).filter((h) => h.p);
  const imgsEl = hero.querySelector('[data-bhero-imgs]');
  const cardEl = hero.querySelector('[data-bhero-card]');
  const dotsEl = hero.querySelector('[data-bhero-dots]');
  const ne = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 11 11 5M6 5h5v5"/></svg>';

  hero.querySelector('[data-bhero-cats]').innerHTML = cats.map((c) =>
    `<a href="blog.html?cat=${c.id}#artigos" data-hero-cat="${c.id}">${c.short}</a>`).join('');
  imgsEl.innerHTML = slides.map((h, i) => `<img class="${i === 0 ? 'is-active' : ''}" src="${h.left}" alt="" style="object-position:${h.posL}" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}>`).join('');
  dotsEl.innerHTML = slides.map((s, i) => `<button class="hero__dot${i === 0 ? ' is-active' : ''}" role="tab" aria-label="Destaque ${i + 1} de ${slides.length}" aria-selected="${i === 0}"></button>`).join('');

  let cur = 0, timer;
  const renderCard = () => {
    const p = slides[cur].p;
    cardEl.innerHTML = `
      <a class="bh__card-img" href="${AVORA.postUrl(p.slug)}" tabindex="-1" aria-hidden="true"><img src="${p.img}" alt=""></a>
      <a class="bh__card-info" href="${AVORA.postUrl(p.slug)}">
        <small>Em destaque · ${AVORA.catOf(p.cat).short}</small>
        <b>${p.title}</b>
        <span>Por ${AVORA.authorOf(p).name} · ${p.read} min de leitura</span>
      </a>
      <a class="bh__card-go" href="${AVORA.postUrl(p.slug)}" aria-label="Ler: ${p.title}">${ne}</a>`;
    cardEl.classList.remove('is-in'); void cardEl.offsetWidth; cardEl.classList.add('is-in');
  };
  const goHero = (i) => {
    cur = (i + slides.length) % slides.length;
    [...imgsEl.children].forEach((el, k) => el.classList.toggle('is-active', k === cur));
    [...dotsEl.children].forEach((el, k) => { el.classList.toggle('is-active', k === cur); el.setAttribute('aria-selected', String(k === cur)); });
    renderCard();
    restart();
  };
  const restart = () => { clearTimeout(timer); if (!reduceMotion) timer = setTimeout(() => goHero(cur + 1), 7000); };
  [...dotsEl.children].forEach((d, i) => d.addEventListener('click', () => goHero(i)));
  hero.addEventListener('mouseenter', () => clearTimeout(timer));
  hero.addEventListener('mouseleave', restart);
  renderCard();
  restart();

  /* ---------------- LISTA: estado (sincronizado com a URL) ---------------- */
  const params = new URLSearchParams(location.search);
  const state = {
    cat: params.get('cat') || 'all',
    q: params.get('q') || '',
    sort: params.get('sort') || 'recent',
    page: Math.max(1, Number(params.get('p')) || 1),
  };

  const grid = document.querySelector('[data-grid]');
  const chips = document.querySelector('[data-chips]');
  const qInput = document.querySelector('[data-q]');
  const pager = document.querySelector('[data-pager]');
  const empty = document.querySelector('[data-empty]');
  const listTop = document.getElementById('artigos');

  // chips de categoria
  const chipList = [{ id: 'all', short: 'Todos' }, ...cats];
  chips.innerHTML = chipList.map((c) => `<button type="button" role="tab" class="bchip" data-cat="${c.id}">${c.short}</button>`).join('');

  const card = (p) => {
    const c = AVORA.catOf(p.cat);
    return `
    <a class="bcard" href="${AVORA.postUrl(p.slug)}">
      <img src="${p.img}" alt="" loading="lazy">
      <span class="bcard__top"><span class="bcard__cat">${c.short}</span><span class="bcard__time">${p.read} min</span></span>
      <span class="bcard__body">
        <span class="bcard__title">${p.title}</span>
        <span class="bcard__desc">${p.summary}</span>
        <span class="bcard__foot">
          <span class="bcard__date">Atualizado em ${AVORA.fmtDate(p.updated)}</span>
          <span class="bcard__more">Ler mais ${arrow}</span>
        </span>
      </span>
    </a>`;
  };

  const filtered = () => {
    const q = norm(state.q.trim());
    let list = posts.filter((p) => state.cat === 'all' || p.cat === state.cat);
    if (q) {
      list = list.filter((p) => norm([p.title, p.summary, p.quick, AVORA.catOf(p.cat).name, (p.tags || []).join(' ')].join(' ')).includes(q));
    }
    const by = { recent: (a, b) => b.date.localeCompare(a.date), updated: (a, b) => b.updated.localeCompare(a.updated), read: (a, b) => b.views - a.views };
    return list.sort(by[state.sort] || by.recent);
  };

  const syncUrl = () => {
    const u = new URL(location.href);
    const set = (k, v, d) => (v && v !== d ? u.searchParams.set(k, v) : u.searchParams.delete(k));
    set('cat', state.cat, 'all'); set('q', state.q.trim(), ''); set('sort', state.sort, 'recent'); set('p', state.page > 1 ? String(state.page) : '', '');
    history.replaceState(null, '', u);
  };

  const render = (scroll) => {
    const list = filtered();
    const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
    state.page = Math.min(state.page, pages);
    const slice = list.slice((state.page - 1) * PER_PAGE, state.page * PER_PAGE);

    chips.querySelectorAll('[data-cat]').forEach((b) => {
      const on = b.dataset.cat === state.cat;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', String(on));
    });
    grid.innerHTML = slice.map(card).join('');
    empty.hidden = list.length > 0;

    // paginação
    if (pages <= 1) { pager.innerHTML = ''; }
    else {
      const nums = Array.from({ length: pages }, (_, i) => i + 1).map((n) =>
        `<button type="button" class="bpager__num${n === state.page ? ' is-active' : ''}" data-page="${n}" ${n === state.page ? 'aria-current="page"' : ''}>${n}</button>`).join('');
      pager.innerHTML = `
        <button type="button" class="round-btn" data-page="${state.page - 1}" ${state.page === 1 ? 'disabled' : ''} aria-label="Página anterior"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 6 8.5 12l6 6"/></svg></button>
        <div class="bpager__nums">${nums}</div>
        <button type="button" class="round-btn" data-page="${state.page + 1}" ${state.page === pages ? 'disabled' : ''} aria-label="Próxima página"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9.5 6 6 6-6 6"/></svg></button>`;
    }
    syncUrl();
    if (scroll) listTop.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  };

  chips.addEventListener('click', (e) => {
    const b = e.target.closest('[data-cat]');
    if (!b) return;
    state.cat = b.dataset.cat; state.page = 1; render();
  });
  let qTimer;
  qInput.addEventListener('input', () => {
    clearTimeout(qTimer);
    qTimer = setTimeout(() => { state.q = qInput.value; state.page = 1; render(); }, 180);
  });
  pager.addEventListener('click', (e) => {
    const b = e.target.closest('[data-page]');
    if (!b || b.disabled) return;
    state.page = Number(b.dataset.page); render(true);
  });
  document.querySelector('[data-clear]').addEventListener('click', () => {
    state.cat = 'all'; state.q = ''; state.page = 1; qInput.value = ''; render();
  });

  hero.querySelector('[data-bhero-cats]').addEventListener('click', (e) => {
    const a = e.target.closest('[data-hero-cat]');
    if (!a) return;
    e.preventDefault();
    state.cat = a.dataset.heroCat; state.page = 1; render(true);
  });

  qInput.value = state.q;
  render();

  /* ---------------- PERGUNTAS MAIS BUSCADAS ---------------- */
  document.querySelector('[data-questions]').innerHTML = AVORA.TOP_QUESTIONS.map(([q, slug]) => `
    <a class="bq" href="${AVORA.postUrl(slug)}"><span>${q}</span><span class="bq__arrow" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M5 11 11 5M6 5h5v5"/></svg></span></a>`).join('');

  /* ---------------- EXPLORE POR TEMA ---------------- */
  const topics = document.querySelector('[data-topics]');
  topics.innerHTML = cats.map((c, i) => {
    const n = posts.filter((p) => p.cat === c.id).length;
    return `<button type="button" class="btopic" data-topic="${c.id}">
      <span class="btopic__num">${String(i + 1).padStart(2, '0')}</span>
      <span class="btopic__name">${c.name}</span>
      <span class="btopic__desc">${c.desc}</span>
      <span class="btopic__count">${n} ${n === 1 ? 'conteúdo' : 'conteúdos'}</span>
    </button>`;
  }).join('');
  topics.addEventListener('click', (e) => {
    const b = e.target.closest('[data-topic]');
    if (!b) return;
    state.cat = b.dataset.topic; state.q = ''; qInput.value = ''; state.page = 1; render(true);
  });
})();
