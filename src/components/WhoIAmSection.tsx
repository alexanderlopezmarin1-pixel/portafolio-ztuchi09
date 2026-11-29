import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Download, Pause, Play, Sparkles } from 'lucide-react';
import { LANGUAGES, SOFT_SKILLS } from '../data/portfolioData';
import { RevealBlock, RevealTextMask, ScrollAccentLine } from './ScrollReveal';

const WORKFLOW_PHASES = [
  {
    step: 1,
    title: 'Boceto a Mano Alzada',
    note: 'Conceptualización orgánica de ideas y proporciones sobre papel o tableta digital.',
  },
  {
    step: 2,
    title: 'Vectorización & Retícula',
    note: 'Trazado limpio en Adobe Illustrator, composición en InDesign y diseño de interfaz en Figma.',
  },
  {
    step: 3,
    title: 'Color & Motion Graphics',
    note: 'Edición audiovisual, retoque en Photoshop/Lightroom y animación dinámica en After Effects.',
  },
  {
    step: 4,
    title: 'Salida Plotter & Entrega',
    note: 'Preparación final para plotter de corte e impresión, sublimación, rótulos y redes sociales.',
  },
];

export function WhoIAmSection() {
  const [activePhase, setActivePhase] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isPlaying || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActivePhase((prev) => (prev + 1) % 4);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [isPlaying, prefersReducedMotion]);

  return (
    <section id="who-i-am" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 pb-6 sm:flex-row sm:items-end">
          <div>
            <RevealTextMask>
              <p className="font-mono text-xs font-semibold text-[#1D4ED8] dark:text-blue-400">
                01. Perfil Profesional
              </p>
            </RevealTextMask>
            <RevealTextMask delay={0.08}>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1026] dark:text-white sm:text-4xl">
                Who I Am?
              </h2>
            </RevealTextMask>
          </div>
          <RevealBlock delay={0.12}>
            <p className="max-w-md text-sm text-slate-600 dark:text-slate-400">
              Entusiasmo creativo, versatilidad en taller y enfoque ágil orientado a resultados en cada proyecto visual.
            </p>
          </RevealBlock>
        </div>
        <ScrollAccentLine />

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Bio Narrative + Portrait */}
          <motion.article
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-indigo-950/12 bg-[#F8FAFF]/90 p-7 backdrop-blur-md transition-colors dark:border-indigo-500/20 dark:bg-[#0B1128]/90 sm:p-9 lg:col-span-7"
          >
            <div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-12 sm:items-center">
                {/* Portrait Frame */}
                <div className="sm:col-span-5">
                  <div className="group relative overflow-hidden rounded-xl border border-indigo-950/15 bg-[#E3EAFC] shadow-md shadow-indigo-950/10 dark:border-indigo-500/30 dark:bg-[#050816] dark:shadow-black/40">
                    <div className="aspect-[3/4] w-full overflow-hidden">
                      <img
                        src="./assets/aistudio/photo_2026-11-19_23-39-22_9035c411.jpg"
                        alt="Retrato de Alexander López, TSU en Diseño Gráfico"
                        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1026]/35 via-transparent to-[#1D4ED8]/10" />
                    {/* Subtle graphic-design corner anchor ticks */}
                    <span className="pointer-events-none absolute top-2 left-2 h-2.5 w-2.5 border-t-2 border-l-2 border-[#60A5FA]/80" />
                    <span className="pointer-events-none absolute top-2 right-2 h-2.5 w-2.5 border-t-2 border-r-2 border-[#A855F7]/80" />
                    <span className="pointer-events-none absolute bottom-2 left-2 h-2.5 w-2.5 border-b-2 border-l-2 border-[#A855F7]/80" />
                    <span className="pointer-events-none absolute bottom-2 right-2 h-2.5 w-2.5 border-b-2 border-r-2 border-[#60A5FA]/80" />
                  </div>
                </div>

                {/* Narrative Copy */}
                <div className="sm:col-span-7">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                    <span className="font-semibold text-[#7C3AED] dark:text-purple-300">Alexander López</span>
                    <span aria-hidden="true">·</span>
                    <span>TSU Diseño Gráfico</span>
                    <span aria-hidden="true">·</span>
                    <span>Tamare, Urb. Andrés Bello</span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0B1026] dark:text-white sm:text-[1.7rem] sm:leading-snug">
                    Apasionado del arte y el diseño, comprometido con dar lo mejor en cada proyecto.
                  </h3>

                  <p className="mt-3.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
                    Me defino por ser una persona entusiasta, trabajadora y creativa, con un fuerte compromiso por entregar soluciones visuales funcionales y con impacto comercial.
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    Desde el dibujo a mano alzada y la vectorización hasta la producción directa en plotter de corte e impresión, sublimación textil, contenido para Instagram y edición en After Effects y Premiere.
                  </p>
                </div>
              </div>

              {/* Soft Skills & Languages */}
              <div className="mt-6 grid grid-cols-1 gap-5 border-t border-indigo-950/10 pt-5 dark:border-indigo-500/20 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-xs font-semibold text-[#1D4ED8] dark:text-blue-400">
                    Fortalezas Personales
                  </p>
                  <ul className="mt-2.5 space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                    {SOFT_SKILLS.map((skill) => (
                      <li key={skill} className="flex items-center gap-2">
                        <span className="text-[#7C3AED] dark:text-purple-400">·</span>
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col justify-between">
                  <div>
                    <p className="font-mono text-xs font-semibold text-[#7C3AED] dark:text-purple-300">
                      Idiomas
                    </p>
                    <dl className="mt-2.5 space-y-2 text-xs">
                      {LANGUAGES.map((item) => (
                        <div
                          key={item.language}
                          className="flex items-center justify-between border-b border-indigo-950/10 pb-1.5 dark:border-indigo-500/20"
                        >
                          <dt className="font-medium text-[#0B1026] dark:text-slate-200">{item.language}</dt>
                          <dd className="font-mono text-slate-600 dark:text-slate-400">{item.level}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <a
                    href="./assets/aistudio/Alexander_L_pez__2__eed9469c.pdf"
                    download="CV_Alexander_Lopez.pdf"
                    className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl border border-indigo-950/15 bg-[#EEF2FF] px-4 py-2.5 text-xs font-semibold text-[#0B1026] transition-colors hover:border-[#1D4ED8] hover:bg-gradient-to-r hover:from-[#1D4ED8] hover:to-[#7C3AED] hover:text-white dark:border-indigo-500/30 dark:bg-[#050816] dark:text-white dark:hover:border-purple-400"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Descargar CV (PDF)</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.article>

          {/* Interactive 4-Step Creative Process + Hand-drawn Moth Art */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-indigo-950/12 bg-[#F8FAFF]/90 p-7 backdrop-blur-md transition-colors dark:border-indigo-500/20 dark:bg-[#0B1128]/90 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="h-5 w-5 text-[#1D4ED8] dark:text-blue-400" />
                  <h3 className="font-display text-lg font-bold text-[#0B1026] dark:text-white">
                    Proceso Creativo
                  </h3>
                </div>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsPlaying((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-950/15 bg-[#EEF2FF] px-3 py-1.5 text-xs font-medium text-[#0B1026] transition-colors hover:border-[#7C3AED]/60 dark:border-indigo-500/30 dark:bg-[#050816] dark:text-slate-200"
                >
                  {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  <span>{isPlaying ? 'Pausar ciclo' : 'Reproducir'}</span>
                </motion.button>
              </div>

              {/* Hand-drawn colorful moth illustration on archival paper mat */}
              <div className="mt-4 flex items-center justify-center rounded-xl border border-indigo-950/10 bg-[#EEF2FF]/90 px-4 py-3 dark:border-indigo-500/30 dark:bg-[#ECEFF8]">
                <motion.img
                  src="./assets/aistudio/photo_4_2026-11-25_02-14-35_fc19f36f.jpg"
                  alt="Ilustración multicolor a mano alzada de polilla artística"
                  referrerPolicy="no-referrer"
                  animate={prefersReducedMotion ? undefined : { y: [0, -4, 0], scale: [1, 1.02, 1] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="h-36 w-auto object-contain mix-blend-multiply"
                />
              </div>

              {/* 4 Interactive Phase Steps */}
              <div className="mt-5 grid grid-cols-4 gap-2.5">
                {WORKFLOW_PHASES.map((item, idx) => {
                  const isCurrent = activePhase === idx;
                  const accentClass =
                    idx === 2
                      ? 'border-[#4F46E5] bg-[#4F46E5]/12 text-[#312E81] dark:bg-indigo-500/22 dark:text-indigo-200'
                      : idx % 2 === 0
                        ? 'border-[#1D4ED8] bg-[#1D4ED8]/12 text-[#1E3A8A] dark:bg-[#2563EB]/22 dark:text-blue-200'
                        : 'border-[#7C3AED] bg-[#7C3AED]/12 text-[#5B21B6] dark:bg-[#7C3AED]/22 dark:text-purple-200';

                  return (
                    <motion.button
                      key={item.step}
                      type="button"
                      whileTap={{ scale: 0.94 }}
                      onClick={() => {
                        setIsPlaying(false);
                        setActivePhase(idx);
                      }}
                      className={`flex flex-col items-center justify-center rounded-xl border py-3 transition-all ${
                        isCurrent
                          ? accentClass
                          : 'border-indigo-950/10 bg-[#EEF2FF]/75 text-slate-600 hover:border-indigo-950/25 hover:text-[#0B1026] dark:border-indigo-500/20 dark:bg-[#050816]/80 dark:text-slate-400 dark:hover:border-indigo-400/40 dark:hover:text-slate-200'
                      }`}
                    >
                      <span className="font-mono text-base font-bold tabular-nums">0{item.step}</span>
                      <span className="mt-0.5 font-mono text-[10px]">FASE</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Active Phase Detail */}
            <div className="mt-5 border-t border-indigo-950/10 pt-4 dark:border-indigo-500/20">
              <p className="font-mono text-xs font-semibold text-[#1D4ED8] tabular-nums dark:text-blue-400">
                Etapa 0{WORKFLOW_PHASES[activePhase].step} / 04
              </p>
              <p className="mt-1 font-display text-lg font-bold text-[#0B1026] dark:text-white">
                {WORKFLOW_PHASES[activePhase].title}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {WORKFLOW_PHASES[activePhase].note}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
