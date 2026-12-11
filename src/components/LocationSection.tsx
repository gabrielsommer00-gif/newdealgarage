import { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Navigation, ExternalLink, Eye } from 'lucide-react';
import { GARAGE_MEDIA } from '../config/mediaConfig';
import { SITE_CONFIG } from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';
import { SectionHeader } from './SectionDivider';
import { SpeedEntryTitle } from './SpeedEntryTitle';

export function LocationSection() {
  const [darkMapTone, setDarkMapTone] = useState(true);

  return (
    <section
      id="localizacao"
      aria-labelledby="localizacao-title"
      className="relative border-t border-[#AEB5BC]/12 bg-[#080A0D] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <SectionHeader indexLabel="06" sectionLabel="LOCALIZAÇÃO" />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between border border-[#AEB5BC]/15 bg-[#171A1E] p-6 sm:p-8 lg:col-span-5 lg:p-10">
            <div>
              <SpeedEntryTitle
                as="h2"
                id="localizacao-title"
                text="ENCONTRE A NEW DEAL."
                seed={808}
                staggerMs={18}
                durationMs={860}
                className="font-display text-4xl sm:text-5xl font-bold uppercase leading-[0.96] tracking-[0.015em] text-[#F3F3F0]"
              />

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#AEB5BC]">
                Venha conhecer a garagem pessoalmente em São Caetano do Sul — SP.
              </p>

              <figure className="mt-6 overflow-hidden border border-[#AEB5BC]/15 bg-[#080A0D]">
                <ResilientImage
                  src={GARAGE_MEDIA.garageFacade.src}
                  alt={GARAGE_MEDIA.garageFacade.alt}
                  title={GARAGE_MEDIA.garageFacade.title}
                  objectPosition={GARAGE_MEDIA.garageFacade.objectPosition}
                  isIllustrative={GARAGE_MEDIA.garageFacade.isIllustrative}
                  className="aspect-[3/2] w-full"
                />
                <figcaption className="border-t border-[#AEB5BC]/12 px-3.5 py-2 text-[11px] text-[#AEB5BC]">
                  Fachada oficial · {SITE_CONFIG.address.street}
                </figcaption>
              </figure>

              <div className="mt-8 space-y-5 border-t border-[#AEB5BC]/15 pt-6">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#D62832]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#AEB5BC]">
                      Endereço oficial
                    </p>
                    <address className="mt-1.5 not-italic text-base font-medium leading-relaxed text-[#F3F3F0]">
                      {SITE_CONFIG.address.street}
                      <br />
                      {SITE_CONFIG.address.neighborhood},{' '}
                      {SITE_CONFIG.address.city} — {SITE_CONFIG.address.state}
                    </address>
                  </div>
                </div>

                <div className="border-t border-[#AEB5BC]/12 pt-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#AEB5BC]">
                    Referência na garagem
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#F3F3F0]">
                    {SITE_CONFIG.brand.publicReference}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <a
                href={SITE_CONFIG.address.googleMapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 bg-[#D62832] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F3F3F0] transition-colors hover:bg-[#E63943] whitespace-nowrap"
              >
                <span>Abrir no Google Maps</span>
                <ExternalLink className="h-4 w-4 shrink-0" />
              </a>

              <a
                href={SITE_CONFIG.address.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 border border-[#AEB5BC]/30 bg-transparent px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F3F3F0] transition-colors hover:border-[#F3F3F0] hover:bg-[#080A0D] whitespace-nowrap"
              >
                <Navigation className="h-4 w-4 shrink-0 text-[#D62832]" />
                <span>Como chegar</span>
              </a>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col border border-[#AEB5BC]/15 bg-[#171A1E] lg:col-span-7"
          >
            <div className="flex items-center justify-between border-b border-[#AEB5BC]/12 px-4 py-3 text-xs text-[#AEB5BC]">
              <span>Mapa — {SITE_CONFIG.address.street}</span>
              <button
                type="button"
                onClick={() => setDarkMapTone((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F3F3F0] transition-colors hover:text-[#D62832] cursor-pointer"
              >
                <Eye className="h-3.5 w-3.5" />
                <span>{darkMapTone ? 'Mapa padrão' : 'Mapa escuro'}</span>
              </button>
            </div>

            <div className="relative min-h-[340px] flex-1 bg-[#080A0D]">
              <iframe
                title={`Mapa de localização — ${SITE_CONFIG.brand.name}`}
                src={SITE_CONFIG.address.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className={`h-full min-h-[340px] w-full border-0 transition-all duration-300 ${
                  darkMapTone ? 'map-dark-frame' : ''
                }`}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
