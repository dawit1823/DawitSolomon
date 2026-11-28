import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, BookOpen, Film } from 'lucide-react';
import { AUTOMATION_PIPELINES } from '../data/portfolioData';
import Magnetic from './ui/Magnetic';
import Reveal from './ui/Reveal';
import SpotlightCard from './ui/SpotlightCard';

export default function AutomationLab() {
  const [activePipelineId, setActivePipelineId] = useState<'video' | 'research'>('video');
  const [selectedStageIndex, setSelectedStageIndex] = useState<number>(0);
  const prefersReduced = useReducedMotion();

  const activePipeline =
    AUTOMATION_PIPELINES.find((p) => p.id === activePipelineId) || AUTOMATION_PIPELINES[0];
  const activeStage = activePipeline.stages[selectedStageIndex] || activePipeline.stages[0];

  const handlePipelineSwitch = (id: 'video' | 'research') => {
    setActivePipelineId(id);
    setSelectedStageIndex(0);
  };

  return (
    <section id="automation" className="py-20 md:py-24">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-border">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs font-medium text-primary-hover">
              2026 Local AI Systems
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-[-0.03em] text-text text-balance">
              On-Premise AI{' '}
              <span className="text-brand-gradient">Automation Workflows</span>
            </h2>
            <p className="text-base text-text-muted">
              Built locally in 2026 to handle high-demand content production and structured
              research without cloud subscription overhead.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Select local AI pipeline"
            className="flex items-center gap-1 p-1 bg-surface-2/90 backdrop-blur-md rounded-xl border border-border self-start md:self-auto"
          >
            {[
              { id: 'video' as const, label: 'Video Automation', icon: Film },
              { id: 'research' as const, label: 'Research Automation', icon: BookOpen },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activePipelineId === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handlePipelineSwitch(tab.id)}
                  className={`relative inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    isActive
                      ? 'text-primary-hover font-semibold'
                      : 'text-text-muted hover:text-primary-hover'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="automation-pipeline-indicator"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-primary-soft border border-primary/25 shadow-xs"
                    />
                  )}
                  <Icon className="w-3.5 h-3.5 relative z-10" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={0.08} className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Pipeline Stages Selector */}
          <div className="lg:col-span-5 space-y-3">
            <div className="pb-2">
              <h3 className="font-display text-xl font-bold text-text">
                {activePipeline.name}
              </h3>
              <p className="text-sm text-text-muted mt-1">{activePipeline.summary}</p>
              <p className="text-xs font-mono text-text-subtle mt-2">{activePipeline.platforms}</p>
            </div>

            <div className="space-y-2.5 pt-2">
              {activePipeline.stages.map((stage, index) => {
                const isSelected = index === selectedStageIndex;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setSelectedStageIndex(index)}
                    className={`w-full text-left p-4 rounded-2xl border backdrop-blur-md theme-surface-transition transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      isSelected
                        ? 'bg-surface border-primary shadow-card-hover'
                        : 'bg-surface/75 border-border hover:border-primary/45'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-primary-hover tabular-nums">
                        Stage {stage.step}
                      </span>
                      <span className="text-xs text-text-subtle">
                        {isSelected ? 'Selected' : 'Inspect'}
                      </span>
                    </div>
                    <p className="font-display text-base font-semibold text-text mt-1">
                      {stage.title}
                    </p>
                    <p className="text-xs text-text-muted mt-1 leading-relaxed">{stage.summary}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Active Stage Specification Card */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage.id}
                initial={prefersReduced ? false : { opacity: 0, y: 12, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -10, scale: 0.99 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              >
                <SpotlightCard className="rounded-3xl p-6 sm:p-8">
                  <div className="space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-border">
                      <div>
                        <p className="text-xs font-mono text-text-subtle tabular-nums">
                          {activePipeline.name} · Step {activeStage.step}
                        </p>
                        <h4 className="font-display text-2xl font-bold text-text mt-1">
                          {activeStage.title}
                        </h4>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-success-soft text-success font-mono text-xs font-medium">
                        Local Execution
                      </span>
                    </div>

                    <p className="text-base text-text-muted leading-relaxed">
                      {activeStage.summary}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 rounded-2xl bg-surface-2/80 border border-border space-y-1.5">
                        <p className="font-mono text-[11px] font-medium text-text-subtle">
                          Stage Input
                        </p>
                        <p className="text-sm font-medium text-text leading-relaxed">
                          {activeStage.inputs}
                        </p>
                      </div>
                      <div className="p-4 rounded-2xl bg-surface-2/80 border border-border space-y-1.5">
                        <p className="font-mono text-[11px] font-medium text-text-subtle">
                          Automated Output
                        </p>
                        <p className="text-sm font-medium text-text leading-relaxed">
                          {activeStage.output}
                        </p>
                      </div>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-4 text-xs text-text-subtle">
                      <span className="font-mono tabular-nums">
                        Step {selectedStageIndex + 1} of {activePipeline.stages.length}
                      </span>
                      <Magnetic strength={0.18}>
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedStageIndex((prev) => (prev + 1) % activePipeline.stages.length)
                          }
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-semibold text-on-primary bg-brand-cta hover:brightness-110 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <span>Advance to Next Stage</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </Magnetic>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
