import { useState, useEffect, useRef } from 'react';
import { MessageCircle, Mail, Link2, Send, CheckCircle2, AlertTriangle, AlertCircle, Loader2, X } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';

const ADDONS = [
  'Logo & Branding',
  'Bot WhatsApp / n8n',
  'Manejo de Redes',
  'Dominio & Hosting Cloud',
];

export default function ContactSection({ selectedSolution, onSolutionChange }) {
  const formRef = useRef(null);
  const [nombre, setNombre] = useState('');
  const [empresa, setEmpresa] = useState('');
  const [correo, setCorreo] = useState('');
  const [whatsappCliente, setWhatsappCliente] = useState('');
  const [presupuesto, setPresupuesto] = useState('Por definir en diagnóstico');
  const [descripcion, setDescripcion] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [sendingEmail, setSendingEmail] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [confirmModal, setConfirmModal] = useState(null);
  const [errors, setErrors] = useState({});

  const validateFields = () => {
    const nextErrors = {};
    if (!nombre.trim()) nextErrors.nombre = 'Ingresa tu nombre completo.';
    if (!correo.trim()) {
      nextErrors.correo = 'Ingresa tu correo electrónico.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.trim())) {
      nextErrors.correo = 'Ingresa un correo electrónico válido.';
    }
    if (!descripcion.trim()) {
      nextErrors.descripcion = 'Cuéntanos brevemente qué deseas construir.';
    } else if (descripcion.trim().length < 10) {
      nextErrors.descripcion = 'Agrega un poco más de detalle (mínimo 10 caracteres).';
    }
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const firstId = Object.keys(nextErrors)[0];
      document.getElementById(firstId)?.focus();
      setFeedback({
        isError: true,
        text: '⚠ Revisa los campos marcados en rojo antes de enviar tu solicitud.',
      });
      return false;
    }
    return true;
  };

  useEffect(() => {
    if (feedback) {
      const t = setTimeout(() => setFeedback(null), 9000);
      return () => clearTimeout(t);
    }
  }, [feedback]);

  useEffect(() => {
    if (!confirmModal) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setConfirmModal(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [confirmModal]);

  const toggleAddon = (addon) => {
    setSelectedAddons((prev) =>
      prev.includes(addon) ? prev.filter((item) => item !== addon) : [...prev, addon]
    );
  };

  const buildPayload = () => ({
    nombre: nombre.trim(),
    empresa: empresa.trim() || 'No especificada',
    correo: correo.trim(),
    whatsappCliente: whatsappCliente.trim() || 'No indicado',
    solucion: selectedSolution,
    presupuesto,
    extras: selectedAddons.length ? selectedAddons.join(', ') : 'Ninguno',
    descripcion: descripcion.trim(),
  });

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    if (!validateFields()) return;
    const data = buildPayload();
    const message = [
      `*NUEVA SOLICITUD DE PROYECTO - TGB TECH STUDIO*`,
      `--------------------------------------`,
      `• *Cliente:* ${data.nombre}`,
      `• *Empresa:* ${data.empresa}`,
      `• *Correo:* ${data.correo}`,
      `• *WhatsApp:* ${data.whatsappCliente}`,
      `• *Solución:* ${data.solucion}`,
      `• *Complementos:* ${data.extras}`,
      `• *Presupuesto:* ${data.presupuesto}`,
      `• *Alcance / Descripción:* ${data.descripcion}`,
    ].join('\n');

    const url = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
    setFeedback({
      isError: false,
      text: '✓ Solicitud estructurada correctamente. Abriendo canal directo con Oliver Borda…',
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleEmailSubmit = async () => {
    if (!validateFields()) return;
    if (honeypot) return;

    const cooldownMs = 60000;
    let lastSent = 0;
    try {
      lastSent = Number(localStorage.getItem('tgb-last-email-ts') || 0);
    } catch (_) {}
    const remainingSec = Math.ceil((cooldownMs - (Date.now() - lastSent)) / 1000);
    if (remainingSec > 0) {
      setFeedback({
        isError: true,
        text: `⏳ Espera ${remainingSec} segundos antes de enviar otra solicitud por correo.`,
      });
      return;
    }

    const data = buildPayload();
    setSendingEmail(true);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${CONTACT_INFO.email}`, {
        method: 'POST',
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          Nombre: data.nombre,
          Empresa: data.empresa,
          Correo: data.correo,
          WhatsApp: data.whatsappCliente,
          Solución: data.solucion,
          Complementos: data.extras,
          Presupuesto: data.presupuesto,
          Descripción: data.descripcion,
          _honey: honeypot,
          _url: window.location.href,
          _replyto: data.correo,
          _subject: `Cotización TGB Tech Studio: ${data.solucion} - ${data.nombre}`,
          _template: 'table',
        }),
      });

      const result = await response.json();
      if (result.message && /activat/i.test(result.message)) {
        setConfirmModal({
          type: 'info',
          title: 'Activación Pendiente',
          message: `FormSubmit envió un enlace de confirmación a ${CONTACT_INFO.email}. Ábrelo una sola vez para habilitar los envíos automáticos.`,
          data,
        });
        return;
      }
      if (!response.ok || result.success === 'false' || result.success === false) {
        throw new Error(result.message || 'No se pudo enviar el correo');
      }

      try {
        localStorage.setItem('tgb-last-email-ts', String(Date.now()));
      } catch (_) {}

      setConfirmModal({
        type: 'success',
        title: '¡Correo Enviado con Éxito!',
        message: `Gracias ${data.nombre}. Hemos recibido tu solicitud en ${CONTACT_INFO.email} y te responderemos muy pronto.`,
        data,
      });
      setNombre('');
      setEmpresa('');
      setCorreo('');
      setWhatsappCliente('');
      setDescripcion('');
      setSelectedAddons([]);
    } catch (err) {
      const isTimeout = err.name === 'AbortError';
      setFeedback({
        isError: true,
        text: isTimeout
          ? '⚠ La conexión tardó demasiado. Abriendo tu cliente de correo como respaldo…'
          : `⚠ No pudimos enviar el correo automático (${err.message || 'error de red'}). Abriendo tu cliente de correo como respaldo…`,
      });
      const subject = `Cotización TGB Tech Studio: ${data.solucion} - ${data.nombre}`;
      const body = [
        `Hola ${CONTACT_INFO.founder} (${CONTACT_INFO.brand}),`,
        '',
        `Me gustaría cotizar el siguiente proyecto:`,
        `- Nombre: ${data.nombre}`,
        `- Empresa: ${data.empresa}`,
        `- Correo: ${data.correo}`,
        `- WhatsApp: ${data.whatsappCliente}`,
        `- Tipo de Solución: ${data.solucion}`,
        `- Complementos: ${data.extras}`,
        `- Presupuesto Estimado: ${data.presupuesto}`,
        '',
        `Descripción del proyecto:`,
        data.descripcion,
      ].join('\n');
      window.location.href = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    } finally {
      clearTimeout(timeoutId);
      setSendingEmail(false);
    }
  };

  return (
    <section
      id="contacto"
      className="relative py-24 lg:py-32 theme-bg-secondary border-t theme-border overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div data-reveal="left" className="lg:col-span-5 space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-electric/10 border border-electric/30 theme-cyan font-mono text-xs uppercase tracking-widest mb-4">
                <span>// 05. HABLEMOS DE TU PROYECTO</span>
              </div>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl theme-text-primary tracking-tight mb-4">
                Hagamos Realidad tu <span className="theme-cyan">Próximo Software</span>
              </h2>
              <p className="theme-text-secondary text-base leading-relaxed">
                Cuéntanos qué necesitas desarrollar. Te daremos una asesoría honesta, cercana y una propuesta a la medida de tus objetivos.
              </p>
            </div>

            {/* Tarjetas de Liderazgo (Ingeniería + Diseño & Estrategia Visual) */}
            <div className="space-y-4">
              <div className="cyber-card rounded-2xl p-5 border-l-4 border-l-cyanNeon">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-electric to-cyanNeon p-[1px] shrink-0">
                    <div
                      className="w-full h-full theme-bg-primary rounded-2xl flex items-center justify-center font-display font-extrabold text-base theme-text-primary"
                      translate="no"
                    >
                      OB
                    </div>
                  </div>
                  <div className="min-w-0">
                    <span className="font-mono text-[10px] uppercase tracking-widest theme-cyan">
                      {CONTACT_INFO.role}
                    </span>
                    <h3 className="font-display font-bold text-base theme-text-primary" translate="no">
                      {CONTACT_INFO.founder}
                    </h3>
                    <p className="text-xs theme-text-muted truncate">
                      Software Full Stack, Apps &amp; Automatización
                    </p>
                  </div>
                </div>
              </div>

              <div className="cyber-card rounded-2xl p-5 border-l-4 border-l-crimson">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-crimson to-rose-400 p-[1px] shrink-0">
                    <div
                      className="w-full h-full theme-bg-primary rounded-2xl flex items-center justify-center font-display font-extrabold text-base theme-text-primary"
                      translate="no"
                    >
                      IA
                    </div>
                  </div>
                  <div className="min-w-0">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-crimson dark:text-rose-400">
                      {CONTACT_INFO.designRole}
                    </span>
                    <h3 className="font-display font-bold text-base theme-text-primary" translate="no">
                      {CONTACT_INFO.designLead}
                    </h3>
                    <p className="text-xs theme-text-muted truncate">
                      Branding B2B/B2C, Modelado 3D, VR &amp; Motion
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3.5">
              <p className="font-mono text-xs uppercase tracking-wider theme-text-muted">Canales de Atención Directa:</p>

              <a
                href={`https://wa.me/${CONTACT_INFO.whatsappNumber}?text=Hola%20Oliver%2C%20vengo%20del%20sitio%20web%20de%20TGB%20Tech%20Studio%20y%20me%20gustar%C3%ADa%20cotizar%20un%20proyecto.`}
                target="_blank"
                rel="noopener noreferrer"
                className="cyber-card rounded-xl p-4 flex items-center justify-between group hover:border-emerald-500/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyanNeon"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-emerald-500 shrink-0">
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-xs font-mono theme-text-muted">WhatsApp Directo</span>
                    <span className="font-display font-semibold text-sm theme-text-primary group-hover:text-emerald-500 transition-colors tabular-nums">
                      {CONTACT_INFO.whatsappDisplay}
                    </span>
                  </div>
                </div>
                <span className="text-xs font-mono text-emerald-500 shrink-0">En línea →</span>
              </a>

              <a
                href={`mailto:${CONTACT_INFO.email}?subject=Cotizaci%C3%B3n%20de%20Proyecto%20-%20TGB%20Tech%20Studio`}
                className="cyber-card rounded-xl p-4 flex items-center justify-between group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyanNeon"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-electric/15 border border-electric/40 flex items-center justify-center theme-cyan shrink-0">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-xs font-mono theme-text-muted">Correo Electrónico</span>
                    <span
                      className="font-display font-semibold text-sm theme-text-primary group-hover:text-cyanNeon transition-colors truncate block"
                      translate="no"
                    >
                      {CONTACT_INFO.email}
                    </span>
                  </div>
                </div>
                <span className="text-xs font-mono theme-cyan shrink-0">Escribir →</span>
              </a>

              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cyber-card rounded-xl p-4 flex items-center justify-between group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyanNeon"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-cyanNeon/15 border border-cyanNeon/40 flex items-center justify-center theme-cyan shrink-0">
                    <Link2 className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-xs font-mono theme-text-muted">Red Profesional</span>
                    <span
                      className="font-display font-semibold text-sm theme-text-primary group-hover:text-cyanNeon transition-colors"
                      translate="no"
                    >
                      LinkedIn • {CONTACT_INFO.founder}
                    </span>
                  </div>
                </div>
                <span className="text-xs font-mono theme-cyan shrink-0">Conectar →</span>
              </a>
            </div>
          </div>

          <div data-reveal="right" style={{ '--reveal-delay': '120ms' }} className="lg:col-span-7">
            <form ref={formRef} noValidate onSubmit={handleWhatsAppSubmit} className="cyber-card rounded-3xl p-7 sm:p-10 space-y-6">
              <div className="flex items-center justify-between border-b theme-border pb-4">
                <div>
                  <h3 className="font-display font-bold text-xl theme-text-primary">
                    Solicitud de Cotización &amp; Diagnóstico
                  </h3>
                  <p className="text-xs theme-text-muted mt-0.5">Respuesta rápida y trato directo con nuestro equipo.</p>
                </div>
                <span className="font-mono text-xs theme-cyan bg-cyanNeon/10 px-2.5 py-1 rounded border border-cyanNeon/30">
                  ATENCIÓN DIRECTA
                </span>
              </div>

              <input
                type="text"
                name="_honey"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="nombre" className="block font-mono text-xs uppercase tracking-wider theme-text-secondary mb-2 cursor-pointer">
                    Nombre Completo *
                  </label>
                  <input
                    type="text"
                    id="nombre"
                    value={nombre}
                    aria-invalid={Boolean(errors.nombre)}
                    onChange={(e) => {
                      setNombre(e.target.value);
                      if (errors.nombre) setErrors((prev) => ({ ...prev, nombre: undefined }));
                    }}
                    maxLength={100}
                    required
                    placeholder="Ej. Carlos Mendoza…"
                    className={`theme-input w-full px-4 py-3.5 rounded-xl text-sm focus-visible:outline-none transition-colors ${
                      errors.nombre
                        ? 'border-crimson ring-1 ring-crimson/40 bg-crimson/5'
                        : 'focus-visible:border-cyanNeon focus-visible:ring-1 focus-visible:ring-cyanNeon'
                    }`}
                  />
                  {errors.nombre && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-mono text-crimson dark:text-rose-400">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.nombre}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="empresa" className="block font-mono text-xs uppercase tracking-wider theme-text-secondary mb-2 cursor-pointer">
                    Empresa o Negocio
                  </label>
                  <input
                    type="text"
                    id="empresa"
                    value={empresa}
                    onChange={(e) => setEmpresa(e.target.value)}
                    maxLength={100}
                    placeholder="Ej. Mi Empresa S.A.S…"
                    className="theme-input w-full px-4 py-3.5 rounded-xl text-sm focus-visible:outline-none focus-visible:border-cyanNeon focus-visible:ring-1 focus-visible:ring-cyanNeon transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="correo" className="block font-mono text-xs uppercase tracking-wider theme-text-secondary mb-2 cursor-pointer">
                    Correo Electrónico *
                  </label>
                  <input
                    type="email"
                    id="correo"
                    value={correo}
                    aria-invalid={Boolean(errors.correo)}
                    onChange={(e) => {
                      setCorreo(e.target.value);
                      if (errors.correo) setErrors((prev) => ({ ...prev, correo: undefined }));
                    }}
                    inputMode="email"
                    maxLength={150}
                    required
                    placeholder="nombre@empresa.com…"
                    className={`theme-input w-full px-4 py-3.5 rounded-xl text-sm focus-visible:outline-none transition-colors ${
                      errors.correo
                        ? 'border-crimson ring-1 ring-crimson/40 bg-crimson/5'
                        : 'focus-visible:border-cyanNeon focus-visible:ring-1 focus-visible:ring-cyanNeon'
                    }`}
                  />
                  {errors.correo && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-mono text-crimson dark:text-rose-400">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.correo}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="solucion" className="block font-mono text-xs uppercase tracking-wider theme-text-secondary mb-2 cursor-pointer">
                    Tipo de Solución *
                  </label>
                  <select
                    id="solucion"
                    value={selectedSolution}
                    onChange={(e) => onSolutionChange(e.target.value)}
                    required
                    className="theme-input w-full px-4 py-3.5 rounded-xl text-sm focus-visible:outline-none focus-visible:border-cyanNeon focus-visible:ring-1 focus-visible:ring-cyanNeon transition-colors"
                  >
                    <optgroup label="Software, Web &amp; Apps">
                      <option value="Landing Page de Alta Conversión">Landing Page de Alta Conversión</option>
                      <option value="MVP para Startup / Software a la Medida">MVP para Startup / Software a la Medida</option>
                      <option value="Sistema Web Corporativo / Dashboard">Sistema Web Corporativo / Dashboard</option>
                      <option value="Aplicación Móvil (iOS & Android)">Aplicación Móvil (iOS &amp; Android)</option>
                      <option value="E-Commerce / Punto de Venta (POS)">E-Commerce / Punto de Venta (POS)</option>
                    </optgroup>
                    <optgroup label="Automatización &amp; Cloud">
                      <option value="Automatización de Procesos & Bots">Automatización de Procesos &amp; Bots</option>
                      <option value="Backend / APIs / Soporte Cloud">Backend / APIs / Soporte Cloud</option>
                    </optgroup>
                    <optgroup label="Diseño, 3D, Marca &amp; Redes">
                      <option value="Diseño Gráfico / Branding / UI-UX">Diseño Gráfico / Branding / UI-UX</option>
                      <option value="Modelado 3D / Renders / Motion Graphics">Modelado 3D / Renders / Motion Graphics</option>
                      <option value="Manejo de Redes Sociales & Growth">Manejo de Redes Sociales &amp; Growth</option>
                    </optgroup>
                    <optgroup label="Paquetes Integrales">
                      <option value="Paquete Startup 360° (Web + Marca + Redes)">Paquete Startup 360° (Web + Marca + Redes)</option>
                      <option value="Otro Proyecto">Otro Proyecto Personalizado</option>
                    </optgroup>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="presupuesto" className="block font-mono text-xs uppercase tracking-wider theme-text-secondary mb-2 cursor-pointer">
                    Presupuesto Estimado
                  </label>
                  <select
                    id="presupuesto"
                    value={presupuesto}
                    onChange={(e) => setPresupuesto(e.target.value)}
                    className="theme-input w-full px-4 py-3.5 rounded-xl text-sm focus-visible:outline-none focus-visible:border-cyanNeon focus-visible:ring-1 focus-visible:ring-cyanNeon transition-colors tabular-nums"
                  >
                    <option value="Por definir en diagnóstico">Por definir en reunión de diagnóstico</option>
                    <option value="Plan Diseño / Redes Mensual">Plan Diseño Gráfico / Redes Mensual</option>
                    <option value="Proyecto Inicial / Landing / Automatización">Proyecto Inicial / Landing / Automatización</option>
                    <option value="MVP Startup / App Móvil / Sistema Web">MVP Startup / App Móvil / Sistema Web</option>
                    <option value="Paquete Startup 360° / Plataforma Integral">Paquete Startup 360° / Plataforma Integral</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="whatsapp-cliente" className="block font-mono text-xs uppercase tracking-wider theme-text-secondary mb-2 cursor-pointer">
                    Tu WhatsApp (Opcional)
                  </label>
                  <input
                    type="tel"
                    id="whatsapp-cliente"
                    value={whatsappCliente}
                    onChange={(e) => setWhatsappCliente(e.target.value)}
                    maxLength={30}
                    placeholder="Ej. +57 300 000 0000"
                    className="theme-input w-full px-4 py-3.5 rounded-xl text-sm focus-visible:outline-none focus-visible:border-cyanNeon focus-visible:ring-1 focus-visible:ring-cyanNeon transition-colors"
                  />
                </div>
              </div>

              <div>
                <span className="block font-mono text-xs uppercase tracking-wider theme-text-secondary mb-2.5">
                  ¿Deseas sumar algún complemento? (Opcional)
                </span>
                <div className="flex flex-wrap gap-2">
                  {ADDONS.map((addon) => {
                    const active = selectedAddons.includes(addon);
                    return (
                      <button
                        key={addon}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleAddon(addon)}
                        className={`px-3 py-1.5 rounded-xl font-mono text-xs border transition-colors ${
                          active
                            ? 'bg-electric text-white border-cyan-400/50 shadow-glow-blue'
                            : 'theme-bg-primary theme-text-secondary theme-border hover:border-cyanNeon/60'
                        }`}
                      >
                        + {addon}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="descripcion" className="block font-mono text-xs uppercase tracking-wider theme-text-secondary mb-2 cursor-pointer">
                  Cuéntanos sobre tu idea o necesidad *
                </label>
                <textarea
                  id="descripcion"
                  value={descripcion}
                  aria-invalid={Boolean(errors.descripcion)}
                  onChange={(e) => {
                    setDescripcion(e.target.value);
                    if (errors.descripcion) setErrors((prev) => ({ ...prev, descripcion: undefined }));
                  }}
                  rows={4}
                  maxLength={2000}
                  required
                  placeholder="Describe qué deseas construir, qué problema quieres resolver o qué funcionalidades necesitas…"
                  className={`theme-input w-full px-4 py-3.5 rounded-xl text-sm focus-visible:outline-none transition-colors resize-none ${
                    errors.descripcion
                      ? 'border-crimson ring-1 ring-crimson/40 bg-crimson/5'
                      : 'focus-visible:border-cyanNeon focus-visible:ring-1 focus-visible:ring-cyanNeon'
                  }`}
                />
                {errors.descripcion && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs font-mono text-crimson dark:text-rose-400">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.descripcion}</span>
                  </p>
                )}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3.5">
                <button
                  type="submit"
                  className="btn-sheen flex-1 inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-electric hover:bg-cyan-600 active:scale-[0.98] text-white font-display font-bold text-sm shadow-glow-blue hover:shadow-glow-cyan transition-all duration-300 border border-cyan-400/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyanNeon"
                >
                  <span>Enviar Solicitud por WhatsApp</span>
                  <Send className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  disabled={sendingEmail}
                  onClick={handleEmailSubmit}
                  className={`inline-flex items-center justify-center gap-2 px-5 py-4 rounded-xl theme-bg-primary hover:border-cyanNeon/50 theme-text-secondary font-mono text-xs border theme-border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyanNeon ${
                    sendingEmail ? 'opacity-70 cursor-wait' : ''
                  }`}
                >
                  {sendingEmail ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin theme-cyan" aria-hidden="true" />
                      <span>Enviando…</span>
                    </>
                  ) : (
                    <span>Enviar Solicitud por Correo</span>
                  )}
                </button>
              </div>

              {feedback && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-xl p-4 text-xs font-mono border ${
                    feedback.isError
                      ? 'bg-rose-500/10 border-rose-500/40 text-rose-400'
                      : 'bg-emerald-500/10 border-emerald-500/40 text-emerald-500'
                  }`}
                >
                  {feedback.text}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>

      {confirmModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-confirm-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setConfirmModal(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
        >
          <div className="cyber-card rounded-3xl max-w-md w-full p-7 border border-cyanNeon/40 shadow-2xl space-y-5 story-stage-enter">
            <div className="flex items-start justify-between gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shrink-0">
                {confirmModal.type === 'success' ? (
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                ) : (
                  <AlertTriangle className="w-6 h-6 text-amber-400" aria-hidden="true" />
                )}
              </div>
              <button
                type="button"
                onClick={() => setConfirmModal(null)}
                aria-label="Cerrar modal"
                className="p-2 rounded-xl theme-bg-tertiary border theme-border theme-text-muted hover:text-cyanNeon transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <h3 id="modal-confirm-title" className="font-display font-extrabold text-2xl theme-text-primary">
                {confirmModal.title}
              </h3>
              <p className="theme-text-secondary text-sm leading-relaxed mt-2">{confirmModal.message}</p>
            </div>

            <div className="p-4 rounded-2xl theme-bg-tertiary border theme-border space-y-1.5 font-mono text-xs">
              <p className="theme-text-muted">
                Solución: <span className="theme-text-primary font-semibold">{confirmModal.data.solucion}</span>
              </p>
              <p className="theme-text-muted">
                Complementos: <span className="theme-cyan">{confirmModal.data.extras}</span>
              </p>
              <p className="theme-text-muted">
                Correo de contacto: <span className="theme-text-primary">{confirmModal.data.correo}</span>
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                type="button"
                onClick={() => setConfirmModal(null)}
                className="flex-1 px-5 py-3 rounded-xl bg-electric hover:bg-cyan-600 text-white font-display font-bold text-sm shadow-glow-blue transition-colors"
              >
                Entendido
              </button>
              <a
                href={`https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
                  `Hola Oliver, acabo de enviarte un correo por ${confirmModal.data.solucion} (${confirmModal.data.nombre}).`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl theme-bg-primary border theme-border hover:border-emerald-500/60 text-emerald-500 font-mono text-xs transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Abrir WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
