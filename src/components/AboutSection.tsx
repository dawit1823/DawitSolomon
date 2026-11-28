import { Award, CheckCircle2, Globe2, MapPin, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS, PORTFOLIO_PROFILE } from '../data/portfolioData';
import Reveal from './ui/Reveal';
import SpotlightCard from './ui/SpotlightCard';

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-20 md:py-24 border-b border-border theme-surface-transition"
    >
      <div className="max-w-6xl mx-auto px-6">
        <Reveal className="pb-10 border-b border-border max-w-2xl space-y-2">
          <p className="font-mono text-xs font-medium text-primary-hover">
            Background &amp; Standards
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-[-0.03em] text-text text-balance">
            Engineering Precision Meets{' '}
            <span className="text-brand-gradient">Front-Line Retail</span>
          </h2>
        </Reveal>

        {/* Bento Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Primary Narrative Bento Card */}
          <Reveal className="lg:col-span-7 flex">
            <SpotlightCard className="w-full rounded-3xl p-7 sm:p-9">
              <div className="space-y-6">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs font-medium text-primary-hover">
                    Profile Summary
                  </span>
                  <span className="font-mono text-xs text-text-subtle">
                    2017 – 2026
                  </span>
                </div>

                <div className="space-y-4 text-base leading-relaxed text-text-muted">
                  {PORTFOLIO_PROFILE.about.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Right Bento Stack */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-5">
            {/* Certifications Bento Card */}
            <Reveal delay={0.08} className="sm:col-span-2 flex">
              <SpotlightCard className="w-full rounded-3xl p-6 sm:p-7">
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-3 pb-4 border-b border-border">
                    <div>
                      <p className="font-mono text-xs font-medium text-primary-hover">
                        Verified Credentials
                      </p>
                      <h3 className="font-display text-xl font-bold tracking-tight text-text mt-0.5">
                        Certifications
                      </h3>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-primary-soft text-primary-hover flex items-center justify-center shrink-0">
                      <Award className="w-5 h-5" />
                    </div>
                  </div>

                  <ul className="divide-y divide-border">
                    {CERTIFICATIONS.map((cert) => (
                      <li key={cert.id} className="py-3.5 first:pt-0 last:pb-0 flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-success mt-0.5 shrink-0" />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-text">
                            {cert.title}
                          </p>
                          <p className="text-xs text-text-muted mt-0.5">
                            {cert.issuer}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </SpotlightCard>
            </Reveal>

            {/* Location & Languages Bento Tile */}
            <Reveal delay={0.14} className="flex">
              <SpotlightCard className="w-full rounded-2xl p-5">
                <div className="space-y-3">
                  <div className="w-8 h-8 rounded-lg bg-accent-soft text-accent flex items-center justify-center">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] text-text-subtle">
                      Location
                    </p>
                    <p className="text-sm font-semibold text-text mt-0.5">
                      {PORTFOLIO_PROFILE.location}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-border flex items-start gap-2 text-xs text-text-muted">
                    <Globe2 className="w-3.5 h-3.5 text-accent mt-0.5 shrink-0" />
                    <span>{PORTFOLIO_PROFILE.languages.join(' · ')}</span>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>

            {/* Standards & Operations Bento Tile */}
            <Reveal delay={0.2} className="flex">
              <SpotlightCard className="w-full rounded-2xl p-5">
                <div className="space-y-3">
                  <div className="w-8 h-8 rounded-lg bg-primary-soft text-primary-hover flex items-center justify-center">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] text-text-subtle">
                      Operations Focus
                    </p>
                    <p className="text-sm font-semibold text-text mt-0.5">
                      HSEQ &amp; Diagnostics
                    </p>
                  </div>
                  <p className="pt-2 border-t border-border text-xs text-text-muted">
                    Hardware &amp; software troubleshooting, product quality, and customer care
                  </p>
                </div>
              </SpotlightCard>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
