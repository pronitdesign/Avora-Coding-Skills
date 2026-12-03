/* =========================================================
   ÁVORA — Layout compartilhado (header, mega menu, menu mobile, sacola)
   Inserido logo no início do <body> de todas as páginas.
   Os cards do mega menu vêm do catálogo (js/catalog.js).
   ========================================================= */
(() => {
  const plus = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1v10M1 6h10"/></svg>';
  const byLine = (line) => AVORA.CATALOG.filter((p) => p.line === line);
  const megaCards = (line) => byLine(line).map((p) => `            <a class="mcard" href="${AVORA.productUrl(p.slug)}">
              <img src="${p.img}" alt="${p.name} ${p.sub.toLowerCase()} Ávora" loading="lazy" style="--pos: ${p.posCard}">
              <span class="mcard__bar"><span>${p.name}</span>${plus}</span>
            </a>`).join('\n');
  const drawerCards = () => AVORA.CATALOG.map((p) => `          <a class="mcard mcard--sm" href="${AVORA.productUrl(p.slug)}"><img src="${p.img}" alt="" loading="lazy" style="--pos: ${p.posCard}"><span class="mcard__bar"><span>${p.name}</span></span></a>`).join('\n');

  const html = `
  <header class="header" data-header>
    <div class="header__bar">

      <button class="header__burger" type="button" aria-label="Abrir menu" aria-expanded="false" aria-controls="drawer" data-drawer-open>
        <span></span><span></span>
      </button>

      <nav class="nav" aria-label="Principal">
        <ul class="nav__list">
          <li class="nav__item" data-mega-item>
            <button class="nav__link" type="button" aria-expanded="false" aria-controls="mega-produtos" data-mega-trigger>
              Produtos
              <svg class="nav__plus" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1v10M1 6h10"/></svg>
            </button>
          </li>
          <li class="nav__item"><a class="nav__link" href="#receita">Manipule sua receita</a></li>
          <li class="nav__item"><a class="nav__link" href="#sobre-nos">Sobre nós</a></li>
          <li class="nav__item"><a class="nav__link" href="blog.html">Nosso Blog</a></li>
        </ul>
      </nav>

      <a class="logo" href="index.html" aria-label="Ávora — página inicial">ÁVORA</a>

      <div class="header__actions">
        <button class="icon-btn" type="button" aria-label="Abrir sacola" aria-expanded="false" aria-controls="cart" data-cart-open>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1.2 11.1a2 2 0 0 1-2 1.9H8.2a2 2 0 0 1-2-1.9L5 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>
          <span class="icon-btn__badge" data-cart-badge>0</span>
        </button>
        <a class="btn btn--primary btn--sm header__cta" href="#receita">Enviar receita</a>
      </div>
    </div>

    <!-- ============ MEGA MENU ============ -->
    <div class="mega" id="mega-produtos" data-mega hidden>
      <div class="mega__inner">
        <aside class="mega__side">
          <div class="mega__tabs" role="tablist" aria-label="Linha de produtos">
            <button class="mega__tab is-active" role="tab" aria-selected="true" aria-controls="mega-ela" id="tab-ela" data-tab="ela">Para ela</button>
            <button class="mega__tab" role="tab" aria-selected="false" aria-controls="mega-ele" id="tab-ele" data-tab="ele" tabindex="-1">Para ele</button>
          </div>
          <ul class="mega__links">
            <li><a href="#vitaminas-e-minerais">Vitaminas e minerais</a></li>
            <li><a href="#beleza-e-dermocosmeticos">Beleza e dermocosméticos</a></li>
            <li><a href="#bem-estar">Bem-estar</a></li>
            <li><a href="#performance-e-recuperacao">Performance e recuperação</a></li>
            <li><a href="#saude-da-mulher">Saúde da mulher</a></li>
          </ul>
          <a class="mega__all" href="index.html#produtos">
            Ver todos os produtos
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>
          </a>
        </aside>

        <div class="mega__panels">
          <div class="mega__grid is-active" role="tabpanel" id="mega-ela" aria-labelledby="tab-ela" data-panel="ela">
${megaCards("ela")}
          </div>

          <div class="mega__grid" role="tabpanel" id="mega-ele" aria-labelledby="tab-ele" data-panel="ele" hidden>
${megaCards("ele")}
          </div>
        </div>
      </div>
    </div>
  </header>

  <div class="scrim" data-scrim></div>

  <!-- ============ DRAWER MOBILE ============ -->
  <div class="drawer" id="drawer" data-drawer aria-hidden="true">
    <div class="drawer__top">
      <span class="logo">ÁVORA</span>
      <button class="drawer__close" type="button" aria-label="Fechar menu" data-drawer-close>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>
      </button>
    </div>
    <nav class="drawer__nav" aria-label="Menu mobile">
      <details class="drawer__group">
        <summary>Produtos <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1v10M1 6h10"/></svg></summary>
        <div class="drawer__cards">
${drawerCards()}
        </div>
        <a class="drawer__all" href="index.html#produtos">Ver todos os produtos</a>
      </details>
      <a href="#receita">Manipule sua receita</a>
      <a href="#sobre-nos">Sobre nós</a>
      <a href="blog.html">Nosso Blog</a>
    </nav>
    <div class="drawer__foot">
      <a class="btn btn--primary btn--block" href="#receita">Enviar receita</a>
      <a class="btn btn--ghost btn--block" href="#contato">Falar com a Ávora</a>
    </div>
  </div>

  <!-- ============ SACOLA (painel lateral) ============ -->
  <aside class="cart" id="cart" role="dialog" aria-modal="true" aria-labelledby="cart-title" aria-hidden="true" data-cart>
    <div class="cart__head">
      <div>
        <span class="cart__eyebrow" data-cart-count>00 itens</span>
        <h2 class="cart__title" id="cart-title">Sua sacola</h2>
      </div>
      <button class="cart__close" type="button" aria-label="Fechar sacola" data-cart-close>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>
      </button>
    </div>

    <div class="cart__body" data-cart-body>
      <ul class="cart__items" data-cart-items></ul>

      <div class="cart__block">
        <div class="cart__row-head">
          <h3 class="cart__subtitle">Entrega</h3>
          <a class="cart__link" href="#entregas">Saiba mais <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 4 4 4-4 4"/></svg></a>
        </div>
        <button class="cart__ship" type="button">
          <span class="cart__ship-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="17.5" r="1.6"/><circle cx="17.5" cy="17.5" r="1.6"/></svg>
          </span>
          <span class="cart__ship-text">
            <b>3 a 5 dias úteis</b>
            <small>Entrega padrão</small>
          </span>
          <span class="cart__pill" data-cart-ship-price></span>
          <svg class="cart__chev" viewBox="0 0 16 16" aria-hidden="true"><path d="m6 4 4 4-4 4"/></svg>
        </button>
      </div>

      <dl class="cart__summary">
        <div><dt>Quantidade</dt><dd data-cart-qty>00</dd></div>
        <div><dt>Frete</dt><dd data-cart-shipping></dd></div>
      </dl>

      <div class="cart__total">
        <div>
          <span class="cart__total-label">Total</span>
          <small class="cart__secure">
            <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="2"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2"/></svg>
            Pagamento em ambiente seguro
          </small>
        </div>
        <strong class="cart__total-value" data-cart-total></strong>
      </div>
    </div>

    <div class="cart__empty" data-cart-empty hidden>
      <span class="cart__empty-icon">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1.2 11.1a2 2 0 0 1-2 1.9H8.2a2 2 0 0 1-2-1.9L5 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>
      </span>
      <h3>Sua sacola está vazia.</h3>
      <p>Explore os produtos Ávora ou envie uma receita para começar.</p>
      <div class="cart__empty-ctas">
        <a class="btn btn--primary" href="index.html#produtos" data-cart-close>Ver produtos</a>
        <a class="btn btn--soft" href="#receita" data-cart-close>Enviar receita</a>
      </div>
    </div>

    <div class="cart__foot">
      <button class="btn btn--soft" type="button" data-cart-close>Continuar comprando</button>
      <a class="btn btn--primary" href="#checkout" data-cart-checkout>
        Continuar para entrega
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 4 4 4-4 4"/></svg>
      </a>
    </div>
  </aside>
`;
  document.currentScript.insertAdjacentHTML('afterend', html + `
  <div class="toast" role="status" aria-live="polite" data-toast>
    <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7"/></svg>
    <span data-toast-text>Adicionado à sacola</span>
    <button type="button" data-toast-open>Ver sacola</button>
  </div>`);

  /* ---------- Footer + aviso (toast), inseridos depois do <main> ---------- */
  const arrow = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 11 11 5M6 5h5v5"/></svg>';
  const pageEnd = `
    <!-- ============ FAQ ============ -->
    <section class="faq container" id="faq" aria-labelledby="faq-title">
      <div class="faq__content">
        <h2 class="sec-title sec-title--lg" id="faq-title">Dúvidas, respondidas com clareza.</h2>
        <div class="faq__list" data-faq-accordion>
          <div class="faq__item">
            <h3><button type="button" aria-expanded="false">Como funciona a manipulação de uma receita?<span class="faq__icon" aria-hidden="true"></span></button></h3>
            <div class="faq__panel"><div><p>Você envia o documento, a equipe farmacêutica analisa as informações e prepara o orçamento. O preparo começa somente após as validações e a sua aprovação.</p></div></div>
          </div>
          <div class="faq__item">
            <h3><button type="button" aria-expanded="false">Como posso enviar minha receita?<span class="faq__icon" aria-hidden="true"></span></button></h3>
            <div class="faq__panel"><div><p>Pelo formulário seguro do site ou pelo WhatsApp. Envie o documento completo, legível e sem cortes.</p></div></div>
          </div>
          <div class="faq__item">
            <h3><button type="button" aria-expanded="false">Posso comprar qualquer produto pelo site?<span class="faq__icon" aria-hidden="true"></span></button></h3>
            <div class="faq__panel"><div><p>Alguns produtos permitem compra direta. Itens sob prescrição dependem da apresentação e da avaliação da receita.</p></div></div>
          </div>
          <div class="faq__item">
            <h3><button type="button" aria-expanded="false">Quanto tempo leva para ficar pronto?<span class="faq__icon" aria-hidden="true"></span></button></h3>
            <div class="faq__panel"><div><p>O prazo depende da fórmula, da disponibilidade dos insumos e da entrega. A previsão é informada junto ao orçamento.</p></div></div>
          </div>
          <div class="faq__item">
            <h3><button type="button" aria-expanded="false">Como acompanho o pedido?<span class="faq__icon" aria-hidden="true"></span></button></h3>
            <div class="faq__panel"><div><p>Acesse Minha conta ou use o link enviado no canal de contato que você escolheu.</p></div></div>
          </div>
          <div class="faq__item">
            <h3><button type="button" aria-expanded="false">Consigo falar com um farmacêutico?<span class="faq__icon" aria-hidden="true"></span></button></h3>
            <div class="faq__panel"><div><p>Sim. Use o canal de atendimento durante o horário de funcionamento informado no site.</p></div></div>
          </div>
        </div>
        <div class="faq__foot">
          <p>Ainda ficou alguma dúvida? A nossa equipe responde.</p>
          <a class="btn-pair" href="#contato">
            <span class="btn btn--primary">Falar com a Ávora</span>
            <span class="btn-pair__arrow"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 11 11 5M6 5h5v5"/></svg></span>
          </a>
        </div>
      </div>
      <figure class="faq__media">
        <img src="assets/img/mulher-pote.jpg" alt="Mulher sorrindo segurando um pote de cápsulas Ávora junto ao rosto" loading="lazy">
      </figure>
    </section>

    <!-- ============ LAST CTA ============ -->
    <section class="lastcta" id="comece" aria-labelledby="lastcta-title">
      <img class="lastcta__bg" src="assets/img/hero-2.jpg" alt="" loading="lazy">
      <div class="lastcta__content">
        <h2 class="lastcta__title" id="lastcta-title">Seu cuidado pode começar agora.</h2>
        <p class="lastcta__desc">Envie sua receita ou explore os produtos Ávora. A gente acompanha cada etapa.</p>
        <form class="lastcta__form" data-newsletter>
          <label class="sr-only" for="cta-email">Seu melhor e-mail</label>
          <input id="cta-email" type="email" name="email" placeholder="Seu melhor e-mail" autocomplete="email" required>
          <button class="btn btn--primary" type="submit">Quero receber</button>
          <p class="lastcta__note" data-news-note>Receba conteúdos e novidades da Ávora. Você pode cancelar quando quiser.</p>
        </form>
        <a class="lastcta__alt" href="#receita">Já tem uma receita? Envie agora <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg></a>
      </div>
      <div class="lastcta__footer" data-footer-slot></div>
    </section>
`;

  const footer = `
  <footer class="footer" aria-labelledby="footer-title">
    <div class="footer__card">
      <div class="footer__main">
        <div class="footer__side footer__side--left">
          <div class="footer__brand">
            <h2 class="footer__title" id="footer-title"><span>Precisão farmacêutica.</span><span>Cuidado genuinamente pessoal.</span></h2>
            <a class="btn-pair" href="#receita">
              <span class="btn btn--primary">Enviar receita</span>
              <span class="btn-pair__arrow">${arrow}</span>
            </a>
          </div>
          <div class="footer__navs">
            <nav aria-label="Produtos"><h3>Produtos</h3><ul>
              <li><a href="index.html#produtos">Todos os produtos</a></li>
              <li><a href="index.html#produtos">Para ela</a></li>
              <li><a href="index.html#produtos">Para ele</a></li>
              <li><a href="#receita">Manipule sua receita</a></li>
            </ul></nav>
            <nav aria-label="Ávora"><h3>Ávora</h3><ul>
              <li><a href="#sobre-nos">Sobre nós</a></li>
              <li><a href="#qualidade">Qualidade</a></li>
              <li><a href="#equipe">Equipe farmacêutica</a></li>
              <li><a href="blog.html">Nosso Blog</a></li>
            </ul></nav>
          </div>
        </div>

        <figure class="footer__hand" aria-hidden="true">
          <img src="assets/img/mao-frasco.jpg" alt="" loading="lazy">
        </figure>

        <div class="footer__side footer__side--right">
          <ul class="footer__contacts">
            <li><span></span><a href="mailto:ola@avorafarmacia.com.br">ola@avorafarmacia.com.br</a></li>
            <li><span></span><a href="#whatsapp">WhatsApp (11) 97412-3850</a></li>
            <li><span></span>Rua Haddock Lobo, 1.248 · Jardins, São Paulo – SP</li>
          </ul>
          <div class="footer__navs">
            <nav aria-label="Ajuda"><h3>Ajuda</h3><ul>
              <li><a href="#contato">Falar com a Ávora</a></li>
              <li><a href="index.html#faq">Perguntas frequentes</a></li>
              <li><a href="#entregas">Entregas</a></li>
              <li><a href="#pedidos">Pedidos</a></li>
            </ul></nav>
            <nav aria-label="Legal"><h3>Legal</h3><ul>
              <li><a href="#privacidade">Privacidade</a></li>
              <li><a href="#cookies">Cookies</a></li>
              <li><a href="#termos">Termos de Uso</a></li>
              <li><a href="#trocas">Trocas e devoluções</a></li>
            </ul></nav>
          </div>
        </div>
      </div>

      <div class="footer__legal">
        <p class="footer__copy">© 2026 Ávora Farmácia de Manipulação Ltda. · CNPJ 41.736.205/0001-62<span>Responsável técnica: Dra. Beatriz Lemos · CRF-SP 48.217</span></p>
      </div>
    </div>
  </footer>`;
  document.addEventListener('DOMContentLoaded', () => {
    // final comum a todas as páginas: FAQ + Last CTA (com o footer dentro da imagem)
    const main = document.querySelector('main');
    if (main && !document.querySelector('[data-footer-slot]') && !document.body.hasAttribute('data-no-end')) {
      main.insertAdjacentHTML('beforeend', pageEnd);
    }
    const slot = document.querySelector('[data-footer-slot]');
    if (slot) slot.insertAdjacentHTML('beforeend', footer);
    else (document.querySelector('main') || document.body.lastElementChild).insertAdjacentHTML('afterend', footer);
  });
})();
