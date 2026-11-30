import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink, Eye, Lock } from 'lucide-react';
import { siteConfig } from '../config/site';
import { trackProjectDemoClick } from '../utils/analytics';
import WhatsAppButton from './WhatsAppButton';

export default function ProjectsCarousel({ projects, onSelect }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  const total = projects.length;
  const current = projects[index];

  const goTo = (nextIdx, dir) => {
    setDirection(dir);
    setIndex((nextIdx + total) % total);
  };

  const next = () => goTo(index + 1, 1);
  const prev = () => goTo(index - 1, -1);

  useEffect(() => {
    if (paused || total <= 1) return;
    const timer = setInterval(() => {
      setDirection(1);
      setIndex((i) => (i + 1) % total);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused, total]);

  const handleDragEnd = (_, info) => {
    if (info.offset.x < -50) next();
    else if (info.offset.x > 50) prev();
  };

  if (!current) return null;

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative"
    >
      <div className="overflow-hidden rounded-3xl border border-[#60a5fa]/25 bg-[#0b1a4d]/90 shadow-2xl shadow-black/45 backdrop-blur-md">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current.id}
            custom={direction}
            initial={{ opacity: 0, x: direction > 0 ? 48 : -48 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction > 0 ? -48 : 48 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={handleDragEnd}
            className="grid cursor-grab active:cursor-grabbing lg:grid-cols-12"
          >
            {/* Large visual screenshot */}
            <button
              type="button"
              onClick={() => onSelect && onSelect(current)}
              className="group relative aspect-[16/10] w-full overflow-hidden bg-[#04091e] text-left focus:outline-none lg:col-span-7 lg:aspect-auto lg:min-h-[380px]"
            >
              <img
                src={current.image}
                alt={`Captura de ${current.name}`}
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050c26]/80 via-transparent to-black/25" />

              <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
                <span className="rounded-full border border-[#60a5fa]/30 bg-[#050c26]/85 px-3 py-1 text-xs font-semibold text-[#2ee8b7] backdrop-blur-md">
                  {current.categoryLabel}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/40 bg-[#050c26]/85 px-3 py-1 text-xs font-semibold text-emerald-300 backdrop-blur-md">
                  {current.privateSystem && <Lock className="h-3 w-3" />}
                  {current.badge}
                </span>
              </div>

              <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#2ee8b7]/40 bg-[#050c26]/90 px-4 py-2 text-xs font-bold text-[#ffffff] shadow-xl backdrop-blur-md">
                  <Eye className="h-4 w-4 text-[#2ee8b7]" />
                  Probar interactivo aquí
                </span>
              </div>
            </button>

            {/* Right editorial info */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#2ee8b7]">
                  Proyecto {index + 1} de {total} · {current.planMatch}
                </p>
                <h3 className="mt-2 text-2xl font-extrabold text-[#ffffff] sm:text-3xl">
                  {current.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#dbeafe] sm:text-base">
                  {current.summary}
                </p>

                <div className="mt-5 space-y-2.5 rounded-2xl border border-[#60a5fa]/15 bg-[#04091e]/80 p-4 text-xs leading-relaxed">
                  <p className="text-[#bfdbfe]">
                    <strong className="text-[#2ee8b7]">Solución:</strong> {current.solution}
                  </p>
                  <p className="text-[#bfdbfe]">
                    <strong className="text-[#2ee8b7]">Resultado:</strong> {current.result}
                  </p>
                  {current.privateSystem && (
                    <p className="flex items-start gap-1.5 pt-1 text-amber-200">
                      <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" />
                      <span>Acceso interno con usuario y contraseña (el enlace público llega solo al login).</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={current.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackProjectDemoClick(current.name, current.liveUrl)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#60a5fa]/30 bg-[#050c26]/80 px-4 py-2.5 text-sm font-semibold text-[#ffffff] transition-colors hover:border-[#2ee8b7]/60 hover:bg-[#122870]"
                >
                  <span>{current.privateSystem ? 'Ver login' : 'Abrir web'}</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
                <WhatsAppButton
                  message={siteConfig.whatsappMessages.project(current.name)}
                  source="home_projects_carousel"
                  detail={current.name}
                  size="sm"
                  className="flex-1 py-2.5"
                >
                  Quiero algo así
                </WhatsAppButton>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls: Prev/Next + Dots */}
      <div className="mt-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          {projects.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => goTo(i, i > index ? 1 : -1)}
              aria-label={`Ver proyecto ${p.name}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === index
                  ? 'w-9 bg-[#2ee8b7] shadow-[0_0_10px_rgba(255,211,109,0.6)]'
                  : 'w-2.5 bg-[#60a5fa]/25 hover:bg-[#60a5fa]/50'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Proyecto anterior"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#60a5fa]/25 bg-[#0b1a4d] text-[#ffffff] transition-colors hover:border-[#2ee8b7] hover:bg-[#122870]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Proyecto siguiente"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#60a5fa]/25 bg-[#0b1a4d] text-[#ffffff] transition-colors hover:border-[#2ee8b7] hover:bg-[#122870]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
