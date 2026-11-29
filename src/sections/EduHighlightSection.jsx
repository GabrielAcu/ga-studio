import { Link } from 'react-router-dom';
import { GraduationCap, ExternalLink, ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/site';
import { projects } from '../data/projects';
import { trackProjectDemoClick } from '../utils/analytics';
import WhatsAppButton from '../components/WhatsAppButton';

export default function EduHighlightSection() {
  const planisferio = projects.find((p) => p.featuredEducational);

  return (
    <section className="border-t border-[#60a5fa]/18 bg-gradient-to-b from-[#081442] via-[#071238] to-[#050c26] py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-[#2ee8b7]/30 bg-[#0b1a4d]/95 p-6 shadow-2xl shadow-black/35 sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#2ee8b7]/35 bg-[#2ee8b7]/12 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#2ee8b7]">
                <GraduationCap className="h-4 w-4" />
                Apartado especial para docentes
              </span>

              <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-[#ffffff] sm:text-4xl">
                De una idea para el aula a una experiencia interactiva.
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[#dbeafe] sm:text-base">
                Transformamos contenidos escolares en{' '}
                <strong className="font-semibold text-[#ffffff]">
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
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#2ee8b7]/35 bg-[#2ee8b7]/10 px-5 py-3 text-sm font-semibold text-[#2ee8b7] transition-colors hover:bg-[#2ee8b7]/20 sm:text-base"
                >
                  <span>Explorar sección educativa</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {planisferio && (
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-[#2ee8b7]/30 bg-[#050c26]">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#04091e]">
                    <img
                      src={planisferio.image}
                      alt={`Captura de ${planisferio.name}`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                    <span className="absolute right-3 top-3 rounded-full border border-emerald-400/40 bg-[#050c26]/85 px-2.5 py-0.5 text-xs font-semibold text-emerald-300 backdrop-blur-md">
                      Online
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-[#ffffff]">{planisferio.name}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#bfdbfe]">
                      Mapa web interactivo para explorar continentes y países en el aula.
                    </p>
                    <a
                      href={planisferio.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackProjectDemoClick(planisferio.name, planisferio.liveUrl)}
                      className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#ffffff] px-4 py-2.5 text-sm font-bold text-[#0b1a4d] transition-colors hover:bg-[#93c5fd]"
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
