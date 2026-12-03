/* =========================================================
   ÁVORA — Catálogo (fonte única dos produtos)
   Preços e conteúdos são PROVISÓRIOS — validar com o
   responsável técnico antes de publicar (claims, composição,
   elegibilidade para compra direta).
   ========================================================= */
window.AVORA = window.AVORA || {};

AVORA.CATALOG = [
  /* ---------------- PARA ELA ---------------- */
  {
    slug: 'serum-facial', cutScale: 1.0, white: 'assets/img/white/serum-facial.jpg', cardName: 'Sérum facial', cardDesc: 'Textura leve, aplicada gota a gota.', line: 'ela',
    name: 'Sérum facial', sub: 'Personalizado',
    category: 'Beleza e dermocosméticos',
    img: 'assets/img/serum-facial.jpg', pos: '56% 50%', posCard: '56% 50%',
    short: 'Textura leve, preparada sob medida e aplicada gota a gota na sua rotina de cuidados.',
    variants: [{ label: '30 ml', price: 189.9 }, { label: '50 ml', price: 259.9 }],
    specs: { forma: 'Sérum', uso: 'Uso externo', preparo: 'Sob medida' },
    about: 'Sérum facial preparado a partir da sua prescrição, em frasco de vidro com conta-gotas que facilita a dosagem e protege a fórmula.',
    composition: 'Definida conforme a sua prescrição. Ativos, concentrações e veículo aparecem no rótulo e na ficha que acompanha o pedido.',
    howto: 'Aplique a quantidade indicada na pele limpa e seca, conforme a orientação do profissional que acompanha você.',
    care: 'Conserve bem fechado, em local fresco e longe da luz. Mantenha fora do alcance de crianças.'
  },
  {
    slug: 'formula-em-saches', cutScale: 0.92, cardName: 'Fórmula em sachês', cardDesc: 'Doses individuais em estojo premium.', line: 'ela',
    name: 'Fórmula em sachês', sub: 'Dose individual',
    category: 'Bem-estar',
    img: 'assets/img/saches.jpg', pos: '46% 50%', posCard: '46% 50%',
    short: 'Cada sachê traz uma dose pronta, em estojo premium que acompanha a sua rotina.',
    variants: [{ label: '30 sachês', price: 169.9 }, { label: '60 sachês', price: 299.9 }],
    specs: { forma: 'Sachês', uso: 'Uso oral', preparo: 'Sob medida' },
    about: 'Fórmula em pó dividida em doses individuais, embaladas uma a uma e organizadas em estojo rígido para facilitar o uso diário.',
    composition: 'Definida conforme a sua prescrição. A composição completa aparece no estojo e na ficha que acompanha o pedido.',
    howto: 'Dissolva o conteúdo de um sachê em água, no horário indicado pelo profissional que acompanha você.',
    care: 'Conserve em local seco, em temperatura ambiente. Mantenha fora do alcance de crianças.'
  },
  {
    slug: 'creme-personalizado', cutScale: 1.08, white: 'assets/img/white/creme-personalizado.jpg', cardName: 'Creme airless', cardDesc: 'Embalagem que protege a fórmula.', line: 'ela',
    name: 'Creme', sub: 'Personalizado',
    category: 'Beleza e dermocosméticos',
    img: 'assets/img/creme-dermo.jpg', pos: '50% 50%', posCard: '50% 50%',
    short: 'Creme dermocosmético em embalagem airless, que protege a fórmula a cada uso.',
    variants: [{ label: '50 g', price: 159.9 }, { label: '100 g', price: 249.9 }],
    specs: { forma: 'Creme', uso: 'Uso externo', preparo: 'Sob medida' },
    about: 'Creme preparado a partir da sua prescrição, em embalagem airless: sem contato com o ar, a fórmula se mantém estável do primeiro ao último uso.',
    composition: 'Definida conforme a sua prescrição. Ativos e base aparecem no rótulo e na ficha que acompanha o pedido.',
    howto: 'Pressione a válvula e aplique a quantidade indicada na região orientada pelo profissional que acompanha você.',
    care: 'Conserve em temperatura ambiente, longe do calor e da luz. Mantenha fora do alcance de crianças.'
  },
  {
    slug: 'pastilhas-sublinguais', cutScale: 1.18, white: 'assets/img/white/pastilhas-sublinguais.jpg', cardName: 'Pastilhas sublinguais', cardDesc: 'Blíster em estojo que cabe na bolsa.', line: 'ela',
    name: 'Pastilhas', sub: 'Sublinguais',
    category: 'Saúde da mulher',
    img: 'assets/img/pastilhas-sublinguais.jpg', pos: '60% 50%', posCard: '60% 50%',
    short: 'Pastilhas em blíster, guardadas em estojo deslizante que cabe na bolsa.',
    variants: [{ label: '30 unidades', price: 139.9 }, { label: '60 unidades', price: 239.9 }],
    specs: { forma: 'Pastilhas', uso: 'Uso interno', preparo: 'Sob medida' },
    about: 'Pastilhas preparadas a partir da sua prescrição, em blíster individual e estojo premium para levar com você.',
    composition: 'Definida conforme a sua prescrição. A composição completa aparece no estojo e na ficha que acompanha o pedido.',
    howto: 'Deixe a pastilha dissolver sob a língua, na frequência indicada pelo profissional que acompanha você.',
    care: 'Conserve no blíster, em local seco e em temperatura ambiente. Mantenha fora do alcance de crianças.'
  },

  /* ---------------- PARA ELE ---------------- */
  {
    slug: 'capsulas', cutScale: 0.8, white: 'assets/img/white/capsulas.jpg', cardName: 'Cápsulas diárias', cardDesc: 'Pote azul profundo, tampa dourada.', line: 'ele',
    name: 'Cápsulas', sub: 'Complexo diário',
    category: 'Vitaminas e minerais',
    img: 'assets/img/complexo-diario.jpg', pos: '60% 50%', posCard: '60% 50%',
    short: 'Pote em azul profundo com tampa dourada, para uma rotina simples e constante.',
    variants: [{ label: '60 cápsulas', price: 129.9 }, { label: '120 cápsulas', price: 219.9 }],
    specs: { forma: 'Cápsulas', uso: 'Uso interno', preparo: 'Sob medida' },
    about: 'Cápsulas preparadas a partir da sua prescrição, em pote de vidro fosco que protege o conteúdo da luz.',
    composition: 'Definida conforme a sua prescrição. A composição completa aparece no rótulo e na ficha que acompanha o pedido.',
    howto: 'Tome a quantidade indicada com água, no horário orientado pelo profissional que acompanha você.',
    care: 'Conserve bem fechado, em local seco e em temperatura ambiente. Mantenha fora do alcance de crianças.'
  },
  {
    slug: 'formula-em-po', cutScale: 0.82, white: 'assets/img/white/formula-em-po.jpg', cardName: 'Fórmula em pó', cardDesc: 'Pote com dosador para a medida certa.', line: 'ele',
    name: 'Fórmula em pó', sub: 'Com dosador',
    category: 'Performance e recuperação',
    img: 'assets/img/formula-po.jpg', pos: '54% 50%', posCard: '54% 50%',
    short: 'Pote com dosador dourado: a medida certa, sem complicação.',
    variants: [{ label: '300 g', price: 179.9 }, { label: '600 g', price: 319.9 }],
    specs: { forma: 'Pó', uso: 'Uso oral', preparo: 'Sob medida' },
    about: 'Fórmula em pó preparada a partir da sua prescrição, acompanhada de dosador para medir cada porção com precisão.',
    composition: 'Definida conforme a sua prescrição. A composição completa aparece no rótulo e na ficha que acompanha o pedido.',
    howto: 'Misture a medida indicada em água ou na bebida orientada pelo profissional que acompanha você.',
    care: 'Mantenha o pote bem fechado, em local seco. Use sempre o dosador limpo e seco. Fora do alcance de crianças.'
  },
  {
    slug: 'tonico-capilar', cutScale: 0.95, white: 'assets/img/white/tonico-capilar.jpg', cardName: 'Tônico capilar', cardDesc: 'Jato fino e uniforme no couro cabeludo.', line: 'ele',
    name: 'Tônico capilar', sub: 'Spray de precisão',
    category: 'Beleza e dermocosméticos',
    img: 'assets/img/tonico-capilar.jpg', pos: '34% 50%', posCard: '34% 50%',
    short: 'Spray de jato fino que distribui a fórmula de maneira uniforme no couro cabeludo.',
    variants: [{ label: '100 ml', price: 149.9 }, { label: '200 ml', price: 249.9 }],
    specs: { forma: 'Spray', uso: 'Uso externo', preparo: 'Sob medida' },
    about: 'Tônico capilar preparado a partir da sua prescrição, em frasco com válvula spray de precisão.',
    composition: 'Definida conforme a sua prescrição. Ativos e veículo aparecem no rótulo e na ficha que acompanha o pedido.',
    howto: 'Aplique o número de borrifadas indicado diretamente no couro cabeludo, conforme a orientação do profissional que acompanha você.',
    care: 'Conserve em temperatura ambiente, longe do calor e da luz. Evite contato com os olhos. Fora do alcance de crianças.'
  },
  {
    slug: 'efervescente', cutScale: 1.0, white: 'assets/img/white/efervescente.jpg', cardName: 'Efervescente', cardDesc: 'Tubo de alumínio contra a umidade.', line: 'ele',
    name: 'Efervescente', sub: 'Em comprimidos',
    category: 'Bem-estar',
    img: 'assets/img/efervescente.jpg', pos: '46% 50%', posCard: '52% 50%',
    short: 'Comprimidos efervescentes em tubo de alumínio, que protege da umidade.',
    variants: [{ label: '20 comprimidos', price: 99.9 }, { label: '40 comprimidos', price: 179.9 }],
    specs: { forma: 'Comprimidos', uso: 'Uso interno', preparo: 'Sob medida' },
    about: 'Comprimidos efervescentes preparados a partir da sua prescrição, em tubo de alumínio com tampa de rosca.',
    composition: 'Definida conforme a sua prescrição. A composição completa aparece no tubo e na ficha que acompanha o pedido.',
    howto: 'Dissolva um comprimido em um copo de água e tome assim que terminar a efervescência, conforme a orientação profissional.',
    care: 'Feche bem o tubo logo após o uso e conserve em local seco. Mantenha fora do alcance de crianças.'
  }
];

AVORA.find = (slug) => AVORA.CATALOG.find((p) => p.slug === slug);
AVORA.productUrl = (slug) => `produto.html?p=${slug}`;
AVORA.money = (v) => {
  const [int, cents] = v.toFixed(2).split('.');
  return `R$ ${Number(int).toLocaleString('pt-BR')}<small>,${cents}</small>`;
};
AVORA.pad = (n) => String(n).padStart(2, '0');
