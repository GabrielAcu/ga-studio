export const projectCategories = [
  { id: 'todos', label: 'Todos' },
  { id: 'negocios', label: 'Negocios y Servicios' },
  { id: 'catalogos', label: 'Catálogos y Venta' },
  { id: 'sistemas', label: 'Sistemas y Apps' },
  { id: 'educativo', label: 'Educativos' },
];

/**
 * Solo se muestran en la web los proyectos con `visible: true`.
 * Los demás quedan guardados listos para activar en cuanto estén 100% terminados y online.
 */
const allProjects = [
  {
    id: 'planisferio-interactivo',
    visible: true,
    name: 'Planisferio Interactivo',
    category: 'educativo',
    categoryLabel: 'Educativo',
    badge: '100% Funcional',
    featuredHome: true,
    featuredEducational: true,
    image: '/images/projects/planisferio-interactivo.png',
    liveUrl: 'https://proyecto-planisferio.vercel.app',
    gradient: 'from-amber-500/25 via-cyan-500/20 to-blue-600/25',
    accentColor: 'text-amber-300',
    summary:
      'Experiencia educativa interactiva para explorar continentes, países e información geográfica de forma dinámica.',
    problem: 'Enseñar geografía solo con mapas estáticos dificulta la participación activa en clase.',
    solution: 'Se desarrolló un mapa web interactivo y visual que invita a explorar y aprender haciendo clic.',
    result: 'Una herramienta lista para proyectar en el aula o usar desde celulares y notebooks.',
    planMatch: 'Educativo / A medida',
  },
  {
    id: 'inakimage',
    visible: true,
    name: 'IÑAKIMAGE',
    category: 'catalogos',
    categoryLabel: 'Catálogo y Venta',
    badge: 'Proyecto real',
    featuredHome: true,
    image: '/images/projects/inakimage.png',
    liveUrl: 'https://i-akimage.vercel.app',
    gradient: 'from-violet-500/25 via-fuchsia-500/15 to-blue-600/25',
    accentColor: 'text-violet-300',
    summary:
      'Landing comercial y catálogo interactivo para venta y alquiler de equipamiento audiovisual y combos de streaming.',
    problem: 'Mostrar múltiples servicios (venta, rental y combos) y recibir consultas claras sin perder tiempo.',
    solution: 'Catálogo con filtros por categoría y armador de consulta prellenada directo a WhatsApp.',
    result: 'El cliente elige lo que le interesa y envía una consulta ordenada en un clic.',
    planMatch: 'Plan Venta',
  },
  {
    id: 'gabriel-construcciones',
    visible: true,
    name: 'Construcciones Gabriel',
    category: 'negocios',
    categoryLabel: 'Negocios y Servicios',
    badge: 'Cliente real',
    featuredHome: true,
    image: '/images/projects/gabriel-construcciones.jpg',
    liveUrl: 'https://gabriel-construccion.vercel.app',
    gradient: 'from-sky-500/25 via-blue-500/15 to-indigo-600/25',
    accentColor: 'text-[#ffd36d]',
    summary:
      'Sitio web institucional multi-página desarrollado para el cliente Construcciones Gabriel, con servicios, trabajos, promo navideña y contacto directo.',
    problem: 'Necesidad de mostrar seriedad, trayectoria y trabajos realizados para conseguir nuevos presupuestos.',
    solution: 'Web estructurada en páginas claras (Inicio, Servicios, Trabajos, Contacto) preparada para buscadores.',
    result: 'Presencia profesional lista para compartir por WhatsApp y generar confianza inmediata.',
    planMatch: 'Plan Impulso',
  },
  {
    id: 'paneles1313',
    visible: true,
    name: 'Paneles1313',
    category: 'catalogos',
    categoryLabel: 'Catálogo y Venta',
    badge: 'Cliente real',
    featuredHome: true,
    image: '/images/projects/paneles1313.jpg',
    liveUrl: 'https://paneles1313.vercel.app',
    gradient: 'from-stone-500/25 via-amber-500/15 to-emerald-600/20',
    accentColor: 'text-amber-200',
    summary:
      'Tienda y muestrario interactivo de revestimientos símil mármol, paneles de listones y pisos autoadhesivos con calculadora de placas y carrito a WhatsApp.',
    problem:
      'Los clientes necesitaban ver modelos reales, calcular cuántas placas llevar y consultar stock sin idas y vueltas.',
    solution:
      'Catálogo con filtros por ambiente, buscador por código, calculadora de espacios, modo claro/oscuro y carrito directo a WhatsApp.',
    result: 'Experiencia de compra clara que acelera consultas y pedidos reales desde el celular.',
    planMatch: 'Plan Venta',
  },
  {
    id: 'lo-de-clau',
    visible: true,
    name: 'Lo de Clau',
    category: 'catalogos',
    categoryLabel: 'Gastronomía y Pedidos',
    badge: 'Proyecto real',
    featuredHome: true,
    image: '/images/projects/lo-de-clau.jpg',
    liveUrl: 'https://lo-de-clau.vercel.app',
    gradient: 'from-orange-500/25 via-rose-500/15 to-amber-600/25',
    accentColor: 'text-orange-300',
    summary:
      'Web gastronómica y app de pedidos para pizzería artesanal y comidas caseras, con menú por categorías, carrito a WhatsApp y panel administrador.',
    problem:
      'Mostrar el plato del día y el menú completo de forma atractiva y recibir pedidos ordenados desde el celular.',
    solution:
      'Sitio instalable (PWA) con carrusel destacado, categorías filtrables, carrito de pedidos por WhatsApp y panel POS.',
    result: 'Identidad gastronómica profesional y canal directo de pedidos sin comisiones de apps.',
    planMatch: 'Plan Venta / A medida',
  },
  {
    id: 'barberia-gaston',
    visible: true,
    name: 'Barbería Gastón',
    category: 'negocios',
    categoryLabel: 'Negocios y Servicios',
    badge: 'Proyecto real',
    featuredHome: true,
    image: '/images/projects/barberia-gaston.jpg',
    liveUrl: 'https://barberia-gaston.vercel.app',
    gradient: 'from-rose-600/25 via-amber-500/15 to-zinc-700/25',
    accentColor: 'text-rose-300',
    summary:
      'Sitio web para barbería con doble estética navegable (Estilo Tradicional y Versión Urban), carta de servicios con precios y reserva directa.',
    problem:
      'Diferenciarse visualmente en el rubro y dejar claros los servicios, precios, horarios y cómo reservar turno.',
    solution:
      'Diseño editorial oscuro con carrusel de cortes, lista de precios actualizada, selector de estilo Classic/Urban y botón de reserva.',
    result: 'Imagen moderna y confiable lista para compartir en Instagram y Google Maps.',
    planMatch: 'Plan Impulso',
  },
  {
    id: 'cool-raul-hostel',
    visible: true,
    name: "Cool Raúl Rock'n Hostel",
    category: 'negocios',
    categoryLabel: 'Turismo y Hotelería',
    badge: 'Proyecto real',
    featuredHome: true,
    image: '/images/projects/cool-raul-hostel.jpg',
    liveUrl: 'https://mi-proyecto-khaki.vercel.app',
    gradient: 'from-violet-600/25 via-amber-500/20 to-indigo-700/25',
    accentColor: 'text-amber-300',
    summary:
      'Sitio turístico multi-idioma (ES/EN/PT) para hostel cultural en Rosario, con galería, habitaciones, estudio de grabación, guías de la ciudad y reservas por WhatsApp.',
    problem:
      'Atraer viajeros nacionales e internacionales transmitiendo la identidad cultural y rockera del hostel sin depender solo de plataformas externas.',
    solution:
      'Web en Next.js con selector de 3 idiomas, reseñas reales, secciones para músicos y trabajo remoto, preguntas frecuentes y reserva directa por WhatsApp.',
    result:
      'Canal directo de reservas optimizado para SEO turístico con identidad propia y carga ultrarrápida.',
    planMatch: 'Plan Impulso / A medida',
  },
  {
    id: 'cfl-402',
    visible: true,
    privateSystem: true,
    name: 'Sistema de Gestión CFL 402',
    category: 'sistemas',
    categoryLabel: 'Sistemas y Apps',
    badge: 'Sistema privado',
    featuredHome: true,
    image: '/images/projects/cfl-402.jpg',
    liveUrl: 'https://cfl402.vercel.app',
    gradient: 'from-indigo-500/25 via-violet-500/20 to-purple-600/25',
    accentColor: 'text-indigo-300',
    accessNote:
      'Sistema de uso interno del Centro de Formación Laboral: requiere usuario y contraseña institucional, por lo que el enlace público llega solo hasta la pantalla de login. La captura muestra el panel real por dentro.',
    summary:
      'Sistema web de gestión real para el Centro de Formación Laboral N° 402: administración de alumnos, instructores, cursos, planillas con exportación a Excel y control de usuarios.',
    problem:
      'Gestionar legajos de alumnos, cursos, asistencias, actas de examen y planillas por separado era lento y propenso a errores.',
    solution:
      'Aplicación web privada a medida con inicio de sesión por roles, modo claro/oscuro y módulos de Alumnos, Instructores, Cursos, Planillas (Excel) y Usuarios.',
    result:
      'Toda la operación académica y administrativa del centro centralizada en una sola plataforma segura online.',
    planMatch: 'Plan A medida',
  },

  // --- OCULTOS TEMPORALMENTE (cambiar `visible: true` cuando estén 100% online y terminados) ---
  {
    id: 'distribuidora-bebidas',
    visible: false,
    name: 'Distribuidora de Bebidas',
    category: 'catalogos',
    categoryLabel: 'Catálogo y App Web',
    badge: 'En migración a Neon',
    image: '/images/projects/distribuidora-bebidas.png',
    liveUrl: 'https://distribuidora-bebidas-two.vercel.app/',
    gradient: 'from-emerald-500/25 via-teal-500/15 to-cyan-600/25',
    accentColor: 'text-emerald-300',
    summary:
      'Aplicación web mobile-first con buscador de productos, carrito de compras, pedidos por WhatsApp y panel de gestión.',
    problem: 'Recibir pedidos por mensajes desordenados hacía lenta la atención y generaba errores.',
    solution: 'Catálogo rápido desde el celular con carrito que arma el pedido completo para enviar por WhatsApp.',
    result: 'Pedidos más ordenados y administración centralizada de productos y precios.',
    planMatch: 'Plan Venta / A medida',
  },
  {
    id: 'espiritu-rockero',
    visible: false,
    name: 'Espíritu Rockero',
    category: 'catalogos',
    categoryLabel: 'Catálogo Comercial',
    badge: 'Demo interactiva',
    image: '/images/projects/espiritu-rockero.png',
    liveUrl: 'https://espiritu-rockero.vercel.app',
    gradient: 'from-rose-500/25 via-pink-500/15 to-violet-600/25',
    accentColor: 'text-rose-300',
    summary: 'Landing page y catálogo demo de indumentaria y artículos con identidad visual fuerte.',
    problem: 'Mostrar cómo una tienda de nicho puede destacar con una estética propia.',
    solution: 'Demo navegable con exhibición visual de productos y carrito ilustrativo.',
    result: 'Ejemplo concreto de vidriera digital atractiva.',
    planMatch: 'Plan Venta (Demo)',
  },
];

export const projects = allProjects.filter((p) => p.visible);

export const educationalIdeas = [
  'Mapas interactivos (geografía, historia, ciencias)',
  'Líneas de tiempo navegables para estudiar procesos históricos',
  'Juegos de preguntas y respuestas (trivias) para el aula',
  'Simuladores visuales y actividades escolares interactivas',
  'Presentaciones interactivas para ferias y exposiciones escolares',
  'Material didáctico digital accesible desde celular o computadora',
];
