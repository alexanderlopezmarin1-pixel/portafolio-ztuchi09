import { useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'who-i-am', label: 'Who I Am?' },
  { id: 'estudios-habilidades', label: 'Estudios' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'metodos-pago', label: 'Pagos' },
];

export function Navbar({ onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.001,
  });

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-indigo-950/10 bg-[#EEF2FF]/85 backdrop-blur-xl transition-colors duration-300 dark:border-indigo-500/20 dark:bg-[#050816]/85">
      {/* Top scroll progress hairline driven by Framer Motion spring */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="pointer-events-none absolute top-0 right-0 left-0 h-[2.5px] origin-left bg-gradient-to-r from-[#1D4ED8] via-[#4F46E5] to-[#7C3AED]"
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand wordmark */}
        <a
          href="#portada"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('portada');
          }}
          className="font-display text-lg font-bold tracking-tight text-[#0B1026] whitespace-nowrap shrink-0 transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-blue-600 dark:text-white"
        >
          Alexander López
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegación principal">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.id);
              }}
              className="group relative py-1 text-sm font-medium text-slate-700 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-blue-600 dark:text-slate-300 dark:hover:text-white"
            >
              <span>{item.label}</span>
              <span className="absolute right-0 bottom-0 left-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#1D4ED8] to-[#7C3AED] transition-transform duration-200 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary CTA action + Mobile trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => handleLinkClick('contacto')}
            className="hidden rounded-lg bg-gradient-to-r from-[#1D4ED8] to-[#7C3AED] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 shadow-sm transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-blue-600 sm:inline-flex"
          >
            Contactar
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-indigo-950/15 bg-[#F8FAFF] text-[#0B1026] transition-colors hover:border-[#7C3AED]/50 dark:border-indigo-500/25 dark:bg-[#0B1128] dark:text-white lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-indigo-950/10 bg-[#F8FAFF]/95 dark:border-indigo-500/20 dark:bg-[#0B1128]/95 lg:hidden"
            aria-label="Navegación móvil"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className="rounded-lg px-3 py-3 text-sm font-medium text-slate-800 transition-colors hover:bg-indigo-500/8 hover:text-[#1D4ED8] dark:text-slate-200 dark:hover:bg-indigo-500/15 dark:hover:text-white"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => handleLinkClick('contacto')}
                className="mt-2 w-full rounded-lg bg-gradient-to-r from-[#1D4ED8] to-[#7C3AED] px-4 py-3 text-center text-sm font-semibold text-white"
              >
                Contactar
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
