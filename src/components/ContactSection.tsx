import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Copy,
  Facebook,
  Instagram,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/siteConfig';
import { SectionHeader } from './SectionDivider';
import { SpeedEntryTitle } from './SpeedEntryTitle';

interface ContactSectionProps {
  preselectedSubject: string;
}

interface ContactFormValues {
  name: string;
  phone: string;
  motorcycleModel: string;
  subject: string;
  message: string;
}

type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

const SUBJECT_OPTIONS = [
  'Lavagem Técnica',
  'Serviços para Motocicletas',
  'Manutenção e Cuidados',
  'Encontros e Eventos',
  'Outro assunto',
];

function formatPhoneInput(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function ContactSection({ preselectedSubject }: ContactSectionProps) {
  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    phone: '',
    motorcycleModel: '',
    subject: preselectedSubject || 'Lavagem Técnica',
    message: '',
  });

  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitState, setSubmitState] = useState<
    'idle' | 'submitting' | 'sent' | 'not_configured' | 'error'
  >('idle');
  const [submitFeedback, setSubmitFeedback] = useState('');
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    if (preselectedSubject) {
      setValues((prev) => ({ ...prev, subject: preselectedSubject }));
      setErrors((prev) => ({ ...prev, subject: undefined }));
    }
  }, [preselectedSubject]);

  const whatsappDirectUrl = buildWhatsAppUrl();

  const validate = (data: ContactFormValues): ContactFormErrors => {
    const nextErrors: ContactFormErrors = {};
    if (data.name.trim().length < 2) {
      nextErrors.name = 'Informe seu nome completo ou como prefere ser chamado.';
    }
    const phoneDigits = data.phone.replace(/\D/g, '');
    if (phoneDigits.length < 10 || phoneDigits.length > 11) {
      nextErrors.phone = 'Informe um telefone válido com DDD (10 ou 11 dígitos).';
    }
    if (data.motorcycleModel.trim().length < 2) {
      nextErrors.motorcycleModel = 'Informe a marca e o modelo da sua motocicleta.';
    }
    if (!data.subject.trim()) {
      nextErrors.subject = 'Selecione ou informe o assunto do contato.';
    }
    if (data.message.trim().length < 10) {
      nextErrors.message =
        'Escreva uma mensagem com pelo menos 10 caracteres descrevendo o que precisa.';
    }
    return nextErrors;
  };

  const buildPlainMessage = (data: ContactFormValues) =>
    [
      'Contato via site — New Deal Garage',
      `Nome: ${data.name.trim()}`,
      `Telefone: ${data.phone.trim()}`,
      `Motocicleta: ${data.motorcycleModel.trim()}`,
      `Assunto: ${data.subject.trim()}`,
      `Mensagem: ${data.message.trim()}`,
    ].join('\n');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    setCopiedSummary(false);

    if (Object.keys(validationErrors).length > 0) {
      setSubmitState('idle');
      return;
    }

    const endpoint = SITE_CONFIG.contact.formEndpoint.trim();

    if (!endpoint) {
      setSubmitState('not_configured');
      setSubmitFeedback(
        'O envio automático do formulário depende da configuração de um endpoint real em src/config/siteConfig.ts. Seus dados foram validados com sucesso — copie a mensagem abaixo para encaminhar pelos canais oficiais da New Deal Garage.'
      );
      return;
    }

    setSubmitState('submitting');
    setSubmitFeedback('');

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          phone: values.phone.trim(),
          motorcycleModel: values.motorcycleModel.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          source: 'New Deal Garage Website',
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setSubmitState('sent');
      setSubmitFeedback(
        'Mensagem enviada ao servidor configurado. A equipe da New Deal Garage retornará o contato.'
      );
      setValues({
        name: '',
        phone: '',
        motorcycleModel: '',
        subject: 'Lavagem Técnica',
        message: '',
      });
    } catch {
      setSubmitState('error');
      setSubmitFeedback(
        'Não foi possível concluir o envio neste momento. Tente novamente ou encaminhe sua mensagem diretamente pelos canais oficiais ao lado.'
      );
    }
  };

  const handleCopyPreparedMessage = async () => {
    const text = buildPlainMessage(values);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSummary(true);
    } catch {
      setCopiedSummary(false);
    }
  };

  const whatsappWithFormUrl = buildWhatsAppUrl(buildPlainMessage(values));

  return (
    <section
      id="contato"
      aria-labelledby="contato-title"
      className="relative border-t border-[#AEB5BC]/12 bg-[#0D1014] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <SectionHeader indexLabel="07" sectionLabel="CONTATO" />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <SpeedEntryTitle
                as="h2"
                id="contato-title"
                text="SUA MOTO MERECE ESSE CUIDADO."
                seed={909}
                staggerMs={17}
                durationMs={880}
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase leading-[0.96] tracking-[0.015em] text-[#F3F3F0]"
              />

              <p className="mt-5 text-base leading-relaxed text-[#AEB5BC]">
                Fale diretamente com a New Deal Garage para consultar serviços,
                lavagem técnica, cuidados com a sua motocicleta ou saber mais
                sobre a garagem.
              </p>

              <div className="mt-8 border border-[#AEB5BC]/15 bg-[#171A1E] p-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 font-display text-xl font-semibold uppercase tracking-[0.05em] text-[#F3F3F0]">
                    <MessageCircle className="h-5 w-5 text-[#D62832]" />
                    WhatsApp Oficial
                  </span>
                </div>

                {whatsappDirectUrl ? (
                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex min-h-[46px] w-full items-center justify-center gap-2 bg-[#D62832] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F3F3F0] transition-colors hover:bg-[#E63943]"
                  >
                    <span>Conversar pelo WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : (
                  <div className="mt-3">
                    <p className="text-xs leading-relaxed text-[#AEB5BC]">
                      Número oficial de WhatsApp pronto para configuração em{' '}
                      <code className="font-mono text-[11px] text-[#F3F3F0]">
                        src/config/siteConfig.ts
                      </code>
                      . Enquanto não estiver configurado, utilize os canais
                      oficiais abaixo ou o formulário ao lado.
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-6 divide-y divide-[#AEB5BC]/12 border-t border-b border-[#AEB5BC]/12">
                <a
                  href={SITE_CONFIG.social.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-4 text-sm text-[#F3F3F0] transition-colors hover:text-[#D62832]"
                >
                  <span className="inline-flex items-center gap-3">
                    <Instagram className="h-4 w-4 text-[#AEB5BC] group-hover:text-[#D62832]" />
                    <span>Instagram · {SITE_CONFIG.social.instagram.handle}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#AEB5BC] group-hover:text-[#D62832]" />
                </a>

                <a
                  href={SITE_CONFIG.social.facebook.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-4 text-sm text-[#F3F3F0] transition-colors hover:text-[#D62832]"
                >
                  <span className="inline-flex items-center gap-3">
                    <Facebook className="h-4 w-4 text-[#AEB5BC] group-hover:text-[#D62832]" />
                    <span>Facebook · {SITE_CONFIG.social.facebook.handle}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#AEB5BC] group-hover:text-[#D62832]" />
                </a>

                <a
                  href={SITE_CONFIG.address.googleMapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-4 py-4 text-sm text-[#F3F3F0] transition-colors hover:text-[#D62832]"
                >
                  <span className="inline-flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#AEB5BC] group-hover:text-[#D62832]" />
                    <span className="leading-relaxed">
                      {SITE_CONFIG.address.full}
                    </span>
                  </span>
                  <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[#AEB5BC] group-hover:text-[#D62832]" />
                </a>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="border border-[#AEB5BC]/15 bg-[#171A1E] p-6 sm:p-8 lg:col-span-7 lg:p-10"
          >
            <h3 className="font-display text-3xl font-bold uppercase tracking-[0.03em] text-[#F3F3F0]">
              Envie sua mensagem
            </h3>
            <p className="mt-1.5 text-sm text-[#AEB5BC]">
              Preencha os dados da sua motocicleta e o assunto desejado.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#AEB5BC]"
                  >
                    Nome *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name)
                        setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Seu nome"
                    className="mt-1.5 w-full min-h-[46px] border border-[#AEB5BC]/25 bg-[#080A0D] px-4 py-2.5 text-sm text-[#F3F3F0] placeholder:text-[#AEB5BC]/45 focus:border-[#D62832] focus:outline-none"
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F3F3F0]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0 text-[#D62832]" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#AEB5BC]"
                  >
                    Telefone *
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={values.phone}
                    onChange={(e) => {
                      setValues((prev) => ({
                        ...prev,
                        phone: formatPhoneInput(e.target.value),
                      }));
                      if (errors.phone)
                        setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={
                      errors.phone ? 'contact-phone-error' : undefined
                    }
                    placeholder="(11) 99999-9999"
                    className="mt-1.5 w-full min-h-[46px] border border-[#AEB5BC]/25 bg-[#080A0D] px-4 py-2.5 text-sm text-[#F3F3F0] placeholder:text-[#AEB5BC]/45 focus:border-[#D62832] focus:outline-none"
                  />
                  {errors.phone && (
                    <p
                      id="contact-phone-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F3F3F0]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0 text-[#D62832]" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-bike"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#AEB5BC]"
                  >
                    Modelo da motocicleta *
                  </label>
                  <input
                    id="contact-bike"
                    name="motorcycleModel"
                    type="text"
                    value={values.motorcycleModel}
                    onChange={(e) => {
                      setValues((prev) => ({
                        ...prev,
                        motorcycleModel: e.target.value,
                      }));
                      if (errors.motorcycleModel)
                        setErrors((prev) => ({
                          ...prev,
                          motorcycleModel: undefined,
                        }));
                    }}
                    aria-invalid={Boolean(errors.motorcycleModel)}
                    aria-describedby={
                      errors.motorcycleModel ? 'contact-bike-error' : undefined
                    }
                    placeholder="Ex.: Harley-Davidson Iron 883, Triumph Bonneville..."
                    className="mt-1.5 w-full min-h-[46px] border border-[#AEB5BC]/25 bg-[#080A0D] px-4 py-2.5 text-sm text-[#F3F3F0] placeholder:text-[#AEB5BC]/45 focus:border-[#D62832] focus:outline-none"
                  />
                  {errors.motorcycleModel && (
                    <p
                      id="contact-bike-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F3F3F0]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0 text-[#D62832]" />
                      <span>{errors.motorcycleModel}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#AEB5BC]"
                  >
                    Assunto *
                  </label>
                  <select
                    id="contact-subject"
                    name="subject"
                    value={
                      SUBJECT_OPTIONS.includes(values.subject)
                        ? values.subject
                        : 'Outro assunto'
                    }
                    onChange={(e) => {
                      setValues((prev) => ({
                        ...prev,
                        subject: e.target.value,
                      }));
                      if (errors.subject)
                        setErrors((prev) => ({ ...prev, subject: undefined }));
                    }}
                    className="mt-1.5 w-full min-h-[46px] border border-[#AEB5BC]/25 bg-[#080A0D] px-4 py-2.5 text-sm text-[#F3F3F0] focus:border-[#D62832] focus:outline-none"
                  >
                    {SUBJECT_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {!SUBJECT_OPTIONS.includes(values.subject) && (
                    <p className="mt-1 text-xs text-[#AEB5BC]">
                      Assunto selecionado: {values.subject}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#AEB5BC]"
                >
                  Mensagem *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={values.message}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message)
                      setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? 'contact-message-error' : undefined
                  }
                  placeholder="Conte o que precisa para sua motocicleta ou tire sua dúvida."
                  className="mt-1.5 w-full border border-[#AEB5BC]/25 bg-[#080A0D] px-4 py-3 text-sm text-[#F3F3F0] placeholder:text-[#AEB5BC]/45 focus:border-[#D62832] focus:outline-none"
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F3F3F0]"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0 text-[#D62832]" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <div className="pt-1">
                <button
                  type="submit"
                  disabled={submitState === 'submitting'}
                  className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2.5 bg-[#D62832] px-8 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#F3F3F0] transition-colors hover:bg-[#E63943] disabled:opacity-60 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {submitState === 'submitting'
                      ? 'Enviando...'
                      : 'Enviar mensagem'}
                  </span>
                </button>
              </div>

              {submitState === 'sent' && (
                <div
                  role="status"
                  className="flex items-start gap-3 border border-emerald-500/40 bg-emerald-950/30 p-4 text-sm text-[#F3F3F0]"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  <span>{submitFeedback}</span>
                </div>
              )}

              {submitState === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-3 border border-[#D62832]/50 bg-[#D62832]/12 p-4 text-sm text-[#F3F3F0]"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#D62832]" />
                  <span>{submitFeedback}</span>
                </div>
              )}

              {submitState === 'not_configured' && (
                <div
                  role="status"
                  className="border border-[#AEB5BC]/30 bg-[#080A0D] p-5 text-sm text-[#F3F3F0]"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#D62832]" />
                    <div>
                      <p className="font-semibold text-[#F3F3F0]">
                        Integração de envio automático pendente de configuração
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#AEB5BC]">
                        {submitFeedback}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopyPreparedMessage}
                      className="inline-flex min-h-[42px] items-center gap-2 border border-[#AEB5BC]/30 bg-[#171A1E] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#F3F3F0] hover:border-[#F3F3F0] cursor-pointer"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      <span>
                        {copiedSummary
                          ? 'Mensagem copiada'
                          : 'Copiar mensagem pronta'}
                      </span>
                    </button>

                    {whatsappWithFormUrl && (
                      <a
                        href={whatsappWithFormUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-2 bg-[#D62832] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#F3F3F0] hover:bg-[#E63943]"
                      >
                        <span>Enviar via WhatsApp</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}

                    <a
                      href={SITE_CONFIG.social.instagram.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#AEB5BC] hover:text-[#F3F3F0]"
                    >
                      <span>Abrir Instagram</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
