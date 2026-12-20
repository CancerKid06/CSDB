import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Chart,
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  type ChartConfiguration,
  type Plugin,
} from 'chart.js';
import { AlertCircle, ArrowUpDown, Search, X } from 'lucide-react';
import type { LanguageCode } from '../data/translations';
import { OBSERVATORY_COPY } from '../data/observatoryCopy';
import {
  formatLocaleNumber,
  formatLocalePercent,
  type AiTrendSnapshotData,
} from '../data/observatoryTypes';

Chart.register(BarController, BarElement, CategoryScale, LinearScale, Tooltip);

interface AiSignalsPanelProps {
  data: AiTrendSnapshotData;
  lang: LanguageCode;
  isDark: boolean;
}

export function AiSignalsPanel({ data, lang, isDark }: AiSignalsPanelProps) {
  const copy = OBSERVATORY_COPY[lang].aiSignals;
  const [query, setQuery] = useState('');
  const [minSample, setMinSample] = useState<0 | 25>(25);
  const [sortBy, setSortBy] = useState<'appearances' | 'rate'>('appearances');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartRef = useRef<Chart<'bar'> | null>(null);

  const sortedSectors = useMemo(
    () => [...data.by_sector].sort((a, b) => b.mention_rate_percent - a.mention_rate_percent),
    [data.by_sector]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (chartRef.current) {
      chartRef.current.destroy();
    }

    const textPrimary = isDark ? '#EDF3FA' : '#0F2440';
    const textMuted = isDark ? '#9FB3CA' : '#5B708B';
    const gridColor = isDark ? '#1C314D' : '#EDF1F6';
    const tooltipBg = isDark ? '#081220' : '#0F2440';
    const directColor = isDark ? '#5D9CEC' : '#164B8C';
    const literacyColor = isDark ? '#24C284' : '#087A4B';

    const rateLabelsPlugin: Plugin<'bar'> = {
      id: 'aiSignalRateLabels',
      afterDatasetsDraw(chart) {
        const { ctx } = chart;
        const metaDirect = chart.getDatasetMeta(0);
        const metaLit = chart.getDatasetMeta(1);
        ctx.save();
        ctx.font = '500 12px "IBM Plex Mono", monospace';
        ctx.fillStyle = textPrimary;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';

        sortedSectors.forEach((row, index) => {
          const barA = metaDirect.data[index];
          const barB = metaLit.data[index];
          const endX = Math.max(barA?.x ?? 0, barB?.x ?? 0);
          const y = barB?.y ?? barA?.y ?? 0;
          ctx.fillText(formatLocalePercent(row.mention_rate_percent, lang, 2), endX + 8, y);
        });
        ctx.restore();
      },
    };

    const config: ChartConfiguration<'bar'> = {
      type: 'bar',
      data: {
        labels: sortedSectors.map((row) => copy.sectors[row.label] ?? row.label),
        datasets: [
          {
            label: copy.directLabel,
            data: sortedSectors.map((row) => row.direct_ai_tooling),
            backgroundColor: directColor,
            borderRadius: 4,
            barThickness: 22,
          },
          {
            label: copy.literacyLabel,
            data: sortedSectors.map((row) => row.general_ai_literacy),
            backgroundColor: literacyColor,
            borderRadius: 4,
            barThickness: 22,
          },
        ],
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        layout: {
          padding: {
            right: 68,
          },
        },
        plugins: {
          legend: {
            display: false,
          },
          tooltip: {
            backgroundColor: tooltipBg,
            borderColor: isDark ? '#2B4568' : 'transparent',
            borderWidth: isDark ? 1 : 0,
            padding: 12,
            cornerRadius: 8,
            callbacks: {
              afterBody(items) {
                const idx = items[0]?.dataIndex ?? -1;
                const row = sortedSectors[idx];
                if (!row) return [];
                return [
                  `${copy.rateLabel}: ${formatLocalePercent(row.mention_rate_percent, lang, 2)}`,
                  `${copy.colAppearances}: ${formatLocaleNumber(row.grouped_appearances, lang)}`,
                ];
              },
            },
          },
        },
        scales: {
          x: {
            stacked: true,
            beginAtZero: true,
            grid: { color: gridColor },
            border: { display: false },
            ticks: {
              color: textMuted,
              font: { family: 'IBM Plex Mono, monospace', size: 11 },
            },
          },
          y: {
            stacked: true,
            grid: { display: false },
            border: { display: false },
            ticks: {
              color: textPrimary,
              font: { family: 'DM Sans, IBM Plex Sans Arabic, sans-serif', size: 12, weight: 500 },
            },
          },
        },
      },
      plugins: [rateLabelsPlugin],
    };

    chartRef.current = new Chart(canvas, config);
    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
    };
  }, [sortedSectors, copy, lang, isDark]);

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.city_sector_groups
      .filter((row) => {
        if (row.grouped_appearances < minSample) return false;
        if (!q) return true;
        const localizedSector = (copy.sectors[row.sector] ?? row.sector).toLowerCase();
        return (
          row.city.toLowerCase().includes(q) ||
          row.sector.toLowerCase().includes(q) ||
          localizedSector.includes(q)
        );
      })
      .sort((a, b) => {
        if (sortBy === 'rate') {
          return (
            b.mention_rate_percent - a.mention_rate_percent ||
            b.grouped_appearances - a.grouped_appearances
          );
        }
        return (
          b.grouped_appearances - a.grouped_appearances ||
          b.mention_rate_percent - a.mention_rate_percent
        );
      });
  }, [data.city_sector_groups, minSample, query, sortBy, copy.sectors]);

  const displayedRows = filteredGroups.slice(0, 18);

  return (
    <section
      id="signaux-ia-annonces"
      aria-labelledby="ai-signals-title"
      className="space-y-6 rounded-xl border border-[#DCE3EC] bg-white p-6 md:p-8 dark:border-[#1E324D] dark:bg-[#0E1F38]"
    >
      <div className="flex flex-col justify-between gap-3 border-b border-[#DCE3EC] pb-5 lg:flex-row lg:items-end dark:border-[#1E324D]">
        <div className="max-w-3xl space-y-1.5">
          <p className="text-xs font-medium text-[#5B708B] dark:text-[#9FB3CA]">
            {copy.kicker} · {copy.windowPrefix}{' '}
            <span className="font-mono-tabular">
              {data.estimated_window_start} → {data.estimated_window_end}
            </span>
          </p>
          <h2
            id="ai-signals-title"
            className="text-balance text-xl font-bold tracking-tight text-[#0F2440] sm:text-2xl dark:text-[#EDF3FA]"
          >
            {copy.title}
          </h2>
          <p className="text-sm leading-relaxed text-[#44556B] dark:text-[#B6C7DC]">
            {copy.subtitle}
          </p>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
        <div className="rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] p-4 dark:border-[#1E324D] dark:bg-[#0B192E]">
          <p className="font-mono-tabular text-2xl font-bold text-[#0F2440] dark:text-[#EDF3FA]">
            {formatLocaleNumber(data.grouped_appearances, lang)}
          </p>
          <p className="mt-1.5 text-xs text-[#44556B] dark:text-[#B6C7DC]">{copy.kpiAppearances}</p>
        </div>

        <div className="rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] p-4 dark:border-[#1E324D] dark:bg-[#0B192E]">
          <p className="font-mono-tabular text-2xl font-bold text-[#C62838] dark:text-[#F05D6B]">
            {formatLocaleNumber(data.ai_signals, lang)}{' '}
            <span className="text-sm font-semibold">
              ({formatLocalePercent(data.ai_mention_rate_percent, lang, 2)})
            </span>
          </p>
          <p className="mt-1.5 text-xs text-[#44556B] dark:text-[#B6C7DC]">{copy.kpiSignals}</p>
        </div>

        <div className="rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] p-4 dark:border-[#1E324D] dark:bg-[#0B192E]">
          <p className="font-mono-tabular text-2xl font-bold text-[#164B8C] dark:text-[#63A4F5]">
            {formatLocaleNumber(data.direct_ai_tooling, lang)}
          </p>
          <p className="mt-1.5 text-xs text-[#44556B] dark:text-[#B6C7DC]">{copy.kpiDirect}</p>
        </div>

        <div className="rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] p-4 dark:border-[#1E324D] dark:bg-[#0B192E]">
          <p className="font-mono-tabular text-2xl font-bold text-[#087A4B] dark:text-[#24C284]">
            {formatLocaleNumber(data.general_ai_literacy, lang)}
          </p>
          <p className="mt-1.5 text-xs text-[#44556B] dark:text-[#B6C7DC]">{copy.kpiLiteracy}</p>
        </div>
      </div>

      {/* Stacked Chart by Sector */}
      <div className="space-y-3 border-t border-[#DCE3EC] pt-6 dark:border-[#1E324D]">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-[#0F2440] dark:text-[#EDF3FA]">
              {copy.chartTitle}
            </h3>
            <p className="mt-1 text-xs text-[#5B708B] dark:text-[#9FB3CA]">{copy.chartSubtitle}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs text-[#5B708B] dark:text-[#9FB3CA]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-[#164B8C] dark:bg-[#5D9CEC]" />
              <span>{copy.directLabel}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-[#087A4B] dark:bg-[#24C284]" />
              <span>{copy.literacyLabel}</span>
            </span>
          </div>
        </div>

        <div dir="ltr" className="relative h-[250px] w-full">
          <canvas ref={canvasRef} aria-label={copy.chartTitle} />
        </div>
      </div>

      {/* Interactive City x Sector Table */}
      <div className="space-y-4 border-t border-[#DCE3EC] pt-6 dark:border-[#1E324D]">
        <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
          <h3 className="text-base font-bold text-[#0F2440] dark:text-[#EDF3FA]">
            {copy.tableTitle}
          </h3>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative min-w-[200px] flex-1 sm:flex-none">
              <Search
                className="pointer-events-none absolute top-1/2 start-3 h-3.5 w-3.5 -translate-y-1/2 text-[#5B708B] dark:text-[#8CA3BE]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={copy.searchPlaceholder}
                aria-label={copy.searchAriaLabel}
                className="min-h-[36px] w-full rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] py-1.5 ps-8 pe-8 text-xs text-[#0F2440] placeholder:text-[#5B708B] focus:border-[#164B8C] focus:bg-white focus:outline-none dark:border-[#1E324D] dark:bg-[#132948] dark:text-[#EDF3FA] dark:placeholder:text-[#8CA3BE]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label={copy.resetLabel}
                  className="absolute top-1/2 end-1.5 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded text-[#5B708B] hover:text-[#0F2440] dark:hover:text-white"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="inline-flex items-center gap-1 rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] p-0.5 dark:border-[#1E324D] dark:bg-[#0B192E]">
              <button
                type="button"
                onClick={() => setMinSample(25)}
                className={`min-h-[30px] rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  minSample === 25
                    ? 'bg-[#164B8C] text-white dark:bg-[#5D9CEC] dark:text-[#091526]'
                    : 'text-[#44556B] hover:text-[#0F2440] dark:text-[#B6C7DC] dark:hover:text-[#EDF3FA]'
                }`}
              >
                {copy.minSample25}
              </button>
              <button
                type="button"
                onClick={() => setMinSample(0)}
                className={`min-h-[30px] rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  minSample === 0
                    ? 'bg-[#164B8C] text-white dark:bg-[#5D9CEC] dark:text-[#091526]'
                    : 'text-[#44556B] hover:text-[#0F2440] dark:text-[#B6C7DC] dark:hover:text-[#EDF3FA]'
                }`}
              >
                {copy.minSampleAll}
              </button>
            </div>

            <button
              type="button"
              onClick={() => setSortBy((prev) => (prev === 'appearances' ? 'rate' : 'appearances'))}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[#DCE3EC] bg-white px-3 py-1.5 text-xs font-semibold text-[#0F2440] whitespace-nowrap shrink-0 transition-colors hover:border-[#164B8C] dark:border-[#243B59] dark:bg-[#132948] dark:text-[#EDF3FA]"
            >
              <ArrowUpDown className="h-3.5 w-3.5 text-[#164B8C] dark:text-[#63A4F5]" aria-hidden="true" />
              <span>{sortBy === 'appearances' ? copy.sortRate : copy.sortAppearances}</span>
            </button>
          </div>
        </div>

        {displayedRows.length > 0 ? (
          <div className="overflow-x-auto rounded-lg border border-[#DCE3EC] dark:border-[#1E324D]">
            <table className="w-full min-w-[600px] border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#DCE3EC] bg-[#F7F9FB] text-[#5B708B] dark:border-[#1E324D] dark:bg-[#0B192E] dark:text-[#9FB3CA]">
                  <th className="px-4 py-2.5 text-start font-semibold">{copy.colCity}</th>
                  <th className="px-4 py-2.5 text-start font-semibold">{copy.colSector}</th>
                  <th className="px-4 py-2.5 text-end font-semibold">{copy.colAppearances}</th>
                  <th className="px-4 py-2.5 text-end font-semibold">{copy.colDirect}</th>
                  <th className="px-4 py-2.5 text-end font-semibold">{copy.colLiteracy}</th>
                  <th className="px-4 py-2.5 text-end font-semibold">{copy.colRate}</th>
                </tr>
              </thead>
              <tbody>
                {displayedRows.map((row) => (
                  <tr
                    key={`${row.city}-${row.sector}`}
                    className="border-b border-[#EDF1F6] last:border-b-0 hover:bg-[#F7F9FB]/80 dark:border-[#1E324D] dark:hover:bg-[#132948]/50"
                  >
                    <td className="px-4 py-2.5 font-medium text-[#0F2440] dark:text-[#EDF3FA]">
                      <span>{row.city}</span>
                      {row.grouped_appearances < 25 && (
                        <span className="ms-2 text-[11px] font-normal text-[#5B708B] dark:text-[#9FB3CA]">
                          · {copy.smallSampleHint}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-2.5 text-[#44556B] dark:text-[#B6C7DC]">
                      {copy.sectors[row.sector] ?? row.sector}
                    </td>
                    <td className="font-mono-tabular px-4 py-2.5 text-end text-[#0F2440] dark:text-[#EDF3FA]">
                      {formatLocaleNumber(row.grouped_appearances, lang)}
                    </td>
                    <td className="font-mono-tabular px-4 py-2.5 text-end text-[#164B8C] dark:text-[#63A4F5]">
                      {formatLocaleNumber(row.direct_ai_tooling, lang)}
                    </td>
                    <td className="font-mono-tabular px-4 py-2.5 text-end text-[#087A4B] dark:text-[#24C284]">
                      {formatLocaleNumber(row.general_ai_literacy, lang)}
                    </td>
                    <td className="font-mono-tabular px-4 py-2.5 text-end font-semibold text-[#0F2440] dark:text-[#EDF3FA]">
                      {formatLocalePercent(row.mention_rate_percent, lang, 2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] p-6 text-center dark:border-[#1E324D] dark:bg-[#0B192E]">
            <p className="text-sm text-[#44556B] dark:text-[#B6C7DC]">{copy.emptyRows}</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setMinSample(0);
              }}
              className="mt-3 min-h-[34px] rounded-md border border-[#164B8C] px-3.5 py-1.5 text-xs font-semibold text-[#164B8C] hover:bg-[#164B8C] hover:text-white dark:border-[#5D9CEC] dark:text-[#63A4F5]"
            >
              {copy.resetLabel}
            </button>
          </div>
        )}
      </div>

      {/* Explicit Denominator & Label Caveats */}
      <div className="rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] p-4 text-xs leading-relaxed text-[#44556B] dark:border-[#1E324D] dark:bg-[#0B192E] dark:text-[#B6C7DC]">
        <p className="flex items-center gap-2 font-semibold text-[#0F2440] dark:text-[#EDF3FA]">
          <AlertCircle className="h-4 w-4 shrink-0 text-[#164B8C] dark:text-[#63A4F5]" aria-hidden="true" />
          <span>{copy.warningTitle}</span>
        </p>
        <p className="mt-2">{copy.denominatorWarning}</p>
        <p className="mt-1.5">{copy.labelWarning}</p>
      </div>
    </section>
  );
}
