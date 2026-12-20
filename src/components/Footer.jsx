import { CONTACT_INFO } from '../data/portfolioData';

export default function Footer() {
  const year = new Intl.DateTimeFormat('es-CO', { year: 'numeric' }).format(new Date());

  return (
    <footer className="theme-bg-primary border-t theme-border pt-16 pb-24 md:pb-12 text-sm theme-text-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b theme-border">
          <div className="space-y-4">
            <div className="flex items-center gap-3" translate="no">
              <div className="w-9 h-9 rounded-lg theme-bg-secondary border border-cyanNeon/40 flex items-center justify-center theme-cyan">
                <svg aria-hidden="true" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2" strokeLinecap="round" strokeLinejoin="round" />
                  <polyline points="3 7 12 12 21 7" strokeLinecap="round" strokeLinejoin="round" />
                  <line x1="12" y1="22" x2="12" y2="12" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <span className="font-display font-bold text-base theme-text-primary block leading-none">
                  TGB Tech Studio
                </span>
                <span className="font-mono text-[10px] theme-cyan tracking-widest">TGB LABS</span>
              </div>
            </div>
            <p className="text-xs leading-relaxed">
              Estudio de desarrollo de software a medida, aplicaciones móviles, automatización y diseño de marca liderado por Oliver Borda.
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider theme-text-primary mb-4 font-semibold">
              Navegación
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><a href="#inicio" className="hover:text-cyanNeon transition-colors">Inicio</a></li>
              <li><a href="#servicios" className="hover:text-cyanNeon transition-colors">Servicios Especializados</a></li>
              <li><a href="#desarrollos" className="hover:text-cyanNeon transition-colors">Desarrollos en Práctica</a></li>
              <li><a href="#tecnologias" className="hover:text-cyanNeon transition-colors">Tecnologías</a></li>
              <li><a href="#faq" className="hover:text-cyanNeon transition-colors">Preguntas Frecuentes</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider theme-text-primary mb-4 font-semibold">
              Compromiso de Calidad
            </h4>
            <p className="text-xs leading-relaxed">
              Código limpio, diseños modernos y trato transparente en cada etapa de tu proyecto. Tu idea está en buenas manos.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-wider theme-text-primary mb-4 font-semibold">
              Contacto Directo
            </h4>
            <p className="text-xs">{CONTACT_INFO.location}</p>
            <div className="pt-1 space-y-1 font-mono text-xs theme-text-secondary tabular-nums">
              <p>
                WhatsApp:{' '}
                <a
                  href={`https://wa.me/${CONTACT_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="theme-cyan hover:underline"
                >
                  {CONTACT_INFO.whatsappDisplay}
                </a>
              </p>
              <p>
                Email:{' '}
                <a href={`mailto:${CONTACT_INFO.email}`} className="theme-cyan hover:underline" translate="no">
                  {CONTACT_INFO.email}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>
            &copy; {year}{' '}
            <strong className="theme-text-primary font-medium" translate="no">
              TGB Tech Studio
            </strong>
            . Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-5" translate="no">
            <a
              href={`https://wa.me/${CONTACT_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyanNeon transition-colors"
            >
              WhatsApp
            </a>
            <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-cyanNeon transition-colors">
              Outlook
            </a>
            <a
              href={CONTACT_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyanNeon transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
