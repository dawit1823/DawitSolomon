import { FormEvent, useState } from 'react';
import { ArrowUpRight, Check, Copy, Globe2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';
import Magnetic from './ui/Magnetic';
import Reveal from './ui/Reveal';
import SpotlightCard from './ui/SpotlightCard';

export default function ContactSection() {
  const [copied, setCopied] = useState<'email' | 'phone' | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState('Web or Mobile Application');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleCopy = async (kind: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(kind);
      window.setTimeout(() => setCopied(null), 2400);
    } catch {
      setCopied(null);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email, and project brief.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <footer
      id="contact"
      className="bg-surface/45 backdrop-blur-md border-t border-border theme-surface-transition"
    >
      <div className="max-w-6xl mx-auto px-6 py-20 md:py-24">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="font-mono text-xs font-medium text-primary-hover">
                Direct Contact
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-[-0.03em] text-text text-balance">
                Let&apos;s build software grounded in{' '}
                <span className="text-brand-gradient">real sales &amp; operations.</span>
              </h2>
              <p className="text-base text-text-muted leading-relaxed">
                Available for full-stack web engineering, Flutter business &amp; ERP apps, local AI
                automation systems, and customer-focused software.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <SpotlightCard className="rounded-2xl p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <Mail className="w-4 h-4 text-primary-hover shrink-0" />
                    <a
                      href={`mailto:${PORTFOLIO_PROFILE.email}`}
                      className="text-sm font-medium text-text hover:text-primary-hover transition-colors truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
                    >
                      {PORTFOLIO_PROFILE.email}
                    </a>
                  </div>
                  <Magnetic strength={0.16}>
                    <button
                      type="button"
                      onClick={() => handleCopy('email', PORTFOLIO_PROFILE.email)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-text bg-surface-2 border border-border hover:border-primary/45 hover:text-primary-hover rounded-lg transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {copied === 'email' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-success" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </Magnetic>
                </div>
              </SpotlightCard>

              <SpotlightCard className="rounded-2xl p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <Phone className="w-4 h-4 text-accent shrink-0" />
                    <a
                      href={`tel:${PORTFOLIO_PROFILE.phone}`}
                      className="text-sm font-medium text-text hover:text-primary-hover transition-colors font-mono tabular-nums truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
                    >
                      {PORTFOLIO_PROFILE.phone}
                    </a>
                  </div>
                  <Magnetic strength={0.16}>
                    <button
                      type="button"
                      onClick={() => handleCopy('phone', PORTFOLIO_PROFILE.phone)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-text bg-surface-2 border border-border hover:border-primary/45 hover:text-primary-hover rounded-lg transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {copied === 'phone' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-success" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </Magnetic>
                </div>
              </SpotlightCard>

              <SpotlightCard className="rounded-2xl p-4">
                <div className="space-y-2 text-xs text-text-muted">
                  <div className="flex items-center gap-2.5">
                    <MapPin className="w-4 h-4 text-primary-hover shrink-0" />
                    <span className="font-medium text-text">
                      {PORTFOLIO_PROFILE.location}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Globe2 className="w-4 h-4 text-accent shrink-0" />
                    <span>{PORTFOLIO_PROFILE.languages.join(' · ')}</span>
                  </div>
                </div>
              </SpotlightCard>

              <div className="flex flex-wrap items-center gap-5 pt-2 text-sm">
                <a
                  href={`https://${PORTFOLIO_PROFILE.site}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-text hover:text-primary-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
                >
                  <span>{PORTFOLIO_PROFILE.site}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href="https://qelemat.pages.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-text hover:text-primary-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
                >
                  <span>qelemat.pages.dev</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href="https://benaber.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-text hover:text-primary-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
                >
                  <span>Benaber.com</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href="https://t.me/yabede_bingo_bot"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-text hover:text-primary-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
                >
                  <span>@yabede_bingo_bot</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <SpotlightCard className="rounded-3xl p-6 sm:p-8">
              {submitted ? (
                <div className="py-6 space-y-4">
                  <div className="w-10 h-10 rounded-xl bg-success-soft text-success flex items-center justify-center">
                    <Check className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-text">
                    Inquiry prepared for {PORTFOLIO_PROFILE.name}
                  </h3>
                  <p className="text-sm text-text-muted leading-relaxed">
                    Thank you, {name}. Your brief regarding{' '}
                    <strong className="text-text">{scope}</strong> is ready.
                    You can also send this directly via your mail client below.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Magnetic>
                      <a
                        href={`mailto:${PORTFOLIO_PROFILE.email}?subject=${encodeURIComponent(
                          `Portfolio Inquiry: ${scope}`
                        )}&body=${encodeURIComponent(
                          `Name: ${name}\nReply Email: ${email}\nScope: ${scope}\n\n${message}`
                        )}`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-on-primary bg-brand-cta hover:brightness-110 rounded-xl transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <Send className="w-4 h-4" />
                        <span>Open in Mail App</span>
                      </a>
                    </Magnetic>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="px-4 py-2.5 text-sm font-medium text-text hover:text-primary-hover transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg"
                    >
                      Send Another Note
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-name" className="block text-xs font-medium text-text-muted">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Abebe Kebede"
                        className="w-full px-3.5 py-2.5 text-sm bg-surface-2/80 border border-border rounded-xl text-text placeholder:text-text-subtle focus:outline-none focus:border-primary focus:ring-2 focus:ring-ring/30 transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-email" className="block text-xs font-medium text-text-muted">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full px-3.5 py-2.5 text-sm bg-surface-2/80 border border-border rounded-xl text-text placeholder:text-text-subtle focus:outline-none focus:border-primary focus:ring-2 focus:ring-ring/30 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-scope" className="block text-xs font-medium text-text-muted">
                      Project Focus
                    </label>
                    <select
                      id="contact-scope"
                      value={scope}
                      onChange={(e) => setScope(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-surface-2 border border-border rounded-xl text-text focus:outline-none focus:border-primary focus:ring-2 focus:ring-ring/30 transition-colors"
                    >
                      <option>Web or Mobile Application</option>
                      <option>Paint / Construction ERP &amp; Accounting (Jstock-style)</option>
                      <option>Local AI Video or Research Automation</option>
                      <option>Telegram Mini App &amp; Interactive Games</option>
                      <option>Business &amp; Sales Workflow Software</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-message" className="block text-xs font-medium text-text-muted">
                      Project Brief
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your goals, timeline, and platform requirements..."
                      className="w-full px-3.5 py-2.5 text-sm bg-surface-2/80 border border-border rounded-xl text-text placeholder:text-text-subtle focus:outline-none focus:border-primary focus:ring-2 focus:ring-ring/30 transition-colors"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-danger">
                      {error}
                    </p>
                  )}

                  <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs text-text-subtle">
                      Direct response via {PORTFOLIO_PROFILE.email}
                    </span>
                    <Magnetic>
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-on-primary bg-brand-cta hover:brightness-110 rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <span>Prepare Inquiry</span>
                      </button>
                    </Magnetic>
                  </div>
                </form>
              )}
            </SpotlightCard>
          </div>
        </Reveal>

        {/* Quiet Copyright Footer */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-subtle">
          <p>
            &copy; {new Date().getFullYear()} {PORTFOLIO_PROFILE.name}. Computer Engineer &amp; Sales
            Specialist. References available on request.
          </p>
          <div className="flex items-center gap-6">
            <a href="#about" className="hover:text-primary-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded">
              About
            </a>
            <a href="#work" className="hover:text-primary-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded">
              Work
            </a>
            <a href="#timeline" className="hover:text-primary-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded">
              Timeline
            </a>
            <a href="#automation" className="hover:text-primary-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded">
              AI Automation
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
