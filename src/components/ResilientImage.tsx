import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  imgClassName?: string;
  objectPosition?: string;
  isIllustrative?: boolean;
  showIllustrativeLabel?: boolean;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  title,
  className = '',
  imgClassName = '',
  objectPosition = 'center center',
  isIllustrative = false,
  showIllustrativeLabel = true,
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#171A1E] via-[#121519] to-[#080A0D] border border-[#AEB5BC]/15 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="h-6 w-6 text-[#AEB5BC]/60 mb-2" aria-hidden="true" />
        <p className="font-display text-lg tracking-wide text-[#F3F3F0] uppercase">
          {title || 'New Deal Garage'}
        </p>
        <p className="mt-1 text-xs text-[#AEB5BC]">
          Fotografia em preparação para este espaço
        </p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#171A1E] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        style={{ objectPosition }}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
      {isIllustrative && showIllustrativeLabel && (
        <span className="pointer-events-none absolute right-3 bottom-3 z-10 bg-[#080A0D]/75 px-2 py-0.5 text-[10px] font-medium tracking-[0.06em] text-[#AEB5BC] backdrop-blur-[2px]">
          Imagem ilustrativa
        </span>
      )}
    </div>
  );
}
