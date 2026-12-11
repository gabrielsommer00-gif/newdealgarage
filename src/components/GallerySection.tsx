import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import {
  GALLERY_ITEMS,
  type GalleryCategory,
  type MediaAsset,
} from '../config/mediaConfig';
import { ResilientImage } from './ResilientImage';
import { SectionHeader } from './SectionDivider';
import { SpeedEntryTitle } from './SpeedEntryTitle';

const CATEGORIES: Array<'Todos' | GalleryCategory> = [
  'Todos',
  'Motocicletas',
  'Oficina',
  'Ambiente',
  'Acabamento',
  'Encontros',
];

export function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<'Todos' | GalleryCategory>(
    'Todos'
  );
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'Todos') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const currentLightboxItem: MediaAsset | null =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, filteredItems.length]);

  const handleFilterChange = (category: 'Todos' | GalleryCategory) => {
    setLightboxIndex(null);
    setActiveFilter(category);
  };

  const hasAnyIllustrative = filteredItems.some((item) => item.isIllustrative);

  return (
    <section
      id="galeria"
      aria-labelledby="galeria-title"
      className="relative border-t border-[#AEB5BC]/12 bg-[#0D1014] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <SectionHeader indexLabel="03" sectionLabel="GALERIA" />

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SpeedEntryTitle
              as="h2"
              id="galeria-title"
              text="ATMOSFERA, DETALHES E CULTURA DUAS RODAS."
              seed={505}
              staggerMs={17}
              durationMs={880}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase leading-[0.96] tracking-[0.015em] text-[#F3F3F0]"
            />
            {hasAnyIllustrative ? (
              <p className="mt-3 max-w-2xl text-xs sm:text-sm text-[#AEB5BC]">
                Nota editorial: itens marcados como ilustrativos aguardam
                substituição por registros específicos da garagem.
              </p>
            ) : (
              <p className="mt-3 max-w-2xl text-xs sm:text-sm text-[#AEB5BC]">
                Registros reais das motocicletas, da oficina, da fachada e dos
                encontros da New Deal Garage em São Caetano do Sul.
              </p>
            )}
          </div>

          <div
            role="tablist"
            aria-label="Filtrar galeria por categoria"
            className="flex flex-wrap items-center gap-1.5 border border-[#AEB5BC]/15 bg-[#171A1E] p-1"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleFilterChange(category)}
                  className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#D62832] text-[#F3F3F0]'
                      : 'text-[#AEB5BC] hover:text-[#F3F3F0]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {filteredItems.map((item, idx) => {
            let colSpanClass = 'lg:col-span-4';
            let aspectClass =
              item.aspect === 'portrait'
                ? 'aspect-[4/5]'
                : item.aspect === 'square'
                  ? 'aspect-square'
                  : 'aspect-[4/3]';

            if (activeFilter === 'Todos') {
              if (idx === 0) {
                colSpanClass = 'sm:col-span-2 lg:col-span-8';
                aspectClass = 'aspect-[16/10]';
              } else if (idx === 1) {
                colSpanClass = 'lg:col-span-4';
                aspectClass = 'aspect-[4/5] lg:aspect-auto lg:h-full';
              } else if (idx >= 2 && idx <= 10) {
                colSpanClass = 'lg:col-span-4';
                aspectClass = 'aspect-square';
              } else {
                colSpanClass = 'lg:col-span-3';
                aspectClass = 'aspect-square';
              }
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Ampliar imagem: ${item.title}`}
                className={`group relative flex flex-col overflow-hidden border border-[#AEB5BC]/15 bg-[#171A1E] text-left cursor-pointer ${colSpanClass}`}
              >
                <div className={`relative w-full flex-1 overflow-hidden ${aspectClass}`}>
                  <ResilientImage
                    src={item.src}
                    alt={item.alt}
                    title={item.title}
                    objectPosition={item.objectPosition}
                    isIllustrative={item.isIllustrative}
                    showIllustrativeLabel={false}
                    className="h-full w-full"
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080A0D]/85 via-[#080A0D]/20 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95"
                  />

                  <div className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center border border-[#F3F3F0]/20 bg-[#080A0D]/60 text-[#F3F3F0] opacity-80 transition-all duration-200 group-hover:border-[#D62832] group-hover:bg-[#D62832] group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </div>

                  <div className="absolute right-5 bottom-4 left-5 z-10">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#AEB5BC]">
                      <span className="text-[#F3F3F0]/90">{item.category}</span>
                      {item.isIllustrative && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>Imagem ilustrativa</span>
                        </>
                      )}
                    </div>
                    <SpeedEntryTitle
                      as="h3"
                      text={item.title}
                      seed={520 + idx * 11}
                      staggerMs={16}
                      durationMs={800}
                      className="mt-1 font-display text-2xl font-semibold uppercase tracking-[0.03em] text-[#F3F3F0]"
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {currentLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Visualização ampliada: ${currentLightboxItem.title}`}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#080A0D]/95 p-4 sm:p-8 backdrop-blur-md"
        >
          <div className="mx-auto flex w-full max-w-[1320px] items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-xs text-[#AEB5BC]">
              <span className="font-mono tabular-nums text-[#F3F3F0]">
                {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                {String(filteredItems.length).padStart(2, '0')}
              </span>
              <span aria-hidden="true">·</span>
              <span>{currentLightboxItem.category}</span>
              {currentLightboxItem.isIllustrative && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Imagem ilustrativa</span>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Fechar visualização ampliada"
              className="inline-flex h-11 w-11 items-center justify-center border border-[#AEB5BC]/25 bg-[#171A1E] text-[#F3F3F0] transition-colors hover:border-[#D62832] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative mx-auto my-4 flex w-full max-w-5xl flex-1 items-center justify-center">
            {filteredItems.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + filteredItems.length) %
                      filteredItems.length
                  )
                }
                aria-label="Foto anterior"
                className="absolute left-0 sm:-left-4 z-20 inline-flex h-12 w-12 items-center justify-center border border-[#AEB5BC]/25 bg-[#080A0D]/80 text-[#F3F3F0] transition-colors hover:border-[#D62832] cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <motion.div
              key={currentLightboxItem.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="max-h-[70svh] w-full overflow-hidden border border-[#AEB5BC]/15 bg-[#171A1E]"
            >
              <img
                src={currentLightboxItem.src}
                alt={currentLightboxItem.alt}
                referrerPolicy="no-referrer"
                style={{
                  objectPosition:
                    currentLightboxItem.objectPosition || 'center center',
                }}
                className="mx-auto max-h-[70svh] w-full object-contain bg-[#080A0D]"
              />
            </motion.div>

            {filteredItems.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                }
                aria-label="Próxima foto"
                className="absolute right-0 sm:-right-4 z-20 inline-flex h-12 w-12 items-center justify-center border border-[#AEB5BC]/25 bg-[#080A0D]/80 text-[#F3F3F0] transition-colors hover:border-[#D62832] cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          <div className="mx-auto w-full max-w-3xl text-center">
            <h3 className="font-display text-2xl font-bold uppercase tracking-[0.04em] text-[#F3F3F0]">
              {currentLightboxItem.title}
            </h3>
            <p className="mt-1 text-sm text-[#AEB5BC]">
              {currentLightboxItem.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
