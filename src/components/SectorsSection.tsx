import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Factory, GitCompareArrows, Landmark, Sprout } from 'lucide-react';
import type { SectorId, SectorLensId, SectorModuleCopy } from '../data/sectorModels';
import { INSTITUTIONAL_EASE, ScrollReveal } from './InstitutionalMotion';

interface SectorsSectionProps {
  data: SectorModuleCopy;
  onSelectSector: (sectorId: SectorId) => void;
  onOpenCompare: () => void;
}

const CARD_BG_BY_SECTOR: Record<SectorId, string> = {
  primaire: 'bg-[#3f6a58]',
  secondaire: 'bg-[#4a607a]',
  tertiaire: 'bg-[#52607d]',
};

const ICON_BY_SECTOR = {
  primaire: Sprout,
  secondaire: Factory,
  tertiaire: Landmark,
};

export function SectorsSection({ data, onSelectSector, onOpenCompare }: SectorsSectionProps) {
  const [activeLens, setActiveLens] = useState<SectorLensId>('overview');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="secteurs" aria-labelledby="secteurs-title" className="space-y-6">
      {/* Header with 48px x 4px rounded accent bar */}
      <div className="space-y-3">
        <div>
          <h2
            id="secteurs-title"
            className="text-balance text-2xl font-extrabold tracking-tight text-[#0F2440] sm:text-3xl dark:text-[#EDF3FA]"
          >
            {data.landing.sectionTitle}
          </h2>
          <div
            className="mt-2 h-1 w-14 rounded-full bg-[linear-gradient(90deg,#0B2547_0%,#C8962E_100%)] dark:bg-[linear-gradient(90deg,#5D9CEC_0%,#F6C84C_100%)]"
            aria-hidden="true"
          />
        </div>
        <p className="max-w-2xl text-sm leading-relaxed text-[#44556B] dark:text-[#B6C7DC]">
          {data.landing.sectionSubtitle}
        </p>
      </div>

      {/* Lens Toggle Tabs */}
      <div
        className="flex flex-wrap items-center gap-2"
        role="tablist"
        aria-label={data.landing.sectionTitle}
      >
        {data.landing.lenses.map((lens) => {
          const isActive = activeLens === lens.id;
          return (
            <button
              key={lens.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveLens(lens.id)}
              className={`relative min-h-[38px] rounded-lg px-4 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B8C] ${
                isActive
                  ? 'text-white dark:text-[#091526]'
                  : 'border border-[#CBD5E1] bg-white text-[#334863] hover:border-[#164B8C]/60 hover:text-[#0B2547] dark:border-[#243B59] dark:bg-[#0E1F38] dark:text-[#B6C7DC] dark:hover:border-[#5D9CEC]/60 dark:hover:text-[#EDF3FA]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="sector-lens-active"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  aria-hidden="true"
                  className="absolute inset-0 rounded-lg bg-[#0B2547] shadow-sm dark:bg-[#5D9CEC]"
                />
              )}
              <span className="relative z-10">{lens.label}</span>
            </button>
          );
        })}
      </div>

      {/* 3-Column Animated Split-Card Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {data.order.map((sectorId, index) => {
          const sector = data.sectors[sectorId];
          const lensData = sector.lenses[activeLens];
          const MetricIcon = ICON_BY_SECTOR[sectorId];
          const bgClass = CARD_BG_BY_SECTOR[sectorId];
          const hasImageError = failedImages[sectorId];

          return (
            <ScrollReveal key={sectorId} delay={index * 0.08} className="h-full">
              <motion.button
                type="button"
                onClick={() => onSelectSector(sectorId)}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.99 }}
                transition={{ type: 'spring', stiffness: 340, damping: 26 }}
                className="group flex h-full w-full flex-col overflow-hidden rounded-2xl text-start shadow-[0_12px_28px_-12px_rgba(11,37,71,0.24)] transition-shadow duration-200 hover:shadow-[0_24px_46px_-16px_rgba(11,37,71,0.34)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B8C] dark:shadow-[0_12px_30px_-12px_rgba(0,0,0,0.55)]"
              >
                {/* Top ~55% edge-to-edge photograph */}
                <div className={`relative h-60 w-full shrink-0 overflow-hidden ${bgClass}`}>
                  {!hasImageError ? (
                    <img
                      src={sector.image}
                      alt={sector.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [sectorId]: true,
                        }))
                      }
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-black/20 to-black/40 p-6 text-white/90">
                      <MetricIcon className="h-9 w-9" aria-hidden="true" />
                      <span className="text-xs font-semibold">{sector.shortName}</span>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/40 to-transparent"
                  />
                </div>

                {/* Bottom ~45% solid muted tinted color block with gold hairline top */}
                <div className={`relative flex min-h-[208px] flex-1 flex-col justify-between p-6 text-white ${bgClass}`}>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-[#F6C84C] transition-transform duration-300 ease-out group-hover:scale-x-100 rtl:origin-right"
                  />
                  <div>
                    <p className="text-xs font-medium tracking-wide text-[#F6C84C]">
                      {sector.shortName}
                    </p>
                    <h3 className="mt-1 text-lg font-bold leading-snug text-white">
                      {sector.fullTitle}
                    </h3>
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={`${sectorId}-${activeLens}`}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2, ease: INSTITUTIONAL_EASE }}
                        className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-white/92"
                      >
                        {lensData.summary}
                      </motion.p>
                    </AnimatePresence>
                  </div>

                  {/* Card Footer Row */}
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/20 pt-3.5">
                    <span className="inline-flex min-w-0 items-center gap-2 text-xs font-semibold text-white">
                      <MetricIcon
                        className="h-4 w-4 shrink-0 text-[#F6C84C] transition-transform duration-200 group-hover:scale-110"
                        aria-hidden="true"
                      />
                      <span className="font-mono-tabular truncate">{lensData.metric}</span>
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-white whitespace-nowrap transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                      <span>{data.landing.exploreLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </motion.button>
            </ScrollReveal>
          );
        })}
      </div>

      {/* Centered Bottom Action */}
      <div className="flex justify-center pt-2">
        <button
          type="button"
          onClick={onOpenCompare}
          className="btn-institutional-sheen inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#0B2547] bg-[#0B2547] px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#164B8C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B8C] dark:border-[#5D9CEC] dark:bg-[#2566B5] dark:hover:bg-[#3175C8]"
        >
          <GitCompareArrows className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{data.landing.compareButtonLabel}</span>
        </button>
      </div>
    </section>
  );
}
