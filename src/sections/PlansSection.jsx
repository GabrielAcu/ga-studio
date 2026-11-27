import { plans, planComparison, plansConfig } from '../data/plans';
import SectionHeading from '../components/SectionHeading';
import PlanCard from '../components/PlanCard';

export default function PlansSection() {
  return (
    <section id="planes" className="scroll-mt-20 border-t border-white/6 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Planes"
          title="Elegí el nivel que mejor acompaña tu momento"
          subtitle="Los planes sirven como guía para orientarte, no como una cárcel. Si necesitás combinar funciones o hacer algo distinto, lo armamos a medida."
        />

        {/* 4 Plans Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {plans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">{plansConfig.currencyNote}</p>

        {/* Simple non-technical comparison table */}
        <div className="mt-14 overflow-hidden rounded-2xl border border-white/10 bg-[#13131a]">
          <div className="border-b border-white/8 px-6 py-4">
            <h3 className="text-base font-bold text-white">
              ¿Dudas sobre cuál elegir? Guía rápida en 10 segundos
            </h3>
          </div>
          <div className="divide-y divide-white/8">
            {planComparison.map((row) => (
              <div
                key={row.plan}
                className="flex flex-col justify-between gap-2 px-6 py-4 sm:flex-row sm:items-center"
              >
                <span className="text-sm text-slate-300">{row.need}</span>
                <span className="inline-flex w-fit items-center rounded-full border border-violet-500/30 bg-violet-500/15 px-3 py-1 text-xs font-bold text-violet-200">
                  Plan {row.plan}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
