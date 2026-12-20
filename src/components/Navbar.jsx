import { useState, useEffect } from 'react';
import { Sun, Moon, ArrowUpRight, Home, Layers, Sparkles, Cpu, Send } from 'lucide-react';

const NAV_LINKS = [
  { href: '#inicio', label: 'Inicio', shortLabel: 'Inicio', icon: Home },
  { href: '#servicios', label: 'Servicios', shortLabel: 'Servicios', icon: Layers },
  { href: '#desarrollos', label: 'Desarrollos', shortLabel: 'Casos', icon: Sparkles },
  { href: '#nosotros', label: 'Nuestro Enfoque', shortLabel: null, icon: null },
  { href: '#tecnologias', label: 'Tecnologías', shortLabel: 'Stack', icon: Cpu },
  { href: '#contacto', label: 'Contacto', shortLabel: 'Cotizar', icon: Send },
];

const MOBILE_DOCK_LINKS = NAV_LINKS.filter((item) => item.shortLabel);

export default function Navbar({ isDark, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('#inicio');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll('main section[id]');
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header
        id="navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 theme-nav backdrop-blur-xl border-b ${
          scrolled ? 'nav-scrolled' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a
            href="#inicio"
            className="flex items-center gap-3 group rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyanNeon"
          >
            <div className="relative w-11 h-11 rounded-xl theme-bg-secondary border theme-border flex items-center justify-center overflow-hidden group-hover:border-cyanNeon/60 transition-colors shadow-glow-blue">
              <div className="absolute inset-0 bg-gradient-to-br from-electric/25 via-transparent to-cyanNeon/25 opacity-80" />
              <svg
                aria-hidden="true"
                className="w-6 h-6 theme-cyan relative z-10 transform group-hover:rotate-12 transition-transform duration-300"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2" strokeLinecap="round" strokeLinejoin="round" />
                <polyline points="3 7 12 12 21 7" strokeLinecap="round" strokeLinejoin="round" />
                <line x1="12" y1="22" x2="12" y2="12" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="12" cy="12" r="2" fill="#0e7490" stroke="none" />
              </svg>
            </div>
            <div className="flex flex-col leading-none" translate="no">
              <span className="font-display font-extrabold text-xl tracking-tight theme-text-primary">TGB</span>
              <span className="font-mono text-[10px] tracking-[0.25em] theme-cyan font-semibold mt-0.5">
                TECH STUDIO
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-1" aria-label="Navegación Principal">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`nav-link px-3.5 py-2 text-sm font-medium theme-text-secondary hover:text-cyanNeon transition-colors rounded-lg ${
                  activeHref === item.href ? 'is-active' : ''
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Alternar modo claro y oscuro"
              className="p-2.5 rounded-xl theme-bg-secondary border theme-border theme-text-secondary hover:border-cyanNeon/50 transition-colors flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyanNeon"
            >
              {isDark ? (
                <Sun className="w-5 h-5 text-amber-400" aria-hidden="true" />
              ) : (
                <Moon className="w-5 h-5 text-electric" aria-hidden="true" />
              )}
              <span className="hidden lg:inline font-mono text-xs">
                {isDark ? 'Modo Claro' : 'Modo Oscuro'}
              </span>
            </button>

            <a
              href="#contacto"
              className="btn-sheen inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 py-2.5 rounded-xl bg-electric hover:bg-cyan-600 active:scale-[0.98] text-white font-display font-semibold text-xs sm:text-sm shadow-glow-blue hover:shadow-glow-cyan transition-all duration-300 border border-cyan-400/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyanNeon"
            >
              <span>Cotizar</span>
              <span className="hidden sm:inline">Proyecto</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      {/* Dock Inferior Flotante en Móvil (reemplaza el menú hamburguesa) */}
      <nav
        aria-label="Navegación Móvil Rápida"
        className="md:hidden fixed bottom-3 left-3 right-3 z-50 theme-nav backdrop-blur-2xl border theme-border rounded-2xl px-1.5 py-1.5 shadow-2xl"
      >
        <div className="grid grid-cols-5 gap-1">
          {MOBILE_DOCK_LINKS.map((item) => {
            const Icon = item.icon;
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-xl transition-all ${
                  isActive
                    ? 'bg-electric/15 theme-cyan font-semibold'
                    : 'theme-text-muted hover:theme-text-primary'
                }`}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
                <span className="font-mono text-[10px] leading-none">{item.shortLabel}</span>
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}
