import { MouseEvent, ReactNode, useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  tilt?: boolean;
  spotlightColor?: string;
  featuredBorder?: boolean;
}

export default function SpotlightCard({
  children,
  className = '',
  tilt = false,
  spotlightColor = 'var(--spotlight-color)',
  featuredBorder = false,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);

  const rotateX = useSpring(rotateXRaw, { stiffness: 260, damping: 24, mass: 0.5 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 260, damping: 24, mass: 0.5 });

  const spotlightBg = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 70%)`;

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);

    if (tilt) {
      const normX = (x / rect.width - 0.5) * 2;
      const normY = (y / rect.height - 0.5) * 2;
      rotateXRaw.set(-normY * 4.5);
      rotateYRaw.set(normX * 4.5);
    }
  };

  const handleMouseLeave = () => {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
  };

  const cardBody = (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        tilt && !prefersReduced
          ? {
              rotateX,
              rotateY,
              transformPerspective: 1000,
            }
          : undefined
      }
      className={`group/spotlight relative overflow-hidden backdrop-blur-md bg-surface/90 shadow-xs shadow-card-hover theme-surface-transition transition-[border-color,box-shadow,background-color] duration-200 ${
        featuredBorder
          ? 'border-0 rounded-[calc(1.5rem-1px)]'
          : 'border border-border hover:border-primary/45'
      } ${className}`}
    >
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 group-hover/spotlight:opacity-100 transition-opacity duration-300"
          style={{ background: spotlightBg }}
        />
      )}
      <div className="relative z-10 h-full flex flex-col justify-between">{children}</div>
    </motion.div>
  );

  if (featuredBorder) {
    return (
      <div className="h-full p-[1px] rounded-3xl bg-brand-gradient shadow-xs shadow-card-hover transition-shadow duration-200">
        {cardBody}
      </div>
    );
  }

  return cardBody;
}
