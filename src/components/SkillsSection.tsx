import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Briefcase, Cpu, Globe, Palette, Smartphone } from 'lucide-react';
import { SKILL_GROUPS, SkillGroup } from '../data/portfolioData';
import Reveal from './ui/Reveal';
import SpotlightCard from './ui/SpotlightCard';

type SkillFilter = 'all' | 'technical' | 'business';

function GroupIcon({ id }: { id: SkillGroup['id'] }) {
  switch (id) {
    case 'flutter-mobile':
      return <Smartphone className="w-5 h-5" />;
    case 'web':
      return <Globe className="w-5 h-5" />;
    case 'ai-security':
      return <Cpu className="w-5 h-5" />;
    case 'color-hardware':
      return <Palette className="w-5 h-5" />;
    case 'business':
      return <Briefcase className="w-5 h-5" />;
  }
}

const FILTER_TABS: { id: SkillFilter; label: string }[] = [
  { id: 'all', label: 'All Capabilities' },
  { id: 'technical', label: 'Technical Stack' },
  { id: 'business', label: 'Colour & Sales' },
];

export default function SkillsSection() {
  const [filter, setFilter] = useState<SkillFilter>('all');
  const prefersReduced = useReducedMotion();

  const visibleGroups = SKILL_GROUPS.filter((group) => {
    if (filter === 'all') return true;
    return group.domain === filter;
  });

  return (
    <section
      id="skills"
      className="py-20 md:py-24 border-b border-border"
    >
      <div className="max-w-6xl mx-auto px-6">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-border">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs font-medium text-primary-hover">
              Capabilities Matrix
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-[-0.03em] text-text text-balance">
              Technical Engineering,{' '}
              <span className="text-brand-gradient">Colour Technology</span> &amp; Sales
            </h2>
            <p className="text-base text-text-muted">
              Five core disciplines uniting Flutter, full-stack web engineering, local AI and cyber
              security with Jotun Multicolor tinting hardware and front-line retail and project
              sales.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter skills by discipline"
            className="flex flex-wrap items-center gap-1 p-1 bg-surface-2/90 backdrop-blur-md rounded-xl border border-border self-start md:self-auto"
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
                  className={`relative px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    isActive
                      ? 'text-primary-hover font-semibold'
                      : 'text-text-muted hover:text-primary-hover'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skills-filter-indicator"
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
          className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group, idx) => {
              const spanFull = visibleGroups.length % 2 === 1 && idx === visibleGroups.length - 1;
              const isTechnical = group.domain === 'technical';
              return (
                <motion.div
                  key={group.id}
                  layout={!prefersReduced}
                  initial={prefersReduced ? false : { opacity: 0, y: 18, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.45,
                    delay: prefersReduced ? 0 : Math.min(idx, 4) * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={spanFull ? 'md:col-span-2' : ''}
                >
                  <SpotlightCard className="h-full rounded-3xl p-6 sm:p-7">
                    <div>
                      <div className="flex items-start justify-between gap-4 pb-5 border-b border-border">
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2 text-xs text-text-subtle">
                            <span className="font-mono font-medium text-primary-hover tabular-nums">
                              {group.index}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{group.domainLabel}</span>
                          </div>
                          <h3 className="font-display text-xl font-bold tracking-tight text-text">
                            {group.title}
                          </h3>
                        </div>

                        <div
                          className={`w-10 h-10 rounded-xl border border-border flex items-center justify-center shrink-0 ${
                            isTechnical
                              ? 'bg-primary-soft text-primary-hover'
                              : 'bg-accent-soft text-accent'
                          }`}
                        >
                          <GroupIcon id={group.id} />
                        </div>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-text-muted">
                        {group.summary}
                      </p>

                      <dl
                        className={`mt-6 ${
                          spanFull
                            ? 'grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3'
                            : 'space-y-3'
                        }`}
                      >
                        {group.skills.map((skill, skillIdx) => (
                          <motion.div
                            key={skill.name}
                            initial={prefersReduced ? false : { opacity: 0, x: -8 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                              duration: 0.36,
                              delay: prefersReduced ? 0 : skillIdx * 0.05,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className="pb-3 border-b border-border/70 last:border-b-0"
                          >
                            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
                              <dt className="text-sm font-semibold text-text">
                                {skill.name}
                              </dt>
                              <dd className="text-xs text-text-subtle sm:text-right">
                                {skill.context}
                              </dd>
                            </div>
                            <div
                              aria-hidden="true"
                              className="mt-2 h-[2px] w-full rounded-full bg-surface-2 overflow-hidden"
                            >
                              <motion.div
                                initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
                                whileInView={{ scaleX: 1 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{
                                  duration: 0.7,
                                  delay: prefersReduced ? 0 : 0.1 + skillIdx * 0.06,
                                  ease: [0.16, 1, 0.3, 1],
                                }}
                                style={{ transformOrigin: 'left' }}
                                className="h-full w-full bg-brand-gradient"
                              />
                            </div>
                          </motion.div>
                        ))}
                      </dl>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
