import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { GARAGE_MEDIA } from '../config/mediaConfig';
import { SITE_CONFIG } from '../config/siteConfig';
import { BrandMark } from './BrandMark';
import { ResilientImage } from './ResilientImage';
import { SpeedEntryTitle } from './SpeedEntryTitle';

interface CinematicHeroProps {
  onNavigate: (sectionId: string) => void;
  introCompleted?: boolean;
}

export function CinematicHero({
  onNavigate,
  introCompleted = true,
}: CinematicHeroProps) {
  const openingRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: openingProgress } = useScroll({
    target: openingRef,
    offset: ['start start', 'end start'],
  });

  const bgScale = useTransform(openingProgress, [0, 1], [1.03, 1.14]);
  const bgY = useTransform(openingProgress, [0, 1], ['0%', '14%']);
  const contentOpacity = useTransform(openingProgress, [0, 0.75], [1, 0.25]);
  const contentY = useTransform(openingProgress, [0, 1], [0, 48]);

  const { scrollYProgress: manifestoProgress } = useScroll({
    target: heroRef,
    offset: ['start end', 'end start'],
  });

  const manifestoImageY = useTransform(manifestoProgress, [0, 1], ['-6%', '6%']);

  return (
    <div id="inicio" className="relative bg-[#080A0D]">
      {/* 1. EXPERIÊNCIA DE ABERTURA CINEMATOGRÁFICA */}
      <section
        ref={openingRef}
        aria-label="Abertura New Deal Garage"
        className="relative flex min-h-[100svh] w-full items-end overflow-hidden pb-14 pt-28 sm:pb-20 lg:pb-24"
      >
        <motion.div
          style={{ scale: bgScale, y: bgY }}
          className="absolute inset-0 z-0 will-change-transform"
        >
          <ResilientImage
            src={GARAGE_MEDIA.heroOpening.src}
            alt={GARAGE_MEDIA.heroOpening.alt}
            title={GARAGE_MEDIA.heroOpening.title}
            objectPosition={GARAGE_MEDIA.heroOpening.objectPosition}
            isIllustrative={GARAGE_MEDIA.heroOpening.isIllustrative}
            showIllustrativeLabel={false}
            loading="eager"
            className="h-full w-full"
          />
        </motion.div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#080A0D] via-[#080A0D]/55 to-[#080A0D]/45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#080A0D]/90 via-[#080A0D]/35 to-transparent"
        />

        <motion.div
          style={{ opacity: contentOpacity, y: contentY }}
          className="relative z-20 mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8"
        >
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <BrandMark variant="hero" />
            </motion.div>

            {/* Título principal com Speed Entry (Aceleração -> Trajetória -> Frenagem) */}
            <SpeedEntryTitle
              as="h1"
              text="MAIS QUE UMA GARAGEM."
              seed={101}
              baseDelayMs={160}
              staggerMs={20}
              durationMs={920}
              threshold={0.05}
              rootMargin="0px"
              enabled={introCompleted}
              className="mt-7 font-display text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-bold uppercase leading-[0.94] tracking-[0.02em] text-[#F3F3F0]"
            />

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#AEB5BC]"
            >
              Paixão por motocicletas, cuidado em cada detalhe.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.62, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-5"
            >
              <button
                type="button"
                onClick={() => onNavigate('manifesto')}
                className="group inline-flex min-h-[48px] items-center gap-3 bg-[#D62832] px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#F3F3F0] transition-colors duration-200 hover:bg-[#E63943] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Conheça a New Deal</span>
                <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
              </button>

              <span className="text-xs text-[#AEB5BC]">
                São Caetano do Sul — SP
                <span className="mx-2 text-[#AEB5BC]/40" aria-hidden="true">
                  ·
                </span>
                Av. Presidente Kennedy, 3199
              </span>
            </motion.div>
          </div>

          <div className="mt-10 flex items-center justify-between border-t border-[#AEB5BC]/15 pt-4 text-[11px] text-[#AEB5BC]/80">
            <span>Role para entrar na garagem</span>
            <span>
              {GARAGE_MEDIA.heroOpening.isIllustrative
                ? 'Fotografia ilustrativa de abertura'
                : 'New Deal Garage · São Caetano do Sul'}
            </span>
          </div>
        </motion.div>
      </section>

      {/* Linha narrativa vertical conectando Abertura ao Hero Manifesto */}
      <div className="mx-auto flex max-w-[1320px] justify-start px-4 sm:px-6 lg:px-8">
        <div
          aria-hidden="true"
          className="h-14 sm:h-20 w-[1px] bg-gradient-to-b from-[#D62832] to-[#AEB5BC]/20"
        />
      </div>

      {/* 2. SEÇÃO HERO — EXPERIÊNCIA CINEMATOGRÁFICA & MANIFESTO */}
      <section
        id="manifesto"
        ref={heroRef}
        aria-labelledby="hero-manifesto-title"
        className="relative overflow-hidden py-16 sm:py-24 lg:py-28 bg-industrial-grain"
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
            {/* Coluna editorial esquerda */}
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D62832]">
                  {SITE_CONFIG.brand.concept}
                </p>

                <SpeedEntryTitle
                  as="h2"
                  id="hero-manifesto-title"
                  seed={202}
                  staggerMs={16}
                  durationMs={880}
                  segments={[
                    { text: 'NÃO É APENAS SOBRE MOTOS.' },
                    {
                      text: 'É SOBRE O QUE NOS MOVE.',
                      className: 'text-[#AEB5BC]',
                      breakBefore: true,
                    },
                  ]}
                  className="mt-5 font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold uppercase leading-[0.96] tracking-[0.015em] text-[#F3F3F0]"
                />

                <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#AEB5BC]">
                  Uma garagem criada para quem vive a cultura motociclística e
                  valoriza cada detalhe da sua máquina.
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('servicos')}
                    className="group inline-flex min-h-[48px] items-center gap-2.5 bg-[#D62832] px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#F3F3F0] transition-colors duration-200 hover:bg-[#E63943] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Conheça nossos serviços</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('a-garagem')}
                    className="inline-flex min-h-[48px] items-center gap-2 border border-[#AEB5BC]/30 bg-transparent px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#F3F3F0] transition-colors duration-200 hover:border-[#F3F3F0] hover:bg-[#171A1E] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Explore a garagem
                  </button>
                </div>
              </div>

              <div className="mt-12 grid grid-cols-1 gap-4 border-t border-[#AEB5BC]/15 pt-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-[#AEB5BC]">Referência pública</p>
                  <p className="mt-1 font-display text-xl font-semibold uppercase tracking-[0.06em] text-[#F3F3F0]">
                    {SITE_CONFIG.brand.publicReference}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#AEB5BC]">Endereço da garagem</p>
                  <p className="mt-1 text-sm font-medium text-[#F3F3F0]">
                    {SITE_CONFIG.address.street} · {SITE_CONFIG.address.neighborhood}
                  </p>
                </div>
              </div>
            </div>

            {/* Coluna fotográfica direita com movimento sutil de câmera no scroll */}
            <div className="relative lg:col-span-6">
              <div className="relative h-full min-h-[340px] sm:min-h-[440px] overflow-hidden border border-[#AEB5BC]/15 bg-[#171A1E]">
                <motion.div
                  style={{ y: manifestoImageY }}
                  className="h-[114%] w-full -mt-[7%] will-change-transform"
                >
                  <ResilientImage
                    src={GARAGE_MEDIA.motorcycleDetail.src}
                    alt={GARAGE_MEDIA.motorcycleDetail.alt}
                    title={GARAGE_MEDIA.motorcycleDetail.title}
                    objectPosition={GARAGE_MEDIA.motorcycleDetail.objectPosition}
                    isIllustrative={GARAGE_MEDIA.motorcycleDetail.isIllustrative}
                    className="h-full w-full"
                  />
                </motion.div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080A0D]/75 via-transparent to-transparent"
                />

                <div className="absolute bottom-5 left-5 right-24 z-10">
                  <SpeedEntryTitle
                    as="p"
                    text="Atenção aos detalhes"
                    seed={205}
                    staggerMs={18}
                    durationMs={840}
                    className="font-display text-2xl font-bold uppercase tracking-[0.04em] text-[#F3F3F0]"
                  />
                  <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#AEB5BC]">
                    Acabamento e cuidado em cada peça
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
