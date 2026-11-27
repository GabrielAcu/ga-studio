import { useState } from 'react';
import { CheckCircle2, MapPin, Github, Linkedin } from 'lucide-react';
import { siteConfig } from '../config/site';
import { whyUsPoints } from '../data/services';
import SectionHeading from '../components/SectionHeading';

export default function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="sobre-mi" className="scroll-mt-20 border-t border-white/6 bg-[#0d0d14] py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Profile card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-white/10 bg-[#13131a] p-6 sm:p-8">
              <div className="flex items-center gap-4">
                {!imgError ? (
                  <img
                    src={siteConfig.avatarUrl}
                    alt={`Foto de ${siteConfig.brandName}`}
                    loading="lazy"
                    onError={() => setImgError(true)}
                    className="h-20 w-20 rounded-2xl border-2 border-violet-500/40 object-cover"
                  />
                ) : (
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl border-2 border-violet-500/40 bg-violet-500/15 text-2xl font-extrabold text-violet-200">
                    {siteConfig.monogram}
                  </div>
                )}

                <div>
                  <h3 className="text-xl font-extrabold text-white">{siteConfig.brandName}</h3>
                  <p className="text-sm text-violet-300">Desarrollador Web Full Stack</p>
                  <p className="mt-1 inline-flex items-center gap-1 text-xs text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                    {siteConfig.location}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-300">
                Me dedico a crear páginas web, catálogos comerciales, sistemas de gestión y
                proyectos educativos interactivos. Mi objetivo es que cualquier emprendedor, negocio
                o docente pueda hablar conmigo de forma directa y transformar su idea en una
                herramienta real que funcione.
              </p>

              <div className="mt-5 flex items-center gap-3 border-t border-white/8 pt-5">
                <a
                  href={siteConfig.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 hover:bg-white/10"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
                <a
                  href={siteConfig.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 hover:bg-white/10"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* Why choose us */}
          <div className="lg:col-span-7">
            <SectionHeading
              align="left"
              eyebrow="Quién está detrás"
              title="Trato directo, trabajo real y cero promesas vacías"
              subtitle="No somos una agencia gigante donde hablás con un bot: charlamos directo sobre tu proyecto y lo construimos juntos."
            />

            <div className="mt-8 space-y-4">
              {whyUsPoints.map((point) => (
                <div
                  key={point.title}
                  className="flex items-start gap-3.5 rounded-xl border border-white/6 bg-[#13131a]/70 p-4"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  <div>
                    <h4 className="text-sm font-bold text-white sm:text-base">{point.title}</h4>
                    <p className="mt-0.5 text-sm text-slate-400">{point.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
