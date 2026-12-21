import { useEffect, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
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
  HeroGeometricLattice,
  PillarGeometricEmblem,
  RegionalImageFrame,
  ZelligeSectionDivider,
} from './components/RegionalArt';
import { PageHeroBanner } from './components/PageHeroBanner';
import {
  AnimatedStatValue,
  HeroParallaxBackdrop,
  INSTITUTIONAL_EASE,
  PageTransition,
  ReadingProgressBar,
  ScrollReveal,
} from './components/InstitutionalMotion';
import casablancaHeroImg from './assets/images/hassan_ii_casablanca_hd_1797683513684.jpg';
import bannerAvantApresImg from './assets/images/banner_avant_apres_1797894207691.jpg';
import bannerCompetencesImg from './assets/images/banner_competences_1797894210583.jpg';
import bannerProfilIaImg from './assets/images/banner_profil_ia_1797894209725.jpg';
import bannerSolutionsImg from './assets/images/banner_solutions_1797894208667.jpg';
import bannerSourcesImg from './assets/images/banner_sources_1797894210448.jpg';
import solutionReskillingImg from './assets/images/solution_reskilling_card_1797894211847.jpg';
import sectorFinanceImg from './assets/images/sector_finance_casa_1797110303785.jpg';
import casaWorkforceImg from './assets/images/casa_settat_workforce_1797536470565.jpg';
import sectorDevelopersImg from './assets/images/sector_developers_morocco_1797110304349.jpg';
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
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
    `relative whitespace-nowrap shrink-0 py-1.5 transition-colors duration-150 ${
      active
        ? 'font-semibold text-[#0B2547] dark:text-[#EDF3FA]'
        : 'academic-underline hover:text-[#0B2547] dark:hover:text-[#63A4F5]'
    }`;

  const currentViewKey =
    viewMode.type === 'sector' ? `sector-${viewMode.sectorId}` : viewMode.type;

  const renderBeforeAfterSection = () => (
    <section id="avant-apres" aria-labelledby="avant-apres-title" className="space-y-8">
      <PageHeroBanner
        id="avant-apres-title"
        image={bannerAvantApresImg}
        imageAlt={t.beforeAfter.title}
        kicker={t.beforeAfter.kicker}
        title={t.beforeAfter.title}
        subtitle={t.beforeAfter.subtitleMeta}
        accentTone="navy"
      />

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

      <ZelligeSectionDivider />

      <ScrollReveal y={18}>
        <div className="rounded-xl border border-[#DCE3EC] bg-white p-6 shadow-[0_12px_32px_-20px_rgba(11,37,71,0.16)] dark:border-[#1E324D] dark:bg-[#0E1F38]">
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
      </ScrollReveal>

      {observatory.hcpProvinces && (
        <ScrollReveal y={18}>
          <HcpProvincesPanel data={observatory.hcpProvinces} lang={lang} isDark={isDark} />
        </ScrollReveal>
      )}

      {observatory.aiTrends && (
        <ScrollReveal y={18}>
          <AiSignalsPanel data={observatory.aiTrends} lang={lang} isDark={isDark} />
        </ScrollReveal>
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
    <div className="space-y-8">
      <PageHeroBanner
        id="competences-title"
        image={bannerCompetencesImg}
        imageAlt={t.skillsSection.title}
        kicker={t.skillsSection.kicker}
        title={t.skillsSection.title}
        subtitle={t.skillsSection.subtitle}
        accentTone="gold"
      />

      <ScrollReveal y={18}>
        <SkillsSnapshotBand copy={SKILLS_SNAPSHOT_DATA[lang]} />
      </ScrollReveal>

      <ZelligeSectionDivider />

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
            <h2 className="mt-1 text-xl font-extrabold tracking-tight text-[#0F2440] sm:text-2xl dark:text-[#EDF3FA]">
              {t.skillsSection.chartSeriesLabel}
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-1 rounded-xl border border-[#DCE3EC] bg-white p-1.5 shadow-[0_8px_22px_-16px_rgba(11,37,71,0.18)] dark:border-[#1E324D] dark:bg-[#0E1F38]"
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
                  className={`relative min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B8C] ${
                    isActive
                      ? 'text-white dark:text-[#091526]'
                      : 'text-[#44556B] hover:text-[#0F2440] dark:text-[#B6C7DC] dark:hover:text-[#EDF3FA]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skills-filter-active"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                      className="absolute inset-0 rounded-lg bg-[#0B2547] shadow-sm dark:bg-[#F6C84C]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{filterObj.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <ScrollReveal y={18}>
          <div className="rounded-xl border border-[#DCE3EC] bg-white p-6 shadow-[0_12px_32px_-20px_rgba(11,37,71,0.16)] dark:border-[#1E324D] dark:bg-[#0E1F38]">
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
        </ScrollReveal>
      </section>

      {observatory.demandToday && (
        <ScrollReveal y={18}>
          <DemandTodayPanel data={observatory.demandToday} lang={lang} />
        </ScrollReveal>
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
    <section id="simulateur" aria-labelledby="simulateur-title" className="space-y-8">
      <PageHeroBanner
        id="simulateur-title"
        image={bannerProfilIaImg}
        imageAlt={t.simulatorSection.title}
        kicker={t.simulatorSection.kicker}
        title={t.simulatorSection.title}
        subtitle={t.simulatorSection.subtitle}
        accentTone="emerald"
      />

      <ScrollReveal y={18}>
        <ProfileSimulator roles={t.simulatorSection.roles} copy={t.simulatorSection.copy} />
      </ScrollReveal>

      {observatory.modelsLab && (
        <>
          <ZelligeSectionDivider />
          <ScrollReveal y={18}>
            <ModelsLabPanel data={observatory.modelsLab} lang={lang} isDark={isDark} />
          </ScrollReveal>
        </>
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

  const renderSolutionsSection = () => {
    const solutionImages = [solutionReskillingImg, sectorFinanceImg, casaWorkforceImg];
    const solutionAccents = ['#164B8C', '#C8962E', '#087A4B'];

    return (
      <section id="recommandations" aria-labelledby="recommandations-title" className="space-y-8">
        <PageHeroBanner
          id="recommandations-title"
          image={bannerSolutionsImg}
          imageAlt={t.recommendationsSection.title}
          kicker={t.recommendationsSection.kicker}
          title={t.recommendationsSection.title}
          accentTone="gold"
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {t.recommendationsSection.items.map((rec, index) => {
            const Icons = [BookOpen, Scale, TrendingUp];
            const Icon = Icons[index] ?? Briefcase;
            const paletteStyles = [
              {
                stripe: 'bg-[linear-gradient(90deg,#0B2547_0%,#164B8C_100%)] dark:bg-[#5D9CEC]',
                text: 'text-[#164B8C] dark:text-[#63A4F5]',
                emblem: 'blue' as const,
              },
              {
                stripe: 'bg-[linear-gradient(90deg,#A8791B_0%,#C8962E_100%)] dark:bg-[#F6C84C]',
                text: 'text-[#9A6F18] dark:text-[#F6C84C]',
                emblem: 'red' as const,
              },
              {
                stripe: 'bg-[linear-gradient(90deg,#087A4B_0%,#109860_100%)] dark:bg-[#24C284]',
                text: 'text-[#087A4B] dark:text-[#24C284]',
                emblem: 'green' as const,
              },
            ];
            const accent = paletteStyles[index] ?? paletteStyles[0];
            const cardImage = solutionImages[index] ?? solutionReskillingImg;
            const cardAccentColor = solutionAccents[index] ?? '#164B8C';

            return (
              <ScrollReveal key={rec.title} delay={index * 0.09} className="h-full">
                <motion.article
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#DCE3EC] bg-white shadow-[0_12px_30px_-20px_rgba(11,37,71,0.18)] transition-colors duration-200 hover:border-[#164B8C]/45 hover:shadow-[0_22px_40px_-18px_rgba(11,37,71,0.24)] dark:border-[#1E324D] dark:bg-[#0E1F38] dark:hover:border-[#F6C84C]/55"
                >
                  <div className="relative overflow-hidden">
                    <RegionalImageFrame
                      src={cardImage}
                      alt={rec.title}
                      aspectClass="aspect-[16/10]"
                      accentColor={cardAccentColor}
                      objectPositionClass={index === 2 ? 'object-top' : 'object-center'}
                    />
                    <div
                      className={`h-[3px] w-full ${accent.stripe}`}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <PillarGeometricEmblem tone={accent.emblem} />
                        <span className={`text-xs font-semibold ${accent.text}`}>
                          {rec.category}
                        </span>
                      </div>
                      <Icon
                        className={`h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110 ${accent.text}`}
                        aria-hidden="true"
                      />
                    </div>
                    <h2 className="mt-3.5 text-lg font-bold text-[#0F2440] transition-colors group-hover:text-[#164B8C] dark:text-[#EDF3FA] dark:group-hover:text-[#F6C84C]">
                      {rec.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#44556B] dark:text-[#B6C7DC]">
                      {rec.description}
                    </p>
                  </div>
                </motion.article>
              </ScrollReveal>
            );
          })}
        </div>
      </section>
    );
  };

  const renderSourcesSection = () => (
    <section id="sources" aria-labelledby="sources-title" className="space-y-8">
      <PageHeroBanner
        id="sources-title"
        image={bannerSourcesImg}
        imageAlt={t.sourcesSection.title}
        kicker={t.sourcesSection.kicker}
        title={t.sourcesSection.title}
        accentTone="navy"
      />

      <ScrollReveal y={18}>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {t.sourcesSection.groups.map((sourceGroup, groupIdx) => {
            const topBars = [
              'bg-[linear-gradient(90deg,#0B2547_0%,#164B8C_100%)] dark:bg-[#5D9CEC]',
              'bg-[linear-gradient(90deg,#A8791B_0%,#C8962E_100%)] dark:bg-[#F6C84C]',
              'bg-[linear-gradient(90deg,#087A4B_0%,#109860_100%)] dark:bg-[#24C284]',
            ];
            return (
              <ScrollReveal key={sourceGroup.group} delay={groupIdx * 0.08} className="h-full">
                <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#DCE3EC] bg-white shadow-[0_12px_30px_-20px_rgba(11,37,71,0.16)] transition-all duration-200 hover:-translate-y-1 hover:border-[#164B8C]/40 dark:border-[#1E324D] dark:bg-[#0E1F38] dark:hover:border-[#5D9CEC]/50">
                  <div className={`h-[3px] w-full ${topBars[groupIdx % topBars.length]}`} aria-hidden="true" />
                  <div className="space-y-3 p-6">
                    <h2 className="text-sm font-bold text-[#0F2440] dark:text-[#EDF3FA]">
                      {sourceGroup.group}
                    </h2>
                    <ul className="space-y-2.5 text-xs leading-relaxed text-[#44556B] dark:text-[#B6C7DC]">
                      {sourceGroup.items.map((item) => (
                        <li
                          key={item}
                          className="border-t border-[#EDF1F6] pt-2.5 first:border-t-0 first:pt-0 dark:border-[#1E324D]"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </ScrollReveal>

      <ZelligeSectionDivider />

      <div className="flex justify-center pt-1">
        <CasablancaSkylineVector ariaLabel={t.sourcesSection.title} />
      </div>
    </section>
  );

  const homeDirectoryCards: Array<{
    pageId: DedicatedPageId;
    kicker: string;
    title: string;
    Icon: typeof TrendingUp;
    image: string;
    objectPosition?: string;
  }> = [
    {
      pageId: 'before_after',
      kicker: t.beforeAfter.kicker,
      title: t.nav.beforeAfter,
      Icon: TrendingUp,
      image: bannerAvantApresImg,
    },
    {
      pageId: 'skills',
      kicker: t.skillsSection.kicker,
      title: t.nav.skills,
      Icon: BarChart3,
      image: bannerCompetencesImg,
    },
    {
      pageId: 'sectors',
      kicker: sectorModuleData.landing.sectionTitle,
      title: t.nav.sectors,
      Icon: Layers,
      image: sectorDevelopersImg,
    },
    {
      pageId: 'profile',
      kicker: t.simulatorSection.kicker,
      title: pageLabels.profile,
      Icon: Compass,
      image: bannerProfilIaImg,
      objectPosition: 'object-top',
    },
    {
      pageId: 'solutions',
      kicker: t.recommendationsSection.kicker,
      title: t.nav.solutions,
      Icon: Scale,
      image: bannerSolutionsImg,
    },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="institutional-canvas min-h-screen bg-[#F4F7FB] text-[#0F2440] transition-colors duration-200 dark:bg-[#071222] dark:text-[#EDF3FA]">
        {/* Top Bar Contract: 1-row, 3-zone institutional header */}
        <header
          className={`sticky top-0 z-30 border-b border-[#DCE3EC] bg-white/95 backdrop-blur-md transition-shadow duration-200 dark:border-[#1E324D] dark:bg-[#0B192E]/95 ${
            isScrolled
              ? 'shadow-[0_10px_28px_-14px_rgba(11,37,71,0.22)] dark:shadow-[0_10px_28px_-14px_rgba(0,0,0,0.65)]'
              : ''
          }`}
        >
          <div className="grid h-[3px] w-full grid-cols-3" aria-hidden="true">
            <span className="bg-[#0B2547] dark:bg-[#4E8FE6]" />
            <span className="bg-[#C8962E] dark:bg-[#F6C84C]" />
            <span className="bg-[#087A4B] dark:bg-[#24C284]" />
          </div>
          <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-10">
            <a
              href="#accueil"
              onClick={(e) => {
                e.preventDefault();
                handleNavigateHome();
              }}
              className="font-display text-base font-bold tracking-tight text-[#0B2547] whitespace-nowrap shrink-0 transition-colors hover:text-[#164B8C] dark:text-[#EDF3FA] dark:hover:text-[#F6C84C]"
            >
              {t.meta.brand}
            </a>

            <nav
              aria-label={t.nav.ariaLabel}
              className="hidden items-center gap-6 text-sm font-medium text-[#44556B] md:flex dark:text-[#B6C7DC]"
            >
              {(
                [
                  { id: 'before_after', href: '#avant-apres', label: t.nav.beforeAfter, active: viewMode.type === 'before_after' },
                  { id: 'skills', href: '#competences', label: t.nav.skills, active: viewMode.type === 'skills' },
                  { id: 'sectors', href: '#secteurs', label: t.nav.sectors, active: isSectorFamilyActive },
                  { id: 'solutions', href: '#solutions', label: t.nav.solutions, active: viewMode.type === 'solutions' },
                ] as const
              ).map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigatePage(item.id);
                  }}
                  aria-current={item.active ? 'page' : undefined}
                  className={navLinkClass(item.active)}
                >
                  <span>{item.label}</span>
                  {item.active && (
                    <motion.span
                      layoutId="header-active-underline"
                      transition={{ duration: 0.28, ease: INSTITUTIONAL_EASE }}
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[2px] h-[2px] bg-[#C8962E] dark:bg-[#F6C84C]"
                    />
                  )}
                </a>
              ))}
            </nav>

            <a
              href="#mon-profil"
              onClick={(e) => {
                e.preventDefault();
                handleNavigatePage('profile');
              }}
              aria-current={viewMode.type === 'profile' ? 'page' : undefined}
              className={`btn-institutional-sheen inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B8C] ${
                viewMode.type === 'profile'
                  ? 'bg-[#0B2547] ring-2 ring-[#C8962E]/55 dark:bg-[#5D9CEC] dark:text-[#091526]'
                  : 'bg-[#0B2547] hover:bg-[#164B8C] dark:bg-[#2566B5] dark:hover:bg-[#3175C8]'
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
        <ReadingProgressBar />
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

        {/* PAGE ROUTER WITH SMOOTH TRANSITIONS */}
        <PageTransition transitionKey={currentViewKey}>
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
          /* HOME PAGE: Academic Navy & Gold Institutional Parallax Hero + Animated KPIs + Regional Map + Quick-Access Directory */
          <div className="mx-auto w-full max-w-[1400px] space-y-12 px-4 pt-6 sm:px-6 lg:px-10">
            <section
              id="chiffres-cles"
              aria-labelledby="hero-title"
              className="relative w-full overflow-hidden rounded-2xl border border-[#DCE3EC] bg-[#071B36] shadow-[0_24px_56px_-18px_rgba(11,37,71,0.34)] dark:border-[#1E324D] dark:shadow-[0_24px_56px_-18px_rgba(0,0,0,0.72)]"
            >
              <HeroParallaxBackdrop src={casablancaHeroImg} alt={t.meta.heroImageAlt} />
              <HeroGeometricLattice />
              {/* Institutional royal-navy scrim preserving sharp visibility of the Casablanca skyline on the end side */}
              <div
                className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(90deg,rgba(7,27,54,0.88)_0%,rgba(11,37,71,0.68)_42%,rgba(11,37,71,0.28)_72%,rgba(11,37,71,0.06)_100%)] rtl:bg-[linear-gradient(270deg,rgba(7,27,54,0.88)_0%,rgba(11,37,71,0.68)_42%,rgba(11,37,71,0.28)_72%,rgba(11,37,71,0.06)_100%)]"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(180deg,rgba(7,22,44,0.32)_0%,rgba(7,22,44,0.04)_34%,rgba(7,22,44,0.12)_66%,rgba(7,22,44,0.58)_100%)]"
                aria-hidden="true"
              />

              <div className="relative z-10 flex min-h-[540px] w-full flex-col justify-between gap-10 px-6 py-12 sm:px-10 lg:min-h-[620px] lg:px-12 lg:py-16">
                <div className="max-w-2xl space-y-5">
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: INSTITUTIONAL_EASE }}
                    className="flex items-center gap-3"
                  >
                    <span
                      className="inline-flex h-1.5 w-14 overflow-hidden rounded-full bg-white/20"
                      aria-hidden="true"
                    >
                      <span className="w-1/3 bg-[#5D9CEC]" />
                      <span className="w-1/3 bg-[#F6C84C]" />
                      <span className="w-1/3 bg-[#24C284]" />
                    </span>
                    <p className="text-xs font-semibold tracking-wide text-[#E6EEF8] sm:text-sm">
                      {t.meta.heroKicker}
                    </p>
                  </motion.div>

                  <motion.h1
                    id="hero-title"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.52, delay: 0.08, ease: INSTITUTIONAL_EASE }}
                    className="text-balance text-3xl font-extrabold leading-[1.12] tracking-tight text-white [text-shadow:0_2px_18px_rgba(0,0,0,0.42)] sm:text-5xl lg:text-[3.35rem]"
                  >
                    {t.meta.title}
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.52, delay: 0.16, ease: INSTITUTIONAL_EASE }}
                    className="max-w-xl text-base leading-relaxed text-[#EEF4FB] [text-shadow:0_1px_12px_rgba(0,0,0,0.38)] sm:text-xl"
                  >
                    {t.meta.subtitle}
                  </motion.p>

                  <motion.p
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.22, ease: INSTITUTIONAL_EASE }}
                    className="max-w-xl text-sm leading-relaxed text-[#D8E3F0] [text-shadow:0_1px_10px_rgba(0,0,0,0.35)] sm:text-base"
                  >
                    {t.meta.regionalContext}
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.48, delay: 0.28, ease: INSTITUTIONAL_EASE }}
                    className="flex flex-wrap items-center gap-3 pt-2"
                  >
                    <a
                      href="#avant-apres"
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavigatePage('before_after');
                      }}
                      className="btn-institutional-sheen inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#164B8C] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-[0_10px_24px_-8px_rgba(0,0,0,0.45)] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#1D5EA8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-white/45 bg-[#0B2547]/65 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 backdrop-blur-sm transition-all duration-150 hover:-translate-y-0.5 hover:border-[#F6C84C]/80 hover:bg-[#0B2547]/88 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <span>{t.meta.heroSecondaryCta}</span>
                    </a>
                  </motion.div>
                </div>

                {/* Unified Royal-Navy Institutional Stats Ribbon with animated counters */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.56, delay: 0.34, ease: INSTITUTIONAL_EASE }}
                  className="space-y-4"
                >
                  <div className="rounded-xl border border-white/15 bg-[#071D3B]/84 p-6 shadow-[0_22px_50px_-14px_rgba(0,0,0,0.55)] backdrop-blur-md sm:p-7">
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
                            <AnimatedStatValue value={kpi.value} delay={0.38 + idx * 0.08} />
                          </p>
                          <h2 className="mt-2.5 text-sm font-semibold leading-snug text-white">
                            {kpi.label}
                          </h2>
                          <p className="mt-1 text-xs leading-relaxed text-[#CEDCEE]">
                            {kpi.kicker} · {kpi.context}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-white/90 [text-shadow:0_1px_10px_rgba(0,0,0,0.5)] sm:text-sm">
                    <span>{t.meta.heroCities}</span>
                    <span className="font-mono-tabular text-[#F6C84C]">{t.meta.heroWealthBadge}</span>
                  </div>
                </motion.div>
              </div>

              <div className="relative z-10 grid h-1 w-full grid-cols-3" aria-hidden="true">
                <span className="bg-[#0B2547]" />
                <span className="bg-[#C8962E]" />
                <span className="bg-[#087A4B]" />
              </div>
            </section>

            <div className="space-y-12">
              <ZelligeSectionDivider />

              <ScrollReveal y={20}>
                <RegionalOverviewMap
                  copy={REGIONAL_MAP_DATA[lang]}
                  lang={lang}
                  hcpData={observatory.hcpProvinces}
                  onNavigateToSector={handleOpenSector}
                />
              </ScrollReveal>

              <ZelligeSectionDivider />

              {/* Dedicated Pages Quick Directory (Accès rapides style) */}
              <section aria-labelledby="chapters-directory-title" className="space-y-5">
                <ScrollReveal>
                  <div>
                    <div className="flex items-center gap-2.5 text-xs font-semibold text-[#164B8C] dark:text-[#F6C84C]">
                      <span
                        className="inline-block h-[2px] w-7 bg-[#C8962E] dark:bg-[#F6C84C]"
                        aria-hidden="true"
                      />
                      <span>{t.meta.brand}</span>
                    </div>
                    <h2
                      id="chapters-directory-title"
                      className="mt-1.5 text-balance text-2xl font-extrabold tracking-tight text-[#0B2547] dark:text-[#EDF3FA]"
                    >
                      {directoryCopy.title}
                    </h2>
                    <p className="mt-1 text-sm text-[#44556B] dark:text-[#B6C7DC]">
                      {directoryCopy.subtitle}
                    </p>
                  </div>
                </ScrollReveal>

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
                      <ScrollReveal
                        key={card.pageId}
                        delay={index * 0.06}
                        className={spanClass}
                      >
                        <motion.button
                          type="button"
                          onClick={() => handleNavigatePage(card.pageId)}
                          whileHover={{ y: -6 }}
                          whileTap={{ scale: 0.99 }}
                          transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                          className="group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-[#DCE3EC] bg-white text-start shadow-[0_10px_28px_-18px_rgba(11,37,71,0.16)] transition-colors duration-200 hover:border-[#164B8C] hover:shadow-[0_22px_40px_-16px_rgba(11,37,71,0.24)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B8C] dark:border-[#1E324D] dark:bg-[#0E1F38] dark:hover:border-[#F6C84C]"
                        >
                          <div className="relative h-36 w-full overflow-hidden bg-[#0B2547]">
                            <img
                              src={card.image}
                              alt={card.title}
                              loading="lazy"
                              decoding="async"
                              className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.07] ${card.objectPosition ?? 'object-center'}`}
                            />
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(7,27,54,0.06)_0%,rgba(7,27,54,0.52)_100%)]"
                            />
                            <span className="absolute bottom-3 start-4 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/25 bg-[#0B2547]/80 text-[#F6C84C] shadow-sm backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                              <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                            </span>
                            <span
                              aria-hidden="true"
                              className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-[linear-gradient(90deg,#0B2547_0%,#C8962E_50%,#087A4B_100%)] transition-transform duration-300 ease-out group-hover:scale-x-100 rtl:origin-right dark:bg-[linear-gradient(90deg,#5D9CEC_0%,#F6C84C_50%,#24C284_100%)]"
                            />
                          </div>

                          <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                            <div>
                              <p className="text-xs font-medium text-[#5B708B] dark:text-[#9FB3CA]">
                                {card.kicker}
                              </p>
                              <h3 className="mt-1.5 text-base font-bold text-[#0B2547] transition-colors group-hover:text-[#164B8C] sm:text-lg dark:text-[#EDF3FA] dark:group-hover:text-[#F6C84C]">
                                {card.title}
                              </h3>
                            </div>

                            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#164B8C] transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 dark:text-[#63A4F5]">
                              <span>{directoryCopy.openLabel}</span>
                              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                            </span>
                          </div>
                        </motion.button>
                      </ScrollReveal>
                    );
                  })}
                </div>
              </section>
            </div>
          </div>
        )}
        </PageTransition>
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
              className="font-medium text-[#164B8C] hover:underline dark:text-[#F6C84C]"
            >
              {t.meta.backToTop}
            </a>
          </div>
        </div>
        <div className="grid h-[3px] w-full grid-cols-3" aria-hidden="true">
          <span className="bg-[#0B2547] dark:bg-[#4E8FE6]" />
          <span className="bg-[#C8962E] dark:bg-[#F6C84C]" />
          <span className="bg-[#087A4B] dark:bg-[#24C284]" />
        </div>
      </footer>
    </div>
    </MotionConfig>
  );
}
