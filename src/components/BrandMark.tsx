import { useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';

interface BrandMarkProps {
  /** 'header' mantém uma linha limpa sem subtítulo; 'hero' e 'footer' exibem a assinatura completa */
  variant?: 'header' | 'hero' | 'footer';
  className?: string;
}

export function BrandMark({ variant = 'header', className = '' }: BrandMarkProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const logoUrl = SITE_CONFIG.brand.logoImageUrl;

  if (logoUrl && !imgFailed) {
    const sizeClass =
      variant === 'hero'
        ? 'h-14 sm:h-16 w-auto'
        : variant === 'footer'
          ? 'h-10 w-auto'
          : 'h-8 sm:h-9 w-auto';

    return (
      <img
        src={logoUrl}
        alt={SITE_CONFIG.brand.name}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`${sizeClass} object-contain shrink-0 ${className}`}
      />
    );
  }

  if (variant === 'header') {
    return (
      <span
        className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}
      >
        <span
          className="inline-block h-4 w-[3px] bg-[#D62832] shrink-0"
          aria-hidden="true"
        />
        <span className="font-display text-xl sm:text-2xl font-bold tracking-[0.14em] text-[#F3F3F0] uppercase leading-none">
          NEW DEAL <span className="text-[#AEB5BC]">GARAGE</span>
        </span>
      </span>
    );
  }

  if (variant === 'hero') {
    return (
      <div className={`inline-flex flex-col items-start gap-2 ${className}`}>
        <div className="flex items-center gap-3">
          <span
            className="h-[2px] w-8 bg-[#D62832] shrink-0"
            aria-hidden="true"
          />
          <span className="font-display text-2xl sm:text-3xl font-bold tracking-[0.2em] text-[#F3F3F0] uppercase leading-none">
            NEW DEAL GARAGE
          </span>
        </div>
        <span className="font-mono text-[11px] sm:text-xs tracking-[0.28em] text-[#AEB5BC] uppercase">
          {SITE_CONFIG.brand.concept}
        </span>
      </div>
    );
  }

  return (
    <div className={`inline-flex flex-col items-start gap-1.5 ${className}`}>
      <div className="flex items-center gap-2.5">
        <span
          className="inline-block h-5 w-[3px] bg-[#D62832] shrink-0"
          aria-hidden="true"
        />
        <span className="font-display text-2xl font-bold tracking-[0.16em] text-[#F3F3F0] uppercase leading-none">
          NEW DEAL <span className="text-[#AEB5BC]">GARAGE</span>
        </span>
      </div>
      <span className="font-mono text-[11px] tracking-[0.22em] text-[#AEB5BC] uppercase">
        {SITE_CONFIG.brand.concept}
      </span>
    </div>
  );
}
