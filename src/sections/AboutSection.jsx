import { useState } from 'react';
import { CheckCircle2, MapPin, Github, Linkedin } from 'lucide-react';
import { siteConfig } from '../config/site';
import { whyUsPoints } from '../data/services';
import SectionHeading from '../components/SectionHeading';

export default function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="sobre-mi" className="scroll-mt-20 border-t border-[#60a5fa]/12 bg-[#071238] py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Profile card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-[#60a5fa]/22 bg-[#0b1a4d] p-6 shadow-xl shadow-black/30 sm:p-8">
              <div className="flex items-center gap-4">
                {!imgError ? (
                  <img
                    src={siteConfig.avatarUrl}
                    alt="Foto de Gabriel Acuña, fundador de GA Studio"
                    loading="lazy"
                    onError={() => setImgError(true)}
                    className="h-20 w-20 rounded-2xl border-2 border-[#2ee8b7]/60 object-cover"
                  />
                ) : (
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl border-2 border-[#2ee8b7]/60 bg-[#050c26] text-2xl font-extrabold text-[#2ee8b7]">
                    {siteConfig.monogram}
                  </div>
                )}

                <div>
                  <h3 className="text-xl font-extrabold text-[#ffffff]">Gabriel Acuña</h3>
                  <p className="text-sm font-semibold text-[#2ee8b7]">
                    Fundador de {siteConfig.brandName} · Full Stack
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1 text-xs text-[#93c5fd]">
                    <MapPin className="h-3.5 w-3.5 text-[#2ee8b7]" />
                    {siteConfig.location}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#dbeafe]">
                Al frente de <strong className="text-[#ffffff]">{siteConfig.brandName}</strong>{' '}
                diseño y programo páginas web, catálogos comerciales, sistemas de gestión y
                proyectos educativos interactivos. Mi objetivo es que cualquier emprendedor, negocio
                o docente hable directamente conmigo y transforme su idea en una herramienta que
                realmente funcione.
              </p>

              <div className="mt-5 flex items-center gap-3 border-t border-[#60a5fa]/15 pt-5">
                <a
                  href={siteConfig.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#60a5fa]/20 bg-[#050c26]/80 px-3.5 py-2 text-xs font-semibold text-[#ffffff] hover:border-[#2ee8b7]/60"
                >
                  <Github className="h-4 w-4 text-[#2ee8b7]" />
                  GitHub
                </a>
                <a
                  href={siteConfig.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#60a5fa]/20 bg-[#050c26]/80 px-3.5 py-2 text-xs font-semibold text-[#ffffff] hover:border-[#2ee8b7]/60"
                >
                  <Linkedin className="h-4 w-4 text-[#2ee8b7]" />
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
              subtitle="En GA Studio no hablás con un bot ni con intermediarios: charlamos directo sobre tu proyecto y lo construimos paso a paso."
            />

            <div className="mt-8 space-y-3.5">
              {whyUsPoints.map((point) => (
                <div
                  key={point.title}
                  className="flex items-start gap-3.5 rounded-xl border border-[#60a5fa]/14 bg-[#0b1a4d]/80 p-4"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2ee8b7]" />
                  <div>
                    <h4 className="text-sm font-bold text-[#ffffff] sm:text-base">{point.title}</h4>
                    <p className="mt-0.5 text-sm text-[#bfdbfe]">{point.description}</p>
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
