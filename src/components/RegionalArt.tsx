import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface RegionalImageFrameProps {
  src: string;
  alt: string;
  aspectClass?: string;
  accentColor?: string;
  objectPositionClass?: string;
}

export function RegionalImageFrame({
  src,
  alt,
  aspectClass = 'aspect-[16/10]',
  accentColor = '#164B8C',
  objectPositionClass = 'object-center',
}: RegionalImageFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative w-full overflow-hidden bg-[#0F2440] ${aspectClass}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] ${objectPositionClass}`}
        />
      ) : (
        <div
          className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center text-white"
          style={{
            background: `linear-gradient(135deg, #0F2440 0%, ${accentColor} 100%)`,
          }}
        >
          <Building2 className="h-7 w-7 text-white/80" aria-hidden="true" />
          <p className="max-w-xs text-xs font-medium text-white/90">{alt}</p>
        </div>
      )}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#0F2440]/25 to-transparent"
        aria-hidden="true"
      />
    </div>
  );
}

export function ZelligeSectionDivider() {
  return (
    <div className="flex items-center gap-4 py-1" aria-hidden="true">
      <div className="h-px flex-1 bg-[#DCE3EC] dark:bg-[#1E324D]" />
      <svg
        width="104"
        height="20"
        viewBox="0 0 104 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <path
          d="M4 10L12 4L20 10L12 16L4 10Z"
          className="fill-white stroke-[#164B8C] dark:fill-[#0E1F38] dark:stroke-[#5D9CEC]"
          strokeWidth="1.4"
        />
        <path
          d="M24 6L30 10L24 14"
          className="stroke-[#087A4B] dark:stroke-[#24C284]"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        <g transform="translate(52 10)">
          <rect
            x="-6"
            y="-6"
            width="12"
            height="12"
            className="fill-white stroke-[#164B8C] dark:fill-[#0E1F38] dark:stroke-[#5D9CEC]"
            strokeWidth="1.3"
          />
          <rect
            x="-6"
            y="-6"
            width="12"
            height="12"
            transform="rotate(45)"
            className="stroke-[#C62838] dark:stroke-[#F05D6B]"
            strokeWidth="1.3"
            fill="none"
          />
          <circle cx="0" cy="0" r="2.2" className="fill-[#087A4B] dark:fill-[#24C284]" />
        </g>

        <path
          d="M80 6L74 10L80 14"
          className="stroke-[#087A4B] dark:stroke-[#24C284]"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M84 10L92 4L100 10L92 16L84 10Z"
          className="fill-white stroke-[#164B8C] dark:fill-[#0E1F38] dark:stroke-[#5D9CEC]"
          strokeWidth="1.4"
        />
      </svg>
      <div className="h-px flex-1 bg-[#DCE3EC] dark:bg-[#1E324D]" />
    </div>
  );
}

export function HeroGeometricLattice() {
  return (
    <svg
      viewBox="0 0 320 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="pointer-events-none absolute -end-10 -bottom-10 h-64 w-64 opacity-20 sm:h-80 sm:w-80"
      aria-hidden="true"
    >
      <g transform="translate(160 160)" stroke="#FFFFFF" strokeWidth="1">
        <rect x="-90" y="-90" width="180" height="180" />
        <rect x="-90" y="-90" width="180" height="180" transform="rotate(45)" />
        <rect x="-62" y="-62" width="124" height="124" stroke="#7CC0FF" />
        <rect
          x="-62"
          y="-62"
          width="124"
          height="124"
          transform="rotate(45)"
          stroke="#6FE3B2"
        />
        <circle cx="0" cy="0" r="34" stroke="#FFFFFF" strokeDasharray="4 4" />
        <path d="M-120 0H120M0 -120V120" strokeOpacity="0.45" />
      </g>
    </svg>
  );
}

export function CasablancaSkylineVector({ ariaLabel }: { ariaLabel: string }) {
  return (
    <svg
      viewBox="0 0 420 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full max-w-[380px]"
      role="img"
      aria-label={ariaLabel}
    >
      <line
        x1="8"
        y1="84"
        x2="412"
        y2="84"
        className="stroke-[#DCE3EC] dark:stroke-[#243B59]"
        strokeWidth="1.5"
      />

      <path
        d="M12 78C24 72 36 84 48 78C60 72 72 84 84 78"
        className="stroke-[#164B8C] dark:stroke-[#5D9CEC]"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M18 84C30 79 42 89 54 84"
        className="stroke-[#087A4B] dark:stroke-[#24C284]"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.75"
      />

      <rect
        x="86"
        y="22"
        width="22"
        height="62"
        rx="1.5"
        className="fill-[#164B8C]/10 stroke-[#164B8C] dark:fill-[#5D9CEC]/15 dark:stroke-[#5D9CEC]"
        strokeWidth="1.6"
      />
      <rect
        x="91"
        y="13"
        width="12"
        height="9"
        className="fill-[#087A4B]/20 stroke-[#087A4B] dark:fill-[#24C284]/20 dark:stroke-[#24C284]"
        strokeWidth="1.4"
      />
      <path
        d="M97 7L97 13"
        className="stroke-[#C62838] dark:stroke-[#F05D6B]"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <rect x="91" y="31" width="12" height="7" rx="1" className="fill-[#087A4B] dark:fill-[#24C284]" />
      <path
        d="M108 58H154V84H108V58Z"
        className="fill-white stroke-[#164B8C] dark:fill-[#0E1F38] dark:stroke-[#5D9CEC]"
        strokeWidth="1.5"
      />
      <path d="M106 58L131 48L156 58H106Z" className="fill-[#087A4B] dark:fill-[#24C284]" />
      <path
        d="M117 84V74C117 71.2 119.2 69 122 69C124.8 69 127 71.2 127 74V84"
        className="stroke-[#164B8C] dark:stroke-[#5D9CEC]"
        strokeWidth="1.3"
      />
      <path
        d="M135 84V74C135 71.2 137.2 69 140 69C142.8 69 145 71.2 145 74V84"
        className="stroke-[#164B8C] dark:stroke-[#5D9CEC]"
        strokeWidth="1.3"
      />

      <path
        d="M174 84L188 18L206 18L220 84H174Z"
        className="fill-[#164B8C]/10 stroke-[#164B8C] dark:fill-[#5D9CEC]/15 dark:stroke-[#5D9CEC]"
        strokeWidth="1.6"
      />
      <path
        d="M197 18V84"
        className="stroke-[#164B8C] dark:stroke-[#5D9CEC]"
        strokeWidth="1.1"
        strokeDasharray="3 3"
      />
      <path
        d="M183 46H211M179 64H215"
        className="stroke-[#164B8C] dark:stroke-[#5D9CEC]"
        strokeWidth="1.1"
      />
      <rect
        x="226"
        y="34"
        width="24"
        height="50"
        rx="1.5"
        className="fill-white stroke-[#164B8C] dark:fill-[#0E1F38] dark:stroke-[#5D9CEC]"
        strokeWidth="1.5"
      />
      <line x1="232" y1="44" x2="244" y2="44" className="stroke-[#087A4B] dark:stroke-[#24C284]" strokeWidth="1.5" />
      <line x1="232" y1="54" x2="244" y2="54" className="stroke-[#087A4B] dark:stroke-[#24C284]" strokeWidth="1.5" />
      <line x1="232" y1="64" x2="244" y2="64" className="stroke-[#C62838] dark:stroke-[#F05D6B]" strokeWidth="1.5" />

      <path d="M268 84V44H306V84" className="stroke-[#087A4B] dark:stroke-[#24C284]" strokeWidth="1.6" />
      <path
        d="M262 50H314"
        className="stroke-[#087A4B] dark:stroke-[#24C284]"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M276 84V62H298V84"
        className="fill-[#087A4B]/10 stroke-[#087A4B] dark:fill-[#24C284]/15 dark:stroke-[#24C284]"
        strokeWidth="1.3"
      />
      <circle cx="287" cy="72" r="4" className="stroke-[#C62838] dark:stroke-[#F05D6B]" strokeWidth="1.4" />

      <path
        d="M326 68L350 42L376 54L398 26"
        className="stroke-[#C62838] dark:stroke-[#F05D6B]"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M326 68L358 72L398 56"
        className="stroke-[#164B8C] dark:stroke-[#5D9CEC]"
        strokeWidth="1.3"
        strokeDasharray="3 3"
      />
      <circle
        cx="326"
        cy="68"
        r="4"
        className="fill-white stroke-[#164B8C] dark:fill-[#0E1F38] dark:stroke-[#5D9CEC]"
        strokeWidth="1.8"
      />
      <circle
        cx="350"
        cy="42"
        r="4.5"
        className="fill-white stroke-[#C62838] dark:fill-[#0E1F38] dark:stroke-[#F05D6B]"
        strokeWidth="1.8"
      />
      <circle
        cx="376"
        cy="54"
        r="4"
        className="fill-white stroke-[#087A4B] dark:fill-[#0E1F38] dark:stroke-[#24C284]"
        strokeWidth="1.8"
      />
      <circle cx="398" cy="26" r="5" className="fill-[#164B8C] dark:fill-[#5D9CEC]" />
      <circle cx="398" cy="56" r="3.5" className="fill-[#087A4B] dark:fill-[#24C284]" />
    </svg>
  );
}

interface PillarEmblemProps {
  tone: 'blue' | 'red' | 'green';
}

export function PillarGeometricEmblem({ tone }: PillarEmblemProps) {
  const strokeClass =
    tone === 'blue'
      ? 'stroke-[#164B8C] dark:stroke-[#5D9CEC]'
      : tone === 'red'
        ? 'stroke-[#C62838] dark:stroke-[#F05D6B]'
        : 'stroke-[#087A4B] dark:stroke-[#24C284]';
  const fillSoftClass =
    tone === 'blue'
      ? 'fill-[#164B8C]/[0.08] dark:fill-[#5D9CEC]/15'
      : tone === 'red'
        ? 'fill-[#C62838]/[0.08] dark:fill-[#F05D6B]/15'
        : 'fill-[#087A4B]/[0.08] dark:fill-[#24C284]/15';
  const fillSolidClass =
    tone === 'blue'
      ? 'fill-[#164B8C] dark:fill-[#5D9CEC]'
      : tone === 'red'
        ? 'fill-[#C62838] dark:fill-[#F05D6B]'
        : 'fill-[#087A4B] dark:fill-[#24C284]';

  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        x="7"
        y="7"
        width="18"
        height="18"
        rx="2"
        className={`${strokeClass} ${fillSoftClass}`}
        strokeWidth="1.5"
      />
      <rect
        x="7"
        y="7"
        width="18"
        height="18"
        rx="2"
        transform="rotate(45 16 16)"
        className={strokeClass}
        strokeWidth="1.3"
      />
      <circle cx="16" cy="16" r="3" className={fillSolidClass} />
    </svg>
  );
}
