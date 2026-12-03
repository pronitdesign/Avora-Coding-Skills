# Ávora — site e e-commerce

Site da Ávora, farmácia de manipulação. Projeto em HTML, CSS e JavaScript puros (sem build).

## Como rodar

```bash
python3 -m http.server 8010 --directory site
```

Depois abra http://localhost:8010

## Deploy (Vercel)

O `vercel.json` na raiz publica a pasta `site/` (sem etapa de build). Cada push no `main` gera um novo deploy de produção.

## Estrutura

```
site/
├── index.html          Home: hero em vídeo, ticker de produtos, grade de produtos, FAQ, Last CTA + footer
├── produto.html        Página de produto (produto.html?p=<slug>)
├── css/style.css       Estilos (tokens do style guide, componentes e seções)
├── js/
│   ├── catalog.js      Catálogo dos 8 produtos — fonte única de nomes, preços e textos
│   ├── layout.js       Header, mega menu, menu mobile, sacola e footer (compartilhados entre páginas)
│   ├── main.js         Comportamentos: menu, mega menu, sacola (salva no navegador), hero
│   ├── home.js         Ticker, grade de produtos e FAQ da home
│   └── product.js      Página de produto
└── assets/
    ├── fonts/          Stevie Sans (descrições/UI) e Urca (títulos e logo)
    ├── img/            Fotos; white/ = produtos em fundo branco; cut/ = recortes
    └── video/          Vídeos da hero e capas (poster)
```

## Identidade

- Cor primária `#446CA6`, azul profundo `#2E4F7E`, azul suave `#EDF2F8`, areia `#F5EFE6`, tinta `#1F2D3D`
- Títulos em Urca; descrições e interface em Stevie Sans
- Conteúdo com largura máxima de 1760px; botões 100% arredondados

## Pendências antes de publicar

- Preços, apresentações e textos dos produtos em `js/catalog.js` são provisórios
- Dados institucionais (razão social, CNPJ, responsável técnico, contatos) estão como `[placeholder]`
- Claims, produtos elegíveis à compra direta e avisos sanitários devem ser validados pelo responsável técnico e jurídico
