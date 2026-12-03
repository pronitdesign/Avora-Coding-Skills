/* =========================================================
   ÁVORA — Conteúdos Ávora (blog)
   Textos educativos PROVISÓRIOS: cada artigo precisa da revisão
   do farmacêutico responsável antes de publicar. Autor, revisor
   e CRF são FICTÍCIOS (só para o layout).
   ========================================================= */
window.AVORA = window.AVORA || {};

AVORA.BLOG = {
  // Autores-base (nomes e fotos provisórios, trocar pelos reais antes de publicar)
  authors: {
    marina: { name: 'Marina Alves', role: 'Farmacêutica · Equipe de conteúdo Ávora', img: 'assets/img/autores/marina.jpg' },
    rafael: { name: 'Rafael Prado', role: 'Farmacêutico · Saúde do homem e performance', img: 'assets/img/autores/rafael.jpg' },
    helena: { name: 'Helena Duarte', role: 'Nutricionista · Vitaminas e bem-estar', img: 'assets/img/autores/helena.jpg' },
  },
  reviewer: { name: 'Dra. Beatriz Lemos', crf: 'CRF-SP 48.217', role: 'Farmacêutica responsável técnica' },
  categories: [
    { id: 'manipulacao', name: 'Manipulação sem mistério', short: 'Manipulação', desc: 'Receitas, fórmulas personalizadas e como tudo funciona.' },
    { id: 'vitaminas', name: 'Vitaminas e nutrientes', short: 'Vitaminas e nutrientes', desc: 'Vitaminas, minerais, aminoácidos e probióticos.' },
    { id: 'bem-estar', name: 'Bem-estar e rotina', short: 'Bem-estar', desc: 'Sono, energia, foco e saúde intestinal.' },
    { id: 'pele', name: 'Pele, cabelos e unhas', short: 'Pele, cabelos e unhas', desc: 'Dermocosméticos, formas tópicas e cuidados.' },
    { id: 'mulher', name: 'Saúde da mulher', short: 'Saúde da mulher', desc: 'Conteúdos para diferentes fases da vida feminina.' },
    { id: 'homem', name: 'Saúde do homem', short: 'Saúde do homem', desc: 'Rotina, cabelos, pele e acompanhamento.' },
    { id: 'performance', name: 'Performance e recuperação', short: 'Performance', desc: 'Treino, creatina e nutrição esportiva.' },
    { id: 'qualidade', name: 'Qualidade e segurança', short: 'Qualidade e segurança', desc: 'Insumos, conservação e boas práticas.' },
  ],
  sources: {
    rdc67: 'Anvisa — RDC nº 67/2007: Boas Práticas de Manipulação de Preparações Magistrais e Oficinais para Uso Humano em Farmácias',
    rdc44: 'Anvisa — RDC nº 44/2009: Boas Práticas Farmacêuticas para o controle sanitário do funcionamento, da dispensação e da comercialização de produtos',
    lei13021: 'Lei nº 13.021/2014: exercício e fiscalização das atividades farmacêuticas',
    p344: 'Ministério da Saúde — Portaria SVS/MS nº 344/1998: substâncias e medicamentos sujeitos a controle especial',
    rdc243: 'Anvisa — RDC nº 243/2018: requisitos sanitários dos suplementos alimentares',
    lgpd: 'Lei nº 13.709/2018 (LGPD): tratamento de dados pessoais sensíveis',
    anvisa: 'Anvisa — orientações ao cidadão sobre medicamentos manipulados',
  },
};

AVORA.POSTS = [
  /* ---------------- PÁGINA 1 (os 15 primeiros) ---------------- */
  {
    slug: 'o-que-e-uma-farmacia-de-manipulacao', cat: 'manipulacao', type: 'Guia completo', featured: true,
    title: 'O que é uma farmácia de manipulação?',
    summary: 'Conheça as etapas entre o recebimento da receita, a análise farmacêutica, o preparo e a entrega da fórmula.',
    img: 'assets/img/blog/v-balanca.jpg', date: '2026-11-24', updated: '2026-11-28', read: 6, views: 4820,
    tags: ['Receita digital', 'Cápsulas', 'Perguntas frequentes'],
    quick: 'É a farmácia que prepara medicamentos e produtos sob medida, a partir de uma prescrição ou de uma fórmula padronizada, seguindo boas práticas definidas pela Anvisa e com conferência farmacêutica em cada etapa.',
    sections: [
      { h: 'O que a farmácia de manipulação faz?', p: ['Em vez de vender apenas produtos prontos, ela prepara a fórmula para uma pessoa específica: com a concentração, a forma (cápsula, sachê, creme) e a quantidade indicadas na prescrição.', 'Esse preparo acontece em laboratório próprio, com insumos controlados e registros de cada etapa.'] },
      { h: 'Quais são as etapas do pedido?', list: ['Recebimento da receita ou da solicitação', 'Análise farmacêutica da prescrição', 'Orçamento e aprovação', 'Preparo em laboratório', 'Conferência final e rotulagem', 'Entrega ou retirada'] },
      { h: 'Quem é responsável pela fórmula?', p: ['Toda farmácia de manipulação tem um farmacêutico responsável técnico. É ele quem avalia a prescrição, define o processo de preparo e responde pela qualidade do que é entregue.'] },
      { h: 'Quando faz sentido escolher a manipulação?', p: ['Quando é preciso uma dose, uma combinação ou uma forma que não existe pronta, ou quando o profissional que acompanha você indica uma fórmula personalizada. A decisão é sempre conversada com quem prescreveu.'] },
    ],
    faq: [
      ['Farmácia de manipulação é regulamentada?', 'Sim. O funcionamento segue normas sanitárias da Anvisa, como a RDC nº 67/2007, que trata das Boas Práticas de Manipulação.'],
      ['Toda fórmula precisa de receita?', 'Depende da composição. Medicamentos exigem prescrição; alguns produtos seguem regras diferentes. O farmacêutico orienta em cada caso.'],
      ['Posso falar com o farmacêutico antes de enviar a receita?', 'Sim. A equipe pode esclarecer dúvidas sobre documentos, apresentação e próximos passos.'],
    ],
    refs: ['rdc67', 'lei13021', 'anvisa'],
  },
  {
    slug: 'medicamento-manipulado-precisa-de-receita', cat: 'manipulacao', type: 'Perguntas frequentes', featured: true,
    title: 'Medicamento manipulado precisa de receita?',
    summary: 'Algumas fórmulas exigem prescrição e outras seguem regras diferentes. Entenda a avaliação farmacêutica e os próximos passos.',
    img: 'assets/img/blog/p-mao-capsula.jpg', date: '2026-11-20', updated: '2026-11-27', read: 5, views: 5210,
    tags: ['Receita digital', 'Perguntas frequentes'],
    quick: 'A necessidade de receita depende da composição, da finalidade e das regras aplicáveis à fórmula. O farmacêutico avalia cada solicitação antes do preparo e da dispensação.',
    sections: [
      { h: 'Quando uma receita é necessária?', p: ['Medicamentos manipulados são preparados a partir de uma prescrição de profissional habilitado. Substâncias sujeitas a controle especial seguem exigências adicionais, como receituário específico.'] },
      { h: 'O que o farmacêutico verifica?', list: ['Identificação do paciente e do prescritor', 'Data, assinatura e legibilidade', 'Composição, concentração e forma farmacêutica', 'Compatibilidade entre os componentes', 'Regras específicas da substância'] },
      { h: 'Receita digital é aceita?', p: ['Prescrições eletrônicas com assinatura digital válida podem ser aceitas, conforme as regras para cada tipo de medicamento. Envie o arquivo original sempre que possível.'] },
      { h: 'Quais cuidados devo ter?', p: ['Envie o documento inteiro, sem cortes, e confira se data e assinatura estão visíveis. Em caso de dúvida, fale com a equipe antes de enviar.'] },
    ],
    faq: [
      ['Posso pedir uma fórmula sem receita?', 'Alguns produtos não exigem prescrição. Para medicamentos, a receita é necessária e passa pela avaliação farmacêutica.'],
      ['A receita tem prazo de validade?', 'Sim, e ele varia conforme o tipo de medicamento e de receituário. O farmacêutico confirma na análise.'],
      ['Meus dados ficam protegidos?', 'Receitas contêm dados de saúde e são tratadas como dados sensíveis, com acesso restrito e finalidade definida.'],
    ],
    refs: ['p344', 'rdc67', 'lgpd'],
  },
  {
    slug: 'medicamento-manipulado-e-seguro', cat: 'qualidade', type: 'Guia completo', featured: true,
    title: 'Medicamento manipulado é seguro?',
    summary: 'Veja quais controles garantem a qualidade de uma fórmula, da escolha dos insumos à conferência final antes da entrega.',
    img: 'assets/img/blog/v-frasco-luva.jpg', date: '2026-11-17', updated: '2026-11-25', read: 6, views: 3990,
    tags: ['Cuidados', 'Conservação'],
    quick: 'Quando preparado por uma farmácia regularizada, que segue as Boas Práticas de Manipulação e tem farmacêutico responsável, o medicamento manipulado passa por controles em todas as etapas.',
    sections: [
      { h: 'O que garante a qualidade de uma fórmula?', p: ['Insumos de fornecedores qualificados, laboratório com ambiente controlado, equipamentos calibrados e registros que permitem rastrear cada lote.'] },
      { h: 'Quais conferências acontecem?', list: ['Análise da prescrição', 'Conferência dos insumos e cálculos', 'Inspeção do produto preparado', 'Conferência do rótulo antes da entrega'] },
      { h: 'Como identificar uma farmácia regularizada?', p: ['Ela deve exibir dados como licença sanitária, Autorização de Funcionamento (AFE) e o nome do farmacêutico responsável técnico com seu CRF.'] },
      { h: 'Qual é o meu papel na segurança?', p: ['Seguir a orientação de uso, conservar a fórmula corretamente e procurar o farmacêutico se notar qualquer alteração de cor, cheiro ou aparência.'] },
    ],
    faq: [
      ['Manipulado é menos seguro que industrializado?', 'Não necessariamente. Os dois seguem normas sanitárias próprias; o que importa é a regularidade e os controles de quem prepara.'],
      ['Como sei quem preparou minha fórmula?', 'O rótulo traz a identificação da farmácia e do farmacêutico responsável.'],
      ['O que fazer se a fórmula parecer diferente?', 'Não use e entre em contato com a farmácia informando o número do pedido.'],
    ],
    refs: ['rdc67', 'lei13021'],
  },
  {
    slug: 'manipulado-ou-industrializado', cat: 'manipulacao', type: 'Guia completo',
    title: 'Medicamento manipulado ou industrializado: qual é a diferença?',
    summary: 'Entenda o que muda entre o produto pronto da prateleira e a fórmula preparada sob medida para você.',
    img: 'assets/img/blog/p-capsulas-comparacao.jpg', date: '2026-11-14', updated: '2026-11-14', read: 5, views: 3120,
    tags: ['Cápsulas', 'Perguntas frequentes'],
    quick: 'O industrializado é produzido em larga escala, em doses padronizadas. O manipulado é preparado individualmente, conforme a prescrição, com a dose e a forma definidas para uma pessoa.',
    sections: [
      { h: 'O que muda na produção?', p: ['A indústria fabrica lotes grandes e idênticos. A farmácia de manipulação prepara pequenas quantidades, a partir de cada prescrição.'] },
      { h: 'Quando o manipulado é indicado?', list: ['Doses que não existem no mercado', 'Combinação de componentes em uma única fórmula', 'Formas mais práticas para a rotina', 'Ajustes por restrições, como excipientes específicos'] },
      { h: 'E quando o industrializado é a melhor escolha?', p: ['Quando há um produto pronto que atende exatamente à indicação. Quem decide é o profissional que acompanha você.'] },
    ],
    faq: [
      ['Posso trocar um industrializado por manipulado por conta própria?', 'Não. Qualquer troca deve ser avaliada pelo prescritor.'],
      ['O manipulado sempre custa menos?', 'Não há regra. O preço depende da composição, da forma e da quantidade.'],
      ['Os dois têm validade?', 'Sim. No manipulado, a validade é definida pela farmácia e informada no rótulo.'],
    ],
    refs: ['rdc67', 'anvisa'],
  },
  {
    slug: 'quanto-tempo-leva-para-ficar-pronto', cat: 'manipulacao', type: 'Perguntas frequentes',
    title: 'Quanto tempo leva para uma fórmula manipulada ficar pronta?',
    summary: 'O prazo depende da fórmula, da análise farmacêutica e da entrega. Veja o que influencia cada etapa.',
    img: 'assets/img/blog/v-ampulheta.jpg', date: '2026-11-11', updated: '2026-11-21', read: 4, views: 4410,
    tags: ['Perguntas frequentes'],
    quick: 'O prazo varia conforme a composição, a disponibilidade dos insumos, a análise da receita e o método de entrega. A previsão é informada junto ao orçamento.',
    sections: [
      { h: 'O que influencia o prazo?', list: ['Complexidade da fórmula e da forma farmacêutica', 'Disponibilidade dos insumos', 'Tempo de análise e aprovação do orçamento', 'Região e modalidade de entrega'] },
      { h: 'Como acompanhar o pedido?', p: ['Depois da confirmação, o status fica disponível na sua conta e nos canais de atendimento: recebido, em análise, em preparo, em conferência e em trânsito.'] },
      { h: 'Dá para agilizar?', p: ['Enviar a receita completa e legível e responder rápido às mensagens da equipe são os passos que mais ajudam.'] },
    ],
    faq: [
      ['O prazo começa quando envio a receita?', 'O preparo começa após a análise farmacêutica e a sua aprovação do orçamento.'],
      ['Recebo aviso quando sair para entrega?', 'Sim, pelo canal de contato escolhido.'],
      ['Posso retirar na farmácia?', 'Quando a opção estiver disponível, ela aparece na etapa de entrega.'],
    ],
    refs: ['rdc67', 'rdc44'],
  },
  {
    slug: 'validade-do-medicamento-manipulado', cat: 'qualidade', type: 'Perguntas frequentes',
    title: 'Qual é a validade de um medicamento manipulado?',
    summary: 'A validade é definida para cada fórmula e vem no rótulo. Saiba por que ela muda e o que observar.',
    img: 'assets/img/blog/v-flash-azul.jpg', date: '2026-11-08', updated: '2026-11-19', read: 4, views: 3760,
    tags: ['Conservação', 'Cuidados'],
    quick: 'A validade é definida pela farmácia para cada preparação, considerando a composição, a forma farmacêutica e a embalagem. Ela aparece no rótulo e vale para a fórmula conservada corretamente.',
    sections: [
      { h: 'Por que cada fórmula tem uma validade?', p: ['Componentes diferentes têm estabilidades diferentes. Uma solução, um creme e uma cápsula reagem de formas distintas ao tempo, à luz e à umidade.'] },
      { h: 'O que pode reduzir a validade?', list: ['Calor e luz direta', 'Umidade, como no banheiro', 'Embalagem mal fechada', 'Contato com dedos ou utensílios úmidos'] },
      { h: 'Posso usar depois do prazo?', p: ['Não. Depois da data indicada, a fórmula não deve ser usada. Fale com a farmácia para orientar o descarte e, se for o caso, um novo pedido.'] },
    ],
    faq: [
      ['A validade muda depois de aberto?', 'Algumas fórmulas têm orientação específica após aberto. Ela vem no rótulo ou na orientação de uso.'],
      ['Onde encontro a validade?', 'No rótulo da embalagem, junto aos dados da fórmula.'],
      ['Como descartar uma fórmula vencida?', 'Procure pontos de coleta de medicamentos e não descarte no lixo comum ou no esgoto.'],
    ],
    refs: ['rdc67'],
  },
  {
    slug: 'como-conservar-medicamentos-manipulados', cat: 'qualidade', type: 'Guia completo',
    title: 'Como conservar medicamentos manipulados?',
    summary: 'Lugar, temperatura e embalagem certos ajudam a fórmula a manter a qualidade até o fim do uso.',
    img: 'assets/img/blog/v-terracota.jpg', date: '2026-11-05', updated: '2026-11-16', read: 5, views: 4050,
    tags: ['Conservação', 'Cuidados'],
    quick: 'Mantenha a fórmula na embalagem original, bem fechada, em local seco, fresco e longe da luz, e siga qualquer orientação específica do rótulo, como refrigeração.',
    sections: [
      { h: 'Onde guardar?', p: ['Um armário longe do fogão, da janela e do banheiro costuma ser a melhor escolha. Evite o carro e lugares que esquentam ao longo do dia.'] },
      { h: 'Precisa de geladeira?', p: ['Só quando o rótulo indicar. Nesses casos, prefira a parte interna da geladeira, não a porta, onde a temperatura varia mais.'] },
      { h: 'Cuidados no dia a dia', list: ['Feche bem a embalagem após cada uso', 'Use dosadores limpos e secos', 'Não transfira para outros frascos', 'Mantenha fora do alcance de crianças'] },
      { h: 'Como levar em viagens?', p: ['Leve na embalagem original, com a receita ou o comprovante, e proteja do calor. Em voos, prefira a bagagem de mão.'] },
    ],
    faq: [
      ['Posso guardar no banheiro?', 'Não é recomendado, por causa do calor e da umidade.'],
      ['A cápsula mudou de cor. E agora?', 'Não use e entre em contato com a farmácia.'],
      ['Posso separar as doses da semana em um porta-comprimidos?', 'Pergunte ao farmacêutico: algumas fórmulas são sensíveis à umidade e à luz.'],
    ],
    refs: ['rdc67', 'anvisa'],
  },
  {
    slug: 'posso-repetir-uma-formula-anterior', cat: 'manipulacao', type: 'Perguntas frequentes',
    title: 'Posso repetir uma fórmula manipulada anterior?',
    summary: 'A repetição depende da validade da receita, das regras da fórmula e de uma nova conferência farmacêutica.',
    img: 'assets/img/blog/v-pb-frascos.jpg', date: '2026-11-02', updated: '2026-11-12', read: 4, views: 3330,
    tags: ['Receita digital', 'Perguntas frequentes'],
    quick: 'Em muitos casos é possível, desde que a receita ainda esteja válida para repetição e a fórmula passe por nova conferência farmacêutica.',
    sections: [
      { h: 'Quando a repetição é possível?', p: ['Quando a prescrição permite e ainda está dentro do prazo. Algumas substâncias exigem nova receita a cada pedido.'] },
      { h: 'Quando uma nova receita é necessária?', list: ['Receita vencida', 'Substâncias sujeitas a controle especial', 'Mudança de dose ou de composição', 'Orientação do prescritor'] },
      { h: 'Como pedir a repetição?', p: ['Pelo histórico de pedidos na sua conta ou pelo atendimento. A equipe confere a receita antes de preparar.'] },
    ],
    faq: [
      ['Preciso enviar a receita de novo?', 'Se ela já estiver no seu histórico e válida, nem sempre. A equipe avisa se for preciso.'],
      ['Posso mudar a apresentação na repetição?', 'Mudanças de forma ou dose precisam ser avaliadas e, em geral, autorizadas pelo prescritor.'],
    ],
    refs: ['p344', 'rdc67'],
  },
  {
    slug: 'capsula-sache-ou-solucao-oral', cat: 'manipulacao', type: 'Guia completo',
    title: 'Cápsula, sachê ou solução oral: qual é a diferença?',
    summary: 'Cada forma farmacêutica tem vantagens para a rotina. Veja como elas se diferenciam e quem decide.',
    img: 'assets/img/blog/p-formas.jpg', date: '2026-10-30', updated: '2026-11-10', read: 5, views: 3580,
    tags: ['Cápsulas', 'Sachês', 'Soluções orais'],
    quick: 'São formas diferentes de apresentar a mesma fórmula. A escolha considera a composição, a dose, a facilidade de uso e a orientação de quem prescreve.',
    sections: [
      { h: 'Cápsulas', p: ['Práticas para levar e fáceis de dosar. Indicadas quando a quantidade de cada componente cabe em poucas unidades por dia.'] },
      { h: 'Sachês', p: ['Doses individuais em pó, dissolvidas em água. Úteis quando a quantidade é maior ou para quem prefere não engolir cápsulas.'] },
      { h: 'Soluções orais', p: ['Líquidas, permitem ajustar a dose com precisão e facilitam o uso por quem tem dificuldade de engolir.'] },
      { h: 'Quem define a forma?', p: ['O prescritor indica, e o farmacêutico avalia se a composição é compatível com a forma escolhida.'] },
    ],
    faq: [
      ['Posso abrir a cápsula e misturar na comida?', 'Só com orientação do farmacêutico: algumas cápsulas protegem o conteúdo.'],
      ['Sachê e pó são a mesma coisa?', 'O sachê é o pó dividido em doses individuais.'],
      ['A forma muda a validade?', 'Pode mudar. Cada forma tem a sua estabilidade.'],
    ],
    refs: ['rdc67'],
  },
  {
    slug: 'como-escolher-uma-farmacia-de-manipulacao', cat: 'qualidade', type: 'Guia completo',
    title: 'Como escolher uma farmácia de manipulação confiável?',
    summary: 'Documentos, atendimento e transparência: o que observar antes de enviar a sua receita.',
    img: 'assets/img/blog/v-porta.jpg', date: '2026-10-27', updated: '2026-11-08', read: 5, views: 2870,
    tags: ['Cuidados', 'Perguntas frequentes'],
    quick: 'Prefira farmácias que exibem licença sanitária, AFE e o farmacêutico responsável com CRF, que explicam as etapas com clareza e que tratam seus dados com cuidado.',
    sections: [
      { h: 'O que verificar no site e na loja?', list: ['Razão social e CNPJ', 'Licença sanitária e AFE', 'Nome e CRF do farmacêutico responsável', 'Canal para falar com o farmacêutico'] },
      { h: 'Como deve ser o atendimento?', p: ['Claro sobre prazos, orçamento e documentos, sem promessas de resultado e sem pressão para comprar.'] },
      { h: 'E a privacidade?', p: ['Receitas contêm dados de saúde. A farmácia deve explicar como usa essas informações e para quê.'] },
    ],
    faq: [
      ['O que é AFE?', 'Autorização de Funcionamento de Empresa, concedida pela Anvisa.'],
      ['Posso pedir para ver o laboratório?', 'Muitas farmácias mostram seus processos. Pergunte à equipe.'],
    ],
    refs: ['rdc44', 'rdc67', 'lgpd'],
  },
  {
    slug: 'como-funciona-o-controle-de-qualidade', cat: 'qualidade', type: 'Por dentro da Ávora',
    title: 'Como funciona o controle de qualidade na manipulação?',
    summary: 'Da chegada dos insumos à conferência final: os controles que acontecem por trás de cada pedido.',
    img: 'assets/img/blog/p-qualidade.jpg', date: '2026-10-24', updated: '2026-11-06', read: 6, views: 2410,
    tags: ['Conservação', 'Cuidados'],
    quick: 'É o conjunto de verificações feitas nos insumos, nos equipamentos, no preparo e no produto final, com registros que permitem rastrear cada fórmula.',
    sections: [
      { h: 'Controle dos insumos', p: ['Cada matéria-prima chega com laudo do fornecedor e é conferida antes de ser liberada para uso.'] },
      { h: 'Equipamentos calibrados', p: ['Balanças e instrumentos passam por calibração periódica, para que cada pesagem seja precisa.'] },
      { h: 'Conferência e rastreabilidade', list: ['Registro de lotes e quantidades usadas', 'Conferência dos cálculos', 'Inspeção do produto preparado', 'Conferência do rótulo antes da entrega'] },
    ],
    faq: [
      ['O que é rastreabilidade?', 'A possibilidade de saber quais insumos, lotes e etapas compõem cada fórmula.'],
      ['Quem faz a conferência final?', 'A equipe técnica, sob responsabilidade do farmacêutico.'],
    ],
    refs: ['rdc67'],
  },
  {
    slug: 'o-que-e-formula-personalizada', cat: 'manipulacao', type: 'Glossário',
    title: 'O que significa fórmula personalizada?',
    summary: 'Uma fórmula feita para uma pessoa, com dose, forma e quantidade definidas a partir da prescrição.',
    img: 'assets/img/blog/v-macro-capsula.jpg', date: '2026-10-21', updated: '2026-10-30', read: 4, views: 2960,
    tags: ['Cápsulas', 'Sachês'],
    quick: 'É a preparação feita sob medida para um paciente, a partir da prescrição, com composição, concentração e forma farmacêutica definidas individualmente.',
    sections: [
      { h: 'O que pode ser personalizado?', list: ['Concentração de cada componente', 'Combinação em uma única fórmula', 'Forma: cápsula, sachê, creme, solução', 'Quantidade por embalagem'] },
      { h: 'Personalizado significa sem receita?', p: ['Não. A personalização parte da prescrição e passa pela avaliação do farmacêutico.'] },
      { h: 'Por que o rótulo leva o meu nome?', p: ['Porque a fórmula foi preparada para você e não deve ser usada por outra pessoa.'] },
    ],
    faq: [
      ['Posso dividir a minha fórmula com alguém?', 'Não. Ela foi definida para o seu caso.'],
      ['Posso pedir uma mudança na fórmula?', 'Mudanças precisam ser avaliadas pelo prescritor.'],
    ],
    refs: ['rdc67'],
  },
  {
    slug: 'receita-digital-e-aceita', cat: 'manipulacao', type: 'Perguntas frequentes',
    title: 'Receita digital é aceita em farmácia de manipulação?',
    summary: 'Entenda quando a prescrição eletrônica pode ser usada e como enviar o arquivo corretamente.',
    img: 'assets/img/blog/v-celular-noite.jpg', date: '2026-10-18', updated: '2026-10-28', read: 4, views: 3240,
    tags: ['Receita digital'],
    quick: 'Receitas eletrônicas com assinatura digital válida podem ser aceitas, respeitando as regras de cada tipo de medicamento. O farmacêutico confere a validade antes do preparo.',
    sections: [
      { h: 'O que torna uma receita digital válida?', p: ['A assinatura eletrônica do prescritor, feita com certificado digital, e as informações completas do paciente e da prescrição.'] },
      { h: 'Como enviar?', list: ['Envie o arquivo original (PDF), não uma foto da tela', 'Confira se o documento está completo', 'Informe um contato para retorno'] },
      { h: 'Há exceções?', p: ['Algumas substâncias controladas seguem regras próprias de receituário. A equipe orienta quando for o caso.'] },
    ],
    faq: [
      ['Print da receita serve?', 'Prefira o PDF original, que preserva a assinatura digital.'],
      ['E se a receita for em papel?', 'Envie uma imagem nítida e completa; em alguns casos, o original pode ser solicitado.'],
    ],
    refs: ['p344', 'anvisa', 'lgpd'],
  },
  {
    slug: 'como-ler-o-rotulo-do-manipulado', cat: 'manipulacao', type: 'Guia completo',
    title: 'Como ler o rótulo de um medicamento manipulado?',
    summary: 'Nome, composição, validade e farmacêutico responsável: o que cada informação do rótulo significa.',
    img: 'assets/img/blog/v-rotulo.jpg', date: '2026-10-15', updated: '2026-10-25', read: 4, views: 2180,
    tags: ['Cuidados', 'Conservação'],
    quick: 'O rótulo identifica para quem a fórmula foi preparada, o que ela contém, como usar, até quando usar e quem é o responsável técnico pelo preparo.',
    sections: [
      { h: 'O que aparece no rótulo?', list: ['Nome do paciente e do prescritor', 'Composição e concentração', 'Forma farmacêutica e quantidade', 'Data de preparo e validade', 'Identificação da farmácia e do farmacêutico responsável'] },
      { h: 'Por que conferir ao receber?', p: ['Para ter certeza de que a fórmula está em seu nome e corresponde ao que foi prescrito.'] },
      { h: 'Encontrei algo diferente. E agora?', p: ['Não use e fale com a farmácia antes, informando o número do pedido.'] },
    ],
    faq: [
      ['O rótulo traz a forma de uso?', 'Sim, conforme a prescrição.'],
      ['Posso descartar a embalagem original?', 'Não. Ela protege a fórmula e guarda as informações de uso.'],
    ],
    refs: ['rdc67'],
  },
  {
    slug: 'como-enviar-uma-receita-para-manipulacao', cat: 'manipulacao', type: 'Guia completo',
    title: 'Como enviar uma receita para manipulação?',
    summary: 'Passo a passo para enviar a receita pelo site ou WhatsApp e acompanhar a análise até a entrega.',
    img: 'assets/img/blog/v-foto-receita.jpg', date: '2026-10-12', updated: '2026-10-22', read: 3, views: 3870,
    tags: ['Receita digital', 'Perguntas frequentes'],
    quick: 'Envie uma imagem nítida ou o PDF da receita pelo formulário seguro do site ou pelo WhatsApp. A equipe farmacêutica analisa, prepara o orçamento e entra em contato.',
    sections: [
      { h: 'Passo a passo', list: ['Informe nome, telefone e e-mail', 'Anexe a receita (PDF, JPG ou PNG)', 'Escolha retirada ou entrega', 'Revise os dados e envie'] },
      { h: 'Como fotografar a receita?', p: ['Com boa luz, sem reflexos e com o documento inteiro visível. Não corte assinatura, data ou dados do prescritor.'] },
      { h: 'O que acontece depois?', p: ['Você recebe um protocolo. A equipe confere a receita, prepara o orçamento e só começa o preparo depois da sua aprovação.'] },
    ],
    faq: [
      ['Posso enviar frente e verso?', 'Sim. Anexe as duas imagens.'],
      ['Quanto tempo leva a análise?', 'A previsão é informada no protocolo e pode variar conforme a fórmula.'],
    ],
    refs: ['lgpd', 'rdc67'],
  },

  /* ---------------- PÁGINA 2 ---------------- */
  {
    slug: 'vitaminas-e-minerais-diferenca', cat: 'vitaminas', type: 'Glossário',
    title: 'Qual é a diferença entre vitaminas e minerais?',
    summary: 'Os dois são micronutrientes, mas têm origens e funções diferentes no organismo.',
    img: 'assets/img/blog/p-agua-minerais.jpg', date: '2026-10-09', updated: '2026-10-09', read: 4, views: 1980,
    tags: ['Vitaminas', 'Minerais'],
    quick: 'Vitaminas são compostos orgânicos e minerais são elementos inorgânicos. Os dois participam de funções do organismo, e a necessidade de cada um deve ser avaliada individualmente.',
    sections: [
      { h: 'O que são vitaminas?', p: ['Compostos orgânicos, divididos em lipossolúveis (A, D, E, K) e hidrossolúveis (complexo B e C).'] },
      { h: 'O que são minerais?', p: ['Elementos como cálcio, magnésio, ferro e zinco, obtidos principalmente pela alimentação.'] },
      { h: 'Preciso suplementar?', p: ['Somente com avaliação de um profissional. Doses e combinações devem ser individualizadas.'] },
    ],
    faq: [
      ['Posso tomar vitaminas e minerais juntos?', 'Algumas combinações interferem na absorção. Pergunte ao profissional que acompanha você.'],
      ['Alimentação basta?', 'Em muitos casos, sim. A suplementação depende de avaliação individual.'],
    ],
    refs: ['rdc243'],
  },
  {
    slug: 'probioticos-e-prebioticos', cat: 'vitaminas', type: 'Glossário',
    title: 'Probióticos e prebióticos: qual é a diferença?',
    summary: 'Nomes parecidos, papéis diferentes. Entenda cada conceito e os cuidados com a conservação.',
    img: 'assets/img/blog/p-ingredientes.jpg', date: '2026-10-06', updated: '2026-10-06', read: 4, views: 1740,
    tags: ['Probióticos', 'Saúde intestinal', 'Conservação'],
    quick: 'Probióticos são microrganismos vivos; prebióticos são fibras que servem de alimento para eles. O uso de suplementos deve ser orientado por um profissional.',
    sections: [
      { h: 'O que são probióticos?', p: ['Microrganismos vivos presentes em alguns alimentos fermentados e suplementos.'] },
      { h: 'O que são prebióticos?', p: ['Fibras alimentares que não são digeridas e servem de alimento para a microbiota.'] },
      { h: 'Como conservar probióticos?', p: ['Siga o rótulo: alguns exigem refrigeração e todos devem ficar longe do calor e da umidade.'] },
    ],
    faq: [
      ['Probiótico precisa de geladeira?', 'Depende da formulação. O rótulo indica.'],
      ['Posso tomar com outros suplementos?', 'Pergunte ao profissional que acompanha você.'],
    ],
    refs: ['rdc243'],
  },
  {
    slug: 'o-que-e-higiene-do-sono', cat: 'bem-estar', type: 'Guia completo',
    title: 'O que é higiene do sono?',
    summary: 'Hábitos simples de rotina que ajudam a preparar o corpo para descansar melhor.',
    img: 'assets/img/blog/p-calma.jpg', date: '2026-10-03', updated: '2026-10-03', read: 5, views: 2650,
    tags: ['Sono', 'Energia'],
    quick: 'É o conjunto de hábitos e condições do ambiente que favorecem o sono, como horários regulares, luz baixa à noite e menos telas antes de deitar.',
    sections: [
      { h: 'Hábitos que ajudam', list: ['Dormir e acordar em horários parecidos', 'Diminuir as luzes e as telas à noite', 'Evitar refeições pesadas perto de deitar', 'Manter o quarto escuro e silencioso'] },
      { h: 'E a suplementação?', p: ['Antes de começar qualquer suplemento para o sono, converse com um profissional. Ele avalia se faz sentido para o seu caso.'] },
      { h: 'Quando procurar ajuda?', p: ['Se as dificuldades para dormir forem frequentes ou afetarem o dia a dia, procure avaliação profissional.'] },
    ],
    faq: [
      ['Cochilos atrapalham?', 'Cochilos longos ou no fim da tarde podem atrapalhar o sono da noite.'],
      ['Exercício à noite prejudica?', 'Varia de pessoa para pessoa. Observe como o seu corpo responde.'],
    ],
    refs: ['anvisa'],
  },
  {
    slug: 'como-organizar-horarios-dos-suplementos', cat: 'bem-estar', type: 'Guia completo',
    title: 'Como organizar os horários dos suplementos?',
    summary: 'Dicas práticas para encaixar a fórmula na rotina e não esquecer nenhuma dose.',
    img: 'assets/img/blog/v-persiana.jpg', date: '2026-09-30', updated: '2026-09-30', read: 4, views: 1890,
    tags: ['Energia', 'Cápsulas'],
    quick: 'Siga o horário indicado na prescrição e associe a dose a um hábito fixo do dia, como o café da manhã. Lembretes ajudam a manter a constância.',
    sections: [
      { h: 'Comece pela prescrição', p: ['Alguns componentes têm orientação de horário, com ou sem alimento. Ela vem no rótulo ou na orientação de uso.'] },
      { h: 'Crie gatilhos na rotina', list: ['Deixe a fórmula perto de onde você faz uma refeição fixa', 'Use alarmes no celular', 'Anote as doses da semana'] },
      { h: 'Esqueci uma dose. E agora?', p: ['Não dobre a dose seguinte sem orientação. Pergunte ao farmacêutico como proceder.'] },
    ],
    faq: [
      ['Posso tomar tudo de uma vez?', 'Só se a prescrição indicar. Algumas combinações interferem entre si.'],
      ['Faz diferença tomar em jejum?', 'Para alguns componentes, sim. Siga a orientação do rótulo.'],
    ],
    refs: ['rdc243'],
  },
  {
    slug: 'creme-gel-ou-serum', cat: 'pele', type: 'Guia completo',
    title: 'Creme, gel ou sérum: qual é a diferença?',
    summary: 'O veículo da fórmula muda a textura, a absorção e a sensação na pele. Entenda cada um.',
    img: 'assets/img/blog/p-texturas.jpg', date: '2026-09-27', updated: '2026-09-27', read: 4, views: 2320,
    tags: ['Pele', 'Uso tópico'],
    quick: 'São veículos diferentes para levar os ativos à pele. A escolha considera o tipo de pele, a região de aplicação e a orientação de quem prescreve.',
    sections: [
      { h: 'Creme', p: ['Mais encorpado, costuma oferecer sensação de conforto e é usado em peles mais secas ou no corpo.'] },
      { h: 'Gel', p: ['Leve e de rápida absorção, com sensação refrescante, comum em peles mistas ou oleosas.'] },
      { h: 'Sérum', p: ['Fluido e concentrado, aplicado em pequena quantidade antes de outros produtos da rotina.'] },
    ],
    faq: [
      ['Posso combinar sérum e creme?', 'Em geral, sim, mas confirme a ordem e a compatibilidade com o profissional.'],
      ['Por que algumas embalagens são airless?', 'Para proteger a fórmula do contato com o ar.'],
    ],
    refs: ['rdc67'],
  },
  {
    slug: 'como-usar-um-tonico-capilar', cat: 'homem', type: 'Guia completo',
    title: 'Como usar corretamente um tônico capilar?',
    summary: 'Aplicação, frequência e cuidados para usar a fórmula do jeito que foi prescrita.',
    img: 'assets/img/blog/u-cabelo.jpg', date: '2026-09-24', updated: '2026-09-24', read: 4, views: 2070,
    tags: ['Cabelos', 'Uso tópico'],
    quick: 'Aplique a quantidade indicada diretamente no couro cabeludo, na frequência prescrita, e mantenha a constância. Mudanças de rotina devem ser combinadas com quem acompanha você.',
    sections: [
      { h: 'Como aplicar', list: ['Couro cabeludo limpo e seco, salvo outra orientação', 'Afaste os fios e borrife na raiz', 'Espalhe com as pontas dos dedos', 'Lave as mãos depois'] },
      { h: 'Cuidados', p: ['Evite contato com os olhos e não aplique sobre feridas. Se notar irritação, suspenda e procure orientação.'] },
      { h: 'Por que acompanhamento?', p: ['A avaliação profissional ajuda a definir a fórmula e a observar a resposta ao longo do tempo.'] },
    ],
    faq: [
      ['Posso usar mais vezes para ver resultado antes?', 'Não. Siga a frequência prescrita.'],
      ['Preciso lavar o cabelo depois?', 'Depende da fórmula. Siga a orientação do rótulo.'],
    ],
    refs: ['rdc67'],
  },
  {
    slug: 'necessidades-nas-fases-da-vida', cat: 'mulher', type: 'Guia completo',
    title: 'Como as necessidades podem mudar nas fases da vida da mulher?',
    summary: 'Cada fase tem particularidades. Veja por que a avaliação individual é o ponto de partida.',
    img: 'assets/img/blog/p-mulher-fases.jpg', date: '2026-09-21', updated: '2026-09-21', read: 5, views: 1810,
    tags: ['Vitaminas', 'Minerais'],
    quick: 'Necessidades nutricionais e de cuidado podem mudar ao longo da vida. A avaliação com um profissional define se, quando e como suplementar.',
    sections: [
      { h: 'Por que as necessidades mudam?', p: ['Alterações hormonais, rotina, alimentação e momentos como gestação e menopausa influenciam o que o corpo precisa.'] },
      { h: 'Antes de suplementar', list: ['Converse com quem acompanha você', 'Leve a lista do que já usa', 'Informe uso de anticoncepcionais ou outros medicamentos'] },
      { h: 'Gestação exige atenção especial', p: ['Qualquer suplementação na gestação deve ser indicada e acompanhada por profissional.'] },
    ],
    faq: [
      ['Posso copiar a suplementação de uma amiga?', 'Não. A necessidade é individual.'],
      ['Fórmulas personalizadas podem ajudar?', 'Quando há prescrição, elas permitem combinar componentes em uma única fórmula.'],
    ],
    refs: ['rdc243'],
  },
  {
    slug: 'rotina-de-saude-masculina', cat: 'homem', type: 'Guia completo',
    title: 'Quais cuidados devem fazer parte da rotina de saúde masculina?',
    summary: 'Sono, alimentação, movimento e acompanhamento: os pilares de uma rotina mais consistente.',
    img: 'assets/img/blog/p-homem-cabelo.jpg', date: '2026-09-18', updated: '2026-09-18', read: 4, views: 1650,
    tags: ['Sono', 'Cabelos', 'Pele'],
    quick: 'Uma rotina consistente combina sono, alimentação, atividade física e consultas regulares. Suplementos e fórmulas entram quando há indicação profissional.',
    sections: [
      { h: 'Os pilares da rotina', list: ['Sono regular', 'Alimentação variada', 'Atividade física', 'Consultas e exames periódicos'] },
      { h: 'Cabelos e pele também contam', p: ['Mudanças nos fios ou na pele merecem avaliação antes de qualquer produto.'] },
      { h: 'Por que não copiar a rotina de outra pessoa?', p: ['O que funciona para alguém pode não ser indicado para você. A avaliação é individual.'] },
    ],
    faq: [
      ['Suplemento substitui alimentação?', 'Não. Ele complementa quando há indicação.'],
      ['Com que frequência fazer check-up?', 'O profissional que acompanha você define a periodicidade.'],
    ],
    refs: ['rdc243'],
  },
  {
    slug: 'o-que-e-creatina', cat: 'performance', type: 'Ingredientes',
    title: 'O que é creatina e como ela funciona?',
    summary: 'Um dos suplementos mais estudados do esporte. Entenda o que é e por que a orientação importa.',
    img: 'assets/img/blog/p-performance.jpg', date: '2026-09-15', updated: '2026-09-15', read: 5, views: 2990,
    tags: ['Performance'],
    quick: 'A creatina é um composto produzido pelo próprio corpo e presente em alimentos. Como suplemento, o uso deve considerar objetivo, rotina e orientação profissional.',
    sections: [
      { h: 'De onde vem a creatina?', p: ['O organismo produz parte dela, e outra parte vem de alimentos de origem animal.'] },
      { h: 'Pó, cápsula ou goma?', p: ['A forma muda a praticidade, não a substância. A escolha depende da rotina e da orientação.'] },
      { h: 'Antes de começar', list: ['Converse com um profissional', 'Informe outros suplementos e medicamentos', 'Mantenha boa hidratação'] },
    ],
    faq: [
      ['Precisa tomar todos os dias?', 'A forma de uso é definida com o profissional que acompanha você.'],
      ['Creatina e proteína são a mesma coisa?', 'Não. São substâncias diferentes.'],
    ],
    refs: ['rdc243'],
  },
];

/* Hero do blog: cada destaque tem um painel de imagem à esquerda e um à direita (com o texto) */
AVORA.BLOG_HERO = [
  { post: 'o-que-e-uma-farmacia-de-manipulacao', left: 'assets/img/blog/u-patches.jpg', right: 'assets/img/blog/p-formas.jpg', posL: '50% 30%', posR: '50% 70%' },
  { post: 'medicamento-manipulado-precisa-de-receita', left: 'assets/img/blog/u-sardas.jpg', right: 'assets/img/blog/p-agua-minerais.jpg', posL: '50% 35%', posR: '50% 70%' },
  { post: 'medicamento-manipulado-e-seguro', left: 'assets/img/blog/p-cabelo.jpg', right: 'assets/img/blog/p-qualidade.jpg', posL: '50% 35%', posR: '50% 72%' },
];

/* Perguntas mais buscadas (atalhos para artigos) */
AVORA.TOP_QUESTIONS = [
  ['Medicamento manipulado precisa de receita?', 'medicamento-manipulado-precisa-de-receita'],
  ['Qual é a validade de uma fórmula manipulada?', 'validade-do-medicamento-manipulado'],
  ['Posso repetir uma fórmula antiga?', 'posso-repetir-uma-formula-anterior'],
  ['Como conservar medicamentos manipulados?', 'como-conservar-medicamentos-manipulados'],
  ['Qual é a diferença entre cápsula e sachê?', 'capsula-sache-ou-solucao-oral'],
  ['Quanto tempo leva para uma fórmula ficar pronta?', 'quanto-tempo-leva-para-ficar-pronto'],
];

AVORA.postUrl = (slug) => `artigo.html?a=${slug}`;
AVORA.findPost = (slug) => AVORA.POSTS.find((p) => p.slug === slug);
AVORA.catOf = (id) => AVORA.BLOG.categories.find((c) => c.id === id);
AVORA.fmtDate = (iso) => new Date(`${iso}T12:00:00`).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' }).replace('.', '');

/* Autor de cada artigo: usa post.author se existir; senão, pela categoria.
   Manipulação e qualidade alternam entre os três para variar. */
AVORA.authorOf = (p) => {
  const A = AVORA.BLOG.authors;
  if (p.author && A[p.author]) return A[p.author];
  const byCat = { homem: 'rafael', performance: 'rafael', vitaminas: 'helena', 'bem-estar': 'helena', pele: 'helena', mulher: 'helena' };
  if (byCat[p.cat]) return A[byCat[p.cat]];
  const i = AVORA.POSTS.indexOf(p);
  return A[['marina', 'rafael', 'helena'][Math.max(0, i) % 3]];
};
