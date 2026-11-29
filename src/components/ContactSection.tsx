import { FormEvent, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy, MapPin, Send } from 'lucide-react';
import { RevealBlock, RevealTextMask } from './ScrollReveal';

interface ContactSectionProps {
  preselectedService: string;
  onCopy: (text: string) => void;
}

const PROJECT_OPTIONS = [
  'Identidad Visual & Branding',
  'Gran Formato, Rótulos & Sublimación',
  'Motion Graphics & Edición Audiovisual',
  'Social Media, Editorial & UI en Figma',
];

export function ContactSection({ preselectedService, onCopy }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [projectType, setProjectType] = useState(PROJECT_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService && PROJECT_OPTIONS.includes(preselectedService)) {
      setProjectType(preselectedService);
    }
  }, [preselectedService]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setMessage('');
    window.setTimeout(() => setSubmitted(false), 6000);
  };

  return (
    <section id="contacto" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock className="overflow-hidden rounded-2xl border border-indigo-950/12 bg-[#F8FAFF]/95 p-7 backdrop-blur-md transition-colors dark:border-indigo-500/20 dark:bg-[#0B1128]/90 sm:p-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Info */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <RevealTextMask>
                  <p className="font-mono text-xs font-semibold text-[#1D4ED8] dark:text-blue-400">
                    05. Contacto Directo
                  </p>
                </RevealTextMask>
                <RevealTextMask delay={0.08}>
                  <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1026] sm:text-4xl dark:text-white">
                    Contacto
                  </h2>
                </RevealTextMask>
                <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  Disponible para proyectos de identidad visual, diseño para sublimación y plotter, motion graphics, edición audiovisual y contenido digital.
                </p>

                {/* Clean hairline contact rows */}
                <div className="mt-8 divide-y divide-indigo-950/10 border-y border-indigo-950/10 dark:divide-indigo-500/20 dark:border-indigo-500/20">
                  <div className="flex items-center justify-between gap-4 py-4">
                    <div>
                      <span className="block font-mono text-[11px] text-slate-600 dark:text-slate-400">
                        Teléfono / WhatsApp
                      </span>
                      <span className="mt-0.5 block font-mono text-sm font-semibold text-[#0B1026] tabular-nums dark:text-white">
                        +58 412-3193255
                      </span>
                    </div>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.94 }}
                      onClick={() => onCopy('+58 412-3193255')}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-950/15 bg-[#EEF2FF] px-3 py-2 text-xs font-semibold text-[#0B1026] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8] dark:border-indigo-500/25 dark:bg-[#050816] dark:text-slate-200 dark:hover:border-blue-500 dark:hover:text-blue-400"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copiar</span>
                    </motion.button>
                  </div>

                  <div className="flex items-center justify-between gap-4 py-4">
                    <div className="min-w-0">
                      <span className="block font-mono text-[11px] text-slate-600 dark:text-slate-400">
                        Correo Electrónico
                      </span>
                      <span className="mt-0.5 block truncate text-sm font-semibold text-[#0B1026] dark:text-white">
                        alexanderlopezmarin1@gmail.com
                      </span>
                    </div>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.94 }}
                      onClick={() => onCopy('alexanderlopezmarin1@gmail.com')}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-indigo-950/15 bg-[#EEF2FF] px-3 py-2 text-xs font-semibold text-[#0B1026] transition-colors hover:border-[#7C3AED] hover:text-[#7C3AED] dark:border-indigo-500/25 dark:bg-[#050816] dark:text-slate-200 dark:hover:border-purple-500 dark:hover:text-purple-400"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copiar</span>
                    </motion.button>
                  </div>

                  <div className="flex items-start gap-3 py-4">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#4F46E5] dark:text-indigo-400" />
                    <div>
                      <span className="block font-mono text-[11px] text-slate-600 dark:text-slate-400">
                        Ubicación
                      </span>
                      <span className="mt-0.5 block text-sm font-medium text-[#0B1026] dark:text-white">
                        Tamare, Urb. Andrés Bello, Av. 45, Calle 44
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-5 text-xs font-semibold text-slate-600 dark:text-slate-400">
                <button
                  type="button"
                  onClick={() => onCopy('+58 412-3193255')}
                  className="transition-colors hover:text-[#1D4ED8] dark:hover:text-blue-400"
                >
                  WhatsApp
                </button>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => onCopy('alexanderlopezmarin1@gmail.com')}
                  className="transition-colors hover:text-[#7C3AED] dark:hover:text-purple-400"
                >
                  Gmail
                </button>
                <span aria-hidden="true">·</span>
                <a
                  href="./assets/aistudio/Alexander_L_pez__2__eed9469c.pdf"
                  download="CV_Alexander_Lopez.pdf"
                  className="transition-colors hover:text-[#4F46E5] dark:hover:text-indigo-400"
                >
                  Descargar CV
                </a>
              </div>
            </div>

            {/* Right Interactive Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                className="space-y-5 border-t border-indigo-950/10 pt-8 dark:border-indigo-500/20 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="client-name" className="block text-xs font-semibold text-[#0B1026] dark:text-slate-200">
                      Nombre o Empresa
                    </label>
                    <input
                      id="client-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ej. María Gómez / Marca Comercial"
                      className="mt-2 w-full rounded-xl border border-indigo-950/15 bg-[#EEF2FF] px-4 py-3 text-sm text-[#0B1026] placeholder-slate-500 transition-colors focus:border-[#1D4ED8] focus:bg-white focus:outline-none dark:border-indigo-500/25 dark:bg-[#050816] dark:text-white dark:placeholder-slate-500 dark:focus:border-blue-500 dark:focus:bg-[#0B1128]"
                    />
                  </div>

                  <div>
                    <label htmlFor="project-type" className="block text-xs font-semibold text-[#0B1026] dark:text-slate-200">
                      Tipo de Proyecto
                    </label>
                    <select
                      id="project-type"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-indigo-950/15 bg-[#EEF2FF] px-4 py-3 text-sm text-[#0B1026] transition-colors focus:border-[#7C3AED] focus:bg-white focus:outline-none dark:border-indigo-500/25 dark:bg-[#050816] dark:text-white dark:focus:border-purple-500 dark:focus:bg-[#0B1128]"
                    >
                      {PROJECT_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="client-message" className="block text-xs font-semibold text-[#0B1026] dark:text-slate-200">
                    Detalles o Requerimientos
                  </label>
                  <textarea
                    id="client-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe medidas, formato, referencias visuales o fecha estimada de entrega..."
                    className="mt-2 w-full rounded-xl border border-indigo-950/15 bg-[#EEF2FF] px-4 py-3 text-sm text-[#0B1026] placeholder-slate-500 transition-colors focus:border-[#1D4ED8] focus:bg-white focus:outline-none dark:border-indigo-500/25 dark:bg-[#050816] dark:text-white dark:placeholder-slate-500 dark:focus:border-blue-500 dark:focus:bg-[#0B1128]"
                  />
                </div>

                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#1D4ED8] to-[#7C3AED] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-900/20 transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-blue-600"
                >
                  <Send className="h-4 w-4" />
                  <span>Enviar solicitud</span>
                </motion.button>

                <AnimatePresence>
                  {submitted && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.25 }}
                      className="flex items-center justify-center gap-2 rounded-xl border border-emerald-700/25 bg-emerald-500/12 p-3.5 text-xs font-semibold text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300"
                    >
                      <Check className="h-4 w-4" />
                      <span>Solicitud registrada. Alexander responderá tu mensaje muy pronto.</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
