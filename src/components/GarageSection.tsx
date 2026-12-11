import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { GARAGE_MEDIA } from '../config/mediaConfig';
import { SITE_CONFIG } from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';
import { SectionHeader } from './SectionDivider';
import { SpeedEntryTitle } from './SpeedEntryTitle';

interface GarageSectionProps {
  onNavigate: (sectionId: string) => void;
}

const GARAGE_PILLARS = [
  {
    index: '01',
    title: 'Cuidado com cada máquina',
    description:
      'Estrutura voltada exclusivamente ao universo das motocicletas, com atenção criteriosa à limpeza técnica, conservação e atendimento dedicado.',
  },
  {
    index: '02',
    title: 'Ambiente de convivência',
    description:
      'Mais do que um ponto de serviço, a garagem é um espaço de encontro para quem compartilha o respeito pela estrada e pela cultura duas rodas.',
  },
  {
    index: '03',
    title: 'Identidade e proximidade',
    description:
      'Atendimento próximo e transparente em São Caetano do Sul, com referência direta de Beto Cperrell e da comunidade que frequenta a casa.',
  },
];

export function GarageSection({ onNavigate }: GarageSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const secondaryPhotoY = useTransform(scrollYProgress, [0, 1], [28, -28]);

  return (
    <section
      id="a-garagem"
      ref={sectionRef}
      aria-labelledby="a-garagem-title"
      className="relative border-t border-[#AEB5BC]/12 bg-[#0D1014] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <SectionHeader indexLabel="01" sectionLabel="A GARAGEM" />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SpeedEntryTitle
              as="h2"
              id="a-garagem-title"
              text="UMA GARAGEM. UMA CULTURA. UMA PAIXÃO."
              seed={303}
              staggerMs={17}
              durationMs={880}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase leading-[0.96] tracking-[0.015em] text-[#F3F3F0]"
            />
          </div>

          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#AEB5BC]">
              Localizada na {SITE_CONFIG.address.street}, no bairro{' '}
              {SITE_CONFIG.address.neighborhood}, em {SITE_CONFIG.address.city} —{' '}
              {SITE_CONFIG.address.state}, a New Deal Garage reúne cuidado
              técnico com motocicletas e o espírito autêntico de convivência
              entre apaixonados por duas rodas.
            </p>
          </div>
        </div>

        <div className="mt-12 sm:mt-16 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8 lg:items-stretch">
          <figure className="lg:col-span-8 flex flex-col border border-[#AEB5BC]/14 bg-[#171A1E]">
            <div className="relative flex-1 overflow-hidden">
              <ResilientImage
                src={GARAGE_MEDIA.workshopInterior.src}
                alt={GARAGE_MEDIA.workshopInterior.alt}
                title={GARAGE_MEDIA.workshopInterior.title}
                objectPosition={GARAGE_MEDIA.workshopInterior.objectPosition}
                isIllustrative={GARAGE_MEDIA.workshopInterior.isIllustrative}
                className="aspect-[5/4] lg:aspect-auto lg:h-full w-full"
                imgClassName="transition-transform duration-700 hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080A0D]/75 via-transparent to-transparent"
              />
              <div className="pointer-events-none absolute right-6 bottom-5 left-6 z-10">
                <SpeedEntryTitle
                  as="p"
                  text="Estrutura e Cultura de Garagem"
                  seed={309}
                  staggerMs={16}
                  durationMs={820}
                  className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[0.03em] text-[#F3F3F0]"
                />
              </div>
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[#AEB5BC]/12 px-5 py-3.5 text-xs text-[#AEB5BC]">
              <span className="font-medium text-[#F3F3F0]">
                Oficina equipada com elevador hidráulico e ferramental organizado
              </span>
              <span>
                {SITE_CONFIG.address.city} — {SITE_CONFIG.address.state}
              </span>
            </figcaption>
          </figure>

          <div className="lg:col-span-4 flex flex-col justify-between gap-6">
            <motion.figure
              style={{ y: secondaryPhotoY }}
              className="border border-[#AEB5BC]/14 bg-[#171A1E] will-change-transform"
            >
              <ResilientImage
                src={GARAGE_MEDIA.garageFacade.src}
                alt={GARAGE_MEDIA.garageFacade.alt}
                title={GARAGE_MEDIA.garageFacade.title}
                objectPosition={GARAGE_MEDIA.garageFacade.objectPosition}
                isIllustrative={GARAGE_MEDIA.garageFacade.isIllustrative}
                className="aspect-[3/2] w-full"
                imgClassName="transition-transform duration-700 hover:scale-[1.03]"
              />
              <figcaption className="border-t border-[#AEB5BC]/12 px-4 py-3 text-xs text-[#AEB5BC]">
                Fachada oficial da garagem na {SITE_CONFIG.address.street}.
              </figcaption>
            </motion.figure>

            <div className="border-t border-[#AEB5BC]/15 pt-5">
              <p className="text-sm leading-relaxed text-[#AEB5BC]">
                Com referência pública de{' '}
                <strong className="font-semibold text-[#F3F3F0]">
                  {SITE_CONFIG.brand.publicReference}
                </strong>
                , a New Deal Garage é o ponto onde técnica, respeito pela
                motocicleta e encontros genuínos se encontram no mesmo espaço.
              </p>

              <button
                type="button"
                onClick={() => onNavigate('localizacao')}
                className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#F3F3F0] transition-colors hover:text-[#D62832] cursor-pointer"
              >
                <span>Ver localização da garagem</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-[#AEB5BC]/15 pt-12 md:grid-cols-3">
          {GARAGE_PILLARS.map((pillar) => (
            <article key={pillar.index} className="flex flex-col">
              <span className="font-mono text-xs tabular-nums text-[#D62832]">
                {pillar.index}
              </span>
              <SpeedEntryTitle
                as="h3"
                text={pillar.title}
                seed={320 + Number(pillar.index)}
                staggerMs={16}
                durationMs={800}
                className="mt-3 font-display text-2xl font-semibold uppercase tracking-[0.04em] text-[#F3F3F0]"
              />
              <p className="mt-3 text-sm leading-relaxed text-[#AEB5BC]">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
