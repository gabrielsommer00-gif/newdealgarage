import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  CopyCheck,
  Eye,
  Images,
  Layers,
  Maximize2,
  Smartphone,
  X,
} from 'lucide-react';
import {
  OFFICIAL_MEDIA_AUDIT,
  type AuditStatus,
  type OfficialMediaAuditItem,
} from '../config/officialMediaAudit';

type AuditFilter = 'all' | 'applied' | 'review' | 'instagram';

const STATUS_META: Record<
  AuditStatus,
  { label: string; badgeClass: string }
> = {
  applied: {
    label: 'Aplicada (tratada)',
    badgeClass: 'border-emerald-500/40 bg-emerald-950/50 text-emerald-300',
  },
  duplicate_omitted: {
    label: 'Semelhante — não duplicada',
    badgeClass: 'border-amber-500/40 bg-amber-950/50 text-amber-200',
  },
  profile_reference: {
    label: 'Referência de perfil',
    badgeClass: 'border-[#AEB5BC]/35 bg-[#171A1E] text-[#AEB5BC]',
  },
};

export function MediaReviewModal() {
  const canInspect = useMemo(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    return import.meta.env.DEV || params.get('revisao') === '1';
  }, []);

  const [isOpen, setIsOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('revisao') === '1';
  });
  const [filter, setFilter] = useState<AuditFilter>('all');
  const [selectedItem, setSelectedItem] =
    useState<OfficialMediaAuditItem | null>(null);
  const [compareMode, setCompareMode] = useState<'treated' | 'original'>(
    'original'
  );

  useEffect(() => {
    if (!isOpen && !selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedItem) {
          setSelectedItem(null);
        } else {
          setIsOpen(false);
        }
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, selectedItem]);

  const filteredItems = useMemo(() => {
    if (filter === 'applied') {
      return OFFICIAL_MEDIA_AUDIT.filter((item) => item.status === 'applied');
    }
    if (filter === 'review') {
      return OFFICIAL_MEDIA_AUDIT.filter((item) => item.status !== 'applied');
    }
    if (filter === 'instagram') {
      return OFFICIAL_MEDIA_AUDIT.filter((item) => item.hasInstagramUi);
    }
    return OFFICIAL_MEDIA_AUDIT;
  }, [filter]);

  if (!canInspect) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 left-4 z-40 inline-flex items-center gap-2 border border-[#AEB5BC]/30 bg-[#080A0D]/90 px-3.5 py-2 text-xs font-medium text-[#F3F3F0] backdrop-blur-md transition-colors hover:border-[#D62832] hover:bg-[#171A1E] cursor-pointer"
        title="Abrir galeria de revisão e pré-visualização das 18 imagens originais"
      >
        <Images className="h-4 w-4 text-[#D62832]" aria-hidden="true" />
        <span>Revisão de Mídia ({OFFICIAL_MEDIA_AUDIT.length})</span>
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Galeria de revisão e pré-visualização de mídia oficial"
          className="fixed inset-0 z-50 flex flex-col bg-[#080A0D]/95 backdrop-blur-md"
        >
          <div className="border-b border-[#AEB5BC]/15 bg-[#171A1E] px-4 py-4 sm:px-8">
            <div className="mx-auto flex max-w-[1380px] flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D62832]">
                  Pré-visualização & Auditoria Visual · Originais Preservados
                </p>
                <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold uppercase tracking-[0.03em] text-[#F3F3F0]">
                  Galeria de Revisão — {OFFICIAL_MEDIA_AUDIT.length} Arquivos
                  Recebidos
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {(
                  [
                    {
                      id: 'all',
                      label: `Todos (${OFFICIAL_MEDIA_AUDIT.length})`,
                    },
                    {
                      id: 'applied',
                      label: `Aplicados (${
                        OFFICIAL_MEDIA_AUDIT.filter(
                          (i) => i.status === 'applied'
                        ).length
                      })`,
                    },
                    {
                      id: 'review',
                      label: `Semelhantes / Ref. (${
                        OFFICIAL_MEDIA_AUDIT.filter(
                          (i) => i.status !== 'applied'
                        ).length
                      })`,
                    },
                    {
                      id: 'instagram',
                      label: `Com UI Instagram (${
                        OFFICIAL_MEDIA_AUDIT.filter((i) => i.hasInstagramUi)
                          .length
                      })`,
                    },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`min-h-[36px] border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      filter === tab.id
                        ? 'border-[#D62832] bg-[#D62832] text-[#F3F3F0]'
                        : 'border-[#AEB5BC]/20 bg-[#080A0D] text-[#AEB5BC] hover:text-[#F3F3F0]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Fechar galeria de revisão"
                  className="ml-2 inline-flex h-10 w-10 items-center justify-center border border-[#AEB5BC]/25 bg-[#080A0D] text-[#F3F3F0] hover:border-[#D62832] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-8">
            <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item) => {
                const statusMeta = STATUS_META[item.status];
                return (
                  <article
                    key={item.id}
                    className="flex flex-col border border-[#AEB5BC]/15 bg-[#171A1E]"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#080A0D]">
                      <img
                        src={item.rawSrc}
                        alt={item.visualIdentification}
                        loading="lazy"
                        className="h-full w-full object-contain"
                      />

                      <button
                        type="button"
                        onClick={() => {
                          setSelectedItem(item);
                          setCompareMode(
                            item.treatedSrc ? 'treated' : 'original'
                          );
                        }}
                        className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 border border-[#F3F3F0]/25 bg-[#080A0D]/85 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#F3F3F0] transition-colors hover:border-[#D62832] hover:bg-[#D62832] cursor-pointer"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                        <span>Conferir maior</span>
                      </button>

                      <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                        <span
                          className={`border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] ${statusMeta.badgeClass}`}
                        >
                          {statusMeta.label}
                        </span>
                        {item.hasInstagramUi && (
                          <span className="inline-flex items-center gap-1 border border-[#AEB5BC]/30 bg-[#080A0D]/85 px-2 py-0.5 text-[10px] font-medium text-[#F3F3F0]">
                            <Smartphone className="h-3 w-3 text-[#D62832]" />
                            UI Instagram
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-4 text-xs">
                      <div className="space-y-2.5">
                        <div>
                          <p className="font-mono text-[11px] text-[#AEB5BC] break-all">
                            {item.filename}
                          </p>
                          <p className="mt-1.5 text-sm leading-snug text-[#F3F3F0]">
                            {item.visualIdentification}
                          </p>
                        </div>

                        <p className="text-xs leading-relaxed text-[#AEB5BC]">
                          {item.observations}
                        </p>

                        {item.similarityGroup && (
                          <p className="inline-flex items-center gap-1.5 border border-amber-500/25 bg-amber-950/30 px-2 py-1 text-[11px] text-amber-200">
                            <CopyCheck className="h-3.5 w-3.5 shrink-0" />
                            <span>{item.similarityGroup}</span>
                          </p>
                        )}
                      </div>

                      <div className="mt-4 space-y-1.5 border-t border-[#AEB5BC]/12 pt-3 text-[11px]">
                        <div className="flex justify-between gap-2">
                          <span className="text-[#AEB5BC]">Categoria:</span>
                          <span className="font-semibold text-[#F3F3F0]">
                            {item.suggestedCategory}
                          </span>
                        </div>
                        <div className="flex justify-between gap-2">
                          <span className="text-[#AEB5BC]">Local no site:</span>
                          <span className="text-right font-medium text-[#F3F3F0]">
                            {item.recommendedPlacement}
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Inspeção em tamanho maior: ${selectedItem.filename}`}
          className="fixed inset-0 z-[60] flex flex-col justify-between bg-[#080A0D]/95 p-4 sm:p-8 backdrop-blur-md"
        >
          <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-xs text-[#AEB5BC]">
                {selectedItem.filename}
              </p>
              <p className="text-sm font-semibold text-[#F3F3F0]">
                {selectedItem.suggestedCategory} ·{' '}
                {selectedItem.recommendedPlacement}
              </p>
            </div>

            <div className="flex items-center gap-2">
              {selectedItem.treatedSrc && (
                <div className="flex border border-[#AEB5BC]/25 bg-[#171A1E] p-0.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setCompareMode('original')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 cursor-pointer ${
                      compareMode === 'original'
                        ? 'bg-[#D62832] text-[#F3F3F0]'
                        : 'text-[#AEB5BC] hover:text-[#F3F3F0]'
                    }`}
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>Original bruto</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCompareMode('treated')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 cursor-pointer ${
                      compareMode === 'treated'
                        ? 'bg-[#D62832] text-[#F3F3F0]'
                        : 'text-[#AEB5BC] hover:text-[#F3F3F0]'
                    }`}
                  >
                    <Layers className="h-3.5 w-3.5" />
                    <span>Versão tratada</span>
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Fechar inspeção"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#AEB5BC]/25 bg-[#171A1E] text-[#F3F3F0] hover:border-[#D62832] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="mx-auto my-4 flex w-full max-w-5xl flex-1 items-center justify-center overflow-hidden border border-[#AEB5BC]/15 bg-[#080A0D]">
            <img
              src={
                compareMode === 'treated' && selectedItem.treatedSrc
                  ? selectedItem.treatedSrc
                  : selectedItem.rawSrc
              }
              alt={selectedItem.visualIdentification}
              className="max-h-[68svh] w-full object-contain"
            />
          </div>

          <div className="mx-auto w-full max-w-4xl border border-[#AEB5BC]/15 bg-[#171A1E] p-4 text-xs sm:text-sm">
            <p className="text-[#F3F3F0]">{selectedItem.visualIdentification}</p>
            <p className="mt-1.5 flex items-start gap-2 text-xs text-[#AEB5BC]">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D62832]" />
              <span>
                <strong className="text-[#F3F3F0]">Tratamento:</strong>{' '}
                {selectedItem.treatmentSummary}
              </span>
            </p>
          </div>
        </div>
      )}
    </>
  );
}
