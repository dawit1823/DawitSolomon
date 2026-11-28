const MARQUEE_PHRASES = [
  'Selected Works',
  'Qelemat Color Suite',
  'Jstock Paint ERP',
  'Local AI Video & Research',
  'Company Monitor',
  'Benaber.com Coffee Exporters',
  '@yabede_bingo_bot Mini App',
  'DAN Energy Security & Ekub',
];

export default function MarqueeDivider() {
  const repeated = [...MARQUEE_PHRASES, ...MARQUEE_PHRASES];

  return (
    <div
      aria-hidden="true"
      className="relative border-y border-border bg-surface/70 backdrop-blur-md py-3.5 overflow-hidden select-none theme-surface-transition"
    >
      {/* Left & Right Gradient Edge Fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10 bg-gradient-to-r from-canvas to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10 bg-gradient-to-l from-canvas to-transparent" />

      <div className="animate-marquee items-center gap-8 text-xs sm:text-sm font-mono font-medium text-text-subtle">
        {repeated.map((phrase, idx) => (
          <span key={`${phrase}-${idx}`} className="inline-flex items-center gap-8 whitespace-nowrap">
            <span>{phrase}</span>
            <span className="text-primary-hover">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
