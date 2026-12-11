import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_ITEMS, SITE_CONFIG } from '../config/siteConfig';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function Header({ activeSection, onNavigate }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#080A0D]/92 backdrop-blur-md border-b border-[#AEB5BC]/12'
            : 'bg-gradient-to-b from-[#080A0D]/80 to-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 lg:h-20 max-w-[1320px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('inicio');
            }}
            aria-label="New Deal Garage — Ir para o início"
            className="whitespace-nowrap shrink-0 py-1"
          >
            <BrandMark variant="header" />
          </a>

          <nav
            aria-label="Navegação principal"
            className="hidden lg:flex items-center gap-6 xl:gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`relative py-2 text-xs font-semibold uppercase tracking-[0.14em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive
                      ? 'text-[#F3F3F0]'
                      : 'text-[#AEB5BC] hover:text-[#F3F3F0]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[#D62832] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contato"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('contato');
              }}
              className="hidden sm:inline-flex items-center justify-center bg-[#D62832] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F3F3F0] transition-colors duration-200 hover:bg-[#E63943] whitespace-nowrap shrink-0"
            >
              Falar com a Garagem
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu de navegação'}
              className="inline-flex lg:hidden h-11 w-11 items-center justify-center border border-[#AEB5BC]/25 bg-[#171A1E]/80 text-[#F3F3F0] transition-colors hover:border-[#F3F3F0]/50"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-navigation-drawer"
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-200 ${
          mobileOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
      >
        <div
          onClick={() => setMobileOpen(false)}
          className="absolute inset-0 bg-[#080A0D]/80 backdrop-blur-sm"
        />

        <aside
          aria-label="Menu mobile"
          className={`absolute top-0 right-0 bottom-0 flex w-full max-w-xs flex-col justify-between border-l border-[#AEB5BC]/15 bg-[#080A0D] px-6 py-6 transition-transform duration-300 ease-out ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            <div className="flex items-center justify-between border-b border-[#AEB5BC]/15 pb-5">
              <BrandMark variant="header" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Fechar menu"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#AEB5BC]/20 text-[#F3F3F0] hover:border-[#D62832]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-6 flex flex-col divide-y divide-[#AEB5BC]/10">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.id);
                    }}
                    className={`flex items-center justify-between py-3.5 text-base font-display font-semibold uppercase tracking-[0.14em] transition-colors ${
                      isActive ? 'text-[#D62832]' : 'text-[#F3F3F0] hover:text-[#D62832]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs tabular-nums text-[#AEB5BC]/60">
                      0{idx + 1}
                    </span>
                  </a>
                );
              })}
            </nav>

            <div className="mt-6">
              <a
                href="#contato"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('contato');
                }}
                className="flex w-full items-center justify-center bg-[#D62832] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F3F3F0] transition-colors hover:bg-[#E63943]"
              >
                Falar com a Garagem
              </a>
            </div>
          </div>

          <div className="border-t border-[#AEB5BC]/15 pt-5 text-xs text-[#AEB5BC]">
            <p className="leading-relaxed">{SITE_CONFIG.address.full}</p>
            <div className="mt-3 flex items-center gap-5">
              <a
                href={SITE_CONFIG.social.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#F3F3F0] hover:text-[#D62832]"
              >
                Instagram <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={SITE_CONFIG.social.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#F3F3F0] hover:text-[#D62832]"
              >
                Facebook <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
