import { useState } from 'react';
import { Mail, Send, Copy, Check } from 'lucide-react';
import { siteConfig } from '../config/site';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';
import WhatsAppButton from '../components/WhatsAppButton';

export default function FinalCtaSection() {
  const [name, setName] = useState('');
  const [projectType, setProjectType] = useState('Página web para negocio');
  const [details, setDetails] = useState('');
  const [copied, setCopied] = useState(false);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const composed = `Hola Gabriel, soy ${name || 'un visitante'}. Quiero consultar por: ${projectType}. ${
      details ? `Detalles: ${details}` : ''
    }`;
    trackEvent('contact_form_submit', { projectType });
    window.open(buildWhatsAppUrl(composed), '_blank', 'noopener,noreferrer');
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${siteConfig.contact.email}`;
    }
  };

  const mailtoSubject = encodeURIComponent(`Consulta web — ${projectType}`);
  const mailtoBody = encodeURIComponent(
    `Hola Gabriel,\n\nSoy ${name || '[Tu nombre]'}.\nMe interesa consultar por: ${projectType}.\n\nDetalles de mi idea:\n${details || '[Contame brevemente qué necesitás]'}`
  );

  return (
    <section id="contacto" className="scroll-mt-20 border-t border-[#ffe0a4]/12 bg-[#0f202d] py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-[#ffd36d]/30 bg-gradient-to-br from-[#193245] via-[#132635] to-[#0d1b26] p-6 sm:p-10 lg:p-12">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            {/* Left CTA */}
            <div className="lg:col-span-6">
              <span className="inline-flex rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                Hablemos de tu proyecto
              </span>

              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                ¿Qué querés crear?
              </h2>

              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Puede ser una página para tu negocio, un catálogo para mostrar tus productos, una
                aplicación o un proyecto educativo.{' '}
                <strong className="font-semibold text-white">Contame qué tenés en mente.</strong>
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <WhatsAppButton
                  message={siteConfig.whatsappMessages.ctaFinal}
                  source="final_cta"
                  size="lg"
                >
                  Hablar por WhatsApp
                </WhatsAppButton>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2 text-sm text-[#c7d7e2]">
                <span>¿Preferís escribir por correo?</span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#ffe0a4]/25 bg-[#0d1b26]/80 px-3 py-1.5 text-xs font-semibold text-[#ffd36d] transition-colors hover:border-[#ffd36d]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ¡Email copiado!
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      {siteConfig.contact.email}
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right secondary form */}
            <div className="lg:col-span-6">
              <form
                onSubmit={handleFormSubmit}
                className="rounded-2xl border border-[#ffe0a4]/18 bg-[#0d1b26]/90 p-5 sm:p-6"
              >
                <h3 className="text-base font-bold text-[#fffaf0]">Armá tu consulta rápida</h3>
                <p className="mt-1 text-xs text-[#b9ccd9]">
                  Completá estos datos y enviamos el mensaje listo por WhatsApp o por email.
                </p>

                <div className="mt-4 space-y-3.5">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-medium text-[#d9e4ec]">
                      Tu nombre
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ej: Laura, Martín..."
                      className="mt-1 w-full rounded-xl border border-[#ffe0a4]/20 bg-[#132635] px-3.5 py-2.5 text-sm text-[#fffaf0] placeholder:text-[#8aa4b8] focus:border-[#ffd36d] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-type" className="block text-xs font-medium text-[#d9e4ec]">
                      ¿Qué tipo de proyecto buscás?
                    </label>
                    <select
                      id="contact-type"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#ffe0a4]/20 bg-[#132635] px-3.5 py-2.5 text-sm text-[#fffaf0] focus:border-[#ffd36d] focus:outline-none"
                    >
                      <option value="Página web para negocio">Página web para negocio (Presencia / Impulso)</option>
                      <option value="Catálogo con pedidos por WhatsApp">Catálogo con pedidos por WhatsApp (Venta)</option>
                      <option value="Aplicación o sistema a medida">Aplicación o sistema a medida</option>
                      <option value="Proyecto educativo interactivo">Proyecto educativo interactivo</option>
                      <option value="Todavía no lo sé, tengo una idea">Todavía no lo sé, tengo una idea</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-details" className="block text-xs font-medium text-[#d9e4ec]">
                      Contanos brevemente tu idea (opcional)
                    </label>
                    <textarea
                      id="contact-details"
                      rows={3}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Ej: Tengo un servicio de construcciones y quiero mostrar mis trabajos y recibir consultas..."
                      className="mt-1 w-full rounded-xl border border-[#ffe0a4]/20 bg-[#132635] px-3.5 py-2.5 text-sm text-[#fffaf0] placeholder:text-[#8aa4b8] focus:border-[#ffd36d] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                  <button
                    type="submit"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#f5b942] to-[#ffd36d] px-4 py-2.5 text-sm font-extrabold text-[#132635] shadow-[0_4px_0_#b9831e] transition-all hover:brightness-105"
                  >
                    <Send className="h-4 w-4" />
                    Enviar por WhatsApp
                  </button>
                  <a
                    href={`mailto:${siteConfig.contact.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10"
                  >
                    <Mail className="h-4 w-4" />
                    Abrir Email
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
