import { ArrowUpRight, Facebook, Instagram, MapPin } from 'lucide-react';
import { NAV_ITEMS, SITE_CONFIG } from '../config/siteConfig';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#AEB5BC]/15 bg-[#080A0D] text-[#AEB5BC]">
      <div className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#inicio"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('inicio');
              }}
              aria-label="Voltar ao topo — New Deal Garage"
            >
              <BrandMark variant="footer" />
            </a>

            <div className="mt-6 flex items-start gap-2.5 text-sm leading-relaxed text-[#AEB5BC]">
              <MapPin
                className="mt-1 h-4 w-4 shrink-0 text-[#D62832]"
                aria-hidden="true"
              />
              <address className="not-italic">
                {SITE_CONFIG.address.street}
                <br />
                {SITE_CONFIG.address.neighborhood}, {SITE_CONFIG.address.city} —{' '}
                {SITE_CONFIG.address.state}
              </address>
            </div>

            <p className="mt-4 text-xs text-[#AEB5BC]/80">
              Referência pública: {SITE_CONFIG.brand.publicReference}
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#F3F3F0]">
              Navegação
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="transition-colors hover:text-[#F3F3F0]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#F3F3F0]">
              Canais Oficiais
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={SITE_CONFIG.social.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#AEB5BC] transition-colors hover:text-[#F3F3F0]"
                >
                  <Instagram className="h-4 w-4 text-[#D62832]" />
                  <span>{SITE_CONFIG.social.instagram.handle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.social.facebook.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#AEB5BC] transition-colors hover:text-[#F3F3F0]"
                >
                  <Facebook className="h-4 w-4 text-[#D62832]" />
                  <span>New Deal Garage</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#AEB5BC]/12 pt-6 text-xs text-[#AEB5BC]/75 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {SITE_CONFIG.brand.name}. Todos os direitos
            reservados.
          </p>
          <p>São Caetano do Sul — SP</p>
        </div>
      </div>
    </footer>
  );
}
