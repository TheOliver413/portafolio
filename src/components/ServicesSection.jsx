import { useState, useEffect, useRef } from 'react';
import { SERVICES } from '../data/portfolioData';

const CATEGORIES = [
  { id: 'all', label: 'Todos (10)' },
  { id: 'software', label: 'Software & Apps' },
  { id: 'automation', label: 'Automatización & Cloud' },
  { id: 'growth', label: 'Diseño, 3D & Growth' },
];

export default function ServicesSection({ onSelectQuote }) {
  const [viewMode, setViewMode] = useState('carousel');
  const [activeCategory, setActiveCategory] = useState('all');
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const trackRef = useRef(null);

  const filteredServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

  useEffect(() => {
    const el = trackRef.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => setIsVisible(entries[0].isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }, [activeCategory, viewMode]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (viewMode !== 'carousel' || prefersReducedMotion) return;

    const timer = setInterval(() => {
      const el = trackRef.current;
      if (!el || isHovered || !isVisible || document.hidden) return;
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 10) return;
      const step = Math.max(320, el.clientWidth * 0.5);
      if (el.scrollLeft >= maxScroll - 16) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        el.scrollBy({ left: step, behavior: 'smooth' });
      }
    }, 4200);

    return () => clearInterval(timer);
  }, [viewMode, isHovered, isVisible]);

  const scrollByStep = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(300, el.clientWidth * 0.7);
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <section id="servicios" className="relative py-24 lg:py-32 theme-bg-secondary border-t theme-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div data-reveal className="section-header max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-electric/10 border border-electric/30 theme-cyan font-mono text-xs uppercase tracking-widest mb-4">
              <span>// 01. SERVICIOS ESPECIALIZADOS</span>
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl theme-text-primary tracking-tight mb-4">
              Soluciones Startup <span className="theme-cyan">360° a tu Medida</span>
            </h2>
            <p className="theme-text-secondary text-base sm:text-lg leading-relaxed">
              Desde tu primer MVP o Landing Page hasta automatización de procesos, diseño de marca y crecimiento en redes sociales.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-end">
            <div
              className="inline-flex p-1 rounded-xl theme-bg-primary border theme-border"
              role="group"
              aria-label="Modo de visualización de servicios"
            >
              <button
                type="button"
                onClick={() => setViewMode('carousel')}
                className={`px-3.5 py-2 rounded-lg font-mono text-xs transition-all ${
                  viewMode === 'carousel'
                    ? 'bg-electric text-white shadow-glow-blue'
                    : 'theme-text-secondary hover:text-cyanNeon'
                }`}
              >
                Carrusel Auto
              </button>
              <button
                type="button"
                onClick={() => setViewMode('bento')}
                className={`px-3.5 py-2 rounded-lg font-mono text-xs transition-all ${
                  viewMode === 'bento'
                    ? 'bg-electric text-white shadow-glow-blue'
                    : 'theme-text-secondary hover:text-cyanNeon'
                }`}
              >
                Bento Grid
              </button>
            </div>

            {viewMode === 'carousel' && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollByStep(-1)}
                  aria-label="Servicio anterior"
                  className="w-10 h-10 rounded-xl theme-bg-primary border theme-border hover:border-cyanNeon/60 flex items-center justify-center theme-text-primary transition-colors"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => scrollByStep(1)}
                  aria-label="Siguiente servicio"
                  className="w-10 h-10 rounded-xl theme-bg-primary border theme-border hover:border-cyanNeon/60 flex items-center justify-center theme-text-primary transition-colors"
                >
                  →
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 mb-10" role="tablist" aria-label="Categorías de servicios">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            const isCreative = cat.id === 'growth';
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl font-mono text-xs uppercase tracking-wider transition-colors ${
                  active
                    ? isCreative
                      ? 'bg-crimson text-white border border-rose-400/50 shadow-glow-crimson'
                      : 'bg-electric text-white border border-cyan-400/40 shadow-glow-blue'
                    : isCreative
                    ? 'theme-bg-primary theme-text-secondary border theme-border hover:border-crimson/60 hover:text-crimson dark:hover:text-rose-400'
                    : 'theme-bg-primary theme-text-secondary border theme-border hover:border-cyanNeon/50'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div
          id="services-track"
          ref={trackRef}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={() => setIsHovered(true)}
          onTouchEnd={() => setIsHovered(false)}
          className={viewMode === 'carousel' ? 'is-carousel' : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'}
        >
          {filteredServices.map((srv) => {
            const isCreative = srv.category === 'growth';
            const accentText = isCreative ? 'text-crimson dark:text-rose-400' : 'theme-cyan';
            const hoverTitle = isCreative
              ? 'group-hover:text-crimson dark:group-hover:text-rose-400'
              : 'group-hover:text-electric dark:group-hover:text-cyanNeon';
            const badgeStyle = isCreative
              ? 'bg-crimson/90 text-white border-rose-400/40'
              : 'bg-obsidian/85 text-cyanNeon border-cyanNeon/30';

            const isWideBento = viewMode === 'bento' && srv.wide && activeCategory === 'all';
            if (isWideBento) {
              return (
                <article key={srv.id} className="service-card lg:col-span-2 cyber-card rounded-2xl overflow-hidden group">
                  <div className="bento-wide-inner grid grid-cols-1 md:grid-cols-5 h-full">
                    <div className="bento-wide-media relative md:col-span-2 min-h-[210px] overflow-hidden">
                      <img
                        src={srv.image}
                        alt={srv.alt}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      {srv.featuredBadge ? (
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-electric text-[10px] font-mono text-white font-semibold shadow-glow-blue">
                          {srv.featuredBadge}
                        </span>
                      ) : (
                        <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-md backdrop-blur-md text-[10px] font-mono border ${badgeStyle}`}>
                          {srv.badge}
                        </span>
                      )}
                    </div>
                    <div className="md:col-span-3 p-6 flex flex-col justify-between">
                      <div>
                        <span className={`font-mono text-[11px] uppercase tracking-widest ${accentText}`}>{srv.eyebrow}</span>
                        <h3 className={`font-display font-bold text-xl sm:text-2xl theme-text-primary mt-1 mb-2 ${hoverTitle} transition-colors`}>
                          {srv.title}
                        </h3>
                        <p className="theme-text-secondary text-sm leading-relaxed mb-4">{srv.description}</p>
                        <ul className="space-y-1.5 text-xs theme-text-muted mb-4 font-mono">
                          {srv.bullets.map((b) => (
                            <li key={b} className="flex items-center gap-2">
                              <span className={accentText}>✓</span> {b}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="pt-4 border-t theme-border space-y-3">
                        <div className="flex items-center justify-between text-xs font-mono theme-text-muted">
                          <span>Stack:</span>
                          <span className={accentText}>{srv.tech}</span>
                        </div>
                        <a
                          href="#contacto"
                          onClick={() => onSelectQuote(srv.quoteType)}
                          className={`btn-sheen w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-white font-display font-bold text-sm transition-all ${
                            isCreative
                              ? 'bg-crimson hover:bg-rose-600 shadow-glow-crimson'
                              : 'bg-electric hover:bg-cyan-600 shadow-glow-blue'
                          }`}
                        >
                          <span>Cotizar este servicio</span>
                          <span>→</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            }

            return (
              <article key={srv.id} className="service-card cyber-card rounded-2xl overflow-hidden flex flex-col justify-between group">
                <div>
                  <div className="relative h-44 w-full overflow-hidden">
                    <img
                      src={srv.image}
                      alt={srv.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-md backdrop-blur-md text-[10px] font-mono border ${badgeStyle}`}>
                      {srv.featuredBadge || srv.badge}
                    </span>
                  </div>
                  <div className="p-6 pb-4">
                    <h3 className={`font-display font-bold text-xl theme-text-primary mb-2 ${hoverTitle} transition-colors`}>
                      {srv.title}
                    </h3>
                    <p className="theme-text-secondary text-sm leading-relaxed mb-4">{srv.description}</p>
                    <ul className="space-y-1.5 text-xs theme-text-muted font-mono">
                      {srv.bullets.map((b) => (
                        <li key={b} className="flex items-center gap-2">
                          <span className={accentText}>✓</span> {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-4 border-t theme-border space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono theme-text-muted">
                    <span>Stack:</span>
                    <span className={accentText}>{srv.tech}</span>
                  </div>
                  <a
                    href="#contacto"
                    onClick={() => onSelectQuote(srv.quoteType)}
                    className={`btn-sheen w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-white font-display font-bold text-sm transition-all ${
                      isCreative
                        ? 'bg-crimson hover:bg-rose-600 shadow-glow-crimson'
                        : 'bg-electric hover:bg-cyan-600 shadow-glow-blue'
                    }`}
                  >
                    <span>Cotizar este servicio</span>
                    <span>→</span>
                  </a>
                </div>
              </article>
            );
          })}

          {viewMode === 'bento' && activeCategory === 'all' && (
            <article className="service-card rounded-2xl p-6 flex flex-col justify-between bg-gradient-to-br from-electric/20 via-cyanNeon/10 to-transparent border border-cyanNeon/40 shadow-glow-cyan">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-electric text-white flex items-center justify-center font-display font-extrabold text-lg shadow-glow-blue">
                  360°
                </div>
                <h3 className="font-display font-bold text-xl theme-text-primary">
                  ¿Necesitas un Paquete Startup Completo?
                </h3>
                <p className="theme-text-secondary text-sm leading-relaxed">
                  Combinamos identidad visual, Landing Page o App, automatización y gestión inicial de redes en un solo plan escalonado para lanzar tu marca con fuerza.
                </p>
                <ul className="space-y-1.5 text-xs theme-text-muted font-mono">
                  <li className="flex items-center gap-2">
                    <span className="theme-cyan">✓</span> Diagnóstico Técnico Sin Costo
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="theme-cyan">✓</span> Presupuesto Flexible por Fases
                  </li>
                </ul>
              </div>
              <a
                href="#contacto"
                onClick={() => onSelectQuote('Paquete Startup 360° (Web + Marca + Redes)')}
                className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-electric hover:bg-cyan-600 text-white font-display font-bold text-sm shadow-glow-blue transition-colors"
              >
                <span>Armar mi Plan a Medida</span>
                <span>→</span>
              </a>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
