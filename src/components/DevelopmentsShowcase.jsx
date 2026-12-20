import { useState, useEffect, useRef } from 'react';
import { STORIES } from '../data/portfolioData';

const STORY_INTERVAL = 5200;

export default function DevelopmentsShowcase({ onSelectQuote }) {
  const [storyIndex, setStoryIndex] = useState(0);
  const [autoEnabled, setAutoEnabled] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  const stageRef = useRef(null);
  const elapsedRef = useRef(0);
  const lastTickRef = useRef(performance.now());

  const currentStory = STORIES[storyIndex];
  const isCrimson = currentStory.accent === 'crimson';

  const selectStory = (idx) => {
    setStoryIndex((idx + STORIES.length) % STORIES.length);
    elapsedRef.current = 0;
    setProgress(0);
  };

  useEffect(() => {
    const el = stageRef.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        setIsVisible(entries[0].isIntersecting);
        if (entries[0].isIntersecting) lastTickRef.current = performance.now();
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!autoEnabled) return;
    let rafId;
    const tick = (now) => {
      const dt = now - lastTickRef.current;
      lastTickRef.current = now;
      if (!isHovered && isVisible && !document.hidden) {
        elapsedRef.current += dt;
        const pct = Math.min(100, (elapsedRef.current / STORY_INTERVAL) * 100);
        setProgress(pct);
        if (elapsedRef.current >= STORY_INTERVAL) {
          elapsedRef.current = 0;
          setProgress(0);
          setStoryIndex((prev) => (prev + 1) % STORIES.length);
        }
      }
      rafId = requestAnimationFrame(tick);
    };
    lastTickRef.current = performance.now();
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [autoEnabled, isHovered, isVisible]);

  return (
    <section id="desarrollos" className="relative py-24 lg:py-32 theme-bg-primary border-t theme-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div data-reveal className="section-header text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-cyanNeon/10 border border-cyanNeon/30 theme-cyan font-mono text-xs uppercase tracking-widest mb-4">
            <span>// 02. DESARROLLOS EN PRÁCTICA</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl theme-text-primary tracking-tight mb-4">
            ¿Qué tipo de proyectos <span className="theme-cyan">construimos?</span>
          </h2>
          <p className="theme-text-secondary text-base sm:text-lg">
            Explora nuestros casos de uso reales en el showcase interactivo: desde el reto inicial hasta la solución digital entregada.
          </p>
        </div>

        <div
          id="story-showcase"
          ref={stageRef}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => {
            setIsHovered(false);
            lastTickRef.current = performance.now();
          }}
          className="cyber-card rounded-3xl overflow-hidden border theme-border shadow-2xl mb-6"
        >
          <div className="h-1 w-full theme-bg-secondary overflow-hidden">
            <div
              className={`h-full bg-gradient-to-r ${
                isCrimson ? 'from-crimson to-rose-400' : 'from-electric to-cyanNeon'
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b theme-border theme-bg-secondary/70">
            <div className="flex items-center gap-3">
              <span
                className={`w-2.5 h-2.5 rounded-full animate-pulse ${
                  isCrimson ? 'bg-crimson' : 'bg-cyanNeon'
                }`}
              />
              <span
                className={`font-mono text-xs font-semibold uppercase tracking-wider ${
                  isCrimson ? 'text-crimson dark:text-rose-400' : 'theme-cyan'
                }`}
              >
                CASO 0{storyIndex + 1} / 0{STORIES.length}
              </span>
              <span aria-hidden="true" className="theme-text-muted">•</span>
              <span className="font-mono text-xs theme-text-secondary">{currentStory.badge}</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setAutoEnabled((prev) => !prev)}
                className="px-2.5 py-1.5 rounded-lg theme-bg-primary border theme-border font-mono text-[11px] theme-cyan hover:border-cyanNeon/60 transition-colors"
              >
                {autoEnabled ? '⏸ Auto' : '▶ Auto'}
              </button>
              <button
                type="button"
                onClick={() => selectStory(storyIndex - 1)}
                aria-label="Proyecto anterior"
                className="w-9 h-9 rounded-xl theme-bg-primary border theme-border hover:border-cyanNeon/60 flex items-center justify-center theme-text-primary transition-colors"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => selectStory(storyIndex + 1)}
                aria-label="Siguiente proyecto"
                className="w-9 h-9 rounded-xl theme-bg-primary border theme-border hover:border-cyanNeon/60 flex items-center justify-center theme-text-primary transition-colors"
              >
                →
              </button>
            </div>
          </div>

          <div key={storyIndex} className="story-stage-enter grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch lg:h-[450px]">
            <div className="lg:col-span-7 relative h-[250px] sm:h-[320px] lg:h-full overflow-hidden bg-obsidian">
              <img
                src={currentStory.img}
                alt={currentStory.alt}
                className="story-img-enter w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-3">
                <div className="px-3.5 py-2 rounded-xl bg-obsidian/85 backdrop-blur-md border border-cyanNeon/30 text-white font-mono text-xs flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>{currentStory.impact}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between overflow-hidden">
              <div className="space-y-3.5">
                <h3 className="font-display font-extrabold text-xl sm:text-2xl theme-text-primary leading-tight">
                  {currentStory.title}
                </h3>

                <div className="p-3 rounded-xl theme-bg-tertiary border theme-border">
                  <p className="font-mono text-[10px] uppercase tracking-widest theme-text-muted mb-1">// El Reto Habitual</p>
                  <p className="text-xs sm:text-sm theme-text-secondary line-clamp-2">{currentStory.challenge}</p>
                </div>

                <div>
                  <p
                    className={`font-mono text-[10px] uppercase tracking-widest mb-1 ${
                      isCrimson ? 'text-crimson dark:text-rose-400' : 'theme-cyan'
                    }`}
                  >
                    // Qué Construimos
                  </p>
                  <p className="text-xs sm:text-sm theme-text-secondary leading-relaxed line-clamp-3">{currentStory.solution}</p>
                </div>

                <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs theme-text-muted">
                  {currentStory.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 rounded-lg theme-bg-tertiary border theme-border">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 mt-4 border-t theme-border flex items-center justify-between gap-4 shrink-0">
                <a
                  href="#contacto"
                  onClick={() => onSelectQuote(currentStory.quoteType)}
                  className={`btn-sheen inline-flex items-center gap-2 px-5 py-3 rounded-xl text-white font-display font-bold text-xs sm:text-sm transition-colors ${
                    isCrimson
                      ? 'bg-crimson hover:bg-rose-600 shadow-glow-crimson'
                      : 'bg-electric hover:bg-cyan-600 shadow-glow-blue'
                  }`}
                >
                  <span>Cotizar un proyecto así</span>
                  <span>→</span>
                </a>
                <span className="font-mono text-[11px] theme-text-muted">Entrega ágil</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3" role="tablist" aria-label="Seleccionar caso de desarrollo">
          {STORIES.map((story, idx) => {
            const active = idx === storyIndex;
            const thumbCrimson = story.accent === 'crimson';
            return (
              <button
                key={story.shortTag}
                type="button"
                onClick={() => selectStory(idx)}
                className={`story-thumb text-left cyber-card rounded-2xl p-3 flex items-center gap-2.5 transition-all focus-visible:outline-none ${
                  active
                    ? thumbCrimson
                      ? 'border-crimson/85 shadow-glow-crimson -translate-y-0.5'
                      : 'is-active'
                    : 'opacity-75 hover:opacity-100'
                }`}
              >
                <img src={story.thumb} alt="" className="w-10 h-10 rounded-xl object-cover shrink-0" loading="lazy" />
                <div className="min-w-0">
                  <span
                    className={`block font-mono text-[10px] ${
                      thumbCrimson ? 'text-crimson dark:text-rose-400' : 'theme-cyan'
                    }`}
                  >
                    {story.shortTag}
                  </span>
                  <span className="block font-display font-bold text-xs theme-text-primary truncate">
                    {story.shortTitle}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
