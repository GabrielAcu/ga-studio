import { Link } from 'react-router-dom';
import { GraduationCap, ExternalLink, ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/site';
import { projects } from '../data/projects';
import { trackProjectDemoClick } from '../utils/analytics';
import WhatsAppButton from '../components/WhatsAppButton';

export default function EduHighlightSection() {
  const planisferio = projects.find((p) => p.featuredEducational);

  return (
    <section className="border-t border-[#ffe0a4]/18 bg-gradient-to-b from-[#112433] via-[#0f202d] to-[#0d1b26] py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-[#ffd36d]/30 bg-[#132635]/95 p-6 shadow-2xl shadow-black/35 sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#ffd36d]/35 bg-[#ffd36d]/12 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#ffd36d]">
                <GraduationCap className="h-4 w-4" />
                Apartado especial para docentes
              </span>

              <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-[#fffaf0] sm:text-4xl">
                De una idea para el aula a una experiencia interactiva.
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[#d9e4ec] sm:text-base">
                Transformamos contenidos escolares en{' '}
                <strong className="font-semibold text-[#fffaf0]">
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
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#ffd36d]/35 bg-[#ffd36d]/10 px-5 py-3 text-sm font-semibold text-[#ffd36d] transition-colors hover:bg-[#ffd36d]/20 sm:text-base"
                >
                  <span>Explorar sección educativa</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {planisferio && (
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-[#ffd36d]/30 bg-[#0d1b26]">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#09141d]">
                    <img
                      src={planisferio.image}
                      alt={`Captura de ${planisferio.name}`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                    <span className="absolute right-3 top-3 rounded-full border border-emerald-400/40 bg-[#0d1b26]/85 px-2.5 py-0.5 text-xs font-semibold text-emerald-300 backdrop-blur-md">
                      Online
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-[#fffaf0]">{planisferio.name}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#c7d7e2]">
                      Mapa web interactivo para explorar continentes y países en el aula.
                    </p>
                    <a
                      href={planisferio.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackProjectDemoClick(planisferio.name, planisferio.liveUrl)}
                      className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#fffaf0] px-4 py-2.5 text-sm font-bold text-[#132635] transition-colors hover:bg-[#ffe89c]"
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
