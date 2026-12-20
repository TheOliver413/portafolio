import { useState, useEffect } from 'react';
import {
  ArrowRight,
  Layers,
  Code2,
  Smartphone,
  Zap,
  Palette,
  Check,
  Users,
  Sparkles,
} from 'lucide-react';

const HERO_PILLARS = [
  {
    id: 'web',
    label: 'Web & SaaS',
    file: 'tgb_web_platform.tsx',
    badge: '60 FPS UI',
    title: 'Landing Pages & Sistemas Web a Medida',
    stack: 'React • Angular • Spring Boot • SQL',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    alt: 'Dashboard corporativo y sistema web desarrollado por TGB Tech Studio',
    icon: Code2,
    tagA: 'Carga < 1s',
    tagB: 'Código 100% Tuyo',
  },
  {
    id: 'mobile',
    label: 'Apps Móviles',
    file: 'tgb_mobile_app.tsx',
    badge: 'iOS & Android',
    title: 'Apps Multiplataforma en React Native',
    stack: 'React Native • Expo • Push • Modo Offline',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80',
    alt: 'Aplicación móvil para iOS y Android con interfaz moderna',
    icon: Smartphone,
    tagA: 'App Store',
    tagB: 'Google Play',
  },
  {
    id: 'automation',
    label: 'Automatización',
    file: 'tgb_workflows.flow',
    badge: '24/7 Bots',
    title: 'Flujos Automáticos, Webhooks & Bots',
    stack: 'n8n • Python • WhatsApp API • CRM',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    alt: 'Automatización de procesos empresariales y bots conectados',
    icon: Zap,
    tagA: 'Cero Manual',
    tagB: 'Integración APIs',
  },
  {
    id: 'design',
    label: 'Diseño, 3D & Redes',
    file: 'tgb_brand_3d.fig',
    badge: '3D • Motion • Ads',
    title: 'Branding B2B/B2C, Modelado 3D, VR & Motion',
    stack: 'Figma • Photoshop • Illustrator • 3D / VR • After Effects',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1200&q=80',
    alt: 'Diseño gráfico profesional, modelado 3D, branding y gestión de redes sociales',
    icon: Palette,
    tagA: 'Branding & 3D',
    tagB: 'Contenido & Leads',
  },
];

export default function Hero() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => {
      if (!document.hidden) {
        setActiveIdx((prev) => (prev + 1) % HERO_PILLARS.length);
      }
    }, 4500);
    return () => clearInterval(timer);
  }, [paused]);

  const active = HERO_PILLARS[activeIdx];

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden bg-cyber-grid theme-bg-primary"
    >
      <div
        aria-hidden="true"
        className="hero-orb-1 absolute top-1/4 right-10 w-[520px] h-[520px] bg-electric/15 rounded-full blur-[140px] pointer-events-none z-0"
      />
      <div
        aria-hidden="true"
        className="hero-orb-2 absolute bottom-10 left-10 w-[360px] h-[360px] bg-crimson/10 rounded-full blur-[120px] pointer-events-none z-0"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Columna Izquierda: Propuesta de Valor Clara 360° */}
          <div className="lg:col-span-6 text-left space-y-6">
            <div
              style={{ '--hero-delay': '40ms' }}
              className="hero-anim inline-flex flex-wrap items-center gap-2.5 px-4 py-1.5 rounded-full theme-bg-secondary border theme-border shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-cyanNeon animate-pulse" />
              <span className="font-mono text-xs uppercase tracking-widest theme-cyan font-semibold">
                ESTUDIO DIGITAL 360°
              </span>
              <span aria-hidden="true" className="hidden sm:inline-block theme-text-muted">|</span>
              <span className="text-xs theme-text-muted">
                <strong className="theme-text-primary font-semibold" translate="no">
                  Oliver Borda
                </strong>{' '}
                &amp;{' '}
                <strong className="text-crimson dark:text-rose-400 font-semibold" translate="no">
                  Iván Arias
                </strong>
              </span>
            </div>

            <h1
              style={{ '--hero-delay': '120ms' }}
              className="hero-anim font-display font-extrabold text-4xl sm:text-5xl lg:text-[3.35rem] tracking-tight leading-[1.08] text-gradient-cyber"
            >
              Software a Medida, Automatización y Diseño para Hacer Crecer tu Negocio
            </h1>

            <p
              style={{ '--hero-delay': '200ms' }}
              className="hero-anim text-base sm:text-lg theme-text-secondary max-w-xl leading-relaxed font-normal"
            >
              Somos un estudio ágil que une ingeniería y creatividad en un solo lugar:{' '}
              <span className="theme-cyan font-semibold">Landing Pages y Sistemas Web</span>,{' '}
              <span className="theme-cyan font-semibold">Apps Móviles</span>,{' '}
              <span className="theme-cyan font-semibold">Bots de Automatización</span> y{' '}
              <span className="theme-cyan font-semibold">Diseño Gráfico con Redes Sociales</span>.
            </p>

            {/* Chips interactivos de todo lo que hacemos */}
            <div style={{ '--hero-delay': '250ms' }} className="hero-anim flex flex-wrap gap-2">
              {HERO_PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                const isSelected = idx === activeIdx;
                const isDesign = pillar.id === 'design';
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => {
                      setActiveIdx(idx);
                      setPaused(true);
                    }}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl font-mono text-xs border transition-all ${
                      isSelected
                        ? isDesign
                          ? 'bg-crimson/15 border-crimson/60 text-crimson dark:text-rose-400 shadow-glow-crimson font-semibold'
                          : 'bg-electric/15 border-cyanNeon/60 theme-cyan shadow-glow-cyan font-semibold'
                        : isDesign
                        ? 'theme-bg-secondary theme-border theme-text-secondary hover:border-crimson/50'
                        : 'theme-bg-secondary theme-border theme-text-secondary hover:border-cyanNeon/40'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{pillar.label}</span>
                  </button>
                );
              })}
            </div>

            {/* CTAs */}
            <div
              style={{ '--hero-delay': '300ms' }}
              className="hero-anim flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-1"
            >
              <a
                href="#contacto"
                className="btn-sheen inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl bg-electric hover:bg-cyan-600 active:scale-[0.98] text-white font-display font-bold text-base shadow-glow-blue hover:shadow-glow-cyan transition-all duration-300 border border-cyan-400/40 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyanNeon"
              >
                <span>Cotizar mi Proyecto</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </a>
              <a
                href="#servicios"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl theme-bg-secondary hover:border-cyanNeon/60 theme-text-primary font-display font-semibold text-base border theme-border transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyanNeon"
              >
                <Layers className="w-5 h-5 theme-cyan" aria-hidden="true" />
                <span>Ver Servicios 360°</span>
              </a>
            </div>

            {/* Garantías Clave */}
            <div
              style={{ '--hero-delay': '370ms' }}
              className="hero-anim grid grid-cols-3 gap-3 pt-2 tabular-nums"
            >
              <div className="cyber-card rounded-2xl p-3.5 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-electric/15 border border-electric/40 flex items-center justify-center theme-cyan shrink-0">
                  <Check className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="font-display font-bold text-xs sm:text-sm theme-text-primary truncate">100% Tuyo</p>
                  <p className="font-mono text-[10px] theme-text-muted truncate">Código y Diseño</p>
                </div>
              </div>

              <div className="cyber-card rounded-2xl p-3.5 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-cyanNeon/15 border border-cyanNeon/40 flex items-center justify-center theme-cyan shrink-0">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="font-display font-bold text-xs sm:text-sm theme-text-primary truncate">Tech + Marca</p>
                  <p className="font-mono text-[10px] theme-text-muted truncate">Todo Integrado</p>
                </div>
              </div>

              <div className="cyber-card rounded-2xl p-3.5 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-electric/15 border border-electric/40 flex items-center justify-center theme-cyan shrink-0">
                  <Users className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="font-display font-bold text-xs sm:text-sm theme-text-primary truncate">Trato Directo</p>
                  <p className="font-mono text-[10px] theme-text-muted truncate">Sprints Reales</p>
                </div>
              </div>
            </div>
          </div>

          {/* Columna Derecha: Studio Showcase Interactivo en Vivo */}
          <div
            style={{ '--hero-delay': '200ms' }}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="lg:col-span-6 hero-anim relative flex items-center justify-center"
          >
            <div className="relative w-full rounded-3xl cyber-card overflow-hidden p-3.5 shadow-2xl">
              {/* Barra de ventana */}
              <div className="flex items-center justify-between pb-3 px-3 pt-1 border-b theme-border">
                <div className="flex items-center gap-2 min-w-0">
                  <span aria-hidden="true" className="w-3 h-3 rounded-full bg-red-500/80 shrink-0" />
                  <span aria-hidden="true" className="w-3 h-3 rounded-full bg-yellow-500/80 shrink-0" />
                  <span aria-hidden="true" className="w-3 h-3 rounded-full bg-emerald-500/80 shrink-0" />
                  <span className="ml-2 font-mono text-xs theme-text-secondary truncate" translate="no">
                    {active.file}
                  </span>
                </div>
                <span
                  className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] shrink-0 ${
                    active.id === 'design'
                      ? 'bg-crimson/20 text-crimson dark:text-rose-400'
                      : 'bg-emerald-500/15 text-emerald-500'
                  }`}
                >
                  {active.badge}
                </span>
              </div>

              {/* Imagen / Preview Dinámico */}
              <div key={active.id} className="story-stage-enter relative h-64 sm:h-80 w-full rounded-2xl overflow-hidden mt-3 group">
                <img
                  src={active.image}
                  alt={active.alt}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

                <div className="absolute bottom-3.5 left-3.5 right-3.5 p-3.5 rounded-xl bg-obsidian/85 backdrop-blur-md border border-cyanNeon/30 flex items-center justify-between gap-3 text-white">
                  <div className="min-w-0">
                    <p className="font-display font-bold text-sm truncate">{active.title}</p>
                    <p className="font-mono text-[11px] text-cyanNeon truncate">{active.stack}</p>
                  </div>
                  <span className="w-2.5 h-2.5 rounded-full bg-cyanNeon animate-ping shrink-0" />
                </div>
              </div>

              {/* Pestañas inferiores rápidas + highlights */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3 pt-1">
                {HERO_PILLARS.map((pillar, idx) => {
                  const Icon = pillar.icon;
                  const isSelected = idx === activeIdx;
                  const isDesign = pillar.id === 'design';
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => {
                        setActiveIdx(idx);
                        setPaused(true);
                      }}
                      className={`p-2.5 rounded-xl border text-left transition-all flex items-center gap-2 ${
                        isSelected
                          ? isDesign
                            ? 'bg-crimson/15 border-crimson/60 theme-text-primary'
                            : 'bg-electric/15 border-cyanNeon/60 theme-text-primary'
                          : 'theme-bg-tertiary theme-border theme-text-muted hover:border-cyanNeon/40'
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          isSelected ? (isDesign ? 'text-crimson dark:text-rose-400' : 'theme-cyan') : ''
                        }`}
                        aria-hidden="true"
                      />
                      <span className="font-mono text-[11px] font-semibold truncate">{pillar.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
