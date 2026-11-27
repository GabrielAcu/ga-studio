# 🚀 Gabriel Acuña — Web Comercial de Desarrollo Web y Proyectos Digitales

## 1. Descripción y objetivo del proyecto

Este proyecto consiste en desarrollar la web comercial oficial de **Gabriel Acuña**, orientada a la **venta de páginas web, catálogos digitales, aplicaciones web y proyectos educativos interactivos** en Argentina.

La página funciona como una herramienta comercial completa, diseñada para:

- Captar la atención del visitante en los primeros segundos.
- Explicar en lenguaje simple qué soluciones ofrecemos (sin jerga técnica).
- Demostrar capacidad con **proyectos reales y funcionales online**.
- Generar confianza mostrando quién está detrás y cómo trabajamos.
- Presentar 4 planes claros y diferenciados + opción 100% a medida.
- Convertir visitas en **conversaciones calificadas por WhatsApp** (con mensajes prearmados por contexto) y ofrecer una vía alternativa (formulario/email) para quienes prefieran escribir fuera del chat.

### Canal principal y secundario de contacto

- **Canal principal:** WhatsApp — `+54 9 11 6977-3348` (`https://wa.me/5491169773348`)
- **Canal secundario:** Email (`cabebedlam.10gb@gmail.com`) y formulario breve de consulta (pensado para usuarios de PC/oficina, horarios nocturnos o docentes/instituciones).
- **Redes profesionales:**
  - GitHub: https://github.com/GabrielAcu
  - LinkedIn: https://www.linkedin.com/in/gabriel-acu%C3%B1a-566b14216/

---

## 2. Públicos objetivo

### Público 1 — Emprendedores, oficios y pequeños negocios
Peluquerías, barberías, técnicos, constructores, comercios, profesionales independientes y servicios locales que necesitan presencia seria en Internet y que los contacten fácil.

> **Propuesta:** *Tu negocio también puede tener su propio lugar en Internet.*

### Público 2 — Negocios que quieren mostrar y vender por WhatsApp
Emprendimientos, tiendas, casas de comidas y distribuidoras que necesitan mostrar productos, categorías y precios, y recibir pedidos o consultas ordenadas directo en WhatsApp (sin la complejidad de un e-commerce tradicional con pasarela de pagos).

> **Propuesta:** *Mostrá lo que hacés. Hacé que te encuentren. Convertí visitas en clientes.*

### Público 3 — Docentes, escuelas y proyectos educativos
Apartado con identidad propia y **ruta dedicada (`/educativo`)** para poder compartir el link directo en grupos de docentes o instituciones sin mezclar la oferta comercial de negocios.

> **Propuesta:** *¿Tenés una idea para enseñar de una manera diferente? La convertimos en una experiencia interactiva.*

### Público 4 — Personas con una idea o proyecto a medida
Quienes todavía no saben qué plan elegir o necesitan una aplicación, sistema de gestión o herramienta personalizada.

> **Propuesta:** *¿No sabés exactamente qué necesitás? Contame tu idea y la pensamos juntos.*

---

## 3. Propuesta de valor y principio central

El cliente no compra HTML, React ni bases de datos: compra una **solución concreta**.

- **Concepto central:** *Convertimos ideas en páginas web y experiencias digitales que muestran, comunican y ayudan a vender.*
- **Sensación objetivo del visitante:** *"Yo también podría tener algo así, y puedo hablar directamente con Gabriel para contarle mi idea."*

---

## 4. Arquitectura de rutas y orden psicológico de la página

> Se corrige la estructura para alinear el orden de las secciones con el embudo comercial real (**Demostración y Confianza antes de Planes**).

### Rutas de la aplicación (arquitectura multipágina)
1. **`/` (Inicio):** Hero con foto de fondo cinematográfica, titular comercial animado, cinta de rubros, celular interactivo en vivo (`LiveDemoPhone`), 3 proyectos 100% funcionales, resumen de planes y bloque educativo destacado.
2. **`/proyectos` (Portafolio interactivo):** Filtros por categoría, buscador instantáneo, capturas reales y modal con vista previa interactiva en vivo.
3. **`/planes` (Planes y Recomendador):** Los 4 planes diferenciados, recomendador interactivo de 3 pasos, arbolito navideño SVG con 3 regalos sorpresa (activo automáticamente en temporada 1/11–10/01 o bajo demanda), comparativa simple y proceso de trabajo.
4. **`/educativo` (Landing dedicada para docentes):** Enfocada 100% en proyectos educativos interactivos, con el *Planisferio Interactivo* probable en vivo.
5. **`/contacto` (Sobre mí, FAQs y Contacto):** Presentación humana con foto real, diferenciales, acordeón de preguntas frecuentes y consulta rápida por WhatsApp o Email (con botón copiar email).

### Orden de secciones en la Home (`/`)

| # | Sección | Etapa del embudo | Objetivo |
|---|---|---|---|
| 1 | **Header / Navbar** | Navegación | Marca `GA · Gabriel Acuña`, enlaces claros (*Servicios, Proyectos, Planes, Educativo, Preguntas*) y CTA directo a WhatsApp. |
| 2 | **Hero principal** | Atención | Titular claro enfocado en negocios e ideas + 2 CTAs (*"Quiero mi página"* → WhatsApp / *"Ver proyectos"* → scroll) + acceso sutil al área educativa. |
| 3 | **¿Qué podemos hacer por vos?** | Identificación | 5 tarjetas claras orientadas a beneficios (Páginas web, Catálogos para vender, Aplicaciones web, Proyectos educativos, A medida). |
| 4 | **Proyectos reales y demos** | Demostración | Portafolio filtrable por categoría con capturas, problema/solución y link real para probar en vivo. |
| 5 | **Apartado Educativo (Destacado)** | Diferenciación | Bloque visualmente diferenciado presentando el *Planisferio Interactivo* + botón *"Explorar proyectos educativos"* (`/educativo`) y *"Tengo una idea educativa"* (WhatsApp). |
| 6 | **¿Cómo trabajamos?** | Confianza | Proceso simple en 6 pasos (Idea → Análisis → Diseño → Desarrollo → Revisión → Publicación). |
| 7 | **Los 4 Planes + Comparativa** | Elección | Planes claramente diferenciados (sin superposiciones) + tabla comparativa simple en lenguaje no técnico + valores configurables. |
| 8 | **Sobre mí / ¿Por qué elegirme?** | Cercanía | Foto real de Gabriel (desde perfil de GitHub), breve presentación humana, ubicación (Argentina, atención a todo el país) y diferenciales concretos. |
| 9 | **Preguntas frecuentes (FAQ)** | Objeciones | Respuestas honestas sobre precios, dominio/hosting, tiempos, pagos, mantenimiento y material necesario. |
| 10 | **CTA Final + Contacto alternativo** | Acción | Cierre fuerte con botón a WhatsApp + mini formulario/email para quienes no quieran chatear en el momento. |
| 11 | **Footer + Botón flotante WhatsApp** | Soporte | Links rápidos, redes, email y botón flotante discreto con mensaje prearmado. |

---

## 5. Los cuatro planes (diferenciación clara)

> **Regla comercial:** Los planes son una guía para orientar al cliente, no una cárcel. Si algo no encaja, se cotiza a medida.
> **Precios:** Todos los precios y etiquetas (`Desde $...` / `Consultar`) viven centralizados en un archivo de configuración (`src/data/plans.js`) para actualizarlos en segundos sin tocar el diseño.

### 🟢 Plan 1 — Presencia (One-Page)
- **Para quién:** Profesionales independientes, oficios y emprendimientos que necesitan empezar a existir en Internet hoy.
- **Formato:** Página única (una sola vista con secciones fluidas).
- **Incluye:** Diseño profesional adaptable a celular, presentación del negocio/servicios, galería breve, ubicación/datos de contacto y botón directo a WhatsApp.
- **Objetivo:** *Que te encuentren y te contacten con imagen profesional.*

### 🔵 Plan 2 — Impulso (Sitio Multi-Sección)
- **Para quién:** Negocios y servicios consolidados que necesitan mostrar mejor su trabajo y posicionarse en buscadores.
- **Formato:** Sitio completo con múltiples secciones o páginas (Inicio, Servicios, Trabajos realizados, Sobre nosotros, Contacto).
- **Incluye:** Todo lo del Plan Presencia + estructura multi-sección, galería ampliada de trabajos, formulario de consulta, optimización SEO básica (títulos, metaetiquetas, sitemap) e integración con redes.
- **Objetivo:** *Transmitir solidez, diferenciarte de la competencia y generar consultas constantes.*

### 🟣 Plan 3 — Venta (Catálogo Comercial + Pedidos por WhatsApp)
- **Para quién:** Comercios, tiendas, casas de comidas y distribuidoras que quieren usar su web para vender productos.
- **Formato:** Web comercial con catálogo interactivo.
- **Incluye:** Catálogo organizado por categorías, buscador o filtros, fichas individuales de producto (foto, descripción, precio), carrito o armador de pedido que envía el detalle listo a tu WhatsApp.
- **Aclaración importante:** La conversión de pedido se realiza hacia WhatsApp (no incluye pasarela de pagos online ni envíos automáticos, salvo que se cotice aparte en Plan A Medida).
- **Objetivo:** *Transformar visitas en pedidos concretos por WhatsApp.*

### 🟠 Plan 4 — A Medida (Aplicaciones, Sistemas y Proyectos Especiales)
- **Para quién:** Proyectos que requieren lógica propia, base de datos, usuarios o interactividad avanzada.
- **Incluye:** Aplicaciones web, sistemas de gestión (panel admin, roles, reportes), bases de datos, integraciones específicas, automatizaciones y proyectos educativos interactivos.
- **Objetivo:** *Construir exactamente la herramienta digital que tu proyecto necesita.*

### Tabla comparativa simple

| ¿Qué necesitás? | Plan recomendado |
|---|---|
| Quiero tener presencia rápida y profesional en Internet | **Presencia** |
| Quiero un sitio completo para mostrar mis servicios y trabajos | **Impulso** |
| Quiero un catálogo con productos y recibir pedidos por WhatsApp | **Venta** |
| Necesito una aplicación, sistema de gestión o proyecto educativo | **A medida** |

---

## 6. Portafolio inicial confirmado (7 proyectos online)

Todos los proyectos seleccionados tienen **demo en vivo** y están centralizados en `src/data/projects.js` para escalar fácilmente a medida que se sumen nuevos trabajos.

| Proyecto | Categoría | Tipo | URL Live | Enfoque comercial |
|---|---|---|---|---|
| **Planisferio Interactivo** | Educativo *(Destacado)* | Proyecto real | https://proyecto-planisferio.vercel.app | Experiencia interactiva de geografía para aulas, docentes y estudiantes. |
| **Gabriel Construcciones** | Negocios / Servicios | Proyecto real | https://gabriel-construcciones.vercel.app | Sitio institucional multi-página para servicios de construcción (ejemplo Plan Impulso). |
| **IÑAKIMAGE** | Catálogo / Venta | Proyecto real | https://i-akimage.vercel.app | Landing comercial + catálogo filtrable + armador de consulta prellenada a WhatsApp (ejemplo Plan Venta). |
| **Distribuidora de Bebidas** | Catálogo / App Web | App funcional | https://distribuidora-bebidas-two.vercel.app/ | App mobile-first con buscador, carrito, pedidos por WhatsApp y panel de gestión (ejemplo Plan Venta / A medida). |
| **Sistema de Gestión CFL 402** | Sistemas / Institucional | Proyecto real | https://cfl402-production.up.railway.app/ | Plataforma integral de alumnos, cursos, instructores, roles y certificados (ejemplo Plan A medida). |
| **Lo de Clau** | Gastronomía / Negocios | App funcional | https://lo-de-clau.vercel.app/ | Sitio y gestión de menú diario y catálogo para casa de comidas. |
| **Espíritu Rockero** | Catálogo / Demo | Demo interactiva | https://espiritu-rockero.vercel.app | Landing y catálogo demo interactivo con vista de productos y carrito ilustrativo. |

Cada tarjeta de proyecto muestra: imagen/preview, etiqueta de categoría, badge honesto (*Proyecto real* / *Demo interactiva*), qué problema resuelve, qué se desarrolló y botones **"Ver en vivo"** + **"Quiero algo parecido"** (WhatsApp contextual).

---

## 7. Estrategia de WhatsApp contextual

Ningún botón debe abrir un chat vacío. Todos los CTAs utilizan un helper (`buildWhatsAppUrl(message)`) que genera el enlace con texto prearmado según el punto de origen:

- **Hero ("Quiero mi página"):** *"¡Hola Gabriel! Vi tu web y me gustaría consultar para hacer una página para mi proyecto."*
- **Plan específico (Presencia / Impulso / Venta / A medida):** *"¡Hola Gabriel! Me interesa el Plan [Nombre]. Quería consultar precios y cómo empezar."*
- **Proyecto similar:** *"¡Hola Gabriel! Vi el proyecto [Nombre] en tu web y me gustaría hacer algo parecido para mi negocio."*
- **Sección / Página Educativa:** *"¡Hola Gabriel! Soy docente y tengo una idea para un proyecto educativo interactivo. ¿Lo podemos charlar?"*
- **Botón flotante / CTA final:** *"¡Hola Gabriel! Tengo una idea para un proyecto digital y me gustaría hacerte una consulta."*

---

## 8. Preguntas frecuentes (FAQ) completas

Además de las preguntas base sobre celulares, catálogos, pedidos por WhatsApp, aplicaciones y proyectos educativos, se incluyen las objeciones comerciales clave:

1. **¿Cuánto cuesta una página web?** — Depende del alcance; por eso existen 4 planes claros (con referencias configurables) y presupuestos a medida sin cargo.
2. **¿Incluye dominio y hosting?** — Te asesoramos y gestionamos la publicación; el dominio propio (`.com` / `.com.ar`) y el hosting se aclaran desde el inicio y quedan siempre a nombre del cliente.
3. **¿Cuánto tiempo tarda estar online?** — Según la complejidad: una página Presencia puede estar lista en pocos días; sitios más completos o sistemas a medida se planifican con fechas claras desde el inicio.
4. **¿Cómo es la forma de pago?** — Se trabaja habitualmente con seña al iniciar y saldo contra entrega (transferencia bancaria / Mercado Pago).
5. **¿Puedo actualizar textos, fotos o precios después?** — Según el plan, puede incluir panel autogestionable o soporte/mantenimiento por cambios puntuales cuando lo necesites.
6. **¿Qué necesito tener para empezar?** — Con tu idea alcanza. Si todavía no tenés logo, textos definitivos o fotos profesionales, te ayudamos a ordenarlo.
7. **¿La página funciona bien en celulares?** — Sí, todos los desarrollos se diseñan con enfoque *mobile-first*.
8. **¿Soy docente y tengo una idea educativa, también lo hacen?** — Sí, contamos con un apartado dedicado (`/educativo`) para proyectos interactivos escolares y académicos.

---

## 9. Identidad visual y diseño UX/UI

- **Marca:** `Gabriel Acuña` (monograma `GA` + foto real en sección *Sobre mí*).
- **Estilo:** Moderno, tecnológico pero cercano y humano (sin estética corporativa fría).
- **Paleta base (evolución coherente con el portfolio actual):**
  - Fondos oscuros profundos (`#0a0a0f`, `#13131a`, `#1a1a24`) con excelente contraste en textos (`#ffffff`, `#cbd5e1`, `#94a3b8`).
  - Acentos principales: violeta (`#8b5cf6`) y azul (`#3b82f6`).
  - Acento dedicado para conversión WhatsApp: verde (`#22c55e` / `#16a34a`) para que la acción principal sea inconfundible.
  - Acento diferenciado para la sección educativa (ej. ámbar/cyan suave) para separarla visualmente del resto.
- **Tipografía:** `Inter` (o `Plus Jakarta Sans` + `Inter`) con jerarquía clara y buena legibilidad en móvil.
- **Principios UX:** Mobile-first real, animaciones sutiles (sin recargar), accesibilidad (contraste AA, foco de teclado, `alt` en imágenes), carga rápida.

---

## 10. Stack tecnológico, SEO y medición

### Stack elegido
- **Framework:** React 18 + Vite
- **Estilos:** Tailwind CSS
- **Ruteo:** React Router (`/` y `/educativo`)
- **Iconos y animaciones:** Lucide React + Framer Motion (animaciones moderadas)
- **Deploy recomendado:** Vercel (HTTPS automático, CDN global, despliegue continuo desde GitHub, velocidad óptima)

### SEO, Open Graph y Analytics
- **SEO por ruta:** `<title>`, `<meta name="description">`, encabezados semánticos (`h1`–`h3`), `sitemap.xml` y `robots.txt`.
- **Open Graph (clave para compartir por WhatsApp e Instagram):** `og:title`, `og:description`, `og:image` (1200×630) y `twitter:card` configurados desde el inicio.
- **Medición de conversiones:** Wrapper de eventos (`src/utils/analytics.js`) preparado para registrar clics en botones de WhatsApp (identificando sección/plan), clics en demos de proyectos y envíos del formulario secundario (listo para conectar con Google Analytics 4 / Plausible).

### Estructura del proyecto

```text
/
├── README.MD
├── index.html
├── package.json
├── tailwind.config.js
├── public/
│   ├── og-image.png
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
└── src/
    ├── config/
    │   └── site.js            # Datos de marca, WhatsApp, email, redes y textos globales
    ├── data/
    │   ├── plans.js           # 4 planes + precios configurables + tabla comparativa
    │   ├── projects.js        # 7 proyectos con URLs live, categorías y badges
    │   ├── services.js        # Qué hacemos + proceso de trabajo
    │   └── faqs.js            # Preguntas frecuentes completas
    ├── utils/
    │   ├── whatsapp.js        # Generador de links wa.me con mensajes contextuales
    │   └── analytics.js       # Tracking de eventos (clics WhatsApp, demos, etc.)
    ├── components/            # Navbar, Footer, WhatsAppFloat, ProjectCard, PlanCard, etc.
    ├── sections/              # Hero, Services, Projects, EduHighlight, Process, Plans, About, FAQ, CTA
    └── pages/
        ├── HomePage.jsx       # Ruta "/"
        └── EducationalPage.jsx # Ruta "/educativo"
```

---

## 11. Estado actual y próximos pasos

- [x] Relevamiento de portfolio y repositorios de GitHub (`GabrielAcu`).
- [x] Selección de los 7 proyectos reales/demos con links online.
- [x] Definición de marca (`Gabriel Acuña`), WhatsApp (`+54 9 11 6977-3348`), email y precios configurables.
- [x] Corrección de contradicciones y especificación definitiva en `README.MD`.
- [ ] Inicializar proyecto Vite + React + Tailwind CSS en el workspace.
- [ ] Crear archivos de configuración y datos (`site.js`, `plans.js`, `projects.js`, `faqs.js`).
- [ ] Maquetar y programar la Home (`/`) y la landing educativa (`/educativo`).
- [ ] Agregar capturas/previews de los proyectos, `og-image`, SEO y verificar en móvil y escritorio.
- [ ] Publicar en Vercel y conectar dominio/Analytics.
