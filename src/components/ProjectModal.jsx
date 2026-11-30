import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Image as ImageIcon, MonitorPlay, Lock } from 'lucide-react';
import { siteConfig } from '../config/site';
import { trackProjectDemoClick } from '../utils/analytics';
import WhatsAppButton from './WhatsAppButton';

export default function ProjectModal({ project, onClose }) {
  const [viewMode, setViewMode] = useState('image'); // 'image' | 'live'

  useEffect(() => {
    setViewMode('image');
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`Detalle del proyecto ${project.name}`}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[#60a5fa]/25 bg-[#0b1a4d] shadow-2xl"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#60a5fa]/15 bg-[#0b1a4d]/95 px-5 py-4 backdrop-blur-md sm:px-6">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#2ee8b7]/18 px-2.5 py-0.5 text-xs font-bold text-[#2ee8b7]">
                    {project.categoryLabel}
                  </span>
                  <span className="rounded-full bg-white/8 px-2.5 py-0.5 text-xs text-[#bfdbfe]">
                    {project.badge} · {project.planMatch}
                  </span>
                </div>
                <h3 className="mt-1 text-xl font-extrabold text-[#ffffff] sm:text-2xl">
                  {project.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar ventana"
                className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Preview switcher */}
            <div className="p-5 sm:p-6">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex rounded-xl border border-[#60a5fa]/20 bg-[#050c26] p-1">
                  <button
                    type="button"
                    onClick={() => setViewMode('image')}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                      viewMode === 'image'
                        ? 'bg-[#2ee8b7] text-[#0b1a4d]'
                        : 'text-[#93c5fd] hover:text-[#ffffff]'
                    }`}
                  >
                    <ImageIcon className="h-3.5 w-3.5" />
                    {project.privateSystem ? 'Panel por dentro' : 'Captura'}
                  </button>
                  {!project.privateSystem && (
                    <button
                      type="button"
                      onClick={() => setViewMode('live')}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                        viewMode === 'live'
                          ? 'bg-[#2ee8b7] text-[#0b1a4d]'
                          : 'text-[#93c5fd] hover:text-[#ffffff]'
                      }`}
                    >
                      <MonitorPlay className="h-3.5 w-3.5" />
                      Probar interactivo aquí
                    </button>
                  )}
                </div>

                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackProjectDemoClick(project.name, project.liveUrl)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2ee8b7] hover:text-[#dbeafe]"
                >
                  <span>{project.privateSystem ? 'Ver pantalla de login online' : 'Abrir en pantalla completa'}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              {project.privateSystem && project.accessNote && (
                <div className="mb-3 flex items-start gap-2.5 rounded-2xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-xs leading-relaxed text-amber-100">
                  <Lock className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                  <p>{project.accessNote}</p>
                </div>
              )}

              <div className="overflow-hidden rounded-2xl border border-[#60a5fa]/18 bg-[#04091e]">
                {viewMode === 'image' ? (
                  <img
                    src={project.image}
                    alt={`Vista de ${project.name}`}
                    className="max-h-[420px] w-full object-cover object-top"
                  />
                ) : (
                  <div className="relative h-[420px] w-full bg-white">
                    <iframe
                      src={project.liveUrl}
                      title={`Vista previa en vivo de ${project.name}`}
                      className="h-full w-full border-0"
                    />
                  </div>
                )}
              </div>

              {/* Case study details */}
              <p className="mt-5 text-sm leading-relaxed text-[#dbeafe] sm:text-base">
                {project.summary}
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-[#60a5fa]/15 bg-[#050c26] p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#2ee8b7]">
                    Qué problema resolvía
                  </p>
                  <p className="mt-1.5 text-sm text-[#bfdbfe]">{project.problem}</p>
                </div>
                <div className="rounded-2xl border border-[#60a5fa]/15 bg-[#050c26] p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#2ee8b7]">
                    Qué se desarrolló
                  </p>
                  <p className="mt-1.5 text-sm text-[#bfdbfe]">{project.solution}</p>
                </div>
                <div className="rounded-2xl border border-[#60a5fa]/15 bg-[#050c26] p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#2ee8b7]">
                    Resultado
                  </p>
                  <p className="mt-1.5 text-sm text-[#bfdbfe]">{project.result}</p>
                </div>
              </div>

              {/* Bottom CTAs */}
              <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:justify-end">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackProjectDemoClick(project.name, project.liveUrl)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
                >
                  <span>{project.privateSystem ? 'Ver pantalla de login' : 'Ver sitio completo'}</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
                <WhatsAppButton
                  message={siteConfig.whatsappMessages.project(project.name)}
                  source="project_modal"
                  detail={project.name}
                  variant="primary"
                >
                  {project.privateSystem ? 'Pedir demo por WhatsApp' : 'Quiero algo parecido'}
                </WhatsAppButton>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
