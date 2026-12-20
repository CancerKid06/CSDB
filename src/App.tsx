import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Briefcase,
  Compass,
  Globe,
  Layers,
  Moon,
  Scale,
  Sun,
  TrendingUp,
} from 'lucide-react';
import { ExposureChart } from './components/ExposureChart';
import { SkillsChart } from './components/SkillsChart';
import { ProfileSimulator } from './components/ProfileSimulator';
import { TransformationTimeline } from './components/TransformationTimeline';
import {
  CasablancaSkylineVector,
  PillarGeometricEmblem,
  ZelligeSectionDivider,
} from './components/RegionalArt';
import casablancaHeroImg from './assets/images/hassan_ii_casablanca_hd_1797683513684.jpg';
import { SectorsSection } from './components/SectorsSection';
import { SectorDetailView } from './components/SectorDetailView';
import { SectorComparisonView } from './components/SectorComparisonView';
import { SubPageChrome, type DedicatedPageId } from './components/SubPageChrome';
import { RegionalOverviewMap } from './components/RegionalOverviewMap';
import { SkillsSnapshotBand } from './components/SkillsSnapshotBand';
import { AiSignalsPanel } from './components/AiSignalsPanel';
import { DemandTodayPanel } from './components/DemandTodayPanel';
import { HcpProvincesPanel } from './components/HcpProvincesPanel';
import { ModelsLabPanel } from './components/ModelsLabPanel';
import { REGIONAL_MAP_DATA } from './data/regionalTerritories';
import { SKILLS_SNAPSHOT_DATA } from './data/skillsSnapshot';
import { OBSERVATORY_COPY } from './data/observatoryCopy';
import { useObservatoryDatasets } from './data/observatoryTypes';
import { SECTOR_MODELS, type SectorId } from './data/sectorModels';
import {
  TRANSLATIONS,
  type LanguageCode,
  type SkillFilterId,
} from './data/translations';

const LANG_STORAGE_KEY = 'casa-settat-lang';
const THEME_STORAGE_KEY = 'casa-settat-theme';

type AppViewState =
  | { type: 'home' }
  | { type: 'before_after' }
  | { type: 'skills' }
  | { type: 'sectors' }
  | { type: 'sector'; sectorId: SectorId }
  | { type: 'compare' }
  | { type: 'profile' }
  | { type: 'solutions' }
  | { type: 'sources' };

const HASH_BY_PAGE: Record<DedicatedPageId, string> = {
  before_after: '#avant-apres',
  skills: '#competences',
  sectors: '#secteurs',
  solutions: '#solutions',
  sources: '#sources',
  profile: '#mon-profil',
};

function getViewFromHash(): AppViewState {
  if (typeof window === 'undefined') return { type: 'home' };
  const hash = window.location.hash;
  if (hash === '#comparer-secteurs') return { type: 'compare' };
  if (hash === '#secteur/primaire') return { type: 'sector', sectorId: 'primaire' };
  if (hash === '#secteur/secondaire') return { type: 'sector', sectorId: 'secondaire' };
  if (hash === '#secteur/tertiaire') return { type: 'sector', sectorId: 'tertiaire' };
  if (hash === '#avant-apres') return { type: 'before_after' };
  if (hash === '#competences') return { type: 'skills' };
  if (hash === '#secteurs') return { type: 'sectors' };
  if (hash === '#solutions' || hash === '#recommandations') return { type: 'solutions' };
  if (hash === '#sources') return { type: 'sources' };
  if (hash === '#mon-profil' || hash === '#simulateur') return { type: 'profile' };
  return { type: 'home' };
}

const LANGUAGE_OPTIONS: Array<{ code: LanguageCode; label: string }> = [
  { code: 'fr', label: 'FR' },
  { code: 'en', label: 'EN' },
  { code: 'ar', label: 'العربية' },
];

const HOME_DIRECTORY_COPY: Record<
  LanguageCode,
  {
    title: string;
    subtitle: string;
    openLabel: string;
  }
> = {
  fr: {
    title: 'Pages de l’observatoire',
    subtitle: 'Accédez directement à chaque analyse dans sa page dédiée.',
    openLabel: 'Ouvrir',
  },
  en: {
    title: 'Observatory Chapters',
    subtitle: 'Open each topic on its own dedicated page without scrolling.',
    openLabel: 'Open',
  },
  ar: {
    title: 'ملفات المرصد',
    subtitle: 'افتح كل محور في صفحته المستقلة مباشرة دون تمرير طويل.',
    openLabel: 'فتح',
  },
};

function getInitialLanguage(): LanguageCode {
  if (typeof window === 'undefined') return 'fr';
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'fr' || saved === 'en' || saved === 'ar') return saved;
  } catch {
    // ignore storage access errors
  }
  return 'fr';
}

function getInitialDarkMode(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
  } catch {
    // ignore storage access errors
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
}

export default function App() {
  const [lang, setLang] = useState<LanguageCode>(getInitialLanguage);
  const [isDark, setIsDark] = useState<boolean>(getInitialDarkMode);
  const [hasManualTheme, setHasManualTheme] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      return saved === 'dark' || saved === 'light';
    } catch {
      return false;
    }
  });
  const [skillFilter, setSkillFilter] = useState<SkillFilterId>('all');
  const [selectedTimelineId, setSelectedTimelineId] = useState<string>('avant-2020');
  const [viewMode, setViewMode] = useState<AppViewState>(getViewFromHash);

  const t = TRANSLATIONS[lang];
  const obsCopy = OBSERVATORY_COPY[lang];
  const observatory = useObservatoryDatasets();
  const sectorModuleData = SECTOR_MODELS[lang];
  const directoryCopy = HOME_DIRECTORY_COPY[lang];

  const pageLabels: Record<DedicatedPageId, string> = {
    before_after: t.nav.beforeAfter,
    skills: t.nav.skills,
    sectors: t.nav.sectors,
    solutions: t.nav.solutions,
    sources: t.nav.sources,
    profile: t.nav.profileCta.replace(/\s*[→←]\s*$/, ''),
  };

  useEffect(() => {
    const onHashChange = () => {
      setViewMode(getViewFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const pushHash = (nextHash: string) => {
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateHome = () => {
    setViewMode({ type: 'home' });
    pushHash('#accueil');
  };

  const handleNavigatePage = (pageId: DedicatedPageId) => {
    setViewMode({ type: pageId });
    pushHash(HASH_BY_PAGE[pageId]);
  };

  const handleOpenSector = (sectorId: SectorId) => {
    setViewMode({ type: 'sector', sectorId });
    pushHash(`#secteur/${sectorId}`);
  };

  const handleOpenCompare = () => {
    setViewMode({ type: 'compare' });
    pushHash('#comparer-secteurs');
  };

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t.meta.pageTitle;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang, t.meta.pageTitle]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  useEffect(() => {
    if (hasManualTheme || typeof window === 'undefined' || !window.matchMedia) return;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      setIsDark(e.matches);
    };
    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, [hasManualTheme]);

  const handleToggleTheme = () => {
    setHasManualTheme(true);
    setIsDark((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next ? 'dark' : 'light');
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const filteredSkills =
    skillFilter === 'all'
      ? t.skillsSection.items
      : t.skillsSection.items.filter((item) => item.categoryId === skillFilter);

  const activeFilterLabel =
    t.skillsSection.filters.find((f) => f.id === skillFilter)?.label ?? '';

  const isSectorFamilyActive =
    viewMode.type === 'sectors' || viewMode.type === 'sector' || viewMode.type === 'compare';

  const navLinkClass = (active: boolean) =>
    `whitespace-nowrap shrink-0 border-b-2 py-1 transition-colors ${
      active
        ? 'border-[#164B8C] font-semibold text-[#164B8C] dark:border-[#5D9CEC] dark:text-[#63A4F5]'
        : 'border-transparent hover:text-[#164B8C] dark:hover:text-[#63A4F5]'
    }`;

  const renderBeforeAfterSection = () => (
    <section id="avant-apres" aria-labelledby="avant-apres-title" className="space-y-6">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-medium text-[#5B708B] dark:text-[#9FB3CA]">
            {t.beforeAfter.kicker}
          </p>
          <h1
            id="avant-apres-title"
            className="mt-1 text-2xl font-extrabold tracking-tight text-[#0F2440] sm:text-3xl dark:text-[#EDF3FA]"
          >
            {t.beforeAfter.title}
          </h1>
          <p className="mt-1 text-xs text-[#5B708B] dark:text-[#9FB3CA]">
            {t.beforeAfter.subtitleMeta}
          </p>
        </div>
        <div className="hidden lg:block lg:w-[340px]">
          <CasablancaSkylineVector ariaLabel={t.beforeAfter.title} />
        </div>
      </div>

      <TransformationTimeline
        guide={t.beforeAfter.timelineGuide}
        steps={t.beforeAfter.timelineSteps}
        selectedStepId={selectedTimelineId}
        onSelectStep={setSelectedTimelineId}
        labels={{
          timelineAriaLabel: t.beforeAfter.timelineAriaLabel,
          prevLabel: t.beforeAfter.prevLabel,
          nextLabel: t.beforeAfter.nextLabel,
          ofWord: t.beforeAfter.ofWord,
          pointsHeading: t.beforeAfter.pointsHeading,
          workerImpactHeading: t.beforeAfter.workerImpactHeading,
          comparisonHeading: t.beforeAfter.comparisonHeading,
          beforeLabel: t.beforeAfter.beforeLabel,
          afterLabel: t.beforeAfter.afterLabel,
        }}
      />

      <div className="rounded-xl border border-[#DCE3EC] bg-white p-6 dark:border-[#1E324D] dark:bg-[#0E1F38]">
        <div className="mb-4 space-y-1.5">
          <h2 className="text-base font-bold text-[#0F2440] dark:text-[#EDF3FA]">
            {t.beforeAfter.iloTitle}
          </h2>
          <p className="max-w-3xl text-sm leading-relaxed text-[#44556B] dark:text-[#B6C7DC]">
            {t.beforeAfter.chartGuide}
          </p>
        </div>

        <div className="mb-5 grid grid-cols-1 gap-3 rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] p-4 sm:grid-cols-3 dark:border-[#1E324D] dark:bg-[#0B192E]">
          {t.beforeAfter.iloBenchmarks.map((item) => (
            <div key={item.label} className="flex items-baseline justify-between gap-2 sm:block">
              <p className="font-mono-tabular text-xl font-bold text-[#0F2440] dark:text-[#EDF3FA]">
                {item.value}
              </p>
              <p className="text-xs text-[#44556B] dark:text-[#B6C7DC]">{item.label}</p>
            </div>
          ))}
          <p className="text-xs leading-relaxed text-[#5B708B] sm:col-span-3 sm:border-t sm:border-[#DCE3EC] sm:pt-2.5 dark:text-[#9FB3CA] dark:sm:border-[#1E324D]">
            {t.beforeAfter.iloBenchmarkNote}
          </p>
        </div>

        <ExposureChart
          levels={t.beforeAfter.iloExposureLevels}
          isDark={isDark}
          seriesLabel={t.beforeAfter.chartSeriesLabel}
          countSuffix={t.beforeAfter.chartCountSuffix}
          outOfLabel={t.beforeAfter.chartOutOfLabel}
          examplesPrefix={t.beforeAfter.chartExamplesPrefix}
          ariaLabel={t.beforeAfter.chartAriaLabel}
        />

        <div className="mt-4 grid grid-cols-1 gap-3 border-t border-[#DCE3EC] pt-4 sm:grid-cols-2 lg:grid-cols-4 dark:border-[#1E324D]">
          {t.beforeAfter.iloExposureLevels.map((lvl) => {
            const labelTone =
              lvl.tone === 'risk'
                ? 'text-[#C62838] dark:text-[#F05D6B]'
                : lvl.tone === 'amber'
                  ? 'text-[#164B8C] dark:text-[#63A4F5]'
                  : lvl.tone === 'growth'
                    ? 'text-[#087A4B] dark:text-[#24C284]'
                    : 'text-[#5B708B] dark:text-[#9FB3CA]';
            return (
              <div key={lvl.level} className="text-xs">
                <p className={`font-semibold ${labelTone}`}>{lvl.level}</p>
                <p className="mt-0.5 text-[#5B708B] dark:text-[#9FB3CA]">{lvl.examples}</p>
              </div>
            );
          })}
        </div>
      </div>

      {observatory.hcpProvinces && (
        <HcpProvincesPanel data={observatory.hcpProvinces} lang={lang} isDark={isDark} />
      )}

      {observatory.aiTrends && (
        <AiSignalsPanel data={observatory.aiTrends} lang={lang} isDark={isDark} />
      )}

      {observatory.loading && (
        <p className="rounded-lg border border-[#DCE3EC] bg-white px-4 py-3 text-xs text-[#5B708B] dark:border-[#1E324D] dark:bg-[#0E1F38] dark:text-[#9FB3CA]">
          {obsCopy.loadingLabel}
        </p>
      )}
      {observatory.error && (
        <p className="rounded-lg border border-[#C62838]/30 bg-white px-4 py-3 text-xs text-[#C62838] dark:border-[#F05D6B]/30 dark:bg-[#0E1F38] dark:text-[#F05D6B]">
          {obsCopy.errorLabel} {obsCopy.retryNote}
        </p>
      )}
    </section>
  );

  const renderSkillsSection = () => (
    <div className="space-y-10">
      <SkillsSnapshotBand copy={SKILLS_SNAPSHOT_DATA[lang]} />

      <section
        id="competences"
        aria-labelledby="competences-title"
        className="space-y-6"
      >
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#5B708B] dark:text-[#9FB3CA]">
              {t.skillsSection.kicker}
            </p>
            <h2
              id="competences-title"
              className="mt-1 text-2xl font-extrabold tracking-tight text-[#0F2440] sm:text-3xl dark:text-[#EDF3FA]"
            >
              {t.skillsSection.title}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#44556B] dark:text-[#B6C7DC]">
              {t.skillsSection.subtitle}
            </p>
          </div>

        <div
          className="flex flex-wrap items-center gap-1.5 rounded-lg border border-[#DCE3EC] bg-white p-1 dark:border-[#1E324D] dark:bg-[#0E1F38]"
          role="tablist"
          aria-label={t.skillsSection.filterAriaLabel}
        >
          {t.skillsSection.filters.map((filterObj) => {
            const isActive = skillFilter === filterObj.id;
            return (
              <button
                key={filterObj.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSkillFilter(filterObj.id)}
                className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B8C] ${
                  isActive
                    ? 'bg-[#164B8C] text-white dark:bg-[#5D9CEC] dark:text-[#091526]'
                    : 'text-[#44556B] hover:bg-[#F7F9FB] hover:text-[#0F2440] dark:text-[#B6C7DC] dark:hover:bg-[#132948] dark:hover:text-[#EDF3FA]'
                }`}
              >
                {filterObj.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-xl border border-[#DCE3EC] bg-white p-6 dark:border-[#1E324D] dark:bg-[#0E1F38]">
        <p className="mb-4 max-w-3xl text-sm leading-relaxed text-[#44556B] dark:text-[#B6C7DC]">
          {t.skillsSection.chartGuide}
        </p>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4 border-t border-b border-[#DCE3EC] py-3 text-xs text-[#5B708B] dark:border-[#1E324D] dark:text-[#9FB3CA]">
          <span>
            {t.skillsSection.displayedCategoryPrefix}{' '}
            <strong className="font-semibold text-[#0F2440] dark:text-[#EDF3FA]">
              {activeFilterLabel}
            </strong>{' '}
            · <span className="font-mono-tabular">{filteredSkills.length}</span>{' '}
            {t.skillsSection.itemsDisplayedSuffix}
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-[#164B8C] dark:bg-[#5D9CEC]" />
              <span>{t.skillsSection.categoryLegend.soft_lang}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-[#087A4B] dark:bg-[#24C284]" />
              <span>{t.skillsSection.categoryLegend.finance_mgmt}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-[#C62838] dark:bg-[#F05D6B]" />
              <span>{t.skillsSection.categoryLegend.tech_ai}</span>
            </span>
          </div>
        </div>

        <SkillsChart
          skills={filteredSkills}
          isDark={isDark}
          seriesLabel={t.skillsSection.chartSeriesLabel}
          tooltipPrefix={t.skillsSection.chartTooltipPrefix}
          ariaLabel={t.skillsSection.chartAriaLabel}
        />
      </div>
    </section>

      {observatory.demandToday && (
        <DemandTodayPanel data={observatory.demandToday} lang={lang} />
      )}

      {observatory.loading && (
        <p className="rounded-lg border border-[#DCE3EC] bg-white px-4 py-3 text-xs text-[#5B708B] dark:border-[#1E324D] dark:bg-[#0E1F38] dark:text-[#9FB3CA]">
          {obsCopy.loadingLabel}
        </p>
      )}
      {observatory.error && (
        <p className="rounded-lg border border-[#C62838]/30 bg-white px-4 py-3 text-xs text-[#C62838] dark:border-[#F05D6B]/30 dark:bg-[#0E1F38] dark:text-[#F05D6B]">
          {obsCopy.errorLabel} {obsCopy.retryNote}
        </p>
      )}
    </div>
  );

  const renderProfileSection = () => (
    <section id="simulateur" aria-labelledby="simulateur-title" className="space-y-6">
      <div>
        <p className="text-xs font-medium text-[#5B708B] dark:text-[#9FB3CA]">
          {t.simulatorSection.kicker}
        </p>
        <h1
          id="simulateur-title"
          className="mt-1 text-2xl font-extrabold tracking-tight text-[#0F2440] sm:text-3xl dark:text-[#EDF3FA]"
        >
          {t.simulatorSection.title}
        </h1>
        <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[#44556B] dark:text-[#B6C7DC]">
          {t.simulatorSection.subtitle}
        </p>
      </div>

      <ProfileSimulator roles={t.simulatorSection.roles} copy={t.simulatorSection.copy} />

      {observatory.modelsLab && (
        <ModelsLabPanel data={observatory.modelsLab} lang={lang} isDark={isDark} />
      )}

      {observatory.loading && (
        <p className="rounded-lg border border-[#DCE3EC] bg-white px-4 py-3 text-xs text-[#5B708B] dark:border-[#1E324D] dark:bg-[#0E1F38] dark:text-[#9FB3CA]">
          {obsCopy.loadingLabel}
        </p>
      )}
      {observatory.error && (
        <p className="rounded-lg border border-[#C62838]/30 bg-white px-4 py-3 text-xs text-[#C62838] dark:border-[#F05D6B]/30 dark:bg-[#0E1F38] dark:text-[#F05D6B]">
          {obsCopy.errorLabel} {obsCopy.retryNote}
        </p>
      )}
    </section>
  );

  const renderSolutionsSection = () => (
    <section id="recommandations" aria-labelledby="recommandations-title" className="space-y-6">
      <div>
        <p className="text-xs font-medium text-[#5B708B] dark:text-[#9FB3CA]">
          {t.recommendationsSection.kicker}
        </p>
        <h1
          id="recommandations-title"
          className="mt-1 text-2xl font-extrabold tracking-tight text-[#0F2440] sm:text-3xl dark:text-[#EDF3FA]"
        >
          {t.recommendationsSection.title}
        </h1>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {t.recommendationsSection.items.map((rec, index) => {
          const Icons = [BookOpen, Scale, TrendingUp];
          const Icon = Icons[index] ?? Briefcase;
          const paletteStyles = [
            {
              stripe: 'bg-[#164B8C] dark:bg-[#5D9CEC]',
              text: 'text-[#164B8C] dark:text-[#63A4F5]',
              emblem: 'blue' as const,
            },
            {
              stripe: 'bg-[#C62838] dark:bg-[#F05D6B]',
              text: 'text-[#C62838] dark:text-[#F05D6B]',
              emblem: 'red' as const,
            },
            {
              stripe: 'bg-[#087A4B] dark:bg-[#24C284]',
              text: 'text-[#087A4B] dark:text-[#24C284]',
              emblem: 'green' as const,
            },
          ];
          const accent = paletteStyles[index] ?? paletteStyles[0];
          return (
            <article
              key={rec.title}
              className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#DCE3EC] bg-white dark:border-[#1E324D] dark:bg-[#0E1F38]"
            >
              <div className={`h-1 w-full ${accent.stripe}`} aria-hidden="true" />
              <div className="p-6">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <PillarGeometricEmblem tone={accent.emblem} />
                    <span className={`text-xs font-semibold ${accent.text}`}>{rec.category}</span>
                  </div>
                  <Icon className={`h-4 w-4 shrink-0 ${accent.text}`} aria-hidden="true" />
                </div>
                <h2 className="mt-3 text-lg font-bold text-[#0F2440] dark:text-[#EDF3FA]">
                  {rec.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#44556B] dark:text-[#B6C7DC]">
                  {rec.description}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );

  const renderSourcesSection = () => (
    <section id="sources" aria-labelledby="sources-title" className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium text-[#5B708B] dark:text-[#9FB3CA]">
            {t.sourcesSection.kicker}
          </p>
          <h1
            id="sources-title"
            className="mt-1 text-2xl font-extrabold tracking-tight text-[#0F2440] sm:text-3xl dark:text-[#EDF3FA]"
          >
            {t.sourcesSection.title}
          </h1>
        </div>
        <div className="hidden sm:block sm:w-[240px]">
          <CasablancaSkylineVector ariaLabel={t.sourcesSection.title} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 rounded-xl border border-[#DCE3EC] bg-white p-6 md:grid-cols-3 dark:border-[#1E324D] dark:bg-[#0E1F38]">
        {t.sourcesSection.groups.map((sourceGroup) => (
          <div key={sourceGroup.group} className="space-y-2.5">
            <h2 className="text-sm font-bold text-[#0F2440] dark:text-[#EDF3FA]">
              {sourceGroup.group}
            </h2>
            <ul className="space-y-2 text-xs leading-relaxed text-[#44556B] dark:text-[#B6C7DC]">
              {sourceGroup.items.map((item) => (
                <li
                  key={item}
                  className="border-t border-[#EDF1F6] pt-2 first:border-t-0 first:pt-0 dark:border-[#1E324D]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );

  const homeDirectoryCards: Array<{
    pageId: DedicatedPageId;
    kicker: string;
    title: string;
    Icon: typeof TrendingUp;
  }> = [
    {
      pageId: 'before_after',
      kicker: t.beforeAfter.kicker,
      title: t.nav.beforeAfter,
      Icon: TrendingUp,
    },
    {
      pageId: 'skills',
      kicker: t.skillsSection.kicker,
      title: t.nav.skills,
      Icon: BarChart3,
    },
    {
      pageId: 'sectors',
      kicker: sectorModuleData.landing.sectionTitle,
      title: t.nav.sectors,
      Icon: Layers,
    },
    {
      pageId: 'profile',
      kicker: t.simulatorSection.kicker,
      title: pageLabels.profile,
      Icon: Compass,
    },
    {
      pageId: 'solutions',
      kicker: t.recommendationsSection.kicker,
      title: t.nav.solutions,
      Icon: Scale,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F7F9FB] text-[#0F2440] transition-colors duration-200 dark:bg-[#091526] dark:text-[#EDF3FA]">
      {/* Top Bar Contract: 1-row, 3-zone header */}
      <header className="sticky top-0 z-30 border-b border-[#DCE3EC] bg-white/95 backdrop-blur-sm dark:border-[#1E324D] dark:bg-[#0B192E]/95">
        <div className="grid h-1 w-full grid-cols-3" aria-hidden="true">
          <span className="bg-[#164B8C] dark:bg-[#4E8FE6]" />
          <span className="bg-[#087A4B] dark:bg-[#24C284]" />
          <span className="bg-[#C62838] dark:bg-[#F05D6B]" />
        </div>
        <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-10">
          <a
            href="#accueil"
            onClick={(e) => {
              e.preventDefault();
              handleNavigateHome();
            }}
            className="font-display text-base font-bold tracking-tight text-[#0F2440] whitespace-nowrap shrink-0 dark:text-[#EDF3FA]"
          >
            {t.meta.brand}
          </a>

          <nav
            aria-label={t.nav.ariaLabel}
            className="hidden items-center gap-6 text-sm font-medium text-[#44556B] md:flex dark:text-[#B6C7DC]"
          >
            <a
              href="#avant-apres"
              onClick={(e) => {
                e.preventDefault();
                handleNavigatePage('before_after');
              }}
              aria-current={viewMode.type === 'before_after' ? 'page' : undefined}
              className={navLinkClass(viewMode.type === 'before_after')}
            >
              {t.nav.beforeAfter}
            </a>
            <a
              href="#competences"
              onClick={(e) => {
                e.preventDefault();
                handleNavigatePage('skills');
              }}
              aria-current={viewMode.type === 'skills' ? 'page' : undefined}
              className={navLinkClass(viewMode.type === 'skills')}
            >
              {t.nav.skills}
            </a>
            <a
              href="#secteurs"
              onClick={(e) => {
                e.preventDefault();
                handleNavigatePage('sectors');
              }}
              aria-current={isSectorFamilyActive ? 'page' : undefined}
              className={navLinkClass(isSectorFamilyActive)}
            >
              {t.nav.sectors}
            </a>
            <a
              href="#solutions"
              onClick={(e) => {
                e.preventDefault();
                handleNavigatePage('solutions');
              }}
              aria-current={viewMode.type === 'solutions' ? 'page' : undefined}
              className={navLinkClass(viewMode.type === 'solutions')}
            >
              {t.nav.solutions}
            </a>
          </nav>

          <a
            href="#mon-profil"
            onClick={(e) => {
              e.preventDefault();
              handleNavigatePage('profile');
            }}
            aria-current={viewMode.type === 'profile' ? 'page' : undefined}
            className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B8C] ${
              viewMode.type === 'profile'
                ? 'bg-[#0F2440] ring-2 ring-[#164B8C]/40 dark:bg-[#5D9CEC] dark:text-[#091526]'
                : 'bg-[#164B8C] hover:bg-[#113B6F] dark:bg-[#2566B5] dark:hover:bg-[#3175C8]'
            }`}
          >
            <span>{t.nav.profileCta}</span>
            <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
          </a>
        </div>

        {/* Compact Mobile Navigation Strip */}
        <nav
          aria-label={t.nav.ariaLabel}
          className="flex items-center gap-2 overflow-x-auto border-t border-[#EDF1F6] px-4 py-2 text-xs font-semibold text-[#44556B] md:hidden dark:border-[#1E324D] dark:text-[#B6C7DC]"
        >
          {(
            [
              { id: 'before_after', label: t.nav.beforeAfter },
              { id: 'skills', label: t.nav.skills },
              { id: 'sectors', label: t.nav.sectors },
              { id: 'solutions', label: t.nav.solutions },
            ] as const
          ).map((item) => {
            const isActive =
              item.id === 'sectors' ? isSectorFamilyActive : viewMode.type === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigatePage(item.id)}
                className={`min-h-[32px] rounded-md px-3 py-1 whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'bg-[#164B8C] text-white dark:bg-[#5D9CEC] dark:text-[#091526]'
                    : 'bg-[#F7F9FB] text-[#44556B] dark:bg-[#0E1F38] dark:text-[#B6C7DC]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      <main
        id="top"
        className={viewMode.type === 'home' ? 'pb-14 pt-0' : 'space-y-8 pb-14 pt-0'}
      >
        {/* Full-Width Display Control Strip: Language (FR / EN / AR) + Dynamic Dark Mode */}
        <div className="w-full border-b border-[#DCE3EC] bg-white dark:border-[#1E324D] dark:bg-[#0D1D33]">
          <div className="mx-auto flex w-full max-w-[1400px] flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-10">
            <p className="text-xs font-medium text-[#5B708B] dark:text-[#9FB3CA]">
              {t.controls.toolbarLabel}
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              <div
                className="inline-flex items-center gap-1 rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] p-0.5 dark:border-[#243B59] dark:bg-[#091526]"
                role="group"
                aria-label={t.controls.langGroupAria}
              >
                <Globe
                  className="ms-1.5 me-1 h-3.5 w-3.5 shrink-0 text-[#5B708B] dark:text-[#9FB3CA]"
                  aria-hidden="true"
                />
                {LANGUAGE_OPTIONS.map((option) => {
                  const isActive = lang === option.code;
                  return (
                    <button
                      key={option.code}
                      type="button"
                      onClick={() => setLang(option.code)}
                      aria-pressed={isActive}
                      className={`min-h-[30px] rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B8C] ${
                        isActive
                          ? 'bg-[#164B8C] text-white dark:bg-[#5D9CEC] dark:text-[#091526]'
                          : 'text-[#44556B] hover:bg-white hover:text-[#0F2440] dark:text-[#B6C7DC] dark:hover:bg-[#132948] dark:hover:text-[#EDF3FA]'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleToggleTheme}
                aria-pressed={isDark}
                aria-label={isDark ? t.controls.themeToLightAria : t.controls.themeToDarkAria}
                className="inline-flex min-h-[34px] items-center gap-2 rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] px-3 py-1.5 text-xs font-semibold text-[#0F2440] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B8C] dark:border-[#243B59] dark:bg-[#132948] dark:text-[#EDF3FA] dark:hover:bg-[#19355C]"
              >
                {isDark ? (
                  <Sun className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                ) : (
                  <Moon className="h-3.5 w-3.5 text-[#164B8C]" aria-hidden="true" />
                )}
                <span>{isDark ? t.controls.themeLightLabel : t.controls.themeDarkLabel}</span>
              </button>
            </div>
          </div>
        </div>

        {/* PAGE ROUTER */}
        {viewMode.type === 'sector' ? (
          <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-10">
            <SectorDetailView
              data={sectorModuleData}
              sectorId={viewMode.sectorId}
              onSelectSector={handleOpenSector}
              onBackToSectors={() => handleNavigatePage('sectors')}
            />
          </div>
        ) : viewMode.type === 'compare' ? (
          <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-10">
            <SectorComparisonView
              data={sectorModuleData}
              onSelectSector={handleOpenSector}
              onBackToSectors={() => handleNavigatePage('sectors')}
            />
          </div>
        ) : viewMode.type === 'before_after' ? (
          <SubPageChrome
            lang={lang}
            pageId="before_after"
            pageLabels={pageLabels}
            onNavigateHome={handleNavigateHome}
            onNavigatePage={handleNavigatePage}
          >
            {renderBeforeAfterSection()}
          </SubPageChrome>
        ) : viewMode.type === 'skills' ? (
          <SubPageChrome
            lang={lang}
            pageId="skills"
            pageLabels={pageLabels}
            onNavigateHome={handleNavigateHome}
            onNavigatePage={handleNavigatePage}
          >
            {renderSkillsSection()}
          </SubPageChrome>
        ) : viewMode.type === 'sectors' ? (
          <SubPageChrome
            lang={lang}
            pageId="sectors"
            pageLabels={pageLabels}
            onNavigateHome={handleNavigateHome}
            onNavigatePage={handleNavigatePage}
          >
            <SectorsSection
              data={sectorModuleData}
              onSelectSector={handleOpenSector}
              onOpenCompare={handleOpenCompare}
            />
          </SubPageChrome>
        ) : viewMode.type === 'profile' ? (
          <SubPageChrome
            lang={lang}
            pageId="profile"
            pageLabels={pageLabels}
            onNavigateHome={handleNavigateHome}
            onNavigatePage={handleNavigatePage}
          >
            {renderProfileSection()}
          </SubPageChrome>
        ) : viewMode.type === 'solutions' ? (
          <SubPageChrome
            lang={lang}
            pageId="solutions"
            pageLabels={pageLabels}
            onNavigateHome={handleNavigateHome}
            onNavigatePage={handleNavigatePage}
          >
            {renderSolutionsSection()}
          </SubPageChrome>
        ) : viewMode.type === 'sources' ? (
          <SubPageChrome
            lang={lang}
            pageId="sources"
            pageLabels={pageLabels}
            onNavigateHome={handleNavigateHome}
            onNavigatePage={handleNavigatePage}
          >
            {renderSourcesSection()}
          </SubPageChrome>
        ) : (
          /* HOME PAGE: Harmonized-Width Parallax Hero Overlay + Integrated Glass Stats Strip + Regional Map + Chapters */
          <div className="mx-auto w-full max-w-[1400px] space-y-12 px-4 pt-6 sm:px-6 lg:px-10">
            <section
              id="chiffres-cles"
              aria-labelledby="hero-title"
              className="relative w-full overflow-hidden rounded-2xl border border-[#DCE3EC] bg-[#0B1626] shadow-[0_20px_48px_-18px_rgba(15,36,64,0.28)] [clip-path:inset(0_round_1rem)] dark:border-[#1E324D] dark:shadow-[0_20px_48px_-18px_rgba(0,0,0,0.65)]"
            >
              {/* Sharp native HD image pinned via viewport-fixed layer clipped cleanly to the rounded hero frame */}
              <img
                src={casablancaHeroImg}
                alt={t.meta.heroImageAlt}
                referrerPolicy="no-referrer"
                decoding="sync"
                fetchPriority="high"
                className="pointer-events-none fixed inset-0 z-0 h-full w-full object-cover object-[72%_44%] sm:object-[68%_42%] motion-reduce:absolute"
              />
              {/* Smooth dusk scrim: dark on text side, revealing the glowing mosque smoothly on the right */}
              <div
                className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(90deg,rgba(8,14,24,0.82)_0%,rgba(10,18,30,0.58)_38%,rgba(12,20,34,0.22)_68%,rgba(12,20,34,0.02)_100%)] rtl:bg-[linear-gradient(270deg,rgba(8,14,24,0.82)_0%,rgba(10,18,30,0.58)_38%,rgba(12,20,34,0.22)_68%,rgba(12,20,34,0.02)_100%)]"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(180deg,rgba(8,14,24,0.26)_0%,rgba(8,14,24,0.02)_32%,rgba(8,14,24,0.08)_68%,rgba(8,14,24,0.46)_100%)]"
                aria-hidden="true"
              />

              <div className="relative z-10 flex min-h-[540px] w-full flex-col justify-between gap-10 px-6 py-12 sm:px-10 lg:min-h-[620px] lg:px-12 lg:py-16">
                <div className="max-w-2xl space-y-5">
                  <div className="flex items-center gap-3">
                    <span
                      className="inline-flex h-1.5 w-14 overflow-hidden rounded-full bg-white/25"
                      aria-hidden="true"
                    >
                      <span className="w-1/3 bg-[#3B82F6]" />
                      <span className="w-1/3 bg-[#10B981]" />
                      <span className="w-1/3 bg-[#EF4444]" />
                    </span>
                    <p className="text-xs font-semibold tracking-wide text-[#E2ECFA] sm:text-sm">
                      {t.meta.heroKicker}
                    </p>
                  </div>

                  <h1
                    id="hero-title"
                    className="text-balance text-3xl font-extrabold leading-[1.12] tracking-tight text-white [text-shadow:0_2px_18px_rgba(0,0,0,0.4)] sm:text-5xl lg:text-[3.35rem]"
                  >
                    {t.meta.title}
                  </h1>

                  <p className="max-w-xl text-base leading-relaxed text-[#EEF4FB] [text-shadow:0_1px_12px_rgba(0,0,0,0.38)] sm:text-xl">
                    {t.meta.subtitle}
                  </p>

                  <p className="max-w-xl text-sm leading-relaxed text-[#D8E2EE] [text-shadow:0_1px_10px_rgba(0,0,0,0.35)] sm:text-base">
                    {t.meta.regionalContext}
                  </p>

                  {/* Action button row matching institutional reference feel */}
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href="#avant-apres"
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavigatePage('before_after');
                      }}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#087A4B] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-[0_8px_20px_-6px_rgba(0,0,0,0.4)] transition-colors hover:bg-[#0A9159] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <span>{t.meta.heroPrimaryCta}</span>
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                    </a>
                    <a
                      href="#mon-profil"
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavigatePage('profile');
                      }}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-white/40 bg-[#0A2F26]/65 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 backdrop-blur-sm transition-colors hover:bg-[#0A2F26]/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <span>{t.meta.heroSecondaryCta}</span>
                    </a>
                  </div>
                </div>

                {/* Unified Translucent Dark-Emerald Stats Panel floating directly inside the Hero Overlay */}
                <div className="space-y-4">
                  <div className="rounded-xl border border-white/15 bg-[#073329]/82 p-6 shadow-[0_20px_48px_-14px_rgba(0,0,0,0.5)] backdrop-blur-md sm:p-7">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                      {t.kpis.map((kpi, idx) => (
                        <div
                          key={kpi.label}
                          className={
                            idx > 0
                              ? 'border-t border-white/15 pt-5 sm:border-t-0 sm:pt-0 lg:border-s lg:ps-7'
                              : ''
                          }
                        >
                          <p className="font-display tabular-nums text-2xl font-extrabold leading-none tracking-tight text-[#F6C84C] sm:text-3xl">
                            {kpi.value}
                          </p>
                          <h2 className="mt-2.5 text-sm font-semibold leading-snug text-white">
                            {kpi.label}
                          </h2>
                          <p className="mt-1 text-xs leading-relaxed text-[#D0E2DC]">
                            {kpi.kicker} · {kpi.context}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-white/90 [text-shadow:0_1px_10px_rgba(0,0,0,0.5)] sm:text-sm">
                    <span>{t.meta.heroCities}</span>
                    <span className="font-mono-tabular">{t.meta.heroWealthBadge}</span>
                  </div>
                </div>
              </div>

              <div className="relative z-10 grid h-1 w-full grid-cols-3" aria-hidden="true">
                <span className="bg-[#164B8C]" />
                <span className="bg-[#087A4B]" />
                <span className="bg-[#C62838]" />
              </div>
            </section>

            <div className="space-y-12">
              <ZelligeSectionDivider />

              <RegionalOverviewMap
                copy={REGIONAL_MAP_DATA[lang]}
                lang={lang}
                hcpData={observatory.hcpProvinces}
                onNavigateToSector={handleOpenSector}
              />

              <ZelligeSectionDivider />

              {/* Dedicated Pages Quick Directory */}
              <section aria-labelledby="chapters-directory-title" className="space-y-5">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#164B8C] dark:text-[#63A4F5]">
                    <Layers className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t.meta.brand}</span>
                  </div>
                  <h2
                    id="chapters-directory-title"
                    className="mt-1 text-balance text-2xl font-extrabold tracking-tight text-[#0F2440] dark:text-[#EDF3FA]"
                  >
                    {directoryCopy.title}
                  </h2>
                  <p className="mt-1 text-sm text-[#44556B] dark:text-[#B6C7DC]">
                    {directoryCopy.subtitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
                  {homeDirectoryCards.map((card, index) => {
                    const Icon = card.Icon;
                    const spanClass =
                      index < 3
                        ? 'lg:col-span-2'
                        : index === 4
                          ? 'sm:col-span-2 lg:col-span-3'
                          : 'lg:col-span-3';
                    return (
                      <button
                        key={card.pageId}
                        type="button"
                        onClick={() => handleNavigatePage(card.pageId)}
                        className={`group flex min-h-[168px] flex-col justify-between rounded-xl border border-[#DCE3EC] bg-white p-6 text-start transition-all duration-150 hover:-translate-y-0.5 hover:border-[#164B8C] hover:shadow-[0_14px_28px_-12px_rgba(15,36,64,0.2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B8C] sm:p-7 dark:border-[#1E324D] dark:bg-[#0E1F38] dark:hover:border-[#5D9CEC] ${spanClass}`}
                      >
                        <div>
                          <Icon
                            className="h-6 w-6 text-[#164B8C] dark:text-[#63A4F5]"
                            aria-hidden="true"
                          />
                          <p className="mt-4 text-xs font-medium text-[#5B708B] dark:text-[#9FB3CA]">
                            {card.kicker}
                          </p>
                          <h3 className="mt-1.5 text-base font-bold text-[#0F2440] sm:text-lg dark:text-[#EDF3FA]">
                            {card.title}
                          </h3>
                        </div>

                        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#164B8C] group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 dark:text-[#63A4F5]">
                          <span>{directoryCopy.openLabel}</span>
                          <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>
            </div>
          </div>
        )}
      </main>

      <footer className="border-t border-[#DCE3EC] bg-white dark:border-[#1E324D] dark:bg-[#0B192E]">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col items-start justify-between gap-3 px-4 py-6 text-xs text-[#5B708B] sm:flex-row sm:items-center sm:px-6 lg:px-10 dark:text-[#9FB3CA]">
          <span>{t.meta.footerText}</span>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#sources"
              onClick={(e) => {
                e.preventDefault();
                handleNavigatePage('sources');
              }}
              aria-current={viewMode.type === 'sources' ? 'page' : undefined}
              className={`font-medium transition-colors hover:text-[#164B8C] hover:underline dark:hover:text-[#63A4F5] ${
                viewMode.type === 'sources'
                  ? 'text-[#164B8C] underline dark:text-[#63A4F5]'
                  : 'text-[#5B708B] dark:text-[#9FB3CA]'
              }`}
            >
              {t.nav.sources}
            </a>
            <span className="text-[#DCE3EC] dark:text-[#1E324D]" aria-hidden="true">
              |
            </span>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="font-medium text-[#164B8C] hover:underline dark:text-[#63A4F5]"
            >
              {t.meta.backToTop}
            </a>
          </div>
        </div>
        <div className="grid h-1 w-full grid-cols-3" aria-hidden="true">
          <span className="bg-[#164B8C] dark:bg-[#4E8FE6]" />
          <span className="bg-[#087A4B] dark:bg-[#24C284]" />
          <span className="bg-[#C62838] dark:bg-[#F05D6B]" />
        </div>
      </footer>
    </div>
  );
}
