/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ArrowUp, Moon, Sun } from 'lucide-react';
import { DynamicBackground } from './components/DynamicBackground';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { WhoIAmSection } from './components/WhoIAmSection';
import { EducationSkillsSection } from './components/EducationSkillsSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactSection } from './components/ContactSection';
import { PaymentMethodsSection } from './components/PaymentMethodsSection';
import { DetailModal, ModalPayload } from './components/DetailModal';
import { Toast } from './components/Toast';
import { PaymentMethod, ProjectItem } from './data/portfolioData';

type ThemeMode = 'light' | 'dark';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'light';
    try {
      return window.localStorage.getItem('portfolio-theme') === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });
  const [modalData, setModalData] = useState<ModalPayload | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [preselectedService, setPreselectedService] = useState('');
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 460);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 2400);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const handleCopy = useCallback(
    async (text: string) => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
        } else {
          const textarea = document.createElement('textarea');
          textarea.value = text;
          textarea.style.position = 'fixed';
          textarea.style.opacity = '0';
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand('copy');
          document.body.removeChild(textarea);
        }
        showToast('Datos copiados al portapapeles');
      } catch {
        showToast('No se pudo copiar automáticamente');
      }
    },
    [showToast]
  );

  const scrollToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    const offset = 72;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  }, []);

  const handleSelectService = useCallback(
    (formOption: string) => {
      setPreselectedService(formOption);
      scrollToSection('contacto');
    },
    [scrollToSection]
  );

  const handleSelectProject = useCallback((project: ProjectItem) => {
    setModalData({
      badge: project.badge,
      title: project.title,
      description: project.fullDescription,
      specs: project.specs,
      showQr: false,
      gallery: project.gallery,
      video: project.video,
      externalUrl: project.externalUrl,
      embedUrl: project.embedUrl,
    });
  }, []);

  const handleOpenQr = useCallback((method: PaymentMethod) => {
    setModalData({
      badge: 'Método de Pago Verificado',
      title: method.title,
      description:
        'Verifica los datos antes de realizar tu transferencia y envía el comprobante por WhatsApp o correo electrónico.',
      specs: method.qrDetail,
      showQr: true,
      copyPayload: method.copyText,
    });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#EEF2FF] text-[#0B1026] transition-colors duration-300 dark:bg-[#050816] dark:text-slate-100">
        <DynamicBackground theme={theme} />

        <div className="relative z-10 flex min-h-screen flex-col">
          <Navbar onNavigate={scrollToSection} />

          <main className="flex-1">
            {/* 1. Portada (Portafolio 2026) */}
            <HeroSection onNavigate={scrollToSection} />

            {/* 2. Who I Am? */}
            <WhoIAmSection />

            {/* 3. Estudios y Habilidades */}
            <EducationSkillsSection />

            {/* 4. Servicios */}
            <ServicesSection onSelectService={handleSelectService} />

            {/* 5. Proyectos Destacados */}
            <ProjectsSection onSelectProject={handleSelectProject} />

            {/* 6. Contacto */}
            <ContactSection preselectedService={preselectedService} onCopy={handleCopy} />

            {/* 7. Métodos de Pago */}
            <PaymentMethodsSection
              onCopy={handleCopy}
              onOpenQr={handleOpenQr}
              onNavigateContact={() => scrollToSection('contacto')}
            />
          </main>

          <motion.footer
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-indigo-950/12 bg-[#E3EAFC]/85 py-8 text-xs text-slate-700 transition-colors duration-300 dark:border-indigo-500/20 dark:bg-[#040712]/90 dark:text-slate-300"
          >
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
              <p>© 2026 Alexander López · TSU Diseño Gráfico, Motion Graphics &amp; Gran Formato.</p>
              <p className="font-mono text-[11px] text-slate-600 dark:text-slate-400">
                Tamare, Urb. Andrés Bello · Zulia, Venezuela
              </p>
            </div>
          </motion.footer>
        </div>

        {/* Floating Theme Switcher Button (Light / Dark) */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.94 }}
          onClick={toggleTheme}
          aria-label={theme === 'light' ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro'}
          aria-pressed={theme === 'dark'}
          className="fixed bottom-6 left-6 z-40 inline-flex h-11 items-center gap-2 rounded-xl border border-indigo-950/15 bg-[#F8FAFF]/95 px-3.5 text-xs font-semibold text-[#0B1026] shadow-lg shadow-indigo-950/10 backdrop-blur-md transition-colors hover:border-[#7C3AED] hover:text-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-blue-600 dark:border-indigo-500/30 dark:bg-[#0B1128]/95 dark:text-white dark:hover:border-purple-400 dark:hover:text-blue-400"
        >
          {theme === 'light' ? (
            <>
              <Moon className="h-4 w-4 text-[#7C3AED]" />
              <span>Oscuro</span>
            </>
          ) : (
            <>
              <Sun className="h-4 w-4 text-blue-300" />
              <span>Claro</span>
            </>
          )}
        </motion.button>

        {/* Back to Top Button */}
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 16, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 380, damping: 28 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Volver arriba"
              className="fixed right-6 bottom-6 z-40 flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-950/15 bg-[#F8FAFF]/95 text-[#0B1026] shadow-lg shadow-indigo-950/10 backdrop-blur-md transition-colors hover:border-[#7C3AED] hover:bg-gradient-to-r hover:from-[#1D4ED8] hover:to-[#7C3AED] hover:text-white dark:border-indigo-500/30 dark:bg-[#0B1128]/95 dark:text-white"
            >
              <ArrowUp className="h-4 w-4" />
            </motion.button>
          )}
        </AnimatePresence>

        <DetailModal data={modalData} onClose={() => setModalData(null)} onCopy={handleCopy} />
        <Toast message={toastMessage} />
      </div>
    </MotionConfig>
  );
}
