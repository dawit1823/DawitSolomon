import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import { Briefcase, GraduationCap, Layers } from 'lucide-react';
import { BUILDS_TIMELINE, EXPERIENCE_EDUCATION, ExperienceEntry, TimelineEntry } from '../data/portfolioData';
import Reveal from './ui/Reveal';
import SpotlightCard from './ui/SpotlightCard';

type BuildsFilter = 'all' | 'engineering' | 'commercial-hybrid';

const TRACK_BADGE_STYLES: Record<ExperienceEntry['track'] | TimelineEntry['track'], string> = {
  engineering: 'bg-primary-soft text-primary-hover',
  commercial: 'bg-warm-soft text-warm',
  hybrid: 'bg-accent-soft text-accent',
};

const NODE_RING_STYLES: Record<ExperienceEntry['track'], string> = {
  engineering: 'border-primary text-primary-hover',
  commercial: 'border-warm text-warm',
  hybrid: 'border-accent text-accent',
};

export default function TimelineSection() {
  const [buildsFilter, setBuildsFilter] = useState<BuildsFilter>('all');
  const experienceRailRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = Boolean(useReducedMotion());

  const { scrollYProgress: railProgress } = useScroll({
    target: experienceRailRef,
    offset: ['start 0.78', 'end 0.7'],
  });
  const smoothRailScaleY = useSpring(railProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const visibleBuilds = BUILDS_TIMELINE.filter((entry) => {
    if (buildsFilter === 'all') return true;
    if (buildsFilter === 'engineering') return entry.track === 'engineering';
    return entry.track === 'commercial' || entry.track === 'hybrid';
  });

  return (
    <section
      id="timeline"
      className="py-20 md:py-24 bg-surface/40 border-y border-border theme-surface-transition"
    >
      <div className="max-w-6xl mx-auto px-6 space-y-20">
        {/* Part 1: Experience & Education with Scroll-Drawing Vertical Rail */}
        <div>
          <Reveal className="pb-10 border-b border-border flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs font-medium text-primary-hover">
                2017 – 2026 Track Record
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-[-0.03em] text-text text-balance">
                Experience &amp; <span className="text-brand-gradient">Education</span>
              </h2>
              <p className="text-base text-text-muted">
                Computer Engineering degree at Bahir Dar University, software &amp; cyber security
                work at DAN Energy, and 3+ years operating Multicolor tinting systems and leading
                paint sales at a Jotun branch shop.
              </p>
            </div>
          </Reveal>

          <div ref={experienceRailRef} className="relative mt-12">
            {/* Background Track Rail */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-4 md:left-1/2 md:-translate-x-1/2 w-[2px] bg-border"
            />

            {/* Self-Drawing Animated Gradient Rail */}
            <motion.div
              aria-hidden="true"
              style={{
                scaleY: prefersReduced ? 1 : smoothRailScaleY,
                transformOrigin: 'top',
              }}
              className="absolute top-2 bottom-2 left-4 md:left-1/2 md:-translate-x-1/2 w-[2px] bg-brand-gradient"
            />

            <div className="space-y-10 md:space-y-12">
              {EXPERIENCE_EDUCATION.map((entry, idx) => {
                const isLeft = idx % 2 === 0;
                const badgeClass = TRACK_BADGE_STYLES[entry.track];
                const nodeClass = NODE_RING_STYLES[entry.track];
                return (
                  <div
                    key={entry.index}
                    className="relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-start pl-12 md:pl-0"
                  >
                    {/* Timeline Node Popping In */}
                    <motion.div
                      aria-hidden="true"
                      initial={prefersReduced ? false : { scale: 0.35, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                      className={`absolute left-4 md:left-1/2 -translate-x-1/2 top-6 z-10 w-8 h-8 rounded-full bg-surface border-2 shadow-sm flex items-center justify-center ${nodeClass}`}
                    >
                      {entry.index === '03.' ? (
                        <GraduationCap className="w-3.5 h-3.5" />
                      ) : (
                        <Briefcase className="w-3.5 h-3.5" />
                      )}
                    </motion.div>

                    {/* Alternating Column Alignment on Desktop */}
                    <motion.div
                      initial={
                        prefersReduced
                          ? false
                          : { opacity: 0, x: isLeft ? -28 : 28 }
                      }
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.18 }}
                      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                      className={
                        isLeft
                          ? 'md:col-start-1 md:pr-4'
                          : 'md:col-start-2 md:pl-4'
                      }
                    >
                      <SpotlightCard className="rounded-3xl p-6 sm:p-7">
                        <div className="space-y-4">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <span className="font-mono font-medium text-primary-hover tabular-nums">
                              {entry.index} {entry.period}
                            </span>
                            <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${badgeClass}`}>
                              {entry.trackLabel}
                            </span>
                          </div>

                          <div>
                            <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-text">
                              {entry.title}
                            </h3>
                            <p className="text-sm font-semibold text-text-muted mt-0.5">
                              {entry.organization}
                            </p>
                          </div>

                          <ul className="space-y-2 text-sm leading-relaxed text-text-muted pt-2 border-t border-border">
                            {entry.bullets.map((bullet) => (
                              <li key={bullet} className="flex items-start gap-2.5">
                                <span
                                  aria-hidden="true"
                                  className="font-mono text-primary-hover shrink-0 select-none"
                                >
                                  &mdash;
                                </span>
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </SpotlightCard>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Part 2: Builds Timeline (Projects 2024–2026) */}
        <div className="pt-4">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-border">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-medium text-primary-hover">
                <Layers className="w-3.5 h-3.5" />
                <span>Independent Software &amp; AI Products</span>
              </div>
              <h3 className="font-display text-2xl md:text-3xl font-bold tracking-[-0.02em] text-text">
                Builds Timeline
              </h3>
              <p className="text-sm md:text-base text-text-muted">
                Key commercial websites, Flutter business platforms, colour suites, and local AI
                systems built between 2024 and 2026.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter project builds timeline"
              className="flex flex-wrap items-center gap-1 p-1 bg-surface-2/90 backdrop-blur-md rounded-xl border border-border self-start md:self-auto"
            >
              {[
                { id: 'all' as BuildsFilter, label: 'All Builds' },
                { id: 'commercial-hybrid' as BuildsFilter, label: 'Sales & Product Synergy' },
                { id: 'engineering' as BuildsFilter, label: 'Core Engineering' },
              ].map((tab) => {
                const isActive = buildsFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setBuildsFilter(tab.id)}
                    className={`relative px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      isActive
                        ? 'text-primary-hover font-semibold'
                        : 'text-text-muted hover:text-primary-hover'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="builds-filter-indicator"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-primary-soft border border-primary/25 shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <motion.div
            layout={!prefersReduced}
            className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {visibleBuilds.map((entry, idx) => {
                const badgeClass = TRACK_BADGE_STYLES[entry.track];
                return (
                  <motion.div
                    key={entry.index}
                    layout={!prefersReduced}
                    initial={
                      prefersReduced
                        ? false
                        : { opacity: 0, x: idx % 2 === 0 ? -20 : 20, scale: 0.98 }
                    }
                    whileInView={{ opacity: 1, x: 0, scale: 1 }}
                    exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <SpotlightCard className="h-full rounded-3xl p-6 sm:p-7">
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-mono font-medium text-primary-hover tabular-nums">
                            {entry.index} {entry.period}
                          </span>
                          <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${badgeClass}`}>
                            {entry.trackLabel}
                          </span>
                        </div>

                        <div>
                          <h4 className="font-display text-lg font-bold tracking-tight text-text">
                            {entry.title}
                          </h4>
                          <p className="text-xs font-medium text-text-subtle mt-0.5">
                            {entry.organization}
                          </p>
                        </div>

                        <p className="text-sm leading-relaxed text-text-muted">
                          {entry.summary}
                        </p>
                      </div>

                      <div className="mt-5 pt-3 border-t border-border flex flex-wrap items-center gap-2 text-xs text-text-subtle">
                        {entry.deliverables.map((item, i) => (
                          <span key={item} className="inline-flex items-center gap-2">
                            <span className="text-text font-medium">{item}</span>
                            {i < entry.deliverables.length - 1 && <span aria-hidden="true">/</span>}
                          </span>
                        ))}
                      </div>
                    </SpotlightCard>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
