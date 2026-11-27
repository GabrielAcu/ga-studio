import { workSteps } from '../data/services';
import SectionHeading from '../components/SectionHeading';

export default function ProcessSection() {
  return (
    <section id="proceso" className="scroll-mt-20 border-t border-white/6 bg-[#0d0d14] py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Cómo trabajamos"
          title="Un proceso simple, claro y acompañado de principio a fin"
          subtitle="No hace falta saber de tecnología ni tener todo resuelto el primer día. Avanzamos paso a paso para que veas tu proyecto cobrar vida."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {workSteps.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl border border-white/8 bg-[#13131a] p-6 transition-colors hover:border-violet-500/35"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-violet-500/15 text-sm font-extrabold text-violet-300">
                {step.number}
              </span>
              <h3 className="mt-4 text-lg font-bold text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
