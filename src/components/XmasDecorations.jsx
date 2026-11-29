import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, X, Snowflake, Gift } from 'lucide-react';
import SantaSleighSvg from './SantaSleighSvg';
import {
  buildPineGarlandSVG,
  buildSidePineBranchSVG,
  buildSnowBankSVG,
} from '../utils/xmasSvg';
import { isChristmasSeason } from '../utils/season';
import WhatsAppButton from './WhatsAppButton';

const snowflakes = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: `${(i * 4.2) % 100}%`,
  delay: (i % 6) * 0.75,
  duration: 6 + (i % 5) * 1.4,
  size: 10 + (i % 3) * 5,
}));

export default function XmasDecorations({ festiveMode, setFestiveMode, triggerSignal }) {
  const [flying, setFlying] = useState(false);
  const [bannerOpen, setBannerOpen] = useState(false);
  const [vw, setVw] = useState(() => (typeof window !== 'undefined' ? window.innerWidth : 1280));
  const inSeason = isChristmasSeason();

  useEffect(() => {
    const onResize = () => setVw(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const garlandMarkup = useMemo(
    () => buildPineGarlandSVG(Math.min(1600, Math.max(640, vw))),
    [vw]
  );
  const leftBranch = useMemo(() => buildSidePineBranchSVG('left'), []);
  const rightBranch = useMemo(() => buildSidePineBranchSVG('right'), []);
  const snowBank = useMemo(() => buildSnowBankSVG(), []);

  const runSleighSequence = () => {
    setFlying(true);
    setTimeout(() => {
      setFestiveMode(true);
    }, 1700);
    setTimeout(() => {
      setFlying(false);
      setBannerOpen(true);
    }, 4300);
  };

  useEffect(() => {
    if (!inSeason) return;
    const alreadyPlayed = sessionStorage.getItem('ga_xmas_sleigh_played');
    if (alreadyPlayed) return;

    const timer = setTimeout(() => {
      sessionStorage.setItem('ga_xmas_sleigh_played', '1');
      runSleighSequence();
    }, 10000);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inSeason]);

  useEffect(() => {
    if (triggerSignal > 0) {
      runSleighSequence();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [triggerSignal]);

  const disableFestive = () => {
    setFestiveMode(false);
    setBannerOpen(false);
    setFlying(false);
  };

  return (
    <>
      <AnimatePresence>
        {festiveMode && (
          <>
            {/* Guirnalda superior tupida con cinta roja, destellos cálidos y pelotitas rayadas */}
            <motion.div
              initial={{ opacity: 0, y: -24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.6 }}
              className="pointer-events-none fixed left-0 right-0 top-[64px] z-[48] overflow-visible"
              dangerouslySetInnerHTML={{ __html: garlandMarkup }}
            />

            {/* Bordes laterales de pino con cinta roja y destellos (PC, estilo diseño_navidad1) */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.6 }}
              className="pointer-events-none fixed bottom-0 left-0 top-[76px] z-[46] hidden w-16 xl:block"
              dangerouslySetInnerHTML={{ __html: leftBranch }}
            />
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.6 }}
              className="pointer-events-none fixed bottom-0 right-0 top-[76px] z-[46] hidden w-16 xl:block"
              dangerouslySetInnerHTML={{ __html: rightBranch }}
            />

            {/* Banco de nieve suave en el borde inferior */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.6 }}
              className="pointer-events-none fixed bottom-0 left-0 right-0 z-[43]"
              dangerouslySetInnerHTML={{ __html: snowBank }}
            />

            {/* Nevada suave */}
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 z-[44] overflow-hidden"
            >
              {snowflakes.map((flake) => (
                <motion.span
                  key={flake.id}
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: '105vh', opacity: [0, 0.78, 0.78, 0] }}
                  transition={{
                    duration: flake.duration,
                    delay: flake.delay,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  style={{ left: flake.left, fontSize: flake.size }}
                  className="absolute select-none text-white/80"
                >
                  ❄
                </motion.span>
              ))}
            </div>
          </>
        )}
      </AnimatePresence>

      {/* Vuelo de Papá Noel con 6 renos */}
      <AnimatePresence>
        {flying && (
          <motion.div
            initial={{ x: '-55vw', y: '26vh', rotate: -8, scale: 0.85, opacity: 0 }}
            animate={{
              x: ['-55vw', '18vw', '115vw'],
              y: ['26vh', '14vh', '6vh'],
              rotate: [-8, -2, -10],
              scale: [0.85, 1.05, 0.92],
              opacity: [0, 1, 1, 0],
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 4.1, ease: 'easeInOut' }}
            className="pointer-events-none fixed left-0 top-0 z-[80] w-[320px] sm:w-[480px] md:w-[560px]"
          >
            <SantaSleighSvg className="w-full h-auto drop-shadow-[0_12px_28px_rgba(250,204,21,0.5)]" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Aviso elegante que no tapa el botón flotante de WhatsApp */}
      <AnimatePresence>
        {bannerOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            className="fixed left-4 right-4 top-20 z-[65] mx-auto max-w-lg rounded-2xl border-2 border-[#facc15]/60 bg-gradient-to-br from-[#6b0d1c] via-[#470916] to-[#0b1a4d] p-5 shadow-2xl shadow-black/75 backdrop-blur-xl sm:bottom-6 sm:left-6 sm:right-auto sm:top-auto"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#facc15]/50 bg-[#facc15]/15 px-3 py-1 text-xs font-bold text-[#fde047]">
                <Gift className="h-3.5 w-3.5" />
                {inSeason ? 'Especial Navidad · Regalos activos' : 'Demo de Campaña Navideña'}
              </span>
              <button
                type="button"
                onClick={() => setBannerOpen(false)}
                aria-label="Cerrar aviso"
                className="rounded-lg p-1 text-white/75 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <h3 className="mt-3 text-lg font-extrabold text-white">
              ¡Llegaron los regalos navideños a nuestros planes!
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-amber-50/90 sm:text-sm">
              Así podemos ambientar también <strong className="text-[#fde047]">tu propia web</strong> en
              fechas especiales. Entrá a <strong>Planes</strong> y abrí cualquiera de los 3 regalos al
              pie del arbolito.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <Link
                to="/planes#navidad-planes"
                onClick={() => setBannerOpen(false)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#facc15] px-4 py-2 text-xs font-extrabold text-[#050c26] shadow-md hover:bg-[#fde047] sm:text-sm"
              >
                <Gift className="h-4 w-4" />
                Abrir regalos en Planes
              </Link>

              <WhatsAppButton
                message="¡Hola Gabriel! Vi la ambientación navideña en GA Studio y me gustaría una página interactiva así."
                source="xmas_sleigh_banner"
                variant="outline"
                size="sm"
              >
                Quiero esto en mi web
              </WhatsAppButton>

              <button
                type="button"
                onClick={disableFestive}
                className="inline-flex items-center gap-1 text-xs text-white/75 hover:text-white"
              >
                <Snowflake className="h-3.5 w-3.5" />
                Desactivar
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {festiveMode && !bannerOpen && (
        <button
          type="button"
          onClick={disableFestive}
          className="fixed bottom-5 left-5 z-50 inline-flex items-center gap-2 rounded-full border border-[#facc15]/50 bg-[#5e0c1a]/92 px-3.5 py-2 text-xs font-semibold text-[#fde047] shadow-lg backdrop-blur-md hover:bg-[#7a1023]"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Modo Navidad · Desactivar
        </button>
      )}
    </>
  );
}
