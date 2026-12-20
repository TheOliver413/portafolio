import { ArrowRight, FolderKanban, Check, Zap, Users } from 'lucide-react';

export default function Hero() {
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
        className="hero-orb-2 absolute bottom-10 left-10 w-[360px] h-[360px] bg-cyanNeon/10 rounded-full blur-[120px] pointer-events-none z-0"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-7 text-left space-y-6">
            <div
              style={{ '--hero-delay': '40ms' }}
              className="hero-anim inline-flex flex-wrap items-center gap-2.5 px-4 py-1.5 rounded-full theme-bg-secondary border theme-border shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-cyanNeon animate-pulse" />
              <span className="font-mono text-xs uppercase tracking-widest theme-cyan font-semibold">
                SOFTWARE A MEDIDA &amp; APPS MÓVILES
              </span>
              <span aria-hidden="true" className="hidden sm:inline-block theme-text-muted">|</span>
              <span className="text-xs theme-text-muted">
                Liderado por{' '}
                <strong className="theme-text-primary font-semibold" translate="no">
                  Oliver Borda
                </strong>
              </span>
            </div>

            <h1
              style={{ '--hero-delay': '120ms' }}
              className="hero-anim font-display font-extrabold text-4xl sm:text-5xl lg:text-[3.55rem] tracking-tight leading-[1.1] text-gradient-cyber"
            >
              Desarrollo de Software a Medida, Web &amp; Apps Móviles Profesionales
            </h1>

            <p
              style={{ '--hero-delay': '210ms' }}
              className="hero-anim text-base sm:text-lg theme-text-secondary max-w-2xl leading-relaxed font-normal"
            >
              Somos un equipo ágil y dedicado a transformar tus ideas en productos digitales de alto impacto: desde{' '}
              <span className="theme-cyan font-semibold">Landing Pages de alta conversión</span> y{' '}
              <span className="theme-cyan font-semibold">Sistemas Corporativos a Medida</span> hasta{' '}
              <span className="theme-cyan font-semibold">Aplicaciones Móviles</span>, automatización y diseño de marca.
            </p>

            <div
              style={{ '--hero-delay': '290ms' }}
              className="hero-anim flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
            >
              <a
                href="#contacto"
                className="btn-sheen inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-electric hover:bg-cyan-600 active:scale-[0.98] text-white font-display font-bold text-base shadow-glow-blue hover:shadow-glow-cyan transition-all duration-300 border border-cyan-400/40 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyanNeon"
              >
                <span>Iniciar un Proyecto</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </a>
              <a
                href="#desarrollos"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl theme-bg-secondary hover:border-cyanNeon/60 theme-text-primary font-display font-semibold text-base border theme-border transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyanNeon"
              >
                <FolderKanban className="w-5 h-5 theme-cyan" aria-hidden="true" />
                <span>Ver Desarrollos</span>
              </a>
            </div>

            <div
              style={{ '--hero-delay': '370ms' }}
              className="hero-anim grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-4 tabular-nums"
            >
              <div className="cyber-card rounded-2xl p-4 flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-electric/15 border border-electric/40 flex items-center justify-center theme-cyan shrink-0 mt-0.5">
                  <Check className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display font-bold text-sm theme-text-primary">100% a Medida</p>
                  <p className="font-mono text-[11px] theme-text-muted leading-snug mt-0.5">Adaptado a tu negocio</p>
                </div>
              </div>

              <div className="cyber-card rounded-2xl p-4 flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyanNeon/15 border border-cyanNeon/40 flex items-center justify-center theme-cyan shrink-0 mt-0.5">
                  <Zap className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display font-bold text-sm theme-text-primary">Enfoque UX/UI</p>
                  <p className="font-mono text-[11px] theme-text-muted leading-snug mt-0.5">Interfaces rápidas e intuitivas</p>
                </div>
              </div>

              <div className="cyber-card rounded-2xl p-4 flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-electric/15 border border-electric/40 flex items-center justify-center theme-cyan shrink-0 mt-0.5">
                  <Users className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display font-bold text-sm theme-text-primary">Trato Directo</p>
                  <p className="font-mono text-[11px] theme-text-muted leading-snug mt-0.5">Equipo cercano y dedicado</p>
                </div>
              </div>
            </div>
          </div>

          <div style={{ '--hero-delay': '200ms' }} className="lg:col-span-5 hero-anim relative flex items-center justify-center">
            <div className="relative w-full rounded-3xl cyber-card overflow-hidden p-3 shadow-2xl">
              <div className="flex items-center justify-between pb-3 px-3 pt-1 border-b theme-border">
                <div className="flex items-center gap-2">
                  <span aria-hidden="true" className="w-3 h-3 rounded-full bg-red-500/80" />
                  <span aria-hidden="true" className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <span aria-hidden="true" className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 font-mono text-xs theme-text-secondary" translate="no">
                    tgb_app_dashboard.tsx
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-500 font-mono text-[10px]">
                  60&nbsp;FPS UI
                </span>
              </div>

              <div className="relative h-64 sm:h-72 w-full rounded-2xl overflow-hidden mt-3 group">
                <img
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80"
                  alt="Dashboard corporativo desarrollado a medida por TGB Tech Studio con gráficos en tiempo real"
                  className="w-full h-full object-cover object-left-top transform group-hover:scale-105 transition-transform duration-700"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-obsidian/85 backdrop-blur-md border border-cyanNeon/30 flex items-center justify-between text-white">
                  <div>
                    <p className="font-display font-bold text-xs">Sistemas Web &amp; Apps Móviles</p>
                    <p className="font-mono text-[10px] text-cyanNeon">React • React Native • Spring Boot</p>
                  </div>
                  <span className="w-2.5 h-2.5 rounded-full bg-cyanNeon animate-ping" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 mt-3 pt-1">
                <div className="p-3 rounded-xl theme-bg-tertiary border theme-border flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-electric text-white flex items-center justify-center font-bold text-xs shrink-0">
                    iOS
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold theme-text-primary leading-tight">Apps Móviles</p>
                    <p className="text-[10px] theme-text-muted truncate">iOS &amp; Android</p>
                  </div>
                </div>
                <div className="p-3 rounded-xl theme-bg-tertiary border theme-border flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-cyanNeon text-obsidian flex items-center justify-center font-bold text-xs shrink-0">
                    &lt;/&gt;
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold theme-text-primary leading-tight">Software a Medida</p>
                    <p className="text-[10px] theme-text-muted truncate">100% Personalizado</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
