import { Link } from 'react-router-dom';
import { GraduationCap, ExternalLink, ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/site';
import { projects } from '../data/projects';
import { trackProjectDemoClick } from '../utils/analytics';
import WhatsAppButton from '../components/WhatsAppButton';

export default function EduHighlightSection() {
  const planisferio = projects.find((p) => p.featuredEducational);

  return (
    <section className="border-t border-amber-400/15 bg-gradient-to-b from-[#131018] via-[#101018] to-[#0a0a0f] py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-amber-400/25 bg-[#14131c] p-6 sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Left content */}
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300">
                <GraduationCap className="h-4 w-4" />
                Apartado especial para docentes
              </span>

              <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                De una idea para el aula a una experiencia interactiva.
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Transformamos contenidos escolares en{' '}
                <strong className="font-semibold text-white">
                  mapas interactivos, trivias, líneas de tiempo y recursos digitales
                </strong>{' '}
                para usar en clase, exposiciones o trabajar con estudiantes.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <WhatsAppButton
                  message={siteConfig.whatsappMessages.educational}
                  source="edu_highlight_home"
                  variant="edu"
                >
                  Tengo una idea educativa
                </WhatsAppButton>

                <Link
                  to="/educativo"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-amber-400/30 bg-amber-400/10 px-5 py-3 text-sm font-semibold text-amber-200 transition-colors hover:bg-amber-400/15 sm:text-base"
                >
                  <span>Explorar sección educativa</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right spotlight card with real Planisferio screenshot */}
            {planisferio && (
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-amber-400/25 bg-[#0d0d14]">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0a0a0f]">
                    <img
                      src={planisferio.image}
                      alt={`Captura de ${planisferio.name}`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                    <span className="absolute right-3 top-3 rounded-full border border-emerald-400/40 bg-[#0a0a0f]/80 px-2.5 py-0.5 text-xs font-semibold text-emerald-300 backdrop-blur-md">
                      Online
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-white">{planisferio.name}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      Mapa web interactivo para explorar continentes y países en el aula.
                    </p>
                    <a
                      href={planisferio.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackProjectDemoClick(planisferio.name, planisferio.liveUrl)}
                      className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-slate-200"
                    >
                      <span>Probar Planisferio en vivo</span>
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
