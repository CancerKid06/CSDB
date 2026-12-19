import { useState } from 'react';
import { ArrowRight, Factory, GitCompareArrows, Landmark, Sprout } from 'lucide-react';
import type { SectorId, SectorLensId, SectorModuleCopy } from '../data/sectorModels';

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
            className="mt-2 h-1 w-12 rounded-full bg-[#164B8C] dark:bg-[#5D9CEC]"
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
              className={`min-h-[38px] rounded-lg border px-4 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B8C] ${
                isActive
                  ? 'border-[#164B8C] bg-[#164B8C] text-white dark:border-[#5D9CEC] dark:bg-[#5D9CEC] dark:text-[#091526]'
                  : 'border-[#CBD5E1] bg-white text-[#334863] hover:border-[#164B8C]/60 hover:text-[#0F2440] dark:border-[#243B59] dark:bg-[#0E1F38] dark:text-[#B6C7DC] dark:hover:border-[#5D9CEC]/60 dark:hover:text-[#EDF3FA]'
              }`}
            >
              {lens.label}
            </button>
          );
        })}
      </div>

      {/* 3-Column Static Asymmetric Split-Card Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {data.order.map((sectorId) => {
          const sector = data.sectors[sectorId];
          const lensData = sector.lenses[activeLens];
          const MetricIcon = ICON_BY_SECTOR[sectorId];
          const bgClass = CARD_BG_BY_SECTOR[sectorId];
          const hasImageError = failedImages[sectorId];

          return (
            <button
              key={sectorId}
              type="button"
              onClick={() => onSelectSector(sectorId)}
              className="group flex h-full flex-col overflow-hidden rounded-2xl text-start shadow-[0_10px_26px_-12px_rgba(15,36,64,0.22)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_36px_-14px_rgba(15,36,64,0.32)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B8C] dark:shadow-[0_12px_30px_-12px_rgba(0,0,0,0.55)]"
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
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-black/20 to-black/40 p-6 text-white/90">
                    <MetricIcon className="h-9 w-9" aria-hidden="true" />
                    <span className="text-xs font-semibold">{sector.shortName}</span>
                  </div>
                )}
              </div>

              {/* Bottom ~45% solid muted tinted color block */}
              <div className={`flex min-h-[204px] flex-1 flex-col justify-between p-6 text-white ${bgClass}`}>
                <div>
                  <p className="text-xs font-medium tracking-wide text-white/80">
                    {sector.shortName}
                  </p>
                  <h3 className="mt-1 text-lg font-bold leading-snug text-white">
                    {sector.fullTitle}
                  </h3>
                  <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-white/90 transition-opacity duration-200">
                    {lensData.summary}
                  </p>
                </div>

                {/* Card Footer Row */}
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/20 pt-3.5">
                  <span className="inline-flex min-w-0 items-center gap-2 text-xs font-semibold text-white">
                    <MetricIcon className="h-4 w-4 shrink-0 text-white/90" aria-hidden="true" />
                    <span className="font-mono-tabular truncate">{lensData.metric}</span>
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-white whitespace-nowrap transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5">
                    <span>{data.landing.exploreLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Centered Bottom Action */}
      <div className="flex justify-center pt-2">
        <button
          type="button"
          onClick={onOpenCompare}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#164B8C] bg-white px-6 py-2.5 text-sm font-semibold text-[#164B8C] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#164B8C] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B8C] dark:border-[#5D9CEC] dark:bg-[#0E1F38] dark:text-[#63A4F5] dark:hover:bg-[#5D9CEC] dark:hover:text-[#091526]"
        >
          <GitCompareArrows className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{data.landing.compareButtonLabel}</span>
        </button>
      </div>
    </section>
  );
}
