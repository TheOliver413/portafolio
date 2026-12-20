import { MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';

export default function WhatsAppFloat() {
  return (
    <a
      href={`https://wa.me/${CONTACT_INFO.whatsappNumber}?text=Hola%20Oliver%2C%20vengo%20de%20TGB%20Tech%20Studio%20y%20me%20gustar%C3%ADa%20cotizar%20un%20proyecto.`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chatear por WhatsApp con TGB Tech Studio"
      className="fixed bottom-20 md:bottom-5 right-4 md:right-5 z-40 inline-flex items-center gap-2.5 px-3.5 md:px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-display font-semibold text-xs shadow-lg hover:shadow-xl transition-all duration-300 border border-emerald-400/40 group"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">¿Cotizamos?</span>
    </a>
  );
}
