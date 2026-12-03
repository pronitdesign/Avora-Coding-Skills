/* =========================================================
   ÁVORA — header, mega menu, drawer e hero carrossel
   ========================================================= */
(() => {
  const body = document.body;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- MEGA MENU ---------------- */
  const header = document.querySelector('[data-header]');
  const megaItem = document.querySelector('[data-mega-item]');
  const megaTrigger = document.querySelector('[data-mega-trigger]');
  const mega = document.querySelector('[data-mega]');
  const scrim = document.querySelector('[data-scrim]');
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  let closeTimer;

  const setMega = (open) => {
    clearTimeout(closeTimer);
    header.classList.toggle('is-mega', open);
    body.classList.toggle('is-mega', open);
    megaTrigger.setAttribute('aria-expanded', String(open));
    mega.toggleAttribute('hidden', !open);
  };
  const scheduleClose = () => { clearTimeout(closeTimer); closeTimer = setTimeout(() => setMega(false), 180); };

  if (canHover) {
    [megaItem, mega].forEach((el) => {
      el.addEventListener('mouseenter', () => setMega(true));
      el.addEventListener('mouseleave', scheduleClose);
    });
  }
  megaTrigger.addEventListener('click', () => setMega(!header.classList.contains('is-mega')));

  // Abas Para ela / Para ele
  const tabs = [...document.querySelectorAll('[data-tab]')];
  const panels = [...document.querySelectorAll('[data-panel]')];
  const selectTab = (tab, focus) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
    });
    panels.forEach((p) => {
      const on = p.dataset.panel === tab.dataset.tab;
      p.classList.toggle('is-active', on);
      p.hidden = !on;
    });
    if (focus) tab.focus();
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => selectTab(tab));
    if (canHover) tab.addEventListener('mouseenter', () => selectTab(tab));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
        selectTab(next, true);
      }
    });
  });

  /* ---------------- DRAWER MOBILE ---------------- */
  const drawer = document.querySelector('[data-drawer]');
  const drawerOpen = document.querySelector('[data-drawer-open]');
  const drawerClose = document.querySelector('[data-drawer-close]');
  const setDrawer = (open) => {
    body.classList.toggle('is-drawer', open);
    drawer.setAttribute('aria-hidden', String(!open));
    drawerOpen.setAttribute('aria-expanded', String(open));
    body.style.overflow = open ? 'hidden' : '';
    if (open) drawerClose.focus(); else drawerOpen.focus();
  };
  drawerOpen.addEventListener('click', () => setDrawer(true));
  drawerClose.addEventListener('click', () => setDrawer(false));
  drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setDrawer(false)));

  /* ---------------- HEADER: preenchimento ao rolar ---------------- */
  const onScroll = () => header.classList.toggle('is-solid', window.scrollY > 12);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('load', onScroll);
  window.addEventListener('hashchange', onScroll);

  /* ---------------- SACOLA ---------------- */
  const cart = document.querySelector('[data-cart]');
  const cartOpenBtn = document.querySelector('[data-cart-open]');
  const cartItemsEl = cart.querySelector('[data-cart-items]');
  const SHIPPING = 19.9;

  // sacola salva no navegador: [{ slug, v (índice da apresentação), qty }]
  const KEY = 'avora-cart';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cartItems.map(({ slug, v, qty }) => ({ slug, v, qty })))); } catch (e) {} };
  const hydrate = (list) => list.map((i) => {
    const p = AVORA.find(i.slug);
    if (!p || !p.variants[i.v]) return null;
    return { ...i, id: `${i.slug}:${i.v}`, name: `${p.name} ${p.sub.toLowerCase()}`, meta: `${p.variants[i.v].label} · ${p.specs.uso}`, price: p.variants[i.v].price, img: p.img, pos: p.pos, url: AVORA.productUrl(p.slug) };
  }).filter(Boolean);
  let cartItems = hydrate(load());

  const money = AVORA.money;
  const pad = AVORA.pad;
  const renderCart = () => {
    const qty = cartItems.reduce((a, i) => a + i.qty, 0);
    const subtotal = cartItems.reduce((a, i) => a + i.qty * i.price, 0);
    cart.classList.toggle('is-empty', qty === 0);
    cart.querySelector('[data-cart-empty]').hidden = qty !== 0;

    cartItemsEl.innerHTML = cartItems.map((i) => `
      <li class="citem" data-id="${i.id}">
        <a class="citem__img" href="${i.url}" tabindex="-1"><img src="${i.img}" alt="" style="--pos:${i.pos}"></a>
        <div class="citem__info">
          <a class="citem__name" href="${i.url}">${i.name}</a>
          <p class="citem__meta">${i.meta}</p>
          <div class="stepper" role="group" aria-label="Quantidade de ${i.name}">
            <button type="button" data-act="dec" aria-label="Diminuir quantidade"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6h8"/></svg></button>
            <output aria-live="polite">${pad(i.qty)}</output>
            <button type="button" data-act="inc" aria-label="Aumentar quantidade"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 2v8M2 6h8"/></svg></button>
            <button type="button" class="citem__remove" data-act="remove">Remover</button>
          </div>
        </div>
        <p class="citem__price">${money(i.qty * i.price)}</p>
      </li>`).join('');

    cart.querySelector('[data-cart-count]').textContent = `${pad(qty)} ${qty === 1 ? 'item' : 'itens'}`;
    cart.querySelector('[data-cart-qty]').textContent = pad(qty);
    cart.querySelector('[data-cart-ship-price]').innerHTML = money(SHIPPING);
    cart.querySelector('[data-cart-shipping]').innerHTML = money(SHIPPING);
    cart.querySelector('[data-cart-total]').innerHTML = money(subtotal + (qty ? SHIPPING : 0));
    document.querySelectorAll('[data-cart-badge]').forEach((b) => { b.textContent = qty; });
    cartOpenBtn.setAttribute('aria-label', `Abrir sacola, ${qty} ${qty === 1 ? 'item' : 'itens'}`);
    save();
  };

  cartItemsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-act]');
    if (!btn) return;
    const id = btn.closest('.citem').dataset.id;
    const item = cartItems.find((i) => i.id === id);
    if (btn.dataset.act === 'inc') item.qty = Math.min(item.qty + 1, 99);
    if (btn.dataset.act === 'dec') item.qty -= 1;
    if (btn.dataset.act === 'remove' || item.qty <= 0) cartItems = cartItems.filter((i) => i.id !== id);
    renderCart();

    const again = cartItemsEl.querySelector(`[data-id="${id}"] [data-act="${btn.dataset.act}"]`);
    (again || cart.querySelector('[data-cart-close]')).focus();
  });

  const setCart = (open) => {
    if (open) setMega(false);
    body.classList.toggle('is-cart', open);
    cart.setAttribute('aria-hidden', String(!open));
    cartOpenBtn.setAttribute('aria-expanded', String(open));
    body.style.overflow = open ? 'hidden' : '';
    if (open) setTimeout(() => cart.querySelector('.cart__close').focus(), 80);
    else cartOpenBtn.focus();
  };
  cartOpenBtn.addEventListener('click', () => setCart(true));
  cart.querySelectorAll('[data-cart-close]').forEach((b) => b.addEventListener('click', () => setCart(false)));

  // mantém o foco dentro da sacola aberta
  cart.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const f = [...cart.querySelectorAll('button, a[href]')].filter((el) => el.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  renderCart();

  // API usada pela página de produto
  AVORA.cart = {
    add(slug, v = 0, qty = 1) {
      const id = `${slug}:${v}`;
      const found = cartItems.find((i) => i.id === id);
      if (found) found.qty = Math.min(found.qty + qty, 99);
      else cartItems.push(...hydrate([{ slug, v, qty }]));
      renderCart();
      document.querySelectorAll('[data-cart-badge]').forEach((b) => { b.classList.remove('is-bump'); void b.offsetWidth; b.classList.add('is-bump'); });
    },
    open: () => setCart(true),
  };
  // outras abas/páginas abertas atualizam junto
  window.addEventListener('storage', (e) => { if (e.key === KEY) { cartItems = hydrate(load()); renderCart(); } });

  /* ---------------- AVISO (toast) ---------------- */
  const toastEl = document.querySelector('[data-toast]');
  let toastTimer;
  AVORA.toast = (text) => {
    if (!toastEl) return;
    toastEl.querySelector('[data-toast-text]').textContent = text;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-on'), 3200);
  };
  AVORA.hideToast = () => toastEl && toastEl.classList.remove('is-on');
  if (toastEl) toastEl.querySelector('[data-toast-open]').addEventListener('click', () => { AVORA.hideToast(); setCart(true); });

  /* ---------------- FAQ comum (inserido pelo layout) ---------------- */
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-faq-accordion] .faq__item button');
    if (!btn) return;
    const item = btn.closest('.faq__item');
    const open = btn.getAttribute('aria-expanded') !== 'true';
    item.parentElement.querySelectorAll('.faq__item').forEach((it) => {
      it.classList.remove('is-open');
      it.querySelector('button').setAttribute('aria-expanded', 'false');
    });
    if (open) { item.classList.add('is-open'); btn.setAttribute('aria-expanded', 'true'); }
  });

  /* ---------------- NEWSLETTER (footer, inserido depois) ---------------- */
  document.addEventListener('submit', (e) => {
    const form = e.target.closest('[data-newsletter]');
    if (!form) return;
    e.preventDefault();
    form.querySelector('[data-news-note]').textContent = 'Pronto! Você vai receber as novidades da Ávora no seu e-mail.';
    form.reset();
  });

  scrim.addEventListener('click', () => {
    if (body.classList.contains('is-cart')) setCart(false);
    if (body.classList.contains('is-drawer')) setDrawer(false);
    setMega(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (body.classList.contains('is-cart')) setCart(false);
    if (body.classList.contains('is-drawer')) setDrawer(false);
    if (header.classList.contains('is-mega')) { setMega(false); megaTrigger.focus(); }
  });

  /* ---------------- HERO CARROSSEL ---------------- */
  const hero = document.querySelector('[data-hero]');
  if (!hero) return;

  const slides = [...hero.querySelectorAll('[data-slide]')];
  const titles = [...hero.querySelectorAll('[data-title]')];
  const descs = [...hero.querySelectorAll('[data-desc]')];
  const dots = [...hero.querySelectorAll('[data-dots] button')];
  const n = slides.length;
  const INTERVAL = 7000;

  let current = 0;
  let timer = null;
  let hovering = false;
  let focusInside = false;
  const videos = slides.map((s) => s.querySelector('video'));

  const playActive = () => {
    videos.forEach((v, i) => {
      if (!v) return;
      if (i === current && !reduceMotion) {
        v.currentTime = 0;
        const pr = v.play();
        if (pr) pr.catch(() => {});
      } else {
        v.pause();
      }
    });
  };

  const go = (index) => {
    current = ((index % n) + n) % n;
    const sync = (list) => list.forEach((el, i) => {
      el.classList.toggle('is-active', i === current);
      if (el.hasAttribute('data-title') || el.hasAttribute('data-desc')) el.setAttribute('aria-hidden', String(i !== current));
    });
    sync(slides); sync(titles); sync(descs);
    dots.forEach((d, i) => { d.classList.toggle('is-active', i === current); d.setAttribute('aria-selected', String(i === current)); });
    hero.dataset.theme = slides[current].dataset.theme || 'light';
    body.classList.toggle('hero-dark', hero.dataset.theme === 'dark');
    playActive();
    restart();
  };

  // avanço: quando o vídeo termina (com mouse/foco em cima, ele recomeça em vez de trocar)
  const holding = () => hovering || focusInside || document.hidden;
  videos.forEach((v, i) => v && v.addEventListener('ended', () => {
    if (i !== current) return;
    if (holding() || reduceMotion) { v.currentTime = 0; v.play().catch(() => {}); }
    else go(current + 1);
  }));

  // reserva: se o vídeo não tocar, troca por tempo
  const stop = () => { clearTimeout(timer); timer = null; };
  const restart = () => {
    stop();
    if (reduceMotion) return;
    const v = videos[current];
    const wait = v && v.duration ? (v.duration + 1) * 1000 : INTERVAL * 2;
    timer = setTimeout(() => { if (!holding()) go(current + 1); else restart(); }, wait);
  };

  hero.querySelector('[data-prev]').addEventListener('click', () => go(current - 1));
  hero.querySelector('[data-next]').addEventListener('click', () => go(current + 1));
  dots.forEach((d, i) => d.addEventListener('click', () => go(i)));

  hero.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hovering = true; });
  hero.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') hovering = false; });
  hero.addEventListener('focusin', () => { focusInside = true; });
  hero.addEventListener('focusout', (e) => { if (!hero.contains(e.relatedTarget)) focusInside = false; });
  document.addEventListener('visibilitychange', () => { const v = videos[current]; if (!v || reduceMotion) return; if (document.hidden) v.pause(); else v.play().catch(() => {}); });

  hero.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') go(current + 1);
    if (e.key === 'ArrowLeft') go(current - 1);
  });

  /* ---- arrastar (mouse) / deslizar (toque) para trocar ---- */
  let startX = 0, startY = 0, pointerId = null, dragging = false;

  hero.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || e.target.closest('a, button')) return;
    pointerId = e.pointerId; startX = e.clientX; startY = e.clientY; dragging = false;
  });
  hero.addEventListener('pointermove', (e) => {
    if (e.pointerId !== pointerId || dragging) return;
    const mx = e.clientX - startX, my = e.clientY - startY;
    if (Math.abs(mx) > 8 && Math.abs(mx) > Math.abs(my)) {
      dragging = true;
      hero.setPointerCapture(pointerId);
      hero.classList.add('is-dragging');
    }
  });
  const endDrag = (e) => {
    if (e.pointerId !== pointerId) return;
    pointerId = null;
    if (!dragging) return;
    dragging = false;
    hero.classList.remove('is-dragging');
    const dx = e.clientX - startX;
    if (dx < -50) go(current + 1);
    else if (dx > 50) go(current - 1);
  };
  hero.addEventListener('pointerup', endDrag);
  hero.addEventListener('pointercancel', endDrag);
  hero.addEventListener('dragstart', (e) => e.preventDefault());

  go(0);
})();
