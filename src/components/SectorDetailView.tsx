import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Building2,
  Cpu,
  Factory,
  Landmark,
  MapPin,
  MessageSquareQuote,
  Sparkles,
  Sprout,
  TrendingUp,
  Wrench,
  X,
} from 'lucide-react';
import type {
  SectorArticle,
  SectorArticleCategory,
  SectorId,
  SectorModuleCopy,
} from '../data/sectorModels';
import { ProvinceExplorer } from './ProvinceExplorer';

interface SectorDetailViewProps {
  data: SectorModuleCopy;
  sectorId: SectorId;
  onSelectSector: (sectorId: SectorId) => void;
  onBackToSectors: () => void;
}

const SECTOR_THEME: Record<
  SectorId,
  {
    bgSolid: string;
    tabActive: string;
    accentText: string;
    softTint: string;
    Icon: typeof Sprout;
  }
> = {
  primaire: {
    bgSolid: 'bg-[#3f6a58]',
    tabActive: 'border-[#3f6a58] bg-[#3f6a58] text-white',
    accentText: 'text-[#3f6a58] dark:text-[#6EC29E]',
    softTint: 'bg-[#3f6a58]/[0.06] border-[#3f6a58]/25 dark:bg-[#3f6a58]/20 dark:border-[#6EC29E]/30',
    Icon: Sprout,
  },
  secondaire: {
    bgSolid: 'bg-[#4a607a]',
    tabActive: 'border-[#4a607a] bg-[#4a607a] text-white',
    accentText: 'text-[#4a607a] dark:text-[#8EB5E0]',
    softTint: 'bg-[#4a607a]/[0.06] border-[#4a607a]/25 dark:bg-[#4a607a]/20 dark:border-[#8EB5E0]/30',
    Icon: Factory,
  },
  tertiaire: {
    bgSolid: 'bg-[#52607d]',
    tabActive: 'border-[#52607d] bg-[#52607d] text-white',
    accentText: 'text-[#52607d] dark:text-[#A4B7DF]',
    softTint: 'bg-[#52607d]/[0.06] border-[#52607d]/25 dark:bg-[#52607d]/20 dark:border-[#A4B7DF]/30',
    Icon: Landmark,
  },
};

export function SectorDetailView({
  data,
  sectorId,
  onSelectSector,
  onBackToSectors,
}: SectorDetailViewProps) {
  const [period, setPeriod] = useState<'before' | 'after'>('after');
  const [articleFilter, setArticleFilter] = useState<SectorArticleCategory>('all');
  const [activeArticle, setActiveArticle] = useState<SectorArticle | null>(null);
  const [heroImgError, setHeroImgError] = useState(false);

  const sector = data.sectors[sectorId];
  const theme = SECTOR_THEME[sectorId];
  const SectorIcon = theme.Icon;

  const currentIdx = data.order.indexOf(sectorId);
  const nextSectorId = data.order[(currentIdx + 1) % data.order.length];
  const nextSector = data.sectors[nextSectorId];

  useEffect(() => {
    setArticleFilter('all');
    setActiveArticle(null);
    setHeroImgError(false);
  }, [sectorId]);

  useEffect(() => {
    if (!activeArticle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveArticle(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeArticle]);

  const activePeriodData =
    period === 'before' ? sector.beforeAfter.before : sector.beforeAfter.after;

  const filteredArticles =
    articleFilter === 'all'
      ? sector.articlesSection.items
      : sector.articlesSection.items.filter((item) => item.category === articleFilter);

  return (
    <div className="space-y-12">
      {/* 1. Breadcrumb & Quick Sector Switcher */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#DCE3EC] pb-5 sm:flex-row sm:items-center dark:border-[#1E324D]">
        <button
          type="button"
          onClick={onBackToSectors}
          className="inline-flex min-h-[40px] items-center gap-2 self-start rounded-lg border border-[#DCE3EC] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F2440] whitespace-nowrap shrink-0 transition-colors hover:border-[#164B8C] hover:text-[#164B8C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B8C] dark:border-[#243B59] dark:bg-[#0E1F38] dark:text-[#EDF3FA] dark:hover:border-[#5D9CEC] dark:hover:text-[#63A4F5]"
        >
          <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
          <span>{data.detail.backToSectors}</span>
        </button>

        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label={data.detail.switcherAriaLabel}
        >
          {data.order.map((id) => {
            const item = data.sectors[id];
            const isSelected = id === sectorId;
            const activeStyle = SECTOR_THEME[id].tabActive;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectSector(id)}
                className={`min-h-[38px] rounded-lg border px-4 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B8C] ${
                  isSelected
                    ? activeStyle
                    : 'border-[#DCE3EC] bg-white text-[#44556B] hover:border-[#164B8C]/60 hover:text-[#0F2440] dark:border-[#243B59] dark:bg-[#0E1F38] dark:text-[#B6C7DC] dark:hover:border-[#5D9CEC]/60 dark:hover:text-[#EDF3FA]'
                }`}
              >
                {item.shortName}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Hero Strip (Title, Thesis & 3 Headline Metrics) + 4-Card KPI Strip */}
      <section aria-labelledby="sector-detail-hero-title" className="space-y-6">
        <div
          className={`overflow-hidden rounded-2xl text-white shadow-[0_18px_40px_-16px_rgba(15,36,64,0.28)] ${theme.bgSolid}`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-stretch">
            <div className="flex flex-col justify-between space-y-5 p-6 sm:p-9 lg:col-span-7">
              <div className="space-y-3">
                <p className="inline-flex items-center gap-2 text-xs font-medium text-white/80">
                  <SectorIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{data.detail.heroBadgeLabel}</span>
                </p>
                <h1
                  id="sector-detail-hero-title"
                  className="text-balance text-2xl font-extrabold tracking-tight text-white sm:text-4xl"
                >
                  {sector.fullTitle}
                </h1>
                <p className="text-sm font-medium text-white/85 sm:text-base">{sector.subtitle}</p>
              </div>

              <p className="max-w-2xl border-t border-white/20 pt-4 text-sm leading-relaxed text-white/95 sm:text-base">
                {sector.heroShiftSubtitle}
              </p>

              {/* 3 Headline Hero Metrics */}
              <div className="grid grid-cols-1 gap-3 border-t border-white/20 pt-4 sm:grid-cols-3">
                {sector.heroMetrics.map((metric) => (
                  <div key={metric.label} className="rounded-lg bg-black/15 px-3.5 py-2.5">
                    <p className="text-[11px] font-medium text-white/75">{metric.label}</p>
                    <p className="font-mono-tabular mt-0.5 text-sm font-bold text-white">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative min-h-[240px] lg:col-span-5 lg:min-h-[340px]">
              {!heroImgError ? (
                <img
                  src={sector.image}
                  alt={sector.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="h-full w-full object-cover lg:absolute lg:inset-0"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-black/25 p-8 text-white/90">
                  <SectorIcon className="h-12 w-12" aria-hidden="true" />
                  <span className="text-sm font-semibold">{sector.shortName}</span>
                </div>
              )}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent lg:bg-gradient-to-r lg:from-black/20 lg:via-transparent lg:to-transparent"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        {/* 4-Card KPI Strip (4 consistent studied factors) */}
        <div
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          aria-label={data.detail.kpiSectionAria}
        >
          {sector.kpis.map((kpi) => (
            <article
              key={kpi.factor}
              className="flex flex-col justify-between rounded-xl border border-[#DCE3EC] bg-white p-5 dark:border-[#1E324D] dark:bg-[#0E1F38]"
            >
              <div>
                <p className="text-xs font-medium text-[#5B708B] dark:text-[#9FB3CA]">
                  {kpi.factor}
                </p>
                <p
                  className={`font-mono-tabular mt-2 text-2xl font-extrabold tracking-tight ${theme.accentText}`}
                >
                  {kpi.value}
                </p>
              </div>
              <div className="mt-3 border-t border-[#EDF1F6] pt-3 dark:border-[#1E324D]">
                <h2 className="text-sm font-bold text-[#0F2440] dark:text-[#EDF3FA]">{kpi.label}</h2>
                <p className="mt-1 text-xs leading-relaxed text-[#44556B] dark:text-[#B6C7DC]">
                  {kpi.context}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Interactive Province Mini-Map / Filter (All 9 Provinces & Prefectures) */}
      <ProvinceExplorer
        sectorId={sectorId}
        sectionTitle={data.detail.provinceSectionTitle}
        sectionLead={data.detail.provinceSectionLead}
        provinces={sector.provinces}
        intensityLabels={data.detail.provinceIntensityLabels}
        hubLabel={data.detail.provinceHubLabel}
        aiImpactLabel={data.detail.provinceAiImpactLabel}
        mapRegionLabel={data.detail.mapRegionLabel}
        oceanLabel={data.detail.oceanLabel}
      />

      {/* 4. AI Impact Split (3 Columns: Automated Risk | Transformed Copilot | New Opportunities) */}
      <section
        aria-labelledby="ai-impact-split-title"
        className="rounded-2xl border border-[#DCE3EC] bg-white p-6 md:p-8 dark:border-[#1E324D] dark:bg-[#0E1F38]"
      >
        <div className="border-b border-[#DCE3EC] pb-5 dark:border-[#1E324D]">
          <h2
            id="ai-impact-split-title"
            className="text-balance text-xl font-bold tracking-tight text-[#0F2440] sm:text-2xl dark:text-[#EDF3FA]"
          >
            {sector.aiImpactSplit.sectionTitle}
          </h2>
          <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-[#44556B] dark:text-[#B6C7DC]">
            {sector.aiImpactSplit.sectionLead}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {/* Column 1: Automated Tasks (Risk) */}
          <article className="rounded-xl border border-[#DCE3EC] border-t-4 border-t-[#C62838] bg-[#F7F9FB] p-5 dark:border-[#1E324D] dark:border-t-[#F05D6B] dark:bg-[#0B192E]">
            <p className="inline-flex items-center gap-2 text-xs font-bold text-[#C62838] dark:text-[#F05D6B]">
              <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{sector.aiImpactSplit.automatedLabel}</span>
            </p>
            <ul className="mt-3.5 space-y-3 text-sm leading-relaxed text-[#334863] dark:text-[#C8D7EA]">
              {sector.aiImpactSplit.automatedItems.map((item) => (
                <li
                  key={item}
                  className="border-t border-[#DCE3EC] pt-2.5 first:border-t-0 first:pt-0 dark:border-[#1E324D]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </article>

          {/* Column 2: Transformed Roles (AI Copilot) */}
          <article className="rounded-xl border border-[#DCE3EC] border-t-4 border-t-[#164B8C] bg-[#F7F9FB] p-5 dark:border-[#1E324D] dark:border-t-[#5D9CEC] dark:bg-[#0B192E]">
            <p className="inline-flex items-center gap-2 text-xs font-bold text-[#164B8C] dark:text-[#63A4F5]">
              <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{sector.aiImpactSplit.transformedLabel}</span>
            </p>
            <ul className="mt-3.5 space-y-3 text-sm leading-relaxed text-[#334863] dark:text-[#C8D7EA]">
              {sector.aiImpactSplit.transformedItems.map((item) => (
                <li
                  key={item}
                  className="border-t border-[#DCE3EC] pt-2.5 first:border-t-0 first:pt-0 dark:border-[#1E324D]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </article>

          {/* Column 3: New Roles Created (Opportunities) */}
          <article className="rounded-xl border border-[#DCE3EC] border-t-4 border-t-[#2E7D5B] bg-[#F7F9FB] p-5 dark:border-[#1E324D] dark:border-t-[#6EC29E] dark:bg-[#0B192E]">
            <p className="inline-flex items-center gap-2 text-xs font-bold text-[#2E7D5B] dark:text-[#6EC29E]">
              <TrendingUp className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{sector.aiImpactSplit.createdLabel}</span>
            </p>
            <ul className="mt-3.5 space-y-3 text-sm leading-relaxed text-[#334863] dark:text-[#C8D7EA]">
              {sector.aiImpactSplit.createdItems.map((item) => (
                <li
                  key={item}
                  className="border-t border-[#DCE3EC] pt-2.5 first:border-t-0 first:pt-0 dark:border-[#1E324D]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </div>

        {/* Key Tension / Exposed vs Gains Callout */}
        <div className={`mt-5 rounded-xl border p-4 sm:p-5 ${theme.softTint}`}>
          <p className={`text-xs font-bold ${theme.accentText}`}>
            {sector.aiImpactSplit.tensionTitle}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-[#0F2440] dark:text-[#EDF3FA]">
            {sector.aiImpactSplit.tensionText}
          </p>
        </div>
      </section>

      {/* 5. Interactive Avant / Après Module (2000-2023 vs 2023-2035) */}
      <section
        aria-labelledby="sector-avant-apres-title"
        className="rounded-2xl border border-[#DCE3EC] bg-white p-6 md:p-8 dark:border-[#1E324D] dark:bg-[#0E1F38]"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-[#DCE3EC] pb-5 md:flex-row md:items-end dark:border-[#1E324D]">
          <div>
            <h2
              id="sector-avant-apres-title"
              className="text-balance text-xl font-bold tracking-tight text-[#0F2440] sm:text-2xl dark:text-[#EDF3FA]"
            >
              {sector.beforeAfter.moduleTitle}
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#44556B] dark:text-[#B6C7DC]">
              {sector.beforeAfter.moduleLead}
            </p>
          </div>

          <div
            className="inline-flex self-start rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] p-1 dark:border-[#243B59] dark:bg-[#091526]"
            role="tablist"
            aria-label={data.detail.periodToggleAria}
          >
            <button
              type="button"
              role="tab"
              aria-selected={period === 'before'}
              onClick={() => setPeriod('before')}
              className={`font-mono-tabular min-h-[38px] rounded-md px-4 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B8C] ${
                period === 'before'
                  ? 'bg-[#0F2440] text-white dark:bg-[#5D9CEC] dark:text-[#091526]'
                  : 'text-[#44556B] hover:text-[#0F2440] dark:text-[#B6C7DC] dark:hover:text-[#EDF3FA]'
              }`}
            >
              {data.detail.beforeTabLabel}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={period === 'after'}
              onClick={() => setPeriod('after')}
              className={`font-mono-tabular min-h-[38px] rounded-md px-4 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B8C] ${
                period === 'after'
                  ? theme.bgSolid + ' text-white'
                  : 'text-[#44556B] hover:text-[#0F2440] dark:text-[#B6C7DC] dark:hover:text-[#EDF3FA]'
              }`}
            >
              {data.detail.afterTabLabel}
            </button>
          </div>
        </div>

        <div className="mt-6 space-y-5">
          <div className={`rounded-lg border px-4 py-3 ${theme.softTint}`}>
            <p className="text-xs font-medium text-[#5B708B] dark:text-[#9FB3CA]">
              {data.detail.workplaceLabel} ·{' '}
              <span className="font-mono-tabular">{activePeriodData.periodLabel}</span>
            </p>
            <p className="mt-1 text-sm font-bold text-[#0F2440] dark:text-[#EDF3FA]">
              {activePeriodData.workplaceExample}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="rounded-xl border border-[#DCE3EC] bg-[#F7F9FB] p-5 dark:border-[#1E324D] dark:bg-[#0B192E]">
              <p className={`inline-flex items-center gap-2 text-xs font-bold ${theme.accentText}`}>
                <Wrench className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{data.detail.tasksLabel}</span>
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#334863] dark:text-[#C8D7EA]">
                {activePeriodData.tasks}
              </p>
            </div>

            <div className="rounded-xl border border-[#DCE3EC] bg-[#F7F9FB] p-5 dark:border-[#1E324D] dark:bg-[#0B192E]">
              <p className={`inline-flex items-center gap-2 text-xs font-bold ${theme.accentText}`}>
                <Cpu className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{data.detail.toolsLabel}</span>
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#334863] dark:text-[#C8D7EA]">
                {activePeriodData.tools}
              </p>
            </div>

            <div className="rounded-xl border border-[#DCE3EC] bg-[#F7F9FB] p-5 dark:border-[#1E324D] dark:bg-[#0B192E]">
              <p className={`inline-flex items-center gap-2 text-xs font-bold ${theme.accentText}`}>
                <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{data.detail.skillsLabel}</span>
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#334863] dark:text-[#C8D7EA]">
                {activePeriodData.skills}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Territorial Breakdown (Settat vs Casablanca) */}
      <section aria-labelledby="sector-territory-title" className="space-y-5">
        <div>
          <h2
            id="sector-territory-title"
            className="text-balance text-xl font-bold tracking-tight text-[#0F2440] sm:text-2xl dark:text-[#EDF3FA]"
          >
            {sector.territories.sectionTitle}
          </h2>
          <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-[#44556B] dark:text-[#B6C7DC]">
            {sector.territories.sectionLead}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Settat & Provincial Basins Card */}
          <article className="rounded-xl border border-[#DCE3EC] bg-white p-6 dark:border-[#1E324D] dark:bg-[#0E1F38]">
            <div className="flex items-start justify-between gap-3 border-b border-[#DCE3EC] pb-4 dark:border-[#1E324D]">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C62838] dark:text-[#F05D6B]">
                  <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{sector.territories.settat.highlight}</span>
                </p>
                <h3 className="mt-1 text-lg font-bold text-[#0F2440] dark:text-[#EDF3FA]">
                  {sector.territories.settat.title}
                </h3>
              </div>
            </div>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#334863] dark:text-[#C8D7EA]">
              {sector.territories.settat.points.map((pt) => (
                <li
                  key={pt.factor}
                  className="border-t border-[#EDF1F6] pt-3 first:border-t-0 first:pt-0 dark:border-[#1E324D]"
                >
                  <p className="text-xs font-semibold text-[#C62838] dark:text-[#F05D6B]">
                    {pt.factor}
                  </p>
                  <p className="mt-1">{pt.text}</p>
                </li>
              ))}
            </ul>
          </article>

          {/* Casablanca & Metropolitan Axis Card */}
          <article className="rounded-xl border border-[#DCE3EC] bg-white p-6 dark:border-[#1E324D] dark:bg-[#0E1F38]">
            <div className="flex items-start justify-between gap-3 border-b border-[#DCE3EC] pb-4 dark:border-[#1E324D]">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#164B8C] dark:text-[#63A4F5]">
                  <Building2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{sector.territories.casablanca.highlight}</span>
                </p>
                <h3 className="mt-1 text-lg font-bold text-[#0F2440] dark:text-[#EDF3FA]">
                  {sector.territories.casablanca.title}
                </h3>
              </div>
            </div>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#334863] dark:text-[#C8D7EA]">
              {sector.territories.casablanca.points.map((pt) => (
                <li
                  key={pt.factor}
                  className="border-t border-[#EDF1F6] pt-3 first:border-t-0 first:pt-0 dark:border-[#1E324D]"
                >
                  <p className="text-xs font-semibold text-[#164B8C] dark:text-[#63A4F5]">
                    {pt.factor}
                  </p>
                  <p className="mt-1">{pt.text}</p>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      {/* 7. Local Reality / Ground Voices */}
      <section aria-labelledby="ground-voices-title" className="space-y-5">
        <div>
          <h2
            id="ground-voices-title"
            className="text-balance text-xl font-bold tracking-tight text-[#0F2440] sm:text-2xl dark:text-[#EDF3FA]"
          >
            {data.detail.groundVoicesTitle}
          </h2>
          <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-[#44556B] dark:text-[#B6C7DC]">
            {data.detail.groundVoicesLead}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {sector.groundVoices.map((voice) => (
            <article
              key={voice.speakerOrCase}
              className="flex flex-col justify-between rounded-xl border border-[#DCE3EC] bg-white p-5 dark:border-[#1E324D] dark:bg-[#0E1F38]"
            >
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B708B] dark:text-[#9FB3CA]">
                  <MessageSquareQuote className={`h-3.5 w-3.5 shrink-0 ${theme.accentText}`} aria-hidden="true" />
                  <span>{voice.location}</span>
                </p>
                <h3 className="mt-2 text-sm font-bold leading-snug text-[#0F2440] dark:text-[#EDF3FA]">
                  {voice.speakerOrCase}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#334863] dark:text-[#C8D7EA]">
                  {voice.quoteOrSummary}
                </p>
              </div>
              <p className={`mt-4 border-t border-[#EDF1F6] pt-3 text-xs font-semibold dark:border-[#1E324D] ${theme.accentText}`}>
                {voice.contextNote}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 8. Effects of AI & Filterable Articles / Sources */}
      <section aria-labelledby="sector-articles-title" className="space-y-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <h2
              id="sector-articles-title"
              className="text-balance text-xl font-bold tracking-tight text-[#0F2440] sm:text-2xl dark:text-[#EDF3FA]"
            >
              {sector.articlesSection.title}
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#44556B] dark:text-[#B6C7DC]">
              {sector.articlesSection.lead}
            </p>
          </div>

          {/* Interactive category filter buttons */}
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label={sector.articlesSection.title}
          >
            {data.detail.articleFilters.map((filterItem) => {
              const isSelected = articleFilter === filterItem.id;
              return (
                <button
                  key={filterItem.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setArticleFilter(filterItem.id)}
                  className={`min-h-[36px] rounded-lg border px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B8C] ${
                    isSelected
                      ? 'border-[#164B8C] bg-[#164B8C] text-white dark:border-[#5D9CEC] dark:bg-[#5D9CEC] dark:text-[#091526]'
                      : 'border-[#DCE3EC] bg-white text-[#44556B] hover:border-[#164B8C]/60 hover:text-[#0F2440] dark:border-[#243B59] dark:bg-[#0E1F38] dark:text-[#B6C7DC] dark:hover:border-[#5D9CEC]/60 dark:hover:text-[#EDF3FA]'
                  }`}
                >
                  {filterItem.label}
                </button>
              );
            })}
          </div>
        </div>

        {filteredArticles.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                className="flex flex-col justify-between rounded-xl border border-[#DCE3EC] bg-white p-6 transition-shadow duration-200 hover:shadow-[0_14px_28px_-14px_rgba(15,36,64,0.2)] dark:border-[#1E324D] dark:bg-[#0E1F38]"
              >
                <div>
                  <p className="text-xs font-medium text-[#5B708B] dark:text-[#9FB3CA]">
                    <span className={`font-semibold ${theme.accentText}`}>
                      {article.categoryLabel}
                    </span>{' '}
                    <span aria-hidden="true">·</span> {article.sourceMeta}
                  </p>
                  <h3 className="mt-2.5 text-base font-bold leading-snug text-[#0F2440] dark:text-[#EDF3FA]">
                    {article.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#44556B] dark:text-[#B6C7DC]">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-5 border-t border-[#EDF1F6] pt-4 dark:border-[#1E324D]">
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-bold text-[#164B8C] whitespace-nowrap transition-colors hover:text-[#0F2440] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B8C] dark:text-[#63A4F5] dark:hover:text-[#EDF3FA]"
                  >
                    <span>{data.detail.readArticleLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-[#DCE3EC] bg-white p-8 text-center text-sm text-[#44556B] dark:border-[#1E324D] dark:bg-[#0E1F38] dark:text-[#B6C7DC]">
            {data.detail.emptyArticlesText}
          </div>
        )}
      </section>

      {/* 9. Footer Navigation to Next Sector */}
      <div className="flex flex-col items-stretch justify-between gap-4 rounded-2xl border border-[#DCE3EC] bg-white p-6 sm:flex-row sm:items-center dark:border-[#1E324D] dark:bg-[#0E1F38]">
        <button
          type="button"
          onClick={onBackToSectors}
          className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] px-4 py-2 text-xs font-semibold text-[#0F2440] whitespace-nowrap shrink-0 transition-colors hover:border-[#164B8C] dark:border-[#243B59] dark:bg-[#132948] dark:text-[#EDF3FA]"
        >
          <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
          <span>{data.detail.backToSectors}</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectSector(nextSectorId)}
          className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B8C] ${SECTOR_THEME[nextSectorId].bgSolid}`}
        >
          <span>
            {data.detail.nextSectorPrefix} {nextSector.fullTitle}
          </span>
          <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
        </button>
      </div>

      {/* Click-to-Read Article Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#091526]/70 p-4 backdrop-blur-xs"
          onClick={() => setActiveArticle(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="article-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#DCE3EC] bg-white p-6 shadow-2xl md:p-8 dark:border-[#243B59] dark:bg-[#0E1F38]"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#DCE3EC] pb-4 dark:border-[#1E324D]">
              <div>
                <p className="text-xs font-medium text-[#5B708B] dark:text-[#9FB3CA]">
                  <span className={`font-semibold ${theme.accentText}`}>
                    {activeArticle.categoryLabel}
                  </span>{' '}
                  <span aria-hidden="true">·</span> {activeArticle.sourceMeta}
                </p>
                <h2
                  id="article-modal-title"
                  className="mt-1.5 text-balance text-xl font-bold text-[#0F2440] dark:text-[#EDF3FA]"
                >
                  {activeArticle.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label={data.detail.closeModalLabel}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] text-[#44556B] transition-colors hover:text-[#0F2440] dark:border-[#243B59] dark:bg-[#132948] dark:text-[#B6C7DC] dark:hover:text-[#EDF3FA]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 max-w-prose space-y-4 text-sm leading-relaxed text-[#334863] sm:text-base dark:text-[#C8D7EA]">
              {activeArticle.fullText.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className={`mt-6 rounded-xl border p-4 ${theme.softTint}`}>
              <p className={`text-xs font-bold ${theme.accentText}`}>
                {data.detail.takeawayLabel}
              </p>
              <p className="mt-1 text-sm font-medium leading-relaxed text-[#0F2440] dark:text-[#EDF3FA]">
                {activeArticle.keyTakeaway}
              </p>
            </div>

            <div className="mt-6 border-t border-[#DCE3EC] pt-4 dark:border-[#1E324D]">
              <p className="text-xs font-bold text-[#0F2440] dark:text-[#EDF3FA]">
                {data.detail.referencesLabel}
              </p>
              <ul className="mt-2 space-y-1 text-xs text-[#5B708B] dark:text-[#9FB3CA]">
                {activeArticle.references.map((ref) => (
                  <li key={ref}>{ref}</li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="min-h-[40px] rounded-lg bg-[#164B8C] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#113B6F] dark:bg-[#5D9CEC] dark:text-[#091526]"
              >
                {data.detail.closeModalLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
