import { workSteps } from '../data/services';
import SectionHeading from '../components/SectionHeading';

export default function ProcessSection() {
  return (
    <section id="proceso" className="scroll-mt-20 border-t border-[#60a5fa]/12 bg-[#071238] py-20">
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
              className="rounded-2xl border border-[#60a5fa]/16 bg-[#0b1a4d]/90 p-6 transition-colors hover:border-[#2ee8b7]/45"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#2ee8b7]/15 text-sm font-extrabold text-[#2ee8b7]">
                {step.number}
              </span>
              <h3 className="mt-4 text-lg font-bold text-[#ffffff]">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#bfdbfe]">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
