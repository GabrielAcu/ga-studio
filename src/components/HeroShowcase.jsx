import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Monitor, Smartphone, ExternalLink } from 'lucide-react';
import { projects } from '../data/projects';
import { trackProjectDemoClick } from '../utils/analytics';
import HeroPhoneWidget from './HeroPhoneWidget';

export default function HeroShowcase() {
  const realSites = projects.slice(0, 3);
  const [siteIdx, setSiteIdx] = useState(0);
  const [view, setView] = useState('laptop'); // 'laptop' | 'phone'

  useEffect(() => {
    const timer = setInterval(() => {
      setSiteIdx((i) => (i + 1) % realSites.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [realSites.length]);

  const activeSite = realSites[siteIdx] || realSites[0];

  return (
    <div className="relative w-full">
      {/* Halo luminoso azul/menta detrás de la vitrina (estilo diseño3) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-full bg-gradient-to-tr from-[#2563eb]/35 via-[#2ee8b7]/15 to-[#facc15]/15 blur-3xl"
      />

      {/* Selector de vista */}
      <div className="relative mb-4 flex items-center justify-center">
        <div className="inline-flex rounded-full border border-blue-400/30 bg-[#04091e]/90 p-1 backdrop-blur-md">
          <button
            type="button"
            onClick={() => setView('laptop')}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
              view === 'laptop'
                ? 'bg-[#2ee8b7] text-[#050c26] shadow'
                : 'text-blue-100/80 hover:text-white'
            }`}
          >
            <Monitor className="h-3.5 w-3.5" />
            <span>Webs reales ({realSites.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setView('phone')}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
              view === 'phone'
                ? 'bg-[#2ee8b7] text-[#050c26] shadow'
                : 'text-blue-100/80 hover:text-white'
            }`}
          >
            <Smartphone className="h-3.5 w-3.5" />
            <span>Probá tu negocio</span>
          </button>
        </div>
      </div>

      <div className="relative">
        <AnimatePresence mode="wait">
          {view === 'laptop' ? (
            <motion.div
              key="laptop-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="mx-auto max-w-[530px]"
            >
              <div className="rounded-t-2xl border-[3px] border-blue-400/35 bg-[#04091e] p-2 shadow-[0_24px_60px_rgba(3,10,38,0.85)]">
                <div className="mb-2 flex items-center justify-between gap-2 rounded-lg bg-[#0b1a4d] px-3 py-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/85" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#facc15]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#2ee8b7]" />
                  </div>
                  <span className="truncate text-[11px] font-medium text-blue-100/80">
                    {activeSite.liveUrl.replace(/^https?:\/\//, '')}
                  </span>
                  <a
                    href={activeSite.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackProjectDemoClick(activeSite.name, activeSite.liveUrl)}
                    aria-label={`Abrir ${activeSite.name}`}
                    className="text-[#2ee8b7] hover:text-white"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>

                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#060f30]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeSite.id}
                      src={activeSite.image}
                      alt={`Web real desarrollada por GA Studio: ${activeSite.name}`}
                      initial={{ opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.35 }}
                      className="h-full w-full object-cover object-top"
                    />
                  </AnimatePresence>

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#04091e]/95 via-[#04091e]/55 to-transparent p-3.5">
                    <span className="inline-block rounded-full bg-[#2ee8b7]/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#2ee8b7]">
                      {activeSite.categoryLabel} · {activeSite.badge}
                    </span>
                    <p className="mt-1 text-sm font-extrabold text-white">{activeSite.name}</p>
                  </div>
                </div>
              </div>

              <div className="mx-auto h-3 w-[94%] rounded-b-xl bg-gradient-to-b from-[#3b5bdb]/70 to-[#0b1a4d] shadow-lg" />

              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                {realSites.map((site, idx) => (
                  <button
                    key={site.id}
                    type="button"
                    onClick={() => setSiteIdx(idx)}
                    className={`rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
                      idx === siteIdx
                        ? 'bg-[#facc15] text-[#050c26]'
                        : 'border border-blue-400/25 bg-[#0b1a4d]/80 text-blue-100 hover:border-[#2ee8b7]/60'
                    }`}
                  >
                    {site.name}
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="phone-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <HeroPhoneWidget />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
