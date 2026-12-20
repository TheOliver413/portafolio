import { useState } from 'react';
import { ChevronDown, MessageCircle, HelpCircle } from 'lucide-react';
import { FAQS, CONTACT_INFO } from '../data/portfolioData';

const FAQ_FILTERS = [
  { id: 'all', label: 'Todas (11)', crimson: false },
  { id: 'software', label: 'Software & Bots', crimson: false },
  { id: 'design', label: 'Diseño, 3D & Redes', crimson: true },
  { id: 'payments', label: 'Pagos & Soporte', crimson: false },
];

export default function FaqSection() {
  const [filter, setFilter] = useState('all');
  const [openQuestion, setOpenQuestion] = useState(FAQS[0].question);

  const visibleFaqs =
    filter === 'all' ? FAQS : FAQS.filter((item) => item.category === filter);

  const handleToggle = (question) => {
    setOpenQuestion((prev) => (prev === question ? null : question));
  };

  return (
    <section id="faq" className="relative py-20 lg:py-28 theme-bg-primary border-t theme-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div data-reveal className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-cyanNeon/10 border border-cyanNeon/30 theme-cyan font-mono text-xs uppercase tracking-widest mb-4">
            <span>// PREGUNTAS FRECUENTES</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl theme-text-primary tracking-tight mb-3">
            Resolvemos tus <span className="theme-cyan">Dudas Clave</span>
          </h2>
          <p className="theme-text-secondary text-sm sm:text-base max-w-2xl mx-auto">
            Haz clic en cualquier pregunta para ver los detalles sobre software, diseño gráfico, 3D/VR, redes y pagos.
          </p>
        </div>

        {/* Filtros rápidos de FAQ */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8" role="tablist" aria-label="Categorías de preguntas">
          {FAQ_FILTERS.map((tab) => {
            const active = filter === tab.id;
            const activeCls = tab.crimson
              ? 'bg-crimson text-white border border-rose-400/50 shadow-glow-crimson'
              : 'bg-electric text-white border border-cyan-400/40 shadow-glow-blue';
            const inactiveCls = tab.crimson
              ? 'theme-bg-secondary theme-text-secondary border theme-border hover:border-crimson/60 hover:text-crimson dark:hover:text-rose-400'
              : 'theme-bg-secondary theme-text-secondary border theme-border hover:border-cyanNeon/50';

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setFilter(tab.id);
                  const first = tab.id === 'all' ? FAQS[0] : FAQS.find((f) => f.category === tab.id);
                  if (first) setOpenQuestion(first.question);
                }}
                className={`px-4 py-2 rounded-xl font-mono text-xs uppercase tracking-wider transition-colors ${
                  active ? activeCls : inactiveCls
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Acordeón Suave con Área de Clic Completa */}
        <div className="space-y-3.5">
          {visibleFaqs.map((faq, idx) => {
            const isOpen = openQuestion === faq.question;
            const isCreative = faq.category === 'design';
            const num = String(idx + 1).padStart(2, '0');

            return (
              <div
                key={faq.question}
                className={`cyber-card rounded-2xl overflow-hidden transition-all duration-300 ${
                  isOpen
                    ? isCreative
                      ? 'border-crimson/65 shadow-glow-crimson'
                      : 'border-cyanNeon/60 shadow-glow-cyan'
                    : ''
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => handleToggle(faq.question)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyanNeon rounded-2xl"
                >
                  <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                    <span
                      className={`w-8 h-8 rounded-xl font-mono font-bold text-xs flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? isCreative
                            ? 'bg-crimson text-white shadow-glow-crimson'
                            : 'bg-electric text-white shadow-glow-blue'
                          : isCreative
                          ? 'bg-crimson/15 text-crimson dark:text-rose-400'
                          : 'bg-electric/15 text-electric dark:text-cyanNeon'
                      }`}
                    >
                      {num}
                    </span>
                    <div className="min-w-0">
                      <span
                        className={`inline-block font-mono text-[10px] uppercase tracking-widest mb-0.5 ${
                          isCreative ? 'text-crimson dark:text-rose-400' : 'theme-cyan'
                        }`}
                      >
                        {faq.tag}
                      </span>
                      <span className="block font-display font-bold text-base sm:text-lg theme-text-primary leading-snug">
                        {faq.question}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen
                        ? isCreative
                          ? 'bg-crimson/15 border-crimson/50 text-crimson dark:text-rose-400 rotate-180'
                          : 'bg-cyanNeon/15 border-cyanNeon/50 theme-cyan rotate-180'
                        : 'theme-bg-tertiary theme-border theme-text-muted'
                    }`}
                  >
                    <ChevronDown className="w-5 h-5" aria-hidden="true" />
                  </span>
                </button>

                <div
                  className="grid transition-[grid-template-rows,opacity] duration-300 ease-out"
                  style={{
                    gridTemplateRows: isOpen ? '1fr' : '0fr',
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  <div className="overflow-hidden">
                    <p className="theme-text-secondary text-sm sm:text-[15px] leading-relaxed px-5 sm:px-6 pb-6 pt-3 border-t theme-border">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Banner rápido de duda directa */}
        <div className="mt-8 cyber-card rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 border border-cyanNeon/30">
          <div className="flex items-center gap-3.5 text-center sm:text-left">
            <div className="w-10 h-10 rounded-xl bg-cyanNeon/15 border border-cyanNeon/40 flex items-center justify-center theme-cyan shrink-0 hidden sm:flex">
              <HelpCircle className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <p className="font-display font-bold text-base theme-text-primary">
                ¿Tienes otra pregunta sobre tu proyecto?
              </p>
              <p className="text-xs theme-text-muted">
                Te respondemos directo sin compromiso y te orientamos en la mejor solución.
              </p>
            </div>
          </div>
          <a
            href={`https://wa.me/${CONTACT_INFO.whatsappNumber}?text=Hola%20Oliver%2C%20tengo%20una%20consulta%20sobre%20sus%20servicios%20en%20TGB%20Tech%20Studio.`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-sheen inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-display font-bold text-xs shrink-0 transition-colors"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Preguntar por WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
