import { motion } from 'motion/react';
import { ArrowUpRight, Instagram, Facebook, PlaySquare } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { SectionHeader } from './SectionDivider';
import { SpeedEntryTitle } from './SpeedEntryTitle';

export function SocialSection() {
  return (
    <section
      id="redes"
      aria-labelledby="redes-title"
      className="relative border-t border-[#AEB5BC]/12 bg-[#0D1014] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <SectionHeader indexLabel="05" sectionLabel="REDES SOCIAIS" />

        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <SpeedEntryTitle
              as="h2"
              id="redes-title"
              text="ACOMPANHE A VIDA NA GARAGEM."
              seed={707}
              staggerMs={17}
              durationMs={880}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase leading-[0.96] tracking-[0.015em] text-[#F3F3F0]"
            />
            <p className="mt-4 text-base leading-relaxed text-[#AEB5BC]">
              Os bastidores, motocicletas atendidas, vídeos e comunicados de
              encontros são compartilhados diretamente nos canais oficiais da
              New Deal Garage.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={SITE_CONFIG.social.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2.5 bg-[#D62832] px-6 py-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#F3F3F0] transition-colors duration-200 hover:bg-[#E63943] whitespace-nowrap"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
              <span>Instagram {SITE_CONFIG.social.instagram.handle}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={SITE_CONFIG.social.facebook.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2.5 border border-[#AEB5BC]/30 bg-[#171A1E] px-6 py-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#F3F3F0] transition-colors duration-200 hover:border-[#F3F3F0] whitespace-nowrap"
            >
              <Facebook className="h-4 w-4" aria-hidden="true" />
              <span>Facebook New Deal</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SITE_CONFIG.socialEmbeds.map((slot, idx) => (
            <motion.article
              key={slot.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col justify-between border border-[#AEB5BC]/15 bg-[#171A1E] p-6"
            >
              {slot.embedUrl ? (
                <div className="aspect-[4/5] w-full overflow-hidden border border-[#AEB5BC]/12 bg-[#080A0D]">
                  <iframe
                    src={slot.embedUrl}
                    title={slot.title}
                    loading="lazy"
                    className="h-full w-full border-0"
                    allow="encrypted-media"
                  />
                </div>
              ) : (
                <div>
                  <div className="flex items-center justify-between border-b border-[#AEB5BC]/12 pb-4 text-xs text-[#AEB5BC]">
                    <span className="inline-flex items-center gap-2 font-medium text-[#F3F3F0]">
                      {slot.platform === 'instagram' ? (
                        <Instagram className="h-4 w-4 text-[#D62832]" />
                      ) : (
                        <Facebook className="h-4 w-4 text-[#D62832]" />
                      )}
                      {slot.platform === 'instagram'
                        ? SITE_CONFIG.social.instagram.handle
                        : 'Facebook Oficial'}
                    </span>
                    <PlaySquare
                      className="h-4 w-4 text-[#AEB5BC]/60"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold uppercase tracking-[0.03em] text-[#F3F3F0]">
                    {slot.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#AEB5BC]">
                    {slot.description}
                  </p>
                </div>
              )}

              <div className="mt-6 flex items-center justify-between border-t border-[#AEB5BC]/12 pt-4">
                <a
                  href={slot.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F3F3F0] transition-colors hover:text-[#D62832]"
                >
                  <span>Abrir perfil oficial</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                {!slot.embedUrl && (
                  <span className="text-[11px] text-[#AEB5BC]/70">
                    Pronto para embed
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
