import { motion } from 'motion/react';
import { Briefcase, GraduationCap, Layers } from 'lucide-react';
import {
  ACADEMIC_HISTORY,
  SKILL_SPECIALTIES,
  SOFTWARE_TOOLS,
  WORK_EXPERIENCE,
} from '../data/portfolioData';
import { RevealBlock, RevealTextMask, ScrollAccentLine } from './ScrollReveal';

export function EducationSkillsSection() {
  return (
    <section id="estudios-habilidades" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 pb-6 sm:flex-row sm:items-end">
          <div>
            <RevealTextMask>
              <p className="font-mono text-xs font-semibold text-[#7C3AED] dark:text-purple-400">
                02. Formación &amp; Experiencia
              </p>
            </RevealTextMask>
            <RevealTextMask delay={0.08}>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1026] dark:text-white sm:text-4xl">
                Estudios y Habilidades
              </h2>
            </RevealTextMask>
          </div>
          <RevealBlock delay={0.12}>
            <p className="max-w-md text-sm text-slate-600 dark:text-slate-400">
              Trayectoria académica en Diseño Gráfico, experiencia laboral comprobada desde 2022 y dominio integral de suites creativas.
            </p>
          </RevealBlock>
        </div>
        <ScrollAccentLine />

        {/* Datos Académicos + Experiencia Laboral */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Datos Académicos */}
          <motion.article
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-indigo-950/12 bg-[#F8FAFF]/90 p-7 backdrop-blur-md transition-colors dark:border-indigo-500/20 dark:bg-[#0B1128]/90 lg:col-span-5"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1D4ED8]/12 text-[#1D4ED8] dark:bg-[#2563EB]/20 dark:text-blue-400">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <h3 className="font-display text-xl font-bold text-[#0B1026] dark:text-white">
                  Datos Académicos
                </h3>
              </div>
              <span className="font-mono text-xs text-slate-600 tabular-nums dark:text-slate-400">
                2013 – 2026
              </span>
            </div>

            <div className="mt-6 divide-y divide-indigo-950/10 border-t border-indigo-950/10 dark:divide-indigo-500/20 dark:border-indigo-500/20">
              {ACADEMIC_HISTORY.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="py-4"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <h4 className="text-sm font-bold text-[#0B1026] dark:text-white">{item.institution}</h4>
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        item.accent === 'red'
                          ? 'text-[#4F46E5] dark:text-indigo-400'
                          : item.accent === 'purple'
                            ? 'text-[#7C3AED] dark:text-purple-300'
                            : 'text-[#1D4ED8] dark:text-blue-400'
                      }`}
                    >
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">{item.degree}</p>
                </motion.div>
              ))}
            </div>
          </motion.article>

          {/* Experiencia Laboral */}
          <motion.article
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-indigo-950/12 bg-[#F8FAFF]/90 p-7 backdrop-blur-md transition-colors dark:border-indigo-500/20 dark:bg-[#0B1128]/90 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#7C3AED]/12 text-[#7C3AED] dark:bg-[#7C3AED]/20 dark:text-purple-300">
                  <Briefcase className="h-5 w-5" />
                </span>
                <h3 className="font-display text-xl font-bold text-[#0B1026] dark:text-white">
                  Experiencia Laboral
                </h3>
              </div>
              <span className="font-mono text-xs text-slate-600 tabular-nums dark:text-slate-400">
                2022 – 2026
              </span>
            </div>

            <div className="mt-6 divide-y divide-indigo-950/10 border-t border-indigo-950/10 dark:divide-indigo-500/20 dark:border-indigo-500/20">
              {WORK_EXPERIENCE.map((job, idx) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="py-4"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-sm font-bold text-[#0B1026] dark:text-white">
                      {job.role}{' '}
                      <span className="font-normal text-slate-600 dark:text-slate-400">· {job.company}</span>
                    </h4>
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        job.accent === 'red'
                          ? 'text-[#4F46E5] dark:text-indigo-400'
                          : job.accent === 'purple'
                            ? 'text-[#7C3AED] dark:text-purple-300'
                            : 'text-[#1D4ED8] dark:text-blue-400'
                      }`}
                    >
                      {job.period}
                    </span>
                  </div>
                  <ul className="mt-2 space-y-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {job.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <span className="text-indigo-400">-</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.article>
        </div>

        {/* Habilidades & Conocimientos */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Especialidades with animated motion-graphics progress bars */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-indigo-950/12 bg-[#F8FAFF]/90 p-7 backdrop-blur-md transition-colors dark:border-indigo-500/20 dark:bg-[#0B1128]/90 lg:col-span-6"
          >
            <h3 className="font-display text-xl font-bold text-[#0B1026] dark:text-white">
              Especialidades Técnicas
            </h3>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Áreas principales de ejecución desde el boceto inicial hasta la salida en taller o pantalla.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {SKILL_SPECIALTIES.map((skill, idx) => {
                const barGradient =
                  skill.accent === 'red'
                    ? 'from-[#4F46E5] to-[#7C3AED]'
                    : skill.accent === 'purple'
                      ? 'from-[#1D4ED8] to-[#7C3AED]'
                      : 'from-[#1D4ED8] to-[#3B82F6]';

                return (
                  <div key={skill.id} className="border-t border-indigo-950/10 pt-4 dark:border-indigo-500/20">
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="text-sm font-semibold text-[#0B1026] dark:text-white">{skill.title}</h4>
                      <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums dark:text-slate-400">
                        {skill.proficiency}%
                      </span>
                    </div>
                    <p className="mt-0.5 font-mono text-[11px] font-medium text-[#1D4ED8] dark:text-blue-400">
                      {skill.discipline}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-400">
                      {skill.description}
                    </p>

                    <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-indigo-950/10 dark:bg-indigo-950">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: skill.proficiency / 100 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.85, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                        className={`h-full w-full origin-left bg-gradient-to-r ${barGradient}`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Software & Conocimientos */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-indigo-950/12 bg-[#F8FAFF]/90 p-7 backdrop-blur-md transition-colors dark:border-indigo-500/20 dark:bg-[#0B1128]/90 lg:col-span-6"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2.5">
                    <Layers className="h-5 w-5 text-[#7C3AED] dark:text-purple-400" />
                    <h3 className="font-display text-xl font-bold text-[#0B1026] dark:text-white">
                      Conocimientos &amp; Software
                    </h3>
                  </div>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                    Herramientas de diseño gráfico, animación, edición audiovisual y dibujo digital.
                  </p>
                </div>
                <div className="hidden shrink-0 rounded-xl bg-transparent dark:bg-[#EEF2FF] dark:p-1.5 sm:block">
                  <img
                    src="./assets/aistudio/photo_10_2026-11-25_02-14-35_f4032621.jpg"
                    alt="Herramienta Lazo isométrica de edición gráfica"
                    referrerPolicy="no-referrer"
                    className="h-14 w-auto object-contain mix-blend-multiply"
                  />
                </div>
              </div>

              <ul className="mt-5 grid grid-cols-1 gap-x-6 divide-y divide-indigo-950/10 dark:divide-indigo-500/20 sm:grid-cols-2">
                {SOFTWARE_TOOLS.map((tool) => (
                  <li key={tool.id} className="flex items-center justify-between gap-3 py-2.5">
                    <div className="min-w-0">
                      <span className="block truncate text-xs font-semibold text-[#0B1026] dark:text-white">
                        {tool.name}
                      </span>
                      <span className="block truncate text-[11px] text-slate-600 dark:text-slate-400">
                        {tool.role}
                      </span>
                    </div>
                    <span
                      className={`shrink-0 font-mono text-[11px] font-semibold ${
                        tool.accent === 'red'
                          ? 'text-[#4F46E5] dark:text-indigo-400'
                          : tool.accent === 'purple'
                            ? 'text-[#7C3AED] dark:text-purple-300'
                            : 'text-[#1D4ED8] dark:text-blue-400'
                      }`}
                    >
                      {tool.level}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-indigo-950/10 pt-5 dark:border-indigo-500/20">
              <p className="font-mono text-xs font-semibold text-[#7C3AED] dark:text-purple-300">
                Producción en Taller &amp; Digital
              </p>
              <p className="mt-1.5 font-mono text-xs leading-relaxed text-slate-700 dark:text-slate-400">
                Plotter de corte e impresión · Gigantografía · Sublimación de franelas · Vinilos &amp; Stickers · After Effects · Figma
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
