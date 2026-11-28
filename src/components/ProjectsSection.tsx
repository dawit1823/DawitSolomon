import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  Building2,
  Gamepad2,
  GraduationCap,
  Images,
  ShieldCheck,
} from 'lucide-react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolioData';
import Magnetic from './ui/Magnetic';
import Reveal from './ui/Reveal';
import SpotlightCard from './ui/SpotlightCard';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onOpenSnapshots: (project: ProjectItem) => void;
}

const FILTER_OPTIONS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'web', label: 'Web & SaaS' },
  { id: 'mobile', label: 'Mobile Apps' },
  { id: 'automation', label: 'AI Automation' },
  { id: 'games-security', label: 'Games & Security' },
];

const CATEGORY_BADGE_STYLES: Record<ProjectItem['category'], string> = {
  web: 'bg-primary-soft text-primary-hover',
  mobile: 'bg-accent-soft text-accent',
  automation: 'bg-success-soft text-success',
  'games-security': 'bg-warm-soft text-warm',
};

function ProjectVisualPreview({ project }: { project: ProjectItem }) {
  const [imgError, setImgError] = useState(false);

  if (project.image && !imgError) {
    const isContain = project.imageFit === 'contain';
    return (
      <div
        className="aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-surface-2"
        style={project.imageBg ? { backgroundColor: project.imageBg } : undefined}
      >
        <img
          src={project.image}
          alt={project.imageAlt || project.title}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={`w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/spotlight:scale-[1.04] ${
            isContain ? 'object-contain py-2' : 'object-cover'
          }`}
        />
      </div>
    );
  }

  return (
    <div
      className={`aspect-[16/10] w-full rounded-2xl border border-border p-6 flex flex-col justify-between transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/spotlight:scale-[1.01] ${project.accentTint}`}
    >
      <div className="flex items-center justify-between text-xs font-mono text-text-muted">
        <span>{project.date}</span>
        <span>{project.categoryLabel}</span>
      </div>

      {project.id === 'company-monitor' && (
        <div className="grid grid-cols-3 gap-2.5 my-2">
          <div className="bg-surface rounded-lg p-3 border border-border">
            <p className="text-[11px] text-text-subtle">Rent Ledger</p>
            <p className="font-mono text-sm font-semibold text-text tabular-nums mt-0.5">
              Units Synced
            </p>
          </div>
          <div className="bg-surface rounded-lg p-3 border border-border">
            <p className="text-[11px] text-text-subtle">Workforce</p>
            <p className="font-mono text-sm font-semibold text-text tabular-nums mt-0.5">
              Staff &amp; Shift
            </p>
          </div>
          <div className="bg-surface rounded-lg p-3 border border-border">
            <p className="text-[11px] text-text-subtle">Payments</p>
            <p className="font-mono text-sm font-semibold text-accent tabular-nums mt-0.5">
              Firebase Live
            </p>
          </div>
        </div>
      )}

      {project.id === 'yabedebingo' && (
        <div className="grid grid-cols-5 gap-1.5 max-w-[230px] mx-auto my-1">
          {['B', 'I', 'N', 'G', 'O', 4, 19, 36, 52, 68, 11, 24, 'FREE', 48, 73].map((cell, i) => (
            <div
              key={i}
              className={`h-7 rounded flex items-center justify-center font-mono text-xs font-semibold tabular-nums border ${
                i < 5
                  ? 'bg-surface-2 text-text border-border-strong'
                  : cell === 'FREE'
                    ? 'bg-primary text-on-primary border-primary'
                    : 'bg-surface text-text border-border'
              }`}
            >
              {cell}
            </div>
          ))}
        </div>
      )}

      {project.id === 'dan-energy-ekub' && (
        <div className="flex items-center gap-4 bg-surface rounded-xl p-4 border border-border">
          <ShieldCheck className="w-6 h-6 text-warm shrink-0" />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-text truncate">
              DAN Energy Security &amp; Digital Ekub
            </p>
            <p className="text-xs text-text-muted mt-0.5">
              Defensive security projects &amp; community rotating savings workflow
            </p>
          </div>
        </div>
      )}

      {project.id === 'college-management' && (
        <div className="flex items-center gap-4 bg-surface rounded-xl p-4 border border-border">
          <GraduationCap className="w-6 h-6 text-primary-hover shrink-0" />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-text truncate">
              Academic Registry &amp; Course Portal
            </p>
            <p className="text-xs text-text-muted mt-0.5">
              PHP relational system for enrollment, grading, and faculty scheduling
            </p>
          </div>
        </div>
      )}

      {!['company-monitor', 'yabedebingo', 'dan-energy-ekub', 'college-management'].includes(
        project.id
      ) && (
        <div className="flex items-center gap-3 bg-surface rounded-xl p-4 border border-border">
          {project.category === 'mobile' ? (
            <Building2 className="w-6 h-6 text-accent" />
          ) : (
            <Gamepad2 className="w-6 h-6 text-primary-hover" />
          )}
          <span className="text-sm font-medium text-text">{project.title}</span>
        </div>
      )}

      <div className="flex items-center justify-between text-xs text-text-muted">
        <span>{project.role}</span>
        <span className="font-mono text-text-subtle">{project.stack.slice(0, 2).join(' / ')}</span>
      </div>
    </div>
  );
}

export default function ProjectsSection({
  onSelectProject,
  onOpenSnapshots,
}: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const prefersReduced = useReducedMotion();

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section id="work" className="py-20 md:py-24">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-border">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs font-medium text-primary-hover">
              Portfolio Archive
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-[-0.03em] text-text text-balance">
              Selected Engineering &amp;{' '}
              <span className="text-brand-gradient">Commercial Works</span>
            </h2>
            <p className="text-base text-text-muted">
              Projects built between 2022 and 2026 across web apps, Flutter mobile platforms, and
              local AI automation—with almost 2 software systems and about 5 websites sold directly to
              clients.
            </p>
          </div>

          {/* Interactive Segmented Filter Control with Sliding Indicator */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 p-1 bg-surface-2/90 backdrop-blur-md rounded-xl border border-border self-start md:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option.id)}
                  className={`relative px-3 py-1.5 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    isActive
                      ? 'text-primary-hover font-semibold'
                      : 'text-text-muted hover:text-primary-hover'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projects-filter-indicator"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-primary-soft border border-primary/25 shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{option.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Dynamic Bento Grid with AnimatePresence + layout */}
        <motion.div
          layout={!prefersReduced}
          className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const isWide = activeFilter === 'all' && project.featured;
              const categoryBadgeClass = CATEGORY_BADGE_STYLES[project.category];
              return (
                <motion.article
                  key={project.id}
                  layout={!prefersReduced}
                  initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 16 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.42,
                    delay: prefersReduced ? 0 : Math.min(idx, 4) * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={isWide ? 'lg:col-span-2' : ''}
                >
                  <SpotlightCard
                    tilt
                    featuredBorder={Boolean(project.featured)}
                    className="h-full rounded-3xl p-5 sm:p-6"
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-2xl block"
                        aria-label={`Inspect ${project.title} case study`}
                      >
                        <ProjectVisualPreview project={project} />
                      </button>

                      <div className="mt-5 space-y-2.5">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-text-subtle">
                          <span className="font-mono tabular-nums text-text font-medium">
                            {project.date}
                          </span>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${categoryBadgeClass}`}
                          >
                            {project.categoryLabel}
                          </span>
                          <span>{project.stack.join(' / ')}</span>
                        </div>

                        <h3 className="font-display text-xl font-bold tracking-tight text-text group-hover/spotlight:text-primary-hover transition-colors">
                          <button
                            type="button"
                            onClick={() => onSelectProject(project)}
                            className="text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
                          >
                            {project.title}
                          </button>
                        </h3>

                        <p className="text-sm leading-relaxed text-text-muted">
                          {project.summary}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <Magnetic strength={0.14}>
                          <button
                            type="button"
                            onClick={() => onSelectProject(project)}
                            className="text-xs font-semibold text-text hover:text-primary-hover transition-colors cursor-pointer whitespace-nowrap shrink-0 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
                          >
                            Read Case Study
                          </button>
                        </Magnetic>

                        {project.snapshots &&
                          project.snapshots.length > 0 &&
                          project.id !== 'local-ai-automation' && (
                            <Magnetic strength={0.16}>
                              <button
                                type="button"
                                onClick={() => onOpenSnapshots(project)}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-text bg-surface-2 border border-border hover:bg-primary hover:text-on-primary hover:border-primary rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                              >
                                <Images className="w-3.5 h-3.5" />
                                <span>Snapshot</span>
                              </button>
                            </Magnetic>
                          )}
                      </div>

                      {project.externalUrl ? (
                        <a
                          href={project.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-primary-hover hover:underline underline-offset-4 whitespace-nowrap shrink-0 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
                        >
                          <span>{project.externalLabel || 'Open Live'}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <span className="text-xs text-text-subtle truncate">
                          {project.role}
                        </span>
                      )}
                    </div>
                  </SpotlightCard>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
