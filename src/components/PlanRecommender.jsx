import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, RotateCcw, CheckCircle2 } from 'lucide-react';
import { plans } from '../data/plans';
import WhatsAppButton from './WhatsAppButton';

const questions = [
  {
    id: 'goal',
    title: '1. ¿Cuál es tu objetivo principal hoy?',
    options: [
      { value: 'presencia', label: 'Tener presencia rápida y seria en Internet' },
      { value: 'impulso', label: 'Mostrar mis servicios, trabajos y conseguir más clientes' },
      { value: 'venta', label: 'Mostrar productos con precios y recibir pedidos por WhatsApp' },
      { value: 'a-medida', label: 'Crear una app, sistema de gestión o proyecto educativo' },
    ],
  },
  {
    id: 'extras',
    title: '2. ¿Necesitás funciones especiales (usuarios, base de datos o interactividad)?',
    options: [
      { value: 'no', label: 'No, con una web clara y rápida alcanza' },
      { value: 'catalogo', label: 'Solo catálogo filtrable / carrito hacia WhatsApp' },
      { value: 'si', label: 'Sí, necesito panel de gestión, usuarios o funciones a medida' },
    ],
  },
  {
    id: 'material',
    title: '3. ¿Ya tenés textos y fotos de tu proyecto?',
    options: [
      { value: 'listo', label: 'Sí, tengo bastante material listo' },
      { value: 'parcial', label: 'Tengo algo, pero necesito ayuda para ordenarlo' },
      { value: 'cero', label: 'Arranco desde cero, solo tengo la idea' },
    ],
  },
];

function computeRecommendation(answers) {
  if (answers.goal === 'a-medida' || answers.extras === 'si') return 'a-medida';
  if (answers.goal === 'venta' || answers.extras === 'catalogo') return 'venta';
  if (answers.goal === 'impulso') return 'impulso';
  return 'presencia';
}

export default function PlanRecommender() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});

  const isDone = step >= questions.length;
  const recommendedId = isDone ? computeRecommendation(answers) : null;
  const recommendedPlan = plans.find((p) => p.id === recommendedId);

  const handleSelect = (qId, value) => {
    setAnswers((prev) => ({ ...prev, [qId]: value }));
    setStep((prev) => prev + 1);
  };

  const reset = () => {
    setAnswers({});
    setStep(0);
  };

  const customMessage = recommendedPlan
    ? `¡Hola Gabriel! Usé el recomendador de tu web y me sugirió el Plan ${recommendedPlan.name} (material: ${answers.material || 'a definir'}). ¿Podemos charlar sobre mi proyecto?`
    : '';

  return (
    <div className="rounded-3xl border border-[#2ee8b7]/35 bg-gradient-to-br from-[#102466] via-[#0b1a4d] to-[#071238] p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#2ee8b7]/40 bg-[#2ee8b7]/15 px-3 py-1 text-xs font-bold text-[#2ee8b7]">
          <Sparkles className="h-3.5 w-3.5" />
          Recomendador interactivo
        </span>
        {step > 0 && (
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Volver a empezar
          </button>
        )}
      </div>

      {!isDone ? (
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2 }}
          className="mt-4"
        >
          <div className="mb-4 flex gap-1.5">
            {questions.map((q, idx) => (
              <div
                key={q.id}
                className={`h-1.5 flex-1 rounded-full transition-colors ${
                  idx <= step ? 'bg-[#2ee8b7]' : 'bg-white/10'
                }`}
              />
            ))}
          </div>

          <h3 className="text-lg font-bold text-[#ffffff] sm:text-xl">
            {questions[step].title}
          </h3>

          <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {questions[step].options.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => handleSelect(questions[step].id, opt.value)}
                className="rounded-xl border border-[#60a5fa]/20 bg-[#050c26]/85 px-4 py-3.5 text-left text-sm font-medium text-[#dbeafe] transition-all hover:border-[#2ee8b7] hover:bg-[#102466] hover:text-[#ffffff]"
              >
                {opt.label}
              </button>
            ))}
          </div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-5 grid items-center gap-6 md:grid-cols-12"
        >
          <div className="md:col-span-7">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2ee8b7]">
              <CheckCircle2 className="h-4 w-4" />
              Plan recomendado para vos
            </p>
            <h3 className="mt-1.5 text-2xl font-extrabold text-[#ffffff] sm:text-3xl">
              Plan {recommendedPlan.name}{' '}
              <span className="text-base font-semibold text-[#2ee8b7]">
                ({recommendedPlan.priceLabel})
              </span>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {recommendedPlan.subtitle}
            </p>
          </div>

          <div className="flex flex-col gap-2.5 md:col-span-5">
            <WhatsAppButton
              message={customMessage}
              source="plan_recommender"
              detail={recommendedPlan.name}
              size="lg"
              className="w-full"
            >
              Consultar Plan {recommendedPlan.name}
            </WhatsAppButton>
            <button
              type="button"
              onClick={reset}
              className="text-center text-xs text-slate-400 hover:text-white"
            >
              Probar con otras respuestas
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
