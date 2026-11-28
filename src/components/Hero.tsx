import { MouseEvent, useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, Cpu, Layers, Palette, Smartphone } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';
import CountUp from './ui/CountUp';
import Magnetic from './ui/Magnetic';
import SpotlightCard from './ui/SpotlightCard';

const ROTATING_ROLES = [
  'Computer Engineer',
  'Sales Specialist',
  'Flutter & AI Builder',
];

const ORBIT_CHIPS = [
  {
    label: 'Flutter & Dart',
    icon: Smartphone,
    position: 'top-4 left-4',
    floatY: [0, -6, 0],
    duration: 4.8,
    delay: 0,
  },
  {
    label: 'Jotun Multicolor',
    icon: Palette,
    position: 'top-4 right-4',
    floatY: [0, 6, 0],
    duration: 5.4,
    delay: 0.4,
  },
  {
    label: 'Local AI & Security',
    icon: Cpu,
    position: 'bottom-4 left-4',
    floatY: [0, 5, 0],
    duration: 5.1,
    delay: 0.8,
  },
];

function RotatingRoleTicker({ reducedMotion }: { reducedMotion: boolean }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedLength, setTypedLength] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;

    const currentRole = ROTATING_ROLES[roleIndex];

    if (!deleting && typedLength < currentRole.length) {
      const t = window.setTimeout(() => setTypedLength((len) => len + 1), 52);
      return () => window.clearTimeout(t);
    }

    if (!deleting && typedLength === currentRole.length) {
      const t = window.setTimeout(() => setDeleting(true), 1700);
      return () => window.clearTimeout(t);
    }

    if (deleting && typedLength > 0) {
      const t = window.setTimeout(() => setTypedLength((len) => len - 1), 28);
      return () => window.clearTimeout(t);
    }

    const t = window.setTimeout(() => {
      setDeleting(false);
      setRoleIndex((prev) => (prev + 1) % ROTATING_ROLES.length);
    }, 180);
    return () => window.clearTimeout(t);
  }, [deleting, reducedMotion, roleIndex, typedLength]);

  if (reducedMotion) {
    return (
      <span className="font-mono text-xs sm:text-sm text-primary-hover">
        Computer Engineer → Sales Specialist → Flutter &amp; AI Builder
      </span>
    );
  }

  const activeText = ROTATING_ROLES[roleIndex].slice(0, typedLength);

  return (
    <div className="inline-flex items-center gap-2 font-mono text-xs sm:text-sm text-text-muted">
      <span className="text-primary-hover font-medium">Role:</span>
      <span className="text-text font-medium min-w-[16ch]">
        {activeText}
        <span
          aria-hidden="true"
          className="inline-block w-[2px] h-[1em] align-[-0.14em] ml-0.5 bg-accent animate-caret"
        />
      </span>
    </div>
  );
}

export default function Hero() {
  const [imgFailed, setImgFailed] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);
  const portraitRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const portraitParallaxY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  const tiltXRaw = useMotionValue(0);
  const tiltYRaw = useMotionValue(0);
  const tiltX = useSpring(tiltXRaw, { stiffness: 180, damping: 20 });
  const tiltY = useSpring(tiltYRaw, { stiffness: 180, damping: 20 });

  const handlePortraitMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = portraitRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    tiltXRaw.set(-y * 8);
    tiltYRaw.set(x * 8);
  };

  const handlePortraitLeave = () => {
    tiltXRaw.set(0);
    tiltYRaw.set(0);
  };

  const headlineWords = PORTFOLIO_PROFILE.headline.split(' ');
  const gradientStartIndex = headlineWords.findIndex((w) => w.toLowerCase() === 'fast,');

  return (
    <section ref={heroRef} id="top" className="relative overflow-hidden pt-12 pb-16 md:pt-16 md:pb-24">
      {/* Animated Glow Blobs & Subtle Grid / Noise Canvas */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-70 dark:opacity-100" />
        <div className="absolute inset-0 bg-noise-overlay opacity-[0.04] dark:opacity-[0.06]" />
        <div className="absolute inset-0 bg-hero-glow" />
        <div className="absolute -top-36 -left-24 w-[420px] h-[420px] sm:w-[560px] sm:h-[560px] rounded-full bg-primary/15 dark:bg-primary/25 blur-[95px] animate-aurora-a" />
        <div className="absolute top-12 -right-28 w-[380px] h-[380px] sm:w-[520px] sm:h-[520px] rounded-full bg-accent/12 dark:bg-accent/20 blur-[100px] animate-aurora-b" />
        <div className="absolute bottom-0 left-1/3 w-[440px] h-[280px] rounded-full bg-primary/10 dark:bg-accent/15 blur-[105px] animate-aurora-c" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-canvas to-transparent" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Split Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div className="space-y-5">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-2"
              >
                <p className="font-mono text-xs sm:text-sm font-medium text-primary-hover">
                  {PORTFOLIO_PROFILE.eyebrow}
                </p>
                <RotatingRoleTicker reducedMotion={prefersReduced} />
              </motion.div>

              <h1 className="font-display text-[clamp(2.3rem,4.5vw,4rem)] font-bold tracking-[-0.03em] leading-[1.04] text-text text-balance max-w-2xl">
                {headlineWords.map((word, idx) => {
                  const isGradient = gradientStartIndex !== -1 && idx >= gradientStartIndex;
                  return (
                    <span
                      key={`${word}-${idx}`}
                      className="inline-block overflow-hidden align-bottom mr-[0.26em] pb-[0.06em]"
                    >
                      <motion.span
                        initial={prefersReduced ? false : { y: '105%', opacity: 0 }}
                        animate={{ y: '0%', opacity: 1 }}
                        transition={{
                          duration: 0.55,
                          delay: prefersReduced ? 0 : 0.08 + idx * 0.045,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className={`inline-block ${isGradient ? 'text-brand-gradient' : ''}`}
                      >
                        {word}
                      </motion.span>
                    </span>
                  );
                })}
              </h1>

              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="text-base md:text-lg leading-relaxed text-text-muted max-w-xl"
              >
                {PORTFOLIO_PROFILE.lead}
              </motion.p>
            </div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="pt-8 flex flex-wrap items-center gap-4"
            >
              <Magnetic>
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-on-primary bg-brand-cta hover:brightness-110 rounded-xl transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
                >
                  <span>Explore Selected Work</span>
                  <ArrowDownRight className="w-4 h-4" />
                </a>
              </Magnetic>

              <Magnetic strength={0.16}>
                <a
                  href="https://qelemat.pages.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-text bg-surface/70 backdrop-blur-md border border-border-strong hover:border-primary/50 hover:text-primary-hover rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span>Live: qelemat.pages.dev</span>
                  <ArrowUpRight className="w-4 h-4 text-primary-hover" />
                </a>
              </Magnetic>
            </motion.div>
          </div>

          {/* Right Column: Full-height Editorial Portrait with Parallax, Tilt & Floating Chips */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            style={prefersReduced ? undefined : { y: portraitParallaxY }}
            className="lg:col-span-5"
          >
            <motion.div
              ref={portraitRef}
              onMouseMove={handlePortraitMove}
              onMouseLeave={handlePortraitLeave}
              style={
                prefersReduced
                  ? undefined
                  : {
                      rotateX: tiltX,
                      rotateY: tiltY,
                      transformPerspective: 1000,
                    }
              }
              className="group h-80 sm:h-[420px] lg:h-full min-h-[360px] rounded-3xl overflow-hidden border border-border-strong bg-surface-2 relative shadow-portrait"
            >
              {!imgFailed ? (
                <img
                  src={PORTFOLIO_PROFILE.heroImage}
                  alt={PORTFOLIO_PROFILE.heroImageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-surface-2">
                  <Layers className="w-8 h-8 text-text-muted mb-3" />
                  <p className="font-display text-lg font-semibold text-text">
                    Engineering &amp; Commercial Studio
                  </p>
                  <p className="text-sm text-text-muted mt-1">
                    Full-stack systems, Flutter ERP, and colour tooling
                  </p>
                </div>
              )}

              {/* Subtle gradient scrim for crisp chip contrast */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas/65 via-transparent to-canvas/20"
              />

              {/* Floating Tech Chips orbiting gently inside the frame */}
              {ORBIT_CHIPS.map((chip) => {
                const Icon = chip.icon;
                return (
                  <motion.div
                    key={chip.label}
                    aria-hidden="true"
                    animate={
                      prefersReduced
                        ? undefined
                        : {
                            y: chip.floatY,
                          }
                    }
                    transition={
                      prefersReduced
                        ? undefined
                        : {
                            duration: chip.duration,
                            delay: chip.delay,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }
                    }
                    className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl backdrop-blur-md bg-surface/85 border border-border-strong text-xs font-mono text-text shadow-lg pointer-events-none absolute ${chip.position}`}
                  >
                    <Icon className="w-3.5 h-3.5 text-primary-hover" />
                    <span>{chip.label}</span>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Glassmorphic Bento KPI Cards Below Hero Split */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PORTFOLIO_PROFILE.metrics.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.48,
                delay: prefersReduced ? 0 : idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <SpotlightCard className="h-full rounded-2xl p-5">
                <div className="space-y-1.5">
                  <p className="font-mono text-[11px] font-medium text-text-subtle">
                    {metric.label}
                  </p>
                  <p className="font-display text-xl sm:text-2xl font-bold tracking-tight text-text tabular-nums">
                    <CountUp value={metric.value} />
                  </p>
                  <p className="text-xs text-text-muted">{metric.detail}</p>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
