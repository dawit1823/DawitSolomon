import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, Images, Maximize2, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import ImageLightbox from './ImageLightbox';
import Magnetic from './ui/Magnetic';

interface SnapshotModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function SnapshotModal({ project, onClose }: SnapshotModalProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [failedSlides, setFailedSlides] = useState<Record<number, boolean>>({});
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  const slides = project?.snapshots ?? [];

  useEffect(() => {
    setCurrentIndex(0);
    setFailedSlides({});
    setLightboxOpen(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project || slides.length === 0) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        setCurrentIndex((prev) => (prev + 1) % slides.length);
      } else if (event.key === 'ArrowLeft') {
        setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, slides.length, onClose]);

  const isOpen = Boolean(project && slides.length > 0);
  const activeSlide = slides[currentIndex] || slides[0];
  const isSlideFailed = Boolean(failedSlides[currentIndex]);

  const handleNext = () => {
    if (slides.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    if (slides.length === 0) return;
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <AnimatePresence>
      {isOpen && project && activeSlide && (
        <motion.div
          key="snapshot-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="snapshot-modal-title"
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-canvas/80 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            key={project.id}
            initial={prefersReduced ? false : { opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="w-full max-w-4xl max-h-[92dvh] flex flex-col bg-surface/95 backdrop-blur-xl border border-border-strong rounded-3xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="shrink-0 flex items-center justify-between gap-4 px-5 sm:px-6 py-3.5 border-b border-border bg-surface/90 backdrop-blur-md">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs text-text-subtle">
                  <span className="font-mono font-semibold text-primary-hover tabular-nums">
                    {currentIndex + 1} / {slides.length}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{project.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{project.date}</span>
                </div>
                <h2
                  id="snapshot-modal-title"
                  className="font-display text-base sm:text-xl font-bold tracking-tight text-text truncate mt-0.5"
                >
                  {project.title} — Snapshots
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close snapshot slideshow"
                className="inline-flex items-center justify-center w-11 h-11 -mr-2 rounded-xl text-text-muted hover:text-text hover:bg-surface-2 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Slide Stage */}
            <div className="flex-1 min-h-0 flex flex-col justify-between p-4 sm:p-5 bg-canvas/60 overflow-y-auto">
              <button
                type="button"
                onClick={() => !isSlideFailed && setLightboxOpen(true)}
                aria-label={`Open full-size image: ${activeSlide.caption}`}
                className="group w-full h-[clamp(210px,50dvh,480px)] rounded-2xl overflow-hidden border border-border bg-surface-2 relative flex items-center justify-center cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                style={activeSlide.bg ? { backgroundColor: activeSlide.bg } : undefined}
              >
                {!isSlideFailed ? (
                  <>
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activeSlide.src}
                        src={activeSlide.src}
                        alt={activeSlide.caption}
                        referrerPolicy="no-referrer"
                        initial={prefersReduced ? false : { opacity: 0, scale: 0.985 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={prefersReduced ? undefined : { opacity: 0, scale: 0.985 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        onError={() =>
                          setFailedSlides((prev) => ({
                            ...prev,
                            [currentIndex]: true,
                          }))
                        }
                        className="w-full h-full object-contain"
                      />
                    </AnimatePresence>
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-canvas/85 backdrop-blur-md border border-border-strong text-text text-xs font-medium opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity pointer-events-none">
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>Open image</span>
                    </span>
                  </>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-surface-2">
                    <Images className="w-8 h-8 text-text-muted mb-2" />
                    <p className="font-display text-base font-semibold text-text">
                      {project.title}
                    </p>
                    <p className="text-xs text-text-muted mt-1">
                      {activeSlide.caption}
                    </p>
                  </div>
                )}
              </button>

              {/* Caption + Next / Previous Controls */}
              <div className="mt-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
                <p className="text-sm font-medium text-text">
                  {activeSlide.caption}
                </p>

                <div className="flex items-center gap-2 shrink-0">
                  <Magnetic strength={0.14}>
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-text bg-surface border border-border-strong hover:border-primary/45 hover:text-primary-hover rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Previous</span>
                    </button>
                  </Magnetic>

                  <Magnetic strength={0.14}>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-on-primary bg-brand-cta hover:brightness-110 rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span>Next</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </Magnetic>
                </div>
              </div>

              {/* Thumbnail Strip */}
              <div
                className={`mt-3.5 pt-3.5 border-t border-border grid gap-2.5 shrink-0 ${
                  slides.length >= 5 ? 'grid-cols-5' : 'grid-cols-4'
                }`}
              >
                {slides.map((slide, idx) => {
                  const isActive = idx === currentIndex;
                  const isThumbFailed = Boolean(failedSlides[idx]);
                  return (
                    <button
                      key={slide.src}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      aria-label={`View snapshot ${idx + 1} of ${slides.length}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={`group text-left rounded-xl overflow-hidden border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                        isActive
                          ? 'border-primary ring-2 ring-ring/30'
                          : 'border-border hover:border-border-strong opacity-75 hover:opacity-100'
                      }`}
                    >
                      <div
                        className="h-14 sm:h-16 w-full overflow-hidden bg-surface-2"
                        style={slide.bg ? { backgroundColor: slide.bg } : undefined}
                      >
                        {!isThumbFailed ? (
                          <img
                            src={slide.src}
                            alt={`Thumbnail ${idx + 1}: ${slide.caption}`}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedSlides((prev) => ({
                                ...prev,
                                [idx]: true,
                              }))
                            }
                            className="w-full h-full object-contain"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-surface-2 font-mono text-xs text-text-muted">
                            0{idx + 1}
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>

          <ImageLightbox
            isOpen={lightboxOpen}
            src={activeSlide.src}
            alt={activeSlide.caption}
            caption={activeSlide.caption}
            counter={`${currentIndex + 1} / ${slides.length}`}
            onClose={() => setLightboxOpen(false)}
            onPrev={handlePrev}
            onNext={handleNext}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
