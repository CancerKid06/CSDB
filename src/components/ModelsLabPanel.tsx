import { useEffect, useRef, useState } from 'react';
import {
  Chart,
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  type ChartConfiguration,
} from 'chart.js';
import { AlertCircle } from 'lucide-react';
import type { LanguageCode } from '../data/translations';
import { OBSERVATORY_COPY } from '../data/observatoryCopy';
import { formatLocaleNumber, type ModelsLabData } from '../data/observatoryTypes';

Chart.register(BarController, BarElement, CategoryScale, LinearScale, Tooltip);

interface ModelsLabPanelProps {
  data: ModelsLabData;
  lang: LanguageCode;
  isDark: boolean;
}

export function ModelsLabPanel({ data, lang, isDark }: ModelsLabPanelProps) {
  const copy = OBSERVATORY_COPY[lang].modelsLab;
  const demandCopy = OBSERVATORY_COPY[lang].demandToday;
  const [weightTab, setWeightTab] = useState<'positive' | 'negative'>('positive');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartRef = useRef<Chart<'bar'> | null>(null);

  const { label_audit: audit, logistic_regression: lr, skill_profile_clustering: clustering } = data;
  const totalExcluded = audit.original_unclear_rows_excluded + audit.reclassified_unclear_and_excluded;
  const lift = lr.baseline_pr_auc_mean > 0 ? lr.pr_auc_average_precision_mean / lr.baseline_pr_auc_mean : 0;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (chartRef.current) {
      chartRef.current.destroy();
    }

    const aucColor = isDark ? '#5D9CEC' : '#164B8C';
    const baseColor = isDark ? '#475E7A' : '#CBD5E1';
    const textMuted = isDark ? '#9FB3CA' : '#5B708B';
    const gridColor = isDark ? '#1C314D' : '#EDF1F6';
    const tooltipBg = isDark ? '#081220' : '#0F2440';

    const config: ChartConfiguration<'bar'> = {
      type: 'bar',
      data: {
        labels: lr.folds.map((f) => `${copy.cvFoldLabel} ${f.fold}`),
        datasets: [
          {
            label: copy.cvLegendAuc,
            data: lr.folds.map((f) => f.pr_auc_average_precision),
            backgroundColor: aucColor,
            borderRadius: 4,
            maxBarThickness: 28,
          },
          {
            label: copy.cvLegendBase,
            data: lr.folds.map((f) => f.baseline_positive_rate),
            backgroundColor: baseColor,
            borderRadius: 4,
            maxBarThickness: 28,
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
              afterBody(items) {
                const idx = items[0]?.dataIndex ?? -1;
                const fold = lr.folds[idx];
                if (!fold) return [];
                return [
                  `n=${fold.test_rows} · pos=${fold.test_positive_rows} · groups=${fold.test_company_groups}`,
                ];
              },
            },
          },
        },
        scales: {
          x: {
            grid: { display: false },
            border: { display: false },
            ticks: { color: textMuted, font: { family: 'IBM Plex Mono, monospace', size: 11 } },
          },
          y: {
            beginAtZero: true,
            suggestedMax: 0.26,
            grid: { color: gridColor },
            border: { display: false },
            ticks: {
              color: textMuted,
              font: { family: 'IBM Plex Mono, monospace', size: 11 },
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
  }, [lr.folds, copy, isDark]);

  const weights =
    weightTab === 'positive' ? lr.top_positive_weights.slice(0, 10) : lr.top_negative_weights.slice(0, 10);

  return (
    <section
      id="laboratoire-modeles"
      aria-labelledby="models-lab-title"
      className="space-y-8 rounded-xl border border-[#DCE3EC] bg-white p-6 md:p-8 dark:border-[#1E324D] dark:bg-[#0E1F38]"
    >
      <div className="space-y-1.5 border-b border-[#DCE3EC] pb-5 dark:border-[#1E324D]">
        <p className="text-xs font-medium text-[#5B708B] dark:text-[#9FB3CA]">{copy.kicker}</p>
        <h2
          id="models-lab-title"
          className="text-balance text-xl font-bold tracking-tight text-[#0F2440] sm:text-2xl dark:text-[#EDF3FA]"
        >
          {copy.title}
        </h2>
        <p className="max-w-3xl text-sm leading-relaxed text-[#44556B] dark:text-[#B6C7DC]">
          {copy.subtitle}
        </p>
      </div>

      {/* 1. Label Audit */}
      <div className="space-y-3">
        <h3 className="text-base font-bold text-[#0F2440] dark:text-[#EDF3FA]">
          {copy.auditTitle}
        </h3>
        <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
          <div className="rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] p-4 dark:border-[#1E324D] dark:bg-[#0B192E]">
            <p className="font-mono-tabular text-2xl font-bold text-[#0F2440] dark:text-[#EDF3FA]">
              {formatLocaleNumber(audit.original_positive_rows_reviewed, lang)}
            </p>
            <p className="mt-1 text-xs text-[#44556B] dark:text-[#B6C7DC]">{copy.auditReviewed}</p>
          </div>
          <div className="rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] p-4 dark:border-[#1E324D] dark:bg-[#0B192E]">
            <p className="font-mono-tabular text-2xl font-bold text-[#087A4B] dark:text-[#24C284]">
              {formatLocaleNumber(audit.retained_as_explicit_requirement, lang)}
            </p>
            <p className="mt-1 text-xs text-[#44556B] dark:text-[#B6C7DC]">{copy.auditRetained}</p>
          </div>
          <div className="rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] p-4 dark:border-[#1E324D] dark:bg-[#0B192E]">
            <p className="font-mono-tabular text-2xl font-bold text-[#C62838] dark:text-[#F05D6B]">
              {formatLocaleNumber(audit.reclassified_no, lang)}
            </p>
            <p className="mt-1 text-xs text-[#44556B] dark:text-[#B6C7DC]">
              {copy.auditReclassifiedNo}
            </p>
          </div>
          <div className="rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] p-4 dark:border-[#1E324D] dark:bg-[#0B192E]">
            <p className="font-mono-tabular text-2xl font-bold text-[#5B708B] dark:text-[#9FB3CA]">
              {formatLocaleNumber(totalExcluded, lang)}
            </p>
            <p className="mt-1 text-xs text-[#44556B] dark:text-[#B6C7DC]">
              {copy.auditExcludedUnclear}
            </p>
          </div>
        </div>
        <p className="text-xs leading-relaxed text-[#5B708B] dark:text-[#9FB3CA]">
          {copy.auditNote}
        </p>
      </div>

      {/* 2. 5-Fold Cross-Validation */}
      <div className="grid grid-cols-1 gap-6 border-t border-[#DCE3EC] pt-6 lg:grid-cols-12 dark:border-[#1E324D]">
        <div className="space-y-4 lg:col-span-6">
          <div>
            <h3 className="text-base font-bold text-[#0F2440] dark:text-[#EDF3FA]">
              {copy.cvTitle}
            </h3>
            <p className="mt-1 text-xs text-[#5B708B] dark:text-[#9FB3CA]">{copy.cvSubtitle}</p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] p-3.5 dark:border-[#1E324D] dark:bg-[#0B192E]">
              <p className="font-mono-tabular text-lg font-bold text-[#164B8C] dark:text-[#63A4F5]">
                {formatLocaleNumber(lr.pr_auc_average_precision_mean, lang, 3)}
              </p>
              <p className="mt-0.5 text-[11px] text-[#5B708B] dark:text-[#9FB3CA]">
                {copy.cvMeanLabel} (±{formatLocaleNumber(lr.pr_auc_average_precision_std, lang, 3)})
              </p>
            </div>
            <div className="rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] p-3.5 dark:border-[#1E324D] dark:bg-[#0B192E]">
              <p className="font-mono-tabular text-lg font-bold text-[#0F2440] dark:text-[#EDF3FA]">
                {formatLocaleNumber(lr.baseline_pr_auc_mean, lang, 4)}
              </p>
              <p className="mt-0.5 text-[11px] text-[#5B708B] dark:text-[#9FB3CA]">
                {copy.cvBaselineLabel}
              </p>
            </div>
            <div className="rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] p-3.5 dark:border-[#1E324D] dark:bg-[#0B192E]">
              <p className="font-mono-tabular text-lg font-bold text-[#087A4B] dark:text-[#24C284]">
                ×{formatLocaleNumber(lift, lang, 1)}
              </p>
              <p className="mt-0.5 text-[11px] text-[#5B708B] dark:text-[#9FB3CA]">
                {copy.cvLiftLabel}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[#5B708B] dark:text-[#9FB3CA]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-[#164B8C] dark:bg-[#5D9CEC]" />
              <span>{copy.cvLegendAuc}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-[#CBD5E1] dark:bg-[#475E7A]" />
              <span>{copy.cvLegendBase}</span>
            </span>
          </div>

          <div dir="ltr" className="relative h-[220px] w-full">
            <canvas ref={canvasRef} aria-label={copy.cvTitle} />
          </div>
        </div>

        {/* 3. Odds Ratios */}
        <div className="space-y-4 lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-bold text-[#0F2440] dark:text-[#EDF3FA]">
              {copy.weightsTitle}
            </h3>
            <div className="inline-flex items-center gap-1 rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] p-0.5 dark:border-[#1E324D] dark:bg-[#0B192E]">
              <button
                type="button"
                onClick={() => setWeightTab('positive')}
                className={`min-h-[30px] rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  weightTab === 'positive'
                    ? 'bg-[#087A4B] text-white dark:bg-[#24C284] dark:text-[#091526]'
                    : 'text-[#44556B] hover:text-[#0F2440] dark:text-[#B6C7DC]'
                }`}
              >
                {copy.weightsPosTab}
              </button>
              <button
                type="button"
                onClick={() => setWeightTab('negative')}
                className={`min-h-[30px] rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  weightTab === 'negative'
                    ? 'bg-[#C62838] text-white dark:bg-[#F05D6B] dark:text-[#091526]'
                    : 'text-[#44556B] hover:text-[#0F2440] dark:text-[#B6C7DC]'
                }`}
              >
                {copy.weightsNegTab}
              </button>
            </div>
          </div>

          <div className="overflow-x-auto rounded-lg border border-[#DCE3EC] dark:border-[#1E324D]">
            <table className="w-full border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#DCE3EC] bg-[#F7F9FB] text-[#5B708B] dark:border-[#1E324D] dark:bg-[#0B192E] dark:text-[#9FB3CA]">
                  <th className="px-3.5 py-2 text-start font-semibold">Feature</th>
                  <th className="px-3.5 py-2 text-end font-semibold">{copy.logOddsCol}</th>
                  <th className="px-3.5 py-2 text-end font-semibold">{copy.oddsRatioCol}</th>
                </tr>
              </thead>
              <tbody>
                {weights.map((row) => {
                  const readable = copy.featureLabels[row.feature];
                  return (
                    <tr
                      key={row.feature}
                      className="border-b border-[#EDF1F6] last:border-b-0 dark:border-[#1E324D]"
                    >
                      <td className="px-3.5 py-2 text-[#0F2440] dark:text-[#EDF3FA]">
                        {readable ? (
                          <span className="font-medium">{readable}</span>
                        ) : (
                          <span className="font-mono-tabular text-[#5B708B] dark:text-[#9FB3CA]">
                            {row.feature} · {copy.maskedSuffix}
                          </span>
                        )}
                      </td>
                      <td
                        className={`font-mono-tabular px-3.5 py-2 text-end ${
                          weightTab === 'positive'
                            ? 'text-[#087A4B] dark:text-[#24C284]'
                            : 'text-[#C62838] dark:text-[#F05D6B]'
                        }`}
                      >
                        {row.log_odds_weight > 0 ? '+' : ''}
                        {formatLocaleNumber(row.log_odds_weight, lang, 2)}
                      </td>
                      <td className="font-mono-tabular px-3.5 py-2 text-end font-semibold text-[#0F2440] dark:text-[#EDF3FA]">
                        {formatLocaleNumber(row.odds_ratio, lang, 2)}×
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <p className="text-xs leading-relaxed text-[#5B708B] dark:text-[#9FB3CA]">
            {copy.weightsNote}
          </p>
        </div>
      </div>

      {/* 4. Skill Profile Clustering */}
      <div className="space-y-4 border-t border-[#DCE3EC] pt-6 dark:border-[#1E324D]">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-[#0F2440] dark:text-[#EDF3FA]">
              {copy.clusterTitle}
            </h3>
            <p className="mt-1 text-xs text-[#5B708B] dark:text-[#9FB3CA]">{copy.clusterSubtitle}</p>
          </div>
          <span className="font-mono-tabular text-xs font-medium text-[#5B708B] dark:text-[#9FB3CA]">
            {copy.clusterSilhouetteLabel}: {formatLocaleNumber(clustering.silhouette_cosine, lang, 3)}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {clustering.clusters.map((cluster, idx) => {
            const title =
              idx === 0 ? copy.clusterProfile1Name : copy.clusterProfile2Name;
            const accentClass =
              idx === 0
                ? 'text-[#164B8C] dark:text-[#63A4F5]'
                : 'text-[#087A4B] dark:text-[#24C284]';
            return (
              <div
                key={cluster.cluster_id}
                className="space-y-3 rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] p-5 dark:border-[#1E324D] dark:bg-[#0B192E]"
              >
                <h4 className={`text-sm font-bold ${accentClass}`}>{title}</h4>
                <div className="space-y-1 text-xs text-[#44556B] dark:text-[#B6C7DC]">
                  <p className="font-semibold text-[#0F2440] dark:text-[#EDF3FA]">
                    {copy.clusterJobTypesLabel}
                  </p>
                  <p>
                    {cluster.job_types
                      .map((jt) => demandCopy.jobTypeLabels[jt] ?? jt)
                      .join(' · ')}
                  </p>
                </div>
                <div className="space-y-1.5 border-t border-[#DCE3EC] pt-3 dark:border-[#1E324D]">
                  <p className="text-xs font-semibold text-[#0F2440] dark:text-[#EDF3FA]">
                    {copy.clusterTopSkillsLabel}
                  </p>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
                    {cluster.top_skills.slice(0, 8).map((sk) => (
                      <div key={sk.skill} className="flex justify-between gap-2">
                        <span className="truncate text-[#334863] dark:text-[#C8D7EA]">
                          {sk.skill}
                        </span>
                        <span className="font-mono-tabular shrink-0 text-[#5B708B] dark:text-[#9FB3CA]">
                          {formatLocaleNumber(sk.job_mentions, lang)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-xs text-[#5B708B] dark:text-[#9FB3CA]">{copy.clusterNote}</p>
      </div>

      {/* Limitations */}
      <div className="rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] p-4 text-xs leading-relaxed text-[#44556B] dark:border-[#1E324D] dark:bg-[#0B192E] dark:text-[#B6C7DC]">
        <p className="flex items-center gap-2 font-semibold text-[#0F2440] dark:text-[#EDF3FA]">
          <AlertCircle className="h-4 w-4 shrink-0 text-[#164B8C] dark:text-[#63A4F5]" aria-hidden="true" />
          <span>{copy.limitsTitle}</span>
        </p>
        <ul className="mt-2 space-y-1">
          {copy.limitsItems.map((item) => (
            <li key={item}>· {item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
