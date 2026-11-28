import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Check, Layers, Maximize2, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import ImageLightbox from './ImageLightbox';
import Magnetic from './ui/Magnetic';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const CATEGORY_BADGE_STYLES: Record<ProjectItem['category'], string> = {
  web: 'bg-primary-soft text-primary-hover',
  mobile: 'bg-accent-soft text-accent',
  automation: 'bg-success-soft text-success',
  'games-security': 'bg-warm-soft text-warm',
};

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    setImgFailed(false);
    setLightboxOpen(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-canvas/80 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            key={project.id}
            initial={prefersReduced ? false : { opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-surface/95 backdrop-blur-xl border border-border-strong rounded-3xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-surface/90 backdrop-blur-md border-b border-border">
              <div className="flex flex-wrap items-center gap-2 text-xs text-text-subtle min-w-0">
                <span className="font-mono tabular-nums font-medium text-text">
                  {project.date}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${CATEGORY_BADGE_STYLES[project.category]}`}
                >
                  {project.categoryLabel}
                </span>
                <span className="truncate">{project.role}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex items-center justify-center w-11 h-11 -mr-2 rounded-xl text-text-muted hover:text-text hover:bg-surface-2 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              >
                {project.image && !imgFailed ? (
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label={`Open full-size image for ${project.title}`}
                    className="group relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border bg-surface-2 block cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    style={project.imageBg ? { backgroundColor: project.imageBg } : undefined}
                  >
                    <img
                      src={project.image}
                      alt={project.imageAlt || project.title}
                      referrerPolicy="no-referrer"
                      onError={() => setImgFailed(true)}
                      className={`w-full h-full transition-transform duration-500 group-hover:scale-[1.02] ${
                        project.imageFit === 'contain' ? 'object-contain py-3' : 'object-cover'
                      }`}
                    />
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-canvas/85 backdrop-blur-md border border-border-strong text-text text-xs font-medium opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity pointer-events-none">
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>Open image</span>
                    </span>
                  </button>
                ) : (
                  <div
                    className={`aspect-[16/7] w-full rounded-2xl border border-border p-6 flex flex-col justify-center items-start ${project.accentTint}`}
                  >
                    <Layers className="w-6 h-6 text-primary-hover mb-3" />
                    <p className="font-display text-xl font-bold text-text">
                      {project.title}
                    </p>
                    <p className="text-sm text-text-muted mt-1">
                      {project.subtitle}
                    </p>
                  </div>
                )}
              </motion.div>

              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-3"
              >
                <h2
                  id="project-modal-title"
                  className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-text"
                >
                  {project.title}
                </h2>
                <p className="text-base text-text-muted leading-relaxed">
                  {project.summary}
                </p>
              </motion.div>

              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="p-5 rounded-2xl bg-surface-2/80 border border-border space-y-1.5"
              >
                <p className="font-mono text-xs font-semibold text-primary-hover">
                  Commercial &amp; Engineering Insight
                </p>
                <p className="text-sm text-text leading-relaxed">
                  {project.commercialInsight}
                </p>
              </motion.div>

              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-3"
              >
                <h3 className="font-display text-base font-semibold text-text">
                  Core Capabilities
                </h3>
                <ul className="space-y-2.5">
                  {project.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-3 text-sm text-text-muted"
                    >
                      <Check className="w-4 h-4 text-success mt-0.5 shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="pt-5 border-t border-border flex flex-wrap items-center justify-between gap-4"
              >
                <div className="text-xs font-mono text-text-subtle">
                  Stack:{' '}
                  <span className="text-text">
                    {project.stack.join(' · ')}
                  </span>
                </div>

                {project.externalUrl && (
                  <Magnetic strength={0.18}>
                    <a
                      href={project.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-on-primary bg-brand-cta hover:brightness-110 rounded-xl transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span>{project.externalLabel || 'Open Live Site'}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </Magnetic>
                )}
              </motion.div>
            </div>
          </motion.div>

          {project.image && (
            <ImageLightbox
              isOpen={lightboxOpen}
              src={project.image}
              alt={project.imageAlt || project.title}
              caption={project.title}
              onClose={() => setLightboxOpen(false)}
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
