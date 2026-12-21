import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

export const INSTITUTIONAL_EASE = [0.16, 1, 0.3, 1] as const;

export function ReadingProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none h-[2.5px] w-full origin-left bg-[linear-gradient(90deg,#164B8C_0%,#C8962E_52%,#087A4B_100%)] rtl:origin-right dark:bg-[linear-gradient(90deg,#5D9CEC_0%,#F6C84C_52%,#24C284_100%)]"
    />
  );
}

interface PageTransitionProps {
  transitionKey: string;
  children: ReactNode;
}

export function PageTransition({ transitionKey, children }: PageTransitionProps) {
  return (
    <motion.div
      key={transitionKey}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: INSTITUTIONAL_EASE }}
    >
      {children}
    </motion.div>
  );
}

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function ScrollReveal({
  children,
  delay = 0,
  y = 18,
  className = '',
}: ScrollRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.48, delay, ease: INSTITUTIONAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface HeroParallaxBackdropProps {
  src: string;
  alt: string;
}

export function HeroParallaxBackdrop({ src, alt }: HeroParallaxBackdropProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1.02, 1.09]);

  return (
    <div ref={containerRef} className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <motion.img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        decoding="sync"
        fetchPriority="high"
        initial={prefersReduced ? false : { scale: 1.07, opacity: 0.88 }}
        animate={{ scale: 1.02, opacity: 1 }}
        transition={{ duration: 1.05, ease: INSTITUTIONAL_EASE }}
        style={prefersReduced ? undefined : { y, scale }}
        className="h-full w-full object-cover object-[72%_44%] will-change-transform sm:object-[68%_42%]"
      />
    </div>
  );
}

interface ParsedMetric {
  prefix: string;
  target: number;
  decimals: number;
  decimalChar: ',' | '.';
  thousandsSep: string;
  suffix: string;
}

function parseMetricString(raw: string): ParsedMetric | null {
  const match = raw.match(/^([^\d]*)(\d[\d\s\u00A0\u202F.,]*)(.*)$/);
  if (!match) return null;
  const [, prefix, numToken, suffix] = match;
  // Avoid animating ranges like "250 000–480 000" or ratios with slashes
  if (/^\s*[–—\-/]\s*\d/.test(suffix)) return null;

  const trimmed = numToken.trim();
  if (!trimmed) return null;

  const spaceMatch = trimmed.match(/[\s\u00A0\u202F]/);
  let decimalChar: ',' | '.' = '.';
  let decimals = 0;
  let thousandsSep = spaceMatch ? spaceMatch[0] : '';

  const lastComma = trimmed.lastIndexOf(',');
  const lastDot = trimmed.lastIndexOf('.');

  let normalized = trimmed.replace(/[\s\u00A0\u202F]/g, '');
  if (lastComma > lastDot) {
    const fracLen = trimmed.length - lastComma - 1;
    if (fracLen === 3 && !spaceMatch && lastDot === -1) {
      normalized = normalized.replace(/,/g, '');
      thousandsSep = ',';
    } else {
      decimalChar = ',';
      decimals = fracLen;
      normalized = normalized.replace(/\./g, '').replace(',', '.');
    }
  } else if (lastDot > lastComma) {
    const fracLen = trimmed.length - lastDot - 1;
    if (fracLen === 3 && !spaceMatch && lastComma === -1) {
      normalized = normalized.replace(/\./g, '');
      thousandsSep = '.';
    } else {
      decimalChar = '.';
      decimals = fracLen;
      normalized = normalized.replace(/,/g, '');
    }
  }

  const target = Number.parseFloat(normalized);
  if (!Number.isFinite(target)) return null;

  return { prefix, target, decimals, decimalChar, thousandsSep, suffix };
}

function formatAnimatedNumber(value: number, spec: ParsedMetric): string {
  const fixed = value.toFixed(spec.decimals);
  const [intPart, fracPart] = fixed.split('.');
  const groupedInt = spec.thousandsSep
    ? intPart.replace(/\B(?=(\d{3})+(?!\d))/g, spec.thousandsSep)
    : intPart;
  const numberText = fracPart ? `${groupedInt}${spec.decimalChar}${fracPart}` : groupedInt;
  return `${spec.prefix}${numberText}${spec.suffix}`;
}

export function AnimatedStatValue({ value, delay = 0 }: { value: string; delay?: number }) {
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const spec = parseMetricString(value);
    if (!spec || prefersReduced) {
      setDisplay(value);
      return;
    }

    let rafId = 0;
    let timerId = 0;
    const duration = 900;

    timerId = window.setTimeout(() => {
      const start = performance.now();
      const step = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        if (progress >= 1) {
          setDisplay(value);
          return;
        }
        setDisplay(formatAnimatedNumber(spec.target * eased, spec));
        rafId = window.requestAnimationFrame(step);
      };
      rafId = window.requestAnimationFrame(step);
    }, Math.round(delay * 1000));

    return () => {
      window.clearTimeout(timerId);
      window.cancelAnimationFrame(rafId);
    };
  }, [value, delay, prefersReduced]);

  return <>{display}</>;
}
