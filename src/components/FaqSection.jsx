import { FAQS } from '../data/portfolioData';

export default function FaqSection() {
  return (
    <section id="faq" className="relative py-20 lg:py-24 theme-bg-primary border-t theme-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div data-reveal className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-cyanNeon/10 border border-cyanNeon/30 theme-cyan font-mono text-xs uppercase tracking-widest mb-4">
            <span>// PREGUNTAS FRECUENTES</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl theme-text-primary tracking-tight">
            Resolvemos tus <span className="theme-cyan">Dudas Clave</span>
          </h2>
        </div>

        <div className="space-y-3.5">
          {FAQS.map((faq, idx) => (
            <details key={faq.question} className="cyber-card rounded-2xl p-5 group" open={idx === 0}>
              <summary className="flex items-center justify-between cursor-pointer list-none font-display font-bold text-base theme-text-primary">
                <span>{faq.question}</span>
                <span className="theme-cyan font-mono text-lg transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="theme-text-secondary text-sm leading-relaxed mt-3 pt-3 border-t theme-border">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
