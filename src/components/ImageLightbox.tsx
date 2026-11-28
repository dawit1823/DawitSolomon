import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, Images, X } from 'lucide-react';

interface ImageLightboxProps {
  isOpen: boolean;
  src: string;
  alt: string;
  caption?: string;
  counter?: string;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

export default function ImageLightbox({
  isOpen,
  src,
  alt,
  caption,
  counter,
  onClose,
  onPrev,
  onNext,
}: ImageLightboxProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    setImgFailed(false);
  }, [src, isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopImmediatePropagation();
        onClose();
      } else if (event.key === 'ArrowRight' && onNext) {
        event.stopImmediatePropagation();
        onNext();
      } else if (event.key === 'ArrowLeft' && onPrev) {
        event.stopImmediatePropagation();
        onPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [isOpen, onClose, onNext, onPrev]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="image-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={caption || alt || 'Full-size screenshot viewer'}
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[60] flex flex-col justify-between bg-canvas/85 backdrop-blur-md p-4 sm:p-6"
          onClick={onClose}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between gap-4 text-text max-w-6xl w-full mx-auto shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0 flex items-center gap-3 text-xs sm:text-sm">
              {counter && (
                <span className="font-mono font-semibold text-primary-hover tabular-nums shrink-0">
                  {counter}
                </span>
              )}
              {caption && <p className="text-text-muted truncate">{caption}</p>}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close full-size image"
              className="inline-flex items-center justify-center w-11 h-11 rounded-xl text-text-muted hover:text-text hover:bg-surface-2 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Centered Full-Size Image */}
          <div className="flex-1 min-h-0 flex items-center justify-center py-4">
            {!imgFailed ? (
              <motion.img
                key={src}
                src={src}
                alt={alt}
                referrerPolicy="no-referrer"
                initial={prefersReduced ? false : { opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0, scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                onError={() => setImgFailed(true)}
                onClick={(e) => e.stopPropagation()}
                className="max-w-full max-h-[82dvh] w-auto h-auto object-contain rounded-xl shadow-2xl border border-border-strong"
              />
            ) : (
              <div
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md rounded-2xl border border-border-strong bg-surface p-8 text-center text-text"
              >
                <Images className="w-8 h-8 text-text-muted mx-auto mb-2" />
                <p className="text-sm font-medium">{caption || alt}</p>
              </div>
            )}
          </div>

          {/* Bottom Controls (only when Next/Prev available) */}
          <div
            className="flex items-center justify-center gap-3 max-w-6xl w-full mx-auto shrink-0 min-h-[40px]"
            onClick={(e) => e.stopPropagation()}
          >
            {onPrev && onNext && (
              <>
                <button
                  type="button"
                  onClick={onPrev}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-text bg-surface hover:border-primary/45 hover:text-primary-hover border border-border-strong rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-on-primary bg-brand-cta hover:brightness-110 rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
