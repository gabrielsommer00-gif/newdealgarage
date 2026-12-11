export type AuditStatus =
  | 'applied'
  | 'duplicate_omitted'
  | 'profile_reference';

export interface OfficialMediaAuditItem {
  id: string;
  filename: string;
  rawSrc: string;
  treatedSrc?: string;
  visualIdentification: string;
  observations: string;
  hasInstagramUi: boolean;
  similarityGroup?: string;
  suggestedCategory: string;
  recommendedPlacement: string;
  treatmentSummary: string;
  status: AuditStatus;
}

export const OFFICIAL_MEDIA_AUDIT: OfficialMediaAuditItem[] = [
  {
    id: 'audit-094433246',
    filename: 'IMG_20261211_094433246_c9d3cdbc.jpg',
    rawSrc: '/assets/aistudio/IMG_20261211_094433246_c9d3cdbc.jpg',
    treatedSrc: '/assets/official/hero-harley-garage.jpg',
    visualIdentification:
      'Motocicleta custom preta fosca (dianteira 3/4, farol em LED, garfo cromado, motor V-Twin e tanque fosco) posicionada no corredor laranja e preto sob a placa iluminada da New Deal Garage.',
    observations:
      'Fotografia original vertical com forte contraste e assinatura luminosa da marca ao fundo.',
    hasInstagramUi: false,
    suggestedCategory: 'Motocicletas',
    recommendedPlacement: 'Abertura principal (Hero) e Galeria',
    treatmentSummary:
      'Correção permanente de orientação EXIF, recorte panorâmico preservando farol, guidão, tanque e letreiro iluminado, e equilíbrio tonal preservando preto fosco e laranja originais.',
    status: 'applied',
  },
  {
    id: 'audit-094518389',
    filename: 'IMG_20261211_094518389_HDR_d5801451.jpg',
    rawSrc: '/assets/aistudio/IMG_20261211_094518389_HDR_d5801451.jpg',
    treatedSrc: '/assets/official/fachada-new-deal.jpg',
    visualIdentification:
      'Fachada oficial da New Deal Garage com letreiro oval "NEW DEAL Garage EST. 2017", vitrine personalizada, tambor decorativo na entrada, corredor laranja e selo Harley-Davidson.',
    observations:
      'Contém céu claro na parte superior e capacete no canto inferior da calçada na foto bruta.',
    hasInstagramUi: false,
    suggestedCategory: 'Ambiente',
    recommendedPlacement: 'A Garagem, Localização e Galeria',
    treatmentSummary:
      'Orientação corrigida, recorte horizontal 3:2 eliminando excesso de céu e o capacete no canto inferior, e ajuste suave de contraste na fachada escura.',
    status: 'applied',
  },
  {
    id: 'audit-094317380',
    filename: 'IMG_20261211_094317380_6c30114b.jpg',
    rawSrc: '/assets/aistudio/IMG_20261211_094317380_6c30114b.jpg',
    treatedSrc: '/assets/official/oficina-visao-geral.jpg',
    visualIdentification:
      'Visão ampla da oficina com piso cerâmico claro nas paredes, painel organizado de ferramentas, plataforma elevatória para motocicletas e quatro motos estacionadas.',
    observations:
      'Mesma sessão fotográfica das imagens 094334564 e 094327261, porém mostrando toda a estrutura da oficina.',
    hasInstagramUi: false,
    similarityGroup: 'Sessão Oficina',
    suggestedCategory: 'Oficina',
    recommendedPlacement: 'A Garagem (destaque principal) e Galeria',
    treatmentSummary:
      'Orientação corrigida e recorte 5:4 removendo excesso de teto branco e borda metálica inferior, destacando elevador, ferramentas e motos.',
    status: 'applied',
  },
  {
    id: 'audit-094334564',
    filename: 'IMG_20261211_094334564_937595ad.jpg',
    rawSrc: '/assets/aistudio/IMG_20261211_094334564_937595ad.jpg',
    treatedSrc: '/assets/official/moto-dyna-perfil.jpg',
    visualIdentification:
      'Perfil lateral esquerdo de motocicleta custom preta (tampa primária cromada e tanque com grafismo clássico) estacionada ao lado de uma BMW touring prata na oficina.',
    observations:
      'Enquadramento mais nivelado e limpo entre os dois ângulos semelhantes da mesma motocicleta (094334564 e 094327261).',
    hasInstagramUi: false,
    similarityGroup: 'Duplicidade controlada: Dyna preta (preferida)',
    suggestedCategory: 'Motocicletas',
    recommendedPlacement: 'Manifesto (Hero secundário) e Galeria',
    treatmentSummary:
      'Orientação corrigida, recorte horizontal equilibrado preservando roda dianteira, guidão e motor, e ajuste sutil de clareza.',
    status: 'applied',
  },
  {
    id: 'audit-094327261',
    filename: 'IMG_20261211_094327261_3bea4327.jpg',
    rawSrc: '/assets/aistudio/IMG_20261211_094327261_3bea4327.jpg',
    visualIdentification:
      'Ângulo traseiro 3/4 inclinado da mesma motocicleta custom preta vista na imagem 094334564, mostrando banco em couro, suspensão traseira cromada e velocímetro.',
    observations:
      'Ângulo semelhante ao arquivo 094334564; mantido fora da galeria pública para evitar repetição da mesma moto no mesmo local.',
    hasInstagramUi: false,
    similarityGroup: 'Duplicidade controlada: Dyna preta (alternativa)',
    suggestedCategory: 'Motocicletas',
    recommendedPlacement: 'Arquivo de revisão (substituída por 094334564)',
    treatmentSummary: 'Preservada integralmente no acervo de revisão sem duplicar na vitrine.',
    status: 'duplicate_omitted',
  },
  {
    id: 'audit-095602',
    filename: 'Screenshot_20261211-095602_7a10489a.png',
    rawSrc: '/assets/aistudio/Screenshot_20261211-095602_7a10489a.png',
    treatedSrc: '/assets/official/servico-heritage-revisao.jpg',
    visualIdentification:
      'Motocicleta bicolor vinho e branca com emblema 114 em rampa laranja de transporte exatamente em frente à fachada oficial da New Deal Garage (legenda original: revisão na oficina).',
    observations:
      'Captura de tela do Instagram com barras superior/inferior, ícone de marcação no canto inferior esquerdo e metade de outra moto na borda direita.',
    hasInstagramUi: true,
    suggestedCategory: 'Motocicletas',
    recommendedPlacement: 'Serviços (02 — Serviços para Motocicletas) e Galeria',
    treatmentSummary:
      'Remoção completa da barra de interface do Instagram, recorte lateral para eliminar baú cortado na borda direita e limpeza discreta do ícone sobre o asfalto.',
    status: 'applied',
  },
  {
    id: 'audit-095902',
    filename: 'Screenshot_20261211-095902_18904ef8.png',
    rawSrc: '/assets/aistudio/Screenshot_20261211-095902_18904ef8.png',
    treatedSrc: '/assets/official/servico-vt1100-elevador.jpg',
    visualIdentification:
      'Honda VT 1100 AC Americana 1997 preta e amarela sobre plataforma elevatória na oficina, com escapes cromados, motor V-Twin exposto e ferramentas sobre a bancada.',
    observations:
      'Captura do Instagram com barra superior, legenda inferior, selo "1/5" no canto superior direito e ícone de áudio no canto inferior direito.',
    hasInstagramUi: true,
    suggestedCategory: 'Oficina',
    recommendedPlacement: 'Serviços (03 — Manutenção e Cuidados) e Galeria',
    treatmentSummary:
      'Recorte preciso removendo toda a interface do Instagram e o ícone inferior direito sem cortar rodas ou guidão, mais limpeza discreta do selo "1/5" sobre o azulejo.',
    status: 'applied',
  },
  {
    id: 'audit-094308851',
    filename: 'IMG_20261211_094308851_595c7aee.jpg',
    rawSrc: '/assets/aistudio/IMG_20261211_094308851_595c7aee.jpg',
    treatedSrc: '/assets/official/garagem-corredor-lounge.jpg',
    visualIdentification:
      'Corredor interno em laranja e preto com mesas e cadeiras de madeira, capacetes alinhados na parede, letreiro iluminado no teto e entrada para o lounge.',
    observations:
      'Ambiente característico que conecta a entrada da garagem ao espaço de convivência.',
    hasInstagramUi: false,
    suggestedCategory: 'Ambiente',
    recommendedPlacement: 'Galeria (Ambiente)',
    treatmentSummary:
      'Orientação corrigida, enquadramento quadrado balanceado e recuperação suave de sombras preservando o laranja e o preto da garagem.',
    status: 'applied',
  },
  {
    id: 'audit-094300051',
    filename: 'IMG_20261211_094300051_a78bf7d6.jpg',
    rawSrc: '/assets/aistudio/IMG_20261211_094300051_a78bf7d6.jpg',
    treatedSrc: '/assets/official/garagem-sinuca-mural.jpg',
    visualIdentification:
      'Área de convivência interna com mesa de sinuca, parede em ripas de madeira, bandeira temática e mural "NEW DEAL Garage EST. 2017".',
    observations:
      'Primeiro plano da mesa de sinuca naturalmente mais escuro.',
    hasInstagramUi: false,
    suggestedCategory: 'Ambiente',
    recommendedPlacement: 'Galeria (Ambiente)',
    treatmentSummary:
      'Orientação corrigida, recorte 1:1 removendo excesso de piso escuro e recuperação controlada de luminosidade mantendo o clima acolhedor do lounge.',
    status: 'applied',
  },
  {
    id: 'audit-094530190',
    filename: 'IMG_20261211_094530190_31d274c4.jpg',
    rawSrc: '/assets/aistudio/IMG_20261211_094530190_31d274c4.jpg',
    treatedSrc: '/assets/official/garagem-tambor-identidade.jpg',
    visualIdentification:
      'Detalhe do tambor metálico preto com faixa laranja e pintura manual "NEW DEAL Garage EST. 2017" ao lado do portão laranja da entrada.',
    observations:
      'Leve reflexo solar no canto superior direito da fotografia original.',
    hasInstagramUi: false,
    suggestedCategory: 'Acabamento',
    recommendedPlacement: 'Galeria (Acabamento e Identidade)',
    treatmentSummary:
      'Orientação corrigida, recorte vertical justo ao tambor e ajuste de contraste para atenuar o reflexo superior.',
    status: 'applied',
  },
  {
    id: 'audit-094412110',
    filename: 'IMG_20261211_094412110_6bf1d329.jpg',
    rawSrc: '/assets/aistudio/IMG_20261211_094412110_6bf1d329.jpg',
    treatedSrc: '/assets/official/lounge-moto-bar.jpg',
    visualIdentification:
      'Motocicleta custom preta com escapes cromados exibida junto ao balcão do lounge, cercada por quadros motociclísticos e tampinha decorativa na parede laranja.',
    observations:
      'Região direita inferior originalmente escura.',
    hasInstagramUi: false,
    suggestedCategory: 'Ambiente',
    recommendedPlacement: 'Galeria (Ambiente)',
    treatmentSummary:
      'Orientação corrigida, recuperação suave de sombras e preservação das cores originais da parede e dos cromados.',
    status: 'applied',
  },
  {
    id: 'audit-094420202',
    filename: 'IMG_20261211_094420202_623c4591.jpg',
    rawSrc: '/assets/aistudio/IMG_20261211_094420202_623c4591.jpg',
    treatedSrc: '/assets/official/detalhe-parede-cultura.jpg',
    visualIdentification:
      'Parede decorada com fotografias históricas de motociclismo em preto e branco, placas Route 66 e escultura metálica de pistão sobre o balcão.',
    observations:
      'Extintor vermelho e borda de ventilador na extremidade inferior na foto bruta.',
    hasInstagramUi: false,
    suggestedCategory: 'Acabamento',
    recommendedPlacement: 'Galeria (Acabamento e Cultura)',
    treatmentSummary:
      'Orientação corrigida e recorte removendo a base inferior com extintor, valorizando os quadros e o pistão no balcão.',
    status: 'applied',
  },
  {
    id: 'audit-094240329',
    filename: 'IMG_20261211_094240329_d75cf1bb.jpg',
    rawSrc: '/assets/aistudio/IMG_20261211_094240329_d75cf1bb.jpg',
    treatedSrc: '/assets/official/detalhe-balcao-caveiras.jpg',
    visualIdentification:
      'Detalhes do balcão do bar com peças temáticas em primeiro plano e painel vermelho ao fundo repleto de placas e registros motociclísticos.',
    observations:
      'Frente do balcão escuro ocupa cerca de 20% da parte inferior na captura original.',
    hasInstagramUi: false,
    similarityGroup: 'Lounge / Bar (ângulo 1)',
    suggestedCategory: 'Acabamento',
    recommendedPlacement: 'Galeria (Acabamento e Cultura)',
    treatmentSummary:
      'Orientação corrigida e recorte 1:1 removendo excesso do tampo escuro inferior para destacar os objetos e o painel.',
    status: 'applied',
  },
  {
    id: 'audit-094249415',
    filename: 'IMG_20261211_094249415_3de3e109.jpg',
    rawSrc: '/assets/aistudio/IMG_20261211_094249415_3de3e109.jpg',
    visualIdentification:
      'Cervejeiras adesivadas no lounge com miniatura de motocicleta no topo e vista ao fundo para a área da mesa de sinuca.',
    observations:
      'Forte reflexo branco no vidro iluminado da cervejeira e sobreposição de espaço com as imagens 094300051 e 094240329.',
    hasInstagramUi: false,
    similarityGroup: 'Lounge / Bar (variação com reflexo)',
    suggestedCategory: 'Ambiente',
    recommendedPlacement: 'Arquivo de revisão (substituída por 094300051 e 094240329)',
    treatmentSummary: 'Preservada no acervo de revisão sem expor reflexo frontal na vitrine.',
    status: 'duplicate_omitted',
  },
  {
    id: 'audit-094448996',
    filename: 'IMG_20261211_094448996_c22cfcf5.jpg',
    rawSrc: '/assets/aistudio/IMG_20261211_094448996_c22cfcf5.jpg',
    treatedSrc: '/assets/official/garagem-area-externa.jpg',
    visualIdentification:
      'Área externa arborizada junto à entrada, com banco de madeira rústica, jardim lateral, janela escura e parede laranja.',
    observations:
      'Mostra o ambiente externo acolhedor ao lado da entrada principal.',
    hasInstagramUi: false,
    suggestedCategory: 'Ambiente',
    recommendedPlacement: 'Galeria (Ambiente)',
    treatmentSummary:
      'Orientação corrigida, recorte 1:1 equilibrado entre calçada, banco de madeira e fachada lateral, e ajuste suave de contraste.',
    status: 'applied',
  },
  {
    id: 'audit-095437',
    filename: 'Screenshot_20261211-095437_8a8fb109.png',
    rawSrc: '/assets/aistudio/Screenshot_20261211-095437_8a8fb109.png',
    treatedSrc: '/assets/official/encontro-aguas-lindoia-moto.jpg',
    visualIdentification:
      'Casal com jaquetas de couro e capacetes a bordo de motocicleta touring bordô durante viagem "Bate e Fica em Águas de Lindóia com os Amigos da Pista".',
    observations:
      'Captura do Instagram com barras superior/inferior, selo "1/4" no topo direito e ícones nos cantos inferiores.',
    hasInstagramUi: true,
    suggestedCategory: 'Encontros',
    recommendedPlacement: 'Experiências e Comunidade + Galeria',
    treatmentSummary:
      'Remoção completa da interface do Instagram, recorte superior eliminando o selo "1/4" sem tocar nos capacetes ou na moto, e limpeza discreta dos ícones de canto sobre o pavimento.',
    status: 'applied',
  },
  {
    id: 'audit-095434',
    filename: 'Screenshot_20261211-095434_6e479615.png',
    rawSrc: '/assets/aistudio/Screenshot_20261211-095434_6e479615.png',
    treatedSrc: '/assets/official/encontro-aguas-lindoia-amigos.jpg',
    visualIdentification:
      'Três amigos sorridentes reunidos ao lado de uma Kombi verde e branca em passeio "Bate e Fica em Águas de Lindóia com os Amigos da Pista".',
    observations:
      'Captura do Instagram com barras superior/inferior e ícone de áudio no canto inferior direito.',
    hasInstagramUi: true,
    suggestedCategory: 'Encontros',
    recommendedPlacement: 'Galeria (Encontros)',
    treatmentSummary:
      'Remoção completa da interface do Instagram preservando integralmente as pessoas e o veículo, com limpeza discreta do ícone no canto inferior direito.',
    status: 'applied',
  },
  {
    id: 'audit-095948',
    filename: 'Screenshot_20261211-095948_349e324d.png',
    rawSrc: '/assets/aistudio/Screenshot_20261211-095948_349e324d.png',
    visualIdentification:
      'Captura de tela do perfil oficial @newdealgarage no Instagram confirmando nome público Beto Cperrell, Serviços para Motocicletas, Lavagem Técnica, endereço Av. Presidente Kennedy, 3199 e link do Facebook.',
    observations:
      'Material de referência institucional e identidade digital — não se trata de fotografia de motocicleta ou ambiente para galeria pública.',
    hasInstagramUi: true,
    suggestedCategory: 'Identidade / Referência',
    recommendedPlacement: 'Referência institucional (não exibida como foto na galeria)',
    treatmentSummary:
      'Utilizada exclusivamente como fonte de validação institucional e registro no painel de revisão.',
    status: 'profile_reference',
  },
];
