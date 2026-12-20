export type LanguageCode = 'fr' | 'en' | 'ar';

export type SkillCategoryId = 'soft_lang' | 'finance_mgmt' | 'tech_ai';
export type SkillFilterId = 'all' | SkillCategoryId;

export interface ExposureLevelItem {
  level: string;
  shortLabel: string;
  occupationsCount: number;
  percentage: number;
  tone: 'risk' | 'amber' | 'neutral' | 'growth';
  examples: string;
}

export interface SkillItem {
  name: string;
  percentage: number;
  displayPercentage?: string;
  categoryId: SkillCategoryId;
  categoryLabel: string;
  note?: string;
}

export interface TimelineStep {
  id: string;
  stepNumber: string;
  period: string;
  title: string;
  phaseLabel: string;
  phaseTone: 'before' | 'transition' | 'after';
  summary: string;
  keyPoints: string[];
  workerImpact: string;
  beforePoint: string;
  afterPoint: string;
}

export type SimulatorSectorId = 'bpo' | 'finance' | 'industry' | 'tech' | 'sme_hr_youth';
export type SimulatorFilterId = 'all' | SimulatorSectorId;

export interface SimulatorRole {
  id: string;
  sectorGroup: SimulatorSectorId;
  label: string;
  sectorContext: string;
  baseExposure: number;
  beforeAI: string;
  afterAI: string;
  foundationalSkills: [string, string];
  advancedSkills: [string, string];
}

export interface LocalizedContent {
  meta: {
    brand: string;
    pageTitle: string;
    heroKicker: string;
    title: string;
    subtitle: string;
    regionalContext: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    heroImageAlt: string;
    heroCities: string;
    heroWealthBadge: string;
    footerText: string;
    backToTop: string;
  };
  nav: {
    ariaLabel: string;
    beforeAfter: string;
    skills: string;
    sectors: string;
    solutions: string;
    sources: string;
    profileCta: string;
  };
  controls: {
    toolbarLabel: string;
    langGroupAria: string;
    themeDarkLabel: string;
    themeLightLabel: string;
    themeToDarkAria: string;
    themeToLightAria: string;
  };
  kpis: Array<{
    kicker: string;
    value: string;
    label: string;
    context: string;
    tone: 'risk' | 'growth' | 'strategy';
  }>;
  beforeAfter: {
    kicker: string;
    title: string;
    subtitleMeta: string;
    timelineGuide: string;
    timelineAriaLabel: string;
    prevLabel: string;
    nextLabel: string;
    stepPrefix: string;
    ofWord: string;
    pointsHeading: string;
    workerImpactHeading: string;
    comparisonHeading: string;
    beforeLabel: string;
    afterLabel: string;
    timelineSteps: TimelineStep[];
    iloTitle: string;
    chartGuide: string;
    iloBenchmarks: Array<{ label: string; value: string }>;
    iloBenchmarkNote: string;
    iloExposureLevels: ExposureLevelItem[];
    chartSeriesLabel: string;
    chartCountSuffix: string;
    chartOutOfLabel: string;
    chartExamplesPrefix: string;
    chartAriaLabel: string;
  };
  skillsSection: {
    kicker: string;
    title: string;
    subtitle: string;
    chartGuide: string;
    filterAriaLabel: string;
    filters: Array<{ id: SkillFilterId; label: string }>;
    displayedCategoryPrefix: string;
    itemsDisplayedSuffix: string;
    categoryLegend: Record<SkillCategoryId, string>;
    chartSeriesLabel: string;
    chartTooltipPrefix: string;
    chartAriaLabel: string;
    items: SkillItem[];
  };
  sectorsSection: {
    kicker: string;
    title: string;
    items: Array<{
      title: string;
      tag: string;
      tone: 'risk' | 'growth' | 'amber';
      image: string;
      imageAlt: string;
      points: string[];
    }>;
  };
  simulatorSection: {
    kicker: string;
    title: string;
    subtitle: string;
    copy: {
      step1Label: string;
      radioAriaLabel: string;
      searchPlaceholder: string;
      searchAriaLabel: string;
      sectorFilterAriaLabel: string;
      sectorFilters: Array<{ id: SimulatorFilterId; label: string }>;
      rolesCountSuffix: string;
      emptySearchText: string;
      resetFilterLabel: string;
      step2Label: string;
      tierBeginner: string;
      tierIntermediate: string;
      tierAdvanced: string;
      scaleMin: string;
      scaleMid: string;
      scaleMax: string;
      riskExplanation: string;
      exposurePrefix: string;
      statusHighLabel: string;
      statusHighSummary: string;
      statusMidLabel: string;
      statusMidSummary: string;
      statusLowLabel: string;
      statusLowSummary: string;
      beforeLabel: string;
      afterLabel: string;
      prioritySkillsTitle: string;
    };
    roles: SimulatorRole[];
  };
  recommendationsSection: {
    kicker: string;
    title: string;
    items: Array<{
      title: string;
      category: string;
      description: string;
    }>;
  };
  sourcesSection: {
    kicker: string;
    title: string;
    groups: Array<{
      group: string;
      items: string[];
    }>;
  };
}

export const TRANSLATIONS: Record<LanguageCode, LocalizedContent> = {
  fr: {
    meta: {
      brand: 'Casa-Settat · Emploi & IA',
      pageTitle: "IA et emploi à Casablanca-Settat : avant et après l'IA",
      heroKicker: 'Données régionales vérifiées · Région de Casablanca-Settat',
      title: 'IA et emploi à Casablanca-Settat',
      subtitle:
        "Casablanca-Settat (7,69 millions d'habitants et 32,3% de la richesse nationale en 2024) : comment l'IA transforme les emplois.",
      regionalContext:
        "Première région économique du Maroc, Casablanca-Settat concentre l'essentiel de la finance, de l'industrie et des métiers numériques du pays.",
      heroPrimaryCta: "Explorer l'avant / après",
      heroSecondaryCta: 'Tester mon profil IA',
      heroImageAlt:
        "Mosquée Hassan II sur l'océan Atlantique à Casablanca au coucher du soleil",
      heroCities: 'Casablanca · Mohammedia · Nouaceur · Settat · El Jadida',
      heroWealthBadge: '32,3 % de la richesse nationale (2024)',
      footerText: 'IA et emploi à Casablanca-Settat · Données régionales vérifiées',
      backToTop: 'Haut de page',
    },
    nav: {
      ariaLabel: 'Navigation principale',
      beforeAfter: 'Avant / Après',
      skills: 'Compétences',
      sectors: 'Secteurs',
      solutions: 'Solutions',
      sources: 'Sources',
      profileCta: 'Mon profil IA',
    },
    controls: {
      toolbarLabel: 'Observatoire régional · Langue et affichage',
      langGroupAria: 'Choisir la langue',
      themeDarkLabel: 'Mode sombre',
      themeLightLabel: 'Mode clair',
      themeToDarkAria: 'Activer le mode sombre',
      themeToLightAria: 'Activer le mode clair',
    },
    kpis: [
      {
        kicker: 'Exposition · Horizon 2030',
        value: '1,5 million',
        label: "Emplois directement exposés d'ici 2030",
        context: 'Au Maroc (4,6 millions touchés au total)',
        tone: 'risk',
      },
      {
        kicker: 'Atout · Services à distance',
        value: '19e mondial',
        label: "Services à distance prêts pour l'IA",
        context: '2e rang en Afrique et au Moyen-Orient',
        tone: 'growth',
      },
      {
        kicker: 'Objectif · Maroc IA 2030',
        value: '100 Mds DH',
        label: 'Richesse visée par Maroc IA 2030',
        context: 'Objectif de la stratégie nationale · 50 000 emplois visés',
        tone: 'strategy',
      },
      {
        kicker: 'Alerte · Chômage régional',
        value: '18,8% / 14,6%',
        label: 'Chômage régional (2024 / 2025)',
        context: 'Recensement 2024 : 18,8% · Enquête emploi 2025 : 14,6% · Settat : 21,5%',
        tone: 'risk',
      },
    ],
    beforeAfter: {
      kicker: '01 · Ce qui change concrètement au travail',
      title: "Avant l'IA vs Après l'IA",
      subtitleMeta: '4 périodes clés · 427 métiers étudiés',
      timelineGuide:
        "Cliquez sur une période sur la ligne du temps (ou utilisez Précédent / Suivant) pour voir comment les tâches et les métiers passent du modèle « Avant l'IA » au modèle « Après l'IA ».",
      timelineAriaLabel: "Frise chronologique Avant et Après l'IA",
      prevLabel: 'Précédent',
      nextLabel: 'Suivant',
      stepPrefix: '',
      ofWord: 'sur',
      pointsHeading: 'Ce qui se passe concrètement',
      workerImpactHeading: "Pour les salariés et chercheurs d'emploi",
      comparisonHeading: 'Comparaison à cette étape',
      beforeLabel: "Avant l'IA",
      afterLabel: "Avec / Après l'IA",
      timelineSteps: [
        {
          id: 'avant-2020',
          stepNumber: 'Étape 1',
          period: 'Avant 2020',
          title: 'Bases économiques',
          phaseLabel: "Avant l'IA",
          phaseTone: 'before',
          summary:
            "Forte croissance des services à Casablanca-Settat (60% des emplois en 2019) et modernisation progressive des usines (400 000 ouvriers).",
          keyPoints: [
            'Beaucoup de saisie manuelle de dossiers dans les banques, les assurances et les bureaux.',
            "Dans les centres d'appel, traitement d'appels simples à l'aide de réponses préparées.",
            "Embauche basée avant tout sur le diplôme initial et la maîtrise du français ; gestes répétitifs en usine et réparation après panne.",
          ],
          workerImpact:
            "On apprenait surtout un métier stable au début de sa carrière, puis on répétait des tâches bien définies.",
          beforePoint:
            "Volume important de postes d'exécution manuelle en bureau, centres d'appel et chaînes industrielles.",
          afterPoint:
            "Aucun assistant d'intelligence artificielle grand public n'est encore utilisé au quotidien.",
        },
        {
          id: '2020-2023',
          stepNumber: 'Étape 2',
          period: '2020–2023',
          title: 'Choc COVID & premiers assistants IA',
          phaseLabel: "Passage vers l'après-IA",
          phaseTone: 'transition',
          summary:
            "Baisse temporaire de l'emploi en 2020 (2,33 millions d'actifs occupés), lancement du Plan régional (47,2 milliards DH pour créer 200 000 emplois) et arrivée des assistants IA fin 2022.",
          keyPoints: [
            'La crise sanitaire accélère la numérisation des entreprises et le travail à distance.',
            'Le Plan régional de développement vise la relance industrielle et la création de 200 000 emplois.',
            "Fin 2022 : apparition des assistants IA capables de rédiger, résumer et répondre en quelques secondes.",
          ],
          workerImpact:
            "Les tâches écrites simples deviennent rapides à automatiser : salariés et recruteurs découvrent ces nouveaux outils.",
          beforePoint:
            'Rédaction, classement, traduction et réponses simples entièrement faits à la main.',
          afterPoint:
            "Premiers tests d'assistants intelligents pour rédiger des courriels, résumer et trier plus vite.",
        },
        {
          id: '2024-2026',
          stepNumber: 'Étape 3',
          period: '2024–2026',
          title: 'Accélération IA & stratégies nationales',
          phaseLabel: "Après l'IA",
          phaseTone: 'after',
          summary:
            "Recensement 2024 (2,04 millions d'emplois dans la région), lancement de Maroc Digital 2030 et Maroc IA 2030 (Instituts Jazari, assistant public Idarati AI), et alertes des syndicats des centres d'appel.",
          keyPoints: [
            'Les assistants IA traitent les demandes simples de bureau et de service client.',
            "L'humain se concentre sur la vérification des résultats, les cas délicats et le conseil personnalisé.",
            "Les syndicats demandent une formation de reconversion avant tout licenciement lié à l'automatisation.",
          ],
          workerImpact:
            "L'IA réorganise les tâches quotidiennes plus vite qu'elle ne supprime les métiers : le contrôle et l'écoute humaine deviennent clés.",
          beforePoint: 'Réponses standardisées et saisie manuelle au quotidien.',
          afterPoint:
            "Supervision des outils d'IA, vérification des chiffres et accompagnement client à plus forte valeur.",
        },
        {
          id: '2030-2035',
          stepNumber: 'Étape 4',
          period: 'Horizon 2030–2035',
          title: 'Mutations & formation',
          phaseLabel: "Après l'IA",
          phaseTone: 'after',
          summary:
            "L'IA transforme les tâches quotidiennes plus vite qu'elle ne supprime les métiers ; besoin de former 250 000 à 480 000 travailleurs par an contre environ 22 000 diplômés numériques actuels.",
          keyPoints: [
            'Les profils qui combinent organisation, rigueur et outils numériques deviennent prioritaires.',
            'Montée en gamme continue dans les centres d’appel, les usines automatisées et la finance.',
            'Défi majeur de formation pour accompagner les jeunes et les salariés tout au long de la carrière.',
          ],
          workerImpact:
            "La clé pour garder ou trouver un bon emploi reste de se former régulièrement et d'allier qualités humaines et outils numériques.",
          beforePoint:
            'Un savoir-faire appris une fois pour toutes suffisait souvent pour toute une carrière.',
          afterPoint:
            'Formation régulière pour enrichir les postes et combiner esprit critique, langues et outils IA.',
        },
      ],
      iloTitle: "Exposition des métiers (Organisation internationale du travail, 2025)",
      chartGuide:
        "Ce graphique montre comment 427 métiers différents sont touchés par l'IA selon l'Organisation internationale du travail (2025). Regardez les barres de haut en bas : plus une barre est rouge ou bleue, plus les tâches quotidiennes sont touchées ou transformées par un logiciel ; plus elle est verte, plus le travail sur le terrain reste protégé.",
      iloBenchmarks: [
        { label: 'Emplois exposés dans le monde', value: '24%' },
        { label: 'Dans les pays arabes', value: '26%' },
        { label: 'En Afrique', value: '19%' },
      ],
      iloBenchmarkNote:
        "Les tâches répétitives de bureau et des centres d'appel sont les plus exposées, tandis que les métiers techniques se transforment.",
      iloExposureLevels: [
        {
          level: 'Niveau 4 · Très fort impact',
          shortLabel: 'Niveau 4 · Très fort',
          occupationsCount: 48,
          percentage: 11.2,
          tone: 'risk',
          examples: "Saisie de bureau, accueil standardisé, centres d'appel simples",
        },
        {
          level: 'Niveau 3 · Métier transformé',
          shortLabel: 'Niveau 3 · Transformé',
          occupationsCount: 109,
          percentage: 25.5,
          tone: 'amber',
          examples: 'Comptabilité, audit, programmation informatique, analyse',
        },
        {
          level: 'Niveau 2 · Impact modéré',
          shortLabel: 'Niveau 2 · Modéré',
          occupationsCount: 134,
          percentage: 31.4,
          tone: 'neutral',
          examples: 'Gestion de projet, encadrement, contrôle qualité',
        },
        {
          level: 'Niveau 1 · Faible impact',
          shortLabel: 'Niveau 1 · Faible',
          occupationsCount: 136,
          percentage: 31.9,
          tone: 'growth',
          examples: "Maintenance d'usines, transport, métiers manuels sur site",
        },
      ],
      chartSeriesLabel: 'Professions CITP-08',
      chartCountSuffix: 'métiers',
      chartOutOfLabel: 'sur 427',
      chartExamplesPrefix: 'Exemples :',
      chartAriaLabel:
        "Graphique montrant comment 427 métiers sont exposés à l'intelligence artificielle selon 4 niveaux d'impact",
    },
    skillsSection: {
      kicker: "02 · Ce que recherchent les employeurs aujourd'hui",
      title: 'Les compétences les plus demandées',
      subtitle:
        "Analyse d'environ 600 offres d'emploi récentes à Casablanca-Settat et au Maroc.",
      chartGuide:
        "Ce graphique indique la part des offres d'emploi qui exigent chaque compétence. Regardez le haut du classement : les qualités humaines et les langues (organisation, rigueur, communication) restent bien plus demandées que les outils informatiques.",
      filterAriaLabel: 'Filtrer les compétences par catégorie',
      filters: [
        { id: 'all', label: 'Tout' },
        { id: 'soft_lang', label: 'Qualités humaines & langues' },
        { id: 'finance_mgmt', label: 'Gestion & finance' },
        { id: 'tech_ai', label: 'Informatique & IA' },
      ],
      displayedCategoryPrefix: 'Catégorie affichée :',
      itemsDisplayedSuffix: "éléments affichés (en % des offres d'emploi)",
      categoryLegend: {
        soft_lang: 'Qualités humaines & langues',
        finance_mgmt: 'Gestion & finance',
        tech_ai: 'Informatique & IA',
      },
      chartSeriesLabel: 'Présence dans les offres (%)',
      chartTooltipPrefix: 'Demandée dans',
      chartAriaLabel:
        "Graphique des qualités et compétences les plus demandées dans les offres d'emploi à Casablanca-Settat",
      items: [
        { name: 'Organisation', percentage: 48.8, categoryId: 'soft_lang', categoryLabel: 'Qualités humaines & langues' },
        { name: 'Rigueur', percentage: 41.8, categoryId: 'soft_lang', categoryLabel: 'Qualités humaines & langues' },
        { name: 'Communication', percentage: 34.8, categoryId: 'soft_lang', categoryLabel: 'Qualités humaines & langues' },
        { name: 'Autonomie', percentage: 21.0, categoryId: 'soft_lang', categoryLabel: 'Qualités humaines & langues' },
        { name: 'Français', percentage: 15.8, categoryId: 'soft_lang', categoryLabel: 'Qualités humaines & langues' },
        { name: 'Anglais', percentage: 12.3, categoryId: 'soft_lang', categoryLabel: 'Qualités humaines & langues' },
        { name: 'Comptabilité', percentage: 9.2, categoryId: 'finance_mgmt', categoryLabel: 'Gestion & finance' },
        { name: 'Audit (vérif. comptes)', percentage: 8.3, categoryId: 'finance_mgmt', categoryLabel: 'Gestion & finance' },
        { name: 'Gestion de projet / Agile', percentage: 4.7, categoryId: 'finance_mgmt', categoryLabel: 'Gestion & finance' },
        { name: 'Logiciel de gestion SAP', percentage: 3.7, categoryId: 'finance_mgmt', categoryLabel: 'Gestion & finance' },
        { name: 'Logiciels d’entreprise (ERP)', percentage: 3.5, categoryId: 'finance_mgmt', categoryLabel: 'Gestion & finance' },
        { name: 'Tableau (graphiques)', percentage: 3.2, categoryId: 'tech_ai', categoryLabel: 'Informatique & IA' },
        { name: 'Cloud Azure (services en ligne)', percentage: 2.3, categoryId: 'tech_ai', categoryLabel: 'Informatique & IA' },
        { name: 'Bases de données (SQL)', percentage: 2.2, categoryId: 'tech_ai', categoryLabel: 'Informatique & IA' },
        { name: 'Python (programmation)', percentage: 2.0, categoryId: 'tech_ai', categoryLabel: 'Informatique & IA' },
        { name: 'Java (programmation)', percentage: 1.7, categoryId: 'tech_ai', categoryLabel: 'Informatique & IA' },
        { name: 'Power BI (tableaux de bord)', percentage: 1.3, categoryId: 'tech_ai', categoryLabel: 'Informatique & IA' },
        {
          name: 'Docker / Kubernetes / Google Cloud',
          percentage: 1.0,
          categoryId: 'tech_ai',
          categoryLabel: 'Informatique & IA',
          note: 'Environ 1,0 % dans les offres analysées',
        },
        {
          name: 'IA & apprentissage profond',
          percentage: 0.7,
          displayPercentage: '< 1%',
          categoryId: 'tech_ai',
          categoryLabel: 'Informatique & IA',
          note: 'Compétences de pointe encore rares (< 1 %), mais en forte progression',
        },
      ],
    },
    sectorsSection: {
      kicker: "03 · Comment chaque domaine d'activité s'adapte",
      title: 'Secteurs clés à Casablanca-Settat',
      items: [
        {
          title: "Centres d'appel et services à distance (CasaNearshore)",
          tag: '19e mondial · 2e en Afrique et Moyen-Orient',
          tone: 'risk',
          image: './assets/aistudio/Centre_d_appels_08be634d.jpg',
          imageAlt: "Plateau de centre d'appel avec conseillers équipés de casques audio",
          points: [
            "Triple défi : arrivée des assistants IA, règles françaises limitant le démarchage téléphonique et retour à l'heure normale (GMT).",
            "Les entreprises montent en gamme vers le conseil client complexe et l'assistance informatique.",
            'Les syndicats demandent une formation de reconversion obligatoire avant tout licenciement.',
          ],
        },
        {
          title: 'Usines et industrie (Casablanca, Nouaceur, Settat)',
          tag: '57,6% de la valeur industrielle du Maroc',
          tone: 'growth',
          image: './assets/aistudio/usine_et_industrie_1e3be117.jpg',
          imageAlt: 'Atelier industriel et lignes de production textile dans la région de Casablanca-Settat',
          points: [
            "L'automatisation réduit progressivement les gestes répétitifs sur les lignes de fabrication.",
            'Les usines recherchent davantage de techniciens en maintenance et en programmation de machines.',
            'La province de Settat affiche 21,5% de chômage, notamment chez les femmes en milieu rural.',
          ],
        },
        {
          title: 'Banques, assurances et bureaux',
          tag: '63,3% de la finance nationale concentrée dans la région',
          tone: 'amber',
          image: './assets/aistudio/Banques__assurances_et_bureaux_27ecc2cb.webp',
          imageAlt: 'Sièges et immeubles de banques marocaines à Casablanca',
          points: [
            'La saisie de factures, le classement et le tri de documents s’automatisent rapidement.',
            'Le travail humain se déplace vers la vérification des chiffres, le contrôle des risques et le conseil client.',
            'La rigueur, la comptabilité et l’audit restent des atouts majeurs dans les offres d’emploi.',
          ],
        },
        {
          title: 'Développeurs, startups et PME',
          tag: '93% à 95% des entreprises sont des petites et moyennes entreprises (PME)',
          tone: 'growth',
          image: './assets/aistudio/Developpeurs_430f4cd9.jpg',
          imageAlt: 'Façade et entrée du Technopark de Casablanca accueillant startups et entreprises numériques',
          points: [
            'Les PME sont freinées par le manque de budget et la rareté des outils IA en arabe ou en darija.',
            "34,5% des développeurs du pays sont dans la région et 78,3% utilisent déjà l'IA chaque jour.",
            "Mais seuls 17,5% jugent leur formation suffisante et environ 40% envisagent de partir à l'étranger.",
          ],
        },
      ],
    },
    simulatorSection: {
      kicker: '04 · Outil pratique · Faites le test selon votre situation',
      title: "Mon profil face à l'IA",
      subtitle:
        "Choisissez votre métier ou votre situation, puis déplacez le curseur selon votre aisance avec les outils numériques pour voir ce qui change et quelles compétences prioriser.",
      copy: {
        step1Label: '1. Choisissez votre situation ou métier',
        radioAriaLabel: 'Sélection du profil professionnel',
        searchPlaceholder: 'Rechercher un métier (ex. banque, usine, RH, dev)...',
        searchAriaLabel: 'Rechercher un métier dans la liste',
        sectorFilterAriaLabel: 'Filtrer les métiers par secteur',
        sectorFilters: [
          { id: 'all', label: 'Tous (18)' },
          { id: 'bpo', label: 'BPO & Centres d’appel' },
          { id: 'finance', label: 'Banque & Droit' },
          { id: 'industry', label: 'Industrie & Port' },
          { id: 'tech', label: 'Tech & Données' },
          { id: 'sme_hr_youth', label: 'PME, RH & Jeunes' },
        ],
        rolesCountSuffix: 'profils affichés',
        emptySearchText: 'Aucun métier ne correspond à votre recherche.',
        resetFilterLabel: 'Réinitialiser le filtre',
        step2Label: "2. Votre aisance avec le numérique et l'IA",
        tierBeginner: 'Débutant',
        tierIntermediate: 'Intermédiaire',
        tierAdvanced: 'Avancé',
        scaleMin: 'Débutant (0)',
        scaleMid: 'Intermédiaire (50)',
        scaleMax: 'Avancé (100)',
        riskExplanation:
          "Cette barre estime dans quelle mesure vos tâches quotidiennes peuvent être modifiées par l'IA : plus vous maîtrisez les outils numériques, plus votre score de risque baisse.",
        exposurePrefix: "Niveau d'exposition :",
        statusHighLabel: 'Risque élevé de changement',
        statusHighSummary:
          'Beaucoup de tâches répétitives de ce métier peuvent déjà être faites par un logiciel. Apprendre de nouveaux outils est très utile dès maintenant.',
        statusMidLabel: 'Métier en transformation',
        statusMidSummary:
          "Votre métier ne disparaît pas, mais il change : vous travaillerez de plus en plus avec des assistants d'IA.",
        statusLowLabel: 'Profil bien protégé',
        statusLowSummary:
          'Votre savoir-faire pratique et votre aisance numérique rendent votre profil difficile à remplacer par un logiciel.',
        beforeLabel: "Avant l'IA",
        afterLabel: "Après l'IA",
        prioritySkillsTitle: '2 compétences pratiques à développer en priorité',
      },
      roles: [
        {
          id: 'support',
          sectorGroup: 'bpo',
          label: 'Service client',
          sectorContext: 'CasaNearshore · ~30% exposition BPO',
          baseExposure: 84,
          beforeAI:
            'Répondre aux appels standards avec des textes préparés, classer les réclamations et faire du démarchage téléphonique.',
          afterAI:
            "Les assistants vocaux et chatbots filtrent les demandes simples : les opérateurs (Concentrix, Intelcia, Majorel, Outsourcia) montent vers le conseil complexe. Le Code du travail (art. 66–68) exige consultation et reclassement avant tout licenciement.",
          foundationalSkills: [
            "Savoir relire, corriger et superviser les réponses d'un assistant IA dans un CRM",
            'Renforcer l’écoute empathique et la résolution de réclamations sensibles',
          ],
          advancedSkills: [
            'Évoluer vers le support spécialisé, la rétention client ou l’assistance technique',
            'Suivre la qualité du service via les tableaux de bord (Power BI ou Tableau)',
          ],
        },
        {
          id: 'translator',
          sectorGroup: 'bpo',
          label: 'Traducteur',
          sectorContext: 'Offshoring · En baisse',
          baseExposure: 86,
          beforeAI:
            'Traduire manuellement des fiches produits, courriels clients et notices standards entre français, anglais et arabe.',
          afterAI:
            "La traduction automatique génère le premier jet en quelques secondes : la valeur humaine réside dans la nuance culturelle, le ton de marque et l'adaptation en darija.",
          foundationalSkills: [
            'Maîtriser la post-édition critique de textes traduits par IA sans perdre en précision',
            'Vérifier les termes juridiques, commerciaux et réglementaires locaux',
          ],
          advancedSkills: [
            'Se spécialiser en localisation multilingue (français, arabe, darija, anglais)',
            'Piloter des lignes éditoriales et la conformité sémantique pour des grands comptes',
          ],
        },
        {
          id: 'kpo_kyc',
          sectorGroup: 'bpo',
          label: 'Conformité & KYC',
          sectorContext: 'CasaNearshore · Montée en gamme',
          baseExposure: 54,
          beforeAI:
            'Vérifier manuellement chaque justificatif d’identité, recouper des dossiers et rédiger les synthèses de litiges.',
          afterAI:
            "L'IA pré-extrait les pièces et détecte les incohérences ; l'analyste arbitre les cas douteux et applique les règles de conformité internationale.",
          foundationalSkills: [
            'Allier rigueur documentaire et maîtrise des procédures de vérification client (KYC)',
            'Contrôler la fiabilité des scores et alertes produits par les logiciels d’analyse',
          ],
          advancedSkills: [
            'Piloter des dossiers de litiges complexes et d’analyse de données clients (KPO)',
            'Automatiser les contrôles qualité avec SQL et des indicateurs de risque',
          ],
        },
        {
          id: 'ito_eso',
          sectorGroup: 'bpo',
          label: 'Support IT',
          sectorContext: 'CasaNearshore / Technopark · 19e mondial',
          baseExposure: 46,
          beforeAI:
            'Traiter manuellement chaque ticket informatique récurrent et rédiger les rapports d’incident pas à pas.',
          afterAI:
            "Les assistants IA résument l'historique des pannes et proposent des correctifs : l'analyste gère l'architecture réseau, les incidents critiques et le conseil client.",
          foundationalSkills: [
            'Structurer le diagnostic d’incidents complexes et la rédaction de procédures fiables',
            'Utiliser l’IA pour accélérer la documentation tout en vérifiant chaque commande technique',
          ],
          advancedSkills: [
            'Monter en compétences sur l’administration cloud (Azure, Google Cloud) et l’automatisation',
            'Coordonner les équipes support et ingénierie en méthodologie Agile',
          ],
        },
        {
          id: 'teller_entry',
          sectorGroup: 'finance',
          label: 'Guichetier bancaire',
          sectorContext: 'Banques & Assurances · 22% exposition',
          baseExposure: 85,
          beforeAI:
            'Effectuer les opérations courantes au guichet, saisir les formulaires papier et archiver les bordereaux.',
          afterAI:
            "La banque mobile, la reconnaissance de documents (OCR) et les chatbots en darija/français absorbent les opérations simples : le poste bascule vers l'accueil-conseil.",
          foundationalSkills: [
            'Développer le conseil client de proximité sur l’épargne, les crédits et les outils digitaux',
            'Vérifier les pièces numérisées et accompagner les clients peu à l’aise avec le mobile',
          ],
          advancedSkills: [
            'Se reconvertir vers le rôle de conseiller clientèle PME ou chargé de conformité',
            'Maîtriser les outils internes CRM et l’analyse de besoins financiers',
          ],
        },
        {
          id: 'comptable',
          sectorGroup: 'finance',
          label: 'Comptable',
          sectorContext: 'Finance & Assurance (63,3% à Casa)',
          baseExposure: 72,
          beforeAI:
            'Saisir les factures, trier les dossiers de sinistres et préparer les rapprochements comptables à la main.',
          afterAI:
            "Chez les banques et assureurs (Wafa, RMA, Saham, AtlantaSanad), l'OCR et les ERP trient les pièces ; le salarié vérifie les écarts et traite les dossiers sensibles.",
          foundationalSkills: [
            'Allier rigueur et organisation avec un logiciel de gestion d’entreprise (SAP ou ERP)',
            'Contrôler les écritures automatisées et repérer les anomalies de facturation ou sinistres',
          ],
          advancedSkills: [
            'Évoluer vers l’audit financier, le contrôle de gestion et l’arbitrage de sinistres complexes',
            'Utiliser SQL ou Power BI pour suivre les marges, provisions et budgets',
          ],
        },
        {
          id: 'legal_junior',
          sectorGroup: 'finance',
          label: 'Juriste',
          sectorContext: 'CFC & Cabinets · Automatisation doc.',
          baseExposure: 66,
          beforeAI:
            'Passer des heures à chercher des articles de loi, résumer des contrats et classer la jurisprudence.',
          afterAI:
            "L'IA résume les textes et compare des clauses en quelques minutes : le juriste se concentre sur la stratégie, l'interprétation du droit marocain et la négociation.",
          foundationalSkills: [
            'Vérifier systématiquement chaque référence juridique générée par l’IA (zéro hallucination)',
            'Maîtriser la rédaction claire de contrats et notes de conformité (Loi 09-08, Loi 65-99)',
          ],
          advancedSkills: [
            'Piloter la conformité des données personnelles et des usages IA en entreprise',
            'Conseiller les directions sur les risques contractuels et la gouvernance',
          ],
        },
        {
          id: 'risk_aml',
          sectorGroup: 'finance',
          label: 'Analyste risques',
          sectorContext: 'Attijariwafa / BCP / CIH / CFC',
          baseExposure: 45,
          beforeAI:
            'Compiler des bilans manuellement pour évaluer un crédit PME ou examiner une par une les alertes de fraude.',
          afterAI:
            "Les modèles de scoring analysent les transactions en temps réel : l'analyste examine les signaux complexes, décide l'octroi de crédit et explique chaque décision.",
          foundationalSkills: [
            'Comprendre les critères de scoring automatisé et repérer les biais sur les dossiers PME',
            'Documenter clairement les décisions de conformité anti-blanchiment (AML)',
          ],
          advancedSkills: [
            'Croiser les données financières via SQL, Python ou Tableau pour affiner les modèles',
            'Superviser la gouvernance et l’auditabilité des algorithmes bancaires',
          ],
        },
        {
          id: 'operator_line',
          sectorGroup: 'industry',
          label: 'Opérateur production',
          sectorContext: '400 000 ouvriers · 14–15% exposition',
          baseExposure: 62,
          beforeAI:
            'Répéter les mêmes gestes d’assemblage ou de contrôle visuel à la main tout au long de la journée.',
          afterAI:
            "L'étude de 41 usines marocaines montre que l'automatisation réduit les tâches répétitives tout en créant des besoins en pilotage qualité et conduite de machines.",
          foundationalSkills: [
            'Apprendre à lire les alertes simples sur les écrans des machines semi-automatisées',
            'Renforcer la rigueur sécurité et le signalement rapide des défauts sur ligne',
          ],
          advancedSkills: [
            'Se former comme conducteur de ligne automatisée ou contrôleur qualité assisté par caméra',
            'Acquérir les bases de la maintenance de premier niveau pour évoluer en atelier',
          ],
        },
        {
          id: 'technicien',
          sectorGroup: 'industry',
          label: 'Technicien maintenance',
          sectorContext: 'Casa / Nouaceur / Settat (57,6%)',
          baseExposure: 35,
          beforeAI:
            'Réparer les machines uniquement après une panne et relever les mesures sur des fiches papier.',
          afterAI:
            "Les capteurs et la maintenance prédictive préviennent des pannes à venir : le technicien diagnostique plus vite et optimise la disponibilité des équipements.",
          foundationalSkills: [
            'Maîtriser la lecture des tableaux de capteurs et des outils de diagnostic numérique',
            'Renforcer l’autonomie et le respect strict des protocoles sécurité et qualité',
          ],
          advancedSkills: [
            'Se former à la programmation d’automates industriels et à la robotique d’atelier',
            'Coordonner les interventions entre production, ingénierie et fournisseurs',
          ],
        },
        {
          id: 'quality_mes',
          sectorGroup: 'industry',
          label: 'Ingénieur qualité',
          sectorContext: 'Équipementiers auto · En forte demande',
          baseExposure: 34,
          beforeAI:
            'Contrôler des échantillons manuellement et consolider les tableaux de rebuts en fin de semaine.',
          afterAI:
            "L'inspection par vision artificielle et les logiciels MES suivent chaque pièce en direct : l'ingénieur règle les seuils, élimine les causes racines et pilote les normes.",
          foundationalSkills: [
            'Analyser les écarts issus des systèmes de vision industrielle et de traçabilité MES',
            'Piloter des chantiers d’amélioration continue avec les chefs d’équipe atelier',
          ],
          advancedSkills: [
            'Connecter les données d’usine (IIoT, SQL, Power BI) aux standards qualité automobiles',
            'Déployer des projets Industrie 4.0 sur les chaînes de fabrication de la région',
          ],
        },
        {
          id: 'logistics_port',
          sectorGroup: 'industry',
          label: 'Logistique',
          sectorContext: 'Port de Casa & Zones industrielles',
          baseExposure: 42,
          beforeAI:
            'Planifier les tournées sur tableur, suivre les conteneurs par téléphone et gérer les imprévus au cas par cas.',
          afterAI:
            "Les outils de prévision optimisent les stocks et itinéraires ; le coordinateur gère les aléas douaniers, les urgences transporteurs et la relation fournisseurs.",
          foundationalSkills: [
            'Utiliser les logiciels ERP/WMS et tableaux de suivi des flux en temps réel',
            'Anticiper les goulots d’étranglement entre usines, entrepôts et port de Casablanca',
          ],
          advancedSkills: [
            'Exploiter la donnée prédictive pour réduire les délais et coûts de chaîne logistique',
            'Coordonner la transition vers une logistique intelligente et décarbonée',
          ],
        },
        {
          id: 'dev',
          sectorGroup: 'tech',
          label: 'Développeur logiciel',
          sectorContext: '34,5% des devs · 78,3% usent l’IA',
          baseExposure: 48,
          beforeAI:
            'Écrire tout le code répétitif à la main, rédiger les tests unitaires et chercher chaque erreur manuellement.',
          afterAI:
            "91,1% des développeurs interrogés utilisent des assistants IA avant Google : la valeur vient de l'architecture, de la sécurité et du contrôle du code généré.",
          foundationalSkills: [
            'Combler l’écart de formation pratique (seuls 17,5% s’estiment bien préparés) en SQL et Python',
            'Vérifier, corriger et tester rigoureusement le code produit par les assistants IA',
          ],
          advancedSkills: [
            'Maîtriser l’architecture logicielle, le cloud (Azure/GCP) et la conteneurisation (Docker)',
            'Concevoir des produits locaux performants intégrant l’arabe, le français et la darija',
          ],
        },
        {
          id: 'data_ai',
          sectorGroup: 'tech',
          label: 'Ingénieur Data / IA',
          sectorContext: 'CFC / Banques / Startups · Très recherché',
          baseExposure: 26,
          beforeAI:
            'Construire des rapports statistiques ponctuels ou entraîner de petits modèles sur des données isolées.',
          afterAI:
            "Forte croissance d'embauche à Casablanca : l'entreprise attend des pipelines fiables en production, des modèles explicables et le déploiement d'agents IA sécurisés.",
          foundationalSkills: [
            'Structurer des bases de données propres (SQL, Python) prêtes pour l’IA d’entreprise',
            'Mesurer la fiabilité, les biais et la performance réelle des modèles déployés',
          ],
          advancedSkills: [
            'Mettre en production des systèmes IA (MLOps, Kubernetes, cloud) conformes à la Loi 09-08',
            'Développer des modèles de langage et de vision adaptés aux secteurs marocains',
          ],
        },
        {
          id: 'cyber_cloud',
          sectorGroup: 'tech',
          label: 'Cybersécurité & Cloud',
          sectorContext: 'Banques / CFC / CasaNearshore · En tension',
          baseExposure: 24,
          beforeAI:
            'Surveiller manuellement les journaux système et appliquer des correctifs après alerte.',
          afterAI:
            "L'usage massif de l'IA multiplie les surfaces d'attaque et les fuites de données : les spécialistes sécurisent le cloud, les API et la gouvernance des accès.",
          foundationalSkills: [
            'Maîtriser la sécurisation des réseaux, des identités et des environnements cloud (Azure/GCP)',
            'Encadrer l’usage sûr des outils IA pour éviter toute fuite de données sensibles',
          ],
          advancedSkills: [
            'Automatiser la détection de menaces et piloter la conformité réglementaire (Loi 09-08)',
            'Concevoir des architectures résilientes pour les banques et opérateurs d’offshoring',
          ],
        },
        {
          id: 'marketing_sme',
          sectorGroup: 'sme_hr_youth',
          label: 'Marketing digital',
          sectorContext: '152 PME Casa-Settat · Moteur croissance',
          baseExposure: 52,
          beforeAI:
            'Rédiger chaque publication sociale, créer des visuels simples et gérer les campagnes publicitaires à la main.',
          afterAI:
            "Dans les 152 PME étudiées, le marketing digital (score 4,7) et le cloud (4,4) dopent la croissance : l'IA accélère les brouillons, le pro pilote la stratégie et la conversion.",
          foundationalSkills: [
            'Utiliser l’IA pour produire plus vite des déclinaisons tout en gardant une voix authentique',
            'Analyser les ventes et retours clients pour cibler le marché local (français et darija)',
          ],
          advancedSkills: [
            'Déployer des outils cloud CRM et l’automatisation marketing adaptée au budget des PME',
            'Mesurer le retour sur investissement via des tableaux de bord (Power BI / Tableau)',
          ],
        },
        {
          id: 'hr_training',
          sectorGroup: 'sme_hr_youth',
          label: 'Ressources humaines',
          sectorContext: 'Entreprises IT, RH & Éducation à Casa',
          baseExposure: 49,
          beforeAI:
            'Trier des centaines de CV un par un et concevoir manuellement tous les supports de formation.',
          afterAI:
            "Les entretiens à Casablanca montrent que l'IA accélère la présélection de CV et la création de modules, mais l'humain reste décisif pour évaluer les profils et accompagner le changement.",
          foundationalSkills: [
            'Encadrer la présélection assistée par IA sans biais et avec contrôle humain (Loi 09-08)',
            'Accompagner les salariés réticents face aux nouveaux outils numériques',
          ],
          advancedSkills: [
            'Construire des parcours de reconversion interne (reskilling) et de montée en compétence',
            'Respecter les obligations du Code du travail (articles 66–68) lors des évolutions de postes',
          ],
        },
        {
          id: 'neet',
          sectorGroup: 'sme_hr_youth',
          label: 'Jeune diplômé',
          sectorContext: '2,94M au Maroc (33,6%)',
          baseExposure: 68,
          beforeAI:
            'Entrer facilement sur le marché grâce aux petits postes de saisie, d’accueil ou de secrétariat.',
          afterAI:
            "Les premiers postes simples se réduisent : il faut enrichir les emplois de débutant avec des compétences pratiques plutôt que les supprimer.",
          foundationalSkills: [
            'Mettre en avant organisation, rigueur et maîtrise du français et de l’anglais (en tête des offres)',
            'Suivre une formation courte pratique mêlant outils IA quotidiens et esprit critique',
          ],
          advancedSkills: [
            'Se spécialiser dans un besoin réel de la région (gestion, données, maintenance ou conseil)',
            'Préparer des réalisations concrètes pour prouver son savoir-faire dès le premier entretien',
          ],
        },
      ],
    },
    recommendationsSection: {
      kicker: '05 · Réponses concrètes pour la région',
      title: 'Solutions, droit du travail & enjeux sociaux',
      items: [
        {
          title: 'Former à grande échelle',
          category: 'Objectif 250 000 – 480 000 / an',
          description:
            "Passer d'environ 22 000 diplômés numériques à 250 000–480 000 personnes formées par an, en combinant outils d'intelligence artificielle, esprit critique et langues (français et arabe).",
        },
        {
          title: 'Protéger les salariés (Droit du travail)',
          category: 'Loi 65-99 & Loi 09-08',
          description:
            "Le Code du travail marocain (Loi 65-99) n'a pas encore de chapitre spécial IA, mais impose des règles strictes avant tout licenciement technologique (Articles 66–68 : justification, consultation des représentants, reclassement). La Loi 09-08 interdit aussi les décisions 100% automatisées sans contrôle humain.",
        },
        {
          title: 'Inclure les jeunes, les femmes et l’informel',
          category: '67,6% d’informel · 33,6% de jeunes inactifs',
          description:
            "67,6% des travailleurs sont dans l'informel (sans protection sociale) et 2,94 millions de jeunes de 15 à 29 ans sont sans emploi ni formation (33,6% au niveau national). Il faut enrichir les premiers emplois au lieu de les supprimer.",
        },
      ],
    },
    sourcesSection: {
      kicker: "06 · D'où viennent ces chiffres ?",
      title: 'Sources & références',
      groups: [
        {
          group: 'Jeux de données régionaux & audit IA',
          items: [
            "demand_today_3ff6fd43.json : 4 191 offres uniques dédupliquées à Casa-Settat (29/08/2025 → 20/12/2026), dont 2 299 avec compétences extraites.",
            "ai_trend_snapshot_beaf275f.json : instantané sur 90 jours de 7 236 apparitions groupées (ville × secteur) et 568 signaux textuels d'IA (229 outillage direct, 339 culture générale).",
            "models_lab_ef1a3b30.json : audit de 55 positifs (39 retenus), régression logistique L2 (5-fold StratifiedGroupKFold, PR-AUC 0,143 vs 0,010) et clustering KMeans k=2.",
            "Base historique skills_frequency.csv (~600 offres et 112 compétences) et indice d'exposition OIT 2025 (427 métiers).",
          ],
        },
        {
          group: 'Institutions marocaines & HCP',
          items: [
            'hcp_provinces_66130ac0.json : taux annuels provinciaux ENE 2017–2025 (9 préfectures/provinces), rapport annuel ENE 2024 et repères EMO 2026 (T1/T3) présentés séparément.',
            'Haut-Commissariat au Plan (HCP) : Recensement général 2024 (RGPH), Comptes régionaux 2024, Maroc en Chiffres 2026 et étude NEET.',
            "Centre régional d'investissement (CRI Casablanca-Settat) — Programme de développement régional (PDR 2022–2027) et CAESD.",
          ],
        },
        {
          group: 'Banque mondiale, droit & limites',
          items: [
            "Banque mondiale — Rapports Morocco's Jobs Landscape et Economic Update (Été 2026) ; State of Dev in Morocco.",
            'Cadre juridique : Code du travail marocain (Loi 65-99, articles 66–68) et protection des données personnelles (Loi 09-08).',
            'Limites : aucune causalité IA-emploi identifiée ; rupture méthodologique entre ENE (2017–2025) et EMO 2026 ; taux d’annonces ≠ adoption réelle.',
          ],
        },
      ],
    },
  },

  en: {
    meta: {
      brand: 'Casa-Settat · Jobs & AI',
      pageTitle: 'AI and Jobs in Casablanca-Settat: Before and After AI',
      heroKicker: 'Verified Regional Data · Casablanca-Settat Region',
      title: 'AI and Jobs in Casablanca-Settat',
      subtitle:
        'Casablanca-Settat (7.69 million residents and 32.3% of national GDP in 2024): how AI is transforming jobs.',
      regionalContext:
        "As Morocco's leading economic region, Casablanca-Settat concentrates most of the country's finance, manufacturing, and digital professions.",
      heroPrimaryCta: 'Explore Before / After',
      heroSecondaryCta: 'Test My AI Profile',
      heroImageAlt: 'Hassan II Mosque on the Atlantic coast in Casablanca at sunset',
      heroCities: 'Casablanca · Mohammedia · Nouaceur · Settat · El Jadida',
      heroWealthBadge: '32.3% of national GDP (2024)',
      footerText: 'AI and Jobs in Casablanca-Settat · Verified regional data',
      backToTop: 'Back to top',
    },
    nav: {
      ariaLabel: 'Primary navigation',
      beforeAfter: 'Before / After',
      skills: 'Skills',
      sectors: 'Sectors',
      solutions: 'Solutions',
      sources: 'Sources',
      profileCta: 'My AI Profile',
    },
    controls: {
      toolbarLabel: 'Regional Observatory · Language & Display',
      langGroupAria: 'Choose language',
      themeDarkLabel: 'Dark mode',
      themeLightLabel: 'Light mode',
      themeToDarkAria: 'Switch to dark mode',
      themeToLightAria: 'Switch to light mode',
    },
    kpis: [
      {
        kicker: 'Exposure · 2030 Horizon',
        value: '1.5 million',
        label: 'Jobs directly exposed by 2030',
        context: 'In Morocco (4.6 million impacted overall)',
        tone: 'risk',
      },
      {
        kicker: 'Strength · Remote Services',
        value: '19th globally',
        label: 'AI-ready offshoring & remote services',
        context: '2nd in Africa and the Middle East',
        tone: 'growth',
      },
      {
        kicker: 'Target · Morocco AI 2030',
        value: '100B MAD',
        label: 'Economic value targeted by Morocco AI 2030',
        context: 'National strategy goal · 50,000 target jobs',
        tone: 'strategy',
      },
      {
        kicker: 'Alert · Regional Unemployment',
        value: '18.8% / 14.6%',
        label: 'Regional unemployment rate (2024 / 2025)',
        context: '2024 Census: 18.8% · 2025 Labor Survey: 14.6% · Settat: 21.5%',
        tone: 'risk',
      },
    ],
    beforeAfter: {
      kicker: '01 · What is concretely changing at work',
      title: 'Before AI vs. After AI',
      subtitleMeta: '4 key periods · 427 occupations studied',
      timelineGuide:
        'Click a period on the timeline (or use Previous / Next) to see how daily tasks and occupations shift from the "Before AI" model to the "After AI" model.',
      timelineAriaLabel: 'Chronological timeline Before and After AI',
      prevLabel: 'Previous',
      nextLabel: 'Next',
      stepPrefix: '',
      ofWord: 'of',
      pointsHeading: 'What happens in practice',
      workerImpactHeading: 'For employees and job seekers',
      comparisonHeading: 'Comparison at this stage',
      beforeLabel: 'Before AI',
      afterLabel: 'With / After AI',
      timelineSteps: [
        {
          id: 'avant-2020',
          stepNumber: 'Step 1',
          period: 'Before 2020',
          title: 'Economic foundations',
          phaseLabel: 'Before AI',
          phaseTone: 'before',
          summary:
            'Strong service-sector growth in Casablanca-Settat (60% of employment in 2019) alongside steady factory modernization (400,000 industrial workers).',
          keyPoints: [
            'Heavy manual file entry across banks, insurance companies, and administrative offices.',
            'In call centers, handling routine calls using prepared scripts.',
            'Hiring based mainly on formal degrees and French fluency; repetitive assembly tasks and reactive repairs in factories.',
          ],
          workerImpact:
            'Workers typically learned one stable trade early in their career and repeated clearly defined tasks.',
          beforePoint:
            'High volume of manual execution roles in offices, call centers, and industrial assembly lines.',
          afterPoint: 'No mainstream generative AI assistants in everyday workplace use yet.',
        },
        {
          id: '2020-2023',
          stepNumber: 'Step 2',
          period: '2020–2023',
          title: 'COVID shock & first AI assistants',
          phaseLabel: 'Shift toward post-AI',
          phaseTone: 'transition',
          summary:
            'Temporary employment dip in 2020 (2.33 million employed), launch of the Regional Development Plan (47.2B MAD for 200,000 jobs), and arrival of AI assistants in late 2022.',
          keyPoints: [
            'The health crisis accelerated business digitization and remote collaboration.',
            'The Regional Development Plan targeted industrial recovery and 200,000 new jobs.',
            'Late 2022: emergence of AI assistants able to draft, summarize, and reply in seconds.',
          ],
          workerImpact:
            'Simple written tasks quickly become automatable as employees and recruiters discover new AI tools.',
          beforePoint: 'Drafting, filing, translation, and basic replies done entirely by hand.',
          afterPoint:
            'Early trials of smart assistants to draft emails, summarize documents, and sort faster.',
        },
        {
          id: '2024-2026',
          stepNumber: 'Step 3',
          period: '2024–2026',
          title: 'AI acceleration & national strategies',
          phaseLabel: 'After AI',
          phaseTone: 'after',
          summary:
            '2024 Census (2.04 million jobs in the region), launch of Morocco Digital 2030 and Morocco AI 2030 (Jazari Institutes, Idarati AI public assistant), and call-center union alerts.',
          keyPoints: [
            'AI assistants handle routine back-office requests and frontline customer queries.',
            'Human staff focus on verifying outputs, complex cases, and personalized advisory.',
            'Unions call for mandatory reskilling programs before any automation-related layoffs.',
          ],
          workerImpact:
            'AI reorganizes daily tasks faster than it eliminates whole professions: oversight and human empathy become central.',
          beforePoint: 'Standardized scripted replies and manual data entry every day.',
          afterPoint:
            'Supervising AI tools, auditing numbers, and delivering higher-value client advisory.',
        },
        {
          id: '2030-2035',
          stepNumber: 'Step 4',
          period: '2030–2035 Horizon',
          title: 'Workforce shifts & reskilling',
          phaseLabel: 'After AI',
          phaseTone: 'after',
          summary:
            'AI reshapes daily tasks faster than it replaces jobs; Morocco needs to train 250,000 to 480,000 workers per year compared to roughly 22,000 digital graduates today.',
          keyPoints: [
            'Profiles combining organization, attention to detail, and digital fluency move to the top.',
            'Continuous upskilling across call centers, automated plants, and financial services.',
            'A major lifelong-training challenge to support youth and mid-career workers.',
          ],
          workerImpact:
            'Keeping or landing a strong job depends on continuous learning and blending human judgment with digital tools.',
          beforePoint: 'Skills learned once at graduation were often enough for an entire career.',
          afterPoint:
            'Ongoing training to enrich roles by combining critical thinking, languages, and AI tools.',
        },
      ],
      iloTitle: 'Occupational Exposure (International Labour Organization, 2025)',
      chartGuide:
        'This chart shows how 427 different occupations are exposed to AI according to the ILO (2025). Read the bars from top to bottom: red and blue bars indicate tasks heavily exposed to or transformed by software, while green bars reflect on-site roles that remain well protected.',
      iloBenchmarks: [
        { label: 'Jobs exposed worldwide', value: '24%' },
        { label: 'In Arab States', value: '26%' },
        { label: 'In Africa', value: '19%' },
      ],
      iloBenchmarkNote:
        'Repetitive office and call-center tasks face the highest exposure, while technical and field roles are adapting.',
      iloExposureLevels: [
        {
          level: 'Level 4 · Very high exposure',
          shortLabel: 'Level 4 · Very high',
          occupationsCount: 48,
          percentage: 11.2,
          tone: 'risk',
          examples: 'Clerical data entry, standardized reception, basic call centers',
        },
        {
          level: 'Level 3 · Transformed role',
          shortLabel: 'Level 3 · Transformed',
          occupationsCount: 109,
          percentage: 25.5,
          tone: 'amber',
          examples: 'Accounting, auditing, software programming, business analysis',
        },
        {
          level: 'Level 2 · Moderate impact',
          shortLabel: 'Level 2 · Moderate',
          occupationsCount: 134,
          percentage: 31.4,
          tone: 'neutral',
          examples: 'Project management, team supervision, quality control',
        },
        {
          level: 'Level 1 · Low impact',
          shortLabel: 'Level 1 · Low',
          occupationsCount: 136,
          percentage: 31.9,
          tone: 'growth',
          examples: 'Factory maintenance, transport, hands-on on-site trades',
        },
      ],
      chartSeriesLabel: 'ISCO-08 Occupations',
      chartCountSuffix: 'roles',
      chartOutOfLabel: 'out of 427',
      chartExamplesPrefix: 'Examples:',
      chartAriaLabel:
        'Chart showing how 427 occupations are exposed to artificial intelligence across 4 impact levels',
    },
    skillsSection: {
      kicker: '02 · What employers are looking for today',
      title: 'Most In-Demand Skills',
      subtitle:
        'Analysis of roughly 600 recent job postings in Casablanca-Settat and across Morocco.',
      chartGuide:
        'This chart shows the share of job postings requiring each skill. At the top of the ranking, human qualities and languages (organization, rigor, communication) remain far more requested than software tools.',
      filterAriaLabel: 'Filter skills by category',
      filters: [
        { id: 'all', label: 'All' },
        { id: 'soft_lang', label: 'Soft skills & languages' },
        { id: 'finance_mgmt', label: 'Management & finance' },
        { id: 'tech_ai', label: 'IT & AI' },
      ],
      displayedCategoryPrefix: 'Displayed category:',
      itemsDisplayedSuffix: 'items shown (% of job postings)',
      categoryLegend: {
        soft_lang: 'Soft skills & languages',
        finance_mgmt: 'Management & finance',
        tech_ai: 'IT & AI',
      },
      chartSeriesLabel: 'Share of job postings (%)',
      chartTooltipPrefix: 'Requested in',
      chartAriaLabel:
        'Chart of the most requested skills in Casablanca-Settat job postings',
      items: [
        { name: 'Organization', percentage: 48.8, categoryId: 'soft_lang', categoryLabel: 'Soft skills & languages' },
        { name: 'Rigor & precision', percentage: 41.8, categoryId: 'soft_lang', categoryLabel: 'Soft skills & languages' },
        { name: 'Communication', percentage: 34.8, categoryId: 'soft_lang', categoryLabel: 'Soft skills & languages' },
        { name: 'Autonomy', percentage: 21.0, categoryId: 'soft_lang', categoryLabel: 'Soft skills & languages' },
        { name: 'French', percentage: 15.8, categoryId: 'soft_lang', categoryLabel: 'Soft skills & languages' },
        { name: 'English', percentage: 12.3, categoryId: 'soft_lang', categoryLabel: 'Soft skills & languages' },
        { name: 'Accounting', percentage: 9.2, categoryId: 'finance_mgmt', categoryLabel: 'Management & finance' },
        { name: 'Audit (financial review)', percentage: 8.3, categoryId: 'finance_mgmt', categoryLabel: 'Management & finance' },
        { name: 'Project management / Agile', percentage: 4.7, categoryId: 'finance_mgmt', categoryLabel: 'Management & finance' },
        { name: 'SAP management software', percentage: 3.7, categoryId: 'finance_mgmt', categoryLabel: 'Management & finance' },
        { name: 'Enterprise systems (ERP)', percentage: 3.5, categoryId: 'finance_mgmt', categoryLabel: 'Management & finance' },
        { name: 'Tableau (visualization)', percentage: 3.2, categoryId: 'tech_ai', categoryLabel: 'IT & AI' },
        { name: 'Azure Cloud services', percentage: 2.3, categoryId: 'tech_ai', categoryLabel: 'IT & AI' },
        { name: 'Databases (SQL)', percentage: 2.2, categoryId: 'tech_ai', categoryLabel: 'IT & AI' },
        { name: 'Python programming', percentage: 2.0, categoryId: 'tech_ai', categoryLabel: 'IT & AI' },
        { name: 'Java programming', percentage: 1.7, categoryId: 'tech_ai', categoryLabel: 'IT & AI' },
        { name: 'Power BI dashboards', percentage: 1.3, categoryId: 'tech_ai', categoryLabel: 'IT & AI' },
        {
          name: 'Docker / Kubernetes / Google Cloud',
          percentage: 1.0,
          categoryId: 'tech_ai',
          categoryLabel: 'IT & AI',
          note: 'Around 1.0% across analyzed postings',
        },
        {
          name: 'AI & deep learning',
          percentage: 0.7,
          displayPercentage: '< 1%',
          categoryId: 'tech_ai',
          categoryLabel: 'IT & AI',
          note: 'Specialized skills still rare (< 1%) but growing fast',
        },
      ],
    },
    sectorsSection: {
      kicker: '03 · How each key industry is adapting',
      title: 'Key Sectors in Casablanca-Settat',
      items: [
        {
          title: 'Call Centers & Remote Services (CasaNearshore)',
          tag: '19th globally · 2nd in Africa & MENA',
          tone: 'risk',
          image: './assets/aistudio/Centre_d_appels_08be634d.jpg',
          imageAlt: 'Call center floor with customer support agents wearing headsets',
          points: [
            'Triple challenge: AI assistants, French restrictions on cold calling, and return to standard GMT time.',
            'Companies are moving upmarket toward complex customer advisory and IT support.',
            'Unions are demanding mandatory reskilling programs before any workforce reductions.',
          ],
        },
        {
          title: 'Factories & Industry (Casablanca, Nouaceur, Settat)',
          tag: "57.6% of Morocco's industrial output",
          tone: 'growth',
          image: './assets/aistudio/usine_et_industrie_1e3be117.jpg',
          imageAlt: 'Industrial textile workshop and production lines in Casablanca-Settat',
          points: [
            'Automation is gradually reducing repetitive manual motions on production lines.',
            'Factories are hiring more maintenance technicians and machine programming specialists.',
            'Settat province records 21.5% unemployment, especially among rural women.',
          ],
        },
        {
          title: 'Banks, Insurance & Corporate Offices',
          tag: '63.3% of national finance concentrated in the region',
          tone: 'amber',
          image: './assets/aistudio/Banques__assurances_et_bureaux_27ecc2cb.webp',
          imageAlt: 'Major Moroccan bank headquarters and financial buildings in Casablanca',
          points: [
            'Invoice entry, filing, and document sorting are being automated rapidly.',
            'Human work is shifting toward figure verification, risk control, and client advisory.',
            'Rigor, accounting, and auditing remain standout requirements in job offers.',
          ],
        },
        {
          title: 'Developers, Startups & SMEs',
          tag: '93% to 95% of businesses are small & medium enterprises',
          tone: 'growth',
          image: './assets/aistudio/Developpeurs_430f4cd9.jpg',
          imageAlt: 'Casablanca Technopark entrance and facade for startups and tech firms',
          points: [
            'SMEs are held back by tight budgets and limited AI tools tailored to Arabic or Darija.',
            '34.5% of Moroccan developers are based in the region and 78.3% already use AI daily.',
            'Yet only 17.5% consider their training sufficient and about 40% consider working abroad.',
          ],
        },
      ],
    },
    simulatorSection: {
      kicker: '04 · Practical Tool · Test your own situation',
      title: 'My Profile Facing AI',
      subtitle:
        'Select your profession or current situation, then adjust the slider to match your digital comfort level to see what changes and which skills to prioritize.',
      copy: {
        step1Label: '1. Choose your situation or profession',
        radioAriaLabel: 'Select professional profile',
        searchPlaceholder: 'Search a job role (e.g. bank, factory, HR, dev)...',
        searchAriaLabel: 'Search job roles in the list',
        sectorFilterAriaLabel: 'Filter job roles by sector',
        sectorFilters: [
          { id: 'all', label: 'All (18)' },
          { id: 'bpo', label: 'BPO & Call Centers' },
          { id: 'finance', label: 'Banking & Legal' },
          { id: 'industry', label: 'Industry & Port' },
          { id: 'tech', label: 'Tech & Data' },
          { id: 'sme_hr_youth', label: 'SMEs, HR & Youth' },
        ],
        rolesCountSuffix: 'roles shown',
        emptySearchText: 'No job profile matches your search.',
        resetFilterLabel: 'Reset filter',
        step2Label: '2. Your comfort with digital & AI tools',
        tierBeginner: 'Beginner',
        tierIntermediate: 'Intermediate',
        tierAdvanced: 'Advanced',
        scaleMin: 'Beginner (0)',
        scaleMid: 'Intermediate (50)',
        scaleMax: 'Advanced (100)',
        riskExplanation:
          'This meter estimates how much of your daily routine could be reshaped by AI: the stronger your digital fluency, the lower your exposure score.',
        exposurePrefix: 'Exposure level:',
        statusHighLabel: 'High transformation risk',
        statusHighSummary:
          'Many repetitive tasks in this role can already be handled by software. Learning new digital tools right now makes a major difference.',
        statusMidLabel: 'Role in transformation',
        statusMidSummary:
          'Your profession is not disappearing, but it is evolving: you will increasingly collaborate alongside AI assistants.',
        statusLowLabel: 'Well-protected profile',
        statusLowSummary:
          'Your hands-on expertise and digital fluency make your profile hard for software to replace.',
        beforeLabel: 'Before AI',
        afterLabel: 'After AI',
        prioritySkillsTitle: '2 practical skills to build first',
      },
      roles: [
        {
          id: 'support',
          sectorGroup: 'bpo',
          label: 'Customer Support',
          sectorContext: 'CasaNearshore · ~30% BPO exposure',
          baseExposure: 84,
          beforeAI:
            'Answering standard calls using prepared scripts, classifying complaints, and handling outbound telemarketing.',
          afterAI:
            'Voice bots and deflection tools handle Level-1 tickets while major BPO hubs (Concentrix, Intelcia, Majorel, Outsourcia) shift toward complex advisory. Under the Labor Code (Art. 66–68), employers must prove job elimination and examine reassignment before layoffs.',
          foundationalSkills: [
            'Reviewing, correcting, and supervising AI-generated replies inside CRM software',
            'Strengthening calm, empathetic listening for sensitive customer escalations',
          ],
          advancedSkills: [
            'Transitioning into specialized customer retention, KPO advisory, or technical support',
            'Tracking service quality metrics via analytics dashboards (Power BI or Tableau)',
          ],
        },
        {
          id: 'translator',
          sectorGroup: 'bpo',
          label: 'Translator',
          sectorContext: 'Offshoring · Declining demand',
          baseExposure: 86,
          beforeAI:
            'Manually translating product sheets, customer emails, and standard manuals across French, English, and Arabic.',
          afterAI:
            'Machine translation produces first drafts in seconds: human value shifts to cultural nuance, brand tone, and localized Darija adaptation.',
          foundationalSkills: [
            'Mastering critical post-editing of AI translations without sacrificing accuracy',
            'Verifying legal, commercial, and regulatory terminology for Moroccan clients',
          ],
          advancedSkills: [
            'Specializing in multilingual localization (French, Arabic, Darija, English)',
            'Managing editorial quality assurance and compliance for enterprise accounts',
          ],
        },
        {
          id: 'kpo_kyc',
          sectorGroup: 'bpo',
          label: 'Compliance & KYC',
          sectorContext: 'CasaNearshore · Upmarket pivot',
          baseExposure: 54,
          beforeAI:
            'Manually checking identity documents, cross-referencing files, and writing dispute case summaries.',
          afterAI:
            'AI pre-extracts document fields and flags mismatches; specialists adjudicate edge cases and enforce international compliance standards.',
          foundationalSkills: [
            'Combining documentary rigor with Know Your Customer (KYC) verification procedures',
            'Auditing automated risk flags and document extraction outputs',
          ],
          advancedSkills: [
            'Managing complex dispute resolution and Knowledge Process Outsourcing (KPO) workflows',
            'Using SQL and quality metrics to streamline compliance operations',
          ],
        },
        {
          id: 'ito_eso',
          sectorGroup: 'bpo',
          label: 'IT Support',
          sectorContext: 'CasaNearshore / Technopark · 19th globally',
          baseExposure: 46,
          beforeAI:
            'Manually triaging recurring IT tickets and writing step-by-step incident reports from scratch.',
          afterAI:
            'AI assistants summarize ticket history and suggest fixes; analysts focus on network architecture, critical incidents, and client consulting.',
          foundationalSkills: [
            'Structuring root-cause diagnostics for complex technical incidents',
            'Using AI to speed up documentation while validating every technical command',
          ],
          advancedSkills: [
            'Upskilling in cloud administration (Azure, Google Cloud) and workflow automation',
            'Coordinating support and engineering teams using Agile practices',
          ],
        },
        {
          id: 'teller_entry',
          sectorGroup: 'finance',
          label: 'Bank Teller',
          sectorContext: 'Banks & Insurance · 22% exposure',
          baseExposure: 85,
          beforeAI:
            'Processing routine counter transactions, keying paper forms, and filing physical slips.',
          afterAI:
            'Mobile banking, OCR scanning, and Darija/French chatbots absorb routine tasks: the role shifts toward personalized branch advisory.',
          foundationalSkills: [
            'Building advisory skills for savings, SME credit products, and digital onboarding',
            'Verifying digitized records and assisting customers adopting mobile banking',
          ],
          advancedSkills: [
            'Transitioning into SME client relationship management or compliance support',
            'Mastering CRM platforms and financial needs assessment tools',
          ],
        },
        {
          id: 'comptable',
          sectorGroup: 'finance',
          label: 'Accountant',
          sectorContext: 'Finance & Insurance (63.3% in Casa)',
          baseExposure: 72,
          beforeAI:
            'Entering invoices, sorting claim folders, and preparing accounting reconciliations by hand.',
          afterAI:
            'Across major banks and insurers (Wafa, RMA, Saham, AtlantaSanad), OCR and ERP tools triage files while staff audit discrepancies and handle sensitive claims.',
          foundationalSkills: [
            'Combining rigor and organization with enterprise ERP systems (SAP or equivalent)',
            'Auditing automated journal entries and spotting billing or claims anomalies',
          ],
          advancedSkills: [
            'Growing into financial auditing, management control, and complex claims adjudication',
            'Using SQL or Power BI to track margins, reserves, and budgets',
          ],
        },
        {
          id: 'legal_junior',
          sectorGroup: 'finance',
          label: 'Legal Analyst',
          sectorContext: 'CFC & Law Firms · Doc automation',
          baseExposure: 66,
          beforeAI:
            'Spending hours searching statutory texts, summarizing contracts, and indexing case law.',
          afterAI:
            'AI summarizes statutes and compares contract clauses in minutes; legal staff focus on Moroccan legal interpretation, strategy, and negotiation.',
          foundationalSkills: [
            'Verifying every legal citation generated by AI against official Moroccan texts',
            'Drafting clear contracts and compliance memos (Law 09-08, Law 65-99)',
          ],
          advancedSkills: [
            'Leading personal data protection and enterprise AI governance compliance',
            'Advising executives on contractual risk and regulatory strategy',
          ],
        },
        {
          id: 'risk_aml',
          sectorGroup: 'finance',
          label: 'Risk Analyst',
          sectorContext: 'Attijariwafa / BCP / CIH / CFC',
          baseExposure: 45,
          beforeAI:
            'Manually compiling financial statements for SME loans or reviewing fraud alerts one by one.',
          afterAI:
            'Scoring models monitor transactions in real time; analysts investigate complex alerts, approve SME credit, and document explainable decisions.',
          foundationalSkills: [
            'Understanding automated credit scoring criteria and spotting gaps in SME files',
            'Documenting anti-money laundering (AML) investigations with clarity',
          ],
          advancedSkills: [
            'Combining financial data via SQL, Python, or Tableau to refine risk models',
            'Overseeing governance and auditability of banking AI models',
          ],
        },
        {
          id: 'operator_line',
          sectorGroup: 'industry',
          label: 'Production Operator',
          sectorContext: '400,000 workers · 14–15% exposure',
          baseExposure: 62,
          beforeAI:
            'Repeating identical manual assembly or visual inspection motions throughout each shift.',
          afterAI:
            'A study of 41 Moroccan manufacturing firms shows automation reduces repetitive motions while creating roles in quality monitoring and machine operation.',
          foundationalSkills: [
            'Reading digital alerts and basic metrics on semi-automated equipment panels',
            'Strengthening safety discipline and early defect reporting on production lines',
          ],
          advancedSkills: [
            'Training as an automated line operator or vision-assisted quality inspector',
            'Learning first-level maintenance basics to advance inside the plant',
          ],
        },
        {
          id: 'technicien',
          sectorGroup: 'industry',
          label: 'Maintenance Technician',
          sectorContext: 'Casa / Nouaceur / Settat (57.6%)',
          baseExposure: 35,
          beforeAI:
            'Repairing equipment only after breakdowns and logging machine readings on paper sheets.',
          afterAI:
            'IoT sensors and predictive maintenance flag wear early: technicians diagnose faster and maximize uptime across Casablanca-Settat factories.',
          foundationalSkills: [
            'Reading sensor dashboards and digital diagnostic tablets on the shop floor',
            'Maintaining high autonomy and strict safety and quality standards',
          ],
          advancedSkills: [
            'Training in industrial PLC programming and robotics calibration',
            'Coordinating interventions across production, quality, and engineering teams',
          ],
        },
        {
          id: 'quality_mes',
          sectorGroup: 'industry',
          label: 'Quality Engineer',
          sectorContext: 'Automotive Suppliers · High demand',
          baseExposure: 34,
          beforeAI:
            'Inspecting sample batches manually and compiling defect spreadsheets at week end.',
          afterAI:
            'Vision-based inspection and MES software track parts live: engineers tune thresholds, eliminate root causes, and enforce automotive standards.',
          foundationalSkills: [
            'Analyzing variances from industrial vision systems and MES traceability tools',
            'Leading continuous improvement workshops with line supervisors',
          ],
          advancedSkills: [
            'Connecting plant telemetry (IIoT, SQL, Power BI) to automotive quality standards',
            'Deploying Industry 4.0 systems across regional manufacturing plants',
          ],
        },
        {
          id: 'logistics_port',
          sectorGroup: 'industry',
          label: 'Logistics Coordinator',
          sectorContext: 'Casablanca Port & Industrial Zones',
          baseExposure: 42,
          beforeAI:
            'Scheduling routes on spreadsheets, tracking containers by phone, and handling delays reactively.',
          afterAI:
            'Predictive tools optimize inventory and routing; coordinators manage customs exceptions, carrier urgency, and supplier coordination.',
          foundationalSkills: [
            'Using ERP/WMS logistics platforms and live shipment tracking dashboards',
            'Anticipating bottlenecks between factories, warehouses, and Casablanca port',
          ],
          advancedSkills: [
            'Leveraging predictive analytics to cut lead times and logistics costs',
            'Coordinating smart-port and lower-emission supply chain operations',
          ],
        },
        {
          id: 'dev',
          sectorGroup: 'tech',
          label: 'Software Developer',
          sectorContext: '34.5% of devs · 78.3% daily AI use',
          baseExposure: 48,
          beforeAI:
            'Writing boilerplate code manually, authoring routine unit tests, and debugging every issue alone.',
          afterAI:
            '91.1% of surveyed Moroccan devs use AI assistants ahead of Google: value comes from system architecture, security, and reviewing generated code.',
          foundationalSkills: [
            'Bridging practical training gaps (only 17.5% feel well prepared) in SQL and Python',
            'Rigorous testing, debugging, and verification of AI-suggested code',
          ],
          advancedSkills: [
            'Mastering cloud architecture (Azure/GCP), security, and containers (Docker)',
            'Building local products supporting Arabic, French, and Darija workflows',
          ],
        },
        {
          id: 'data_ai',
          sectorGroup: 'tech',
          label: 'Data / AI Engineer',
          sectorContext: 'CFC / Banks / Startups · High growth',
          baseExposure: 26,
          beforeAI:
            'Producing ad-hoc statistical reports or training isolated experimental models.',
          afterAI:
            'Strong hiring growth in Casablanca: enterprises need reliable production pipelines, explainable scoring models, and secure AI agents.',
          foundationalSkills: [
            'Building clean, governed data pipelines (SQL, Python) ready for enterprise AI',
            'Measuring model accuracy, bias, and real-world reliability in production',
          ],
          advancedSkills: [
            'Deploying production AI systems (MLOps, Kubernetes, cloud) compliant with Law 09-08',
            'Designing NLP and computer-vision models tailored to Moroccan industries',
          ],
        },
        {
          id: 'cyber_cloud',
          sectorGroup: 'tech',
          label: 'Cybersecurity & Cloud',
          sectorContext: 'Banks / CFC / CasaNearshore · Scarce talent',
          baseExposure: 24,
          beforeAI:
            'Reviewing system logs manually and patching vulnerabilities after alerts occur.',
          afterAI:
            'Wider AI adoption expands attack surfaces and data-leak risks: specialists secure cloud infrastructure, APIs, and enterprise access controls.',
          foundationalSkills: [
            'Securing networks, identities, and cloud environments (Azure/GCP)',
            'Establishing safe AI usage guardrails to prevent sensitive data leaks',
          ],
          advancedSkills: [
            'Automating threat detection and ensuring Law 09-08 compliance',
            'Designing resilient architectures for banks and offshoring centers',
          ],
        },
        {
          id: 'marketing_sme',
          sectorGroup: 'sme_hr_youth',
          label: 'Digital Marketing',
          sectorContext: '152 Casa-Settat SMEs · Growth driver',
          baseExposure: 52,
          beforeAI:
            'Drafting every social post, designing basic visuals, and managing ad campaigns manually.',
          afterAI:
            'Across 152 studied regional SMEs, digital marketing (mean 4.7) and cloud tools (4.4) drive growth: AI speeds up drafts while pros steer strategy and conversion.',
          foundationalSkills: [
            'Using AI to scale campaign variants while keeping an authentic local brand voice',
            'Analyzing sales and engagement data across French and Darija audiences',
          ],
          advancedSkills: [
            'Deploying cloud CRM and budget-friendly marketing automation for SMEs',
            'Measuring ROI through analytics dashboards (Power BI / Tableau)',
          ],
        },
        {
          id: 'hr_training',
          sectorGroup: 'sme_hr_youth',
          label: 'HR & Training',
          sectorContext: 'Casablanca IT, HR & EdTech firms',
          baseExposure: 49,
          beforeAI:
            'Screening hundreds of CVs one by one and building all training materials manually.',
          afterAI:
            'Interviews with Casablanca employers show AI saves major time in CV pre-selection and training design, while humans lead change management and final hiring.',
          foundationalSkills: [
            'Supervising AI-assisted CV screening without bias and with human review (Law 09-08)',
            'Supporting employees who feel hesitant toward new digital tools',
          ],
          advancedSkills: [
            'Designing internal reskilling and upskilling pathways across departments',
            'Aligning workforce transitions with Moroccan Labor Code protections (Art. 66–68)',
          ],
        },
        {
          id: 'neet',
          sectorGroup: 'sme_hr_youth',
          label: 'Young Graduate',
          sectorContext: '2.94M in Morocco (33.6%)',
          baseExposure: 68,
          beforeAI:
            'Entering the job market easily through basic data-entry, reception, or clerical roles.',
          afterAI:
            'Entry-level routine roles are shrinking: junior jobs must be enriched with practical skills rather than cut.',
          foundationalSkills: [
            'Highlighting organization, rigor, and French/English fluency (top employer requests)',
            'Completing short hands-on training combining daily AI tools with critical thinking',
          ],
          advancedSkills: [
            'Specializing in a real regional need (management, data, maintenance, or advisory)',
            'Building concrete portfolio projects to prove practical know-how at first interview',
          ],
        },
      ],
    },
    recommendationsSection: {
      kicker: '05 · Concrete responses for the region',
      title: 'Solutions, Labor Law & Social Priorities',
      items: [
        {
          title: 'Train at Large Scale',
          category: 'Goal: 250,000 – 480,000 / year',
          description:
            'Scale from roughly 22,000 digital graduates to 250,000–480,000 people trained annually, combining AI tools, critical thinking, and languages (French and Arabic).',
        },
        {
          title: 'Protect Workers (Labor Law)',
          category: 'Law 65-99 & Law 09-08',
          description:
            'Moroccan Labor Code (Law 65-99) does not yet have an AI chapter, but enforces strict rules before any technological layoff (Articles 66–68: justification, worker consultation, redeployment). Law 09-08 also bars 100% automated decisions without human review.',
        },
        {
          title: 'Include Youth, Women & Informal Workers',
          category: '67.6% informal · 33.6% inactive youth',
          description:
            '67.6% of workers are in the informal sector (without social protection) and 2.94 million youth aged 15–29 are not in employment, education, or training (33.6% nationally). Entry-level jobs must be upgraded rather than eliminated.',
        },
      ],
    },
    sourcesSection: {
      kicker: '06 · Where do these figures come from?',
      title: 'Sources & References',
      groups: [
        {
          group: 'Regional Job Datasets & AI Audit',
          items: [
            'demand_today_3ff6fd43.json: 4,191 deduplicated Casa-Settat job postings (2025-08-29 → 2026-12-20), including 2,299 skill-tagged postings.',
            'ai_trend_snapshot_beaf275f.json: 90-day snapshot of 7,236 grouped city × sector appearances and 568 AI wording signals (229 direct tooling, 339 general literacy).',
            'models_lab_ef1a3b30.json: label audit of 55 positives (39 retained), L2 logistic regression (5-fold StratifiedGroupKFold, PR-AUC 0.143 vs 0.010), and KMeans k=2 clustering.',
            'Legacy baseline skills_frequency.csv (~600 postings, 112 skills) and ILO 2025 AI Exposure Index (427 occupations).',
          ],
        },
        {
          group: 'Moroccan Institutions & HCP',
          items: [
            'hcp_provinces_66130ac0.json: annual ENE provincial rates 2017–2025 (all 9 prefectures/provinces), ENE 2024 annual report, and separate EMO 2026 (Q1/Q3) comparators.',
            'High Commission for Planning (HCP): 2024 General Census (RGPH), 2024 Regional Accounts, Morocco in Figures 2026, and youth NEET study.',
            'Regional Investment Center (CRI Casablanca-Settat) — Regional Development Program (PDR 2022–2027) and CAESD.',
          ],
        },
        {
          group: 'World Bank, Law & Limitations',
          items: [
            "World Bank — Morocco's Jobs Landscape and Economic Update (Summer 2026); State of Dev in Morocco survey.",
            'Legal framework: Moroccan Labor Code (Law 65-99, Articles 66–68) and Personal Data Protection (Law 09-08).',
            'Limitations: no causal AI-employment effect identified; ENE (2017–2025) vs EMO 2026 methodological break; ad wording does not prove workplace adoption.',
          ],
        },
      ],
    },
  },

  ar: {
    meta: {
      brand: 'الدار البيضاء-سطات · الشغل والذكاء الاصطناعي',
      pageTitle: 'الذكاء الاصطناعي والشغل بجهة الدار البيضاء-سطات: قبل وبعد الذكاء الاصطناعي',
      heroKicker: 'معطيات جهوية موثقة · جهة الدار البيضاء-سطات',
      title: 'الذكاء الاصطناعي والشغل بجهة الدار البيضاء-سطات',
      subtitle:
        'جهة الدار البيضاء-سطات (7,69 مليون نسمة و32,3% من الثروة الوطنية سنة 2024): كيف يغيّر الذكاء الاصطناعي مناصب الشغل.',
      regionalContext:
        'تُعد جهة الدار البيضاء-سطات القطب الاقتصادي الأول بالمغرب، حيث تتركز فيها أغلب أنشطة المالية والصناعة والمهن الرقمية.',
      heroPrimaryCta: 'استكشاف قبل / بعد',
      heroSecondaryCta: 'اختبر ملفي المهني',
      heroImageAlt: 'مسجد الحسن الثاني على المحيط الأطلسي بالدار البيضاء عند غروب الشمس',
      heroCities: 'الدار البيضاء · المحمدية · النواصر · سطات · الجديدة',
      heroWealthBadge: '32,3% من الثروة الوطنية (2024)',
      footerText: 'الذكاء الاصطناعي والشغل بجهة الدار البيضاء-سطات · معطيات جهوية موثقة',
      backToTop: 'العودة إلى الأعلى',
    },
    nav: {
      ariaLabel: 'التنقل الرئيسي',
      beforeAfter: 'قبل / بعد',
      skills: 'المهارات',
      sectors: 'القطاعات',
      solutions: 'الحلول',
      sources: 'المصادر',
      profileCta: 'ملفي المهني',
    },
    controls: {
      toolbarLabel: 'المرصد الجهوي · اللغة والمظهر',
      langGroupAria: 'اختيار اللغة',
      themeDarkLabel: 'الوضع الداكن',
      themeLightLabel: 'الوضع الفاتح',
      themeToDarkAria: 'تفعيل الوضع الداكن',
      themeToLightAria: 'تفعيل الوضع الفاتح',
    },
    kpis: [
      {
        kicker: 'درجة التعرض · أفق 2030',
        value: '1,5 مليون',
        label: 'منصب شغل معرّض مباشرة في أفق 2030',
        context: 'بالمغرب (4,6 مليون منصب متأثر إجمالاً)',
        tone: 'risk',
      },
      {
        kicker: 'نقطة قوة · الخدمات عن بُعد',
        value: 'المركز 19 عالمياً',
        label: 'الخدمات عن بُعد الجاهزة للذكاء الاصطناعي',
        context: 'المرتبة 2 في إفريقيا والشرق الأوسط',
        tone: 'growth',
      },
      {
        kicker: 'هدف · المغرب ذكاء اصطناعي 2030',
        value: '100 مليار درهم',
        label: 'القيمة المضافة المستهدفة في أفق 2030',
        context: 'هدف الاستراتيجية الوطنية · 50 000 منصب شغل مستهدف',
        tone: 'strategy',
      },
      {
        kicker: 'تنبيه · البطالة الجهوية',
        value: '18,8% / 14,6%',
        label: 'معدل البطالة بالجهة (2024 / 2025)',
        context: 'إحصاء 2024: 18,8% · بحث التشغيل 2025: 14,6% · سطات: 21,5%',
        tone: 'risk',
      },
    ],
    beforeAfter: {
      kicker: '01 · ما الذي يتغير عملياً في مكان العمل',
      title: 'قبل الذكاء الاصطناعي مقابل بعده',
      subtitleMeta: '4 مراحل رئيسية · دراسة 427 مهنة',
      timelineGuide:
        'انقر على إحدى الفترات في الخط الزمني (أو استخدم السابق / التالي) لمتابعة كيف تتحول المهام والمهن من مرحلة «قبل الذكاء الاصطناعي» إلى مرحلة «ما بعد الذكاء الاصطناعي».',
      timelineAriaLabel: 'الخط الزمني قبل وبعد الذكاء الاصطناعي',
      prevLabel: 'السابق',
      nextLabel: 'التالي',
      stepPrefix: '',
      ofWord: 'من',
      pointsHeading: 'ما يحدث على أرض الواقع',
      workerImpactHeading: 'بالنسبة للأجراء والباحثين عن عمل',
      comparisonHeading: 'مقارنة في هذه المرحلة',
      beforeLabel: 'قبل الذكاء الاصطناعي',
      afterLabel: 'مع / بعد الذكاء الاصطناعي',
      timelineSteps: [
        {
          id: 'avant-2020',
          stepNumber: 'المرحلة 1',
          period: 'قبل 2020',
          title: 'الأسس الاقتصادية',
          phaseLabel: 'قبل الذكاء الاصطناعي',
          phaseTone: 'before',
          summary:
            'نمو قوي لقطاع الخدمات بجهة الدار البيضاء-سطات (60% من الشغل سنة 2019) وتحديث تدريجي للمصانع (400 000 عامل).',
          keyPoints: [
            'اعتماد كبير على الإدخال اليدوي للملفات في الأبناك وشركات التأمين والمكاتب.',
            'في مراكز النداء، معالجة المكالمات البسيطة اعتماداً على نصوص وإجابات جاهزة.',
            'توظيف يرتكز أساساً على الشهادة الدراسية وإتقان الفرنسية؛ ومهام متكررة في المصانع مع إصلاح الأعطال بعد وقوعها.',
          ],
          workerImpact:
            'كان الأجير يتعلم مهنة مستقرة في بداية مساره ثم يكرر مهاماً واضحة ومحددة.',
          beforePoint: 'حجم كبير من مناصب التنفيذ اليدوي في المكاتب ومراكز النداء وسلاسل الإنتاج.',
          afterPoint: 'لم تكن مساعدات الذكاء الاصطناعي التوليدي مستعملة بعد في العمل اليومي.',
        },
        {
          id: '2020-2023',
          stepNumber: 'المرحلة 2',
          period: '2020–2023',
          title: 'صدمة كوفيد وأولى أدوات الذكاء الاصطناعي',
          phaseLabel: 'الانتقال نحو ما بعد الذكاء الاصطناعي',
          phaseTone: 'transition',
          summary:
            'تراجع مؤقت للشغل سنة 2020 (2,33 مليون نشيط مشتغل)، وإطلاق برنامج التنمية الجهوية (47,2 مليار درهم لخلق 200 000 منصب) ثم ظهور المساعدات الذكية نهاية 2022.',
          keyPoints: [
            'سرّعت الأزمة الصحية رقمنة المقاولات وانتشار العمل عن بُعد.',
            'استهدف برنامج التنمية الجهوية إنعاش الصناعة وخلق 200 000 منصب شغل.',
            'نهاية 2022: ظهور أدوات ذكاء اصطناعي قادرة على الصياغة والتلخيص والرد في ثوانٍ.',
          ],
          workerImpact:
            'أصبحت المهام الكتابية البسيطة سريعة الأتمتة، وبدأ الأجراء والمشغلون يتعرفون على هذه الأدوات.',
          beforePoint: 'الصياغة والترتيب والترجمة والردود البسيطة كانت تُنجز بالكامل يدوياً.',
          afterPoint: 'أولى التجارب لاستعمال المساعدات الذكية في تحرير الرسائل وتلخيص الوثائق وفرزها.',
        },
        {
          id: '2024-2026',
          stepNumber: 'المرحلة 3',
          period: '2024–2026',
          title: 'تسارع الذكاء الاصطناعي والاستراتيجيات الوطنية',
          phaseLabel: 'بعد الذكاء الاصطناعي',
          phaseTone: 'after',
          summary:
            'إحصاء 2024 (2,04 مليون منصب شغل بالجهة)، إطلاق المغرب الرقمي 2030 والمغرب ذكاء اصطناعي 2030 (معاهد الجزري والمساعد العمومي إدارتي AI)، وتنبيهات نقابات مراكز النداء.',
          keyPoints: [
            'تتولى المساعدات الذكية معالجة الطلبات الإدارية وخدمة الزبناء البسيطة.',
            'يركز العنصر البشري على التحقق من النتائج ومعالجة الحالات الدقيقة والاستشارة المخصصة.',
            'تطالب النقابات بتكوين إلزامي لإعادة التأهيل قبل أي تسريح مرتبط بالأتمتة.',
          ],
          workerImpact:
            'يعيد الذكاء الاصطناعي تنظيم المهام اليومية أسرع مما يلغي المهن: يصبح التدقيق والتواصل الإنساني أساسيين.',
          beforePoint: 'ردود نمطية جاهزة وإدخال يدوي للمعطيات بشكل يومي.',
          afterPoint: 'الإشراف على أدوات الذكاء الاصطناعي ومراجعة الأرقام ومواكبة الزبناء بقيمة مضافة أعلى.',
        },
        {
          id: '2030-2035',
          stepNumber: 'المرحلة 4',
          period: 'أفق 2030–2035',
          title: 'التحولات والتكوين المستمر',
          phaseLabel: 'بعد الذكاء الاصطناعي',
          phaseTone: 'after',
          summary:
            'يغيّر الذكاء الاصطناعي المهام اليومية أسرع مما يحذف الوظائف؛ والحاجة تبلغ تكوين 250 000 إلى 480 000 عامل سنوياً مقابل نحو 22 000 خريج رقمي حالياً.',
          keyPoints: [
            'تصبح الكفاءات التي تجمع بين التنظيم والدقة والأدوات الرقمية في صدارة الأولويات.',
            'ارتقاء مستمر في مستوى الخدمات داخل مراكز النداء والمصانع المؤتمتة والقطاع المالي.',
            'تحدي تكوين كبير لمواكبة الشباب والأجراء طوال المسار المهني.',
          ],
          workerImpact:
            'يظل مفتاح الحفاظ على شغل جيد أو إيجاده هو التكوين المستمر والجمع بين المهارات الإنسانية والأدوات الرقمية.',
          beforePoint: 'كانت المهارة المكتسبة مرة واحدة تكفي غالباً للمسار المهني كله.',
          afterPoint: 'تكوين متواصل لإغناء المناصب والجمع بين التفكير النقدي واللغات وأدوات الذكاء الاصطناعي.',
        },
      ],
      iloTitle: 'تعرض المهن للذكاء الاصطناعي (منظمة العمل الدولية، 2025)',
      chartGuide:
        'يُظهر هذا الرسم البياني كيف تتأثر 427 مهنة مختلفة بالذكاء الاصطناعي وفق منظمة العمل الدولية (2025). من الأعلى إلى الأسفل: تشير الأشرطة الحمراء والزرقاء إلى المهن الأكثر تأثراً أو تحولاً بالبرمجيات، بينما تعكس الأشرطة الخضراء المهن الميدانية الأكثر حماية.',
      iloBenchmarks: [
        { label: 'الوظائف المعرضة عالمياً', value: '24%' },
        { label: 'في الدول العربية', value: '26%' },
        { label: 'في إفريقيا', value: '19%' },
      ],
      iloBenchmarkNote:
        'تعد المهام المكتبية المتكررة ومراكز النداء الأكثر عرضة للتأثر، بينما تتحول المهن التقنية تدريجياً.',
      iloExposureLevels: [
        {
          level: 'المستوى 4 · تأثير قوي جداً',
          shortLabel: 'المستوى 4 · قوي جداً',
          occupationsCount: 48,
          percentage: 11.2,
          tone: 'risk',
          examples: 'الإدخال المكتبي، الاستقبال النمطي، مراكز النداء البسيطة',
        },
        {
          level: 'المستوى 3 · مهنة متحولة',
          shortLabel: 'المستوى 3 · متحولة',
          occupationsCount: 109,
          percentage: 25.5,
          tone: 'amber',
          examples: 'المحاسبة، التدقيق المالي، البرمجة المعلوماتية، التحليل',
        },
        {
          level: 'المستوى 2 · تأثير متوسط',
          shortLabel: 'المستوى 2 · متوسط',
          occupationsCount: 134,
          percentage: 31.4,
          tone: 'neutral',
          examples: 'إدارة المشاريع، التأطير، مراقبة الجودة',
        },
        {
          level: 'المستوى 1 · تأثير ضعيف',
          shortLabel: 'المستوى 1 · ضعيف',
          occupationsCount: 136,
          percentage: 31.9,
          tone: 'growth',
          examples: 'صيانة المصانع، النقل، المهن اليدوية الميدانية',
        },
      ],
      chartSeriesLabel: 'المهن حسب التصنيف الدولي',
      chartCountSuffix: 'مهنة',
      chartOutOfLabel: 'من أصل 427',
      chartExamplesPrefix: 'أمثلة:',
      chartAriaLabel:
        'رسم بياني يوضح درجة تعرض 427 مهنة للذكاء الاصطناعي وفق 4 مستويات تأثير',
    },
    skillsSection: {
      kicker: '02 · ما يبحث عنه المشغلون اليوم',
      title: 'المهارات الأكثر طلباً في سوق الشغل',
      subtitle: 'تحليل قرابة 600 عرض شغل حديث في جهة الدار البيضاء-سطات والمغرب.',
      chartGuide:
        'يعرض هذا الرسم نسبة عروض الشغل التي تطلب كل مهارة. في أعلى الترتيب، تظل الكفاءات الإنسانية واللغات (التنظيم، الدقة، التواصل) أكثر طلباً بكثير من الأدوات التقنية.',
      filterAriaLabel: 'تصفية المهارات حسب الفئة',
      filters: [
        { id: 'all', label: 'الكل' },
        { id: 'soft_lang', label: 'المهارات الإنسانية واللغات' },
        { id: 'finance_mgmt', label: 'التدبير والمالية' },
        { id: 'tech_ai', label: 'المعلوميات والذكاء الاصطناعي' },
      ],
      displayedCategoryPrefix: 'الفئة المعروضة:',
      itemsDisplayedSuffix: 'عناصر معروضة (% من عروض الشغل)',
      categoryLegend: {
        soft_lang: 'المهارات الإنسانية واللغات',
        finance_mgmt: 'التدبير والمالية',
        tech_ai: 'المعلوميات والذكاء الاصطناعي',
      },
      chartSeriesLabel: 'الحضور في العروض (%)',
      chartTooltipPrefix: 'مطلوبة في',
      chartAriaLabel:
        'رسم بياني للمهارات والكفاءات الأكثر طلباً في عروض الشغل بجهة الدار البيضاء-سطات',
      items: [
        { name: 'التنظيم', percentage: 48.8, categoryId: 'soft_lang', categoryLabel: 'المهارات الإنسانية واللغات' },
        { name: 'الدقة والصرامة', percentage: 41.8, categoryId: 'soft_lang', categoryLabel: 'المهارات الإنسانية واللغات' },
        { name: 'التواصل', percentage: 34.8, categoryId: 'soft_lang', categoryLabel: 'المهارات الإنسانية واللغات' },
        { name: 'الاستقلالية في العمل', percentage: 21.0, categoryId: 'soft_lang', categoryLabel: 'المهارات الإنسانية واللغات' },
        { name: 'اللغة الفرنسية', percentage: 15.8, categoryId: 'soft_lang', categoryLabel: 'المهارات الإنسانية واللغات' },
        { name: 'اللغة الإنجليزية', percentage: 12.3, categoryId: 'soft_lang', categoryLabel: 'المهارات الإنسانية واللغات' },
        { name: 'المحاسبة', percentage: 9.2, categoryId: 'finance_mgmt', categoryLabel: 'التدبير والمالية' },
        { name: 'التدقيق ومراجعة الحسابات', percentage: 8.3, categoryId: 'finance_mgmt', categoryLabel: 'التدبير والمالية' },
        { name: 'إدارة المشاريع / Agile', percentage: 4.7, categoryId: 'finance_mgmt', categoryLabel: 'التدبير والمالية' },
        { name: 'برنامج التدبير SAP', percentage: 3.7, categoryId: 'finance_mgmt', categoryLabel: 'التدبير والمالية' },
        { name: 'برمجيات المقاولة (ERP)', percentage: 3.5, categoryId: 'finance_mgmt', categoryLabel: 'التدبير والمالية' },
        { name: 'Tableau (البيانات البصرية)', percentage: 3.2, categoryId: 'tech_ai', categoryLabel: 'المعلوميات والذكاء الاصطناعي' },
        { name: 'الحوسبة السحابية Azure', percentage: 2.3, categoryId: 'tech_ai', categoryLabel: 'المعلوميات والذكاء الاصطناعي' },
        { name: 'قواعد البيانات (SQL)', percentage: 2.2, categoryId: 'tech_ai', categoryLabel: 'المعلوميات والذكاء الاصطناعي' },
        { name: 'البرمجة بلغة Python', percentage: 2.0, categoryId: 'tech_ai', categoryLabel: 'المعلوميات والذكاء الاصطناعي' },
        { name: 'البرمجة بلغة Java', percentage: 1.7, categoryId: 'tech_ai', categoryLabel: 'المعلوميات والذكاء الاصطناعي' },
        { name: 'لوحات القيادة Power BI', percentage: 1.3, categoryId: 'tech_ai', categoryLabel: 'المعلوميات والذكاء الاصطناعي' },
        {
          name: 'Docker / Kubernetes / Google Cloud',
          percentage: 1.0,
          categoryId: 'tech_ai',
          categoryLabel: 'المعلوميات والذكاء الاصطناعي',
          note: 'حوالي 1,0% في العروض المحللة',
        },
        {
          name: 'الذكاء الاصطناعي والتعلم العميق',
          percentage: 0.7,
          displayPercentage: '< 1%',
          categoryId: 'tech_ai',
          categoryLabel: 'المعلوميات والذكاء الاصطناعي',
          note: 'مهارات متقدمة لا تزال نادرة (< 1%) لكنها في نمو سريع',
        },
      ],
    },
    sectorsSection: {
      kicker: '03 · كيف يتكيف كل قطاع اقتصادي',
      title: 'القطاعات الرئيسية بجهة الدار البيضاء-سطات',
      items: [
        {
          title: 'مراكز النداء والخدمات عن بُعد (CasaNearshore)',
          tag: 'المرتبة 19 عالمياً · 2 إفريقياً وعربياً',
          tone: 'risk',
          image: './assets/aistudio/Centre_d_appels_08be634d.jpg',
          imageAlt: 'قاعة مركز نداء مع مستشارين يرتدون سماعات العمل',
          points: [
            'تحدٍ ثلاثي: انتشار المساعدات الذكية، القوانين الفرنسية المقيدة للتسويق الهاتفي، والعودة إلى التوقيت العادي (GMT).',
            'تتجه الشركات نحو الارتقاء إلى الاستشارة المعقدة والدعم التقني المعلوماتي.',
            'تطالب النقابات بتكوين إلزامي لإعادة الإدماج قبل أي تسريح للعمال.',
          ],
        },
        {
          title: 'المصانع والصناعة (الدار البيضاء، النواصر، سطات)',
          tag: '57,6% من القيمة الصناعية بالمغرب',
          tone: 'growth',
          image: './assets/aistudio/usine_et_industrie_1e3be117.jpg',
          imageAlt: 'ورشة صناعية وخطوط إنتاج النسيج بجهة الدار البيضاء-سطات',
          points: [
            'تقلص الأتمتة تدريجياً الحركات المتكررة داخل سلاسل التصنيع.',
            'تبحث المصانع بشكل متزايد عن تقنيي الصيانة وبرمجة الآلات الصناعية.',
            'يسجل إقليم سطات 21,5% من البطالة، خاصة لدى النساء في الوسط القروي.',
          ],
        },
        {
          title: 'الأبناك والتأمينات والمكاتب',
          tag: '63,3% من القطاع المالي الوطني متركز بالجهة',
          tone: 'amber',
          image: './assets/aistudio/Banques__assurances_et_bureaux_27ecc2cb.webp',
          imageAlt: 'مقرات ومباني الأبناك المغربية بالدار البيضاء',
          points: [
            'تتم أتمتة إدخال الفواتير وتصنيف الوثائق وفرز الملفات بسرعة متزايدة.',
            'ينتقل العمل البشري نحو مراجعة الأرقام وضبط المخاطر وتقديم الاستشارة للزبناء.',
            'تبقى الدقة والمحاسبة والتدقيق من أبرز نقاط القوة المطلوبة في عروض الشغل.',
          ],
        },
        {
          title: 'المطورون والشركات الناشئة والمقاولات الصغرى والمتوسطة',
          tag: '93% إلى 95% من المقاولات صغرى ومتوسطة',
          tone: 'growth',
          image: './assets/aistudio/Developpeurs_430f4cd9.jpg',
          imageAlt: 'واجهة ومدخل تكنوبارك الدار البيضاء الحاضن للشركات الناشئة والتكنولوجية',
          points: [
            'تواجه المقاولات الصغرى والمتوسطة ضعف الميزانية وندرة أدوات الذكاء الاصطناعي بالعربية أو الدارجة.',
            'يتمركز 34,5% من مطوري المغرب بالجهة ويستعمل 78,3% منهم الذكاء الاصطناعي يومياً.',
            'لكن 17,5% فقط يعتبرون تكوينهم كافياً ونحو 40% يفكرون في الهجرة للعمل بالخارج.',
          ],
        },
      ],
    },
    simulatorSection: {
      kicker: '04 · أداة عملية · اختبر وضعيتك المهنية',
      title: 'ملفي المهني أمام الذكاء الاصطناعي',
      subtitle:
        'اختر مهنتك أو وضعيتك الحالية، ثم حرّك المؤشر حسب تمكنك من الأدوات الرقمية لاكتشاف ما يتغير والمهارات ذات الأولوية.',
      copy: {
        step1Label: '1. اختر وضعيتك أو مهنتك الحالية',
        radioAriaLabel: 'اختيار الملف المهني',
        searchPlaceholder: 'ابحث عن مهنة (مثلاً: بنك، مصنع، موارد بشرية، مطور)...',
        searchAriaLabel: 'البحث عن مهنة في القائمة',
        sectorFilterAriaLabel: 'تصفية المهن حسب القطاع',
        sectorFilters: [
          { id: 'all', label: 'الكل (18)' },
          { id: 'bpo', label: 'ترحيل الخدمات ومراكز النداء' },
          { id: 'finance', label: 'الأبناك والقانون' },
          { id: 'industry', label: 'الصناعة والميناء' },
          { id: 'tech', label: 'التكنولوجيا والبيانات' },
          { id: 'sme_hr_youth', label: 'المقاولات والموارد والشباب' },
        ],
        rolesCountSuffix: 'ملفات معروضة',
        emptySearchText: 'لا توجد مهنة مطابقة لبحثك.',
        resetFilterLabel: 'إعادة ضبط التصفية',
        step2Label: '2. مدى تمكنك من الرقمنة والذكاء الاصطناعي',
        tierBeginner: 'مبتدئ',
        tierIntermediate: 'متوسط',
        tierAdvanced: 'متقدم',
        scaleMin: 'مبتدئ (0)',
        scaleMid: 'متوسط (50)',
        scaleMax: 'متقدم (100)',
        riskExplanation:
          'يقيس هذا المؤشر مدى قابلية تغيّر مهامك اليومية بالذكاء الاصطناعي: كلما زاد إتقانك للأدوات الرقمية انخفضت درجة المخاطر.',
        exposurePrefix: 'مستوى التعرض:',
        statusHighLabel: 'مخاطر تحول مرتفعة',
        statusHighSummary:
          'العديد من المهام المتكررة في هذه المهنة باتت قابلة للتنفيذ عبر البرمجيات. تعلم أدوات جديدة الآن يمثل فارقاً حاسماً.',
        statusMidLabel: 'مهنة في طور التحول',
        statusMidSummary:
          'مهنتك لن تختفي، لكنها تتغير: ستعمل بشكل متزايد جنباً إلى جنب مع مساعدات الذكاء الاصطناعي.',
        statusLowLabel: 'ملف مهني محمي جيداً',
        statusLowSummary:
          'خبرتك العملية الميدانية وإتقانك للأدوات الرقمية يجعلان استبدال ملفك ببرمجية أمراً صعباً.',
        beforeLabel: 'قبل الذكاء الاصطناعي',
        afterLabel: 'بعد الذكاء الاصطناعي',
        prioritySkillsTitle: 'مهارتان عمليتان للتطوير بالأولوية',
      },
      roles: [
        {
          id: 'support',
          sectorGroup: 'bpo',
          label: 'خدمة الزبناء',
          sectorContext: 'CasaNearshore · ~30% تعرض',
          baseExposure: 84,
          beforeAI:
            'الرد على المكالمات العادية بنصوص جاهزة وتصنيف الشكايات والقيام بالتسويق الهاتفي.',
          afterAI:
            'تتولى المساعدات الصوتية والروبوتات الطلبات البسيطة بينما ترتقي الشركات (Concentrix، Intelcia، Majorel، Outsourcia) إلى الاستشارة المعقدة. وتفرض مدونة الشغل (المواد 66–68) التبرير وإعادة الإدماج قبل أي تسريح.',
          foundationalSkills: [
            'مراجعة وتصحيح إجابات المساعد الذكي داخل برمجيات متابعة الزبناء (CRM)',
            'تعزيز التواصل الهادئ والتعاطفي لمعالجة الشكايات الحساسة',
          ],
          advancedSkills: [
            'الانتقال إلى الحفاظ على الزبناء أو الاستشارة المتخصصة أو الدعم التقني',
            'تتبع جودة الخدمة عبر لوحات القيادة (Power BI أو Tableau)',
          ],
        },
        {
          id: 'translator',
          sectorGroup: 'bpo',
          label: 'مترجم',
          sectorContext: 'ترحيل الخدمات · طلب متراجع',
          baseExposure: 86,
          beforeAI:
            'ترجمة بطاقات المنتجات والرسائل والدلائل النمطية يدوياً بين الفرنسية والإنجليزية والعربية.',
          afterAI:
            'تنتج الترجمة الآلية المسودة الأولى في ثوانٍ: القيمة البشرية أصبحت في الدقة الثقافية وأسلوب العلامة التجارية والتكييف بالدارجة.',
          foundationalSkills: [
            'إتقان المراجعة النقدية للنصوص المترجمة بالذكاء الاصطناعي دون فقدان الدقة',
            'التدقيق في المصطلحات القانونية والتجارية والتنظيمية المحلية',
          ],
          advancedSkills: [
            'التخصص في التوطين متعدد اللغات (العربية، الدارجة، الفرنسية، الإنجليزية)',
            'الإشراف على الجودة التحريرية والمطابقة اللغوية لحسابات الشركات الكبرى',
          ],
        },
        {
          id: 'kpo_kyc',
          sectorGroup: 'bpo',
          label: 'المطابقة وKYC',
          sectorContext: 'CasaNearshore · ارتقاء في القيمة',
          baseExposure: 54,
          beforeAI:
            'فحص وثائق الهوية يدوياً ومقاطعة الملفات وكتابة ملخصات النزاعات من الصفر.',
          afterAI:
            'يستخرج الذكاء الاصطناعي البيانات الأولية ويرصد التناقضات، بينما يحسم الأخصائي الحالات المعقدة ويضمن المطابقة الدولية.',
          foundationalSkills: [
            'الجمع بين الصرامة الوثائقية وإجراءات التحقق من الزبناء (KYC)',
            'مراقبة موثوقية التنبيهات والنتائج الصادرة عن برمجيات التحليل',
          ],
          advancedSkills: [
            'تدبير ملفات النزاعات المعقدة وتحليل المعطيات عالية القيمة (KPO)',
            'استعمال SQL ومؤشرات الجودة لتجويد عمليات المطابقة',
          ],
        },
        {
          id: 'ito_eso',
          sectorGroup: 'bpo',
          label: 'الدعم المعلوماتي',
          sectorContext: 'CasaNearshore / Technopark · 19 عالمياً',
          baseExposure: 46,
          beforeAI:
            'معالجة تذاكر الأعطال المتكررة يدوياً وكتابة تقارير الحوادث خطوة بخطوة.',
          afterAI:
            'تلخص أدوات الذكاء الاصطناعي سجل الأعطال وتقترح الحلول، بينما يركز المحلل على هندسة الشبكات والحوادث الحرجة واستشارة الزبناء.',
          foundationalSkills: [
            'هيكلة تشخيص الأعطال المعقدة وصياغة إجراءات تقنية دقيقة',
            'استعمال الذكاء الاصطناعي لتسريع التوثيق مع التحقق من كل أمر تقني',
          ],
          advancedSkills: [
            'تطوير الكفاءات في الحوسبة السحابية (Azure وGoogle Cloud) والأتمتة',
            'تنسيق فرق الدعم والهندسة وفق منهجية Agile',
          ],
        },
        {
          id: 'teller_entry',
          sectorGroup: 'finance',
          label: 'موظف شباك بنكي',
          sectorContext: 'الأبناك والتأمينات · 22% تعرض',
          baseExposure: 85,
          beforeAI:
            'تنفيذ العمليات الاعتيادية بالشباك وإدخال الاستمارات الورقية وترتيب الوثائق.',
          afterAI:
            'تستوعب الأبناك المحمولة وتقنيات قراءة الوثائق (OCR) والمساعدات بالدارجة والفرنسية العمليات البسيطة، لينتقل الدور نحو الاستشارة والمواكبة.',
          foundationalSkills: [
            'تطوير مهارات استشارة الزبناء حول الادخار والقروض والخدمات الرقمية',
            'مراقبة الوثائق المرقمنة ومواكبة الزبناء في استعمال التطبيقات البنكية',
          ],
          advancedSkills: [
            'التحول إلى مستشار زبناء المقاولات الصغرى والمتوسطة أو مكلف بالمطابقة',
            'إتقان برمجيات إدارة الزبناء (CRM) وتحليل الحاجيات المالية',
          ],
        },
        {
          id: 'comptable',
          sectorGroup: 'finance',
          label: 'محاسب',
          sectorContext: 'المالية والتأمين (63,3% بالبيضاء)',
          baseExposure: 72,
          beforeAI:
            'إدخال الفواتير وفرز ملفات الحوادث وإعداد المطابقات المحاسبية يدوياً.',
          afterAI:
            'في الأبناك وشركات التأمين (Wafa، RMA، Saham، AtlantaSanad)، تقوم تقنيات OCR وERP بفرز الملفات، بينما يدقق الموظف الفوارق ويعالج الحالات الدقيقة.',
          foundationalSkills: [
            'الجمع بين الصرامة والتنظيم مع برمجيات تدبير المقاولة (SAP أو ERP)',
            'تدقيق القيود المحاسبية المؤتمتة ورصد اختلالات الفوترة أو التعويضات',
          ],
          advancedSkills: [
            'التطور نحو التدقيق المالي ومراقبة التسيير والتحكيم في الملفات المعقدة',
            'استعمال SQL أو Power BI لتتبع الهوامش والميزانيات',
          ],
        },
        {
          id: 'legal_junior',
          sectorGroup: 'finance',
          label: 'باحث قانوني',
          sectorContext: 'القطب المالي CFC ومكاتب المحاماة',
          baseExposure: 66,
          beforeAI:
            'قضاء ساعات في البحث عن النصوص القانونية وتلخيص العقود وترتيب الاجتهادات القضائية.',
          afterAI:
            'يلخص الذكاء الاصطناعي النصوص ويقارن البنود في دقائق، ليركز القانوني على تأويل التشريع المغربي والاستراتيجية والتفاوض.',
          foundationalSkills: [
            'التحقق الصارم من كل مرجع قانوني يولده الذكاء الاصطناعي مقابل النصوص الرسمية',
            'إتقان صياغة العقود ومذكرات المطابقة (القانون 09-08 والقانون 65-99)',
          ],
          advancedSkills: [
            'قيادة مطابقة حماية المعطيات الشخصية وحوكمة استعمال الذكاء الاصطناعي',
            'استشارة الإدارات العليا حول المخاطر التعاقدية والتنظيمية',
          ],
        },
        {
          id: 'risk_aml',
          sectorGroup: 'finance',
          label: 'محلل المخاطر',
          sectorContext: 'التجاري وفا بنك / الشعبي / CIH / CFC',
          baseExposure: 45,
          beforeAI:
            'تجميع القوائم المالية يدوياً لتقييم قروض المقاولات أو فحص تنبيهات الاحتيال واحداً تلو الآخر.',
          afterAI:
            'تراقب نماذج التنقيط المعاملات آنياً، بينما يفحص المحلل التنبيهات المعقدة ويقرر منح التمويل ويوثق مبررات القرار.',
          foundationalSkills: [
            'فهم معايير التنقيط الآلي ورصد الفجوات في ملفات المقاولات الصغرى والمتوسطة',
            'توثيق تحقيقات مكافحة غسل الأموال (AML) بدقة ووضوح',
          ],
          advancedSkills: [
            'مقاطعة البيانات المالية عبر SQL وPython وTableau لتحسين نماذج المخاطر',
            'الإشراف على حوكمة وقابلية تدقيق الخوارزميات البنكية',
          ],
        },
        {
          id: 'operator_line',
          sectorGroup: 'industry',
          label: 'عامل إنتاج',
          sectorContext: '400 000 عامل · 14–15% تعرض',
          baseExposure: 62,
          beforeAI:
            'تكرار نفس الحركات اليدوية في التجميع أو الفحص البصري طوال ساعات العمل.',
          afterAI:
            'تُظهر دراسة لـ 41 مصنعاً مغربياً أن الأتمتة تقلص المهام المتكررة وتخلق حاجة جديدة لقيادة الآلات ومراقبة الجودة.',
          foundationalSkills: [
            'تعلّم قراءة التنبيهات والمؤشرات البسيطة على شاشات الآلات شبه المؤتمتة',
            'تعزيز الانضباط السلامي والتبليغ السريع عن العيوب على خط الإنتاج',
          ],
          advancedSkills: [
            'التكوين كقائد خط إنتاج مؤتمت أو مراقب جودة مدعوم بالكاميرات الذكية',
            'اكتساب مبادئ الصيانة من المستوى الأول للترقي داخل الورشة',
          ],
        },
        {
          id: 'technicien',
          sectorGroup: 'industry',
          label: 'تقني الصيانة',
          sectorContext: 'الدار البيضاء / النواصر / سطات (57,6%)',
          baseExposure: 35,
          beforeAI:
            'إصلاح الآلات فقط بعد وقوع العطل وتدوين القياسات على أوراق المتابعة.',
          afterAI:
            'ترصد المستشعرات والصيانة التنبؤية الأعطال مبكراً، مما يمكّن التقني من تشخيص أسرع وضمان استمرارية الإنتاج.',
          foundationalSkills: [
            'إتقان قراءة لوحات المستشعرات وأدوات التشخيص الرقمية داخل المصنع',
            'تعزيز الاستقلالية والالتزام الصارم بمعايير السلامة والجودة',
          ],
          advancedSkills: [
            'التكوين في برمجة المتحكمات الصناعية (PLC) ومعايرة الروبوتات',
            'تنسيق التدخلات بين فرق الإنتاج والجودة والهندسة',
          ],
        },
        {
          id: 'quality_mes',
          sectorGroup: 'industry',
          label: 'مهندس جودة',
          sectorContext: 'مناولة السيارات والطيران · طلب قوي',
          baseExposure: 34,
          beforeAI:
            'فحص عينات الإنتاج يدوياً وتجميع جداول العيوب في نهاية الأسبوع.',
          afterAI:
            'تتبع الرؤية الحاسوبية وبرمجيات MES كل قطعة مباشرة: يضبط المهندس العتبات ويعالج الأسباب الجذرية ويضمن المعايير الدولية.',
          foundationalSkills: [
            'تحليل الفوارق الصادرة عن أنظمة الرؤية الصناعية والتتبع الرقمي MES',
            'قيادة ورشات التحسين المستمر مع رؤساء فرق الإنتاج',
          ],
          advancedSkills: [
            'ربط بيانات المصنع (IIoT، SQL، Power BI) بمعايير جودة قطاع السيارات',
            'نشر مشاريع الصناعة 4.0 داخل المصانع الجهوية',
          ],
        },
        {
          id: 'logistics_port',
          sectorGroup: 'industry',
          label: 'منسق اللوجستيك',
          sectorContext: 'ميناء الدار البيضاء والمناطق الصناعية',
          baseExposure: 42,
          beforeAI:
            'جدولة المسارات عبر جداول تقليدية وتتبع الحاويات بالهاتف ومعالجة التأخيرات بشكل آني.',
          afterAI:
            'تحسّن أدوات التنبؤ المخزون والمسارات، بينما يدير المنسق الإشكالات الجمركية والحالات الاستعجالية والتنسيق مع الموردين.',
          foundationalSkills: [
            'استعمال برمجيات اللوجستيك ERP/WMS ولوحات تتبع التدفقات آنياً',
            'استباق الاختناقات بين المصانع والمستودعات وميناء الدار البيضاء',
          ],
          advancedSkills: [
            'توظيف التحليلات التنبؤية لتقليص الآجال وتكاليف سلسلة التوريد',
            'تنسيق التحول نحو لوجستيك ذكي ومستدام',
          ],
        },
        {
          id: 'dev',
          sectorGroup: 'tech',
          label: 'مطور برمجيات',
          sectorContext: '34,5% من المطورين · 78,3% استعمال يومي',
          baseExposure: 48,
          beforeAI:
            'كتابة الكود المتكرر يدوياً وإعداد الاختبارات البسيطة والبحث عن كل خطأ بشكل منفرد.',
          afterAI:
            'يستعمل 91,1% من المطورين المساعدات الذكية قبل Google: القيمة أصبحت في الهندسة البرمجية والأمن ومراجعة الكود المولد.',
          foundationalSkills: [
            'سد فجوة التكوين التطبيقي (17,5% فقط يعتبرون تكوينهم كافياً) في SQL وPython',
            'فحص واختبار وتأمين الكود المقترح من المساعدات الذكية بصرامة',
          ],
          advancedSkills: [
            'إتقان هندسة النظم والحوسبة السحابية (Azure/GCP) والحاويات (Docker)',
            'تطوير منتجات محلية تدعم العربية والفرنسية والدارجة',
          ],
        },
        {
          id: 'data_ai',
          sectorGroup: 'tech',
          label: 'مهندس البيانات والذكاء الاصطناعي',
          sectorContext: 'CFC / الأبناك / الشركات الناشئة · نمو قوي',
          baseExposure: 26,
          beforeAI:
            'إعداد تقارير إحصائية ظرفية أو تدريب نماذج تجريبية على بيانات معزولة.',
          afterAI:
            'نمو قوي للتوظيف بالدار البيضاء: تطلب المؤسسات مسارات بيانات موثوقة في الإنتاج ونماذج قابلة للتفسير ووكلاء ذكاء اصطناعي آمنين.',
          foundationalSkills: [
            'بناء قواعد ومسارات بيانات نظيفة ومحكومة (SQL، Python) جاهزة للذكاء الاصطناعي',
            'قياس دقة النماذج والتحيزات وموثوقيتها في بيئة الإنتاج الفعلية',
          ],
          advancedSkills: [
            'نشر أنظمة الذكاء الاصطناعي في الإنتاج (MLOps، Kubernetes، السحابة) وفق القانون 09-08',
            'تطوير نماذج لغة ورؤية حاسوبية ملائمة للقطاعات المغربية',
          ],
        },
        {
          id: 'cyber_cloud',
          sectorGroup: 'tech',
          label: 'الأمن السيبراني والسحابة',
          sectorContext: 'الأبناك / CFC / CasaNearshore · خصاص كفاءات',
          baseExposure: 24,
          beforeAI:
            'مراقبة سجلات النظام يدوياً وتطبيق التحديثات الأمنية بعد ظهور التنبيهات.',
          afterAI:
            'يوسّع انتشار الذكاء الاصطناعي سطح الهجمات ومخاطر تسرب المعطيات: يتولى الأخصائي تأمين السحابة وواجهات API وضوابط الولوج.',
          foundationalSkills: [
            'تأمين الشبكات والهويات الرقمية والبيئات السحابية (Azure/GCP)',
            'وضع ضوابط استعمال آمن لأدوات الذكاء الاصطناعي لتفادي تسرب البيانات الحساسة',
          ],
          advancedSkills: [
            'أتمتة رصد التهديدات وضمان الامتثال القانوني (القانون 09-08)',
            'تصميم بنى تحتية مرنة للأبناك ومراكز ترحيل الخدمات',
          ],
        },
        {
          id: 'marketing_sme',
          sectorGroup: 'sme_hr_youth',
          label: 'التسويق الرقمي',
          sectorContext: '152 مقاولة بالجهة · محرك نمو',
          baseExposure: 52,
          beforeAI:
            'تحرير كل منشور على الشبكات الاجتماعية وتصميم المرئيات البسيطة وتدبير الحملات يدوياً.',
          afterAI:
            'في دراسة شملت 152 مقاولة بالجهة، يقود التسويق الرقمي (4,7) والسحابة (4,4) النمو: يسرّع الذكاء الاصطناعي المسودات بينما يضبط المختص الاستراتيجية والتحويل.',
          foundationalSkills: [
            'توظيف الذكاء الاصطناعي لإنتاج صيغ إعلانية أسرع مع الحفاظ على هوية محلية أصيلة',
            'تحليل المبيعات وتفاعل الزبناء بالفرنسية والدارجة لتحسين الاستهداف',
          ],
          advancedSkills: [
            'نشر أدوات CRM السحابية وأتمتة التسويق الملائمة لميزانية المقاولات الصغرى',
            'قياس العائد على الاستثمار عبر لوحات القيادة (Power BI / Tableau)',
          ],
        },
        {
          id: 'hr_training',
          sectorGroup: 'sme_hr_youth',
          label: 'الموارد البشرية',
          sectorContext: 'شركات التكنولوجيا والتكوين بالبيضاء',
          baseExposure: 49,
          beforeAI:
            'فرز مئات السير الذاتية واحدة تلو الأخرى وإعداد جميع دعامات التكوين يدوياً.',
          afterAI:
            'تؤكد مقابلات شركات الدار البيضاء أن الذكاء الاصطناعي يربح وقتاً كبيراً في الفرز الأولي وإعداد التكوينات، لكن العنصر البشري أساسي لمواكبة التغيير والقرار النهائي.',
          foundationalSkills: [
            'الإشراف على الفرز الأولي المدعوم بالذكاء الاصطناعي دون تحيز وبمراجعة بشرية (القانون 09-08)',
            'مواكبة الأجراء المتخوفين من تبني الأدوات الرقمية الجديدة',
          ],
          advancedSkills: [
            'تصميم مسارات إعادة التأهيل المهني الداخلي وتطوير الكفاءات',
            'احترام مقتضيات مدونة الشغل (المواد 66–68) عند تحول المناصب',
          ],
        },
        {
          id: 'neet',
          sectorGroup: 'sme_hr_youth',
          label: 'شاب حامل شهادة',
          sectorContext: '2,94 مليون بالمغرب (33,6%)',
          baseExposure: 68,
          beforeAI:
            'الولوج السهل لسوق الشغل عبر مناصب بسيطة في الإدخال أو الاستقبال أو السكرتارية.',
          afterAI:
            'تتقلص المناصب البسيطة الأولى: يجب إغناء وظائف المبتدئين بمهارات عملية بدل إلغائها.',
          foundationalSkills: [
            'إبراز التنظيم والدقة وإتقان الفرنسية والإنجليزية (في صدارة عروض الشغل)',
            'متابعة تكوين تطبيقي قصير يجمع بين أدوات الذكاء الاصطناعي اليومية والتفكير النقدي',
          ],
          advancedSkills: [
            'التخصص في حاجة حقيقية بالجهة (التدبير، البيانات، الصيانة أو الاستشارة)',
            'إعداد مشاريع تطبيقية ملموسة لإثبات الكفاءة منذ أول مقابلة عمل',
          ],
        },
      ],
    },
    recommendationsSection: {
      kicker: '05 · حلول عملية للجهة',
      title: 'الحلول، قانون الشغل والرهانات الاجتماعية',
      items: [
        {
          title: 'التكوين على نطاق واسع',
          category: 'هدف 250 000 – 480 000 / سنة',
          description:
            'الانتقال من نحو 22 000 خريج رقمي إلى تكوين 250 000–480 000 شخص سنوياً، بالجمع بين أدوات الذكاء الاصطناعي والتفكير النقدي واللغات (العربية والفرنسية).',
        },
        {
          title: 'حماية الأجراء (مدونة الشغل)',
          category: 'القانون 65-99 والقانون 09-08',
          description:
            'لا تتضمن مدونة الشغل المغربية (القانون 65-99) بعدُ فصلاً خاصاً بالذكاء الاصطناعي، لكنها تفرض ضوابط صارمة قبل أي فصل لأسباب تكنولوجية (المواد 66–68: التبرير، استشارة الممثلين، إعادة الإدماج). كما يمنع القانون 09-08 القرارات المؤتمتة 100% دون مراجعة بشرية.',
        },
        {
          title: 'إدماج الشباب والنساء والقطاع غير المهيكل',
          category: '67,6% غير مهيكل · 33,6% شباب غير نشيطين',
          description:
            'يعمل 67,6% من المشتغلين في القطاع غير المهيكل دون تغطية اجتماعية، ويوجد 2,94 مليون شاب (15–29 سنة) دون شغل أو دراسة أو تكوين (33,6% وطنياً). يجب تطوير المناصب الأولى بدل حذفها.',
        },
      ],
    },
    sourcesSection: {
      kicker: '06 · من أين تأتي هذه الأرقام؟',
      title: 'المصادر والمراجع',
      groups: [
        {
          group: 'قواعد البيانات الجهوية وتدقيق الذكاء الاصطناعي',
          items: [
            'demand_today_3ff6fd43.json: قاعدة 4.191 عرض شغل فريد دون تكرار (2025-08-29 ← 2026-12-20)، منها 2.299 بمهارات مستخرجة.',
            'ai_trend_snapshot_beaf275f.json: رصد 90 يوماً لـ 7.236 ظهوراً مجمّعاً (مدينة × قطاع) و568 إشارة نصية للذكاء الاصطناعي.',
            'models_lab_ef1a3b30.json: تدقيق 55 حالة إيجابية (الاحتفاظ بـ 39)، انحدار لوجستي L2 (PR-AUC 0,143 مقابل 0,010)، وتجميع KMeans k=2.',
            'القاعدة المرجعية التاريخية skills_frequency.csv ومؤشر منظمة العمل الدولية 2025 (427 مهنة).',
          ],
        },
        {
          group: 'المؤسسات المغربية وHCP',
          items: [
            'hcp_provinces_66130ac0.json: السلاسل السنوية ENE للإقليم والعمالة (2017–2025)، نتائج ENE 2024، ومؤشرات EMO 2026 المنفصلة منهجياً.',
            'المندوبية السامية للتخطيط (HCP): الإحصاء العام للسكان 2024، الحسابات الجهوية 2024، المغرب بالأرقام 2026، ودراسة NEET.',
            'المركز الجهوي للاستثمار (الدار البيضاء-سطات) — برنامج التنمية الجهوية (2022–2027) وCAESD.',
          ],
        },
        {
          group: 'البنك الدولي، القانون والحدود المنهجية',
          items: [
            "تقارير البنك الدولي — Morocco's Jobs Landscape وEconomic Update (صيف 2026)؛ ودراسة State of Dev in Morocco.",
            'الإطار القانوني: مدونة الشغل المغربية (القانون 65-99، المواد 66–68) وحماية المعطيات الشخصية (القانون 09-08).',
            'حدود منهجية: لا تثبت البيانات أثراً سببياً؛ اختلاف منهجية ENE وEMO 2026؛ لغة الإعلانات لا تعني بالضرورة تبنياً فعلياً.',
          ],
        },
      ],
    },
  },
};
