import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  Globe2,
  ExternalLink,
  CheckCircle2,
  ArrowLeft,
  Sparkles,
  Mail,
  MonitorPlay,
  Image as ImageIcon,
} from 'lucide-react';
import { siteConfig } from '../config/site';
import { projects, educationalIdeas } from '../data/projects';
import { trackProjectDemoClick } from '../utils/analytics';
import WhatsAppButton from '../components/WhatsAppButton';

export default function EducationalPage() {
  const planisferio = projects.find((p) => p.featuredEducational);
  const [livePreview, setLivePreview] = useState(false);

  useEffect(() => {
    document.title = 'Proyectos Educativos Interactivos | GA Studio';
  }, []);

  return (
    <main className="bg-[#0d1b26]">
      {/* Hero educativo con fondo visual */}
      <section className="relative overflow-hidden border-b border-[#ffe0a4]/20 pb-14 pt-12 sm:pb-20 sm:pt-16">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <img
            src="/images/projects/planisferio-interactivo.png"
            alt=""
            className="h-full w-full object-cover object-center opacity-25 blur-[2px] scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0d1b26]/82 via-[#0d1b26]/86 to-[#0d1b26]" />
        </div>

        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#b9ccd9] transition-colors hover:text-[#fffaf0]"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al inicio
          </Link>

          <div className="mt-6 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#ffd36d]/35 bg-[#ffd36d]/12 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#ffd36d]">
              <GraduationCap className="h-4 w-4" />
              Para docentes, escuelas y estudiantes
            </span>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[#fffaf0] sm:text-5xl">
              ¿Tenés una idea para enseñar de una manera diferente?
            </h1>

            <p className="mt-5 text-base leading-relaxed text-[#d9e4ec] sm:text-lg">
              En <strong className="text-[#fffaf0]">GA Studio</strong> convertimos contenidos
              escolares en{' '}
              <strong className="font-semibold text-[#ffd36d]">
                herramientas digitales interactivas
              </strong>{' '}
              pensadas para usar en el aula, proyectar en clase, compartir por celular o presentar
              en ferias escolares.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton
                message={siteConfig.whatsappMessages.educational}
                source="edu_page_hero"
                variant="edu"
                size="lg"
              >
                Contanos tu idea educativa
              </WhatsAppButton>

              {planisferio && (
                <a
                  href={planisferio.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackProjectDemoClick(planisferio.name, planisferio.liveUrl)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#ffe0a4]/30 bg-[#132635]/80 px-6 py-3.5 text-base font-semibold text-[#fffaf0] transition-colors hover:border-[#ffd36d]/60 hover:bg-[#1b364b]"
                >
                  <span>Abrir Planisferio en pantalla completa</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Caso destacado con captura real + preview interactivo */}
      {planisferio && (
        <section className="py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-[#ffd36d]/30 bg-[#132635]/95 p-6 shadow-2xl shadow-black/35 sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#ffd36d]">
                    <Globe2 className="h-4 w-4" />
                    Proyecto destacado real
                  </span>
                  <h2 className="mt-1 text-2xl font-extrabold text-[#fffaf0] sm:text-3xl">
                    {planisferio.name}
                  </h2>
                </div>

                <div className="inline-flex rounded-xl border border-[#ffe0a4]/20 bg-[#0d1b26] p-1">
                  <button
                    type="button"
                    onClick={() => setLivePreview(false)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold ${
                      !livePreview
                        ? 'bg-[#ffd36d] text-[#132635]'
                        : 'text-[#b9ccd9] hover:text-[#fffaf0]'
                    }`}
                  >
                    <ImageIcon className="h-3.5 w-3.5" />
                    Captura
                  </button>
                  <button
                    type="button"
                    onClick={() => setLivePreview(true)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold ${
                      livePreview
                        ? 'bg-[#ffd36d] text-[#132635]'
                        : 'text-[#b9ccd9] hover:text-[#fffaf0]'
                    }`}
                  >
                    <MonitorPlay className="h-3.5 w-3.5" />
                    Probar interactivo aquí
                  </button>
                </div>
              </div>

              <div className="mt-5 overflow-hidden rounded-2xl border border-[#ffe0a4]/18 bg-[#09141d]">
                {!livePreview ? (
                  <img
                    src={planisferio.image}
                    alt={`Captura de ${planisferio.name}`}
                    className="max-h-[420px] w-full object-cover object-top"
                  />
                ) : (
                  <iframe
                    src={planisferio.liveUrl}
                    title="Vista previa interactiva del Planisferio"
                    className="h-[440px] w-full border-0 bg-white"
                  />
                )}
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-[#ffe0a4]/15 bg-[#0d1b26] p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#ffd36d]">
                    Desafío
                  </p>
                  <p className="mt-1.5 text-sm text-[#d1dfe9]">{planisferio.problem}</p>
                </div>
                <div className="rounded-2xl border border-[#ffe0a4]/15 bg-[#0d1b26] p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#ffd36d]">
                    Solución
                  </p>
                  <p className="mt-1.5 text-sm text-[#d1dfe9]">{planisferio.solution}</p>
                </div>
                <div className="rounded-2xl border border-[#ffe0a4]/15 bg-[#0d1b26] p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#ffd36d]">
                    En el aula
                  </p>
                  <p className="mt-1.5 text-sm text-[#d1dfe9]">{planisferio.result}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Qué podemos construir */}
      <section className="border-t border-[#ffe0a4]/12 bg-[#0f202d] py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#ffd36d]/35 bg-[#ffd36d]/12 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#ffd36d]">
              <Sparkles className="h-3.5 w-3.5" />
              Posibilidades
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-[#fffaf0]">
              Qué tipo de proyectos educativos desarrollamos
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {educationalIdeas.map((idea) => (
              <div
                key={idea}
                className="flex items-start gap-3 rounded-2xl border border-[#ffe0a4]/16 bg-[#132635] p-5"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#ffd36d]" />
                <p className="text-sm font-medium text-[#e1ebf2] sm:text-base">{idea}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-3xl border border-[#ffd36d]/30 bg-gradient-to-r from-[#193347] via-[#132635] to-[#0f202d] p-6 text-center sm:p-10">
            <h3 className="text-2xl font-extrabold text-[#fffaf0] sm:text-3xl">
              ¿Tenés un tema o actividad en mente?
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#d1dfe9] sm:text-base">
              Contanos de qué materia es y qué te gustaría lograr con tus estudiantes. Lo pensamos
              juntos con Gabriel sin compromiso.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <WhatsAppButton
                message={siteConfig.whatsappMessages.educational}
                source="edu_page_final_cta"
                variant="edu"
                size="lg"
              >
                Hablar por WhatsApp
              </WhatsAppButton>
              <a
                href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
                  'Consulta por proyecto educativo interactivo'
                )}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#ffe0a4]/30 bg-[#0d1b26]/80 px-5 py-3.5 text-sm font-semibold text-[#fffaf0] transition-colors hover:border-[#ffd36d]/60 hover:bg-[#1b364b]"
              >
                <Mail className="h-4 w-4 text-[#ffd36d]" />
                Consultar por Email
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
