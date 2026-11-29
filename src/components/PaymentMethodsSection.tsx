import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy, QrCode } from 'lucide-react';
import { PAYMENT_METHODS, PaymentFilter, PaymentMethod } from '../data/portfolioData';
import { RevealBlock, RevealTextMask, ScrollAccentLine } from './ScrollReveal';

interface PaymentMethodsSectionProps {
  onCopy: (text: string) => void;
  onOpenQr: (method: PaymentMethod) => void;
  onNavigateContact: () => void;
}

const PAY_TABS: { id: PaymentFilter; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'ves', label: 'Bolívares (VES)' },
  { id: 'usd', label: 'Dólares / Cripto (USD/USDT)' },
];

export function PaymentMethodsSection({
  onCopy,
  onOpenQr,
  onNavigateContact,
}: PaymentMethodsSectionProps) {
  const [filter, setFilter] = useState<PaymentFilter>('all');

  const filteredMethods =
    filter === 'all' ? PAYMENT_METHODS : PAYMENT_METHODS.filter((m) => m.type === filter);

  return (
    <section id="metodos-pago" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 pb-6 lg:flex-row lg:items-end">
          <div>
            <RevealTextMask>
              <p className="font-mono text-xs font-semibold text-[#7C3AED] dark:text-purple-400">
                06. Facturación Directa
              </p>
            </RevealTextMask>
            <RevealTextMask delay={0.08}>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1026] sm:text-4xl dark:text-white">
                Métodos de Pago
              </h2>
            </RevealTextMask>
            <RevealBlock delay={0.12}>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
                Canales verificados en Bolívares y Dólares/USDT. Copia los datos con un clic o abre la ficha QR para escanear.
              </p>
            </RevealBlock>
          </div>

          <RevealBlock delay={0.14}>
            <div
              className="flex flex-wrap items-center gap-1 rounded-xl border border-indigo-950/12 bg-[#F8FAFF] p-1 dark:border-indigo-500/20 dark:bg-[#0B1128]"
              role="tablist"
              aria-label="Filtrar métodos de pago por moneda"
            >
              {PAY_TABS.map((tab) => {
                const isActive = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setFilter(tab.id)}
                    className={`relative rounded-lg px-3 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      isActive
                        ? 'text-white'
                        : 'text-slate-700 hover:text-[#0B1026] dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="payment-filter-indicator"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#1D4ED8] to-[#7C3AED]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </RevealBlock>
        </div>
        <ScrollAccentLine />

        <motion.div layout className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredMethods.map((method, idx) => (
              <motion.article
                key={method.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 28 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                exit={{ opacity: 0, scale: 0.96, y: 8 }}
                transition={{
                  layout: { type: 'spring', stiffness: 360, damping: 30 },
                  duration: 0.5,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -4 }}
                className="flex flex-col justify-between rounded-2xl border border-indigo-950/12 bg-[#F8FAFF]/95 p-6 transition-colors hover:border-[#7C3AED]/45 dark:border-indigo-500/20 dark:bg-[#0B1128]/90 dark:hover:border-purple-500/50"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-xs text-slate-600 dark:text-slate-400">
                        <span
                          className={`font-semibold ${
                            method.accent === 'red'
                              ? 'text-[#4F46E5] dark:text-indigo-400'
                              : method.accent === 'purple'
                                ? 'text-[#7C3AED] dark:text-purple-400'
                                : 'text-[#1D4ED8] dark:text-blue-400'
                          }`}
                        >
                          {method.currencyLabel}
                        </span>
                        <span aria-hidden="true"> · </span>
                        <span>{method.subtitle}</span>
                      </p>
                      <h3 className="mt-1.5 font-display text-lg font-bold text-[#0B1026] dark:text-white">
                        {method.title}
                      </h3>
                    </div>
                  </div>

                  {/* Clean hairline list */}
                  <dl className="mt-5 divide-y divide-indigo-950/10 border-y border-indigo-950/10 font-mono text-xs tabular-nums dark:divide-indigo-500/20 dark:border-indigo-500/20">
                    {method.fields.map((field) => (
                      <div key={field.label} className="flex items-center justify-between gap-3 py-2.5">
                        <dt className="text-slate-600 dark:text-slate-400">{field.label}</dt>
                        <dd className="text-right font-semibold text-[#0B1026] dark:text-white">
                          {field.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="mt-6 flex items-center gap-2.5">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => onCopy(method.copyText)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#1D4ED8] to-[#7C3AED] px-4 py-2.5 text-xs font-semibold text-white transition-all hover:brightness-110"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copiar datos</span>
                  </motion.button>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => onOpenQr(method)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-indigo-950/15 bg-[#EEF2FF] px-3.5 py-2.5 text-xs font-semibold text-[#0B1026] transition-colors hover:border-[#7C3AED] hover:text-[#7C3AED] dark:border-indigo-500/25 dark:bg-[#050816] dark:text-slate-200 dark:hover:border-purple-500 dark:hover:text-purple-400"
                  >
                    <QrCode className="h-3.5 w-3.5" />
                    <span>Ver QR</span>
                  </motion.button>
                </div>
              </motion.article>
            ))}

            {/* Hiring Terms Card */}
            <motion.article
              key="hiring-terms"
              layout
              initial={{ opacity: 0, scale: 0.96, y: 28 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.55, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between rounded-2xl border border-[#7C3AED]/25 bg-gradient-to-br from-[#1D4ED8]/10 via-[#7C3AED]/12 to-[#F8FAFF] p-6 dark:border-purple-500/30 dark:from-[#2563EB]/20 dark:via-[#7C3AED]/20 dark:to-[#0B1128]"
            >
              <div>
                <p className="font-mono text-xs font-semibold text-[#7C3AED] dark:text-purple-400">
                  Esquema de Contratación
                </p>
                <h3 className="mt-1.5 font-display text-lg font-bold text-[#0B1026] dark:text-white">
                  Flujo claro y sin fricciones
                </h3>
                <ul className="mt-5 space-y-3 border-t border-indigo-950/10 pt-4 text-xs leading-relaxed text-slate-700 dark:border-indigo-500/20 dark:text-slate-300">
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1D4ED8] dark:text-blue-400" />
                    <span>
                      <strong className="text-[#0B1026] tabular-nums dark:text-white">50% de anticipo</strong> para reservar fecha e iniciar bocetado o edición.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7C3AED] dark:text-purple-400" />
                    <span>
                      <strong className="text-[#0B1026] tabular-nums dark:text-white">50% restante</strong> al aprobar la entrega final y recibir archivos maestros.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4F46E5] dark:text-indigo-400" />
                    <span>Reporta tu comprobante directo por WhatsApp para activación inmediata.</span>
                  </li>
                </ul>
              </div>

              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={onNavigateContact}
                className="mt-6 w-full rounded-xl border border-indigo-950/15 bg-[#F8FAFF] px-4 py-2.5 text-center text-xs font-semibold text-[#0B1026] transition-colors hover:border-[#1D4ED8] hover:bg-[#1D4ED8] hover:text-white dark:border-indigo-500/25 dark:bg-[#050816] dark:text-white dark:hover:border-blue-500 dark:hover:bg-[#1D4ED8]"
              >
                Reportar pago o cotizar
              </motion.button>
            </motion.article>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
