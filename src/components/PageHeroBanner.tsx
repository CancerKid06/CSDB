import { useRef, useState, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Building2 } from 'lucide-react';
import { HeroGeometricLattice } from './RegionalArt';
import { INSTITUTIONAL_EASE } from './InstitutionalMotion';

interface PageHeroBannerProps {
  id?: string;
  image: string;
  imageAlt: string;
  kicker: string;
  title: string;
  subtitle?: string;
  accentTone?: 'navy' | 'gold' | 'emerald';
  rightSlot?: ReactNode;
}

export function PageHeroBanner({
  id,
  image,
  imageAlt,
  kicker,
  title,
  subtitle,
  accentTone = 'navy',
  rightSlot,
}: PageHeroBannerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [hasError, setHasError] = useState(false);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-4%', '10%']);

  const kickerBarColor =
    accentTone === 'emerald'
      ? 'bg-[#24C284]'
      : accentTone === 'gold'
        ? 'bg-[#F6C84C]'
        : 'bg-[#5D9CEC]';

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden rounded-2xl border border-[#DCE3EC] bg-[#071B36] shadow-[0_20px_48px_-18px_rgba(11,37,71,0.3)] dark:border-[#1E324D] dark:shadow-[0_22px_50px_-18px_rgba(0,0,0,0.68)]"
    >
      {!hasError ? (
        <motion.img
          src={image}
          alt={imageAlt}
          referrerPolicy="no-referrer"
          decoding="async"
          initial={prefersReduced ? false : { scale: 1.07, opacity: 0.85 }}
          animate={{ scale: 1.02, opacity: 1 }}
          transition={{ duration: 0.9, ease: INSTITUTIONAL_EASE }}
          style={prefersReduced ? undefined : { y }}
          onError={() => setHasError(true)}
          className="pointer-events-none absolute inset-0 z-0 h-[114%] w-full object-cover object-center will-change-transform"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0 flex items-center justify-end bg-[linear-gradient(135deg,#071B36_0%,#164B8C_65%,#087A4B_100%)] p-10 text-white/25"
        >
          <Building2 className="h-28 w-28" />
        </div>
      )}

      {/* Subtle rotating geometric lattice */}
      <HeroGeometricLattice />

      {/* Measured deep royal-navy scrim for >= 4.5:1 legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(90deg,rgba(7,27,54,0.9)_0%,rgba(11,37,71,0.74)_48%,rgba(11,37,71,0.34)_100%)] rtl:bg-[linear-gradient(270deg,rgba(7,27,54,0.9)_0%,rgba(11,37,71,0.74)_48%,rgba(11,37,71,0.34)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(180deg,rgba(7,22,44,0.22)_0%,rgba(7,22,44,0.48)_100%)]"
      />

      <div className="relative z-10 flex flex-col justify-between gap-6 px-6 py-9 sm:px-9 sm:py-11 lg:flex-row lg:items-end">
        <div className="max-w-2xl space-y-3">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.42, ease: INSTITUTIONAL_EASE }}
            className="flex items-center gap-2.5"
          >
            <span className={`h-1.5 w-8 rounded-full ${kickerBarColor}`} aria-hidden="true" />
            <p className="text-xs font-semibold tracking-wide text-[#E6EEF8] sm:text-sm">
              {kicker}
            </p>
          </motion.div>

          <motion.h1
            id={id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.06, ease: INSTITUTIONAL_EASE }}
            className="text-balance text-2xl font-extrabold leading-tight tracking-tight text-white [text-shadow:0_2px_16px_rgba(0,0,0,0.42)] sm:text-3xl lg:text-4xl"
          >
            {title}
          </motion.h1>

          {subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.46, delay: 0.14, ease: INSTITUTIONAL_EASE }}
              className="max-w-xl text-sm leading-relaxed text-[#DCE7F4] [text-shadow:0_1px_10px_rgba(0,0,0,0.35)] sm:text-base"
            >
              {subtitle}
            </motion.p>
          )}
        </div>

        {rightSlot && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease: INSTITUTIONAL_EASE }}
            className="hidden shrink-0 lg:block"
          >
            {rightSlot}
          </motion.div>
        )}
      </div>

      {/* Institutional royal navy / gold / emerald accent ribbon */}
      <div className="relative z-10 grid h-[3px] w-full grid-cols-3" aria-hidden="true">
        <span className="bg-[#0B2547]" />
        <span className="bg-[#C8962E]" />
        <span className="bg-[#087A4B]" />
      </div>
    </div>
  );
}
