import { useMemo, useState } from 'react';
import { Info } from 'lucide-react';
import type { LanguageCode } from '../data/translations';
import { OBSERVATORY_COPY } from '../data/observatoryCopy';
import {
  formatLocaleNumber,
  formatLocalePercent,
  type DemandTodayData,
} from '../data/observatoryTypes';

interface DemandTodayPanelProps {
  data: DemandTodayData;
  lang: LanguageCode;
}

export function DemandTodayPanel({ data, lang }: DemandTodayPanelProps) {
  const copy = OBSERVATORY_COPY[lang].demandToday;
  const [activeTab, setActiveTab] = useState<'overview' | 'skills'>('overview');
  const [selectedJobType, setSelectedJobType] = useState<string>(
    data.skills_job_type_categories[0]?.job_type ?? ''
  );
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const activeJobBlock = useMemo(
    () =>
      data.skills_job_type_categories.find((j) => j.job_type === selectedJobType) ??
      data.skills_job_type_categories[0],
    [data.skills_job_type_categories, selectedJobType]
  );

  const displayedSkills = useMemo(() => {
    if (!activeJobBlock) return [];
    if (selectedCategory === 'ALL') {
      const merged = new Map<string, number>();
      for (const cat of activeJobBlock.categories) {
        for (const item of cat.top_skills) {
          merged.set(item.skill, (merged.get(item.skill) ?? 0) + item.job_mentions);
        }
      }
      return Array.from(merged.entries())
        .map(([skill, job_mentions]) => ({ skill, job_mentions }))
        .sort((a, b) => b.job_mentions - a.job_mentions)
        .slice(0, 18);
    }
    const cat = activeJobBlock.categories.find((c) => c.category === selectedCategory);
    return cat ? [...cat.top_skills].sort((a, b) => b.job_mentions - a.job_mentions) : [];
  }, [activeJobBlock, selectedCategory]);

  const maxSkillMentions = Math.max(1, ...displayedSkills.map((s) => s.job_mentions));
  const frenchRow = data.languages.find((l) => l.language === 'French');
  const salaryUndisclosed = data.salary_disclosed[0];

  const renderBarGroup = (
    title: string,
    rows: Array<{ key: string; label: string; count: number; percent: number }>,
    barColorClass: string
  ) => (
    <div className="space-y-3">
      <h3 className="text-sm font-bold text-[#0F2440] dark:text-[#EDF3FA]">{title}</h3>
      <div className="space-y-2.5">
        {rows.map((row) => (
          <div key={row.key} className="space-y-1">
            <div className="flex items-baseline justify-between gap-3 text-xs">
              <span className="font-medium text-[#334863] dark:text-[#C8D7EA]">{row.label}</span>
              <span className="font-mono-tabular shrink-0 text-[#0F2440] dark:text-[#EDF3FA]">
                {formatLocaleNumber(row.count, lang)} · {formatLocalePercent(row.percent, lang, 1)}
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-[#EDF1F6] dark:bg-[#132948]">
              <div
                className={`h-full rounded-full ${barColorClass}`}
                style={{ width: `${Math.max(row.percent > 0 ? 1.5 : 0, Math.min(100, row.percent))}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <section
      id="demande-actuelle"
      aria-labelledby="demand-today-title"
      className="space-y-6 rounded-xl border border-[#DCE3EC] bg-white p-6 md:p-8 dark:border-[#1E324D] dark:bg-[#0E1F38]"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-[#DCE3EC] pb-5 lg:flex-row lg:items-end dark:border-[#1E324D]">
        <div className="max-w-3xl space-y-1.5">
          <p className="text-xs font-medium text-[#5B708B] dark:text-[#9FB3CA]">
            {copy.kicker} ·{' '}
            <span className="font-mono-tabular">
              {data.posting_date_range.first} → {data.posting_date_range.last}
            </span>
          </p>
          <h2
            id="demand-today-title"
            className="text-balance text-xl font-bold tracking-tight text-[#0F2440] sm:text-2xl dark:text-[#EDF3FA]"
          >
            {copy.title}
          </h2>
          <p className="text-sm leading-relaxed text-[#44556B] dark:text-[#B6C7DC]">
            {copy.subtitle}
          </p>
        </div>

        <div
          className="inline-flex items-center gap-1 rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] p-1 dark:border-[#1E324D] dark:bg-[#0B192E]"
          role="tablist"
          aria-label={copy.title}
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'overview'}
            onClick={() => setActiveTab('overview')}
            className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
              activeTab === 'overview'
                ? 'bg-[#164B8C] text-white dark:bg-[#5D9CEC] dark:text-[#091526]'
                : 'text-[#44556B] hover:text-[#0F2440] dark:text-[#B6C7DC] dark:hover:text-[#EDF3FA]'
            }`}
          >
            {copy.tabOverview}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'skills'}
            onClick={() => setActiveTab('skills')}
            className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
              activeTab === 'skills'
                ? 'bg-[#164B8C] text-white dark:bg-[#5D9CEC] dark:text-[#091526]'
                : 'text-[#44556B] hover:text-[#0F2440] dark:text-[#B6C7DC] dark:hover:text-[#EDF3FA]'
            }`}
          >
            {copy.tabSkills}
          </button>
        </div>
      </div>

      {/* 4 Key Figures */}
      <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
        <div className="rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] p-4 dark:border-[#1E324D] dark:bg-[#0B192E]">
          <p className="font-mono-tabular text-2xl font-bold text-[#164B8C] dark:text-[#63A4F5]">
            {formatLocaleNumber(data.job_key_count, lang)}
          </p>
          <p className="mt-1.5 text-xs text-[#44556B] dark:text-[#B6C7DC]">{copy.kpiJobs}</p>
        </div>

        <div className="rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] p-4 dark:border-[#1E324D] dark:bg-[#0B192E]">
          <p className="font-mono-tabular text-2xl font-bold text-[#087A4B] dark:text-[#24C284]">
            {formatLocaleNumber(data.skills_source_rows, lang)}
          </p>
          <p className="mt-1.5 text-xs text-[#44556B] dark:text-[#B6C7DC]">{copy.kpiSkillsRows}</p>
        </div>

        <div className="rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] p-4 dark:border-[#1E324D] dark:bg-[#0B192E]">
          <p className="font-mono-tabular text-2xl font-bold text-[#0F2440] dark:text-[#EDF3FA]">
            {frenchRow ? formatLocalePercent(frenchRow.percent_of_known, lang, 1) : '—'}
          </p>
          <p className="mt-1.5 text-xs text-[#44556B] dark:text-[#B6C7DC]">{copy.kpiFrench}</p>
        </div>

        <div className="rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] p-4 dark:border-[#1E324D] dark:bg-[#0B192E]">
          <p className="font-mono-tabular text-2xl font-bold text-[#C62838] dark:text-[#F05D6B]">
            {salaryUndisclosed ? formatLocalePercent(salaryUndisclosed.percent, lang, 0) : '100%'}
          </p>
          <p className="mt-1.5 text-xs text-[#44556B] dark:text-[#B6C7DC]">
            {copy.kpiSalary} · {copy.kpiSalarySub}
          </p>
        </div>
      </div>

      {activeTab === 'overview' ? (
        <div className="grid grid-cols-1 gap-8 pt-2 lg:grid-cols-2">
          {renderBarGroup(
            copy.occupationsTitle,
            data.occupations.map((row) => ({
              key: row.label,
              label: copy.occupationLabels[row.label] ?? row.label,
              count: row.count,
              percent: row.percent,
            })),
            'bg-[#164B8C] dark:bg-[#5D9CEC]'
          )}

          <div className="space-y-8">
            {renderBarGroup(
              copy.languagesTitle,
              data.languages.map((row) => ({
                key: row.language,
                label: copy.languageLabels[row.language] ?? row.language,
                count: row.signal_present,
                percent: row.percent_of_known,
              })),
              'bg-[#087A4B] dark:bg-[#24C284]'
            )}

            <div className="grid grid-cols-1 gap-6 border-t border-[#DCE3EC] pt-6 sm:grid-cols-2 dark:border-[#1E324D]">
              {renderBarGroup(
                copy.workModeTitle,
                data.work_mode.map((row) => ({
                  key: row.label,
                  label: copy.workModeLabels[row.label] ?? row.label,
                  count: row.count,
                  percent: row.percent,
                })),
                'bg-[#4A607A] dark:bg-[#8EB5E0]'
              )}

              {renderBarGroup(
                copy.seniorityTitle,
                data.seniority.map((row) => ({
                  key: row.label,
                  label: copy.seniorityLabels[row.label] ?? row.label,
                  count: row.count,
                  percent: row.percent,
                })),
                'bg-[#C62838] dark:bg-[#F05D6B]'
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-5 pt-2">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <label className="space-y-1.5 text-xs font-semibold text-[#0F2440] dark:text-[#EDF3FA]">
              <span>{copy.skillsJobTypeLabel}</span>
              <select
                value={selectedJobType}
                onChange={(e) => {
                  setSelectedJobType(e.target.value);
                  setSelectedCategory('ALL');
                }}
                className="min-h-[40px] w-full rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] px-3 py-2 text-sm font-medium text-[#0F2440] focus:border-[#164B8C] focus:bg-white focus:outline-none dark:border-[#243B59] dark:bg-[#132948] dark:text-[#EDF3FA]"
              >
                {data.skills_job_type_categories.map((jt) => (
                  <option key={jt.job_type} value={jt.job_type}>
                    {copy.jobTypeLabels[jt.job_type] ?? jt.job_type} (
                    {formatLocaleNumber(jt.skill_mentions, lang)} {copy.mentionsUnit})
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1.5 text-xs font-semibold text-[#0F2440] dark:text-[#EDF3FA]">
              <span>{copy.skillsCategoryLabel}</span>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="min-h-[40px] w-full rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] px-3 py-2 text-sm font-medium text-[#0F2440] focus:border-[#164B8C] focus:bg-white focus:outline-none dark:border-[#243B59] dark:bg-[#132948] dark:text-[#EDF3FA]"
              >
                <option value="ALL">{copy.allCategoriesLabel}</option>
                {(activeJobBlock?.categories ?? []).map((cat) => (
                  <option key={cat.category} value={cat.category}>
                    {copy.categoryLabels[cat.category] ?? cat.category}
                    {typeof cat.job_mentions === 'number'
                      ? ` (${formatLocaleNumber(cat.job_mentions, lang)})`
                      : ''}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {activeJobBlock && (
            <p className="text-xs text-[#5B708B] dark:text-[#9FB3CA]">
              {copy.jobTypeLabels[activeJobBlock.job_type] ?? activeJobBlock.job_type} ·{' '}
              <span className="font-mono-tabular font-semibold text-[#0F2440] dark:text-[#EDF3FA]">
                {formatLocaleNumber(activeJobBlock.skill_mentions, lang)}
              </span>{' '}
              {copy.skillsMentionsSuffix} · {copy.skillsNote}
            </p>
          )}

          {displayedSkills.length > 0 ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {displayedSkills.map((item) => {
                const widthPct = Math.max(4, Math.round((item.job_mentions / maxSkillMentions) * 100));
                return (
                  <div
                    key={item.skill}
                    className="space-y-1.5 rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] p-3.5 dark:border-[#1E324D] dark:bg-[#0B192E]"
                  >
                    <div className="flex items-baseline justify-between gap-2 text-xs">
                      <span className="truncate font-semibold text-[#0F2440] dark:text-[#EDF3FA]">
                        {item.skill}
                      </span>
                      <span className="font-mono-tabular shrink-0 text-[#164B8C] dark:text-[#63A4F5]">
                        {formatLocaleNumber(item.job_mentions, lang)}
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#DCE3EC] dark:bg-[#1E324D]">
                      <div
                        className="h-full rounded-full bg-[#164B8C] dark:bg-[#5D9CEC]"
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] p-5 text-sm text-[#44556B] dark:border-[#1E324D] dark:bg-[#0B192E] dark:text-[#B6C7DC]">
              {copy.noSkillsFound}
            </p>
          )}
        </div>
      )}

      {/* Data Quality Notes */}
      <div className="rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] p-4 text-xs leading-relaxed text-[#44556B] dark:border-[#1E324D] dark:bg-[#0B192E] dark:text-[#B6C7DC]">
        <p className="flex items-center gap-2 font-semibold text-[#0F2440] dark:text-[#EDF3FA]">
          <Info className="h-4 w-4 shrink-0 text-[#087A4B] dark:text-[#24C284]" aria-hidden="true" />
          <span>{copy.qualityTitle}</span>
        </p>
        <ul className="mt-2 space-y-1">
          {copy.qualityNotes.map((note) => (
            <li key={note}>· {note}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
