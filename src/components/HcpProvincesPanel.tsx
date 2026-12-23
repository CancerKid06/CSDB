import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Chart,
  LineController,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  type ChartConfiguration,
} from 'chart.js';
import { AlertCircle } from 'lucide-react';
import type { LanguageCode } from '../data/translations';
import { OBSERVATORY_COPY } from '../data/observatoryCopy';
import {
  formatLocaleNumber,
  formatLocalePercent,
  type HcpProvincesData,
} from '../data/observatoryTypes';

Chart.register(LineController, LineElement, PointElement, CategoryScale, LinearScale, Tooltip);

interface HcpProvincesPanelProps {
  data: HcpProvincesData;
  lang: LanguageCode;
  isDark: boolean;
}

const ALL_PROVINCES_KEY = '__all__';

const PROVINCE_DISPLAY_NAMES = [
  'Casablanca',
  'Mohammadia',
  'Médiouna',
  'Nouaceur',
  'Berrechid',
  'Benslimane',
  'Settat',
  'El Jadida',
  'Sidi Bennour',
];

function getProvinceOptionLabel(province: string): string {
  return province === 'Mohammadia' ? 'Mohammedia (HCP: Mohammadia)' : province;
}

export function HcpProvincesPanel({ data, lang, isDark }: HcpProvincesPanelProps) {
  const copy = OBSERVATORY_COPY[lang].hcpProvinces;
  const [selectedProvince, setSelectedProvince] = useState<string>('Casablanca');
  const [selectedMilieu, setSelectedMilieu] = useState<'National' | 'Urbain' | 'Rural'>('National');
  const [selectedMetric, setSelectedMetric] = useState<'unemployment_rate' | 'activity_rate'>(
    'unemployment_rate'
  );

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartRef = useRef<Chart<'line'> | null>(null);

  const years = useMemo(() => {
    const uniq = Array.from(new Set(data.annual_provincial_rates.map((r) => r.year)));
    return uniq.sort((a, b) => a - b);
  }, [data.annual_provincial_rates]);

  const beforeYear = years[0] ?? 2017;
  const afterYear = years[years.length - 1] ?? 2025;
  const isAllSelected = selectedProvince === ALL_PROVINCES_KEY;
  const selectedDisplayName = isAllSelected ? copy.allCitiesOption : selectedProvince;

  const seriesData = useMemo(() => {
    return years.map((year) => {
      if (isAllSelected) {
        const vals = PROVINCE_DISPLAY_NAMES.map((prov) => {
          const row = data.annual_provincial_rates.find(
            (r) => r.province === prov && r.milieu === selectedMilieu && r.year === year
          );
          if (!row) return null;
          return selectedMetric === 'unemployment_rate' ? row.unemployment_rate : row.activity_rate;
        }).filter((v): v is number => v !== null && v !== undefined);
        if (vals.length === 0) return null;
        return Number((vals.reduce((sum, v) => sum + v, 0) / vals.length).toFixed(1));
      }

      const row = data.annual_provincial_rates.find(
        (r) =>
          r.province === selectedProvince && r.milieu === selectedMilieu && r.year === year
      );
      if (!row) return null;
      return selectedMetric === 'unemployment_rate' ? row.unemployment_rate : row.activity_rate;
    });
  }, [data.annual_provincial_rates, years, selectedProvince, isAllSelected, selectedMilieu, selectedMetric]);

  const provinceBeforeAfterRows = useMemo(() => {
    return PROVINCE_DISPLAY_NAMES.map((province) => {
      const beforeRow = data.annual_provincial_rates.find(
        (r) => r.province === province && r.milieu === selectedMilieu && r.year === beforeYear
      );
      const afterRow = data.annual_provincial_rates.find(
        (r) => r.province === province && r.milieu === selectedMilieu && r.year === afterYear
      );
      const beforeVal = beforeRow
        ? selectedMetric === 'unemployment_rate'
          ? beforeRow.unemployment_rate
          : beforeRow.activity_rate
        : null;
      const afterVal = afterRow
        ? selectedMetric === 'unemployment_rate'
          ? afterRow.unemployment_rate
          : afterRow.activity_rate
        : null;
      const delta =
        beforeVal !== null && afterVal !== null ? Number((afterVal - beforeVal).toFixed(1)) : null;

      return { province, beforeVal, afterVal, delta };
    });
  }, [data.annual_provincial_rates, selectedMilieu, selectedMetric, beforeYear, afterYear]);

  const citiesAggregate = useMemo(() => {
    const beforeVals = provinceBeforeAfterRows
      .map((r) => r.beforeVal)
      .filter((v): v is number => v !== null);
    const afterVals = provinceBeforeAfterRows
      .map((r) => r.afterVal)
      .filter((v): v is number => v !== null);
    const beforeAvg =
      beforeVals.length > 0
        ? Number((beforeVals.reduce((s, v) => s + v, 0) / beforeVals.length).toFixed(1))
        : null;
    const afterAvg =
      afterVals.length > 0
        ? Number((afterVals.reduce((s, v) => s + v, 0) / afterVals.length).toFixed(1))
        : null;
    const deltaAvg =
      beforeAvg !== null && afterAvg !== null ? Number((afterAvg - beforeAvg).toFixed(1)) : null;

    return {
      beforeAvg,
      afterAvg,
      deltaAvg,
      beforeCount: beforeVals.length,
      afterCount: afterVals.length,
      totalCount: PROVINCE_DISPLAY_NAMES.length,
    };
  }, [provinceBeforeAfterRows]);

  const latest2025Value = seriesData[seriesData.length - 1] ?? null;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (chartRef.current) {
      chartRef.current.destroy();
    }

    const lineColor =
      selectedMetric === 'unemployment_rate'
        ? isDark
          ? '#F05D6B'
          : '#C62838'
        : isDark
          ? '#24C284'
          : '#087A4B';
    const textMuted = isDark ? '#9FB3CA' : '#5B708B';
    const gridColor = isDark ? '#1C314D' : '#EDF1F6';
    const tooltipBg = isDark ? '#081220' : '#0F2440';

    const config: ChartConfiguration<'line'> = {
      type: 'line',
      data: {
        labels: years.map(String),
        datasets: [
          {
            label:
              selectedMetric === 'unemployment_rate'
                ? copy.metricUnemployment
                : copy.metricActivity,
            data: seriesData,
            borderColor: lineColor,
            backgroundColor: lineColor,
            borderWidth: 2.5,
            pointRadius: 4.5,
            pointHoverRadius: 6,
            pointBorderColor: isDark ? '#0E1F38' : '#FFFFFF',
            pointBorderWidth: 1.5,
            spanGaps: false,
            tension: 0.18,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: tooltipBg,
            borderColor: isDark ? '#2B4568' : 'transparent',
            borderWidth: isDark ? 1 : 0,
            padding: 12,
            cornerRadius: 8,
            callbacks: {
              label(ctx) {
                const v = ctx.parsed.y;
                if (v === null || v === undefined) return ` ${copy.noDataDash}`;
                return ` ${selectedDisplayName} (${copy.milieuLabels[selectedMilieu]}): ${formatLocalePercent(v, lang, 1)}`;
              },
            },
          },
        },
        scales: {
          x: {
            grid: { display: false },
            border: { display: false },
            ticks: {
              color: textMuted,
              font: { family: 'IBM Plex Mono, monospace', size: 11 },
            },
          },
          y: {
            beginAtZero: false,
            grid: { color: gridColor },
            border: { display: false },
            ticks: {
              color: textMuted,
              font: { family: 'IBM Plex Mono, monospace', size: 11 },
              callback(value) {
                return `${value}%`;
              },
            },
          },
        },
      },
    };

    chartRef.current = new Chart(canvas, config);
    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
    };
  }, [years, seriesData, selectedDisplayName, selectedMilieu, selectedMetric, copy, lang, isDark]);

  const eneComparators = useMemo(
    () => data.regional_comparators.filter((r) => r.methodology_regime === 'ENE'),
    [data.regional_comparators]
  );

  const emoComparators = useMemo(
    () => data.regional_comparators.filter((r) => r.methodology_regime === 'EMO 2026'),
    [data.regional_comparators]
  );

  return (
    <section
      id="hcp-provinces"
      aria-labelledby="hcp-provinces-title"
      className="space-y-6 rounded-xl border border-[#DCE3EC] bg-white p-6 md:p-8 dark:border-[#1E324D] dark:bg-[#0E1F38]"
    >
      <div className="space-y-1.5 border-b border-[#DCE3EC] pb-5 dark:border-[#1E324D]">
        <p className="text-xs font-medium text-[#5B708B] dark:text-[#9FB3CA]">{copy.kicker}</p>
        <h2
          id="hcp-provinces-title"
          className="text-balance text-xl font-bold tracking-tight text-[#0F2440] sm:text-2xl dark:text-[#EDF3FA]"
        >
          {copy.title}
        </h2>
        <p className="max-w-3xl text-sm leading-relaxed text-[#44556B] dark:text-[#B6C7DC]">
          {copy.subtitle}
        </p>
      </div>

      {/* Controls Row */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end">
        <label className="space-y-1.5 text-xs font-semibold text-[#0F2440] md:col-span-4 dark:text-[#EDF3FA]">
          <span>{copy.provinceLabel}</span>
          <select
            value={selectedProvince}
            onChange={(e) => setSelectedProvince(e.target.value)}
            className="min-h-[40px] w-full rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] px-3 py-2 text-sm font-medium text-[#0F2440] transition-colors focus:border-[#164B8C] focus:bg-white focus:outline-none dark:border-[#243B59] dark:bg-[#132948] dark:text-[#EDF3FA] dark:[color-scheme:dark] dark:focus:border-[#5D9CEC] dark:focus:bg-[#132948]"
          >
            <option
              value={ALL_PROVINCES_KEY}
              className="bg-white text-[#0F2440] dark:bg-[#132948] dark:text-[#EDF3FA]"
            >
              {copy.allCitiesOption}
            </option>
            {PROVINCE_DISPLAY_NAMES.map((prov) => (
              <option
                key={prov}
                value={prov}
                className="bg-white text-[#0F2440] dark:bg-[#132948] dark:text-[#EDF3FA]"
              >
                {getProvinceOptionLabel(prov)}
              </option>
            ))}
          </select>
        </label>

        <div className="space-y-1.5 md:col-span-4">
          <span className="block text-xs font-semibold text-[#0F2440] dark:text-[#EDF3FA]">
            {copy.milieuLabel}
          </span>
          <div className="grid grid-cols-3 gap-1 rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] p-1 dark:border-[#1E324D] dark:bg-[#0B192E]">
            {(['National', 'Urbain', 'Rural'] as const).map((milieu) => {
              const isActive = selectedMilieu === milieu;
              return (
                <button
                  key={milieu}
                  type="button"
                  onClick={() => setSelectedMilieu(milieu)}
                  className={`min-h-[32px] rounded-md px-2 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'bg-[#164B8C] text-white dark:bg-[#5D9CEC] dark:text-[#091526]'
                      : 'text-[#44556B] hover:text-[#0F2440] dark:text-[#B6C7DC] dark:hover:text-[#EDF3FA]'
                  }`}
                >
                  {copy.milieuLabels[milieu]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-1.5 md:col-span-4">
          <span className="block text-xs font-semibold text-[#0F2440] dark:text-[#EDF3FA]">
            {copy.metricLabel}
          </span>
          <div className="grid grid-cols-2 gap-1 rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] p-1 dark:border-[#1E324D] dark:bg-[#0B192E]">
            <button
              type="button"
              onClick={() => setSelectedMetric('unemployment_rate')}
              className={`min-h-[32px] rounded-md px-2 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                selectedMetric === 'unemployment_rate'
                  ? 'bg-[#C62838] text-white dark:bg-[#F05D6B] dark:text-[#091526]'
                  : 'text-[#44556B] hover:text-[#0F2440] dark:text-[#B6C7DC] dark:hover:text-[#EDF3FA]'
              }`}
            >
              {copy.metricUnemployment}
            </button>
            <button
              type="button"
              onClick={() => setSelectedMetric('activity_rate')}
              className={`min-h-[32px] rounded-md px-2 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                selectedMetric === 'activity_rate'
                  ? 'bg-[#087A4B] text-white dark:bg-[#24C284] dark:text-[#091526]'
                  : 'text-[#44556B] hover:text-[#0F2440] dark:text-[#B6C7DC] dark:hover:text-[#EDF3FA]'
              }`}
            >
              {copy.metricActivity}
            </button>
          </div>
        </div>
      </div>

      {/* Line Chart Area */}
      <div className="space-y-3 rounded-lg border border-[#DCE3EC] bg-[#FAFBFD] p-5 dark:border-[#1E324D] dark:bg-[#0B192E]">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-[#0F2440] dark:text-[#EDF3FA]">
              {copy.chartTitle} · {selectedDisplayName} ({copy.milieuLabels[selectedMilieu]})
            </h3>
            <p className="mt-0.5 text-xs text-[#5B708B] dark:text-[#9FB3CA]">{copy.missingNote}</p>
          </div>
          <div className="text-end">
            <span className="block text-[11px] text-[#5B708B] dark:text-[#9FB3CA]">
              {copy.latestLabel}
            </span>
            <span
              className={`font-mono-tabular text-xl font-bold ${
                selectedMetric === 'unemployment_rate'
                  ? 'text-[#C62838] dark:text-[#F05D6B]'
                  : 'text-[#087A4B] dark:text-[#24C284]'
              }`}
            >
              {latest2025Value !== null
                ? formatLocalePercent(latest2025Value, lang, 1)
                : copy.noDataDash}
            </span>
          </div>
        </div>

        <div dir="ltr" className="relative h-[260px] w-full">
          <canvas ref={canvasRef} aria-label={`${copy.chartTitle} - ${selectedDisplayName}`} />
        </div>
      </div>

      {/* Total de villes: Before / After (ENE earliest vs latest) */}
      <div className="space-y-4 rounded-lg border border-[#DCE3EC] bg-[#FAFBFD] p-5 dark:border-[#1E324D] dark:bg-[#0B192E]">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#DCE3EC] pb-3 dark:border-[#1E324D]">
          <div>
            <h3 className="text-sm font-bold text-[#0F2440] dark:text-[#EDF3FA]">
              {copy.beforeAfterTitle} · {copy.milieuLabels[selectedMilieu]} (
              {selectedMetric === 'unemployment_rate'
                ? copy.metricUnemployment
                : copy.metricActivity}
              )
            </h3>
            <p className="mt-0.5 text-xs text-[#5B708B] dark:text-[#9FB3CA]">
              {copy.beforeAfterSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSelectedProvince(ALL_PROVINCES_KEY)}
            className={`min-h-[32px] rounded-md border px-3 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
              isAllSelected
                ? 'border-[#164B8C] bg-[#164B8C] text-white dark:border-[#5D9CEC] dark:bg-[#5D9CEC] dark:text-[#091526]'
                : 'border-[#DCE3EC] bg-white text-[#0F2440] hover:border-[#164B8C] dark:border-[#243B59] dark:bg-[#132948] dark:text-[#EDF3FA] dark:hover:border-[#5D9CEC]'
            }`}
          >
            {copy.allCitiesOption}
          </button>
        </div>

        {/* Headline Average Before / After Strip */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-lg border border-[#DCE3EC] bg-white p-3.5 dark:border-[#1E324D] dark:bg-[#0E1F38]">
            <p className="text-[11px] font-medium text-[#5B708B] dark:text-[#9FB3CA]">
              {copy.beforeAfterBeforeLabel} ({beforeYear}) · {citiesAggregate.beforeCount}/
              {citiesAggregate.totalCount} {copy.beforeAfterCitiesCount}
            </p>
            <p className="font-mono-tabular mt-1 text-xl font-bold text-[#0F2440] dark:text-[#EDF3FA]">
              {citiesAggregate.beforeAvg !== null
                ? formatLocalePercent(citiesAggregate.beforeAvg, lang, 1)
                : copy.noDataDash}
            </p>
          </div>

          <div className="rounded-lg border border-[#DCE3EC] bg-white p-3.5 dark:border-[#1E324D] dark:bg-[#0E1F38]">
            <p className="text-[11px] font-medium text-[#5B708B] dark:text-[#9FB3CA]">
              {copy.beforeAfterAfterLabel} ({afterYear}) · {citiesAggregate.afterCount}/
              {citiesAggregate.totalCount} {copy.beforeAfterCitiesCount}
            </p>
            <p className="font-mono-tabular mt-1 text-xl font-bold text-[#0F2440] dark:text-[#EDF3FA]">
              {citiesAggregate.afterAvg !== null
                ? formatLocalePercent(citiesAggregate.afterAvg, lang, 1)
                : copy.noDataDash}
            </p>
          </div>

          <div className="rounded-lg border border-[#DCE3EC] bg-white p-3.5 dark:border-[#1E324D] dark:bg-[#0E1F38]">
            <p className="text-[11px] font-medium text-[#5B708B] dark:text-[#9FB3CA]">
              {copy.beforeAfterDeltaLabel} ({beforeYear} → {afterYear})
            </p>
            <p
              className={`font-mono-tabular mt-1 text-xl font-bold ${
                citiesAggregate.deltaAvg === null || citiesAggregate.deltaAvg === 0
                  ? 'text-[#5B708B] dark:text-[#9FB3CA]'
                  : (selectedMetric === 'unemployment_rate'
                        ? citiesAggregate.deltaAvg > 0
                        : citiesAggregate.deltaAvg < 0)
                    ? 'text-[#C62838] dark:text-[#F05D6B]'
                    : 'text-[#087A4B] dark:text-[#24C284]'
              }`}
            >
              {citiesAggregate.deltaAvg !== null
                ? `${citiesAggregate.deltaAvg > 0 ? '+' : ''}${formatLocaleNumber(citiesAggregate.deltaAvg, lang, 1)} ${copy.ptsUnit}`
                : copy.noDataDash}
            </p>
          </div>
        </div>

        {/* All 9 Provinces Comparison Table + Total Average Row */}
        <div className="overflow-x-auto rounded-lg border border-[#DCE3EC] bg-white dark:border-[#1E324D] dark:bg-[#0E1F38]">
          <table className="w-full min-w-[460px] border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#DCE3EC] bg-[#F7F9FB] text-[#5B708B] dark:border-[#1E324D] dark:bg-[#0B192E] dark:text-[#9FB3CA]">
                <th className="px-4 py-2.5 text-start font-semibold">{copy.colProvince}</th>
                <th className="px-4 py-2.5 text-end font-semibold">
                  {copy.beforeAfterBeforeLabel} ({beforeYear})
                </th>
                <th className="px-4 py-2.5 text-end font-semibold">
                  {copy.beforeAfterAfterLabel} ({afterYear})
                </th>
                <th className="px-4 py-2.5 text-end font-semibold">
                  {copy.beforeAfterDeltaLabel}
                </th>
              </tr>
            </thead>
            <tbody>
              {provinceBeforeAfterRows.map((row) => {
                const isSelectedRow = selectedProvince === row.province;
                const isNegativeChange =
                  row.delta !== null &&
                  row.delta !== 0 &&
                  (selectedMetric === 'unemployment_rate' ? row.delta > 0 : row.delta < 0);
                return (
                  <tr
                    key={row.province}
                    onClick={() => setSelectedProvince(row.province)}
                    className={`cursor-pointer border-b border-[#EDF1F6] transition-colors last:border-b-0 dark:border-[#1E324D] ${
                      isSelectedRow
                        ? 'bg-[#164B8C]/[0.07] dark:bg-[#5D9CEC]/15'
                        : 'hover:bg-[#F7F9FB] dark:hover:bg-[#132948]/60'
                    }`}
                  >
                    <td className="px-4 py-2.5 font-medium text-[#0F2440] dark:text-[#EDF3FA]">
                      {getProvinceOptionLabel(row.province)}
                    </td>
                    <td className="font-mono-tabular px-4 py-2.5 text-end text-[#44556B] dark:text-[#B6C7DC]">
                      {row.beforeVal !== null
                        ? formatLocalePercent(row.beforeVal, lang, 1)
                        : copy.noDataDash}
                    </td>
                    <td className="font-mono-tabular px-4 py-2.5 text-end font-semibold text-[#0F2440] dark:text-[#EDF3FA]">
                      {row.afterVal !== null
                        ? formatLocalePercent(row.afterVal, lang, 1)
                        : copy.noDataDash}
                    </td>
                    <td
                      className={`font-mono-tabular px-4 py-2.5 text-end font-semibold ${
                        row.delta === null || row.delta === 0
                          ? 'text-[#5B708B] dark:text-[#9FB3CA]'
                          : isNegativeChange
                            ? 'text-[#C62838] dark:text-[#F05D6B]'
                            : 'text-[#087A4B] dark:text-[#24C284]'
                      }`}
                    >
                      {row.delta !== null
                        ? `${row.delta > 0 ? '+' : ''}${formatLocaleNumber(row.delta, lang, 1)} ${copy.ptsUnit}`
                        : copy.noDataDash}
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr
                onClick={() => setSelectedProvince(ALL_PROVINCES_KEY)}
                className={`cursor-pointer border-t-2 border-[#DCE3EC] font-bold transition-colors dark:border-[#243B59] ${
                  isAllSelected
                    ? 'bg-[#164B8C]/10 dark:bg-[#5D9CEC]/20'
                    : 'bg-[#F7F9FB] hover:bg-[#EDF2F8] dark:bg-[#0B192E] dark:hover:bg-[#132948]'
                }`}
              >
                <td className="px-4 py-3 text-[#0F2440] dark:text-[#EDF3FA]">
                  {copy.beforeAfterTotalRowLabel}
                </td>
                <td className="font-mono-tabular px-4 py-3 text-end text-[#0F2440] dark:text-[#EDF3FA]">
                  {citiesAggregate.beforeAvg !== null
                    ? formatLocalePercent(citiesAggregate.beforeAvg, lang, 1)
                    : copy.noDataDash}
                  <span className="ms-1.5 text-[10px] font-normal text-[#5B708B] dark:text-[#9FB3CA]">
                    ({citiesAggregate.beforeCount}/{citiesAggregate.totalCount})
                  </span>
                </td>
                <td className="font-mono-tabular px-4 py-3 text-end text-[#0F2440] dark:text-[#EDF3FA]">
                  {citiesAggregate.afterAvg !== null
                    ? formatLocalePercent(citiesAggregate.afterAvg, lang, 1)
                    : copy.noDataDash}
                  <span className="ms-1.5 text-[10px] font-normal text-[#5B708B] dark:text-[#9FB3CA]">
                    ({citiesAggregate.afterCount}/{citiesAggregate.totalCount})
                  </span>
                </td>
                <td
                  className={`font-mono-tabular px-4 py-3 text-end ${
                    citiesAggregate.deltaAvg === null || citiesAggregate.deltaAvg === 0
                      ? 'text-[#5B708B] dark:text-[#9FB3CA]'
                      : (selectedMetric === 'unemployment_rate'
                            ? citiesAggregate.deltaAvg > 0
                            : citiesAggregate.deltaAvg < 0)
                        ? 'text-[#C62838] dark:text-[#F05D6B]'
                        : 'text-[#087A4B] dark:text-[#24C284]'
                  }`}
                >
                  {citiesAggregate.deltaAvg !== null
                    ? `${citiesAggregate.deltaAvg > 0 ? '+' : ''}${formatLocaleNumber(citiesAggregate.deltaAvg, lang, 1)} ${copy.ptsUnit}`
                    : copy.noDataDash}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        <p className="text-[11px] leading-relaxed text-[#5B708B] dark:text-[#9FB3CA]">
          {copy.beforeAfterMeanNote}
        </p>
      </div>

      {/* Separate Regional Comparators (ENE 2024 vs EMO 2026) */}
      <div className="space-y-4 border-t border-[#DCE3EC] pt-6 dark:border-[#1E324D]">
        <h3 className="text-base font-bold text-[#0F2440] dark:text-[#EDF3FA]">
          {copy.comparatorTitle}
        </h3>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* ENE 2024 */}
          <div className="space-y-3 rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] p-5 lg:col-span-7 dark:border-[#1E324D] dark:bg-[#0B192E]">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#DCE3EC] pb-2.5 dark:border-[#1E324D]">
              <h4 className="text-sm font-bold text-[#0F2440] dark:text-[#EDF3FA]">
                {copy.comparatorEneTitle}
              </h4>
              <span className="text-xs font-medium text-[#164B8C] dark:text-[#63A4F5]">
                {copy.comparatorEneBadge}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {eneComparators.slice(0, 9).map((row) => (
                <div key={`${row.indicator}-${row.disaggregation}`} className="text-xs">
                  <p className="font-mono-tabular text-base font-bold text-[#0F2440] dark:text-[#EDF3FA]">
                    {formatLocalePercent(row.value, lang, 1)}
                  </p>
                  <p className="mt-0.5 text-[#44556B] dark:text-[#B6C7DC]">
                    {copy.indicatorLabels[row.indicator] ?? row.indicator} ·{' '}
                    {copy.disaggLabels[row.disaggregation] ?? row.disaggregation}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* EMO 2026 (strictly separated) */}
          <div className="space-y-3 rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] p-5 lg:col-span-5 dark:border-[#1E324D] dark:bg-[#0B192E]">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#DCE3EC] pb-2.5 dark:border-[#1E324D]">
              <h4 className="text-sm font-bold text-[#0F2440] dark:text-[#EDF3FA]">
                {copy.comparatorEmoTitle}
              </h4>
              <span className="text-xs font-medium text-[#087A4B] dark:text-[#24C284]">
                {copy.comparatorEmoBadge}
              </span>
            </div>

            <div className="space-y-3">
              {emoComparators.map((row) => (
                <div
                  key={`${row.period}-${row.indicator}`}
                  className="flex items-baseline justify-between gap-3 border-b border-[#DCE3EC] pb-2.5 last:border-b-0 last:pb-0 dark:border-[#1E324D]"
                >
                  <div className="text-xs">
                    <p className="font-semibold text-[#0F2440] dark:text-[#EDF3FA]">
                      {row.period}
                    </p>
                    <p className="text-[#44556B] dark:text-[#B6C7DC]">
                      {copy.indicatorLabels[row.indicator] ?? row.indicator}
                    </p>
                  </div>
                  <span className="font-mono-tabular text-lg font-bold text-[#087A4B] dark:text-[#24C284]">
                    {formatLocaleNumber(row.value, lang, 1)}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Methodological Break Notice */}
        <div className="rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] p-4 text-xs leading-relaxed text-[#44556B] dark:border-[#1E324D] dark:bg-[#0B192E] dark:text-[#B6C7DC]">
          <p className="flex items-center gap-2 font-semibold text-[#0F2440] dark:text-[#EDF3FA]">
            <AlertCircle className="h-4 w-4 shrink-0 text-[#C62838] dark:text-[#F05D6B]" aria-hidden="true" />
            <span>{copy.methodBreakTitle}</span>
          </p>
          <p className="mt-1.5">{copy.methodBreakBody}</p>
        </div>
      </div>
    </section>
  );
}
