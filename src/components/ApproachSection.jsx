import { useState, useEffect, useRef } from 'react';

export default function ApproachSection() {
  const [barsVisible, setBarsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !('IntersectionObserver' in window)) {
      setBarsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setBarsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="nosotros"
      ref={sectionRef}
      className="relative py-24 lg:py-32 theme-bg-secondary border-t theme-border overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div data-reveal="left" className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-cyanNeon/10 border border-cyanNeon/30 theme-cyan font-mono text-xs uppercase tracking-widest">
              <span>// 03. POR QUÉ TRABAJAR CON NOSOTROS</span>
            </div>

            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl theme-text-primary tracking-tight leading-tight">
              Un Equipo Ágil, Cercano y Enfocado en la{' '}
              <span className="theme-cyan">Calidad Real</span>
            </h2>

            <p className="theme-text-secondary text-base sm:text-lg leading-relaxed">
              No somos una agencia gigante donde tu proyecto pasa por diez intermediarios. En{' '}
              <strong className="theme-text-primary font-semibold">TGB Tech Studio</strong> trabajas directamente con quienes diseñan y programan tu software.
            </p>

            <div className="cyber-card rounded-2xl p-6 space-y-5">
              <div>
                <div className="flex justify-between text-xs font-mono mb-2">
                  <span className="theme-cyan font-semibold">Experiencia de Usuario &amp; Diseño (TGB Tech Studio)</span>
                  <span className="theme-cyan">Excelente • 100% A Medida</span>
                </div>
                <div className="h-3 w-full theme-bg-tertiary rounded-full overflow-hidden border theme-border">
                  <div
                    className="h-full bg-gradient-to-r from-electric to-cyanNeon rounded-full transition-all duration-1000 ease-out"
                    style={{ width: barsVisible ? '96%' : '0%' }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono mb-2">
                  <span className="theme-text-muted">Plantillas Genéricas / Software Rígido</span>
                  <span className="theme-text-muted">Limitado y Poco Escalable</span>
                </div>
                <div className="h-3 w-full theme-bg-tertiary rounded-full overflow-hidden border theme-border">
                  <div
                    className="h-full bg-slate-500/50 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: barsVisible ? '45%' : '0%' }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-3 border-t theme-border text-center tabular-nums">
                <div className="p-2.5 rounded-xl theme-bg-tertiary">
                  <span className="block font-display font-extrabold text-lg sm:text-xl theme-cyan">Directo</span>
                  <span className="font-mono text-[11px] theme-text-muted">Trato Cercano</span>
                </div>
                <div className="p-2.5 rounded-xl theme-bg-tertiary">
                  <span className="block font-display font-extrabold text-lg sm:text-xl theme-text-primary">UX / UI</span>
                  <span className="font-mono text-[11px] theme-text-muted">Intuitivo y Rápido</span>
                </div>
                <div className="p-2.5 rounded-xl theme-bg-tertiary">
                  <span className="block font-display font-extrabold text-lg sm:text-xl text-electric dark:text-cyanNeon">
                    Escalable
                  </span>
                  <span className="font-mono text-[11px] theme-text-muted">Stack Moderno</span>
                </div>
              </div>
            </div>
          </div>

          <div data-reveal="right" style={{ '--reveal-delay': '120ms' }} className="lg:col-span-6">
            <div className="cyber-card rounded-3xl p-6 sm:p-8 space-y-6">
              <div className="flex items-center gap-4 pb-4 border-b theme-border">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-electric to-cyanNeon flex items-center justify-center text-white font-bold text-lg">
                  TGB
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg theme-text-primary">Metodología de Trabajo Ágil</h3>
                  <p className="text-xs theme-text-muted">Resultados visibles desde la primera semana</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-2xl theme-bg-tertiary border theme-border flex items-start gap-4">
                  <span className="w-8 h-8 rounded-xl bg-electric/15 text-electric dark:text-cyanNeon font-mono font-bold text-xs flex items-center justify-center shrink-0">
                    01
                  </span>
                  <div>
                    <h4 className="font-display font-bold text-sm theme-text-primary">Diagnóstico Claro &amp; Sin Sorpresas</h4>
                    <p className="text-xs theme-text-secondary mt-1">
                      Definimos los objetivos exactos, entregables y costos antes de escribir una sola línea de código.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl theme-bg-tertiary border theme-border flex items-start gap-4">
                  <span className="w-8 h-8 rounded-xl bg-cyanNeon/15 theme-cyan font-mono font-bold text-xs flex items-center justify-center shrink-0">
                    02
                  </span>
                  <div>
                    <h4 className="font-display font-bold text-sm theme-text-primary">Demostraciones Semanales</h4>
                    <p className="text-xs theme-text-secondary mt-1">
                      Acceso a un entorno de pruebas privado para que pruebes los avances reales cada semana.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl theme-bg-tertiary border theme-border flex items-start gap-4">
                  <span className="w-8 h-8 rounded-xl bg-emerald-500/15 text-emerald-500 font-mono font-bold text-xs flex items-center justify-center shrink-0">
                    03
                  </span>
                  <div>
                    <h4 className="font-display font-bold text-sm theme-text-primary">Entrega Final con Capacitación &amp; Soporte</h4>
                    <p className="text-xs theme-text-secondary mt-1">
                      Despliegue en producción, capacitación para tu equipo y garantía técnica post-entrega.
                    </p>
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
