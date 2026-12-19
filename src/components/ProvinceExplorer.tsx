import { useEffect, useState } from 'react';
import { Compass, Cpu, MapPin } from 'lucide-react';
import type { ProvinceId, SectorId, SectorProvinceEntry } from '../data/sectorModels';

interface ProvinceExplorerProps {
  sectorId: SectorId;
  sectionTitle: string;
  sectionLead: string;
  provinces: SectorProvinceEntry[];
  intensityLabels: Record<SectorProvinceEntry['intensity'], string>;
  hubLabel: string;
  aiImpactLabel: string;
  mapRegionLabel: string;
  oceanLabel: string;
}

const SECTOR_COLOR: Record<
  SectorId,
  {
    hex: string;
    ring: string;
    buttonActive: string;
    accentText: string;
    softBox: string;
  }
> = {
  primaire: {
    hex: '#3f6a58',
    ring: 'ring-[#3f6a58]/30 dark:ring-[#6EC29E]/30',
    buttonActive: 'border-[#3f6a58] bg-[#3f6a58] text-white',
    accentText: 'text-[#3f6a58] dark:text-[#6EC29E]',
    softBox:
      'border-[#3f6a58]/25 bg-[#3f6a58]/[0.06] dark:border-[#6EC29E]/25 dark:bg-[#3f6a58]/20',
  },
  secondaire: {
    hex: '#4a607a',
    ring: 'ring-[#4a607a]/30 dark:ring-[#8EB5E0]/30',
    buttonActive: 'border-[#4a607a] bg-[#4a607a] text-white',
    accentText: 'text-[#4a607a] dark:text-[#8EB5E0]',
    softBox:
      'border-[#4a607a]/25 bg-[#4a607a]/[0.06] dark:border-[#8EB5E0]/25 dark:bg-[#4a607a]/20',
  },
  tertiaire: {
    hex: '#52607d',
    ring: 'ring-[#52607d]/30 dark:ring-[#A4B7DF]/30',
    buttonActive: 'border-[#52607d] bg-[#52607d] text-white',
    accentText: 'text-[#52607d] dark:text-[#A4B7DF]',
    softBox:
      'border-[#52607d]/25 bg-[#52607d]/[0.06] dark:border-[#A4B7DF]/25 dark:bg-[#52607d]/20',
  },
};

const PROVINCE_COORDS: Record<
  ProvinceId,
  {
    x: number;
    y: number;
    labelDx: number;
    labelDy: number;
    anchor: 'start' | 'middle' | 'end';
  }
> = {
  mohammedia: { x: 266, y: 54, labelDx: 0, labelDy: -14, anchor: 'middle' },
  casablanca: { x: 198, y: 74, labelDx: -12, labelDy: -13, anchor: 'end' },
  benslimane: { x: 340, y: 80, labelDx: 0, labelDy: -14, anchor: 'middle' },
  nouaceur: { x: 170, y: 122, labelDx: -13, labelDy: 4, anchor: 'end' },
  mediouna: { x: 248, y: 116, labelDx: 13, labelDy: 4, anchor: 'start' },
  el_jadida: { x: 86, y: 150, labelDx: 12, labelDy: -10, anchor: 'start' },
  berrechid: { x: 222, y: 172, labelDx: 14, labelDy: 4, anchor: 'start' },
  sidi_bennour: { x: 126, y: 228, labelDx: 0, labelDy: 22, anchor: 'middle' },
  settat: { x: 274, y: 238, labelDx: 0, labelDy: 22, anchor: 'middle' },
};

const CORRIDOR_LINKS: Array<[ProvinceId, ProvinceId]> = [
  ['mohammedia', 'casablanca'],
  ['casablanca', 'el_jadida'],
  ['casablanca', 'nouaceur'],
  ['casablanca', 'mediouna'],
  ['mohammedia', 'benslimane'],
  ['mediouna', 'benslimane'],
  ['mediouna', 'berrechid'],
  ['nouaceur', 'berrechid'],
  ['berrechid', 'settat'],
  ['el_jadida', 'sidi_bennour'],
  ['sidi_bennour', 'settat'],
];

export function ProvinceExplorer({
  sectorId,
  sectionTitle,
  sectionLead,
  provinces,
  intensityLabels,
  hubLabel,
  aiImpactLabel,
  mapRegionLabel,
  oceanLabel,
}: ProvinceExplorerProps) {
  const defaultProvince =
    provinces.find((p) => p.intensity === 'core')?.id ?? provinces[0]?.id ?? 'casablanca';

  const [selectedId, setSelectedId] = useState<ProvinceId>(defaultProvince);

  useEffect(() => {
    const firstCore =
      provinces.find((p) => p.intensity === 'core')?.id ?? provinces[0]?.id ?? 'casablanca';
    setSelectedId(firstCore);
  }, [sectorId, provinces]);

  const theme = SECTOR_COLOR[sectorId];
  const selected = provinces.find((p) => p.id === selectedId) ?? provinces[0];

  if (!selected) return null;

  return (
    <section
      aria-labelledby="province-explorer-title"
      className="rounded-2xl border border-[#DCE3EC] bg-white p-6 md:p-8 dark:border-[#1E324D] dark:bg-[#0E1F38]"
    >
      <div className="border-b border-[#DCE3EC] pb-5 dark:border-[#1E324D]">
        <h2
          id="province-explorer-title"
          className="text-balance text-xl font-bold tracking-tight text-[#0F2440] sm:text-2xl dark:text-[#EDF3FA]"
        >
          {sectionTitle}
        </h2>
        <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-[#44556B] dark:text-[#B6C7DC]">
          {sectionLead}
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Schematic Interactive Mini-Map of all 9 provinces */}
        <div className="flex flex-col justify-between rounded-xl border border-[#DCE3EC] bg-[#F7F9FB] p-4 lg:col-span-5 dark:border-[#1E324D] dark:bg-[#091526]">
          <div className="mb-2 flex items-center justify-between text-xs font-medium text-[#5B708B] dark:text-[#9FB3CA]">
            <span className="inline-flex items-center gap-1.5">
              <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{mapRegionLabel}</span>
            </span>
            <span className="text-[11px]">{oceanLabel}</span>
          </div>

          <svg
            viewBox="0 0 420 290"
            className="h-auto w-full select-none"
            role="img"
            aria-label={mapRegionLabel}
          >
            {/* Atlantic Ocean subtle band on top-left */}
            <path
              d="M 0,0 L 315,0 C 275,38 228,55 186,74 C 138,96 95,124 66,164 C 44,194 26,228 0,256 Z"
              className="fill-[#164B8C]/[0.07] dark:fill-[#5D9CEC]/[0.12]"
            />

            {/* Casablanca-Settat regional land silhouette */}
            <path
              d="M 295,28 L 378,52 L 385,126 L 348,195 L 336,266 L 238,274 L 104,264 L 46,216 C 68,176 92,138 142,108 C 186,82 232,62 295,28 Z"
              className="fill-white stroke-[#CBD5E1] dark:fill-[#0E1F38] dark:stroke-[#243B59]"
              strokeWidth="1.75"
            />

            {/* Coastline highlight */}
            <path
              d="M 46,216 C 68,176 92,138 142,108 C 186,82 232,62 295,28"
              fill="none"
              className="stroke-[#164B8C]/40 dark:stroke-[#5D9CEC]/50"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Territorial corridor links */}
            {CORRIDOR_LINKS.map(([fromId, toId]) => {
              const a = PROVINCE_COORDS[fromId];
              const b = PROVINCE_COORDS[toId];
              const isLinkedToSelected = fromId === selected.id || toId === selected.id;
              return (
                <line
                  key={`${fromId}-${toId}`}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={isLinkedToSelected ? theme.hex : undefined}
                  className={
                    isLinkedToSelected
                      ? 'opacity-70 transition-all duration-200'
                      : 'stroke-[#DCE3EC] dark:stroke-[#1E324D]'
                  }
                  strokeWidth={isLinkedToSelected ? 1.75 : 1}
                  strokeDasharray={isLinkedToSelected ? undefined : '3 3'}
                />
              );
            })}

            {/* 9 Interactive Province Nodes */}
            {provinces.map((prov) => {
              const coord = PROVINCE_COORDS[prov.id];
              const isSelected = prov.id === selected.id;
              const isCore = prov.intensity === 'core';
              const isSecondary = prov.intensity === 'secondary';
              const radius = isSelected ? 10 : isCore ? 8 : isSecondary ? 6.5 : 5.5;

              return (
                <g
                  key={prov.id}
                  onClick={() => setSelectedId(prov.id)}
                  role="button"
                  tabIndex={0}
                  aria-label={prov.name}
                  aria-pressed={isSelected}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId(prov.id);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  {isSelected && (
                    <circle
                      cx={coord.x}
                      cy={coord.y}
                      r={16}
                      fill={theme.hex}
                      fillOpacity={0.18}
                    />
                  )}
                  <circle
                    cx={coord.x}
                    cy={coord.y}
                    r={radius}
                    fill={
                      isSelected || isCore
                        ? theme.hex
                        : isSecondary
                          ? theme.hex
                          : '#94A3B8'
                    }
                    fillOpacity={isSelected ? 1 : isCore ? 0.9 : isSecondary ? 0.45 : 0.45}
                    stroke="#FFFFFF"
                    strokeWidth={isSelected ? 2.5 : 1.5}
                  />
                  <text
                    x={coord.x + coord.labelDx}
                    y={coord.y + coord.labelDy}
                    textAnchor={coord.anchor}
                    className={`text-[10.5px] transition-colors ${
                      isSelected
                        ? 'fill-[#0F2440] font-bold dark:fill-white'
                        : isCore
                          ? 'fill-[#1E324D] font-semibold dark:fill-[#DCE7F5]'
                          : 'fill-[#5B708B] font-medium dark:fill-[#94ABC5]'
                    }`}
                  >
                    {prov.name}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Compact Map Legend */}
          <div className="mt-2 flex flex-wrap items-center gap-4 border-t border-[#DCE3EC] pt-2.5 text-[11px] font-medium text-[#5B708B] dark:border-[#1E324D] dark:text-[#9FB3CA]">
            <span className="inline-flex items-center gap-1.5">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: theme.hex }}
                aria-hidden="true"
              />
              <span>{intensityLabels.core}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="h-2.5 w-2.5 rounded-full opacity-45"
                style={{ backgroundColor: theme.hex }}
                aria-hidden="true"
              />
              <span>{intensityLabels.secondary}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#94A3B8]/60" aria-hidden="true" />
              <span>{intensityLabels.emerging}</span>
            </span>
          </div>
        </div>

        {/* Interactive 9-Province Filter Buttons + Selected Province Detail */}
        <div className="flex flex-col justify-between gap-5 lg:col-span-7">
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label={sectionTitle}
          >
            {provinces.map((prov) => {
              const isSelected = prov.id === selected.id;
              const isCore = prov.intensity === 'core';
              return (
                <button
                  key={prov.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(prov.id)}
                  className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B8C] ${
                    isSelected
                      ? theme.buttonActive
                      : isCore
                        ? 'border-[#CBD5E1] bg-[#F7F9FB] text-[#0F2440] hover:border-[#164B8C]/60 dark:border-[#2C4669] dark:bg-[#132948] dark:text-[#EDF3FA]'
                        : 'border-[#DCE3EC] bg-white text-[#5B708B] hover:border-[#164B8C]/50 hover:text-[#0F2440] dark:border-[#1E324D] dark:bg-[#0B192E] dark:text-[#9FB3CA] dark:hover:text-[#EDF3FA]'
                  }`}
                >
                  {isCore && !isSelected && (
                    <span
                      className="h-1.5 w-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: theme.hex }}
                      aria-hidden="true"
                    />
                  )}
                  <span>{prov.name}</span>
                </button>
              );
            })}
          </div>

          {/* Selected Province Card */}
          <div className={`flex-1 rounded-xl border p-5 sm:p-6 ${theme.softBox}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-black/10 pb-3.5 dark:border-white/10">
              <div className="flex items-center gap-2">
                <MapPin className={`h-4 w-4 shrink-0 ${theme.accentText}`} aria-hidden="true" />
                <h3 className="text-lg font-extrabold text-[#0F2440] dark:text-[#EDF3FA]">
                  {selected.name}
                </h3>
              </div>
              <p className="text-xs font-semibold text-[#5B708B] dark:text-[#B6C7DC]">
                <span className={theme.accentText}>{intensityLabels[selected.intensity]}</span>{' '}
                <span aria-hidden="true">·</span> {selected.roleTag}
              </p>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-[#DCE3EC] bg-white p-4 dark:border-[#1E324D] dark:bg-[#0E1F38]">
                <p className={`text-xs font-bold ${theme.accentText}`}>{hubLabel}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#334863] dark:text-[#C8D7EA]">
                  {selected.focus}
                </p>
              </div>

              <div className="rounded-lg border border-[#DCE3EC] bg-white p-4 dark:border-[#1E324D] dark:bg-[#0E1F38]">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#164B8C] dark:text-[#63A4F5]">
                  <Cpu className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{aiImpactLabel}</span>
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#334863] dark:text-[#C8D7EA]">
                  {selected.aiImpact}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
