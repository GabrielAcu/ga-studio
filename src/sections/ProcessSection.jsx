import { workSteps } from '../data/services';
import SectionHeading from '../components/SectionHeading';

export default function ProcessSection() {
  return (
    <section id="proceso" className="scroll-mt-20 border-t border-[#ffe0a4]/12 bg-[#0f202d] py-20">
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
              className="rounded-2xl border border-[#ffe0a4]/16 bg-[#132635]/90 p-6 transition-colors hover:border-[#ffd36d]/45"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#ffd36d]/15 text-sm font-extrabold text-[#ffd36d]">
                {step.number}
              </span>
              <h3 className="mt-4 text-lg font-bold text-[#fffaf0]">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#d1dfe9]">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
