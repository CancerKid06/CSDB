import { useEffect, useRef, useState } from 'react';
import { ArrowRight, MapPin, X } from 'lucide-react';
import type { ProvinceId, SectorId } from '../data/sectorModels';
import {
  REGIONAL_MAP_VIEWBOX,
  REGIONAL_TERRITORY_SHAPES,
  type RegionalMapCopy,
} from '../data/regionalTerritories';

import type { LanguageCode } from '../data/translations';
import { OBSERVATORY_COPY } from '../data/observatoryCopy';
import {
  formatLocalePercent,
  getLatestProvinceRate,
  type HcpProvincesData,
} from '../data/observatoryTypes';

interface RegionalOverviewMapProps {
  copy: RegionalMapCopy;
  lang?: LanguageCode;
  hcpData?: HcpProvincesData | null;
  onNavigateToSector: (sectorId: SectorId) => void;
}


const ACCENT_TONE_TEXT: Record<'blue' | 'green' | 'orange', string> = {
  blue: 'text-[#164B8C] dark:text-[#63A4F5]',
  green: 'text-[#087A4B] dark:text-[#34D399]',
  orange: 'text-[#C2410C] dark:text-[#FB923C]',
};

export function RegionalOverviewMap({
  copy,
  lang = 'fr',
  hcpData = null,
  onNavigateToSector,
}: RegionalOverviewMapProps) {
  const hcpCopy = OBSERVATORY_COPY[lang].hcpProvinces;
  const [selectedId, setSelectedId] = useState<ProvinceId | null>(null);
  const [stageSize, setStageSize] = useState<{ width: number; height: number }>({
    width: 900,
    height: 540,
  });

  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [cardHeight, setCardHeight] = useState<number>(300);

  const activeId: ProvinceId | null = selectedId;

  const activeShape = activeId
    ? REGIONAL_TERRITORY_SHAPES.find((t) => t.id === activeId) ?? null
    : null;
  const activeText = activeId ? copy.territories[activeId] : null;
  const activeHcp = activeId ? getLatestProvinceRate(hcpData, activeId) : null;

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setStageSize({ width: rect.width, height: rect.height });
      }
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!cardRef.current) return;
    const h = cardRef.current.getBoundingClientRect().height;
    if (h > 0) setCardHeight(h);
  }, [activeId, copy]);

  useEffect(() => {
    if (!activeId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeId]);

  const handleCloseCard = () => {
    setSelectedId(null);
  };

  const handleTerritoryClick = (id: ProvinceId) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  // Compute clamped floating card coordinates inside map stage on >= 640px
  const isCompactViewport = stageSize.width < 640;
  let cardStyle: { left: number; top: number; width: number } | undefined;

  if (activeShape && !isCompactViewport) {
    const cardW = Math.min(356, Math.max(290, stageSize.width * 0.42));
    const cardH = cardHeight || 295;
    const pad = 12;

    // SVG scales uniformly via preserveAspectRatio="xMidYMid meet" inside the stage
    const scale = Math.min(
      stageSize.width / REGIONAL_MAP_VIEWBOX.width,
      stageSize.height / REGIONAL_MAP_VIEWBOX.height,
    );
    const renderedW = REGIONAL_MAP_VIEWBOX.width * scale;
    const renderedH = REGIONAL_MAP_VIEWBOX.height * scale;
    const offsetX = (stageSize.width - renderedW) / 2;
    const offsetY = (stageSize.height - renderedH) / 2;

    const anchorX = offsetX + activeShape.cx * scale;
    const anchorY = offsetY + activeShape.cy * scale;

    // Position card near selection (offset gently without covering centroid too much)
    const preferRight = anchorX < stageSize.width * 0.55;
    const rawLeft = preferRight ? anchorX + 18 : anchorX - cardW - 18;
    const rawTop =
      anchorY > stageSize.height * 0.52 ? anchorY - cardH - 14 : anchorY - 24;

    const clampedLeft = Math.max(pad, Math.min(rawLeft, stageSize.width - cardW - pad));
    const clampedTop = Math.max(pad, Math.min(rawTop, stageSize.height - cardH - pad));

    cardStyle = {
      left: Math.round(clampedLeft),
      top: Math.round(clampedTop),
      width: Math.round(cardW),
    };
  }

  return (
    <section
      id="carte-region"
      aria-labelledby="regional-map-title"
      className="space-y-6"
    >
      {/* Header with harmonized light-blue / light-green / orange accent bar */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div className="max-w-3xl space-y-2">
          <div className="flex items-center gap-2.5">
            <span
              className="inline-flex h-1.5 w-10 overflow-hidden rounded-full bg-[#DCE3EC] dark:bg-[#1E324D]"
              aria-hidden="true"
            >
              <span className="w-1/3 bg-[#60A5FA]" />
              <span className="w-1/3 bg-[#34D399]" />
              <span className="w-1/3 bg-[#FB923C]" />
            </span>
            <p className="text-xs font-semibold text-[#5B708B] dark:text-[#9FB3CA]">
              {copy.sectionKicker}
            </p>
          </div>
          <h2
            id="regional-map-title"
            className="text-balance text-2xl font-extrabold tracking-tight text-[#0F2440] sm:text-3xl dark:text-[#EDF3FA]"
          >
            {copy.sectionTitle}
          </h2>
          <p className="text-sm leading-relaxed text-[#44556B] dark:text-[#B6C7DC]">
            {copy.sectionSubtitle}
          </p>
        </div>

        {/* Harmonized Legend: Light Blue, Light Green, Orange */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[#5B708B] dark:text-[#9FB3CA]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#3B82F6]" aria-hidden="true" />
            <span>{copy.sectorNames.tertiaire}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FB923C]" aria-hidden="true" />
            <span>{copy.sectorNames.secondaire}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#34D399]" aria-hidden="true" />
            <span>{copy.sectorNames.primaire}</span>
          </span>
        </div>
      </div>

      {/* Main Map Surface */}
      <div className="rounded-2xl border border-[#DCE3EC] bg-[#FAFBFD] p-4 sm:p-6 dark:border-[#1E324D] dark:bg-[#0B192E]">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5B708B] dark:text-[#9FB3CA]">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <MapPin className="h-3.5 w-3.5 text-[#087A4B] dark:text-[#34D399]" aria-hidden="true" />
            <span>{copy.interactionHint}</span>
          </span>
          <span className="font-mono-tabular">
            {copy.legendPrefecture} · {copy.legendProvince}
          </span>
        </div>

        {/* Interactive SVG Stage + Clamped Floating Info Card */}
        <div
          ref={stageRef}
          className="relative mx-auto flex min-h-[300px] w-full items-center justify-center rounded-xl border border-[#EDF1F6] bg-[#FCFCFA] p-2 sm:min-h-[470px] sm:p-4 dark:border-[#1E324D] dark:bg-[#091526]"
        >
          <svg
            viewBox={`0 0 ${REGIONAL_MAP_VIEWBOX.width} ${REGIONAL_MAP_VIEWBOX.height}`}
            className="h-auto max-h-[520px] w-full select-none"
            role="img"
            aria-label={copy.mapAriaLabel}
          >
            {REGIONAL_TERRITORY_SHAPES.map((shape) => {
              const info = copy.territories[shape.id];
              const isActive = activeId === shape.id;

              return (
                <path
                  key={shape.id}
                  d={shape.svgPath}
                  role="button"
                  tabIndex={0}
                  aria-label={`${info.name} (${info.kindLabel})`}
                  aria-pressed={selectedId === shape.id}
                  onClick={() => handleTerritoryClick(shape.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleTerritoryClick(shape.id);
                    }
                  }}
                  strokeWidth={isActive ? 2.6 : 1.8}
                  strokeLinejoin="round"
                  className={`cursor-pointer transition-colors duration-150 focus:outline-none ${
                    isActive
                      ? 'fill-[#087A4B] stroke-white dark:fill-[#0A9159] dark:stroke-[#EDF3FA]'
                      : 'fill-[#1B9E6A] stroke-white hover:fill-[#0A9159] dark:fill-[#146B49] dark:stroke-[#091526] dark:hover:fill-[#087A4B]'
                  }`}
                />
              );
            })}
          </svg>

          {/* Anchored Floating Info Card (Desktop / Tablet inside clamped stage) */}
          {activeShape && activeText && !isCompactViewport && cardStyle && (
            <div
              ref={cardRef}
              role="dialog"
              aria-label={activeText.name}
              style={{
                left: `${cardStyle.left}px`,
                top: `${cardStyle.top}px`,
                width: `${cardStyle.width}px`,
              }}
              className="absolute z-20 overflow-hidden rounded-lg border border-[#CBD5E1] bg-white shadow-[0_18px_40px_-10px_rgba(15,36,64,0.28)] transition-opacity duration-150 dark:border-[#2C4669] dark:bg-[#0E1F38] dark:shadow-[0_18px_40px_-10px_rgba(0,0,0,0.65)]"
            >
              {/* Soft emerald card header with uppercase title and close × */}
              <div className="flex items-center justify-between gap-3 border-b border-[#D1E5DB] bg-[#EBF5F0] px-4 py-2.5 dark:border-[#1E3A33] dark:bg-[#0D2B22]">
                <h3 className="truncate text-sm font-bold tracking-wide text-[#087A4B] uppercase dark:text-[#34D399]">
                  {activeText.uppercaseName}
                </h3>
                <button
                  type="button"
                  onClick={handleCloseCard}
                  aria-label={copy.closeLabel}
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[#44556B] transition-colors hover:bg-white/70 hover:text-[#0F2440] focus-visible:outline-2 focus-visible:outline-[#087A4B] dark:text-[#B6C7DC] dark:hover:bg-[#0E1F38] dark:hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Card Body: exact 5 labeled rows */}
              <dl className="space-y-2 px-4 py-3 text-xs leading-relaxed">
                <div>
                  <dt className="inline font-bold text-[#087A4B] dark:text-[#34D399]">
                    {copy.fields.superficie}:{' '}
                  </dt>
                  <dd className="font-mono-tabular inline text-[#0F2440] dark:text-[#EDF3FA]">
                    {activeText.superficie}
                  </dd>
                </div>

                <div>
                  <dt className="inline font-bold text-[#087A4B] dark:text-[#34D399]">
                    {copy.fields.population}:{' '}
                  </dt>
                  <dd className="font-mono-tabular inline text-[#0F2440] dark:text-[#EDF3FA]">
                    {activeText.population}
                  </dd>
                </div>

                <div>
                  <dt className="inline font-bold text-[#087A4B] dark:text-[#34D399]">
                    {copy.fields.climat}:{' '}
                  </dt>
                  <dd className="inline text-[#0F2440] dark:text-[#EDF3FA]">
                    {activeText.climat}
                  </dd>
                </div>

                <div>
                  <dt className="inline font-bold text-[#087A4B] dark:text-[#34D399]">
                    {copy.fields.organisation}:{' '}
                  </dt>
                  <dd className="inline text-[#0F2440] dark:text-[#EDF3FA]">
                    {activeText.organisation}
                  </dd>
                </div>

                <div>
                  <dt className="inline font-bold text-[#087A4B] dark:text-[#34D399]">
                    {copy.fields.vocations}:{' '}
                  </dt>
                  <dd className="inline text-[#0F2440] dark:text-[#EDF3FA]">
                    {activeText.vocations}
                  </dd>
                </div>

                {activeHcp && (
                  <div className="border-t border-[#EDF1F6] pt-2 dark:border-[#1E324D]">
                    <dt className="block text-[11px] font-semibold text-[#5B708B] dark:text-[#9FB3CA]">
                      {hcpCopy.mapCardLabel}
                    </dt>
                    <dd className="font-mono-tabular mt-0.5 flex flex-wrap gap-x-3 gap-y-0.5 text-[#0F2440] dark:text-[#EDF3FA]">
                      <span>
                        {hcpCopy.mapUnemploymentShort}:{' '}
                        <strong className="text-[#C62838] dark:text-[#F05D6B]">
                          {activeHcp.unemployment_rate !== null
                            ? formatLocalePercent(activeHcp.unemployment_rate, lang, 1)
                            : hcpCopy.noDataDash}
                        </strong>
                      </span>
                      <span>
                        {hcpCopy.mapActivityShort}:{' '}
                        <strong className="text-[#087A4B] dark:text-[#34D399]">
                          {activeHcp.activity_rate !== null
                            ? formatLocalePercent(activeHcp.activity_rate, lang, 1)
                            : hcpCopy.noDataDash}
                        </strong>
                      </span>
                    </dd>
                  </div>
                )}
              </dl>

              {/* Bottom Action Link */}
              <div className="flex items-center justify-between gap-2 border-t border-[#EDF1F6] bg-[#FAFBFD] px-4 py-2.5 dark:border-[#1E324D] dark:bg-[#0B192E]">
                <button
                  type="button"
                  onClick={() => onNavigateToSector(activeShape.targetSectorId)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#087A4B] transition-colors hover:text-[#0A9159] focus-visible:outline-2 focus-visible:outline-[#087A4B] dark:text-[#34D399] dark:hover:text-[#6EE7B7]"
                >
                  <span>{copy.moreInfoLinkLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
                </button>
                <span className={`text-[11px] font-semibold ${ACCENT_TONE_TEXT[activeShape.accentTone]}`}>
                  {copy.sectorNames[activeShape.targetSectorId]}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Mobile / Compact Info Card (safely rendered below SVG so it never clips off-screen) */}
        {activeShape && activeText && isCompactViewport && (
          <div
            role="dialog"
            aria-label={activeText.name}
            className="mt-4 overflow-hidden rounded-lg border border-[#CBD5E1] bg-white shadow-md dark:border-[#2C4669] dark:bg-[#0E1F38]"
          >
            <div className="flex items-center justify-between gap-3 border-b border-[#D1E5DB] bg-[#EBF5F0] px-4 py-2.5 dark:border-[#1E3A33] dark:bg-[#0D2B22]">
              <h3 className="truncate text-sm font-bold tracking-wide text-[#087A4B] uppercase dark:text-[#34D399]">
                {activeText.uppercaseName}
              </h3>
              <button
                type="button"
                onClick={handleCloseCard}
                aria-label={copy.closeLabel}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#44556B] hover:bg-white/70 dark:text-[#B6C7DC]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <dl className="space-y-2 px-4 py-3 text-xs leading-relaxed">
              <div>
                <dt className="inline font-bold text-[#087A4B] dark:text-[#34D399]">
                  {copy.fields.superficie}:{' '}
                </dt>
                <dd className="font-mono-tabular inline text-[#0F2440] dark:text-[#EDF3FA]">
                  {activeText.superficie}
                </dd>
              </div>
              <div>
                <dt className="inline font-bold text-[#087A4B] dark:text-[#34D399]">
                  {copy.fields.population}:{' '}
                </dt>
                <dd className="font-mono-tabular inline text-[#0F2440] dark:text-[#EDF3FA]">
                  {activeText.population}
                </dd>
              </div>
              <div>
                <dt className="inline font-bold text-[#087A4B] dark:text-[#34D399]">
                  {copy.fields.climat}:{' '}
                </dt>
                <dd className="inline text-[#0F2440] dark:text-[#EDF3FA]">
                  {activeText.climat}
                </dd>
              </div>
              <div>
                <dt className="inline font-bold text-[#087A4B] dark:text-[#34D399]">
                  {copy.fields.organisation}:{' '}
                </dt>
                <dd className="inline text-[#0F2440] dark:text-[#EDF3FA]">
                  {activeText.organisation}
                </dd>
              </div>
              <div>
                <dt className="inline font-bold text-[#087A4B] dark:text-[#34D399]">
                  {copy.fields.vocations}:{' '}
                </dt>
                <dd className="inline text-[#0F2440] dark:text-[#EDF3FA]">
                  {activeText.vocations}
                </dd>
              </div>
              {activeHcp && (
                <div className="border-t border-[#EDF1F6] pt-2 dark:border-[#1E324D]">
                  <dt className="block text-[11px] font-semibold text-[#5B708B] dark:text-[#9FB3CA]">
                    {hcpCopy.mapCardLabel}
                  </dt>
                  <dd className="font-mono-tabular mt-0.5 flex flex-wrap gap-x-3 gap-y-0.5 text-[#0F2440] dark:text-[#EDF3FA]">
                    <span>
                      {hcpCopy.mapUnemploymentShort}:{' '}
                      <strong className="text-[#C62838] dark:text-[#F05D6B]">
                        {activeHcp.unemployment_rate !== null
                          ? formatLocalePercent(activeHcp.unemployment_rate, lang, 1)
                          : hcpCopy.noDataDash}
                      </strong>
                    </span>
                    <span>
                      {hcpCopy.mapActivityShort}:{' '}
                      <strong className="text-[#087A4B] dark:text-[#34D399]">
                        {activeHcp.activity_rate !== null
                          ? formatLocalePercent(activeHcp.activity_rate, lang, 1)
                          : hcpCopy.noDataDash}
                      </strong>
                    </span>
                  </dd>
                </div>
              )}
            </dl>

            <div className="flex items-center justify-between gap-2 border-t border-[#EDF1F6] bg-[#FAFBFD] px-4 py-3 dark:border-[#1E324D] dark:bg-[#0B192E]">
              <button
                type="button"
                onClick={() => onNavigateToSector(activeShape.targetSectorId)}
                className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-[#087A4B] dark:text-[#34D399]"
              >
                <span>{copy.moreInfoLinkLabel}</span>
                <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
              </button>
              <span className={`text-[11px] font-semibold ${ACCENT_TONE_TEXT[activeShape.accentTone]}`}>
                {copy.sectorNames[activeShape.targetSectorId]}
              </span>
            </div>
          </div>
        )}

        {/* Accessible Quick Territory Selector Strip (Touch & Keyboard friendly) */}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#DCE3EC] pt-4 dark:border-[#1E324D]">
          {REGIONAL_TERRITORY_SHAPES.map((shape) => {
            const info = copy.territories[shape.id];
            const isSelected = activeId === shape.id;
            return (
              <button
                key={shape.id}
                type="button"
                onClick={() => handleTerritoryClick(shape.id)}
                aria-pressed={selectedId === shape.id}
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087A4B] ${
                  isSelected
                    ? 'border-[#087A4B] bg-[#087A4B] text-white dark:border-[#24C284] dark:bg-[#087A4B]'
                    : 'border-[#DCE3EC] bg-white text-[#44556B] hover:border-[#087A4B] hover:text-[#087A4B] dark:border-[#243B59] dark:bg-[#0E1F38] dark:text-[#B6C7DC] dark:hover:border-[#34D399] dark:hover:text-[#EDF3FA]'
                }`}
              >
                <span>{info.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
