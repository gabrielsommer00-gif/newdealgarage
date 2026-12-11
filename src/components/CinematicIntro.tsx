import { useCallback, useEffect, useRef, useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { GARAGE_MEDIA } from '../config/mediaConfig';
import { BrandMark } from './BrandMark';

interface CinematicIntroProps {
  onFadeStart: () => void;
  onComplete: () => void;
}

const FADE_TRANSITION_MS = 1250;
const END_FRAME_HOLD_MS = 500;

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
  const [awaitingAudioGesture, setAwaitingAudioGesture] = useState(false);
  const [awaitingFullPlaybackGesture, setAwaitingFullPlaybackGesture] =
    useState(false);
  const [hasErrorFallback, setHasErrorFallback] = useState(false);
  const [isPortraitViewport, setIsPortraitViewport] = useState(false);

  // Detecta proporção retrato vs paisagem para ajustar o ponto focal do object-fit: cover
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(orientation: portrait)');
    const updateMatch = () => setIsPortraitViewport(mq.matches);
    updateMatch();
    mq.addEventListener('change', updateMatch);
    return () => mq.removeEventListener('change', updateMatch);
  }, []);

  // Trava a rolagem da página enquanto a abertura e sua transição estiverem ativas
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

  // Tenta iniciar autoplay com áudio habilitado; caso o navegador bloqueie áudio automático,
  // inicia reprodução silenciosa sem controles visíveis e libera o áudio na primeira interação.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let cancelled = false;
    video.loop = false;
    video.controls = false;
    video.playsInline = true;
    video.muted = false;
    video.defaultMuted = false;
    video.volume = 1;

    const startPlayback = async () => {
      try {
        await video.play();
        if (cancelled) return;
        setAwaitingAudioGesture(false);
        setAwaitingFullPlaybackGesture(false);
        setVideoVisible(true);
      } catch (err) {
        if (cancelled) return;
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }

        // Navegador bloqueou autoplay com som: alternativa técnica compatível sem controles visíveis
        video.muted = true;
        try {
          await video.play();
          if (cancelled) return;
          setAwaitingAudioGesture(true);
          setAwaitingFullPlaybackGesture(false);
          setVideoVisible(true);
        } catch (mutedErr) {
          if (cancelled) return;
          if (
            mutedErr instanceof DOMException &&
            mutedErr.name === 'AbortError'
          ) {
            return;
          }
          setAwaitingAudioGesture(false);
          setAwaitingFullPlaybackGesture(true);
        }
      }
    };

    startPlayback();

    return () => {
      cancelled = true;
    };
  }, []);

  // Ao detectar primeira interação do usuário na tela (quando o navegador bloqueou som inicial),
  // ativa o áudio nativamente sem exibir controles visuais.
  useEffect(() => {
    if (!awaitingAudioGesture && !awaitingFullPlaybackGesture) return;

    const unlockFromGesture = () => {
      const video = videoRef.current;
      if (!video || hasExitedRef.current) return;

      video.muted = false;
      video.defaultMuted = false;
      video.volume = 1;

      if (video.paused) {
        video
          .play()
          .then(() => {
            setAwaitingFullPlaybackGesture(false);
            setAwaitingAudioGesture(false);
            setVideoVisible(true);
          })
          .catch(() => {
            // Caso mesmo após gesto haja erro inesperado de mídia
            setHasErrorFallback(true);
            triggerExit(1200);
          });
      } else {
        setAwaitingAudioGesture(false);
      }
    };

    window.addEventListener('pointerdown', unlockFromGesture, { passive: true });
    window.addEventListener('touchstart', unlockFromGesture, { passive: true });
    window.addEventListener('keydown', unlockFromGesture);

    return () => {
      window.removeEventListener('pointerdown', unlockFromGesture);
      window.removeEventListener('touchstart', unlockFromGesture);
      window.removeEventListener('keydown', unlockFromGesture);
    };
  }, [awaitingAudioGesture, awaitingFullPlaybackGesture, triggerExit]);

  // Watchdog de segurança para não prender o visitante caso o vídeo falhe ao carregar
  useEffect(() => {
    if (awaitingFullPlaybackGesture || hasExitedRef.current) return;

    watchdogTimerRef.current = window.setTimeout(() => {
      const video = videoRef.current;
      if (
        !hasExitedRef.current &&
        (!video || (video.readyState < 2 && video.paused))
      ) {
        setHasErrorFallback(true);
        triggerExit(1200);
      }
    }, 8500);

    return () => {
      if (watchdogTimerRef.current !== null) {
        window.clearTimeout(watchdogTimerRef.current);
        watchdogTimerRef.current = null;
      }
    };
  }, [awaitingFullPlaybackGesture, triggerExit]);

  const handleVideoReady = () => {
    if (watchdogTimerRef.current !== null) {
      window.clearTimeout(watchdogTimerRef.current);
      watchdogTimerRef.current = null;
    }
    if (!awaitingFullPlaybackGesture) {
      setVideoVisible(true);
    }
  };

  const handleVideoEnded = () => {
    triggerExit(END_FRAME_HOLD_MS);
  };

  const handleVideoError = () => {
    setAwaitingAudioGesture(false);
    setAwaitingFullPlaybackGesture(false);
    setHasErrorFallback(true);
    triggerExit(1200);
  };

  return (
    <div
      role="presentation"
      aria-label="Abertura cinematográfica New Deal Garage"
      style={{ transitionDuration: `${FADE_TRANSITION_MS}ms` }}
      className={`fixed inset-0 z-50 m-0 flex h-[100dvh] w-screen items-center justify-center overflow-hidden border-0 bg-black p-0 transition-opacity ease-[cubic-bezier(0.22,1,0.36,1)] ${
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
        <div className="relative h-full w-full overflow-hidden bg-black">
          <video
            ref={videoRef}
            src={SITE_CONFIG.introVideo.src}
            autoPlay
            loop={false}
            controls={false}
            playsInline
            preload="auto"
            disablePictureInPicture
            onLoadedData={handleVideoReady}
            onPlaying={handleVideoReady}
            onEnded={handleVideoEnded}
            onError={handleVideoError}
            className={`m-0 block h-full w-full border-0 bg-black object-cover p-0 transition-opacity duration-700 ease-out ${
              videoVisible ? 'opacity-100' : 'opacity-0'
            } ${isPortraitViewport ? 'object-center' : 'object-[center_44%]'}`}
          />

          {/* Apenas se o navegador bloquear até mesmo reprodução mudo (ex.: economia extrema no mobile) */}
          {awaitingFullPlaybackGesture && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/90 px-6 text-center cursor-pointer">
              <BrandMark variant="hero" className="items-center text-center" />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
