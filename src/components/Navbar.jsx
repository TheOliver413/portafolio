import { useState, useEffect } from 'react';
import { Sun, Moon, ArrowUpRight, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#desarrollos', label: 'Desarrollos' },
  { href: '#nosotros', label: 'Nuestro Enfoque' },
  { href: '#tecnologias', label: 'Tecnologías' },
  { href: '#contacto', label: 'Contacto' },
];

export default function Navbar({ isDark, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('#inicio');
  const [mobileOpen, setMobileOpen] = useState(false);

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

        <div className="flex items-center gap-3">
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
            className="btn-sheen hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-electric hover:bg-cyan-600 active:scale-[0.98] text-white font-display font-semibold text-sm shadow-glow-blue hover:shadow-glow-cyan transition-all duration-300 border border-cyan-400/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyanNeon"
          >
            <span>Cotizar Proyecto</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Abrir menú de navegación"
            aria-expanded={mobileOpen}
            className="md:hidden p-2.5 rounded-xl theme-bg-secondary border theme-border theme-text-secondary hover:border-cyanNeon/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyanNeon"
          >
            {mobileOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden theme-bg-secondary backdrop-blur-2xl border-b theme-border px-6 py-5 space-y-3 overscroll-contain">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-base font-medium theme-text-primary hover:text-cyanNeon transition-colors"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2">
            <a
              href="#contacto"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex justify-center items-center gap-2 px-5 py-3 rounded-xl bg-electric text-white font-display font-semibold text-sm shadow-glow-blue"
            >
              <span>Cotizar Proyecto</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
