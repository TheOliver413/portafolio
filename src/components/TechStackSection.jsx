import { useState } from 'react';
import { Code2, Smartphone, Terminal, Database, Zap, Palette } from 'lucide-react';
import { TECH_LAYERS } from '../data/portfolioData';

const STACK_TABS = [
  { id: 'all', label: 'Todas las Áreas (6)' },
  { id: 'frontend', label: 'Frontend Web' },
  { id: 'mobile', label: 'Apps Móviles' },
  { id: 'backend', label: 'Backend & APIs' },
  { id: 'data', label: 'Datos & Cloud' },
  { id: 'automation', label: 'Automatización' },
  { id: 'design', label: 'Diseño & Growth' },
];

const LAYER_ICONS = {
  frontend: Code2,
  mobile: Smartphone,
  backend: Terminal,
  data: Database,
  automation: Zap,
  design: Palette,
};

export default function TechStackSection() {
  const [filter, setFilter] = useState('all');

  const visibleLayers =
    filter === 'all' ? TECH_LAYERS : TECH_LAYERS.filter((layer) => layer.category === filter);

  return (
    <section id="tecnologias" className="relative py-24 lg:py-32 theme-bg-primary border-t theme-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div data-reveal className="section-header text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-electric/10 border border-electric/30 theme-cyan font-mono text-xs uppercase tracking-widest mb-4">
            <span>// 04. HERRAMIENTAS &amp; TECNOLOGÍAS</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl theme-text-primary tracking-tight mb-4">
            Las Mejores Tecnologías para <span className="theme-cyan">Productos Modernos</span>
          </h2>
          <p className="theme-text-secondary text-base sm:text-lg">
            Seleccionamos cuidadosamente cada herramienta de nuestro stack para garantizar que tu software sea rápido, seguro, fácil de mantener y preparado para crecer.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12" role="tablist">
          {STACK_TABS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`px-5 py-2.5 rounded-xl font-mono text-xs uppercase tracking-wider transition-colors focus-visible:outline-none ${
                  active
                    ? 'bg-electric text-white border border-cyan-400/40 shadow-glow-blue'
                    : 'theme-bg-secondary theme-text-secondary border theme-border hover:border-cyanNeon/50'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleLayers.map((layer) => {
            const Icon = LAYER_ICONS[layer.id] || Code2;
            const isCyanAccent = layer.accent === 'cyanNeon';
            const isCrimsonAccent = layer.accent === 'crimson';
            const topBorder = isCrimsonAccent
              ? 'border-t-crimson'
              : isCyanAccent
              ? 'border-t-cyanNeon'
              : 'border-t-electric';
            const labelColor = isCrimsonAccent
              ? 'text-crimson dark:text-rose-400'
              : isCyanAccent
              ? 'theme-cyan'
              : 'text-electric dark:text-cyanNeon';
            const iconBox = isCrimsonAccent
              ? 'bg-crimson/15 border border-crimson/40 text-crimson dark:text-rose-400'
              : isCyanAccent
              ? 'bg-cyanNeon/10 border border-cyanNeon/30 theme-cyan'
              : 'bg-electric/15 border border-electric/40 theme-cyan';

            return (
              <div
                key={layer.id}
                className={`stack-layer cyber-card rounded-2xl p-7 border-t-2 ${topBorder} flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <span className={`font-mono text-xs uppercase tracking-widest ${labelColor}`}>
                        {layer.capa}
                      </span>
                      <h3 className="font-display font-bold text-xl theme-text-primary mt-1">{layer.title}</h3>
                    </div>
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${iconBox}`}>
                      <Icon className="w-6 h-6" aria-hidden="true" />
                    </div>
                  </div>
                  <p className="theme-text-secondary text-sm mb-5 leading-relaxed">{layer.description}</p>
                  <div className="flex flex-wrap gap-2 mb-6" translate="no">
                    {layer.items.map((item, idx) => (
                      <span
                        key={item}
                        className="px-3 py-1.5 rounded-xl theme-bg-primary border theme-border text-xs font-medium theme-text-primary flex items-center gap-2"
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${
                            isCrimsonAccent
                              ? idx % 2 === 0
                                ? 'bg-crimson'
                                : 'bg-cyanNeon'
                              : idx % 2 === 0
                              ? 'bg-cyanNeon'
                              : 'bg-electric'
                          }`}
                        />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="pt-4 border-t theme-border flex items-center justify-between text-xs font-mono theme-text-muted">
                  <span>{layer.footerLeft}</span>
                  <span className={isCrimsonAccent ? 'text-crimson dark:text-rose-400' : 'theme-cyan'}>
                    {layer.footerRight}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
