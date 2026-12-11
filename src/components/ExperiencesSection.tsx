import { useEffect, useState } from 'react';
import {
  Calendar,
  Clock,
  Pencil,
  Plus,
  Trash2,
  X,
  ArrowUpRight,
  Info,
} from 'lucide-react';
import { GARAGE_MEDIA } from '../config/mediaConfig';
import { SITE_CONFIG } from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';
import { SectionHeader } from './SectionDivider';
import { SpeedEntryTitle } from './SpeedEntryTitle';

export interface GarageEvent {
  id: string;
  name: string;
  date: string;
  time: string;
  description: string;
  photoUrl: string;
  infoUrl: string;
}

const STORAGE_KEY = 'newdeal_garage_events_v1';

const COMMUNITY_THEMES = [
  'Encontros de motociclistas',
  'Eventos especiais na garagem',
  'Música e ambiente autêntico',
  'Convivência entre apaixonados por duas rodas',
  'Momentos compartilhados na casa',
];

const EMPTY_FORM: Omit<GarageEvent, 'id'> = {
  name: '',
  date: '',
  time: '',
  description: '',
  photoUrl: '',
  infoUrl: '',
};

interface ExperiencesSectionProps {
  onSelectEventForContact: (subject: string) => void;
}

export function ExperiencesSection({
  onSelectEventForContact,
}: ExperiencesSectionProps) {
  const [events, setEvents] = useState<GarageEvent[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Omit<GarageEvent, 'id'>>(EMPTY_FORM);
  const [formError, setFormError] = useState<string>('');
  const [selectedEventDetail, setSelectedEventDetail] =
    useState<GarageEvent | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
    } catch {
      // Silencioso caso o navegador bloqueie storage
    }
  }, [events]);

  useEffect(() => {
    if (!isEditorOpen && !selectedEventDetail) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsEditorOpen(false);
        setSelectedEventDetail(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isEditorOpen, selectedEventDetail]);

  const openNewEventEditor = () => {
    setEditingId(null);
    setFormData(EMPTY_FORM);
    setFormError('');
    setIsEditorOpen(true);
  };

  const openEditEvent = (eventItem: GarageEvent) => {
    setEditingId(eventItem.id);
    setFormData({
      name: eventItem.name,
      date: eventItem.date,
      time: eventItem.time,
      description: eventItem.description,
      photoUrl: eventItem.photoUrl,
      infoUrl: eventItem.infoUrl,
    });
    setFormError('');
    setIsEditorOpen(true);
  };

  const handleSaveEvent = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedDate = formData.date.trim();
    const trimmedTime = formData.time.trim();
    const trimmedDescription = formData.description.trim();

    if (!trimmedName || !trimmedDate || !trimmedTime || !trimmedDescription) {
      setFormError(
        'Preencha nome do evento, data, horário e descrição para salvar na agenda.'
      );
      return;
    }

    if (
      formData.photoUrl.trim() &&
      !/^https?:\/\/|^\//i.test(formData.photoUrl.trim())
    ) {
      setFormError(
        'A URL da fotografia deve começar com https://, http:// ou / (caminho local).'
      );
      return;
    }

    if (
      formData.infoUrl.trim() &&
      !/^https?:\/\//i.test(formData.infoUrl.trim())
    ) {
      setFormError(
        'O link externo de informações deve começar com https:// ou http://.'
      );
      return;
    }

    const sanitized: Omit<GarageEvent, 'id'> = {
      name: trimmedName,
      date: trimmedDate,
      time: trimmedTime,
      description: trimmedDescription,
      photoUrl: formData.photoUrl.trim(),
      infoUrl: formData.infoUrl.trim(),
    };

    if (editingId) {
      setEvents((prev) =>
        prev.map((item) =>
          item.id === editingId ? { id: editingId, ...sanitized } : item
        )
      );
    } else {
      const newEvent: GarageEvent = {
        id: `evt-${Date.now()}`,
        ...sanitized,
      };
      setEvents((prev) => [newEvent, ...prev]);
    }

    setIsEditorOpen(false);
    setEditingId(null);
    setFormData(EMPTY_FORM);
    setFormError('');
  };

  const handleDeleteEvent = (id: string) => {
    setEvents((prev) => prev.filter((item) => item.id !== id));
    if (selectedEventDetail?.id === id) {
      setSelectedEventDetail(null);
    }
  };

  return (
    <section
      id="experiencias"
      aria-labelledby="experiencias-title"
      className="relative border-t border-[#AEB5BC]/12 bg-[#080A0D] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <SectionHeader indexLabel="04" sectionLabel="EXPERIÊNCIAS E COMUNIDADE" />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <SpeedEntryTitle
                as="h2"
                id="experiencias-title"
                text="A GARAGEM TAMBÉM É SOBRE AS PESSOAS."
                seed={606}
                staggerMs={17}
                durationMs={880}
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase leading-[0.96] tracking-[0.015em] text-[#F3F3F0]"
              />

              <p className="mt-5 text-base leading-relaxed text-[#AEB5BC]">
                A cultura motociclística vai muito além da mecânica. A New Deal
                Garage valoriza os encontros, a conversa boa, a música e os
                momentos vividos entre quem divide a mesma paixão pelas duas
                rodas.
              </p>

              <ul className="mt-7 divide-y divide-[#AEB5BC]/12 border-t border-b border-[#AEB5BC]/12">
                {COMMUNITY_THEMES.map((theme, idx) => (
                  <li
                    key={theme}
                    className="flex items-center justify-between py-3 text-sm text-[#F3F3F0]"
                  >
                    <span>{theme}</span>
                    <span className="font-mono text-xs tabular-nums text-[#AEB5BC]/60">
                      0{idx + 1}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-6 text-xs leading-relaxed text-[#AEB5BC]">
              Encontros e eventos acontecem exclusivamente conforme programação
              divulgada pela New Deal Garage em seus canais oficiais.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[380px] sm:min-h-[460px] overflow-hidden border border-[#AEB5BC]/15 bg-[#171A1E]">
              <ResilientImage
                src={GARAGE_MEDIA.communityGathering.src}
                alt={GARAGE_MEDIA.communityGathering.alt}
                title={GARAGE_MEDIA.communityGathering.title}
                objectPosition={
                  GARAGE_MEDIA.communityGathering.objectPosition || 'center 38%'
                }
                isIllustrative={GARAGE_MEDIA.communityGathering.isIllustrative}
                className="h-full w-full aspect-[4/5] sm:aspect-square lg:aspect-auto"
                imgClassName="transition-transform duration-700 hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080A0D]/85 via-transparent to-[#080A0D]/35"
              />
              <div className="pointer-events-none absolute right-6 bottom-5 left-6 z-10">
                <SpeedEntryTitle
                  as="p"
                  text="Encontros, música e convivência"
                  seed={615}
                  staggerMs={17}
                  durationMs={840}
                  className="font-display text-2xl sm:text-3xl font-semibold uppercase tracking-[0.04em] text-[#F3F3F0]"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-[#AEB5BC]/15 pt-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#D62832]">
                Agenda da Garagem
              </p>
              <SpeedEntryTitle
                as="h3"
                text="Encontros e Eventos"
                seed={624}
                staggerMs={17}
                durationMs={820}
                className="mt-2 font-display text-3xl sm:text-4xl font-bold uppercase text-[#F3F3F0]"
              />
            </div>

            <button
              type="button"
              onClick={openNewEventEditor}
              className="inline-flex min-h-[44px] items-center gap-2 border border-[#AEB5BC]/30 bg-[#171A1E] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F3F3F0] transition-colors hover:border-[#D62832] hover:bg-[#1E2228] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="h-4 w-4 text-[#D62832]" />
              <span>Cadastrar evento</span>
            </button>
          </div>

          {events.length === 0 ? (
            <div className="mt-8 border border-[#AEB5BC]/15 bg-[#171A1E] p-6 sm:p-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <p className="font-display text-2xl font-semibold uppercase tracking-[0.03em] text-[#F3F3F0]">
                    Nenhuma programação cadastrada no momento
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#AEB5BC]">
                    Para manter total transparência, este espaço não exibe datas
                    fictícias. Acompanhe os próximos encontros pelo Instagram ou
                    Facebook oficial da New Deal Garage — ou utilize o botão{' '}
                    <strong className="text-[#F3F3F0]">Cadastrar evento</strong>{' '}
                    para publicar e editar eventos confirmados diretamente nesta
                    agenda.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <a
                    href={SITE_CONFIG.social.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 bg-[#D62832] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F3F3F0] transition-colors hover:bg-[#E63943] whitespace-nowrap"
                  >
                    <span>Ver no Instagram</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href={SITE_CONFIG.social.facebook.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 border border-[#AEB5BC]/30 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F3F3F0] transition-colors hover:border-[#F3F3F0] whitespace-nowrap"
                  >
                    <span>Ver no Facebook</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {events.map((eventItem) => (
                <article
                  key={eventItem.id}
                  className="flex flex-col border border-[#AEB5BC]/15 bg-[#171A1E]"
                >
                  <ResilientImage
                    src={eventItem.photoUrl || GARAGE_MEDIA.communityGathering.src}
                    alt={`Fotografia do evento ${eventItem.name}`}
                    title={eventItem.name}
                    objectPosition={
                      eventItem.photoUrl
                        ? 'center center'
                        : GARAGE_MEDIA.communityGathering.objectPosition ||
                          'center 38%'
                    }
                    isIllustrative={
                      eventItem.photoUrl
                        ? false
                        : GARAGE_MEDIA.communityGathering.isIllustrative
                    }
                    className="aspect-[4/3] w-full"
                  />

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#AEB5BC]">
                        <span className="inline-flex items-center gap-1.5 font-mono tabular-nums text-[#F3F3F0]">
                          <Calendar className="h-3.5 w-3.5 text-[#D62832]" />
                          {eventItem.date}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                          <Clock className="h-3.5 w-3.5 text-[#AEB5BC]" />
                          {eventItem.time}
                        </span>
                      </div>

                      <h4 className="mt-3 font-display text-2xl font-bold uppercase tracking-[0.03em] text-[#F3F3F0]">
                        {eventItem.name}
                      </h4>

                      <p className="mt-2 text-sm leading-relaxed text-[#AEB5BC]">
                        {eventItem.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-2 border-t border-[#AEB5BC]/12 pt-4">
                      {eventItem.infoUrl ? (
                        <a
                          href={eventItem.infoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-1.5 bg-[#D62832] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#F3F3F0] transition-colors hover:bg-[#E63943] whitespace-nowrap"
                        >
                          <span>Informações</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setSelectedEventDetail(eventItem)}
                          className="inline-flex min-h-[40px] items-center gap-1.5 bg-[#D62832] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#F3F3F0] transition-colors hover:bg-[#E63943] whitespace-nowrap cursor-pointer"
                        >
                          <Info className="h-3.5 w-3.5" />
                          <span>Informações</span>
                        </button>
                      )}

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEditEvent(eventItem)}
                          aria-label={`Editar evento ${eventItem.name}`}
                          className="inline-flex h-10 w-10 items-center justify-center border border-[#AEB5BC]/20 text-[#AEB5BC] transition-colors hover:border-[#F3F3F0] hover:text-[#F3F3F0] cursor-pointer"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteEvent(eventItem.id)}
                          aria-label={`Remover evento ${eventItem.name}`}
                          className="inline-flex h-10 w-10 items-center justify-center border border-[#AEB5BC]/20 text-[#AEB5BC] transition-colors hover:border-[#D62832] hover:text-[#D62832] cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>

      {isEditorOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="event-editor-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={() => setIsEditorOpen(false)}
            className="absolute inset-0 bg-[#080A0D]/85 backdrop-blur-sm"
          />

          <div className="relative z-10 max-h-[90svh] w-full max-w-xl overflow-y-auto border border-[#AEB5BC]/20 bg-[#171A1E] p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-[#AEB5BC]/15 pb-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#D62832]">
                  Agenda editável
                </p>
                <h3
                  id="event-editor-title"
                  className="mt-1 font-display text-3xl font-bold uppercase text-[#F3F3F0]"
                >
                  {editingId ? 'Editar Evento' : 'Cadastrar Novo Evento'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsEditorOpen(false)}
                aria-label="Fechar editor de evento"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#AEB5BC]/25 text-[#F3F3F0] hover:border-[#D62832] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEvent} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="event-name"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#AEB5BC]"
                >
                  Nome do evento *
                </label>
                <input
                  id="event-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="Ex.: Encontro de Sábado na Garagem"
                  className="mt-1.5 w-full border border-[#AEB5BC]/25 bg-[#080A0D] px-3.5 py-2.5 text-sm text-[#F3F3F0] placeholder:text-[#AEB5BC]/45 focus:border-[#D62832] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="event-date"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#AEB5BC]"
                  >
                    Data *
                  </label>
                  <input
                    id="event-date"
                    type="text"
                    required
                    value={formData.date}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, date: e.target.value }))
                    }
                    placeholder="Ex.: 18/05/2026"
                    className="mt-1.5 w-full border border-[#AEB5BC]/25 bg-[#080A0D] px-3.5 py-2.5 text-sm text-[#F3F3F0] placeholder:text-[#AEB5BC]/45 focus:border-[#D62832] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="event-time"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#AEB5BC]"
                  >
                    Horário *
                  </label>
                  <input
                    id="event-time"
                    type="text"
                    required
                    value={formData.time}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, time: e.target.value }))
                    }
                    placeholder="Ex.: A partir das 15h"
                    className="mt-1.5 w-full border border-[#AEB5BC]/25 bg-[#080A0D] px-3.5 py-2.5 text-sm text-[#F3F3F0] placeholder:text-[#AEB5BC]/45 focus:border-[#D62832] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="event-description"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#AEB5BC]"
                >
                  Descrição *
                </label>
                <textarea
                  id="event-description"
                  rows={3}
                  required
                  value={formData.description}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  placeholder="Detalhes confirmados do encontro, música ou programação."
                  className="mt-1.5 w-full border border-[#AEB5BC]/25 bg-[#080A0D] px-3.5 py-2.5 text-sm text-[#F3F3F0] placeholder:text-[#AEB5BC]/45 focus:border-[#D62832] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="event-photo"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#AEB5BC]"
                >
                  URL da fotografia (opcional)
                </label>
                <input
                  id="event-photo"
                  type="text"
                  value={formData.photoUrl}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      photoUrl: e.target.value,
                    }))
                  }
                  placeholder="https://... ou /fotos/evento.jpg"
                  className="mt-1.5 w-full border border-[#AEB5BC]/25 bg-[#080A0D] px-3.5 py-2.5 text-sm text-[#F3F3F0] placeholder:text-[#AEB5BC]/45 focus:border-[#D62832] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="event-info-url"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#AEB5BC]"
                >
                  Link de informações externas (opcional)
                </label>
                <input
                  id="event-info-url"
                  type="text"
                  value={formData.infoUrl}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      infoUrl: e.target.value,
                    }))
                  }
                  placeholder="Ex.: link da publicação no Instagram ou Facebook"
                  className="mt-1.5 w-full border border-[#AEB5BC]/25 bg-[#080A0D] px-3.5 py-2.5 text-sm text-[#F3F3F0] placeholder:text-[#AEB5BC]/45 focus:border-[#D62832] focus:outline-none"
                />
              </div>

              {formError && (
                <p
                  role="alert"
                  className="border border-[#D62832]/40 bg-[#D62832]/10 px-3.5 py-2.5 text-xs text-[#F3F3F0]"
                >
                  {formError}
                </p>
              )}

              <p className="text-[11px] leading-relaxed text-[#AEB5BC]">
                Nota: os eventos cadastrados aqui são salvos no armazenamento
                local deste navegador. Para publicação global para todos os
                visitantes, integre a agenda a um CMS ou banco de dados.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center justify-center bg-[#D62832] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#F3F3F0] transition-colors hover:bg-[#E63943] cursor-pointer"
                >
                  {editingId ? 'Salvar alterações' : 'Publicar na agenda'}
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditorOpen(false)}
                  className="inline-flex min-h-[44px] items-center justify-center border border-[#AEB5BC]/25 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#AEB5BC] hover:border-[#F3F3F0] hover:text-[#F3F3F0] cursor-pointer"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {selectedEventDetail && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="event-detail-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={() => setSelectedEventDetail(null)}
            className="absolute inset-0 bg-[#080A0D]/85 backdrop-blur-sm"
          />
          <div className="relative z-10 w-full max-w-lg border border-[#AEB5BC]/20 bg-[#171A1E] p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs tabular-nums text-[#D62832]">
                  {selectedEventDetail.date} · {selectedEventDetail.time}
                </p>
                <h3
                  id="event-detail-title"
                  className="mt-2 font-display text-3xl font-bold uppercase text-[#F3F3F0]"
                >
                  {selectedEventDetail.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedEventDetail(null)}
                aria-label="Fechar detalhes do evento"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#AEB5BC]/25 text-[#F3F3F0] hover:border-[#D62832] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#AEB5BC]">
              {selectedEventDetail.description}
            </p>

            <p className="mt-4 border-t border-[#AEB5BC]/15 pt-4 text-xs text-[#AEB5BC]">
              Local: {SITE_CONFIG.address.full}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  const eventTitle = selectedEventDetail.name;
                  setSelectedEventDetail(null);
                  onSelectEventForContact(`Evento: ${eventTitle}`);
                }}
                className="inline-flex min-h-[44px] items-center gap-2 bg-[#D62832] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F3F3F0] hover:bg-[#E63943] cursor-pointer"
              >
                <span>Solicitar informações</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setSelectedEventDetail(null)}
                className="inline-flex min-h-[44px] items-center border border-[#AEB5BC]/25 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#AEB5BC] hover:border-[#F3F3F0] hover:text-[#F3F3F0] cursor-pointer"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
