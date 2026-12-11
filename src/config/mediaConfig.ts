/**
 * Catálogo central de fotografias do site NEW DEAL GARAGE.
 *
 * ORIGINAIS PRESERVADOS:
 * As capturas e fotografias originais permanecem intactas em /public/assets/aistudio/.
 * As versões tratadas para exibição editorial ficam em /public/assets/official/.
 *
 * OBS.: Caso alguma frente ainda não possua fotografia real específica (como Lavagem Técnica),
 * mantém-se temporariamente a referência ilustrativa marcada com `isIllustrative: true`.
 */

import technicalWashImg from '../assets/images/service_technical_wash_1796995188264.jpg';

export type GalleryCategory =
  | 'Motocicletas'
  | 'Oficina'
  | 'Ambiente'
  | 'Acabamento'
  | 'Encontros';

export interface MediaAsset {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  category: GalleryCategory | 'Lavagem Técnica';
  aspect: 'landscape' | 'square' | 'portrait';
  /** Identifica se a imagem é ilustrativa (temporária) ou fotografia oficial da New Deal Garage */
  isIllustrative: boolean;
  /** Ajuste opcional de enquadramento */
  objectPosition?: string;
}

export const GARAGE_MEDIA = {
  heroOpening: {
    id: 'hero-opening',
    src: '/assets/official/hero-harley-garage.jpg',
    alt: 'Motocicleta custom preta fosca com farol em LED e motor V-Twin estacionada sob a placa iluminada da New Deal Garage',
    title: 'Cultura Motociclística',
    caption:
      'Motocicleta custom sob a assinatura luminosa no corredor da New Deal Garage.',
    category: 'Motocicletas' as GalleryCategory,
    aspect: 'landscape' as const,
    isIllustrative: false,
    objectPosition: 'center 42%',
  },
  motorcycleDetail: {
    id: 'motorcycle-detail',
    src: '/assets/official/moto-dyna-perfil.jpg',
    alt: 'Perfil lateral de motocicleta custom preta com tanque e tampa primária cromada ao lado de moto touring na oficina',
    title: 'Presença na Garagem',
    caption:
      'Linhas clássicas, cromados e estrutura pronta para receber cada máquina com critério.',
    category: 'Motocicletas' as GalleryCategory,
    aspect: 'landscape' as const,
    isIllustrative: false,
    objectPosition: 'center center',
  },
  workshopInterior: {
    id: 'workshop-interior',
    src: '/assets/official/oficina-visao-geral.jpg',
    alt: 'Interior da oficina New Deal Garage com elevador hidráulico, painel de ferramentas organizado e motocicletas estacionadas',
    title: 'Estrutura da Oficina',
    caption:
      'Área técnica com elevador hidráulico, painel de ferramentas e espaço dedicado às motocicletas.',
    category: 'Oficina' as GalleryCategory,
    aspect: 'landscape' as const,
    isIllustrative: false,
    objectPosition: 'center center',
  },
  garageFacade: {
    id: 'garage-facade',
    src: '/assets/official/fachada-new-deal.jpg',
    alt: 'Fachada oficial da New Deal Garage em São Caetano do Sul com letreiro oval Est. 2017, vitrine e portão laranja',
    title: 'Fachada New Deal Garage',
    caption:
      'Entrada oficial na Avenida Presidente Kennedy, 3199 — Boa Vista, São Caetano do Sul.',
    category: 'Ambiente' as GalleryCategory,
    aspect: 'landscape' as const,
    isIllustrative: false,
    objectPosition: 'center center',
  },
  technicalWash: {
    id: 'technical-wash',
    src: technicalWashImg,
    alt: 'Referência ilustrativa de lavagem técnica e detalhamento cuidadoso no motor e tanque de uma motocicleta',
    title: 'Lavagem Técnica',
    caption:
      'Imagem ilustrativa enquanto o acervo oficial de registros específicos de lavagem é atualizado.',
    category: 'Lavagem Técnica' as const,
    aspect: 'landscape' as const,
    isIllustrative: true,
    objectPosition: 'center center',
  },
  motorcycleServices: {
    id: 'motorcycle-services',
    src: '/assets/official/servico-heritage-revisao.jpg',
    alt: 'Motocicleta touring bicolor vinho e branca em rampa laranja em frente à fachada oficial da New Deal Garage para revisão',
    title: 'Atendimento e Revisão',
    caption:
      'Recepção dedicada de motocicletas em frente à fachada da New Deal Garage em São Caetano do Sul.',
    category: 'Motocicletas' as GalleryCategory,
    aspect: 'portrait' as const,
    isIllustrative: false,
    objectPosition: 'center 42%',
  },
  maintenancePrecision: {
    id: 'maintenance-precision',
    src: '/assets/official/servico-vt1100-elevador.jpg',
    alt: 'Honda VT 1100 AC Americana 1997 preta e amarela sobre plataforma elevatória com escapes cromados e ferramental na oficina',
    title: 'Honda VT 1100 no Elevador',
    caption:
      'Cuidado meticuloso e manutenção em plataforma elevatória na oficina da New Deal Garage.',
    category: 'Oficina' as GalleryCategory,
    aspect: 'square' as const,
    isIllustrative: false,
    objectPosition: 'center center',
  },
  loungeCorridor: {
    id: 'lounge-corridor',
    src: '/assets/official/garagem-corredor-lounge.jpg',
    alt: 'Corredor laranja e preto da New Deal Garage com mesas de madeira, capacetes alinhados na parede e acesso à rua',
    title: 'Corredor e Convivência',
    caption:
      'Espaço característico em preto e laranja que conecta a entrada da garagem ao lounge.',
    category: 'Ambiente' as GalleryCategory,
    aspect: 'square' as const,
    isIllustrative: false,
    objectPosition: 'center center',
  },
  loungePoolMural: {
    id: 'lounge-pool-mural',
    src: '/assets/official/garagem-sinuca-mural.jpg',
    alt: 'Área de convivência com mesa de sinuca, parede em madeira ripada e mural New Deal Garage Est. 2017',
    title: 'Lounge e Sinuca',
    caption:
      'Ambiente interno para receber amigos, conversar sobre estradas e viver a cultura da garagem.',
    category: 'Ambiente' as GalleryCategory,
    aspect: 'square' as const,
    isIllustrative: false,
    objectPosition: 'center center',
  },
  loungeBarMoto: {
    id: 'lounge-bar-moto',
    src: '/assets/official/lounge-moto-bar.jpg',
    alt: 'Motocicleta custom preta com escapamento cromado exposta junto ao balcão e quadros temáticos no lounge',
    title: 'Moto e Balcão do Lounge',
    caption:
      'Integração entre motocicletas e espaço de convivência dentro da garagem.',
    category: 'Ambiente' as GalleryCategory,
    aspect: 'square' as const,
    isIllustrative: false,
    objectPosition: 'center center',
  },
  outdoorPatio: {
    id: 'outdoor-patio',
    src: '/assets/official/garagem-area-externa.jpg',
    alt: 'Área externa lateral da New Deal Garage com banco de madeira rústica, jardim e acesso ao corredor laranja',
    title: 'Área Externa',
    caption: 'Espaço arborizado ao lado da entrada para pausas e encontros.',
    category: 'Ambiente' as GalleryCategory,
    aspect: 'square' as const,
    isIllustrative: false,
    objectPosition: 'center center',
  },
  drumIdentity: {
    id: 'drum-identity',
    src: '/assets/official/garagem-tambor-identidade.jpg',
    alt: 'Tambor metálico preto com faixa laranja e assinatura pintada New Deal Garage Est. 2017 junto ao portão de entrada',
    title: 'Identidade na Entrada',
    caption:
      'Assinatura New Deal Garage Est. 2017 registrada no tambor metálico da entrada.',
    category: 'Acabamento' as GalleryCategory,
    aspect: 'portrait' as const,
    isIllustrative: false,
    objectPosition: 'center center',
  },
  memorabiliaWall: {
    id: 'memorabilia-wall',
    src: '/assets/official/detalhe-parede-cultura.jpg',
    alt: 'Parede decorada com fotografias históricas do motociclismo, placas Route 66 e peça de pistão sobre o balcão',
    title: 'Memória e Cultura',
    caption:
      'Quadros clássicos, registros históricos e detalhes mecânicos que compõem a casa.',
    category: 'Acabamento' as GalleryCategory,
    aspect: 'square' as const,
    isIllustrative: false,
    objectPosition: 'center center',
  },
  barSkullsDetail: {
    id: 'bar-skulls-detail',
    src: '/assets/official/detalhe-balcao-caveiras.jpg',
    alt: 'Objetos temáticos sobre o balcão escuro com parede vermelha decorada por placas e emblemas motociclísticos ao fundo',
    title: 'Detalhes do Balcão',
    caption:
      'Personalidade própria em cada objeto e composição da área social da garagem.',
    category: 'Acabamento' as GalleryCategory,
    aspect: 'square' as const,
    isIllustrative: false,
    objectPosition: 'center center',
  },
  communityGathering: {
    id: 'community-gathering',
    src: '/assets/official/encontro-aguas-lindoia-moto.jpg',
    alt: 'Casal equipado com jaquetas e capacetes em motocicleta touring bordô durante passeio em Águas de Lindóia',
    title: 'Bate e Fica — Águas de Lindóia',
    caption:
      'Registro de estrada e irmandade com os Amigos da Pista em Águas de Lindóia.',
    category: 'Encontros' as GalleryCategory,
    aspect: 'portrait' as const,
    isIllustrative: false,
    objectPosition: 'center 38%',
  },
  communityFriends: {
    id: 'community-friends',
    src: '/assets/official/encontro-aguas-lindoia-amigos.jpg',
    alt: 'Três amigos motociclistas sorrindo ao lado de uma Kombi verde e branca em encontro em Águas de Lindóia',
    title: 'Amigos da Pista',
    caption:
      'Convivência, amizade e espírito de estrada nos encontros compartilhados pela casa.',
    category: 'Encontros' as GalleryCategory,
    aspect: 'portrait' as const,
    isIllustrative: false,
    objectPosition: 'center 25%',
  },
} satisfies Record<string, MediaAsset>;

/**
 * Galeria oficial da New Deal Garage (15 fotografias reais tratadas, sem duplicidades).
 */
export const GALLERY_ITEMS: MediaAsset[] = [
  GARAGE_MEDIA.heroOpening,
  GARAGE_MEDIA.motorcycleServices,
  GARAGE_MEDIA.workshopInterior,
  GARAGE_MEDIA.maintenancePrecision,
  GARAGE_MEDIA.garageFacade,
  GARAGE_MEDIA.motorcycleDetail,
  GARAGE_MEDIA.loungeCorridor,
  GARAGE_MEDIA.loungePoolMural,
  GARAGE_MEDIA.communityGathering,
  GARAGE_MEDIA.communityFriends,
  GARAGE_MEDIA.drumIdentity,
  GARAGE_MEDIA.loungeBarMoto,
  GARAGE_MEDIA.memorabiliaWall,
  GARAGE_MEDIA.barSkullsDetail,
  GARAGE_MEDIA.outdoorPatio,
];
