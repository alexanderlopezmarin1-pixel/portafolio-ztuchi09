import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Download, Play } from 'lucide-react';
import { HERO_METRICS } from '../data/portfolioData';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

const KINETIC_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const [replayKey, setReplayKey] = useState(0);
  const posterRef = useRef<HTMLDivElement | null>(null);
  const wasOutOfViewRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const node = posterRef.current;
    if (!node || prefersReducedMotion) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          wasOutOfViewRef.current = true;
        } else if (wasOutOfViewRef.current) {
          wasOutOfViewRef.current = false;
          setReplayKey((prev) => prev + 1);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  return (
    <section id="portada" className="relative pt-6 pb-12 sm:pt-10 sm:pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main Animated Graphic Poster Cover */}
        <div ref={posterRef}>
          <motion.div
            key={replayKey}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: KINETIC_EASE }}
            className="relative overflow-hidden rounded-3xl border border-indigo-950/12 bg-[#F8FAFF]/90 px-4 py-6 shadow-sm backdrop-blur-md transition-colors duration-300 dark:border-indigo-500/25 dark:bg-[#0B1128]/90 sm:px-10 sm:py-9"
          >
            {/* Corner Crop / Registration Marks */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-4 left-4 h-3 w-3 border-t border-l border-indigo-950/25 dark:border-indigo-400/50"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-4 right-4 h-3 w-3 border-t border-r border-indigo-950/25 dark:border-indigo-400/50"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-4 left-4 h-3 w-3 border-b border-l border-indigo-950/25 dark:border-indigo-400/50"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-4 bottom-4 h-3 w-3 border-r border-b border-indigo-950/25 dark:border-indigo-400/50"
            />

            {/* Top Editorial Bar inside Poster */}
            <div className="relative z-20 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-600 dark:text-slate-400">
                <span className="font-semibold text-[#1D4ED8] dark:text-blue-400 tabular-nums">
                  Portafolio 2026
                </span>
                <span aria-hidden="true">·</span>
                <span>Tamare, Zulia</span>
                <span aria-hidden="true">·</span>
                <span>Vector, Motion &amp; Gran Formato</span>
              </div>
            </div>

          {/* Centerpiece Animated Typography + Vector Guides + Floating App Badges */}
          <div className="relative mx-auto my-5 flex min-h-[250px] max-w-4xl items-center justify-center sm:my-7 sm:min-h-[340px]">
            {/* Floating Software Tool Badges around Wordmark */}
            {/* Top-Left: Figma */}
            <motion.button
              type="button"
              onClick={() => onNavigate('estudios-habilidades')}
              aria-label="Figma — Ver estudios y habilidades"
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.6, y: 16, rotate: -18 }}
              animate={
                prefersReducedMotion
                  ? { opacity: 1, scale: 1, rotate: -11 }
                  : {
                      opacity: 1,
                      scale: 1,
                      rotate: [-11, -8, -11],
                      y: [0, -7, 0],
                    }
              }
              transition={{
                opacity: { duration: 0.45, delay: 0.45 },
                scale: { type: 'spring', stiffness: 320, damping: 20, delay: 0.45 },
                y: { duration: 4.4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 },
                rotate: { duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.5 },
              }}
              whileHover={{ scale: 1.12, rotate: 0 }}
              whileTap={{ scale: 0.94 }}
              className="absolute top-3 left-[4%] z-20 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0EA5E9] via-[#6366F1] to-[#9333EA] shadow-lg shadow-indigo-950/20 sm:top-4 sm:left-[12%] sm:h-16 sm:w-16 sm:rounded-[18px]"
            >
              <span className="font-display text-xs font-extrabold tracking-tight text-white sm:text-sm">
                Figma
              </span>
            </motion.button>

            {/* Top-Center: After Effects (Ae) */}
            <motion.button
              type="button"
              onClick={() => onNavigate('estudios-habilidades')}
              aria-label="Adobe After Effects — Ver estudios y habilidades"
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.6, y: 14, rotate: -12 }}
              animate={
                prefersReducedMotion
                  ? { opacity: 1, scale: 1, rotate: -6 }
                  : {
                      opacity: 1,
                      scale: 1,
                      rotate: [-6, -2, -6],
                      y: [0, -6, 0],
                    }
              }
              transition={{
                opacity: { duration: 0.45, delay: 0.55 },
                scale: { type: 'spring', stiffness: 320, damping: 20, delay: 0.55 },
                y: { duration: 3.9, repeat: Infinity, ease: 'easeInOut', delay: 0.8 },
                rotate: { duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.8 },
              }}
              whileHover={{ scale: 1.12, rotate: 0 }}
              whileTap={{ scale: 0.94 }}
              className="absolute top-1 left-[36%] z-20 flex h-10 w-10 items-center justify-center rounded-xl border border-[#9999FF]/35 bg-[#00005B] shadow-md sm:top-3 sm:left-[41%] sm:h-12 sm:w-12"
            >
              <span className="font-sans text-sm font-bold text-[#A5A5FF] sm:text-base">Ae</span>
            </motion.button>

            {/* Top-Right: Illustrator (Ai) */}
            <motion.button
              type="button"
              onClick={() => onNavigate('estudios-habilidades')}
              aria-label="Adobe Illustrator — Ver estudios y habilidades"
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.6, y: 16, rotate: 18 }}
              animate={
                prefersReducedMotion
                  ? { opacity: 1, scale: 1, rotate: 11 }
                  : {
                      opacity: 1,
                      scale: 1,
                      rotate: [11, 7, 11],
                      y: [0, -8, 0],
                    }
              }
              transition={{
                opacity: { duration: 0.45, delay: 0.62 },
                scale: { type: 'spring', stiffness: 320, damping: 20, delay: 0.62 },
                y: { duration: 4.6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 },
                rotate: { duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 },
              }}
              whileHover={{ scale: 1.12, rotate: 0 }}
              whileTap={{ scale: 0.94 }}
              className="absolute top-2 right-[5%] z-20 flex h-12 w-12 items-center justify-center rounded-xl border border-[#FF9A00]/35 bg-[#330000] shadow-lg sm:top-4 sm:right-[13%] sm:h-14 sm:w-14 sm:rounded-2xl"
            >
              <span className="font-sans text-lg font-bold text-[#FF9A00] sm:text-xl">Ai</span>
            </motion.button>

            {/* Bottom-Left: CapCut */}
            <motion.button
              type="button"
              onClick={() => onNavigate('estudios-habilidades')}
              aria-label="CapCut — Ver estudios y habilidades"
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.6, y: -12, rotate: -18 }}
              animate={
                prefersReducedMotion
                  ? { opacity: 1, scale: 1, rotate: -10 }
                  : {
                      opacity: 1,
                      scale: 1,
                      rotate: [-10, -14, -10],
                      y: [0, 6, 0],
                    }
              }
              transition={{
                opacity: { duration: 0.45, delay: 0.68 },
                scale: { type: 'spring', stiffness: 320, damping: 20, delay: 0.68 },
                y: { duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 },
                rotate: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 },
              }}
              whileHover={{ scale: 1.12, rotate: 0 }}
              whileTap={{ scale: 0.94 }}
              className="absolute bottom-5 left-[7%] z-20 flex h-10 w-10 items-center justify-center rounded-full border border-slate-900/15 bg-white shadow-md dark:border-slate-700 sm:bottom-6 sm:left-[14%] sm:h-12 sm:w-12"
            >
              <svg className="h-5 w-5 text-[#111318] sm:h-6 sm:w-6" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 7.5L18.5 12L4 16.5V13.8L12.2 12L4 10.2V7.5Z"
                  fill="currentColor"
                />
                <path
                  d="M20 7.5L13.5 9.8V14.2L20 16.5V13.8L16.2 12L20 10.2V7.5Z"
                  fill="currentColor"
                />
              </svg>
            </motion.button>

            {/* Bottom-Center-Left: Premiere Pro (Pr) */}
            <motion.button
              type="button"
              onClick={() => onNavigate('estudios-habilidades')}
              aria-label="Adobe Premiere Pro — Ver estudios y habilidades"
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.6, y: -12, rotate: -15 }}
              animate={
                prefersReducedMotion
                  ? { opacity: 1, scale: 1, rotate: -8 }
                  : {
                      opacity: 1,
                      scale: 1,
                      rotate: [-8, -4, -8],
                      y: [0, 5, 0],
                    }
              }
              transition={{
                opacity: { duration: 0.45, delay: 0.74 },
                scale: { type: 'spring', stiffness: 320, damping: 20, delay: 0.74 },
                y: { duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 1 },
                rotate: { duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 },
              }}
              whileHover={{ scale: 1.12, rotate: 0 }}
              whileTap={{ scale: 0.94 }}
              className="absolute bottom-2 left-[33%] z-20 flex h-9 w-9 items-center justify-center rounded-lg border border-[#9999FF]/35 bg-[#00005B] shadow-md sm:bottom-3 sm:left-[38%] sm:h-11 sm:w-11"
            >
              <span className="font-sans text-xs font-bold text-[#C2A8FF] sm:text-sm">Pr</span>
            </motion.button>

            {/* Bottom-Right: Photoshop (Ps) */}
            <motion.button
              type="button"
              onClick={() => onNavigate('estudios-habilidades')}
              aria-label="Adobe Photoshop — Ver estudios y habilidades"
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.6, y: -14, rotate: 20 }}
              animate={
                prefersReducedMotion
                  ? { opacity: 1, scale: 1, rotate: 12 }
                  : {
                      opacity: 1,
                      scale: 1,
                      rotate: [12, 8, 12],
                      y: [0, 7, 0],
                    }
              }
              transition={{
                opacity: { duration: 0.45, delay: 0.8 },
                scale: { type: 'spring', stiffness: 320, damping: 20, delay: 0.8 },
                y: { duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.7 },
                rotate: { duration: 5.4, repeat: Infinity, ease: 'easeInOut', delay: 0.7 },
              }}
              whileHover={{ scale: 1.12, rotate: 0 }}
              whileTap={{ scale: 0.94 }}
              className="absolute right-[5%] bottom-3 z-20 flex h-12 w-12 items-center justify-center rounded-xl border border-[#31A8FF]/35 bg-[#001E36] shadow-lg sm:right-[14%] sm:bottom-5 sm:h-15 sm:w-15 sm:rounded-2xl"
            >
              <span className="font-sans text-lg font-bold text-[#31A8FF] sm:text-xl">Ps</span>
            </motion.button>

            {/* Centerpiece Animated SVG Composition ("portafolio" + vector selection + Bezier) */}
            <svg
              viewBox="0 0 920 330"
              className="relative z-10 h-auto w-full max-w-[820px] select-none overflow-visible"
              role="img"
              aria-label="Portafolio 2026 — Tipografía animada con guías vectoriales"
            >
              <defs>
                <linearGradient id="accentSwashGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1D4ED8" />
                  <stop offset="52%" stopColor="#4F46E5" />
                  <stop offset="100%" stopColor="#7C3AED" />
                </linearGradient>
                <linearGradient id="accentGuideGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#2563EB" />
                  <stop offset="50%" stopColor="#4F46E5" />
                  <stop offset="100%" stopColor="#9333EA" />
                </linearGradient>
              </defs>

              {/* Subtle Animated Selection Bounding Box 1 (around "p o") */}
              <motion.g
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.55, ease: KINETIC_EASE }}
                style={{ transformOrigin: '234px 190px' }}
              >
                <motion.rect
                  x="154"
                  y="138"
                  width="160"
                  height="112"
                  fill="none"
                  stroke="#2563EB"
                  strokeWidth="1.6"
                  initial={prefersReducedMotion ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.75, delay: 0.5, ease: KINETIC_EASE }}
                />
                {/* Corner & mid anchor squares */}
                {[
                  [151, 135],
                  [231, 135],
                  [311, 135],
                  [151, 247],
                  [231, 247],
                  [311, 247],
                ].map(([ax, ay], i) => (
                  <rect
                    key={i}
                    x={ax}
                    y={ay}
                    width="6"
                    height="6"
                    className="fill-[#F8FAFF] stroke-[#2563EB] dark:fill-[#0B1128]"
                    strokeWidth="1.5"
                  />
                ))}
                {/* Direct Selection Cursor at bottom-left corner */}
                <motion.path
                  d="M150 250 L138 256 L143 260 L141 266 L150 250Z"
                  className="fill-[#0B1026] dark:fill-white"
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -10, y: 10 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.85, ease: KINETIC_EASE }}
                />
              </motion.g>

              {/* Subtle Animated Selection Bounding Box 2 (around "o l i o") */}
              <motion.g
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.65, ease: KINETIC_EASE }}
                style={{ transformOrigin: '662px 162px' }}
              >
                <motion.rect
                  x="556"
                  y="108"
                  width="216"
                  height="110"
                  fill="none"
                  stroke="#7C3AED"
                  strokeWidth="1.6"
                  initial={prefersReducedMotion ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.8, delay: 0.6, ease: KINETIC_EASE }}
                />
                {[
                  [553, 105],
                  [661, 105],
                  [769, 105],
                  [553, 215],
                  [661, 215],
                  [769, 215],
                ].map(([ax, ay], i) => (
                  <rect
                    key={i}
                    x={ax}
                    y={ay}
                    width="6"
                    height="6"
                    className="fill-[#F8FAFF] stroke-[#7C3AED] dark:fill-[#0B1128]"
                    strokeWidth="1.5"
                  />
                ))}
                {/* Pen Tool Nib at bottom-right anchor */}
                <motion.g
                  transform="translate(774, 218) rotate(-35)"
                  initial={prefersReducedMotion ? false : { opacity: 0, x: 10, y: 10 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.95, ease: KINETIC_EASE }}
                >
                  <path
                    d="M0 0 L8 14 L3 17 L-3 17 L-8 14 Z"
                    className="fill-[#F8FAFF] stroke-[#0B1026] dark:fill-[#0B1128] dark:stroke-white"
                    strokeWidth="1.6"
                  />
                  <circle cx="0" cy="9" r="1.6" className="fill-[#0B1026] dark:fill-white" />
                </motion.g>
              </motion.g>

              {/* WORDMARK: "p o r t a" */}
              <g className="text-[#0B1026] dark:text-slate-50">
                {/* Letter p */}
                <motion.g
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.08, ease: KINETIC_EASE }}
                >
                  <rect x="160" y="144" width="16" height="98" rx="1" fill="currentColor" />
                  <circle cx="194" cy="178" r="26" fill="none" stroke="currentColor" strokeWidth="16" />
                </motion.g>

                {/* Letter o (split ink arc + accented blue/purple top arc) */}
                <motion.g
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.14, ease: KINETIC_EASE }}
                >
                  <motion.path
                    d="M 296.43 169.11 A 26 26 0 1 1 249.48 165"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="16"
                    strokeLinecap="butt"
                    initial={prefersReducedMotion ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.7, delay: 0.2, ease: KINETIC_EASE }}
                  />
                  <motion.path
                    d="M 249.48 165 A 26 26 0 0 1 296.43 169.11"
                    fill="none"
                    stroke="#7C3AED"
                    strokeWidth="16"
                    strokeLinecap="butt"
                    initial={prefersReducedMotion ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.65, delay: 0.35, ease: KINETIC_EASE }}
                  />
                </motion.g>

                {/* Letter r */}
                <motion.path
                  d="M 326 212 L 326 174 Q 326 152 356 152"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="16"
                  strokeLinecap="butt"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2, ease: KINETIC_EASE }}
                />

                {/* Letter t */}
                <motion.g
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.26, ease: KINETIC_EASE }}
                >
                  <path
                    d="M 380 120 L 380 186 Q 380 204 402 204"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="16"
                    strokeLinecap="butt"
                  />
                  <line x1="362" y1="152" x2="402" y2="152" stroke="currentColor" strokeWidth="14" />
                </motion.g>

                {/* Letter a */}
                <motion.g
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.32, ease: KINETIC_EASE }}
                >
                  <circle cx="442" cy="178" r="26" fill="none" stroke="currentColor" strokeWidth="16" />
                  <rect x="460" y="144" width="16" height="68" rx="1" fill="currentColor" />
                </motion.g>
              </g>

              {/* WORDMARK RIGHT: "o l i o" */}
              <g className="text-[#0B1026] dark:text-slate-50">
                {/* Letter o */}
                <motion.circle
                  cx="596"
                  cy="178"
                  r="26"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="16"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.42, ease: KINETIC_EASE }}
                />
                {/* Letter l */}
                <motion.rect
                  x="640"
                  y="112"
                  width="16"
                  height="100"
                  rx="1"
                  fill="currentColor"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.48, ease: KINETIC_EASE }}
                />
                {/* Letter i */}
                <motion.g
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.52, ease: KINETIC_EASE }}
                >
                  <circle cx="676" cy="122" r="9.5" fill="currentColor" />
                  <rect x="668" y="144" width="16" height="68" rx="1" fill="currentColor" />
                </motion.g>
                {/* Letter o */}
                <motion.circle
                  cx="730"
                  cy="178"
                  r="26"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="16"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.58, ease: KINETIC_EASE }}
                />
              </g>

              {/* SWEEPING CALLIGRAPHIC "f" (Animated Draw-in + Vector Baseline Guides) */}
              <g>
                {/* Top Ascender Guide Line */}
                <motion.g
                  initial={prefersReducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.85 }}
                >
                  <line x1="528" y1="50" x2="604" y2="50" stroke="#1D4ED8" strokeWidth="1.5" />
                  <circle cx="528" cy="50" r="2.8" className="fill-[#F8FAFF] stroke-[#1D4ED8] dark:fill-[#0B1128]" strokeWidth="1.4" />
                  <circle cx="604" cy="50" r="2.8" className="fill-[#F8FAFF] stroke-[#1D4ED8] dark:fill-[#0B1128]" strokeWidth="1.4" />
                </motion.g>

                {/* Bottom Descender Guide Line */}
                <motion.g
                  initial={prefersReducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.9 }}
                >
                  <line x1="448" y1="288" x2="528" y2="288" stroke="#7C3AED" strokeWidth="1.5" />
                  <circle cx="448" cy="288" r="2.8" className="fill-[#F8FAFF] stroke-[#7C3AED] dark:fill-[#0B1128]" strokeWidth="1.4" />
                  <circle cx="528" cy="288" r="2.8" className="fill-[#F8FAFF] stroke-[#7C3AED] dark:fill-[#0B1128]" strokeWidth="1.4" />
                </motion.g>

                {/* Calligraphic "f" Main Loop & Spine */}
                <motion.path
                  d="M 516 176 C 530 112, 554 52, 570 52 C 584 52, 574 92, 548 134 C 526 170, 504 226, 488 286"
                  fill="none"
                  stroke="url(#accentSwashGrad)"
                  strokeWidth="16"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.95, delay: 0.25, ease: KINETIC_EASE }}
                />

                {/* Calligraphic "f" Crossbar & Flourish connecting into "olio" */}
                <motion.path
                  d="M 494 178 C 522 178, 554 176, 574 156"
                  fill="none"
                  stroke="url(#accentSwashGrad)"
                  strokeWidth="13"
                  strokeLinecap="round"
                  initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.55, delay: 0.72, ease: KINETIC_EASE }}
                />
              </g>

              {/* Animated Bezier S-Curve & Pen Tool Nib below left */}
              <g>
                <motion.path
                  d="M 272 268 C 312 246, 338 292, 376 278 C 398 270, 412 254, 424 238"
                  fill="none"
                  stroke="url(#accentGuideGrad)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.9, delay: 0.78, ease: KINETIC_EASE }}
                />
                <motion.circle
                  cx="272"
                  cy="268"
                  r="3.2"
                  className="fill-[#F8FAFF] stroke-[#2563EB] dark:fill-[#0B1128]"
                  strokeWidth="1.6"
                  initial={prefersReducedMotion ? false : { scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.78 }}
                />
                <motion.g
                  transform="translate(427, 234) rotate(32)"
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 1.3, ease: KINETIC_EASE }}
                >
                  <path
                    d="M0 0 L7 13 L2.5 16 L-2.5 16 L-7 13 Z"
                    className="fill-[#F8FAFF] stroke-[#0B1026] dark:fill-[#0B1128] dark:stroke-white"
                    strokeWidth="1.6"
                  />
                  <circle cx="0" cy="8.5" r="1.5" className="fill-[#0B1026] dark:fill-white" />
                </motion.g>
              </g>
            </svg>
          </div>

          {/* Poster Bottom Signature Lockup */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55, ease: KINETIC_EASE }}
            className="relative z-20 mx-auto flex max-w-2xl flex-col items-center justify-center gap-4 border-t border-indigo-950/10 pt-5 dark:border-indigo-500/20 sm:flex-row sm:gap-7"
          >
            <div className="text-center sm:text-right">
              <p className="font-display text-xs font-extrabold tracking-wide text-[#0B1026] dark:text-white sm:text-sm">
                Diseñador Gráfico
              </p>
              <p className="font-mono text-[11px] text-slate-600 dark:text-slate-400">
                Motion &amp; Gran Formato
              </p>
            </div>

            {/* Signature Palette Swatches (Blue · Indigo · Purple) */}
            <div className="flex items-center gap-2.5" aria-label="Paleta cromática: azules y morado">
              <span className="h-3.5 w-3.5 rounded-full bg-[#1D4ED8] shadow-xs" />
              <span className="h-3.5 w-3.5 rounded-full bg-[#4F46E5] shadow-xs" />
              <span className="h-3.5 w-3.5 rounded-full bg-[#7C3AED] shadow-xs" />
            </div>

            <div className="text-center sm:text-left">
              <p className="font-display text-xs font-extrabold tracking-wide text-[#0B1026] dark:text-white sm:text-sm">
                Alexander López
              </p>
              <p className="font-mono text-[11px] text-slate-600 tabular-nums dark:text-slate-400">
                TSU · Portafolio 2026
              </p>
            </div>
          </motion.div>
          </motion.div>
        </div>

        {/* Value Proposition + Primary CTAs directly below Animated Cover */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: KINETIC_EASE }}
          className="mt-7 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center"
        >
          <p className="max-w-2xl text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
            Combino el dibujo a mano alzada, la vectorización precisa y la estética risográfica con producción en{' '}
            <span className="font-semibold text-[#7C3AED] dark:text-purple-300">
              plotter, sublimación y gigantografía
            </span>{' '}
            junto a piezas animadas en{' '}
            <span className="font-semibold text-[#1D4ED8] dark:text-blue-300">After Effects</span>.
          </p>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <motion.button
              type="button"
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onNavigate('proyectos')}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#1D4ED8] to-[#7C3AED] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-950/20 transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-blue-600"
            >
              <span>Explorar proyectos</span>
              <ArrowRight className="h-4 w-4" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onNavigate('servicios')}
              className="inline-flex items-center gap-2 rounded-xl border border-indigo-950/15 bg-[#F8FAFF] px-5 py-3 text-sm font-semibold text-[#0B1026] transition-colors hover:border-[#7C3AED]/60 hover:text-[#7C3AED] focus-visible:outline-2 focus-visible:outline-purple-600 dark:border-indigo-500/30 dark:bg-[#0B1128] dark:text-slate-200 dark:hover:border-purple-400 dark:hover:text-white"
            >
              <Play className="h-3.5 w-3.5 text-[#7C3AED] dark:text-purple-400" />
              <span>Ver servicios</span>
            </motion.button>

            <motion.a
              href="./assets/aistudio/Alexander_L_pez__2__eed9469c.pdf"
              download="CV_Alexander_Lopez.pdf"
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-xl border border-indigo-950/15 bg-transparent px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8] dark:border-indigo-500/25 dark:text-slate-300 dark:hover:border-blue-400 dark:hover:text-white"
            >
              <Download className="h-4 w-4" />
              <span>CV</span>
            </motion.a>
          </div>
        </motion.div>

        {/* Full-Width 4-Column Metric Strip */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.5, ease: KINETIC_EASE }}
          className="mt-8 grid grid-cols-2 divide-y divide-indigo-950/10 border-y border-indigo-950/12 bg-[#F8FAFF]/80 backdrop-blur-sm dark:divide-indigo-500/20 dark:border-indigo-500/20 dark:bg-[#0B1128]/75 sm:grid-cols-4 sm:divide-x sm:divide-y-0"
        >
          {HERO_METRICS.map((metric, idx) => (
            <div key={metric.label} className="px-5 py-5 sm:px-6">
              <p
                className={`font-display text-2xl font-bold tracking-tight tabular-nums sm:text-3xl ${
                  idx === 3
                    ? 'text-[#7C3AED] dark:text-purple-400'
                    : idx % 2 === 0
                      ? 'text-[#0B1026] dark:text-white'
                      : 'text-[#1D4ED8] dark:text-blue-400'
                }`}
              >
                {metric.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-[#0B1026] dark:text-slate-200">{metric.label}</p>
              <p className="mt-0.5 font-mono text-xs text-slate-600 dark:text-slate-400">{metric.detail}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Subtle Animated Kinetic Marquee Ribbon */}
      <div className="mt-10 overflow-hidden border-b border-indigo-950/10 bg-[#F8FAFF]/80 py-3 dark:border-indigo-500/20 dark:bg-[#070B1E]/85">
        <motion.div
          animate={prefersReducedMotion ? undefined : { x: ['0%', '-50%'] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          className="flex w-max items-center gap-8 whitespace-nowrap font-mono text-xs font-medium tracking-wide text-slate-700 dark:text-slate-300"
        >
          {[0, 1].map((loopIdx) => (
            <div key={loopIdx} className="flex items-center gap-8">
              <span>Portafolio 2026</span>
              <span className="text-[#1D4ED8] dark:text-blue-400">·</span>
              <span>Identidades Visuales &amp; Branding</span>
              <span className="text-[#7C3AED] dark:text-purple-400">·</span>
              <span>Gigantografía, Rótulos &amp; Plotter</span>
              <span className="text-[#4F46E5] dark:text-indigo-400">·</span>
              <span>After Effects, Premiere &amp; CapCut</span>
              <span className="text-[#1D4ED8] dark:text-blue-400">·</span>
              <span>Sublimación, Vinilos &amp; Stickers</span>
              <span className="text-[#7C3AED] dark:text-purple-400">·</span>
              <span>Dibujo a Mano Alzada &amp; Figma</span>
              <span className="text-[#4F46E5] dark:text-indigo-400">·</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
