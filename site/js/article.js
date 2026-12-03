/* =========================================================
   ÁVORA — Página do artigo (artigo.html?a=<slug>)
   ========================================================= */
(() => {
  const root = document.querySelector('[data-article]');
  if (!root) return;
  const $ = (s) => root.querySelector(s);
  const params = new URLSearchParams(location.search);
  const post = AVORA.findPost(params.get('a')) || AVORA.POSTS[0];
  const cat = AVORA.catOf(post.cat);
  const { reviewer, sources } = AVORA.BLOG;
  const author = AVORA.authorOf(post);
  const slugify = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  /* ---------- SEO básico ---------- */
  document.title = `${post.title} — Conteúdos Ávora`;
  document.querySelector('meta[name="description"]').setAttribute('content', post.summary);
  const ld = document.createElement('script');
  ld.type = 'application/ld+json';
  ld.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.summary,
    image: new URL(post.img, location.href).href,
    datePublished: post.date,
    dateModified: post.updated,
    author: { '@type': 'Person', name: author.name, jobTitle: author.role, image: new URL(author.img, location.href).href },
    reviewedBy: { '@type': 'Person', name: reviewer.name, jobTitle: reviewer.role },
    publisher: { '@type': 'Organization', name: 'Ávora' },
    articleSection: cat.name,
    keywords: (post.tags || []).join(', '),
  });
  document.head.appendChild(ld);

  /* ---------- Cabeçalho ---------- */
  $('[data-cat]').textContent = cat.name;
  $('[data-title]').textContent = post.title;
  $('[data-summary]').textContent = post.summary;
  $('[data-author]').textContent = author.name;
  $('[data-author-role]').textContent = author.role;
  const av = $('[data-avatar]'); av.src = author.img; av.alt = '';
  $('[data-reviewer]').textContent = `${reviewer.name}, ${reviewer.crf}`;
  $('[data-updated]').textContent = AVORA.fmtDate(post.updated);
  $('[data-read]').textContent = `${post.read} minutos`;
  const cover = $('[data-cover]');
  cover.src = post.img;
  cover.alt = '';

  /* ---------- Corpo + índice ---------- */
  $('[data-quick]').textContent = post.quick;
  const toc = [];
  $('[data-content]').innerHTML = post.sections.map((s) => {
    const id = slugify(s.h);
    toc.push([id, s.h]);
    const paras = (s.p || []).map((t) => `<p>${t}</p>`).join('');
    const list = s.list ? `<ul>${s.list.map((li) => `<li>${li}</li>`).join('')}</ul>` : '';
    return `<section id="${id}"><h2>${s.h}</h2>${paras}${list}</section>`;
  }).join('');
  toc.push(['perguntas-frequentes', 'Perguntas frequentes'], ['fontes', 'Fontes e revisão']);
  const tocEl = $('[data-toc]');
  tocEl.innerHTML = toc.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join('');

  // destaca a seção atual no índice
  if ('IntersectionObserver' in window) {
    const links = [...tocEl.querySelectorAll('a')];
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${en.target.id}`));
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    toc.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
  }

  /* ---------- FAQ ---------- */
  const faqEl = $('[data-faq]');
  faqEl.innerHTML = post.faq.map(([q, a]) => `
    <div class="faq__item">
      <h3><button type="button" aria-expanded="false">${q}<span class="faq__icon" aria-hidden="true"></span></button></h3>
      <div class="faq__panel"><div><p>${a}</p></div></div>
    </div>`).join('');
  faqEl.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const item = btn.closest('.faq__item');
    const open = !item.classList.contains('is-open');
    item.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
  });

  /* ---------- Fontes, revisão e tags ---------- */
  $('[data-sources]').innerHTML = (post.refs || []).map((r) => `<li>${sources[r]}</li>`).join('');
  $('[data-review-text]').innerHTML = `Conteúdo revisado por <b>${reviewer.name}</b>, ${reviewer.role.toLowerCase()} — ${reviewer.crf}. Última atualização em ${AVORA.fmtDate(post.updated)}.`;
  $('[data-tags]').innerHTML = (post.tags || []).map((t) => `<a class="bchip" href="blog.html?q=${encodeURIComponent(t)}#artigos">${t}</a>`).join('');

  /* ---------- Relacionados (mesma categoria, depois as outras) ---------- */
  const arrow = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
  const others = AVORA.POSTS.filter((p) => p.slug !== post.slug);
  const rel = [...others.filter((p) => p.cat === post.cat), ...others.filter((p) => p.cat !== post.cat)].slice(0, 3);
  $('[data-related]').innerHTML = rel.map((p) => `
    <a class="bcard" href="${AVORA.postUrl(p.slug)}">
      <img src="${p.img}" alt="" loading="lazy">
      <span class="bcard__top"><span class="bcard__cat">${AVORA.catOf(p.cat).short}</span><span class="bcard__time">${p.read} min</span></span>
      <span class="bcard__body">
        <span class="bcard__title">${p.title}</span>
        <span class="bcard__desc">${p.summary}</span>
        <span class="bcard__foot"><span class="bcard__date">Atualizado em ${AVORA.fmtDate(p.updated)}</span><span class="bcard__more">Ler mais ${arrow}</span></span>
      </span>
    </a>`).join('');
})();
