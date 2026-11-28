import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Monitor, Smartphone, ExternalLink } from 'lucide-react';
import { projects } from '../data/projects';
import { trackProjectDemoClick } from '../utils/analytics';
import HeroPhoneWidget from './HeroPhoneWidget';

/**
 * Muestra en los primeros 5 segundos:
 * - En PC: Una notebook elegante con tus 3 webs reales rotando en vivo + el celular interactivo.
 * - En celular: Selector rápido para alternar entre "Webs reales" y "Probar tu web en celular"
 *   sin alargar la primera pantalla.
 */
export default function HeroShowcase() {
  const realSites = projects.slice(0, 3);
  const [siteIdx, setSiteIdx] = useState(0);
  const [mobileTab, setMobileTab] = useState('laptop'); // 'laptop' | 'phone'

  useEffect(() => {
    const timer = setInterval(() => {
      setSiteIdx((i) => (i + 1) % realSites.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [realSites.length]);

  const activeSite = realSites[siteIdx] || realSites[0];

  return (
    <div className="w-full">
      {/* Selector de vista (Webs reales en Notebook vs Celular interactivo) */}
      <div className="mb-4 flex items-center justify-center">
        <div className="inline-flex rounded-full border border-[#ffe0a4]/25 bg-[#09141d]/90 p-1 backdrop-blur-md">
          <button
            type="button"
            onClick={() => setMobileTab('laptop')}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
              mobileTab === 'laptop'
                ? 'bg-[#ffd36d] text-[#132635] shadow'
                : 'text-[#d1dfe9] hover:text-[#fffaf0]'
            }`}
          >
            <Monitor className="h-3.5 w-3.5" />
            <span>Webs reales ({realSites.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileTab('phone')}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
              mobileTab === 'phone'
                ? 'bg-[#ffd36d] text-[#132635] shadow'
                : 'text-[#d1dfe9] hover:text-[#fffaf0]'
            }`}
          >
            <Smartphone className="h-3.5 w-3.5" />
            <span>Probá tu negocio</span>
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {mobileTab === 'laptop' ? (
          <motion.div
            key="laptop-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="mx-auto max-w-[520px]"
          >
            {/* MacBook / Laptop frame showing Gabriel's REAL websites */}
            <div className="rounded-t-2xl border-[3px] border-[#ffe0a4]/30 bg-[#09141d] p-2 shadow-2xl shadow-black/65">
              {/* Browser top bar */}
              <div className="mb-2 flex items-center justify-between gap-2 rounded-lg bg-[#132635] px-3 py-1.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="truncate text-[11px] font-medium text-[#b9ccd9]">
                  {activeSite.liveUrl.replace(/^https?:\/\//, '')}
                </span>
                <a
                  href={activeSite.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackProjectDemoClick(activeSite.name, activeSite.liveUrl)}
                  aria-label={`Abrir ${activeSite.name}`}
                  className="text-[#ffd36d] hover:text-[#fff0cf]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              {/* Real Website Screenshot */}
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#0d1b26]">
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

                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#09141d]/95 via-[#09141d]/50 to-transparent p-3.5">
                  <div className="flex items-end justify-between gap-2">
                    <div>
                      <span className="inline-block rounded-full bg-[#ffd36d]/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#ffd36d]">
                        {activeSite.categoryLabel} · {activeSite.badge}
                      </span>
                      <p className="mt-1 text-sm font-extrabold text-[#fffaf0]">
                        {activeSite.name}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Laptop metallic base */}
            <div className="mx-auto h-3 w-[94%] rounded-b-xl bg-gradient-to-b from-[#334e63] to-[#172b3b] shadow-lg" />

            {/* Selector pills for the 3 real websites */}
            <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2">
              {realSites.map((site, idx) => (
                <button
                  key={site.id}
                  type="button"
                  onClick={() => setSiteIdx(idx)}
                  className={`rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
                    idx === siteIdx
                      ? 'bg-[#ffd36d] text-[#132635]'
                      : 'border border-[#ffe0a4]/20 bg-[#132635]/85 text-[#c7d7e2] hover:border-[#ffd36d]/50'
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
  );
}
