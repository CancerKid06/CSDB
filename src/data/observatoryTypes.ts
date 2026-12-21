import { useEffect, useState } from 'react';
import type { ProvinceId } from './sectorModels';

export interface AiTrendGroupRow {
  label: string;
  grouped_appearances: number;
  ai_signals: number;
  mention_rate_percent: number;
  direct_ai_tooling: number;
  general_ai_literacy: number;
}

export interface AiTrendCitySectorRow {
  city: string;
  sector: string;
  grouped_appearances: number;
  ai_signals: number;
  mention_rate_percent: number;
  direct_ai_tooling: number;
  general_ai_literacy: number;
}

export interface AiTrendSnapshotData {
  snapshot_timestamp_utc: string;
  query_baseline: string[];
  estimated_window_start: string;
  estimated_window_end: string;
  group_count: number;
  grouped_appearances: number;
  ai_signals: number;
  ai_mention_rate_percent: number;
  direct_ai_tooling: number;
  general_ai_literacy: number;
  no_ai_mention: number;
  by_sector: AiTrendGroupRow[];
  by_city: AiTrendGroupRow[];
  city_sector_groups: AiTrendCitySectorRow[];
  denominator_warning: string;
  label_warning: string;
}

export interface DistributionRow {
  label: string;
  count: number;
  percent: number;
}

export interface LanguageSignalRow {
  language: string;
  signal_present: number;
  signal_absent: number;
  unknown: number;
  known_denominator: number;
  percent_of_known: number;
}

export interface SkillMention {
  skill: string;
  job_mentions: number;
}

export interface SkillCategoryBlock {
  category: string;
  job_mentions?: number;
  top_skills: SkillMention[];
}

export interface JobTypeSkillBlock {
  job_type: string;
  skill_mentions: number;
  categories: SkillCategoryBlock[];
}

export interface DemandTodayData {
  dataset: string;
  job_key_count: number;
  duplicate_job_keys_removed: number;
  posting_date_range: { first: string; last: string };
  latest_seen_utc: string;
  occupations: DistributionRow[];
  work_mode: DistributionRow[];
  seniority: DistributionRow[];
  salary_disclosed: DistributionRow[];
  languages: LanguageSignalRow[];
  skills_source_rows: number;
  skills_job_type_categories: JobTypeSkillBlock[];
  top_skills_by_category: SkillCategoryBlock[];
  skills_note: string;
  data_quality_notes: string[];
}

export interface HcpProvincialRateRow {
  year: number;
  province: string;
  milieu: 'National' | 'Rural' | 'Urbain';
  activity_rate: number | null;
  unemployment_rate: number | null;
}

export interface HcpRegionalComparatorRow {
  survey: string;
  period: string;
  year: number;
  indicator: string;
  disaggregation: string;
  value: number;
  unit: string;
  source: string;
  methodology_regime: string;
}

export interface HcpProvincesData {
  region: string;
  annual_provincial_rates: HcpProvincialRateRow[];
  regional_comparators: HcpRegionalComparatorRow[];
  methodology_note: string;
  sources: string[];
}

export interface ModelFoldRow {
  fold: number;
  test_rows: number;
  test_positive_rows: number;
  test_company_groups: number;
  pr_auc_average_precision: number;
  baseline_positive_rate: number;
}

export interface ModelFeatureWeight {
  feature: string;
  log_odds_weight: number;
  odds_ratio: number;
}

export interface SkillClusterItem {
  cluster_id: number;
  archetype: string;
  job_types: string[];
  top_skills: SkillMention[];
}

export interface ModelsLabData {
  label_audit: {
    original_positive_rows_reviewed: number;
    retained_as_explicit_requirement: number;
    reclassified_no: number;
    reclassified_unclear_and_excluded: number;
    original_unclear_rows_excluded: number;
    notes: string[];
  };
  logistic_regression: {
    model: string;
    validation: string;
    positive_rows: number;
    negative_rows: number;
    excluded_unclear_rows: number;
    feature_columns_available: number;
    target_prevalence: number;
    pr_auc_average_precision_mean: number;
    pr_auc_average_precision_std: number;
    baseline_pr_auc_mean: number;
    folds: ModelFoldRow[];
    top_positive_weights: ModelFeatureWeight[];
    top_negative_weights: ModelFeatureWeight[];
    coefficient_note: string;
    limitations: string[];
  };
  skill_profile_clustering: {
    algorithm: string;
    cluster_count: number;
    silhouette_cosine: number;
    job_type_count: number;
    skill_count: number;
    clusters: SkillClusterItem[];
    profile_simulator_note: string;
  };
  methodology: {
    ene_emo_break: string;
    ai_effect_claim: string;
  };
}

export interface ObservatoryDatasets {
  aiTrends: AiTrendSnapshotData | null;
  demandToday: DemandTodayData | null;
  hcpProvinces: HcpProvincesData | null;
  modelsLab: ModelsLabData | null;
  loading: boolean;
  error: string | null;
}

export const ASSET_URLS = {
  aiTrends: './assets/aistudio/ai_trend_snapshot_beaf275f.json',
  demandToday: './assets/aistudio/demand_today_3ff6fd43.json',
  hcpProvinces: './assets/aistudio/hcp_provinces_66130ac0.json',
  modelsLab: './assets/aistudio/models_lab_ef1a3b30.json',
} as const;

export const PROVINCE_ID_TO_HCP_NAME: Record<ProvinceId, string> = {
  casablanca: 'Casablanca',
  mohammedia: 'Mohammadia',
  mediouna: 'Médiouna',
  nouaceur: 'Nouaceur',
  berrechid: 'Berrechid',
  benslimane: 'Benslimane',
  settat: 'Settat',
  el_jadida: 'El Jadida',
  sidi_bennour: 'Sidi Bennour',
};

export const ORDERED_PROVINCE_IDS: readonly ProvinceId[] = [
  'casablanca',
  'mediouna',
  'nouaceur',
  'el_jadida',
  'berrechid',
  'settat',
  'mohammedia',
  'sidi_bennour',
  'benslimane',
];

export const CITY_TO_PROVINCE_ID: Record<string, ProvinceId> = {
  casablanca: 'casablanca',
  'ain-chock': 'casablanca',
  'ain-sebaa': 'casablanca',
  'al fida': 'casablanca',
  'hay-hassani': 'casablanca',
  'maârif': 'casablanca',
  maarif: 'casablanca',
  'moulay rachid': 'casablanca',
  'roches noires': 'casablanca',
  'sidi belyout': 'casablanca',
  'sidi bernoussi': 'casablanca',
  'sidi moumen': 'casablanca',
  'sidi othmane': 'casablanca',
  'mohammédia': 'mohammedia',
  mohammedia: 'mohammedia',
  'ain harrouda': 'mohammedia',
  'médiouna': 'mediouna',
  mediouna: 'mediouna',
  'tit mellil': 'mediouna',
  nouaceur: 'nouaceur',
  bouskoura: 'nouaceur',
  'dar bouazza': 'nouaceur',
  'oulad salah': 'nouaceur',
  berrechid: 'berrechid',
  deroua: 'berrechid',
  'had soualem': 'berrechid',
  settat: 'settat',
  'el jadida': 'el_jadida',
  'sidi bennour': 'sidi_bennour',
  benslimane: 'benslimane',
  bouznika: 'benslimane',
};

export interface AiTrendProvinceSectorRow {
  provinceId: ProvinceId;
  sector: string;
  grouped_appearances: number;
  ai_signals: number;
  direct_ai_tooling: number;
  general_ai_literacy: number;
  mention_rate_percent: number;
}

export function aggregateByProvinceSector(
  rows: AiTrendCitySectorRow[]
): AiTrendProvinceSectorRow[] {
  const buckets = new Map<string, AiTrendProvinceSectorRow>();

  for (const row of rows) {
    const normalizedCity = row.city.trim().toLowerCase();
    if (!normalizedCity || normalizedCity === 'unknown') {
      continue;
    }
    const provinceId = CITY_TO_PROVINCE_ID[normalizedCity];
    if (!provinceId) {
      continue;
    }

    const key = `${provinceId}::${row.sector}`;
    const existing = buckets.get(key);
    if (existing) {
      existing.grouped_appearances += row.grouped_appearances;
      existing.ai_signals += row.ai_signals;
      existing.direct_ai_tooling += row.direct_ai_tooling;
      existing.general_ai_literacy += row.general_ai_literacy;
    } else {
      buckets.set(key, {
        provinceId,
        sector: row.sector,
        grouped_appearances: row.grouped_appearances,
        ai_signals: row.ai_signals,
        direct_ai_tooling: row.direct_ai_tooling,
        general_ai_literacy: row.general_ai_literacy,
        mention_rate_percent: 0,
      });
    }
  }

  const aggregated = Array.from(buckets.values());
  for (const item of aggregated) {
    item.mention_rate_percent =
      item.grouped_appearances > 0
        ? (item.ai_signals / item.grouped_appearances) * 100
        : 0;
  }

  return aggregated;
}

let cachedPayload: Omit<ObservatoryDatasets, 'loading' | 'error'> | null = null;
let inflightPromise: Promise<Omit<ObservatoryDatasets, 'loading' | 'error'>> | null = null;

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} (${url})`);
  }
  return (await response.json()) as T;
}

function loadAllDatasets(): Promise<Omit<ObservatoryDatasets, 'loading' | 'error'>> {
  if (cachedPayload) {
    return Promise.resolve(cachedPayload);
  }
  if (!inflightPromise) {
    inflightPromise = Promise.all([
      fetchJson<AiTrendSnapshotData>(ASSET_URLS.aiTrends),
      fetchJson<DemandTodayData>(ASSET_URLS.demandToday),
      fetchJson<HcpProvincesData>(ASSET_URLS.hcpProvinces),
      fetchJson<ModelsLabData>(ASSET_URLS.modelsLab),
    ]).then(([aiTrends, demandToday, hcpProvinces, modelsLab]) => {
      const result = { aiTrends, demandToday, hcpProvinces, modelsLab };
      cachedPayload = result;
      return result;
    });
  }
  return inflightPromise;
}

export function useObservatoryDatasets(): ObservatoryDatasets {
  const [state, setState] = useState<ObservatoryDatasets>(() =>
    cachedPayload
      ? { ...cachedPayload, loading: false, error: null }
      : {
          aiTrends: null,
          demandToday: null,
          hcpProvinces: null,
          modelsLab: null,
          loading: true,
          error: null,
        }
  );

  useEffect(() => {
    if (cachedPayload) return;
    let active = true;
    loadAllDatasets()
      .then((data) => {
        if (!active) return;
        setState({ ...data, loading: false, error: null });
      })
      .catch((err: unknown) => {
        if (!active) return;
        setState({
          aiTrends: null,
          demandToday: null,
          hcpProvinces: null,
          modelsLab: null,
          loading: false,
          error: err instanceof Error ? err.message : 'Unable to load datasets',
        });
      });
    return () => {
      active = false;
    };
  }, []);

  return state;
}

export function getLatestProvinceRate(
  data: HcpProvincesData | null,
  provinceId: ProvinceId
): HcpProvincialRateRow | null {
  if (!data) return null;
  const targetName = PROVINCE_ID_TO_HCP_NAME[provinceId];
  const matches = data.annual_provincial_rates
    .filter((row) => row.province === targetName && row.milieu === 'National')
    .sort((a, b) => b.year - a.year);
  return matches[0] ?? null;
}

export function formatLocaleNumber(value: number, lang: 'fr' | 'en' | 'ar', decimals = 0): string {
  const locale = lang === 'fr' ? 'fr-FR' : lang === 'ar' ? 'ar-MA' : 'en-US';
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function formatLocalePercent(value: number, lang: 'fr' | 'en' | 'ar', decimals = 1): string {
  return `${formatLocaleNumber(value, lang, decimals)}%`;
}
