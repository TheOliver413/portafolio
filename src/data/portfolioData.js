export const CONTACT_INFO = {
  brand: 'TGB Tech Studio',
  founder: 'Oliver Borda',
  role: 'Founder & Full Stack Developer',
  whatsappNumber: '573213407384',
  whatsappDisplay: '+57 321 340 7384',
  email: 'Oliverborda04@outlook.com',
  linkedinUrl: 'https://www.linkedin.com/search/results/all/?keywords=Oliver%20Borda',
  location: 'Bogotá, Colombia • Atención Global Remota',
};

export const SERVICES = [
  {
    id: 'mvp-software',
    category: 'software',
    wide: true,
    featuredBadge: '★ ESTRELLA STARTUP',
    eyebrow: 'Software & MVPs',
    title: 'MVPs para Startups & Software a Medida',
    description:
      'Llevamos tu idea a un Producto Mínimo Viable (MVP) funcional en semanas para validar con usuarios reales, o desarrollamos plataformas 100% tuyas sin pagos de licencias mensuales.',
    bullets: [
      'Lanzamiento Ágil por Sprints Semanales',
      'Reglas de Negocio 100% Personalizadas',
      'Código Fuente y Propiedad Intelectual Tuya',
    ],
    tech: 'MVP / TypeScript / Cloud',
    quoteType: 'MVP para Startup / Software a la Medida',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80',
    alt: 'Desarrollo de software a medida y MVPs para startups con arquitectura modular',
  },
  {
    id: 'landing-pages',
    category: 'software',
    wide: false,
    badge: 'CRO • SEO • <1s Carga',
    title: 'Landing Pages de Alta Conversión',
    description:
      'Páginas estratégicas diseñadas para captar clientes, validar productos o recibir pauta publicitaria con conexión directa a WhatsApp.',
    bullets: ['100% Adaptable a Celulares y PC', 'SEO Técnico y Alta Velocidad'],
    tech: 'React / Tailwind CSS',
    quoteType: 'Landing Page de Alta Conversión',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    alt: 'Diseño de Landing Pages de alta conversión en pantallas modernas',
  },
  {
    id: 'sistemas-corporativos',
    category: 'software',
    wide: false,
    badge: 'Dashboards • SaaS • CRM',
    title: 'Sistemas Corporativos & Paneles',
    description:
      'Plataformas administrativas y paneles de control para gestionar operaciones, usuarios, inventarios y reportes en tiempo real.',
    bullets: ['Roles, Permisos y Seguridad', 'Exportación a Excel, PDF y APIs'],
    tech: 'React / Angular / SaaS',
    quoteType: 'Sistema Web Corporativo / Dashboard',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    alt: 'Sistemas corporativos y paneles de administración modernos',
  },
  {
    id: 'automatizacion',
    category: 'automation',
    wide: false,
    badge: 'Flujos • Bots • Webhooks',
    title: 'Automatización de Procesos & Bots',
    description:
      'Conectamos tus herramientas y eliminamos tareas manuales: facturación, asistentes en WhatsApp, reportes y sincronización automática.',
    bullets: ['Flujos n8n, APIs y Webhooks', 'Chatbots para WhatsApp y CRM'],
    tech: 'n8n / Python / APIs',
    quoteType: 'Automatización de Procesos & Bots',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
    alt: 'Automatización inteligente de procesos empresariales, flujos y bots',
  },
  {
    id: 'apps-moviles',
    category: 'software',
    wide: false,
    badge: 'iOS & Android Nativo',
    title: 'Aplicaciones Móviles (iOS & Android)',
    description:
      'Apps fluidas en React Native listas para App Store y Google Play con una sola base de código, reduciendo tiempos y costos a la mitad.',
    bullets: ['Push Alerts, GPS y Cámara', 'Modo Offline y Experiencia 60 FPS'],
    tech: 'React Native / Expo',
    quoteType: 'Aplicación Móvil (iOS & Android)',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80',
    alt: 'Aplicaciones móviles para iOS y Android con interfaz táctil fluida',
  },
  {
    id: 'diseno-branding',
    category: 'growth',
    wide: true,
    badge: 'Branding • UI/UX • Piezas',
    eyebrow: 'Identidad & Producto',
    title: 'Diseño Gráfico, Branding & UI/UX',
    description:
      'Tu marca debe verse tan profesional como funciona tu tecnología. Diseñamos tu identidad visual, logotipos, piezas publicitarias y prototipos interactivos en Figma antes de programar.',
    bullets: [
      'Identidad Visual, Logos y Manual de Marca',
      'Prototipos Web y Móvil Interactivos en Figma',
      'Banners, Flyers y Material Publicitario',
    ],
    tech: 'Figma / Branding / Diseño',
    quoteType: 'Diseño Gráfico / Branding / UI-UX',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80',
    alt: 'Diseño gráfico corporativo, identidad de marca y prototipos UI/UX',
  },
  {
    id: 'ecommerce-pos',
    category: 'software',
    wide: false,
    badge: 'Pagos • POS • Ventas',
    title: 'E-Commerce & Puntos de Venta (POS)',
    description:
      'Tiendas online y software táctil para puntos de venta físicos integrados con Stripe, Wompi, MercadoPago e inventario.',
    bullets: ['Checkout Seguro y Pasarelas', 'Panel de Pedidos y Facturación'],
    tech: 'Checkout / POS / APIs',
    quoteType: 'E-Commerce / Punto de Venta (POS)',
    image: 'https://images.unsplash.com/photo-1556742044-3c52d6e88c62?auto=format&fit=crop&w=800&q=80',
    alt: 'Tiendas virtuales de e-commerce y sistemas de pago integrados',
  },
  {
    id: 'redes-growth',
    category: 'growth',
    wide: false,
    badge: 'Social Media • Ads • Growth',
    title: 'Manejo de Redes Sociales & Growth',
    description:
      'Gestionamos Instagram, LinkedIn y TikTok con parrilla de contenido, copywriting y pauta dirigida hacia tu Landing Page o WhatsApp.',
    bullets: ['Estrategia y Parrilla Mensual', 'Embudos de Captación de Leads'],
    tech: 'Contenido / Ads / Leads',
    quoteType: 'Manejo de Redes Sociales & Growth',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80',
    alt: 'Manejo estratégico de redes sociales y crecimiento digital para startups',
  },
  {
    id: 'backend-cloud',
    category: 'automation',
    wide: false,
    badge: 'APIs • Cloud • Soporte',
    title: 'Backend, Cloud & Soporte Evolutivo',
    description:
      'APIs RESTful seguras, bases de datos SQL, despliegue en la nube con SSL y acompañamiento continuo para que tu startup escale sin caídas.',
    bullets: ['Spring Boot, Laravel, Node.js y SQL', 'Mantenimiento y Nuevas Mejoras'],
    tech: 'Spring / Node / Cloud',
    quoteType: 'Backend / APIs / Soporte Cloud',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
    alt: 'Infraestructura de servidores en la nube y arquitectura backend',
  },
];

export const STORIES = [
  {
    shortTag: '01 • WEB',
    shortTitle: 'Landing Pages',
    badge: 'Landing Page de Servicios',
    img: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1100&q=80',
    thumb: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=200&q=70',
    alt: 'Landing Page profesional con diseño minimalista y botones de contacto directo',
    impact: 'Carga < 1s • Conversión Directa a WhatsApp',
    title: 'Landing Pages de Presentación & Ventas',
    challenge: 'Negocios con redes activas pero sin un sitio rápido que convierta visitas en cotizaciones reales.',
    solution:
      'Sitios web ultrarrápidos diseñados para posicionar tu marca, mostrar tu catálogo con claridad y canalizar prospectos calificados directamente hacia tu WhatsApp o correo corporativo.',
    tags: ['Diseño Responsive', 'SEO On-Page', 'Copywriting'],
    quoteType: 'Landing Page de Alta Conversión',
  },
  {
    shortTag: '02 • SAAS',
    shortTitle: 'Sistemas Web',
    badge: 'Sistema Web Corporativo / SaaS',
    img: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1100&q=80',
    thumb: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=200&q=70',
    alt: 'Panel de administración y sistema web corporativo a medida',
    impact: 'Control Total • Roles, Métricas y Reportes SQL',
    title: 'Sistemas de Gestión & Portales Internos',
    challenge: 'Equipos perdiendo horas con hojas de cálculo dispersas, errores manuales y sin visibilidad en tiempo real.',
    solution:
      'Plataformas web seguras donde tu equipo registra operaciones, consulta historiales, gestiona inventarios y exporta reportes en PDF/Excel con control de roles.',
    tags: ['Control de Acceso', 'Base de Datos SQL', 'Dashboards'],
    quoteType: 'Sistema Web Corporativo / Dashboard',
  },
  {
    shortTag: '03 • MÓVIL',
    shortTitle: 'Apps Móviles',
    badge: 'React Native iOS & Android',
    img: 'https://images.unsplash.com/photo-1526470608268-f674ce90ebd4?auto=format&fit=crop&w=1100&q=80',
    thumb: 'https://images.unsplash.com/photo-1526470608268-f674ce90ebd4?auto=format&fit=crop&w=200&q=70',
    alt: 'Aplicación móvil en smartphone para operaciones y usuarios',
    impact: '1 Código → App Store & Google Play (60 FPS)',
    title: 'Aplicaciones Móviles de Negocio',
    challenge: 'Necesidad de llegar al celular de clientes finales o personal en campo con respuesta inmediata y modo offline.',
    solution:
      'Apps móviles nativas y multiplataforma para toma de pedidos, reservas, visitas en campo, notificaciones push y seguimiento en tiempo real.',
    tags: ['iOS & Android', 'Modo Offline', 'Push Alerts'],
    quoteType: 'Aplicación Móvil (iOS & Android)',
  },
  {
    shortTag: '04 • BOTS',
    shortTitle: 'Automatización',
    badge: 'Automatización & Bots Conectados',
    img: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=1100&q=80',
    thumb: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=200&q=70',
    alt: 'Equipo diseñando arquitectura y flujo de software personalizado',
    impact: 'Ahorro Operativo • Flujos 24/7 Sin Errores',
    title: 'Automatización de Procesos & Conexión APIs',
    challenge: 'Procesos repetitivos entre WhatsApp, correos, CRM y facturación que consumen tiempo valioso del equipo.',
    solution:
      'Integramos tus herramientas mediante n8n, webhooks, bots de atención y APIs a medida para automatizar respuestas, cobros y sincronización de datos.',
    tags: ['n8n / Webhooks', 'Bots WhatsApp', 'Integración APIs'],
    quoteType: 'Automatización de Procesos & Bots',
  },
  {
    shortTag: '05 • MARCA',
    shortTitle: 'Diseño & Redes',
    badge: 'Branding, UI/UX & Redes Sociales',
    img: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1100&q=80',
    thumb: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=200&q=70',
    alt: 'Diseño gráfico, identidad visual y estrategia de redes sociales',
    impact: 'Marca Sólida • Contenido + Embudo de Ventas',
    title: 'Identidad Visual, UI/UX & Growth en Redes',
    challenge: 'Startups con buen producto pero sin identidad visual profesional ni estrategia constante para atraer clientes.',
    solution:
      'Creamos tu branding, prototipos en Figma, piezas gráficas publicitarias y gestión estratégica de Instagram/LinkedIn conectada a tu sitio web.',
    tags: ['Identidad Visual', 'Figma UI/UX', 'Social Media'],
    quoteType: 'Manejo de Redes Sociales & Growth',
  },
];

export const TECH_LAYERS = [
  {
    id: 'frontend',
    category: 'frontend',
    capa: 'CAPA 01 • WEB',
    title: 'Frontend Web Moderno',
    accent: 'cyanNeon',
    description:
      'Interfaces web rápidas, modulares y 100% responsivas con gestión de estado compleja y código limpio.',
    items: ['React.js & Redux', 'Angular', 'Next.js', 'TypeScript / JS', 'HTML5 & CSS3', 'Tailwind & Bootstrap'],
    footerLeft: 'SPA • SSR • Dashboards',
    footerRight: 'Carga Ultrarrápida',
  },
  {
    id: 'mobile',
    category: 'mobile',
    capa: 'CAPA 02 • MÓVIL',
    title: 'Apps Móviles Multiplataforma',
    accent: 'electric',
    description:
      'Aplicaciones móviles fluidas para iOS y Android con una sola base de código y funciones nativas del dispositivo.',
    items: ['React Native', 'Expo SDK', 'iOS & Android', 'Push & Geolocalización', 'Modo Offline'],
    footerLeft: 'App Store • Google Play',
    footerRight: 'Fluidez 60 FPS',
  },
  {
    id: 'backend',
    category: 'backend',
    capa: 'CAPA 03 • NEGOCIO',
    title: 'Backend Sólido & APIs',
    accent: 'cyanNeon',
    description:
      'Arquitecturas limpias, seguridad por roles, procesamiento de pagos y servicios REST de alto rendimiento.',
    items: ['Java Spring Boot', 'JPA / Hibernate', 'Node.js & Express', 'PHP & Laravel', 'Sequelize ORM', 'Stripe / Wompi / JWT'],
    footerLeft: 'Clean Architecture • SOLID',
    footerRight: 'Alta Disponibilidad',
  },
  {
    id: 'data',
    category: 'data',
    capa: 'CAPA 04 • INFRAESTRUCTURA',
    title: 'Datos, Cloud & Ágil',
    accent: 'electric',
    description:
      'Bases de datos optimizadas, despliegues continuos en la nube y trabajo transparente bajo metodologías ágiles.',
    items: ['PostgreSQL', 'MySQL & SQL', 'Firebase & Docker', 'Git, GitHub & CI/CD', 'Vercel & Cloud', 'Scrum / Kanban'],
    footerLeft: 'Queries Optimizadas • SSL',
    footerRight: 'Infraestructura Confiable',
  },
  {
    id: 'automation',
    category: 'automation',
    capa: 'CAPA 05 • EFICIENCIA',
    title: 'Automatización & Bots',
    accent: 'cyanNeon',
    description:
      'Conectamos plataformas, automatizamos cargas masivas de datos y creamos bots de atención para ahorrar horas operativas.',
    items: ['n8n / Make', 'Webhooks & APIs', 'Bots WhatsApp', 'Python & Scripts', 'Cargas Excel / PDF'],
    footerLeft: 'Flujos 24/7 • Cero Errores',
    footerRight: 'Ahorro de Tiempo',
  },
  {
    id: 'design',
    category: 'design',
    capa: 'CAPA 06 • CREATIVIDAD',
    title: 'Diseño Gráfico, UI/UX & Redes',
    accent: 'electric',
    description:
      'Equipo creativo dedicado a identidad visual, prototipado de interfaces, piezas publicitarias y gestión estratégica de redes sociales.',
    items: ['Figma (UI/UX)', 'Adobe Photoshop', 'Adobe Illustrator', 'Premiere & After Effects', 'Branding & Canva Pro', 'Meta Ads & Social Media'],
    footerLeft: 'Identidad • Reels • Pauta',
    footerRight: 'Marca Memorable',
  },
];

export const FAQS = [
  {
    category: 'software',
    tag: 'Propiedad',
    question: '¿El código fuente y los diseños editables son 100% míos al finalizar?',
    answer:
      'Sí. Todo el código fuente, bases de datos, repositorios en GitHub y archivos editables de diseño (Figma, Illustrator, Photoshop) se entregan a tu nombre sin ataduras ni cobros mensuales obligatorios de licencia.',
  },
  {
    category: 'software',
    tag: 'Tiempos',
    question: '¿Cuánto tiempo toma lanzar una Landing Page, un MVP o una App Móvil?',
    answer:
      'Una Landing Page profesional suele estar lista en 5 a 10 días. Un MVP o Sistema Web a medida toma entre 3 y 6 semanas trabajando por sprints con avances y demostraciones reales cada semana.',
  },
  {
    category: 'design',
    tag: 'Servicios Sueltos',
    question: '¿Puedo contratar solo diseño gráfico, manejo de redes o automatización?',
    answer:
      'Claro que sí. Puedes contratar cada servicio por separado (por ejemplo, solo identidad visual, gestión mensual de redes o un bot de WhatsApp con n8n) o combinarlos en un Paquete Startup 360°.',
  },
  {
    category: 'software',
    tag: 'Automatización',
    question: '¿Cómo funcionan los bots de WhatsApp y la automatización de procesos?',
    answer:
      'Conectamos tus formularios, WhatsApp, CRM, hojas de Excel y pasarelas de pago usando herramientas como n8n, webhooks y APIs a medida para responder clientes 24/7, agendar citas o generar reportes sin trabajo manual.',
  },
  {
    category: 'design',
    tag: 'Marca & Redes',
    question: '¿Qué incluye el servicio de Diseño Gráfico, Branding y Redes Sociales?',
    answer:
      'Trabajamos junto a nuestro especialista creativo en diseño de logotipos, manual de marca, prototipos UI/UX en Figma, piezas publicitarias, edición de reels y parrilla estratégica mensual para Instagram, LinkedIn o TikTok.',
  },
  {
    category: 'payments',
    tag: 'Pagos',
    question: '¿Cómo manejan los pagos y el presupuesto del proyecto?',
    answer:
      'Trabajamos por hitos transparentes (un anticipo al iniciar, avances aprobados y saldo contra entrega en producción). Nos adaptamos al alcance real de tu startup o negocio sin costos ocultos.',
  },
  {
    category: 'payments',
    tag: 'Despliegue',
    question: '¿Incluyen dominio, hosting en la nube y publicación en tiendas de Apps?',
    answer:
      'Te asesoramos y configuramos todo el despliegue en plataformas modernas (Vercel, servidores cloud, SSL y base de datos) y te acompañamos paso a paso en la publicación de tu app en Google Play y App Store.',
  },
  {
    category: 'payments',
    tag: 'Soporte',
    question: '¿Qué pasa después de entregar el proyecto? ¿Ofrecen soporte y mejoras?',
    answer:
      'Cada entrega incluye capacitación para tu equipo y garantía técnica post-lanzamiento. Si luego deseas sumar nuevas funciones, automatizaciones o mantenimiento mensual, seguimos acompañándote.',
  },
];
