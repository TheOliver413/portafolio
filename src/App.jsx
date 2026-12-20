import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import DevelopmentsShowcase from './components/DevelopmentsShowcase';
import ApproachSection from './components/ApproachSection';
import TechStackSection from './components/TechStackSection';
import FaqSection from './components/FaqSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem('tgb-theme') !== 'light';
    } catch {
      return true;
    }
  });
  const [selectedSolution, setSelectedSolution] = useState('Landing Page de Alta Conversión');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.toggle('dark', isDark);
    const metaTheme = document.getElementById('meta-theme-color');
    if (metaTheme) metaTheme.setAttribute('content', isDark ? '#07090e' : '#f8fafc');
    try {
      localStorage.setItem('tgb-theme', isDark ? 'dark' : 'light');
    } catch (_) {}
  }, [isDark]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
          const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
          setScrollProgress(progress);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const revealEls = document.querySelectorAll('[data-reveal]');
    if (!revealEls.length) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px 80px 0px', threshold: 0.01 }
    );
    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 80) {
        el.classList.add('is-visible');
      } else {
        observer.observe(el);
      }
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!window.matchMedia('(hover: hover)').matches) return;
    const onPointerMove = (e) => {
      const card = e.target.closest('.cyber-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    };
    document.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => document.removeEventListener('pointermove', onPointerMove);
  }, []);

  return (
    <>
      <div
        id="scroll-progress"
        aria-hidden="true"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-electric focus:text-white focus:font-mono focus:text-xs focus:shadow-glow-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyanNeon"
      >
        Saltar al contenido principal
      </a>

      <Navbar isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />

      <main id="main-content">
        <Hero />
        <ServicesSection onSelectQuote={setSelectedSolution} />
        <DevelopmentsShowcase onSelectQuote={setSelectedSolution} />
        <ApproachSection />
        <TechStackSection />
        <FaqSection />
        <ContactSection
          selectedSolution={selectedSolution}
          onSolutionChange={setSelectedSolution}
        />
      </main>

      <Footer />
      <WhatsAppFloat />
    </>
  );
}
