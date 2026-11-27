import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { plans, planComparison, plansConfig } from '../data/plans';
import { isChristmasSeason } from '../utils/season';
import SectionHeading from '../components/SectionHeading';
import PlanCard from '../components/PlanCard';
import PlanRecommender from '../components/PlanRecommender';
import XmasPlansTree from '../components/XmasPlansTree';
import ProcessSection from '../sections/ProcessSection';
import { Reveal, StaggerGrid, StaggerItem } from '../components/MotionReveal';

export default function PlansPage() {
  const inSeason = isChristmasSeason();
  const [showXmasDemo, setShowXmasDemo] = useState(inSeason);

  useEffect(() => {
    document.title = 'Planes y Recomendador | GA Studio';
  }, []);

  return (
    <main className="bg-[#09090d]">
      {/* Visual Atmospheric Banner */}
      <section className="relative overflow-hidden border-b border-rose-500/15 py-14 sm:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <img
            src="/images/crimson-bg.jpg"
            alt=""
            className="h-full w-full object-cover object-center brightness-110"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#09090d]/45 via-[#14090f]/70 to-[#09090d]" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Planes"
              title="Elegí el nivel ideal para tu proyecto"
              subtitle="Los planes te ayudan a orientarte, pero si necesitás algo distinto lo armamos a medida. Probá el recomendador o compará las 4 opciones."
            />
          </Reveal>

          {showXmasDemo ? (
            <Reveal delay={0.05} className="mt-10">
              <XmasPlansTree />
            </Reveal>
          ) : (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setShowXmasDemo(true)}
                className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-400/10 px-4 py-2 text-xs font-semibold text-amber-200 backdrop-blur-md transition-all hover:bg-amber-400/20"
              >
                <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                Ver demo de campaña navideña con regalos interactivos
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="bg-crimson-mesh py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <StaggerGrid className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {plans.map((plan) => (
              <StaggerItem key={plan.id}>
                <PlanCard plan={plan} />
              </StaggerItem>
            ))}
          </StaggerGrid>

          <p className="mt-6 text-center text-xs text-slate-400">{plansConfig.currencyNote}</p>

          <Reveal delay={0.08} className="mt-12">
            <PlanRecommender />
          </Reveal>

          <Reveal className="mt-12 overflow-hidden rounded-2xl border border-white/10 bg-[#141016]/90">
            <div className="border-b border-white/8 px-6 py-4">
              <h3 className="text-base font-bold text-white">
                Comparativa rápida en lenguaje simple
              </h3>
            </div>
            <div className="divide-y divide-white/8">
              {planComparison.map((row) => (
                <div
                  key={row.plan}
                  className="flex flex-col justify-between gap-2 px-6 py-4 sm:flex-row sm:items-center"
                >
                  <span className="text-sm text-slate-300">{row.need}</span>
                  <span className="inline-flex w-fit items-center rounded-full border border-rose-500/35 bg-rose-600/20 px-3 py-1 text-xs font-bold text-rose-200">
                    Plan {row.plan}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <Reveal>
        <ProcessSection />
      </Reveal>
    </main>
  );
}
