/**
 * Configuração central da NEW DEAL GARAGE.
 *
 * IMPORTANTE:
 * - Não foram inventados telefone, WhatsApp, horários, preços ou coordenadas.
 * - Para ativar integrações externas (logo oficial, WhatsApp, endpoint de formulário
 *   e incorporações sociais), preencha os campos indicados abaixo.
 */

export interface SocialEmbedSlot {
  id: string;
  platform: 'instagram' | 'facebook';
  title: string;
  description: string;
  /** Cole aqui a URL pública de incorporação (embed) quando desejar exibir diretamente no site */
  embedUrl: string;
  profileUrl: string;
}

export const SITE_CONFIG = {
  brand: {
    name: 'NEW DEAL GARAGE',
    concept: 'MOTORCYCLE CULTURE & CARE',
    publicReference: 'Beto Cperrell',
    /**
     * Para utilizar o arquivo original do logotipo da New Deal Garage:
     * 1. Salve o arquivo em /public/logo-new-deal.png (ou .svg)
     * 2. Defina logoImageUrl como '/logo-new-deal.png'
     * Enquanto vazio, exibe a marca tipográfica fiel da New Deal Garage pronta para substituição.
     */
    logoImageUrl: '',
  },

  introVideo: {
    src: '/assets/aistudio/NEW_DEAL_GARAGE_commercial_sequence_8704c73e_2167de66.mp4',
  },

  address: {
    street: 'Avenida Presidente Kennedy, 3199',
    neighborhood: 'Boa Vista',
    city: 'São Caetano do Sul',
    state: 'SP',
    full: 'Avenida Presidente Kennedy, 3199, Boa Vista, São Caetano do Sul — SP',
    googleMapsSearchUrl:
      'https://www.google.com/maps/search/?api=1&query=Avenida+Presidente+Kennedy,+3199,+Boa+Vista,+S%C3%A3o+Caetano+do+Sul,+SP',
    googleMapsDirectionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Avenida+Presidente+Kennedy,+3199,+Boa+Vista,+S%C3%A3o+Caetano+do+Sul,+SP',
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=Avenida+Presidente+Kennedy,+3199,+Boa+Vista,+S%C3%A3o+Caetano+do+Sul,+SP&t=&z=16&ie=UTF8&iwloc=&output=embed',
  },

  social: {
    instagram: {
      handle: '@newdealgarage',
      url: 'https://www.instagram.com/newdealgarage/',
    },
    facebook: {
      handle: '/NewDealGarage',
      url: 'https://www.facebook.com/NewDealGarage/',
    },
  },

  contact: {
    /**
     * Número oficial do WhatsApp no formato internacional somente números (ex.: "5511999999999").
     * Mantido vazio por padrão para não inventar telefone comercial.
     */
    whatsappNumber: '',
    whatsappDefaultMessage:
      'Olá, equipe New Deal Garage! Gostaria de falar sobre serviços para minha motocicleta.',

    /**
     * Endpoint real (HTTP POST JSON) para envio do formulário de contato
     * (ex.: endpoint de backend próprio ou serviço como Formspree).
     * Mantido vazio por padrão — o site nunca simula envio bem-sucedido sem integração ativa.
     */
    formEndpoint: '',
  },

  /**
   * Espaços preparados para incorporação de publicações e vídeos oficiais.
   * Preencha `embedUrl` com a URL oficial de embed (Instagram/Facebook) quando disponível.
   */
  socialEmbeds: [
    {
      id: 'ig-destaque-1',
      platform: 'instagram',
      title: 'Rotina e cuidados na garagem',
      description:
        'Acompanhe o dia a dia das motocicletas, detalhes de acabamento e registros publicados no Instagram oficial.',
      embedUrl: '',
      profileUrl: 'https://www.instagram.com/newdealgarage/',
    },
    {
      id: 'ig-destaque-2',
      platform: 'instagram',
      title: 'Vídeos e bastidores',
      description:
        'Reels e registros de lavagem técnica, atendimento e cultura duas rodas diretamente no canal @newdealgarage.',
      embedUrl: '',
      profileUrl: 'https://www.instagram.com/newdealgarage/',
    },
    {
      id: 'fb-destaque-1',
      platform: 'facebook',
      title: 'Encontros, novidades e comunicados',
      description:
        'Fique por dentro da agenda de encontros, eventos e atualizações publicadas na página oficial do Facebook.',
      embedUrl: '',
      profileUrl: 'https://www.facebook.com/NewDealGarage/',
    },
  ] as SocialEmbedSlot[],
} as const;

export const NAV_ITEMS = [
  { id: 'inicio', label: 'Início' },
  { id: 'a-garagem', label: 'A Garagem' },
  { id: 'servicos', label: 'Serviços' },
  { id: 'galeria', label: 'Galeria' },
  { id: 'experiencias', label: 'Experiências' },
  { id: 'localizacao', label: 'Localização' },
  { id: 'contato', label: 'Contato' },
] as const;

export function buildWhatsAppUrl(customMessage?: string): string | null {
  const digits = SITE_CONFIG.contact.whatsappNumber.replace(/\D/g, '');
  if (!digits) return null;
  const text = encodeURIComponent(
    customMessage || SITE_CONFIG.contact.whatsappDefaultMessage
  );
  return `https://wa.me/${digits}?text=${text}`;
}
