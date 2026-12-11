import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from 'react';

export interface SpeedEntrySegment {
  text: string;
  className?: string;
  breakBefore?: boolean;
}

interface SpeedEntryTitleProps {
  /** Texto simples ou lista de segmentos para destacar linhas/cores mantendo o escalonamento contínuo */
  text?: string;
  segments?: SpeedEntrySegment[];
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';
  id?: string;
  className?: string;
  /** Semente numérica para diferenciar trajetórias entre títulos */
  seed?: number;
  /** Atraso base em ms antes da primeira letra disparar */
  baseDelayMs?: number;
  /** Escalonamento entre caracteres em ms (mantém ritmo ágil e mecânico) */
  staggerMs?: number;
  /** Duração de cada caractere atravessar os 3 estágios (Aceleração -> Trajetória -> Frenagem) */
  durationMs?: number;
  /** Limiar de entrada no viewport para IntersectionObserver */
  threshold?: number;
  /** Margem do IntersectionObserver */
  rootMargin?: string;
  /** Controla se a observação/animação já está liberada para iniciar */
  enabled?: boolean;
}

/**
 * Gera trajetória determinística e única por caractere para criar:
 * - Estágio A: entrada em alta velocidade vinda da esquerda fora da tela
 * - Estágio B: zigue-zague horizontal e vertical + inclinações alternadas
 * - Estágio C: desaceleração firme e encaixe mecânico exato
 */
function buildCharTrajectoryVars(
  charIndex: number,
  seed: number,
  baseDelayMs: number,
  staggerMs: number,
  durationMs: number,
  totalChars: number
): CSSProperties {
  // Hash determinístico simples (sem Math.random para evitar inconsistência de renderização)
  const h1 = Math.sin((charIndex + 1) * 12.9898 + seed * 78.233) * 43758.5453;
  const f1 = h1 - Math.floor(h1); // 0..1

  const h2 = Math.sin((charIndex + 7) * 39.346 + seed * 11.135) * 24634.6345;
  const f2 = h2 - Math.floor(h2); // 0..1

  const h3 = Math.sin((charIndex + 19) * 73.156 + seed * 5.713) * 19384.219;
  const f3 = h3 - Math.floor(h3); // 0..1

  // Alterna direção vertical para criar o zigue-zague agressivo de motocicleta
  const dir = charIndex % 2 === 0 ? 1 : -1;

  // Estágio A: origem fora da tela à esquerda + pequena variação de faixa
  const extraLeftPx = Math.round(70 + f1 * 170);
  const y0 = Math.round(dir * (10 + f2 * 20));
  const r0 = Math.round(dir * (9 + f3 * 10));

  // Ponto intermediário da aceleração (10%)
  const x1Vw = -(38 + Math.round(f2 * 18));
  const y1 = Math.round(-dir * (8 + f1 * 14));
  const r1 = Math.round(-dir * (6 + f2 * 7));

  // Entrada na zona de trajetória (24%)
  const x2 = -Math.round(105 + f3 * 45);
  const y2 = Math.round(dir * (11 + f2 * 10));
  const r2 = Math.round(dir * (7 + f1 * 6));

  // Estágio B: zigue-zague horizontal e vertical (42% -> 58% -> 72%)
  // Observe x3 (-52..-78) e x4 (-70..-96) criando o recuo/zigue-zague horizontal curto
  const x3 = -Math.round(50 + f1 * 24);
  const y3 = Math.round(-dir * (9 + f3 * 9));
  const r3 = Math.round(-dir * (5 + f2 * 5));

  const x4 = -Math.round(68 + f2 * 26); // curto zigue-zague horizontal na aproximação
  const y4 = Math.round(dir * (6 + f1 * 7));
  const r4 = Math.round(dir * (3.5 + f3 * 3.5));

  const x5 = -Math.round(16 + f3 * 12);
  const y5 = Math.round(-dir * (3 + f2 * 4));
  const r5 = Math.round(-dir * (2 + f1 * 2.5));

  // Estágio C: frenagem firme e encaixe mecânico preciso (86% -> 94% -> 100%)
  const brakeX = (2.2 + f1 * 2.6).toFixed(1);
  const brakeY = (-dir * (0.8 + f2 * 1.1)).toFixed(1);
  const brakeR = (dir * (1.1 + f3 * 0.9)).toFixed(2);

  const reboundX = (-0.8 - f2 * 0.9).toFixed(1);
  const reboundR = (-dir * (0.35 + f1 * 0.35)).toFixed(2);

  // Teto suave no escalonamento total para títulos longos não ficarem lentos em mobile/desktop
  const effectiveStagger =
    totalChars > 24 ? Math.max(11, Math.min(staggerMs, 420 / totalChars)) : staggerMs;
  const charDelay = Math.round(baseDelayMs + charIndex * effectiveStagger);
  // Pequena variação individual de velocidade (±55ms)
  const charDuration = Math.round(durationMs + (f2 - 0.5) * 110);

  return {
    '--se-x0': `calc(-100vw - ${extraLeftPx}px)`,
    '--se-y0': `${y0}px`,
    '--se-r0': `${r0}deg`,
    '--se-x1': `${x1Vw}vw`,
    '--se-y1': `${y1}px`,
    '--se-r1': `${r1}deg`,
    '--se-x2': `${x2}px`,
    '--se-y2': `${y2}px`,
    '--se-r2': `${r2}deg`,
    '--se-x3': `${x3}px`,
    '--se-y3': `${y3}px`,
    '--se-r3': `${r3}deg`,
    '--se-x4': `${x4}px`,
    '--se-y4': `${y4}px`,
    '--se-r4': `${r4}deg`,
    '--se-x5': `${x5}px`,
    '--se-y5': `${y5}px`,
    '--se-r5': `${r5}deg`,
    '--se-brake-x': `${brakeX}px`,
    '--se-brake-y': `${brakeY}px`,
    '--se-brake-r': `${brakeR}deg`,
    '--se-rebound-x': `${reboundX}px`,
    '--se-rebound-r': `${reboundR}deg`,
    '--se-delay': `${charDelay}ms`,
    '--se-dur': `${charDuration}ms`,
  } as CSSProperties;
}

export function SpeedEntryTitle({
  text,
  segments,
  as: Component = 'h2',
  id,
  className = '',
  seed = 1,
  baseDelayMs = 0,
  staggerMs = 19,
  durationMs = 880,
  threshold = 0.14,
  rootMargin = '0px 0px -24px 0px',
  enabled = true,
}: SpeedEntryTitleProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const [hasEntered, setHasEntered] = useState(false);

  const resolvedSegments = useMemo<SpeedEntrySegment[]>(() => {
    if (segments && segments.length > 0) return segments;
    return [{ text: text || '' }];
  }, [segments, text]);

  const fullText = useMemo(
    () => resolvedSegments.map((s) => s.text).join(' '),
    [resolvedSegments]
  );

  const totalChars = useMemo(
    () =>
      resolvedSegments.reduce(
        (acc, seg) => acc + Array.from(seg.text.replace(/\s+/g, '')).length,
        0
      ),
    [resolvedSegments]
  );

  useEffect(() => {
    if (!enabled || hasEntered) return;

    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setHasEntered(true);
      return;
    }

    const node = containerRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setHasEntered(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setHasEntered(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold,
        rootMargin,
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [enabled, hasEntered, threshold, rootMargin]);

  let runningCharIndex = 0;

  return (
    <Component
      ref={containerRef as React.RefObject<never>}
      id={id}
      className={className}
    >
      <span className="sr-only">{fullText}</span>
      <span aria-hidden="true">
        {resolvedSegments.map((segment, segIdx) => {
          const tokens = segment.text.split(/(\s+)/);
          return (
            <span key={`seg-${segIdx}`} className={segment.className}>
              {segment.breakBefore && <br />}
              {tokens.map((token, tokenIdx) => {
                if (!token) return null;
                if (/^\s+$/.test(token)) {
                  return ' ';
                }

                const chars = Array.from(token);
                return (
                  <span
                    key={`word-${segIdx}-${tokenIdx}`}
                    className="inline-block whitespace-nowrap"
                  >
                    {chars.map((char, cIdx) => {
                      const currentIdx = runningCharIndex++;
                      const styleVars = buildCharTrajectoryVars(
                        currentIdx,
                        seed,
                        baseDelayMs,
                        staggerMs,
                        durationMs,
                        totalChars
                      );

                      return (
                        <span
                          key={`char-${segIdx}-${tokenIdx}-${cIdx}`}
                          style={styleVars}
                          className={`speed-entry-char ${
                            hasEntered
                              ? 'speed-entry-char--active'
                              : 'speed-entry-char--idle'
                          }`}
                        >
                          {char}
                        </span>
                      );
                    })}
                  </span>
                );
              })}
            </span>
          );
        })}
      </span>
    </Component>
  );
}
