import { useCallback, useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { GARAGE_MEDIA } from '../config/mediaConfig';
import { BrandMark } from './BrandMark';

interface CinematicIntroProps {
  onFadeStart: () => void;
  onComplete: () => void;
}

const FADE_TRANSITION_MS = 1250;
const END_FRAME_HOLD_MS = 550;

export function CinematicIntro({
  onFadeStart,
  onComplete,
}: CinematicIntroProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const holdTimerRef = useRef<number | null>(null);
  const exitTimerRef = useRef<number | null>(null);
  const watchdogTimerRef = useRef<number | null>(null);
  const hasExitedRef = useRef(false);

  const [videoVisible, setVideoVisible] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [needsUserStart, setNeedsUserStart] = useState(false);
  const [hasErrorFallback, setHasErrorFallback] = useState(false);
  const [isPortraitMobile, setIsPortraitMobile] = useState(false);

  // Detecta retrato em dispositivos móveis para preservar motocicleta e logomarca sem distorção
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(max-width: 767px) and (orientation: portrait)');
    const updateMatch = () => setIsPortraitMobile(mq.matches);
    updateMatch();
    mq.addEventListener('change', updateMatch);
    return () => mq.removeEventListener('change', updateMatch);
  }, []);

  // Trava a rolagem do site durante toda a introdução e transição de encerramento
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const clearTimers = useCallback(() => {
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    if (exitTimerRef.current !== null) {
      window.clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }
    if (watchdogTimerRef.current !== null) {
      window.clearTimeout(watchdogTimerRef.current);
      watchdogTimerRef.current = null;
    }
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const triggerExit = useCallback(
    (holdBeforeFadeMs = 0) => {
      if (hasExitedRef.current) return;
      hasExitedRef.current = true;

      if (watchdogTimerRef.current !== null) {
        window.clearTimeout(watchdogTimerRef.current);
        watchdogTimerRef.current = null;
      }

      const startFade = () => {
        setIsExiting(true);
        onFadeStart();

        exitTimerRef.current = window.setTimeout(() => {
          onComplete();
        }, FADE_TRANSITION_MS);
      };

      if (holdBeforeFadeMs > 0) {
        holdTimerRef.current = window.setTimeout(startFade, holdBeforeFadeMs);
      } else {
        startFade();
      }
    },
    [onComplete, onFadeStart]
  );

  // Tenta iniciar o vídeo com áudio original ativado desde o primeiro instante
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let cancelled = false;
    video.muted = false;
    video.defaultMuted = false;
    video.volume = 1;
    video.playsInline = true;

    const startWithAudio = async () => {
      try {
        await video.play();
        if (cancelled) return;
        setNeedsUserStart(false);
        setVideoVisible(true);
      } catch (err) {
        if (cancelled) return;
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        // Política de autoplay com áudio bloqueou o início automático:
        // pausa no início real sem simular áudio tocando e aguarda interação inicial
        video.pause();
        try {
          video.currentTime = 0;
        } catch {
          // Ignora caso seek ainda não esteja pronto
        }
        setNeedsUserStart(true);
      }
    };

    startWithAudio();

    return () => {
      cancelled = true;
    };
  }, []);

  // Watchdog para evitar travamento definitivo caso o carregamento falhe (apenas quando não aguarda gesto)
  useEffect(() => {
    if (needsUserStart || hasExitedRef.current) return;

    watchdogTimerRef.current = window.setTimeout(() => {
      const video = videoRef.current;
      if (
        !hasExitedRef.current &&
        (!video || (video.readyState < 2 && video.paused))
      ) {
        setHasErrorFallback(true);
        triggerExit(1400);
      }
    }, 8500);

    return () => {
      if (watchdogTimerRef.current !== null) {
        window.clearTimeout(watchdogTimerRef.current);
        watchdogTimerRef.current = null;
      }
    };
  }, [needsUserStart, triggerExit]);

  // Inicia o vídeo de forma síncrona dentro da primeira interação quando bloqueado pelo navegador
  const handleStartFromInteraction = useCallback(() => {
    const video = videoRef.current;
    if (!video || hasExitedRef.current) return;

    video.muted = false;
    video.defaultMuted = false;
    video.volume = 1;

    const playPromise = video.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          setNeedsUserStart(false);
          setHasErrorFallback(false);
          setVideoVisible(true);
        })
        .catch(() => {
          setHasErrorFallback(true);
          triggerExit(1400);
        });
    } else {
      setNeedsUserStart(false);
      setVideoVisible(true);
    }
  }, [triggerExit]);

  // Permite iniciar com toque/clique ou tecla Enter/Espaço quando política do navegador exigir gesto
  useEffect(() => {
    if (!needsUserStart) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleStartFromInteraction();
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [needsUserStart, handleStartFromInteraction]);

  const handleVideoReady = () => {
    if (watchdogTimerRef.current !== null) {
      window.clearTimeout(watchdogTimerRef.current);
      watchdogTimerRef.current = null;
    }
    if (!needsUserStart) {
      setVideoVisible(true);
    }
  };

  const handleVideoEnded = () => {
    // Etapa final: mantém a última composição da marca visível antes de iniciar a transição de 1,25s
    triggerExit(END_FRAME_HOLD_MS);
  };

  const handleVideoError = () => {
    setNeedsUserStart(false);
    setHasErrorFallback(true);
    triggerExit(1400);
  };

  return (
    <div
      role="presentation"
      aria-label="Abertura cinematográfica New Deal Garage"
      style={{ transitionDuration: `${FADE_TRANSITION_MS}ms` }}
      className={`fixed inset-0 z-50 m-0 flex items-center justify-center overflow-hidden border-0 bg-black p-0 transition-opacity ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isExiting ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {hasErrorFallback ? (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#080A0D]">
          <img
            src={GARAGE_MEDIA.heroOpening.src}
            alt={GARAGE_MEDIA.heroOpening.alt}
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover opacity-50"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#080A0D] via-[#080A0D]/55 to-[#080A0D]/75"
          />
          <div className="relative z-10 flex flex-col items-center px-6 text-center">
            <BrandMark variant="hero" className="items-center text-center" />
          </div>
        </div>
      ) : (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-black">
          {/* Instância única do vídeo oficial sem controles, sem barras e com áudio original */}
          <video
            ref={videoRef}
            src={SITE_CONFIG.introVideo.src}
            autoPlay
            playsInline
            preload="auto"
            disablePictureInPicture
            onLoadedData={handleVideoReady}
            onPlaying={handleVideoReady}
            onEnded={handleVideoEnded}
            onError={handleVideoError}
            className={`m-0 block border-0 bg-black p-0 transition-opacity duration-700 ease-out ${
              videoVisible ? 'opacity-100' : 'opacity-0'
            } ${
              isPortraitMobile
                ? 'h-full w-full object-contain object-center'
                : 'h-full w-full object-cover object-center'
            }`}
          />

          {/* Caso o navegador exija gesto inicial para liberar autoplay com áudio */}
          {needsUserStart && (
            <button
              type="button"
              onClick={handleStartFromInteraction}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/90 px-6 text-center cursor-pointer focus:outline-none"
            >
              <BrandMark variant="hero" className="items-center text-center" />
              <span className="mt-8 inline-flex min-h-[48px] items-center gap-3 border border-[#F3F3F0]/25 bg-[#080A0D]/80 px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#F3F3F0] transition-colors hover:border-[#D62832] hover:bg-[#D62832]">
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>Entrar na garagem</span>
              </span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
