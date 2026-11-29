import { motion } from 'motion/react';
import { ArrowUpRight, Check } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import { RevealBlock, RevealTextMask, ScrollAccentLine } from './ScrollReveal';

interface ServicesSectionProps {
  onSelectService: (formOption: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="servicios" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 pb-6 sm:flex-row sm:items-end">
          <div>
            <RevealTextMask>
              <p className="font-mono text-xs font-semibold text-[#1D4ED8] dark:text-blue-400">
                03. Soluciones Creativas
              </p>
            </RevealTextMask>
            <RevealTextMask delay={0.08}>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1026] sm:text-4xl dark:text-white">
                Servicios
              </h2>
            </RevealTextMask>
          </div>
          <RevealBlock delay={0.12}>
            <p className="max-w-md text-sm text-slate-600 dark:text-slate-400">
              Ejecución orientada a resultados reales: archivos listos para taller, piezas digitales de alto impacto y entregas puntuales.
            </p>
          </RevealBlock>
        </div>
        <ScrollAccentLine />

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SERVICES.map((service, idx) => {
            const topSweep =
              service.accent === 'red'
                ? 'from-[#4F46E5] via-[#7C3AED] to-[#2563EB]'
                : service.accent === 'purple'
                  ? 'from-[#1D4ED8] via-[#7C3AED] to-[#A855F7]'
                  : 'from-[#1D4ED8] via-[#3B82F6] to-[#7C3AED]';

            const indexColor =
              service.accent === 'red'
                ? 'text-[#4F46E5] dark:text-indigo-400'
                : service.accent === 'purple'
                  ? 'text-[#7C3AED] dark:text-purple-400'
                  : 'text-[#1D4ED8] dark:text-blue-400';

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 36, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-indigo-950/12 bg-[#F8FAFF]/90 p-7 backdrop-blur-md transition-colors hover:border-[#7C3AED]/45 dark:border-indigo-500/20 dark:bg-[#0B1128]/90 dark:hover:border-purple-400/50"
              >
                {/* Animated Top Motion Sweep Line */}
                <div
                  className={`absolute top-0 right-0 left-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r ${topSweep} transition-transform duration-300 ease-out group-hover:scale-x-100`}
                />

                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className={`font-mono text-xs font-semibold tabular-nums ${indexColor}`}>
                      {service.index}. {service.subtitle}
                    </span>
                    <span className="font-mono text-[11px] font-medium text-slate-600 tabular-nums dark:text-slate-400">
                      {service.turnaround}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0B1026] dark:text-white">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-indigo-950/10 pt-4 dark:border-indigo-500/20">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#1D4ED8] dark:text-blue-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-end border-t border-indigo-950/10 pt-4 dark:border-indigo-500/20">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => onSelectService(service.formOption)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1026] transition-colors hover:text-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-blue-600 dark:text-white dark:hover:text-blue-400"
                  >
                    <span>Solicitar cotización</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </motion.button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
