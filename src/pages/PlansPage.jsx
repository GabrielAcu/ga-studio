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
    document.title = 'Planes y Precios | GA Studio';
  }, []);

  return (
    <main className="bg-[#050c26]">
      <section className="relative overflow-hidden border-b border-[#60a5fa]/15 py-14 sm:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <img
            src="/images/hero-bg.jpg"
            alt=""
            className="h-full w-full object-cover object-center brightness-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050c26]/70 via-[#050c26]/84 to-[#050c26]" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Planes y precios claros"
              title="Elegí el nivel ideal para tu proyecto"
              subtitle={plansConfig.guarantee}
            />
          </Reveal>
        </div>
      </section>

      <section className="bg-crimson-mesh py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* 1. Los 4 planes primero (sin distracciones antes de ver precios) */}
          <StaggerGrid className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {plans.map((plan) => (
              <StaggerItem key={plan.id}>
                <PlanCard plan={plan} />
              </StaggerItem>
            ))}
          </StaggerGrid>

          <p className="mt-6 text-center text-xs text-[#93c5fd]">{plansConfig.currencyNote}</p>

          {/* 2. Recomendador interactivo */}
          <Reveal delay={0.08} className="mt-12">
            <PlanRecommender />
          </Reveal>

          {/* 3. Arbolito navideño con regalos DEBAJO de los planes */}
          {showXmasDemo ? (
            <Reveal delay={0.05} className="mt-12">
              <XmasPlansTree />
            </Reveal>
          ) : (
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => setShowXmasDemo(true)}
                className="inline-flex items-center gap-2 rounded-full border border-[#2ee8b7]/35 bg-[#2ee8b7]/10 px-4 py-2 text-xs font-semibold text-[#2ee8b7] backdrop-blur-md transition-all hover:bg-[#2ee8b7]/20"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Ver demo de campaña navideña con regalos interactivos
              </button>
            </div>
          )}

          {/* 4. Comparativa simple */}
          <Reveal className="mt-12 overflow-hidden rounded-2xl border border-[#60a5fa]/18 bg-[#0b1a4d]/90">
            <div className="border-b border-[#60a5fa]/12 px-6 py-4">
              <h3 className="text-base font-bold text-[#ffffff]">
                Comparativa rápida en lenguaje simple
              </h3>
            </div>
            <div className="divide-y divide-[#60a5fa]/10">
              {planComparison.map((row) => (
                <div
                  key={row.plan}
                  className="flex flex-col justify-between gap-2 px-6 py-4 sm:flex-row sm:items-center"
                >
                  <span className="text-sm text-[#dbeafe]">{row.need}</span>
                  <span className="inline-flex w-fit items-center rounded-full border border-[#2ee8b7]/35 bg-[#2ee8b7]/15 px-3 py-1 text-xs font-bold text-[#2ee8b7]">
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
