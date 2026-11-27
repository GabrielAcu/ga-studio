/**
 * Configuración centralizada de planes y precios de referencia en Argentina (ARS).
 * Editá cualquier valor acá y se actualiza en toda la web automáticamente.
 */
export const plansConfig = {
  showPrices: true,
  currencyNote:
    'Valores de referencia en pesos argentinos (ARS). Pago en 2 etapas: 50% al aprobar el diseño y 50% cuando tu web queda online.',
  guarantee: 'Propuesta inicial sin cargo · Si no te convence el diseño previo, no avanzamos.',
};

export const plans = [
  {
    id: 'presencia',
    name: 'Presencia',
    badge: 'One-Page',
    image: '/images/plans/plan-presencia.jpg',
    accent: 'emerald',
    highlighted: false,
    shortNeed: 'Quiero estar en Internet con imagen profesional',
    subtitle:
      'Ideal para profesionales independientes, oficios y emprendimientos que dan su primer paso online.',
    priceLabel: 'Desde $150.000',
    priceNote: 'Entrega estimada: 5 a 7 días · Pago único',
    deliveryTime: '5 a 7 días',
    features: [
      'Página única (one-page) moderna y clara',
      'Diseño 100% adaptable a celulares',
      'Presentación de tu negocio y servicios',
      'Galería breve de fotos o trabajos',
      'Ubicación, horarios y enlaces a redes',
      'Botón directo a WhatsApp con mensaje listo',
    ],
    objective: 'Que te encuentren y te contacten con confianza.',
  },
  {
    id: 'impulso',
    name: 'Impulso',
    badge: 'Más elegido',
    image: '/images/plans/plan-impulso.jpg',
    accent: 'violet',
    highlighted: true,
    shortNeed: 'Quiero un sitio completo para mostrar mejor mi negocio',
    subtitle:
      'Para negocios y servicios consolidados que quieren destacarse y explicar bien todo lo que hacen.',
    priceLabel: 'Desde $280.000',
    priceNote: 'Entrega estimada: 7 a 12 días · Pago único',
    deliveryTime: '7 a 12 días',
    features: [
      'Todo lo incluido en el Plan Presencia',
      'Sitio completo multi-sección o multi-página',
      'Galería ampliada de trabajos realizados',
      'Formulario de consultas + WhatsApp contextual',
      'Estructura comercial pensada para convertir',
      'Optimización SEO básica y vista previa al compartir',
    ],
    objective: 'Diferenciarte de la competencia y conseguir más clientes.',
  },
  {
    id: 'venta',
    name: 'Venta',
    badge: 'Catálogo + WhatsApp',
    image: '/images/plans/plan-venta.jpg',
    accent: 'blue',
    highlighted: false,
    shortNeed: 'Quiero mostrar productos y recibir pedidos por WhatsApp',
    subtitle:
      'Para tiendas, comercios, casas de comidas y distribuidoras que quieren vender desde su web.',
    priceLabel: 'Desde $420.000',
    priceNote: 'Entrega estimada: 10 a 15 días · Pago único',
    deliveryTime: '10 a 15 días',
    features: [
      'Catálogo organizado por categorías',
      'Buscador y filtros rápidos para clientes',
      'Fichas de producto con fotos, descripción y precio',
      'Carrito o armador de pedido directo a WhatsApp',
      'Experiencia ultra rápida en celulares',
      'Estructura lista para crecer con tu negocio',
    ],
    note: 'Conversión orientada a pedidos por WhatsApp (sin pasarela de pagos online integrada).',
    objective: 'Transformar tu web en una vidriera que genera pedidos.',
  },
  {
    id: 'a-medida',
    name: 'A medida',
    badge: 'Personalizado',
    image: '/images/plans/plan-a-medida.jpg',
    accent: 'amber',
    highlighted: false,
    shortNeed: 'Necesito una app, sistema de gestión o proyecto educativo',
    subtitle:
      'Si los otros planes no alcanzan para tu idea, diseñamos y programamos una solución específica.',
    priceLabel: 'A cotizar',
    priceNote: 'Presupuesto claro sin cargo en 24 hs',
    deliveryTime: 'Según alcance',
    features: [
      'Aplicaciones web y sistemas personalizados',
      'Paneles administrativos y gestión de usuarios',
      'Bases de datos, reportes y automatizaciones',
      'Proyectos educativos interactivos para aulas',
      'Integraciones específicas con APIs o herramientas',
      'Acompañamiento técnico de principio a fin',
    ],
    objective: 'Construir exactamente la herramienta digital que imaginás.',
  },
];

export const planComparison = [
  { need: 'Quiero empezar a tener presencia profesional en Internet', plan: 'Presencia' },
  { need: 'Quiero un sitio completo para mostrar mis servicios y trabajos', plan: 'Impulso' },
  { need: 'Quiero un catálogo con productos y recibir pedidos por WhatsApp', plan: 'Venta' },
  { need: 'Necesito una aplicación, sistema de gestión o proyecto educativo', plan: 'A medida' },
];
