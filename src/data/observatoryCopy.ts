import type { LanguageCode } from './translations';

export interface ObservatoryUiCopy {
  loadingLabel: string;
  errorLabel: string;
  retryNote: string;
  aiSignals: {
    kicker: string;
    title: string;
    subtitle: string;
    kpiAppearances: string;
    kpiSignals: string;
    kpiDirect: string;
    kpiLiteracy: string;
    chartTitle: string;
    chartSubtitle: string;
    directLabel: string;
    literacyLabel: string;
    rateLabel: string;
    tableTitle: string;
    searchPlaceholder: string;
    searchAriaLabel: string;
    minSampleLabel: string;
    minSampleAll: string;
    minSample25: string;
    sortAppearances: string;
    sortRate: string;
    colCity: string;
    colSector: string;
    colAppearances: string;
    colDirect: string;
    colLiteracy: string;
    colRate: string;
    emptyRows: string;
    resetLabel: string;
    smallSampleHint: string;
    windowPrefix: string;
    warningTitle: string;
    denominatorWarning: string;
    labelWarning: string;
    allProvincesLabel: string;
    pagerShowing: string;
    pagerOf: string;
    pagerRowsPerPage: string;
    pagerPrev: string;
    pagerNext: string;
    pagerPageAria: string;
    provinces: Record<string, string>;
    sectors: Record<string, string>;
  };
  demandToday: {
    kicker: string;
    title: string;
    subtitle: string;
    tabOverview: string;
    tabSkills: string;
    kpiJobs: string;
    kpiSkillsRows: string;
    kpiSalary: string;
    kpiSalarySub: string;
    kpiFrench: string;
    occupationsTitle: string;
    workModeTitle: string;
    seniorityTitle: string;
    languagesTitle: string;
    salaryTitle: string;
    salaryNote: string;
    skillsJobTypeLabel: string;
    skillsCategoryLabel: string;
    allCategoriesLabel: string;
    skillsMentionsSuffix: string;
    mentionsUnit: string;
    noSkillsFound: string;
    qualityTitle: string;
    qualityNotes: string[];
    skillsNote: string;
    occupationLabels: Record<string, string>;
    workModeLabels: Record<string, string>;
    seniorityLabels: Record<string, string>;
    languageLabels: Record<string, string>;
    jobTypeLabels: Record<string, string>;
    categoryLabels: Record<string, string>;
  };
  hcpProvinces: {
    kicker: string;
    title: string;
    subtitle: string;
    provinceLabel: string;
    milieuLabel: string;
    metricLabel: string;
    metricUnemployment: string;
    metricActivity: string;
    milieuLabels: Record<'National' | 'Urbain' | 'Rural', string>;
    chartTitle: string;
    missingNote: string;
    latestLabel: string;
    comparatorTitle: string;
    comparatorEneTitle: string;
    comparatorEneBadge: string;
    comparatorEmoTitle: string;
    comparatorEmoBadge: string;
    methodBreakTitle: string;
    methodBreakBody: string;
    indicatorLabels: Record<string, string>;
    disaggLabels: Record<string, string>;
    mapCardLabel: string;
    mapUnemploymentShort: string;
    mapActivityShort: string;
    noDataDash: string;
    allCitiesOption: string;
    beforeAfterTitle: string;
    beforeAfterSubtitle: string;
    beforeAfterAvgLabel: string;
    beforeAfterBeforeLabel: string;
    beforeAfterAfterLabel: string;
    beforeAfterDeltaLabel: string;
    beforeAfterCitiesCount: string;
    beforeAfterTotalRowLabel: string;
    beforeAfterMeanNote: string;
    ptsUnit: string;
    colProvince: string;
  };
  modelsLab: {
    kicker: string;
    title: string;
    subtitle: string;
    auditTitle: string;
    auditReviewed: string;
    auditRetained: string;
    auditReclassifiedNo: string;
    auditExcludedUnclear: string;
    auditNote: string;
    cvTitle: string;
    cvSubtitle: string;
    cvMeanLabel: string;
    cvBaselineLabel: string;
    cvLiftLabel: string;
    cvFoldLabel: string;
    cvLegendAuc: string;
    cvLegendBase: string;
    weightsTitle: string;
    weightsPosTab: string;
    weightsNegTab: string;
    weightsNote: string;
    maskedSuffix: string;
    oddsRatioCol: string;
    logOddsCol: string;
    clusterTitle: string;
    clusterSubtitle: string;
    clusterSilhouetteLabel: string;
    clusterProfile1Name: string;
    clusterProfile2Name: string;
    clusterJobTypesLabel: string;
    clusterTopSkillsLabel: string;
    clusterNote: string;
    limitsTitle: string;
    limitsItems: string[];
    featureLabels: Record<string, string>;
  };
}

export const OBSERVATORY_COPY: Record<LanguageCode, ObservatoryUiCopy> = {
  fr: {
    loadingLabel: 'Chargement des jeux de données régionaux…',
    errorLabel: 'Les données complémentaires n’ont pas pu être chargées.',
    retryNote: 'Vérifiez que les fichiers JSON sont présents dans assets/aistudio.',
    aiSignals: {
      kicker: 'Instantané des annonces · 90 derniers jours',
      title: "Signaux d'IA dans les offres à Casablanca-Settat",
      subtitle:
        "Répartition des mentions d'IA observées dans 7 236 apparitions groupées (ville × secteur) issues de la veille locale.",
      kpiAppearances: 'Apparitions groupées (126 couples)',
      kpiSignals: "Signaux d'IA détectés",
      kpiDirect: "Outils d'IA explicites",
      kpiLiteracy: 'Culture / usage général IA',
      chartTitle: 'Mentions d’IA par secteur (volume empilé)',
      chartSubtitle:
        'Les taux indiquent la part des apparitions groupées mentionnant l’IA — triés du taux le plus élevé au plus faible.',
      directLabel: 'Outillage IA direct',
      literacyLabel: 'Culture IA générale',
      rateLabel: 'Taux de mention',
      tableTitle: 'Explorer par province et secteur',
      searchPlaceholder: 'Filtrer une province ou un secteur…',
      searchAriaLabel: 'Filtrer le tableau province et secteur',
      minSampleLabel: 'Taille minimale',
      minSampleAll: 'Tous',
      minSample25: '≥ 25 annonces',
      sortAppearances: 'Trier par volume',
      sortRate: 'Trier par taux',
      colCity: 'Province / préfecture',
      colSector: 'Secteur',
      colAppearances: 'Apparitions',
      colDirect: 'Direct',
      colLiteracy: 'Général',
      colRate: 'Taux',
      emptyRows: 'Aucun groupe province × secteur ne correspond à ce filtre.',
      resetLabel: 'Réinitialiser',
      smallSampleHint: 'Échantillon réduit',
      windowPrefix: 'Fenêtre estimée :',
      warningTitle: 'Précautions de lecture',
      denominatorWarning:
        "Les effectifs correspondent à des apparitions groupées par ville et secteur agrégées dans les 9 préfectures et provinces de Casablanca-Settat (les entrées « Unknown » sont exclues du tableau). Une même annonce peut figurer dans plusieurs groupes.",
      labelWarning:
        "Les signaux d'IA proviennent de règles lexicales (outillage direct et culture générale IA) : ils reflètent le vocabulaire des annonces, pas l'adoption réelle en entreprise.",
      allProvincesLabel: 'Toutes les provinces',
      pagerShowing: 'Affichage',
      pagerOf: 'sur',
      pagerRowsPerPage: 'Lignes / page',
      pagerPrev: 'Précédent',
      pagerNext: 'Suivant',
      pagerPageAria: 'Aller à la page',
      provinces: {
        casablanca: 'Casablanca',
        mediouna: 'Médiouna',
        nouaceur: 'Nouaceur',
        el_jadida: 'El Jadida',
        berrechid: 'Berrechid',
        settat: 'Settat',
        mohammedia: 'Mohammedia',
        sidi_bennour: 'Sidi Bennour',
        benslimane: 'Benslimane',
      },
      sectors: {
        'Customer Service & Offshoring': 'Relation client & offshoring',
        'Finance & Accounting': 'Finance & comptabilité',
        'HR & Admin': 'RH & administration',
        'Logistics & Industry': 'Logistique & industrie',
        'Marketing & Content': 'Marketing & contenu',
        'Sales & Retail': 'Commerce & vente',
      },
    },
    demandToday: {
      kicker: 'Base dédupliquée · 4 191 offres sauvegardées',
      title: 'Demande actuelle sur le marché Casa-Settat',
      subtitle:
        'Distribution exacte des métiers, modes de travail, niveaux d’expérience, langues et compétences sur des annonces uniques dédupliquées.',
      tabOverview: 'Structure des offres',
      tabSkills: 'Compétences par filière',
      kpiJobs: 'Offres uniques dédupliquées',
      kpiSkillsRows: 'Offres avec compétences extraites',
      kpiSalary: 'Salaire non affiché',
      kpiSalarySub: 'sur 4 191 annonces (opacité totale)',
      kpiFrench: 'Signal de français détecté',
      occupationsTitle: 'Répartition par famille de métiers',
      workModeTitle: 'Mode de travail déclaré',
      seniorityTitle: 'Niveau de séniorité',
      languagesTitle: 'Langues demandées (non exclusif)',
      salaryTitle: 'Transparence salariale',
      salaryNote:
        "Aucune des 4 191 offres sauvegardées ne divulgue de salaire. Les valeurs inconnues ou non précisées sont volontairement conservées visibles.",
      skillsJobTypeLabel: 'Filière de poste',
      skillsCategoryLabel: 'Catégorie de compétence',
      allCategoriesLabel: 'Toutes les catégories',
      skillsMentionsSuffix: 'mentions cumulées',
      mentionsUnit: 'mentions',
      noSkillsFound: 'Aucune compétence dans cette sélection.',
      qualityTitle: 'Notes de qualité des données',
      qualityNotes: [
        'Les distributions par offre comptent uniquement des identifiants uniques dédupliqués (job_key).',
        'Les valeurs inconnues ou non spécifiées restent visibles et ne sont jamais converties en zéro.',
        'Les dates couvrent la période du 29/08/2025 au 20/12/2026 : toutes les annonces ne sont pas nécessairement encore ouvertes.',
      ],
      skillsNote:
        'Les comptages représentent des mentions par filière/catégorie (une offre peut citer plusieurs compétences).',
      occupationLabels: {
        logistics_or_industry: 'Logistique & industrie',
        finance_or_audit: 'Finance & audit',
        marketing_or_content: 'Marketing & contenu',
        bpo_or_customer_ops: 'Relation client & BPO',
        sales_or_retail: 'Vente & retail',
        hr_or_admin: 'RH & administration',
        software_or_data: 'Logiciel & données',
      },
      workModeLabels: {
        unspecified: 'Non précisé',
        on_site: 'Présentiel',
        remote: 'Télétravail',
        hybrid: 'Hybride',
      },
      seniorityLabels: {
        unknown: 'Non précisé',
        junior_or_intern: 'Junior / stage',
        senior_or_lead: 'Senior / lead',
        mid: 'Confirmé (mid)',
      },
      languageLabels: {
        French: 'Français',
        English: 'Anglais',
        Arabic: 'Arabe',
        Darija: 'Darija',
      },
      jobTypeLabels: {
        'Admin, HR & Customer Support': 'Admin, RH & support client',
        'Business, Finance & Legal': 'Business, finance & juridique',
        'Creative, Media & Design': 'Création, médias & design',
        'Education & Training': 'Éducation & formation',
        'Engineering & Industrial': 'Ingénierie & industrie',
        'Healthcare & Life Sciences': 'Santé & sciences de la vie',
        'Hospitality, Tourism & Services': 'Hôtellerie, tourisme & services',
        'Operations, Logistics & Supply Chain': 'Opérations, logistique & supply chain',
        'Other / Unclassified': 'Autres / non classés',
        'Sales, Marketing & Communications': 'Vente, marketing & communication',
        'Tech, Data & IT': 'Tech, data & IT',
      },
      categoryLabels: {
        'Automation & Workflow': 'Automatisation & workflow',
        'Business & Management': 'Business & gestion',
        'Cloud & DevOps': 'Cloud & DevOps',
        'Data & AI': 'Data & IA',
        Databases: 'Bases de données',
        'Engineering & Operations': 'Ingénierie & opérations',
        Languages: 'Langues',
        'Other Skills': 'Autres compétences',
        'Programming Languages': 'Langages de programmation',
        'Soft Skills': 'Soft skills',
        'Technology & Data': 'Technologies & ERP',
        'Web & Frontend': 'Web & frontend',
      },
    },
    hcpProvinces: {
      kicker: 'Séries officielles HCP · 2017–2025 (ENE)',
      title: 'Évolution par province et préfecture',
      subtitle:
        "Comparez les taux annuels d'activité et de chômage de l'ENE pour les 9 provinces et préfectures de Casablanca-Settat, puis consultez les repères régionaux séparés (ENE 2024 et EMO 2026).",
      provinceLabel: 'Province / préfecture',
      milieuLabel: 'Milieu',
      metricLabel: 'Indicateur',
      metricUnemployment: 'Taux de chômage',
      metricActivity: "Taux d'activité",
      milieuLabels: {
        National: 'Ensemble',
        Urbain: 'Urbain',
        Rural: 'Rural',
      },
      chartTitle: 'Série annuelle ENE (2017–2025)',
      missingNote: 'Les valeurs absentes dans la source HCP restent vides (aucune interpolation).',
      latestLabel: 'Dernière valeur ENE (2025)',
      comparatorTitle: 'Repères régionaux (séparés par régime méthodologique)',
      comparatorEneTitle: 'ENE 2024 · Résultats annuels',
      comparatorEneBadge: 'Régime ENE',
      comparatorEmoTitle: 'EMO 2026 · Trimestriel',
      comparatorEmoBadge: 'Régime EMO 2026',
      methodBreakTitle: 'Rupture méthodologique ENE vs EMO 2026',
      methodBreakBody:
        "L'enquête EMO 2026 utilise des définitions révisées. Ses indicateurs régionaux sont présentés séparément et ne doivent pas être reliés en une courbe continue avec les séries ENE 2017–2025. Aucun taux provincial 2026 n'est inclus dans les données fournies.",
      indicatorLabels: {
        'Taux de chômage': 'Taux de chômage',
        'Taux d’activité': "Taux d'activité",
        'Taux d’emploi': "Taux d'emploi",
        'Taux de participation — la main-d’œuvre': 'Taux de participation',
        'Taux de chômage strict': 'Taux de chômage strict',
      },
      disaggLabels: {
        Ensemble: 'Ensemble',
        Masculin: 'Hommes',
        Féminin: 'Femmes',
        Urbain: 'Urbain',
        Rural: 'Rural',
      },
      mapCardLabel: 'Repère HCP (2025 · Ensemble)',
      mapUnemploymentShort: 'Chômage',
      mapActivityShort: 'Activité',
      noDataDash: '—',
      allCitiesOption: 'Toutes les villes (moyenne des 9)',
      beforeAfterTitle: 'Total des villes : avant / après',
      beforeAfterSubtitle:
        'Comparaison de l’ensemble des 9 provinces et préfectures entre la première et la dernière année ENE disponibles.',
      beforeAfterAvgLabel: 'Moyenne des villes',
      beforeAfterBeforeLabel: 'Avant',
      beforeAfterAfterLabel: 'Après',
      beforeAfterDeltaLabel: 'Évolution',
      beforeAfterCitiesCount: 'villes',
      beforeAfterTotalRowLabel: 'Total des villes (moyenne)',
      beforeAfterMeanNote:
        'Les taux d’activité et de chômage étant des pourcentages, la ligne récapitulative affiche la moyenne non pondérée des villes disposant de données HCP.',
      ptsUnit: 'pts',
      colProvince: 'Province / préfecture',
    },
    modelsLab: {
      kicker: 'Laboratoire méthodologique · Modèles exploratoires',
      title: "Audit d'étiquetage, modèle prédictif et profils de compétences",
      subtitle:
        "Analyse exploratoire de ce qui distingue les annonces exigeant explicitement l'IA, évaluée par validation croisée groupée par entreprise.",
      auditTitle: "1. Audit de l'étiquette « exigence IA explicite »",
      auditReviewed: 'Positifs initiaux relus',
      auditRetained: 'Retenus comme explicites',
      auditReclassifiedNo: 'Reclassés Non (automatisation seule)',
      auditExcludedUnclear: 'Incertains exclus au total',
      auditNote:
        "Les outils d'automatisation génériques (Power Automate, Zapier, n8n, « make ») et les mentions purement optionnelles ont été retirés du label IA explicite.",
      cvTitle: '2. Régression logistique L2 (validation croisée 5 plis)',
      cvSubtitle:
        'StratifiedGroupKFold groupé par entreprise (39 positifs, 3 957 négatifs, 195 incertains exclus, 46 variables).',
      cvMeanLabel: 'PR-AUC moyenne',
      cvBaselineLabel: 'Prévalence de référence',
      cvLiftLabel: 'Ratio vs référence',
      cvFoldLabel: 'Pli',
      cvLegendAuc: 'PR-AUC (Average Precision)',
      cvLegendBase: 'Taux positif du pli',
      weightsTitle: '3. Associations exploratoires (odds ratios)',
      weightsPosTab: 'Signaux positifs',
      weightsNegTab: 'Signaux négatifs',
      weightsNote:
        "Les odds ratios proviennent d'un ajustement exploratoire sans interprétation causale. Les variables anonymisées (x4, x12, x13…) sont masquées dans l'export et affichées telles quelles.",
      maskedSuffix: 'variable masquée',
      oddsRatioCol: 'Odds ratio',
      logOddsCol: 'Poids log-odds',
      clusterTitle: '4. Regroupement des filières (KMeans · k=2)',
      clusterSubtitle:
        'Profils TF-IDF des 11 filières de métiers sur 638 compétences agrégées.',
      clusterSilhouetteLabel: 'Silhouette cosinus',
      clusterProfile1Name: 'Profil 1 · Technique, ops & gestion',
      clusterProfile2Name: 'Profil 2 · Relationnel, admin & vente',
      clusterJobTypesLabel: 'Filières incluses',
      clusterTopSkillsLabel: 'Compétences dominantes',
      clusterNote:
        'Ces archétypes regroupent des moyennes par filière (job_type), pas des travailleurs individuels ni des offres isolées.',
      limitsTitle: 'Limites à garder en tête',
      limitsItems: [
        'La classe positive relue est petite (39 annonces) et l’étiquetage initial repose sur des heuristiques.',
        'La performance varie fortement d’un pli à l’autre (PR-AUC de 0,033 à 0,231).',
        "Ces résultats décrivent le vocabulaire des offres d'emploi, pas un effet causal de l'IA sur l'emploi.",
      ],
      featureLabels: {
        x5_masters_or_engineering: 'Diplôme Master / Ingénieur',
        x6_other_or_unknown: 'Secteur autre / non précisé',
        x22_software_or_data: 'Filière logiciel & données',
        x6_bank_or_insurer: 'Banque ou assurance',
        x45_unspecified: 'Mode de travail non précisé',
        x32_senior_or_lead: 'Séniorité Senior / Lead',
        x22_marketing_or_content: 'Filière marketing & contenu',
        x9_employer_or_unknown: 'Recruteur direct / inconnu',
        x6_industrial: 'Employeur industriel',
        x22_finance_or_audit: 'Filière finance & audit',
        x5_unspecified: 'Diplôme non précisé',
        x5_bachelors: 'Diplôme Bac+3 / Licence',
        x22_hr_or_admin: 'Filière RH & admin',
        x5_bac_plus_2_or_diploma: 'Diplôme Bac+2 / technicien',
        x45_on_site: 'Mode présentiel',
      },
    },
  },
  en: {
    loadingLabel: 'Loading regional datasets…',
    errorLabel: 'Additional datasets could not be loaded.',
    retryNote: 'Verify that the JSON files are available in assets/aistudio.',
    aiSignals: {
      kicker: 'Posting snapshot · Last 90 days',
      title: 'AI wording signals across Casablanca-Settat postings',
      subtitle:
        'Breakdown of AI wording across 7,236 grouped city × sector appearances from local job monitoring.',
      kpiAppearances: 'Grouped appearances (126 pairs)',
      kpiSignals: 'AI signals detected',
      kpiDirect: 'Direct AI tooling',
      kpiLiteracy: 'General AI literacy',
      chartTitle: 'AI mentions by sector (stacked volume)',
      chartSubtitle:
        'Rates show the share of grouped appearances containing AI wording, sorted from highest to lowest.',
      directLabel: 'Direct AI tooling',
      literacyLabel: 'General AI literacy',
      rateLabel: 'Mention rate',
      tableTitle: 'Explore by province and sector',
      searchPlaceholder: 'Filter a province or sector…',
      searchAriaLabel: 'Filter province and sector table',
      minSampleLabel: 'Minimum sample',
      minSampleAll: 'All',
      minSample25: '≥ 25 listings',
      sortAppearances: 'Sort by volume',
      sortRate: 'Sort by rate',
      colCity: 'Province / prefecture',
      colSector: 'Sector',
      colAppearances: 'Appearances',
      colDirect: 'Direct',
      colLiteracy: 'General',
      colRate: 'Rate',
      emptyRows: 'No province × sector group matches this filter.',
      resetLabel: 'Reset',
      smallSampleHint: 'Small sample',
      windowPrefix: 'Estimated window:',
      warningTitle: 'Interpretation notes',
      denominatorWarning:
        'Counts are grouped listing appearances aggregated across the 9 prefectures and provinces of Casablanca-Settat (Unknown entries are excluded from the table). One posting may appear in multiple groups.',
      labelWarning:
        'AI signals use direct-tooling and general AI-literacy keyword rules; they measure ad wording, not verified workplace adoption.',
      allProvincesLabel: 'All provinces',
      pagerShowing: 'Showing',
      pagerOf: 'of',
      pagerRowsPerPage: 'Rows / page',
      pagerPrev: 'Previous',
      pagerNext: 'Next',
      pagerPageAria: 'Go to page',
      provinces: {
        casablanca: 'Casablanca',
        mediouna: 'Mediouna',
        nouaceur: 'Nouaceur',
        el_jadida: 'El Jadida',
        berrechid: 'Berrechid',
        settat: 'Settat',
        mohammedia: 'Mohammedia',
        sidi_bennour: 'Sidi Bennour',
        benslimane: 'Benslimane',
      },
      sectors: {
        'Customer Service & Offshoring': 'Customer Service & Offshoring',
        'Finance & Accounting': 'Finance & Accounting',
        'HR & Admin': 'HR & Admin',
        'Logistics & Industry': 'Logistics & Industry',
        'Marketing & Content': 'Marketing & Content',
        'Sales & Retail': 'Sales & Retail',
      },
    },
    demandToday: {
      kicker: 'Deduplicated base · 4,191 saved postings',
      title: 'Current hiring demand in Casablanca-Settat',
      subtitle:
        'Exact breakdown of occupations, work mode, seniority, languages, and skills across deduplicated job records.',
      tabOverview: 'Posting structure',
      tabSkills: 'Skills by job type',
      kpiJobs: 'Deduplicated unique jobs',
      kpiSkillsRows: 'Skill-tagged postings',
      kpiSalary: 'Salary not disclosed',
      kpiSalarySub: 'of 4,191 postings (zero disclosure)',
      kpiFrench: 'French language signal',
      occupationsTitle: 'Distribution by occupation family',
      workModeTitle: 'Declared work mode',
      seniorityTitle: 'Seniority level',
      languagesTitle: 'Languages requested (non-exclusive)',
      salaryTitle: 'Salary transparency',
      salaryNote:
        'None of the 4,191 saved postings disclose a salary. Unknown and unspecified entries are kept visible rather than converted to zero.',
      skillsJobTypeLabel: 'Job type group',
      skillsCategoryLabel: 'Skill category',
      allCategoriesLabel: 'All categories',
      skillsMentionsSuffix: 'total mentions',
      mentionsUnit: 'mentions',
      noSkillsFound: 'No skills match this selection.',
      qualityTitle: 'Data quality notes',
      qualityNotes: [
        'Job-level distributions count deduplicated unique job_key records.',
        'Unknown feature values remain visible instead of being treated as zero.',
        'Saved posting dates span 2025-08-29 to 2026-12-20; not all saved records are active vacancies.',
      ],
      skillsNote:
        'Skill counts reflect non-exclusive job mentions within each job_type/category.',
      occupationLabels: {
        logistics_or_industry: 'Logistics & Industry',
        finance_or_audit: 'Finance & Audit',
        marketing_or_content: 'Marketing & Content',
        bpo_or_customer_ops: 'Customer Service & BPO',
        sales_or_retail: 'Sales & Retail',
        hr_or_admin: 'HR & Admin',
        software_or_data: 'Software & Data',
      },
      workModeLabels: {
        unspecified: 'Unspecified',
        on_site: 'On-site',
        remote: 'Remote',
        hybrid: 'Hybrid',
      },
      seniorityLabels: {
        unknown: 'Unknown',
        junior_or_intern: 'Junior / Intern',
        senior_or_lead: 'Senior / Lead',
        mid: 'Mid-level',
      },
      languageLabels: {
        French: 'French',
        English: 'English',
        Arabic: 'Arabic',
        Darija: 'Darija',
      },
      jobTypeLabels: {
        'Admin, HR & Customer Support': 'Admin, HR & Customer Support',
        'Business, Finance & Legal': 'Business, Finance & Legal',
        'Creative, Media & Design': 'Creative, Media & Design',
        'Education & Training': 'Education & Training',
        'Engineering & Industrial': 'Engineering & Industrial',
        'Healthcare & Life Sciences': 'Healthcare & Life Sciences',
        'Hospitality, Tourism & Services': 'Hospitality, Tourism & Services',
        'Operations, Logistics & Supply Chain': 'Operations, Logistics & Supply Chain',
        'Other / Unclassified': 'Other / Unclassified',
        'Sales, Marketing & Communications': 'Sales, Marketing & Communications',
        'Tech, Data & IT': 'Tech, Data & IT',
      },
      categoryLabels: {
        'Automation & Workflow': 'Automation & Workflow',
        'Business & Management': 'Business & Management',
        'Cloud & DevOps': 'Cloud & DevOps',
        'Data & AI': 'Data & AI',
        Databases: 'Databases',
        'Engineering & Operations': 'Engineering & Operations',
        Languages: 'Languages',
        'Other Skills': 'Other Skills',
        'Programming Languages': 'Programming Languages',
        'Soft Skills': 'Soft Skills',
        'Technology & Data': 'Technology & Data',
        'Web & Frontend': 'Web & Frontend',
      },
    },
    hcpProvinces: {
      kicker: 'Official HCP series · 2017–2025 (ENE)',
      title: 'Provincial and prefecture trends',
      subtitle:
        'Explore annual ENE activity and unemployment rates across all 9 Casablanca-Settat provinces and prefectures, alongside separate regional comparators (ENE 2024 and EMO 2026).',
      provinceLabel: 'Province / prefecture',
      milieuLabel: 'Area',
      metricLabel: 'Indicator',
      metricUnemployment: 'Unemployment rate',
      metricActivity: 'Activity rate',
      milieuLabels: {
        National: 'Overall',
        Urbain: 'Urban',
        Rural: 'Rural',
      },
      chartTitle: 'ENE annual series (2017–2025)',
      missingNote: 'Missing HCP values remain gaps (never interpolated or zero-filled).',
      latestLabel: 'Latest ENE value (2025)',
      comparatorTitle: 'Regional comparators (separate survey regimes)',
      comparatorEneTitle: 'ENE 2024 · Annual results',
      comparatorEneBadge: 'ENE regime',
      comparatorEmoTitle: 'EMO 2026 · Quarterly',
      comparatorEmoBadge: 'EMO 2026 regime',
      methodBreakTitle: 'ENE vs EMO 2026 methodological break',
      methodBreakBody:
        'EMO 2026 uses revised definitions. Its regional observations are displayed separately and must not be joined to ENE 2017–2025 as a single continuous line. No provincial 2026 rates appear in the supplied data.',
      indicatorLabels: {
        'Taux de chômage': 'Unemployment rate',
        'Taux d’activité': 'Activity rate',
        'Taux d’emploi': 'Employment rate',
        'Taux de participation — la main-d’œuvre': 'Labor force participation',
        'Taux de chômage strict': 'Strict unemployment rate',
      },
      disaggLabels: {
        Ensemble: 'Overall',
        Masculin: 'Male',
        Féminin: 'Female',
        Urbain: 'Urban',
        Rural: 'Rural',
      },
      mapCardLabel: 'HCP benchmark (2025 · Overall)',
      mapUnemploymentShort: 'Unemployment',
      mapActivityShort: 'Activity',
      noDataDash: '—',
      allCitiesOption: 'All cities (average of 9)',
      beforeAfterTitle: 'All cities total: before / after',
      beforeAfterSubtitle:
        'Side-by-side comparison across all 9 provinces and prefectures between the earliest and latest available ENE years.',
      beforeAfterAvgLabel: 'Cities average',
      beforeAfterBeforeLabel: 'Before',
      beforeAfterAfterLabel: 'After',
      beforeAfterDeltaLabel: 'Change',
      beforeAfterCitiesCount: 'cities',
      beforeAfterTotalRowLabel: 'All cities total (average)',
      beforeAfterMeanNote:
        'Because unemployment and activity rates are percentages, the summary row reports the unweighted average of cities with HCP data.',
      ptsUnit: 'pts',
      colProvince: 'Province / prefecture',
    },
    modelsLab: {
      kicker: 'Methodology lab · Exploratory models',
      title: 'Label audit, predictive model & skill archetypes',
      subtitle:
        'Exploratory analysis of what differentiates postings that explicitly require AI, validated with company-grouped cross-validation.',
      auditTitle: '1. Audit of the explicit AI-requirement label',
      auditReviewed: 'Original positives reviewed',
      auditRetained: 'Retained as explicit',
      auditReclassifiedNo: 'Reclassified No (automation-only)',
      auditExcludedUnclear: 'Total unclear excluded',
      auditNote:
        'Automation-only matches (Power Automate, Zapier, n8n, generic “make”) and optional mentions were removed from the explicit AI-requirement label.',
      cvTitle: '2. L2 logistic regression (5-fold CV)',
      cvSubtitle:
        'StratifiedGroupKFold grouped by company_group (39 positives, 3,957 negatives, 195 unclear excluded, 46 features).',
      cvMeanLabel: 'Mean PR-AUC',
      cvBaselineLabel: 'Baseline prevalence',
      cvLiftLabel: 'Lift vs baseline',
      cvFoldLabel: 'Fold',
      cvLegendAuc: 'PR-AUC (Average Precision)',
      cvLegendBase: 'Fold positive rate',
      weightsTitle: '3. Exploratory associations (odds ratios)',
      weightsPosTab: 'Positive signals',
      weightsNegTab: 'Negative signals',
      weightsNote:
        'Odds ratios reflect exploratory associations from a final fit, not causal effects. Masked columns (x4, x12, x13…) come from the masked feature export and are shown honestly without fabricated names.',
      maskedSuffix: 'masked feature',
      oddsRatioCol: 'Odds ratio',
      logOddsCol: 'Log-odds',
      clusterTitle: '4. Job-type skill clustering (KMeans · k=2)',
      clusterSubtitle:
        'TF-IDF-normalized profiles across 11 job_type groups and 638 skills.',
      clusterSilhouetteLabel: 'Cosine silhouette',
      clusterProfile1Name: 'Profile 1 · Technical, ops & finance',
      clusterProfile2Name: 'Profile 2 · Relational, admin & sales',
      clusterJobTypesLabel: 'Included job types',
      clusterTopSkillsLabel: 'Top skill mentions',
      clusterNote:
        'These are exploratory archetypes of aggregated job_type skill profiles, not clusters of individual workers or individual jobs.',
      limitsTitle: 'Key limitations',
      limitsItems: [
        'The reviewed positive class is small (39 rows) and the initial labeler is heuristic.',
        'Cross-validated PR-AUC varies substantially across folds (0.033 to 0.231).',
        'These data describe hiring language and labor indicators; they do not identify causal AI effects on employment.',
      ],
      featureLabels: {
        x5_masters_or_engineering: 'Master’s / Engineering degree',
        x6_other_or_unknown: 'Other / unknown sector',
        x22_software_or_data: 'Software or data role',
        x6_bank_or_insurer: 'Bank or insurer employer',
        x45_unspecified: 'Work mode unspecified',
        x32_senior_or_lead: 'Senior or lead seniority',
        x22_marketing_or_content: 'Marketing or content role',
        x9_employer_or_unknown: 'Employer / unknown source',
        x6_industrial: 'Industrial employer',
        x22_finance_or_audit: 'Finance or audit role',
        x5_unspecified: 'Education unspecified',
        x5_bachelors: 'Bachelor’s degree',
        x22_hr_or_admin: 'HR or admin role',
        x5_bac_plus_2_or_diploma: 'Bac+2 / diploma',
        x45_on_site: 'On-site work mode',
      },
    },
  },
  ar: {
    loadingLabel: 'جاري تحميل قواعد البيانات الجهوية…',
    errorLabel: 'تعذر تحميل المعطيات التكميلية.',
    retryNote: 'تأكد من توفر ملفات JSON داخل المجلد assets/aistudio.',
    aiSignals: {
      kicker: 'رصد الإعلانات · آخر 90 يوماً',
      title: 'إشارات الذكاء الاصطناعي في عروض الشغل بالجهة',
      subtitle:
        'توزيع ذكر الذكاء الاصطناعي ضمن 7.236 ظهوراً مجمّعاً (مدينة × قطاع) من رصد العروض المحلية.',
      kpiAppearances: 'ظهور مجمّع (126 ثنائية)',
      kpiSignals: 'إشارات الذكاء الاصطناعي',
      kpiDirect: 'أدوات ذكاء اصطناعي مباشرة',
      kpiLiteracy: 'ثقافة واستخدام عام',
      chartTitle: 'ذكر الذكاء الاصطناعي حسب القطاع',
      chartSubtitle: 'توضح النسب حصة الظهورات المجمّعة التي تذكر الذكاء الاصطناعي مرتبةً تنازلياً.',
      directLabel: 'أدوات مباشرة',
      literacyLabel: 'ثقافة عامة',
      rateLabel: 'نسبة الذكر',
      tableTitle: 'استكشف حسب الإقليم والقطاع',
      searchPlaceholder: 'ابحث عن إقليم أو قطاع…',
      searchAriaLabel: 'تصفية جدول الأقاليم والقطاعات',
      minSampleLabel: 'الحد الأدنى للعينة',
      minSampleAll: 'الكل',
      minSample25: '≥ 25 إعلاناً',
      sortAppearances: 'ترتيب بالحجم',
      sortRate: 'ترتيب بالنّسبة',
      colCity: 'الإقليم / العمالة',
      colSector: 'القطاع',
      colAppearances: 'الظهورات',
      colDirect: 'مباشر',
      colLiteracy: 'عام',
      colRate: 'النسبة',
      emptyRows: 'لا توجد نتائج مطابقة لهذا البحث.',
      resetLabel: 'إعادة تعيين',
      smallSampleHint: 'عينة صغيرة',
      windowPrefix: 'الفترة المقدرة:',
      warningTitle: 'تنبيهات منهجية',
      denominatorWarning:
        'الأعداد تمثل ظهورات مجمّعة جُمّعت حسب العمالات والأقاليم التسعة لجهة الدار البيضاء-سطات (مع استبعاد القيم غير المعروفة Unknown من الجدول)؛ قد يظهر الإعلان الواحد في أكثر من مجموعة.',
      labelWarning:
        'تعتمد الإشارات على قواعد نصية (أدوات مباشرة وثقافة عامة)؛ وهي تصف لغة الإعلانات لا التبني الفعلي داخل المقاولات.',
      allProvincesLabel: 'جميع الأقاليم',
      pagerShowing: 'عرض',
      pagerOf: 'من',
      pagerRowsPerPage: 'صفوف / صفحة',
      pagerPrev: 'السابق',
      pagerNext: 'التالي',
      pagerPageAria: 'الانتقال إلى الصفحة',
      provinces: {
        casablanca: 'الدار البيضاء',
        mediouna: 'مديونة',
        nouaceur: 'النواصر',
        el_jadida: 'الجديدة',
        berrechid: 'برشيد',
        settat: 'سطات',
        mohammedia: 'المحمدية',
        sidi_bennour: 'سيدي بنور',
        benslimane: 'بنسليمان',
      },
      sectors: {
        'Customer Service & Offshoring': 'خدمة الزبناء وترحيل الخدمات',
        'Finance & Accounting': 'المالية والمحاسبة',
        'HR & Admin': 'الموارد البشرية والإدارة',
        'Logistics & Industry': 'اللوجستيك والصناعة',
        'Marketing & Content': 'التسويق والمحتوى',
        'Sales & Retail': 'المبيعات والتجزئة',
      },
    },
    demandToday: {
      kicker: 'قاعدة دون تكرار · 4.191 عرض شغل محفوظاً',
      title: 'الطلب الحالي في سوق الشغل بجهة الدار البيضاء-سطات',
      subtitle:
        'توزيع المهن وأنماط العمل والأقدمية واللغات والمهارات ضمن قاعدة العروض الموحدة دون تكرار.',
      tabOverview: 'بنية العروض',
      tabSkills: 'المهارات حسب المسار',
      kpiJobs: 'عروض فريدة دون تكرار',
      kpiSkillsRows: 'عروض تتضمن مهارات مستخرجة',
      kpiSalary: 'أجر غير مصرّح به',
      kpiSalarySub: 'من أصل 4.191 إعلاناً',
      kpiFrench: 'حضور اللغة الفرنسية',
      occupationsTitle: 'التوزيع حسب عائلة المهن',
      workModeTitle: 'نمط العمل المعلن',
      seniorityTitle: 'مستوى الخبرة',
      languagesTitle: 'اللغات المطلوبة (غير متعارضة)',
      salaryTitle: 'شفافية الأجور',
      salaryNote:
        'لا يصرح أي من الإعلانات الـ 4.191 المحفوظة بالأجر المقترح. وتُعرض القيم غير المحددة كما هي دون تحويلها إلى صفر.',
      skillsJobTypeLabel: 'مجموعة الوظائف',
      skillsCategoryLabel: 'فئة المهارات',
      allCategoriesLabel: 'جميع الفئات',
      skillsMentionsSuffix: 'إشارة مجمعة',
      mentionsUnit: 'إشارة',
      noSkillsFound: 'لا توجد مهارات مطابقة للاختيار.',
      qualityTitle: 'ملاحظات جودة البيانات',
      qualityNotes: [
        'التوزيعات على مستوى العروض تعتمد فقط على السجلات الفريدة دون تكرار (job_key).',
        'تبقى القيم غير المحددة ظاهرة ولا تُحوَّل أبداً إلى صفر.',
        'تمتد تواريخ الحفظ بين 2025-08-29 و2026-12-20؛ وليست جميعها شواغر مفتوحة حالياً.',
      ],
      skillsNote: 'تعكس الأرقام عدد الإشارات غير الحصرية داخل كل فئة ومجموعة وظائف.',
      occupationLabels: {
        logistics_or_industry: 'اللوجستيك والصناعة',
        finance_or_audit: 'المالية والتدقيق',
        marketing_or_content: 'التسويق والمحتوى',
        bpo_or_customer_ops: 'خدمة الزبناء وترحيل الخدمات',
        sales_or_retail: 'المبيعات والتجزئة',
        hr_or_admin: 'الموارد البشرية والإدارة',
        software_or_data: 'البرمجيات والبيانات',
      },
      workModeLabels: {
        unspecified: 'غير محدد',
        on_site: 'حضوري',
        remote: 'عن بُعد',
        hybrid: 'هجين',
      },
      seniorityLabels: {
        unknown: 'غير محدد',
        junior_or_intern: 'مبتدئ / تدريب',
        senior_or_lead: 'خبير / قائد',
        mid: 'متوسط الخبرة',
      },
      languageLabels: {
        French: 'الفرنسية',
        English: 'الإنجليزية',
        Arabic: 'العربية',
        Darija: 'الدارجة',
      },
      jobTypeLabels: {
        'Admin, HR & Customer Support': 'الإدارة، الموارد البشرية والدعم',
        'Business, Finance & Legal': 'الأعمال، المالية والقانون',
        'Creative, Media & Design': 'الإبداع، الإعلام والتصميم',
        'Education & Training': 'التعليم والتكوين',
        'Engineering & Industrial': 'الهندسة والصناعة',
        'Healthcare & Life Sciences': 'الصحة وعلوم الحياة',
        'Hospitality, Tourism & Services': 'الضيافة، السياحة والخدمات',
        'Operations, Logistics & Supply Chain': 'العمليات واللوجستيك',
        'Other / Unclassified': 'أخرى / غير مصنّف',
        'Sales, Marketing & Communications': 'المبيعات والتسويق والتواصل',
        'Tech, Data & IT': 'التكنولوجيا والبيانات والمعلوميات',
      },
      categoryLabels: {
        'Automation & Workflow': 'الأتمتة وسير العمل',
        'Business & Management': 'الأعمال والتدبير',
        'Cloud & DevOps': 'السحابة وDevOps',
        'Data & AI': 'البيانات والذكاء الاصطناعي',
        Databases: 'قواعد البيانات',
        'Engineering & Operations': 'الهندسة والعمليات',
        Languages: 'اللغات',
        'Other Skills': 'مهارات أخرى',
        'Programming Languages': 'لغات البرمجة',
        'Soft Skills': 'المهارات السلوكية',
        'Technology & Data': 'التقنيات وERP',
        'Web & Frontend': 'الويب والواجهات',
      },
    },
    hcpProvinces: {
      kicker: 'سلاسل المندوبية السامية للتخطيط · 2017–2025 (ENE)',
      title: 'تطور المؤشرات حسب العمالة والإقليم',
      subtitle:
        'استعرض معدلات النشاط والبطالة السنوية لـ ENE عبر جميع عمالات وأقاليم الجهة التسعة، إلى جانب مقارنات جهوية منفصلة (ENE 2024 وEMO 2026).',
      provinceLabel: 'العمالة / الإقليم',
      milieuLabel: 'الوسط',
      metricLabel: 'المؤشر',
      metricUnemployment: 'معدل البطالة',
      metricActivity: 'معدل النشاط',
      milieuLabels: {
        National: 'المجموع',
        Urbain: 'حضري',
        Rural: 'قروي',
      },
      chartTitle: 'السلسلة السنوية ENE (2017–2025)',
      missingNote: 'تبقى القيم غير المتوفرة في مصدر HCP فارغة دون استيفاء أو تعويض بصفر.',
      latestLabel: 'آخر قيمة ENE (2025)',
      comparatorTitle: 'مؤشرات مقارنة جهوية (منهجيات منفصلة)',
      comparatorEneTitle: 'ENE 2024 · النتائج السنوية',
      comparatorEneBadge: 'منهجية ENE',
      comparatorEmoTitle: 'EMO 2026 · فصلي',
      comparatorEmoBadge: 'منهجية EMO 2026',
      methodBreakTitle: 'اختلاف المنهجية بين ENE وEMO 2026',
      methodBreakBody:
        'يعتمد مسح EMO 2026 تعاريف مراجعة. لذلك تُعرض مؤشراته الجهوية بشكل منفصل ولا يجب ربطها كمنحنى متصل بسلسلة ENE (2017–2025). ولا تتضمن المعطيات معدلات إقليمية لسنة 2026.',
      indicatorLabels: {
        'Taux de chômage': 'معدل البطالة',
        'Taux d’activité': 'معدل النشاط',
        'Taux d’emploi': 'معدل الشغل',
        'Taux de participation — la main-d’œuvre': 'معدل المشاركة',
        'Taux de chômage strict': 'معدل البطالة الصارم',
      },
      disaggLabels: {
        Ensemble: 'المجموع',
        Masculin: 'ذكور',
        Féminin: 'إناث',
        Urbain: 'حضري',
        Rural: 'قروي',
      },
      mapCardLabel: 'مرجع HCP (2025 · المجموع)',
      mapUnemploymentShort: 'البطالة',
      mapActivityShort: 'النشاط',
      noDataDash: '—',
      allCitiesOption: 'جميع المدن (متوسط 9 أقاليم)',
      beforeAfterTitle: 'إجمالي المدن: قبل / بعد',
      beforeAfterSubtitle:
        'مقارنة شاملة لجميع العمالات والأقاليم التسعة بين أول وآخر سنة متاحة ضمن سلسلة ENE.',
      beforeAfterAvgLabel: 'متوسط المدن',
      beforeAfterBeforeLabel: 'قبل',
      beforeAfterAfterLabel: 'بعد',
      beforeAfterDeltaLabel: 'التغير',
      beforeAfterCitiesCount: 'مدن',
      beforeAfterTotalRowLabel: 'إجمالي المدن (المتوسط)',
      beforeAfterMeanNote:
        'بما أن معدلات البطالة والنشاط نسب مئوية، يعرض سطر الإجمالي المتوسط غير المرجّح للمدن التي تتوفر لها معطيات HCP.',
      ptsUnit: 'نقطة',
      colProvince: 'العمالة / الإقليم',
    },
    modelsLab: {
      kicker: 'المختبر المنهجي · نماذج استكشافية',
      title: 'تدقيق التصنيف، النموذج التنبؤي وأنماط المهارات',
      subtitle:
        'تحليل استكشافي للعوامل المميزة للإعلانات التي تشترط الذكاء الاصطناعي صراحةً، مع تحقق متقاطع مجمّع حسب المقاولة.',
      auditTitle: '1. تدقيق تسمية « اشتراط صريح للذكاء الاصطناعي »',
      auditReviewed: 'حالات إيجابية أولية تمت مراجعتها',
      auditRetained: 'محتفظ بها كاشتراط صريح',
      auditReclassifiedNo: 'أُعيد تصنيفها لا (أتمتة فقط)',
      auditExcludedUnclear: 'إجمالي الحالات غير الواضحة المستبعدة',
      auditNote:
        'أُزيلت مطابقات الأتمتة العامة (Power Automate، Zapier، n8n) والمهارات الاختيارية من تسمية الاشتراط الصريح.',
      cvTitle: '2. الانحدار اللوجستي L2 (تحقق متقاطع 5 طيات)',
      cvSubtitle:
        'تقسيم StratifiedGroupKFold حسب المقاولة (39 إيجابية، 3.957 سلبية، استبعاد 195 غير واضحة، 46 متغيراً).',
      cvMeanLabel: 'متوسط PR-AUC',
      cvBaselineLabel: 'نسبة الأساس',
      cvLiftLabel: 'مضاعف الأداء مقابل الأساس',
      cvFoldLabel: 'الطية',
      cvLegendAuc: 'PR-AUC',
      cvLegendBase: 'نسبة الإيجابيات في الطية',
      weightsTitle: '3. الارتباطات الاستكشافية (odds ratios)',
      weightsPosTab: 'مؤشرات موجبة',
      weightsNegTab: 'مؤشرات سالبة',
      weightsNote:
        'تعكس نسب الأرجحية ارتباطات استكشافية وليست علاقات سببية. المتغيرات المقنّعة (x4، x12…) معروضة كما وردت دون اختلاق أسماء.',
      maskedSuffix: 'متغير مقنّع',
      oddsRatioCol: 'نسبة الأرجحية',
      logOddsCol: 'وزن log-odds',
      clusterTitle: '4. تجميع مسارات المهارات (KMeans · k=2)',
      clusterSubtitle: 'ملفات TF-IDF لـ 11 مجموعة وظيفية و638 مهارة.',
      clusterSilhouetteLabel: 'معامل التماسك (Cosine)',
      clusterProfile1Name: 'النمط 1 · تقني، عمليات ومالية',
      clusterProfile2Name: 'النمط 2 · تواصلي، إدارة ومبيعات',
      clusterJobTypesLabel: 'المجموعات الوظيفية',
      clusterTopSkillsLabel: 'أبرز المهارات',
      clusterNote: 'هذه أنماط استكشافية لملفات مجمّعة حسب نوع الوظيفة، وليست تصنيفاً للأفراد.',
      limitsTitle: 'الحدود المنهجية',
      limitsItems: [
        'الفئة الإيجابية المراجعة صغيرة (39 إعلاناً) والتصنيف الأولي تجريبي.',
        'يتفاوت الأداء بشكل ملحوظ بين الطيات (PR-AUC من 0,033 إلى 0,231).',
        'تصف المعطيات لغة التوظيف ومؤشرات السوق، ولا تثبت أثراً سببياً للذكاء الاصطناعي على الشغل.',
      ],
      featureLabels: {
        x5_masters_or_engineering: 'ماستر / دبلوم مهندس',
        x6_other_or_unknown: 'قطاع آخر / غير محدد',
        x22_software_or_data: 'برمجيات أو بيانات',
        x6_bank_or_insurer: 'بنك أو شركة تأمين',
        x45_unspecified: 'نمط عمل غير محدد',
        x32_senior_or_lead: 'مستوى خبير / قائد',
        x22_marketing_or_content: 'تسويق أو محتوى',
        x9_employer_or_unknown: 'مشغل مباشر / غير معروف',
        x6_industrial: 'مقاولة صناعية',
        x22_finance_or_audit: 'مالية أو تدقيق',
        x5_unspecified: 'شهادة غير محددة',
        x5_bachelors: 'إجازة / Bac+3',
        x22_hr_or_admin: 'موارد بشرية أو إدارة',
        x5_bac_plus_2_or_diploma: 'دبلوم Bac+2',
        x45_on_site: 'عمل حضوري',
      },
    },
  },
};
