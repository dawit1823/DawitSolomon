import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';
import Magnetic from './ui/Magnetic';

interface NavbarProps {
  onNavigateContact: () => void;
}

const NAV_LINKS = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'timeline', label: 'Timeline', href: '#timeline' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'automation', label: 'Automation', href: '#automation' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export default function Navbar({ onNavigateContact }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('about');
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const updateScrollState = () => {
      const y = window.scrollY;
      setScrolled(y > 28);

      const viewportMid = y + window.innerHeight * 0.32;
      let current = NAV_LINKS[0].id;

      for (const item of NAV_LINKS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= viewportMid) {
          current = item.id;
        }
      }

      setActiveSection(current);
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, []);

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: prefersReduced ? scrollYProgress : scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] z-50 origin-left pointer-events-none bg-brand-gradient"
      />

      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled ? 'px-3 sm:px-6 pt-2.5 sm:pt-3' : 'px-0 pt-0'
        }`}
      >
        <div
          className={`mx-auto theme-surface-transition transition-all duration-300 ${
            scrolled
              ? 'max-w-5xl rounded-full px-5 sm:px-6 h-14 backdrop-blur-xl bg-canvas/80 border border-border-strong shadow-nav-float'
              : 'max-w-6xl px-6 h-16 bg-canvas/70 backdrop-blur-xl border-b border-border'
          } flex items-center justify-between gap-8`}
        >
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="font-display text-base sm:text-lg font-bold tracking-tight text-text hover:text-primary-hover transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
          >
            {PORTFOLIO_PROFILE.name}
          </a>

          {/* Zone 2: Concise single-line nav links with sliding active indicator */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1.5 text-sm font-medium text-text-muted"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setActiveSection(item.id)}
                  className={`relative px-3 py-1.5 rounded-full transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    isActive
                      ? 'text-primary-hover font-semibold'
                      : 'hover:text-primary-hover'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-indicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-primary-soft border border-primary/25"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Theme toggle + Mobile menu trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <Magnetic strength={0.18}>
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                aria-pressed={isDark}
                className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-full border border-border-strong bg-surface/80 text-text hover:border-primary/50 hover:text-primary-hover theme-surface-transition whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {isDark ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-warm" />
                    <span>Light</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 text-primary-hover" />
                    <span>Dark</span>
                  </>
                )}
              </button>
            </Magnetic>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-text hover:bg-surface-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className={`md:hidden mt-2 mx-auto backdrop-blur-xl bg-surface/95 border border-border-strong px-5 py-4 space-y-1.5 shadow-xl ${
                scrolled ? 'max-w-5xl rounded-2xl' : 'rounded-2xl mx-3'
              }`}
            >
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setActiveSection(item.id);
                    setMobileOpen(false);
                  }}
                  className={`block px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    activeSection === item.id
                      ? 'bg-primary-soft text-primary-hover font-semibold'
                      : 'text-text-muted hover:text-primary-hover'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onNavigateContact();
                  }}
                  className="w-full py-3 px-4 text-sm font-semibold text-on-primary bg-brand-cta rounded-xl transition-opacity hover:opacity-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Start a Project
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
