import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Layers, Play } from 'lucide-react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolioData';
import { RevealBlock, RevealTextMask, ScrollAccentLine } from './ScrollReveal';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FILTER_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'exterior', label: 'Gran Formato & Sublimación' },
  { id: 'branding', label: 'Social Media & Branding' },
  { id: 'audiovisual', label: 'Motion & Video' },
  { id: 'ui', label: 'Ilustración & UI' },
  { id: 'flyers', label: 'Flyers' },
];

function ProjectArtwork({
  project,
  prefersReducedMotion,
}: {
  project: ProjectItem;
  prefersReducedMotion: boolean | null;
}) {
  switch (project.id) {
    case 0:
      return (
        <div className="relative flex h-full w-full items-center justify-center bg-[#EEF2FF] p-3 dark:bg-[#080E24]">
          <div className="grid h-full w-full grid-cols-2 grid-rows-2 gap-2">
            <div className="overflow-hidden rounded-lg border border-indigo-950/15 bg-[#0D1318] shadow-sm transition-transform duration-500 group-hover:-translate-y-0.5 dark:border-indigo-500/25">
              <img
                src="./assets/aistudio/valla_publicitaria_intercomunal____iklhkui_51cd0018.png"
                alt="Valla publicitaria MasterPrints en vía Intercomunal"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div className="overflow-hidden rounded-lg border border-indigo-950/15 bg-[#1B1325] shadow-sm transition-transform duration-500 group-hover:-translate-y-0.5 dark:border-indigo-500/25">
              <img
                src="./assets/aistudio/MOPPI_EN_FACHADA_5a99042d.png"
                alt="Fachada comercial y moppi exterior MasterPrints"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div className="overflow-hidden rounded-lg border border-indigo-950/15 bg-[#121212] shadow-sm transition-transform duration-500 group-hover:translate-y-0.5 dark:border-indigo-500/25">
              <img
                src="./assets/aistudio/photo_2026-04-28_20-51-57_a5222818.jpg"
                alt="Gigantografía y menú Broaster Express Isabella"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div className="overflow-hidden rounded-lg border border-indigo-950/15 bg-[#0D1318] shadow-sm transition-transform duration-500 group-hover:translate-y-0.5 dark:border-indigo-500/25">
              <img
                src="./assets/aistudio/gallaldete_do_d34bded0.png"
                alt="Gallardete publicitario en poste para MasterPrints"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      );
    case 1:
      return (
        <div className="relative flex h-full w-full items-center justify-center bg-[#EEF2FF] p-4 dark:bg-[#080E24]">
          <div className="flex h-full w-full items-center justify-center rounded-xl bg-[#F4F7FF] p-2">
            <img
              src="./assets/aistudio/photo_3_2026-11-25_02-14-35_7abf9627.jpg"
              alt="Arte risográfico de sistemas de sonido para sublimación y vinilos"
              referrerPolicy="no-referrer"
              className="max-h-40 w-auto object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        </div>
      );
    case 2:
      return (
        <div className="relative flex h-full w-full items-center justify-center bg-[#EEF2FF] p-3 dark:bg-[#080E24]">
          <div className="grid h-full w-full grid-cols-[1.2fr_1fr_1fr] gap-2">
            <div className="grid h-full grid-rows-2 gap-2">
              <div className="flex items-center justify-center overflow-hidden rounded-lg border border-indigo-950/10 bg-white p-1 shadow-sm transition-transform duration-500 group-hover:-translate-y-0.5 dark:border-indigo-500/20 dark:bg-[#050816]">
                <img
                  src="./assets/aistudio/Mesa_de_trabajo_37_f063900a.png"
                  alt="Diseño de posts de Instagram para Dugle Brows"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="flex items-center justify-center overflow-hidden rounded-lg border border-indigo-950/10 bg-white p-1 shadow-sm transition-transform duration-500 group-hover:translate-y-0.5 dark:border-indigo-500/20 dark:bg-[#050816]">
                <img
                  src="./assets/aistudio/Mesa_de_trabajo_39_304612b5.png"
                  alt="Diseño de stories de Instagram para Dugle Brows"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
            <div className="flex items-center justify-center overflow-hidden rounded-xl border border-indigo-950/10 bg-[#1B130B] shadow-sm transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:-rotate-1 dark:border-indigo-500/20">
              <img
                src="./assets/aistudio/Neutral_Minimalista_Spa_Belleza_Post_de_Instagram__1__567a4488.png"
                alt="Post de Instagram Reserva Hoy para Banhada Beauty Utah"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex items-center justify-center overflow-hidden rounded-xl border border-indigo-950/10 bg-[#2C3335] shadow-sm transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:rotate-1 dark:border-indigo-500/20">
              <img
                src="./assets/aistudio/Post_de_Instagram_Turnos_Disponibles_Minimalista_Marr_n_Beige__1__8220bdec.png"
                alt="Post de Instagram Inscripciones Abiertas para Letizia Beauty School"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      );
    case 3:
      return (
        <div className="relative flex h-full w-full items-center justify-center gap-3 bg-[#EEF2FF] p-3 dark:bg-[#080E24]">
          <div className="relative flex h-full flex-1 items-center justify-center overflow-hidden rounded-xl border border-indigo-950/15 bg-white p-2 shadow-sm transition-transform duration-500 group-hover:-rotate-1 group-hover:scale-[1.03] dark:border-indigo-500/25 dark:bg-[#050816]">
            <img
              src="./assets/aistudio/photo_9_2026-11-25_02-14-35_b34c336d.jpg"
              alt="Collage de audífonos, cassette y rayos para motion graphics y video"
              referrerPolicy="no-referrer"
              className="h-full max-h-40 w-auto object-contain"
            />
            {!prefersReducedMotion && (
              <motion.div
                animate={{ x: [-35, 35, -35] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute top-2 bottom-2 w-[1.5px] bg-[#7C3AED]/70"
              />
            )}
          </div>
          <div className="relative flex h-full aspect-[9/16] items-center justify-center overflow-hidden rounded-xl border-2 border-[#7C3AED]/30 bg-black shadow-md transition-transform duration-500 group-hover:scale-105 group-hover:rotate-1">
            <video
              src="./assets/aistudio/Rosa_y_Blanco_Floral_Elegante_Invitaci_n_de_15_a_os_Video_para_Dispositivos_M_viles_661c6e76.mp4"
              muted
              loop
              autoPlay
              playsInline
              aria-label="Vista previa invitación animada de 15 años"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      );
    case 4:
      return (
        <div className="relative flex h-full w-full items-center justify-center bg-[#EEF2FF] p-3 dark:bg-[#080E24]">
          <div className="grid h-full w-full grid-cols-2 gap-2.5">
            <div className="flex items-center justify-center overflow-hidden rounded-xl border border-indigo-950/15 bg-[#121212] shadow-sm transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:-rotate-1 dark:border-indigo-500/25">
              <img
                src="./assets/aistudio/photo_9_2026-11-29_03-20-17_34981bc5.jpg"
                alt="Dibujo a mano alzada por encargo a grafito y carboncillo"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex items-center justify-center overflow-hidden rounded-xl border border-indigo-950/15 bg-[#2A1410] shadow-sm transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:rotate-1 dark:border-indigo-500/25">
              <img
                src="./assets/aistudio/photo_6_2026-11-29_03-20-17_c41c413f.jpg"
                alt="Ilustración a mano alzada por encargo en marcadores y acrílico"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      );
    case 5:
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#3B173D]">
          <img
            src="./assets/aistudio/Mesa_de_trabajo_1_988c38ed.png"
            alt="Portada del Manual Corporativo Dugle Brows"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      );
    case 6:
      return (
        <div className="relative flex h-full w-full items-center justify-center bg-[#EEF2FF] p-3 dark:bg-[#080E24]">
          <div className="grid h-full w-full grid-cols-3 gap-2.5">
            <div className="flex items-center justify-center overflow-hidden rounded-xl border border-indigo-950/10 bg-white p-1 shadow-sm transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:-rotate-1 dark:border-indigo-500/20 dark:bg-[#050816]">
              <img
                src="./assets/aistudio/invitacion_a_la_expo_40_orii__Recovered__-_copia__2_-03__2__ee369289.png"
                alt="Invitación oficial XL Expomarketing — Marketing Experiencial"
                referrerPolicy="no-referrer"
                className="h-full w-full rounded-lg object-contain"
              />
            </div>
            <div className="flex items-center justify-center overflow-hidden rounded-xl border border-indigo-950/10 bg-white p-1 shadow-sm transition-transform duration-500 group-hover:-translate-y-1 dark:border-indigo-500/20 dark:bg-[#050816]">
              <img
                src="./assets/aistudio/20231016_221855_7b4e6d37.jpg"
                alt="Flyer Antesala a la Expomarketing XXXIX — Uniojeda"
                referrerPolicy="no-referrer"
                className="h-full w-full rounded-lg object-contain"
              />
            </div>
            <div className="flex items-center justify-center overflow-hidden rounded-xl border border-indigo-950/10 bg-white p-1 shadow-sm transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:rotate-1 dark:border-indigo-500/20 dark:bg-[#050816]">
              <img
                src="./assets/aistudio/20231016_221921_26a45c60.jpg"
                alt="Credencial Expomarketing XXXIX — La Copa de los Sueños"
                referrerPolicy="no-referrer"
                className="h-full w-full rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      );
    case 7:
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#383532]">
          <img
            src="./assets/aistudio/nota/page_01.png"
            alt="Portada del Manual Básico de Identidad Corporativa NOTA"
            referrerPolicy="no-referrer"
            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      );
    case 8:
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#1A408C]">
          <img
            src="./assets/aistudio/escuela-dg/page_01.png"
            alt="Portada del Manual Básico de Identidad Corporativa — Escuela de Diseño Gráfico UNIR"
            referrerPolicy="no-referrer"
            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      );
    case 9:
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#EEF2FF] p-4 dark:bg-[#080E24]">
          <div className="flex h-full w-full max-w-md items-center justify-between gap-3">
            {/* Screen Frame 01 */}
            <div className="flex h-full flex-1 flex-col justify-between rounded-xl border border-indigo-950/15 bg-white p-3 shadow-sm transition-transform duration-500 group-hover:-translate-y-0.5 dark:border-indigo-500/25 dark:bg-[#0B1128]">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-semibold text-[#1D4ED8] dark:text-blue-400">
                  01 · Inicio
                </span>
                <Layers className="h-3.5 w-3.5 text-[#7C3AED] dark:text-purple-400" />
              </div>
              <div className="my-2 space-y-1.5">
                <div className="h-2.5 w-3/4 rounded bg-gradient-to-r from-[#1D4ED8] to-[#7C3AED]" />
                <div className="h-2 w-full rounded bg-indigo-950/10 dark:bg-indigo-400/15" />
                <div className="h-2 w-2/3 rounded bg-indigo-950/10 dark:bg-indigo-400/15" />
              </div>
              <div className="flex items-center justify-between rounded-lg bg-[#EEF2FF] px-2.5 py-1.5 dark:bg-[#050816]">
                <span className="font-mono text-[10px] font-semibold text-[#0B1026] dark:text-white">
                  Valeria
                </span>
                <span className="h-2 w-2 rounded-full bg-[#7C3AED]" />
              </div>
            </div>

            {/* Prototype Flow Connector */}
            <div className="flex flex-col items-center gap-1.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#1D4ED8] to-[#7C3AED] text-white shadow-md shadow-indigo-950/15 transition-transform duration-500 group-hover:scale-110">
                <Play className="h-4 w-4 fill-current" />
              </div>
              <span className="font-mono text-[10px] font-semibold text-slate-600 dark:text-slate-400">
                Figma
              </span>
            </div>

            {/* Screen Frame 02 */}
            <div className="flex h-full flex-1 flex-col justify-between rounded-xl border border-indigo-950/15 bg-white p-3 shadow-sm transition-transform duration-500 group-hover:-translate-y-0.5 dark:border-indigo-500/25 dark:bg-[#0B1128]">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-semibold text-[#7C3AED] dark:text-purple-400">
                  02 · Flujo UI
                </span>
                <span className="font-mono text-[10px] text-slate-500">1:288</span>
              </div>
              <div className="my-2 grid grid-cols-2 gap-1.5">
                <div className="h-10 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/25 border border-indigo-500/20" />
                <div className="h-10 rounded-lg bg-indigo-950/8 dark:bg-indigo-400/10" />
              </div>
              <div className="h-2 w-4/5 rounded bg-indigo-950/12 dark:bg-indigo-400/20" />
            </div>
          </div>
        </div>
      );
    case 10:
      return (
        <div className="relative flex h-full w-full items-center justify-center bg-[#EEF2FF] p-3 dark:bg-[#080E24]">
          <div className="grid h-full w-full grid-cols-3 gap-2">
            <div className="flex items-center justify-center overflow-hidden rounded-xl border border-indigo-950/15 bg-[#201A26] shadow-sm transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:-rotate-1 dark:border-indigo-500/25">
              <img
                src="./assets/aistudio/photo_21_2026-11-29_03-20-17_899f5a12.jpg"
                alt="Ilustración digital y portada musical VETE"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex items-center justify-center overflow-hidden rounded-xl border border-indigo-950/15 bg-[#318CE7] shadow-sm transition-transform duration-500 group-hover:-translate-y-1 dark:border-indigo-500/25">
              <img
                src="./assets/aistudio/photo_14_2026-11-29_03-20-17_f1efaf8e.jpg"
                alt="Ilustración vectorizada de casa piña sobre fondo azul"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex items-center justify-center overflow-hidden rounded-xl border border-indigo-950/15 bg-[#F48A1E] shadow-sm transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:rotate-1 dark:border-indigo-500/25">
              <img
                src="./assets/aistudio/photo_11_2026-11-29_03-20-17_995e40fa.jpg"
                alt="Ilustración vectorizada de papas fritas sobre fondo naranja"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      );
    default:
      return (
        <div className="relative flex h-full w-full items-center justify-center bg-[#EEF2FF] p-3 dark:bg-[#080E24]">
          <div className="grid w-full grid-cols-4 items-center gap-2">
            <div className="aspect-[4/5] overflow-hidden rounded-lg border border-indigo-950/15 bg-[#041838] shadow-sm transition-transform duration-500 group-hover:-translate-y-1 group-hover:-rotate-1 dark:border-indigo-500/25">
              <img
                src="./assets/aistudio/Post_de_instagram_dise_o_web_UX_UI_violeta_y_negro__1__0e7393b3.png"
                alt="Flyer promocional Raccoon Studio"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="aspect-[4/5] overflow-hidden rounded-lg border border-indigo-950/15 bg-[#1B222C] shadow-sm transition-transform duration-500 group-hover:translate-y-0.5 dark:border-indigo-500/25">
              <img
                src="./assets/aistudio/WOSITO_Mesa_de_trabajo_1_6d77ae22.png"
                alt="Flyer infográfico WOS"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="aspect-[4/5] overflow-hidden rounded-lg border border-indigo-950/15 bg-[#1A1614] shadow-sm transition-transform duration-500 group-hover:-translate-y-1 dark:border-indigo-500/25">
              <img
                src="./assets/aistudio/Historia_de_Instagram_Marketing_Moderno_Blanco_afe365fc.png"
                alt="Flyer vertical Retratos y Dibujos por encargo"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="aspect-[4/5] overflow-hidden rounded-lg border border-indigo-950/15 bg-[#09123B] shadow-sm transition-transform duration-500 group-hover:translate-y-0.5 group-hover:rotate-1 dark:border-indigo-500/25">
              <img
                src="./assets/aistudio/photo_7_2026-11-29_03-20-17_5c326e0d.jpg"
                alt="Flyer Expoferia Productiva UBV"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      );
  }
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const prefersReducedMotion = useReducedMotion();

  const filteredProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((project) => project.category === filter);

  return (
    <section id="proyectos" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 pb-6 lg:flex-row lg:items-end">
          <div>
            <RevealTextMask>
              <p className="font-mono text-xs font-semibold text-[#7C3AED] dark:text-purple-400">
                04. Selección Curada
              </p>
            </RevealTextMask>
            <RevealTextMask delay={0.08}>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1026] sm:text-4xl dark:text-white">
                Proyectos Destacados
              </h2>
            </RevealTextMask>
          </div>

          {/* Interactive Segmented Filter Control */}
          <RevealBlock delay={0.12}>
            <div
              className="flex flex-wrap items-center gap-1 rounded-xl border border-indigo-950/12 bg-[#F8FAFF] p-1 dark:border-indigo-500/20 dark:bg-[#0B1128]"
              role="tablist"
              aria-label="Filtrar proyectos por categoría"
            >
              {FILTER_TABS.map((tab) => {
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
                        layoutId="projects-filter-indicator"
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

        {/* Dynamic Bento / Grid with Framer Motion layout + scroll reveal */}
        <motion.div layout className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95, y: 32 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                exit={{ opacity: 0, scale: 0.95, y: 8 }}
                transition={{
                  layout: { type: 'spring', stiffness: 360, damping: 30 },
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -5 }}
                onClick={() => onSelectProject(project)}
                className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-indigo-950/12 bg-[#F8FAFF]/95 transition-colors hover:border-[#7C3AED]/50 dark:border-indigo-500/20 dark:bg-[#0B1128]/90 dark:hover:border-purple-500/50"
              >
                <div>
                  <div className="relative h-56 overflow-hidden border-b border-indigo-950/10 dark:border-indigo-500/20">
                    <ProjectArtwork project={project} prefersReducedMotion={prefersReducedMotion} />
                  </div>

                  <div className="p-6">
                    {/* Clean unboxed metadata (Zero-Pill Rule) */}
                    <div className="flex items-center gap-2 font-mono text-xs text-slate-600 tabular-nums dark:text-slate-400">
                      <span className="font-semibold text-[#1D4ED8] dark:text-blue-400">
                        {project.categoryLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.year}</span>
                    </div>

                    <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-[#0B1026] transition-colors group-hover:text-[#1D4ED8] dark:text-white dark:group-hover:text-blue-400">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {project.summary}
                    </p>
                  </div>
                </div>

                <div className="mx-6 flex items-center justify-between border-t border-indigo-950/10 py-4 font-mono text-xs text-slate-600 dark:border-indigo-500/20 dark:text-slate-400">
                  <span>{project.tools}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#7C3AED] transition-colors group-hover:text-[#0B1026] dark:text-purple-400 dark:group-hover:text-white">
                    <span>Ficha técnica</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
