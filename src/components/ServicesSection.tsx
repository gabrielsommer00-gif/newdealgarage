import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, X, Check } from 'lucide-react';
import { GARAGE_MEDIA, type MediaAsset } from '../config/mediaConfig';
import { ResilientImage } from './ResilientImage';
import { SectionHeader } from './SectionDivider';
import { SpeedEntryTitle } from './SpeedEntryTitle';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  details: string;
  focusPoints: string[];
  consultationNote: string;
  image: MediaAsset;
  contactSubject: string;
}

const SERVICES: ServiceItem[] = [
  {
    id: 'lavagem-tecnica',
    number: '01',
    title: '01 — LAVAGEM TÉCNICA',
    shortTitle: 'Lavagem Técnica',
    summary:
      'Cuidado especializado com a motocicleta, valorizando a limpeza criteriosa, a preservação dos materiais e a atenção a cada detalhe visível e mecânico.',
    details:
      'A lavagem técnica na New Deal Garage é conduzida com foco na integridade da motocicleta — respeitando superfícies pintadas, acabamentos foscos, peças cromadas, componentes elétricos e áreas de difícil acesso.',
    focusPoints: [
      'Limpeza dedicada às particularidades de cada motocicleta',
      'Cuidado com acabamentos, superfícies metálicas e componentes sensíveis',
      'Atendimento e orientações confirmados diretamente com a garagem',
    ],
    consultationNote:
      'Consulte disponibilidade, prazos e detalhes diretamente com a equipe da New Deal Garage.',
    image: GARAGE_MEDIA.technicalWash,
    contactSubject: 'Lavagem Técnica',
  },
  {
    id: 'servicos-motocicletas',
    number: '02',
    title: '02 — SERVIÇOS PARA MOTOCICLETAS',
    shortTitle: 'Serviços para Motocicletas',
    summary:
      'Estrutura preparada para atender motocicletas com critério, organização e proximidade no acompanhamento de cada demanda apresentada na garagem.',
    details:
      'Na New Deal Garage, cada atendimento começa pela escuta do motociclista e pela avaliação direta da máquina na garagem, garantindo clareza sobre o serviço realizado.',
    focusPoints: [
      'Estrutura física voltada exclusivamente a motocicletas',
      'Avaliação presencial na Av. Presidente Kennedy, 3199 — São Caetano do Sul',
      'Alinhamento direto sobre o atendimento necessário para a sua moto',
    ],
    consultationNote:
      'Entre em contato informando o modelo da sua motocicleta para confirmar o atendimento adequado.',
    image: GARAGE_MEDIA.motorcycleServices,
    contactSubject: 'Serviços para Motocicletas',
  },
  {
    id: 'manutencao-cuidados',
    number: '03',
    title: '03 — MANUTENÇÃO E CUIDADOS',
    shortTitle: 'Manutenção e Cuidados',
    summary:
      'Serviços de manutenção e conservação voltados à preservação da motocicleta, realizados estritamente conforme avaliação e confirmação da equipe da garagem.',
    details:
      'Cada motocicleta possui características e necessidades próprias. Por isso, todos os procedimentos de manutenção e cuidados são definidos após conversa e confirmação direta com a New Deal Garage, sem promessas padronizadas.',
    focusPoints: [
      'Conservação alinhada às características do modelo da motocicleta',
      'Escopo de manutenção definido somente após confirmação com a equipe',
      'Transparência total no atendimento antes de qualquer procedimento',
    ],
    consultationNote:
      'Envie os dados da sua motocicleta pelo formulário ou canais oficiais para consultar os serviços disponíveis.',
    image: GARAGE_MEDIA.maintenancePrecision,
    contactSubject: 'Manutenção e Cuidados',
  },
];

interface ServicesSectionProps {
  onSelectServiceForContact: (subject: string) => void;
}

export function ServicesSection({
  onSelectServiceForContact,
}: ServicesSectionProps) {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(
    null
  );

  useEffect(() => {
    if (!selectedService) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [selectedService]);

  const handleGoToContact = (subject: string) => {
    setSelectedService(null);
    onSelectServiceForContact(subject);
  };

  return (
    <section
      id="servicos"
      aria-labelledby="servicos-title"
      className="relative border-t border-[#AEB5BC]/12 bg-[#080A0D] py-20 sm:py-28 lg:py-32 bg-brushed-steel"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <SectionHeader indexLabel="02" sectionLabel="SERVIÇOS" />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SpeedEntryTitle
              as="h2"
              id="servicos-title"
              text="CUIDADO TÉCNICO COM A SUA MOTOCICLETA."
              seed={404}
              staggerMs={17}
              durationMs={880}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase leading-[0.96] tracking-[0.015em] text-[#F3F3F0]"
            />
          </div>

          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#AEB5BC]">
              Conheça as frentes de atendimento da New Deal Garage. Cada serviço
              é avaliado conforme o modelo e a necessidade real da sua
              motocicleta, diretamente com a equipe.
            </p>
          </div>
        </div>

        <div className="mt-12 sm:mt-16 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {SERVICES.map((service, idx) => {
            const isFeatured = idx === 0;
            return (
              <article
                key={service.id}
                className={`group flex flex-col border border-[#AEB5BC]/15 bg-[#171A1E] transition-colors duration-300 hover:border-[#AEB5BC]/35 ${
                  isFeatured
                    ? 'lg:col-span-12 lg:grid lg:grid-cols-12'
                    : 'lg:col-span-6'
                }`}
              >
                <div
                  className={
                    isFeatured
                      ? 'lg:col-span-7 overflow-hidden'
                      : 'overflow-hidden'
                  }
                >
                  <ResilientImage
                    src={service.image.src}
                    alt={service.image.alt}
                    title={service.shortTitle}
                    objectPosition={service.image.objectPosition}
                    isIllustrative={service.image.isIllustrative}
                    className={
                      isFeatured
                        ? 'aspect-[16/10] lg:aspect-auto lg:h-full w-full'
                        : 'aspect-[5/4] w-full'
                    }
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>

                <div
                  className={`flex flex-col justify-between p-6 sm:p-8 ${
                    isFeatured ? 'lg:col-span-5 lg:p-10' : 'flex-1'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 text-xs text-[#AEB5BC]">
                      <span className="font-mono tabular-nums tracking-[0.18em] text-[#D62832]">
                        {service.number}
                      </span>
                      <span>New Deal Garage</span>
                    </div>

                    <SpeedEntryTitle
                      as="h3"
                      text={service.title}
                      seed={410 + idx * 7}
                      staggerMs={16}
                      durationMs={840}
                      className="mt-4 font-display text-3xl sm:text-4xl font-bold uppercase leading-[1.02] tracking-[0.02em] text-[#F3F3F0]"
                    />

                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#AEB5BC]">
                      {service.summary}
                    </p>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#AEB5BC]/12 pt-6">
                    <button
                      type="button"
                      onClick={() => setSelectedService(service)}
                      className="inline-flex min-h-[44px] items-center justify-center border border-[#AEB5BC]/30 bg-transparent px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F3F3F0] transition-colors duration-200 hover:border-[#F3F3F0] hover:bg-[#080A0D] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Saiba mais
                    </button>

                    <button
                      type="button"
                      onClick={() => handleGoToContact(service.contactSubject)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 bg-[#D62832] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F3F3F0] transition-colors duration-200 hover:bg-[#E63943] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Consultar serviço</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {selectedService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={() => setSelectedService(null)}
            className="absolute inset-0 bg-[#080A0D]/85 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-h-[90svh] w-full max-w-2xl overflow-y-auto border border-[#AEB5BC]/20 bg-[#171A1E]"
          >
            <div className="relative aspect-[16/10] w-full bg-[#080A0D]">
              <ResilientImage
                src={selectedService.image.src}
                alt={selectedService.image.alt}
                title={selectedService.shortTitle}
                objectPosition={selectedService.image.objectPosition}
                isIllustrative={selectedService.image.isIllustrative}
                className="h-full w-full"
                imgClassName="!object-contain bg-[#080A0D]"
              />
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Fechar detalhes do serviço"
                className="absolute top-4 right-4 z-20 inline-flex h-11 w-11 items-center justify-center border border-[#AEB5BC]/30 bg-[#080A0D]/85 text-[#F3F3F0] transition-colors hover:border-[#D62832] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#D62832]">
                Serviço {selectedService.number} · New Deal Garage
              </p>

              <h3
                id="service-modal-title"
                className="mt-2 font-display text-3xl sm:text-4xl font-bold uppercase text-[#F3F3F0]"
              >
                {selectedService.title}
              </h3>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#AEB5BC]">
                {selectedService.details}
              </p>

              <ul className="mt-6 space-y-3 border-t border-[#AEB5BC]/15 pt-5">
                {selectedService.focusPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm text-[#F3F3F0]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#D62832]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-xs leading-relaxed text-[#AEB5BC]">
                {selectedService.consultationNote}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    handleGoToContact(selectedService.contactSubject)
                  }
                  className="inline-flex min-h-[46px] items-center gap-2 bg-[#D62832] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#F3F3F0] transition-colors hover:bg-[#E63943] whitespace-nowrap cursor-pointer"
                >
                  <span>Falar sobre {selectedService.shortTitle}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="inline-flex min-h-[46px] items-center border border-[#AEB5BC]/25 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#AEB5BC] transition-colors hover:border-[#F3F3F0] hover:text-[#F3F3F0] whitespace-nowrap cursor-pointer"
                >
                  Fechar
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
