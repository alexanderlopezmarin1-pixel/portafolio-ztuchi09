import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Copy, ExternalLink, X } from 'lucide-react';

export interface ModalPayload {
  badge: string;
  title: string;
  description: string;
  specs: string;
  showQr?: boolean;
  copyPayload?: string;
  gallery?: { src: string; alt: string; caption: string }[];
  video?: { src: string; caption: string };
  externalUrl?: string;
  embedUrl?: string;
}

interface DetailModalProps {
  data: ModalPayload | null;
  onClose: () => void;
  onCopy: (text: string) => void;
}

export function DetailModal({ data, onClose, onCopy }: DetailModalProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const galleryLength = data?.gallery?.length ?? 0;

  useEffect(() => {
    setActiveSlide(0);
  }, [data]);

  useEffect(() => {
    if (galleryLength <= 2) return;
    thumbRefs.current[activeSlide]?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  }, [activeSlide, galleryLength]);

  useEffect(() => {
    if (!data) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (galleryLength > 2) {
        if (e.key === 'ArrowRight') {
          setActiveSlide((prev) => (prev + 1) % galleryLength);
        } else if (e.key === 'ArrowLeft') {
          setActiveSlide((prev) => (prev - 1 + galleryLength) % galleryLength);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [data, galleryLength, onClose]);

  return (
    <AnimatePresence>
      {data && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1026]/65 p-4 backdrop-blur-md dark:bg-[#030510]/80"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className={`relative max-h-[90vh] w-full overflow-y-auto ${
              galleryLength > 2 || data.embedUrl ? 'max-w-3xl' : galleryLength > 0 ? 'max-w-2xl' : 'max-w-lg'
            } rounded-2xl border border-indigo-950/15 bg-[#F8FAFF] p-6 shadow-2xl shadow-indigo-950/25 dark:border-indigo-500/30 dark:bg-[#0B1128] dark:shadow-black/60 sm:p-8`}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar ventana"
              className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-950/15 bg-[#EEF2FF] text-slate-700 transition-colors hover:border-[#7C3AED] hover:text-[#0B1026] focus-visible:outline-2 focus-visible:outline-blue-600 dark:border-indigo-500/25 dark:bg-[#050816] dark:text-slate-300 dark:hover:border-purple-500 dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="font-mono text-xs font-semibold text-[#1D4ED8] dark:text-blue-400">{data.badge}</p>
            <h3 id="modal-title" className="mt-2 pr-10 text-2xl font-bold tracking-tight text-[#0B1026] dark:text-white">
              {data.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{data.description}</p>

            {data.gallery && data.gallery.length > 0 && data.gallery.length <= 2 && (
              <div
                className={`mt-5 grid gap-3 ${
                  data.gallery.length === 1 ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'
                }`}
              >
                {data.gallery.map((item) => (
                  <figure
                    key={item.src}
                    className="overflow-hidden rounded-xl border border-indigo-950/12 bg-white p-2 shadow-sm dark:border-indigo-500/25 dark:bg-[#050816]"
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      className={`${
                        data.gallery && data.gallery.length === 1 ? 'h-56' : 'h-44'
                      } w-full rounded-lg object-contain`}
                    />
                    <figcaption className="mt-1.5 text-center font-mono text-[11px] font-medium text-slate-700 dark:text-slate-300">
                      {item.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}

            {data.gallery && data.gallery.length > 2 && (
              <div className="mt-5 space-y-3">
                {/* Main Slide Stage */}
                <div className="relative overflow-hidden rounded-xl border border-indigo-950/12 bg-white p-2 shadow-sm dark:border-indigo-500/25 dark:bg-[#050816]">
                  <div className="relative flex aspect-[4/3] max-h-[380px] w-full items-center justify-center overflow-hidden rounded-lg bg-[#F8FAFF] dark:bg-[#080E24]">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={data.gallery[activeSlide].src}
                        src={data.gallery[activeSlide].src}
                        alt={data.gallery[activeSlide].alt}
                        initial={{ opacity: 0, scale: 0.985 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.985 }}
                        transition={{ duration: 0.2 }}
                        className="h-full w-full object-contain"
                      />
                    </AnimatePresence>

                    <button
                      type="button"
                      onClick={() =>
                        setActiveSlide((prev) => (prev - 1 + data.gallery!.length) % data.gallery!.length)
                      }
                      aria-label="Lámina anterior"
                      className="absolute top-1/2 left-2.5 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg border border-indigo-950/15 bg-white/90 text-[#0B1026] shadow-md backdrop-blur-sm transition-colors hover:border-[#7C3AED] hover:text-[#1D4ED8] dark:border-indigo-500/30 dark:bg-[#0B1128]/90 dark:text-white dark:hover:border-purple-400 dark:hover:text-blue-400"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveSlide((prev) => (prev + 1) % data.gallery!.length)}
                      aria-label="Siguiente lámina"
                      className="absolute top-1/2 right-2.5 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg border border-indigo-950/15 bg-white/90 text-[#0B1026] shadow-md backdrop-blur-sm transition-colors hover:border-[#7C3AED] hover:text-[#1D4ED8] dark:border-indigo-500/30 dark:bg-[#0B1128]/90 dark:text-white dark:hover:border-purple-400 dark:hover:text-blue-400"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-2 flex items-center justify-between px-2 pb-1 font-mono text-[11px] font-medium text-slate-700 dark:text-slate-300">
                    <span>{data.gallery[activeSlide].caption}</span>
                    <span className="font-semibold text-[#1D4ED8] tabular-nums dark:text-blue-400">
                      {String(activeSlide + 1).padStart(2, '0')} / {String(data.gallery.length).padStart(2, '0')}
                    </span>
                  </div>
                </div>

                {/* Scrollable Thumbnail Strip */}
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {data.gallery.map((item, idx) => {
                    const isSelected = idx === activeSlide;
                    return (
                      <button
                        key={item.src}
                        ref={(el) => {
                          thumbRefs.current[idx] = el;
                        }}
                        type="button"
                        onClick={() => setActiveSlide(idx)}
                        aria-label={`Ver ${item.caption}`}
                        className={`shrink-0 overflow-hidden rounded-lg border-2 bg-white p-1 transition-all dark:bg-[#050816] ${
                          isSelected
                            ? 'border-[#7C3AED] shadow-sm shadow-purple-500/20 dark:border-purple-400'
                            : 'border-indigo-950/10 opacity-70 hover:opacity-100 dark:border-indigo-500/25'
                        }`}
                      >
                        <img
                          src={item.src}
                          alt={item.alt}
                          className="h-12 w-16 rounded object-contain"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {data.showQr && (
              <div className="mt-5 flex flex-col items-center rounded-xl border border-indigo-950/12 bg-white p-5 text-[#0B1026] dark:border-indigo-500/25 dark:bg-[#050816] dark:text-slate-200">
                <div className="rounded-lg bg-white p-2">
                  <svg className="h-36 w-36" viewBox="0 0 100 100" fill="none" aria-label="Código QR referencial">
                    <rect width="100" height="100" fill="#ffffff" />
                    <rect x="8" y="8" width="26" height="26" stroke="#0B1026" strokeWidth="5" />
                    <rect x="15" y="15" width="12" height="12" fill="#1D4ED8" />
                    <rect x="66" y="8" width="26" height="26" stroke="#0B1026" strokeWidth="5" />
                    <rect x="73" y="15" width="12" height="12" fill="#7C3AED" />
                    <rect x="8" y="66" width="26" height="26" stroke="#0B1026" strokeWidth="5" />
                    <rect x="15" y="73" width="12" height="12" fill="#4F46E5" />
                    <path
                      d="M44 12h12v12H44zM44 36h12v24H44zM12 44h24v12H12zM66 46h24v12H66zM46 72h20v20H46zM74 72h18v18H74z"
                      fill="#0B1026"
                    />
                  </svg>
                </div>
                <span className="mt-2 font-mono text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                  Escanea o copia los datos directos
                </span>
              </div>
            )}

            {data.video && (
              <figure className="mt-5 flex flex-col items-center rounded-xl border border-indigo-950/12 bg-white p-3 shadow-sm dark:border-indigo-500/25 dark:bg-[#050816]">
                <div className="w-full max-w-[260px] overflow-hidden rounded-xl border border-indigo-950/15 bg-black shadow-md dark:border-indigo-500/25">
                  <video
                    src={data.video.src}
                    controls
                    playsInline
                    preload="metadata"
                    className="aspect-[9/16] max-h-[420px] w-full object-contain"
                  />
                </div>
                <figcaption className="mt-2.5 text-center font-mono text-[11px] font-medium text-slate-700 dark:text-slate-300">
                  {data.video.caption}
                </figcaption>
              </figure>
            )}

            {data.embedUrl && (
              <div className="mt-5 overflow-hidden rounded-xl border border-indigo-950/12 bg-white p-2 shadow-sm dark:border-indigo-500/25 dark:bg-[#050816]">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#EEF2FF] dark:bg-[#080E24]">
                  <iframe
                    src={data.embedUrl}
                    title={`Prototipo interactivo — ${data.title}`}
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                </div>
              </div>
            )}

            <div className="mt-5 border-t border-indigo-950/10 pt-4 font-mono text-xs leading-relaxed text-slate-700 tabular-nums dark:border-indigo-500/20 dark:text-slate-300">
              {data.specs}
            </div>

            {data.externalUrl && (
              <div className="mt-5 flex justify-end">
                <a
                  href={data.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#1D4ED8] to-[#7C3AED] px-4 py-2.5 text-xs font-semibold text-white shadow-md transition-opacity hover:opacity-95"
                >
                  <span>Abrir prototipo en Figma</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            )}

            {data.copyPayload && (
              <div className="mt-6 flex justify-end">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onCopy(data.copyPayload!)}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#1D4ED8] to-[#7C3AED] px-4 py-2.5 text-xs font-semibold text-white shadow-md transition-opacity hover:opacity-95"
                >
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copiar datos de pago</span>
                </motion.button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
