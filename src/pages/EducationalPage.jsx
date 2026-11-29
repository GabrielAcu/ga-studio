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
    <main className="bg-[#050c26]">
      {/* Hero educativo con fondo visual */}
      <section className="relative overflow-hidden border-b border-[#60a5fa]/20 pb-14 pt-12 sm:pb-20 sm:pt-16">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <img
            src="/images/projects/planisferio-interactivo.png"
            alt=""
            className="h-full w-full object-cover object-center opacity-25 blur-[2px] scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050c26]/82 via-[#050c26]/86 to-[#050c26]" />
        </div>

        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#93c5fd] transition-colors hover:text-[#ffffff]"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al inicio
          </Link>

          <div className="mt-6 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#2ee8b7]/35 bg-[#2ee8b7]/12 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#2ee8b7]">
              <GraduationCap className="h-4 w-4" />
              Para docentes, escuelas y estudiantes
            </span>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[#ffffff] sm:text-5xl">
              ¿Tenés una idea para enseñar de una manera diferente?
            </h1>

            <p className="mt-5 text-base leading-relaxed text-[#dbeafe] sm:text-lg">
              En <strong className="text-[#ffffff]">GA Studio</strong> convertimos contenidos
              escolares en{' '}
              <strong className="font-semibold text-[#2ee8b7]">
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
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#60a5fa]/30 bg-[#0b1a4d]/80 px-6 py-3.5 text-base font-semibold text-[#ffffff] transition-colors hover:border-[#2ee8b7]/60 hover:bg-[#122870]"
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
            <div className="rounded-3xl border border-[#2ee8b7]/30 bg-[#0b1a4d]/95 p-6 shadow-2xl shadow-black/35 sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2ee8b7]">
                    <Globe2 className="h-4 w-4" />
                    Proyecto destacado real
                  </span>
                  <h2 className="mt-1 text-2xl font-extrabold text-[#ffffff] sm:text-3xl">
                    {planisferio.name}
                  </h2>
                </div>

                <div className="inline-flex rounded-xl border border-[#60a5fa]/20 bg-[#050c26] p-1">
                  <button
                    type="button"
                    onClick={() => setLivePreview(false)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold ${
                      !livePreview
                        ? 'bg-[#2ee8b7] text-[#0b1a4d]'
                        : 'text-[#93c5fd] hover:text-[#ffffff]'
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
                        ? 'bg-[#2ee8b7] text-[#0b1a4d]'
                        : 'text-[#93c5fd] hover:text-[#ffffff]'
                    }`}
                  >
                    <MonitorPlay className="h-3.5 w-3.5" />
                    Probar interactivo aquí
                  </button>
                </div>
              </div>

              <div className="mt-5 overflow-hidden rounded-2xl border border-[#60a5fa]/18 bg-[#04091e]">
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
                <div className="rounded-2xl border border-[#60a5fa]/15 bg-[#050c26] p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#2ee8b7]">
                    Desafío
                  </p>
                  <p className="mt-1.5 text-sm text-[#bfdbfe]">{planisferio.problem}</p>
                </div>
                <div className="rounded-2xl border border-[#60a5fa]/15 bg-[#050c26] p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#2ee8b7]">
                    Solución
                  </p>
                  <p className="mt-1.5 text-sm text-[#bfdbfe]">{planisferio.solution}</p>
                </div>
                <div className="rounded-2xl border border-[#60a5fa]/15 bg-[#050c26] p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#2ee8b7]">
                    En el aula
                  </p>
                  <p className="mt-1.5 text-sm text-[#bfdbfe]">{planisferio.result}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Qué podemos construir */}
      <section className="border-t border-[#60a5fa]/12 bg-[#071238] py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#2ee8b7]/35 bg-[#2ee8b7]/12 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#2ee8b7]">
              <Sparkles className="h-3.5 w-3.5" />
              Posibilidades
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-[#ffffff]">
              Qué tipo de proyectos educativos desarrollamos
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {educationalIdeas.map((idea) => (
              <div
                key={idea}
                className="flex items-start gap-3 rounded-2xl border border-[#60a5fa]/16 bg-[#0b1a4d] p-5"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2ee8b7]" />
                <p className="text-sm font-medium text-[#eff6ff] sm:text-base">{idea}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-3xl border border-[#2ee8b7]/30 bg-gradient-to-r from-[#102466] via-[#0b1a4d] to-[#071238] p-6 text-center sm:p-10">
            <h3 className="text-2xl font-extrabold text-[#ffffff] sm:text-3xl">
              ¿Tenés un tema o actividad en mente?
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#bfdbfe] sm:text-base">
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
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#60a5fa]/30 bg-[#050c26]/80 px-5 py-3.5 text-sm font-semibold text-[#ffffff] transition-colors hover:border-[#2ee8b7]/60 hover:bg-[#122870]"
              >
                <Mail className="h-4 w-4 text-[#2ee8b7]" />
                Consultar por Email
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
