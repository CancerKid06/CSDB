import type { LanguageCode } from './translations';

export type SectorId = 'primaire' | 'secondaire' | 'tertiaire';
export type SectorLensId = 'overview' | 'exposure' | 'territory';
export type SectorArticleCategory = 'all' | 'employment' | 'ai_tools' | 'sources';
export type ProvinceId =
  | 'casablanca'
  | 'mohammedia'
  | 'nouaceur'
  | 'mediouna'
  | 'benslimane'
  | 'berrechid'
  | 'el_jadida'
  | 'settat'
  | 'sidi_bennour';

export interface SectorLensSnapshot {
  summary: string;
  metric: string;
}

export interface SectorHeroMetric {
  label: string;
  value: string;
}

export interface SectorProvinceEntry {
  id: ProvinceId;
  name: string;
  intensity: 'core' | 'secondary' | 'emerging';
  roleTag: string;
  focus: string;
  aiImpact: string;
}

export interface SectorAiImpactSplit {
  sectionTitle: string;
  sectionLead: string;
  automatedLabel: string;
  automatedItems: [string, string, string];
  transformedLabel: string;
  transformedItems: [string, string, string];
  createdLabel: string;
  createdItems: [string, string, string];
  tensionTitle: string;
  tensionText: string;
}

export interface GroundVoiceItem {
  location: string;
  speakerOrCase: string;
  quoteOrSummary: string;
  contextNote: string;
}

export interface SectorBeforeAfterPeriod {
  periodLabel: string;
  workplaceExample: string;
  tasks: string;
  tools: string;
  skills: string;
}

export interface SectorArticle {
  id: string;
  category: Exclude<SectorArticleCategory, 'all'>;
  categoryLabel: string;
  sourceMeta: string;
  title: string;
  excerpt: string;
  fullText: string[];
  keyTakeaway: string;
  references: string[];
}

export interface SectorKpiItem {
  factor: string;
  value: string;
  label: string;
  context: string;
}

export interface TerritorialFactorPoint {
  factor: string;
  text: string;
}

export interface SectorDetailModel {
  id: SectorId;
  shortName: string;
  fullTitle: string;
  subtitle: string;
  cardColorHex: string;
  cardColorHoverHex: string;
  image: string;
  imageAlt: string;
  heroShiftSubtitle: string;
  heroMetrics: [SectorHeroMetric, SectorHeroMetric, SectorHeroMetric];
  kpis: [SectorKpiItem, SectorKpiItem, SectorKpiItem, SectorKpiItem];
  lenses: Record<SectorLensId, SectorLensSnapshot>;
  provinces: SectorProvinceEntry[];
  aiImpactSplit: SectorAiImpactSplit;
  beforeAfter: {
    moduleTitle: string;
    moduleLead: string;
    before: SectorBeforeAfterPeriod;
    after: SectorBeforeAfterPeriod;
  };
  territories: {
    sectionTitle: string;
    sectionLead: string;
    settat: {
      title: string;
      highlight: string;
      points: [TerritorialFactorPoint, TerritorialFactorPoint, TerritorialFactorPoint];
    };
    casablanca: {
      title: string;
      highlight: string;
      points: [TerritorialFactorPoint, TerritorialFactorPoint, TerritorialFactorPoint];
    };
  };
  groundVoices: [GroundVoiceItem, GroundVoiceItem, GroundVoiceItem];
  articlesSection: {
    title: string;
    lead: string;
    items: [SectorArticle, SectorArticle, SectorArticle];
  };
}

export interface SectorComparisonCell {
  lead?: string;
  body?: string;
  note?: string;
  after?: string;
}

export interface SectorComparisonRow {
  criterion: string;
  primaire: string | SectorComparisonCell;
  secondaire: string | SectorComparisonCell;
  tertiaire: string | SectorComparisonCell;
}

export interface SectorModuleCopy {
  landing: {
    sectionTitle: string;
    sectionSubtitle: string;
    lenses: Array<{ id: SectorLensId; label: string }>;
    exploreLabel: string;
    compareButtonLabel: string;
  };
  detail: {
    backToSectors: string;
    switcherAriaLabel: string;
    heroBadgeLabel: string;
    kpiSectionAria: string;
    provinceSectionTitle: string;
    provinceSectionLead: string;
    provinceIntensityLabels: Record<SectorProvinceEntry['intensity'], string>;
    provinceHubLabel: string;
    provinceAiImpactLabel: string;
    mapRegionLabel: string;
    oceanLabel: string;
    periodToggleAria: string;
    beforeTabLabel: string;
    afterTabLabel: string;
    workplaceLabel: string;
    tasksLabel: string;
    toolsLabel: string;
    skillsLabel: string;
    groundVoicesTitle: string;
    groundVoicesLead: string;
    articleFilters: Array<{ id: SectorArticleCategory; label: string }>;
    readArticleLabel: string;
    closeModalLabel: string;
    takeawayLabel: string;
    referencesLabel: string;
    nextSectorPrefix: string;
    emptyArticlesText: string;
  };
  comparison: {
    title: string;
    subtitle: string;
    backToSectors: string;
    criterionHeader: string;
    openSectorLabel: string;
    rows: SectorComparisonRow[];
  };
  sectors: Record<SectorId, SectorDetailModel>;
  order: SectorId[];
}

export const SECTOR_MODELS: Record<LanguageCode, SectorModuleCopy> = {
  fr: {
    order: ['primaire', 'secondaire', 'tertiaire'],
    landing: {
      sectionTitle: 'Secteurs',
      sectionSubtitle:
        'Analyse des trois secteurs économiques selon les mêmes 4 variables : poids régional, exposition à l’IA, répartition territoriale et besoin de formation.',
      lenses: [
        { id: 'overview', label: "Vue d'ensemble" },
        { id: 'exposure', label: "Exposition à l'IA" },
        { id: 'territory', label: 'Territoires & Provinces' },
      ],
      exploreLabel: 'Explorer',
      compareButtonLabel: 'Comparer les 3 secteurs',
    },
    detail: {
      backToSectors: 'Retour aux Secteurs',
      switcherAriaLabel: 'Changer de secteur économique',
      heroBadgeLabel: 'Trajectoire structurelle 2000–2035',
      kpiSectionAria: '4 facteurs étudiés dans chaque secteur',
      provinceSectionTitle: 'Carte territoriale interactive des 9 provinces et préfectures',
      provinceSectionLead:
        'Sélectionnez une province ou préfecture sur la carte ou dans le filtre pour voir où se concentre l’activité et comment l’IA transforme les métiers locaux.',
      provinceIntensityLabels: {
        core: 'Pôle moteur',
        secondary: 'Zone d’appui',
        emerging: 'Relais local',
      },
      provinceHubLabel: 'Activités & pôles locaux',
      provinceAiImpactLabel: 'Effet de l’IA sur l’emploi',
      mapRegionLabel: 'Casablanca-Settat (9 entités)',
      oceanLabel: 'Océan Atlantique',
      periodToggleAria: 'Comparer avant et après l’IA',
      beforeTabLabel: '2000–2023',
      afterTabLabel: '2023–2035',
      workplaceLabel: 'Terrain type',
      tasksLabel: 'Tâches quotidiennes',
      toolsLabel: 'Outils & technologies',
      skillsLabel: 'Compétences requises',
      groundVoicesTitle: 'Réalités de terrain & signaux locaux',
      groundVoicesLead:
        'Cas concrets, marchés régionaux et prises de position syndicales ou sectorielles dans les provinces de Casablanca-Settat.',
      articleFilters: [
        { id: 'all', label: 'Tous' },
        { id: 'employment', label: 'Emploi' },
        { id: 'ai_tools', label: 'IA & Outils' },
        { id: 'sources', label: 'Sources & Rapports' },
      ],
      readArticleLabel: 'Lire la note complète',
      closeModalLabel: 'Fermer la lecture',
      takeawayLabel: 'Point clé pour la région',
      referencesLabel: 'Références mobilisées',
      nextSectorPrefix: 'Secteur suivant :',
      emptyArticlesText: 'Aucune note disponible dans cette catégorie.',
    },
    comparison: {
      title: 'Comparer les 3 secteurs à Casablanca-Settat',
      subtitle:
        'Comparaison directe sur les mêmes variables : poids régional, exposition à l’IA, répartition provinciale, compétences demandées et cadre juridique.',
      backToSectors: 'Retour aux Secteurs',
      criterionHeader: 'Variable étudiée',
      openSectorLabel: 'Ouvrir la fiche secteur',
      rows: [
        {
          criterion: '01 · Contribution au PIB régional (2024, M DH)',
          primaire: {
            lead: '19 436 M DH',
            note: '(en baisse par rapport à 19 771 M DH en 2023)',
          },
          secondaire: {
            lead: '189 916 M DH',
            note: '(en hausse par rapport à 176 047 M DH en 2023)',
          },
          tertiaire: {
            lead: '244 637 M DH',
            note: '(en hausse par rapport à 226 350 M DH en 2023)',
          },
        },
        {
          criterion: '02 · Part du PIB régional (2024, %)',
          primaire: {
            lead: '3,7 %',
            note: '(sur 520 894 M DH de PIB régional total)',
          },
          secondaire: {
            lead: '36,5 %',
            note: '(sur 520 894 M DH de PIB régional total)',
          },
          tertiaire: {
            lead: '47,0 %',
            note: '(sur 520 894 M DH de PIB régional total)',
          },
        },
        {
          criterion: '03 · Part de la VA sectorielle nationale (%)',
          primaire: {
            lead: '10,3 %',
            note: '(HCP 2022 ; ~11,3 % dans le graphique d’origine)',
          },
          secondaire: {
            lead: '45,9 %',
            note: '(HCP 2024 ; 45,1 % en 2022)',
          },
          tertiaire: {
            lead: '27,6 %',
            note: '(HCP 2022)',
          },
        },
        {
          criterion: '04 · Niveau d’exposition à l’IA et à l’automatisation',
          primaire: {
            lead: 'Faible (logiciel à court terme)',
            body: '— vague portée par le physique/capteurs (irrigation intelligente, vision élevage, robotique 2035)',
          },
          secondaire: {
            lead: 'Modéré',
            body: '— ~15 % auto, ~14 % textile (maintenance prédictive, contrôle qualité par vision, robotique)',
          },
          tertiaire: {
            lead: 'Élevé',
            body: '— ~30 % BPO/offshoring, ~22 % finance (chatbots IA générative Niv. 1, OCR/scoring, 78,3 % usage quotidien chez les devs)',
          },
        },
        {
          criterion: '05 · Pôles provinciaux clés',
          primaire:
            'Sidi Bennour (élevage), Settat (céréales/légumineuses), El Jadida & Mohammedia (pêche), Benslimane & Berrechid (maraîchage)',
          secondaire:
            'Casablanca & Mohammedia (industrie lourde/raffinage), Nouaceur (Midparc) & Berrechid, Jorf Lasfar & Settat (phosphates/matériaux), Sidi Bennour & Benslimane (agro)',
          tertiaire:
            'Casablanca (CFC, CasaNearshore, Technopark, Marina), Mohammedia & Nouaceur (aéroport/logistique), 6 autres provinces (commerce & écotourisme)',
        },
        {
          criterion: '06 · Besoins prioritaires en compétences',
          primaire:
            'Agronomie/formation technique, ingénierie d’irrigation intelligente, technologies d’élevage & traçabilité portuaire',
          secondaire:
            'Mécatronique, automatismes PLC, maintenance prédictive & sécurité BTP connectée',
          tertiaire: {
            body: 'Supervision IA, KPO/ITO, gouvernance des données & cybersécurité',
            note: '(17,5 % des devs se sentent prêts)',
          },
        },
        {
          criterion: '07 · Tension principale sur l’emploi',
          primaire: {
            body: 'Ouvrières saisonnières et rurales exposées au déplacement',
            note: '(67,6 % d’informel)',
          },
          secondaire: {
            body: 'Décalage de compétences entre ouvriers d’atelier et recrutements techniques',
            note: '(Settat/El Jadida)',
          },
          tertiaire: {
            body: 'Alertes syndicales dans le BPO',
            note: '(UMT–FNCAMO)',
            after: '& ~40 % d’émigration des développeurs',
          },
        },
        {
          criterion: '08 · Garanties juridiques et politiques clés',
          primaire: {
            body: 'Cadre Génération Green & projets solidaires',
            note: '(54 projets)',
          },
          secondaire: {
            body: 'Code du travail',
            note: '(Loi 65-99, art. 66–68)',
          },
          tertiaire: {
            body: 'Code du travail & protection des données',
            note: '(Loi 65-99 ; Loi 09-08, contrôle humain du scoring IA)',
          },
        },
      ],
    },
    sectors: {
      primaire: {
        id: 'primaire',
        shortName: 'Primaire',
        fullTitle: 'Agriculture, Élevage, Pêche & Ressources',
        subtitle:
          '~4 % du PIB régional, mais 11,7 % de la VA agricole nationale et ~2,05 M d’habitants ruraux',
        cardColorHex: '#3f6a58',
        cardColorHoverHex: '#345849',
        image: './src/assets/images/agriculture_chaouia_settat_1797532815064.jpg',
        imageAlt:
          'Plaines agricoles de Chaouia-Settat avec irrigation goutte-à-goutte et drone de suivi parcellaire',
        heroShiftSubtitle:
          'Bien qu’il ne pèse que ~4 % du PIB de Casablanca-Settat (3,7 % et 19 436 MDh en 2024), le secteur primaire génère 11,7 % de la valeur ajoutée agricole du Maroc et soutient ~2,05 millions d’habitants ruraux entre céréales de Settat, élevage à Sidi Bennour (30 % de la VA primaire), pêche atlantique à El Jadida–Mohammedia et maraîchage de Benslimane–Berrechid.',
        heroMetrics: [
          { label: 'Poids régional & national', value: '~4 % PIB · 11,7 % VA agr.' },
          { label: 'Provinces motrices', value: 'Sidi Bennour · Settat · El Jadida' },
          { label: 'Exposition à l’IA', value: 'Faible à CT · Robotique 2035' },
        ],
        lenses: {
          overview: {
            summary:
              '11,7 % de la VA agricole nationale et ~2,05 M d’habitants ruraux : céréales (Doukkala-Chaouia), élevage (30 % de la VA primaire, souk 6 ha à Sidi Bennour) et pêche.',
            metric: '11,7 % VA agr. · ~2,05 M ruraux',
          },
          exposure: {
            summary:
              'Capteurs hydriques, imagerie satellite (OCP/UM6P) et suivi du bétail par vision avant la vague robotique de 2035 ; ouvrières saisonnières exposées sans formation.',
            metric: 'Agritech · Robotique 2035',
          },
          territory: {
            summary:
              'Sidi Bennour & Settat (céréales, souk 6 ha), El Jadida & Mohammedia (pêche atlantique), Benslimane & Berrechid (maraîchage, volaille, forêts).',
            metric: '6 bassins ruraux & côtiers',
          },
        },
        kpis: [
          {
            factor: '01 · Poids économique régional',
            value: '11,7 % VA',
            label: 'VA agricole nationale (~4 % PIB · ~2,05 M ruraux)',
            context:
              '3,7 % du PIB en 2024 (19 436 MDh), 1 263 042 ha SAU, 41,4 MJT et 30 % de VA via l’élevage',
          },
          {
            factor: '02 · Exposition à l’IA & robotique',
            value: '2035 · 2,9 M',
            label: 'Agritech & froid aujourd’hui · Robotique 2035',
            context:
              'Capteurs sol/météo, vision troupeaux et prévision halieutique ; choc sécheresse (-79,9 % légumineuses)',
          },
          {
            factor: '03 · Vulnérabilité emploi & Settat',
            value: '21,5 %',
            label: 'Chômage à Settat · 67,6 % informel national',
            context:
              'Ouvrières saisonnières vulnérables à la mécanisation ; légumineuses à Settat : 205,9k → 15,2k qx',
          },
          {
            factor: '04 · Besoin de formation & compétences',
            value: '56 990 ha',
            label: 'Goutte-à-goutte (sur 168 238 ha) · Génération Green',
            context:
              'Agronomes, techniciens irrigation/élevage, 220 groupements terroir & traçabilité coopérative',
          },
        ],
        provinces: [
          {
            id: 'sidi_bennour',
            name: 'Sidi Bennour',
            intensity: 'core',
            roleTag: 'Doukkala irriguée & Élevage',
            focus:
              'Cœur céréalier et périmètres irrigués des Doukkala ; abrite le plus grand marché aux bestiaux du Maroc (6 ha) au sein d’un élevage générant 30 % de la VA primaire.',
            aiImpact:
              'Suivi sanitaire du cheptel par vision artificielle, rationnement optimisé et pilotage satellitaire de l’irrigation créent des postes de techniciens agro-tech.',
          },
          {
            id: 'settat',
            name: 'Settat',
            intensity: 'core',
            roleTag: 'Céréales Chaouia & Terroir',
            focus:
              'Grand bassin céréalier et ovins (race Sardi) touché par le stress hydrique (légumineuses passées de 205,9k à 15,2k qx) avec 21,5 % de chômage.',
            aiImpact:
              'Capteurs hydriques et prévision de rendement (OCP/UM6P) réduisent le pilotage empirique ; les travailleurs saisonniers non formés risquent le déclassement.',
          },
          {
            id: 'el_jadida',
            name: 'El Jadida',
            intensity: 'core',
            roleTag: 'Pêche maritime & Aquaculture',
            focus:
              'Flottes côtières et artisanales sur la façade atlantique, logistique portuaire de débarquement, aquaculture côtière et grandes cultures Doukkala.',
            aiImpact:
              'Prévision IA de biomasse et météo marine, optimisation de la chaîne du froid aux ports et montée des métiers de traçabilité en coopérative.',
          },
          {
            id: 'mohammedia',
            name: 'Mohammedia',
            intensity: 'core',
            roleTag: 'Port de pêche & Logistique côtière',
            focus:
              'Activité halieutique côtière et artisanale, halle aux poissons et logistique de froid alimentant le Grand Casablanca.',
            aiImpact:
              'Réduction des pertes au débarquement grâce aux capteurs de chaîne du froid et à la gestion numérisée des flux de coopératives.',
          },
          {
            id: 'benslimane',
            name: 'Benslimane',
            intensity: 'core',
            roleTag: 'Maraîchage, Aviculture & Forêts',
            focus:
              'Zone majeure de maraîchage, d’élevage avicole/bovin, d’espaces forestiers et agro-pastoraux à proximité de la métropole.',
            aiImpact:
              'Détection précoce des maladies en élevage avicole/bovin et pilotage précis de l’eau sous serre valorisent les diplômés en agronomie et IAV/OFPPT.',
          },
          {
            id: 'berrechid',
            name: 'Berrechid',
            intensity: 'core',
            roleTag: 'Maraîchage & Élevage intensif',
            focus:
              'Plaine maraîchère (part des 0,99 MT régionaux), élevage bovin laitier et aviculture structurée entre Settat et Casablanca.',
            aiImpact:
              'Capteurs d’humidité du sol et automatisation du rationnement déplacent l’embauche vers la maintenance de systèmes irrigués et la gestion de données.',
          },
          {
            id: 'mediouna',
            name: 'Médiouna',
            intensity: 'secondary',
            roleTag: 'Ceinture verte périurbaine',
            focus:
              'Cultures maraîchères et élevage périurbain en circuit court vers Casablanca, soumis à une forte pression foncière.',
            aiImpact:
              'Agriculture de précision sur petites parcelles intensives et traçabilité sanitaire pour la grande distribution métropolitaine.',
          },
          {
            id: 'nouaceur',
            name: 'Nouaceur',
            intensity: 'secondary',
            roleTag: 'Agriculture périurbaine',
            focus:
              'Exploitations céréalières et laitières résiduelles en bordure des zones logistiques et industrielles.',
            aiImpact:
              'Transition progressive de la main-d’œuvre rurale vers les services techniques ou la logistique agricole mécanisée.',
          },
          {
            id: 'casablanca',
            name: 'Casablanca',
            intensity: 'emerging',
            roleTag: 'R&D Agritech & Coopératives',
            focus:
              'Sièges d’écosystèmes agritech (OCP Group / UM6P), négoce agricole et 22 unités sanitaires de valorisation reliées aux 18 produits de terroir.',
            aiImpact:
              'Conception de modèles satellitaires, prévision climatique et plateformes de conseil IA diffusées vers les campagnes sous Génération Green.',
          },
        ],
        aiImpactSplit: {
          sectionTitle: 'Comment l’IA transforme les métiers du secteur primaire',
          sectionLead:
            'Répartition claire entre tâches manuelles menacées, métiers agricoles augmentés et nouveaux profils techniques portés par Génération Green.',
          automatedLabel: 'Tâches automatisées (Risque)',
          automatedItems: [
            'Désherbage, récolte manuelle et gestes saisonniers répétitifs si la mécanisation progresse sans formation',
            'Estimation empirique des besoins en eau sans capteurs sol/météo dans la Chaouia et les Doukkala',
            'Comptage manuel du bétail, saisie papier des rations et suivi non tracé aux ports de débarquement',
          ],
          transformedLabel: 'Métiers transformés (Copilote IA)',
          transformedItems: [
            'Agriculteurs & éleveurs assistés par imagerie satellite (OCP/UM6P) et capteurs d’irrigation intelligente',
            'Pêcheurs côtiers et marayeurs guidés par la prévision biomasse/météo et l’optimisation de la chaîne du froid',
            'Vétérinaires & chefs d’élevage épaulés par la vision par ordinateur pour détecter précocement les maladies',
          ],
          createdLabel: 'Nouveaux métiers créés (Opportunités)',
          createdItems: [
            'Techniciens en agriculture de précision, drones et micro-irrigation intelligente (56 990 ha équipés)',
            'Spécialistes santé animale connectée et gestion de données de troupeaux (Sidi Bennour / Berrechid)',
            'Gestionnaires de coopératives, responsables traçabilité portuaire et valorisation des 18 produits de terroir',
          ],
          tensionTitle: 'Qui est exposé vs qui gagne ?',
          tensionText:
            'Les travailleurs saisonniers manuels (notamment les femmes rurales, dans un cadre à 67,6 % informel) risquent une baisse de demande si la mécanisation s’accélère sans reconversion ; à l’inverse, les jeunes diplômés en agronomie et filières professionnelles gagnent en débouchés grâce à la digitalisation de Génération Green.',
        },
        beforeAfter: {
          moduleTitle: 'Transformation type (2000–2023 vs 2023–2035)',
          moduleLead:
            'Comparaison entre la trajectoire historique (Plan Maroc Vert, 4,1 % du PIB) et l’ère climatique, agritech (OCP/UM6P) et robotique 2035.',
          before: {
            periodLabel: '2000–2023',
            workplaceExample: 'Exploitation de Chaouia-Settat (4,1 % PIB · 19 771 MDh en 2023)',
            tasks:
              'Pilotage à l’intuition de l’irrigation, croissance peu créatrice d’emplois (élasticité -0,04) puis choc sécheresse (-79,9 % de légumineuses entre 2020–21 et 2022–23).',
            tools:
              'Extension de la micro-irrigation sous Plan Maroc Vert (2008–2018) et lancement de 30 projets terroir (60 MDh, 220 groupements).',
            skills:
              'Main-d’œuvre manuelle saisonnière concentrée dans les plaines et les ports sans outillage prédictif.',
          },
          after: {
            periodLabel: '2023–2035',
            workplaceExample: 'Ferme connectée, élevage Sidi Bennour & port El Jadida (Génération Green)',
            tasks:
              'Gestion de précision de l’eau, détection précoce des maladies du bétail (30 % de la VA primaire), traçabilité des captures et valorisation des 4 IGP.',
            tools:
              'Capteurs météo/sol, imagerie satellite (OCP/UM6P), vision par ordinateur sur troupeaux, prévision halieutique et chaîne du froid optimisée.',
            skills:
              'Agronomes, techniciens agro-tech, gestionnaires des 54 projets solidaires (34 495 bénéficiaires) et maintenance face à la vague robotique 2035.',
          },
        },
        territories: {
          sectionTitle: 'Settat vs Casablanca : lecture territoriale comparée',
          sectionLead:
            'Analyse des trois mêmes facteurs territoriaux : emploi local, impact concret de l’IA et frein prioritaire.',
          settat: {
            title: 'Settat, Sidi Bennour & bassins ruraux (1 263 042 ha SAU)',
            highlight: '21,5 % chômage · Élevage 30 % VA · Souk 6 ha',
            points: [
              {
                factor: 'Structure de l’emploi',
                text: 'Soutenant ~2,05 M d’habitants ruraux (41,4 MJT, 765 962 T céréales, 2,56 M ovins), Settat subit 21,5 % de chômage et une chute des légumineuses (205,9k → 15,2k qx), tandis que Sidi Bennour concentre l’élevage.',
              },
              {
                factor: 'Effet concret de l’IA',
                text: 'Capteurs d’irrigation, vision pour la santé du bétail et prévision halieutique (El Jadida) favorisent les techniciens qualifiés tout en exposant les saisonniers sans formation (67,6 % d’informel).',
              },
              {
                factor: 'Frein & priorité',
                text: 'Vulnérabilité hydrique et formation : étendre le goutte-à-goutte (56 990 ha sur 168 238 ha irrigables), former les femmes rurales et consolider les 54 projets solidaires (420 MDh).',
              },
            ],
          },
          casablanca: {
            title: 'Casablanca, Mohammedia & pôles d’appui',
            highlight: '3,7 % PIB régional · Pêche & Agritech OCP/UM6P',
            points: [
              {
                factor: 'Structure de l’emploi',
                text: 'Les services sont passés de 52 % (2000) à 60 % (2019), ramenant l’agriculture à ~4 % du PIB (3,7 % en 2024) tandis que Mohammedia et El Jadida ancrent la pêche côtière et la chaîne du froid.',
              },
              {
                factor: 'Effet concret de l’IA',
                text: 'OCP Group et l’UM6P déploient imagerie satellite et conseil IA à la ferme pendant que les halles et coopératives côtières digitalisent la traçabilité.',
              },
              {
                factor: 'Frein & priorité',
                text: 'Relier l’agritech métropolitaine et les 22 unités sanitaires agréées aux producteurs ruraux et aux 220 groupements avant la vague robotique 2035.',
              },
            ],
          },
        },
        groundVoices: [
          {
            location: 'Sidi Bennour & Settat',
            speakerOrCase: 'Souk de 6 ha & Élevage (30 % de la VA primaire)',
            quoteOrSummary:
              'Le plus grand marché aux bestiaux du Maroc (6 ha à Sidi Bennour) illustre le poids vital de l’élevage, alors que la sécheresse a fait chuter les légumineuses à Settat de 205,9k à 15,2k quintaux.',
            contextNote: 'Cas terrain · Doukkala–Chaouia',
          },
          {
            location: 'El Jadida & Mohammedia',
            speakerOrCase: 'Coopératives de pêche & chaîne du froid portuaire',
            quoteOrSummary:
              'La prévision de biomasse, la météo marine et le suivi connecté des chambres froides réduisent les pertes au débarquement et déplacent la valeur vers la gestion formelle de coopératives.',
            contextNote: 'Façade atlantique · Halieutique',
          },
          {
            location: 'Chaouia & Benslimane–Berrechid',
            speakerOrCase: 'Femmes saisonnières vs diplômés Génération Green',
            quoteOrSummary:
              'Sans accompagnement ni formation, les ouvrières agricoles saisonnières risquent l’éviction face à la mécanisation, tandis que les jeunes diplômés en agronomie captent les outils OCP/UM6P.',
            contextNote: 'Tension sociale · Inclusion rurale',
          },
        ],
        articlesSection: {
          title: 'Effets de l’IA, notes de terrain et sources sectorielles',
          lead:
            'Les trois mêmes axes d’analyse pour chaque secteur : emploi & territoire, outils d’IA/agritech, filières & cadre institutionnel.',
          items: [
            {
              id: 'prim-emploi',
              category: 'employment',
              categoryLabel: 'Emploi',
              sourceMeta: 'HCP, Comptes régionaux & Territoires · 4 min',
              title: '~4 % du PIB, 11,7 % de la VA agricole nationale et ~2,05 M d’habitants ruraux',
              excerpt:
                'Pourquoi réduire le primaire à la seule culture céréalière masque le poids décisif de l’élevage (30 % de la VA) et de la pêche atlantique.',
              fullText: [
                'Même si le secteur primaire représente ~4 % du PIB de Casablanca-Settat (3,7 % et 19 436 MDh en 2024 contre 4,1 % en 2023), il génère 11,7 % de la valeur ajoutée agricole nationale (11,3 % du primaire en 2024, 19,3 milliards de DH, 41,4 MJT) et fait vivre environ 2,05 millions d’habitants ruraux.',
                'La géographie productive combine les plaines céréalières et irriguées de Settat et Sidi Bennour (plus grand marché aux bestiaux du Maroc sur 6 ha ; 30 % de la VA primaire issue de l’élevage), la pêche côtière et artisanale à El Jadida et Mohammedia, ainsi que le maraîchage et l’aviculture à Benslimane et Berrechid.',
                'Frappée par une baisse de 79,9 % des légumineuses (205,9k à 15,2k qx à Settat), la main-d’œuvre saisonnière — particulièrement les femmes rurales — est exposée si la mécanisation et la vague robotique 2035 (2,9 M emplois nat.) s’installent sans formation.',
              ],
              keyTakeaway:
                'La transition doit protéger les ouvrières saisonnières (67,6 % d’informel) tout en formant les jeunes agronomes aux 6 bassins ruraux et côtiers.',
              references: [
                'HCP — Comptes régionaux 2023–2024 & Statistiques rurales (2,05 M habitants)',
                'Projections nationales sur l’automatisation physique (horizon 2035)',
              ],
            },
            {
              id: 'prim-outils',
              category: 'ai_tools',
              categoryLabel: 'IA & Outils',
              sourceMeta: 'Génération Green, OCP/UM6P & Ports · 3 min',
              title: 'Capteurs hydriques, vision sur troupeaux et prévision halieutique',
              excerpt:
                'Comment l’IA passe de l’imagerie satellite dans les Doukkala-Chaouia à l’optimisation du froid sur les quais d’El Jadida et Mohammedia.',
              fullText: [
                'Dans les plaines soumises au stress hydrique de Chaouia et Doukkala (1 263 042 ha de SAU, 56 990 ha en goutte-à-goutte), les capteurs sol/météo et l’imagerie satellitaire (OCP Group / UM6P) remplacent l’approximation par une gestion de l’eau assistée par techniciens.',
                'Dans l’élevage (2,56 M ovins, 768 490 bovins, 550 M L lait, 310 000 T viandes blanches), la vision par ordinateur et le suivi numérique des troupeaux détectent tôt les maladies et optimisent les rations alimentaires.',
                'Sur le littoral d’El Jadida et Mohammedia, la prévision IA de biomasse et de météo marine couplée à l’optimisation de la chaîne du froid réduit les pertes au débarquement et renforce la traçabilité des coopératives.',
              ],
              keyTakeaway:
                'L’agritech et la halieutique connectée créent une forte demande pour les techniciens d’irrigation, d’élevage et de traçabilité.',
              references: [
                'Génération Green 2020–2030 & initiatives Agritech OCP Group / UM6P',
                'Données régionales SAU (1 263 042 ha), irrigation (56 990 ha) & pêche côtière',
              ],
            },
            {
              id: 'prim-sources',
              category: 'sources',
              categoryLabel: 'Sources & Rapports',
              sourceMeta: 'Plan Agricole Régional & Terroir · 4 min',
              title: '18 produits de terroir (4 IGP), 54 projets solidaires (420 MDh) et 220 groupements',
              excerpt:
                'Bilan de la valorisation locale : 60 MDh dans le terroir (25 000 ha), 34 495 bénéficiaires solidaires et rôle des coopératives.',
              fullText: [
                'Le Plan Agricole Régional recense 18 produits de terroir — dont 4 IGP (Raisin Doukkali, Figue Ouled Frej, Piment Fort Zenata, Coing Oued El Maleh), le Smen Doukkali, le Mouton Sardi (420 000 têtes), la truffe blanche, la menthe, le miel (19 000 ruches) et l’olive noire ridée.',
                'Entre 2008 et 2019, 30 projets terroir (60 MDh investis à 80 % par l’État, 25 000 ha, 4 357 bénéficiaires) ont fait passer les groupements professionnels de 50 à 220 avec 22 unités sanitaires agréées.',
                'Parallèlement, l’agriculture solidaire mobilise 54 projets et 420 MDh pour 34 495 bénéficiaires : un rempart décisif pour structurer les coopératives face aux 33,6 % de jeunes NEET.',
              ],
              keyTakeaway:
                'Les 220 groupements terroir et 54 projets solidaires offrent le meilleur levier pour diffuser l’agritech dans les campagnes.',
              references: [
                'Plan Agricole Régional de Casablanca-Settat (18 produits de terroir & agriculture solidaire)',
                'Banque mondiale & HCP — Inclusion rurale et emplois (41,4 MJT · 19,3 Md DH)',
              ],
            },
          ],
        },
      },

      secondaire: {
        id: 'secondaire',
        shortName: 'Secondaire',
        fullTitle: 'Industrie, Énergie, Agro-industrie & BTP',
        subtitle:
          'Moteur structurel : 45,1 % de la VA secondaire nationale et 36,5 % du PIB régional',
        cardColorHex: '#4a607a',
        cardColorHoverHex: '#3e5168',
        image: './assets/aistudio/usine_et_industrie_1e3be117.jpg',
        imageAlt:
          'Atelier industriel et lignes de production dans la région de Casablanca-Settat',
        heroShiftSubtitle:
          'Pilier structurel de l’économie marocaine, Casablanca-Settat génère 45,1 % de la valeur ajoutée secondaire du pays (57,6 % de la valeur industrielle, ~400 000 ouvriers) et tire 36,5 % de son propre PIB de l’industrie, de l’énergie (Jorf Lasfar), de l’agro-industrie et du BTP.',
        heroMetrics: [
          { label: 'Poids régional & national', value: '36,5 % PIB · 45,1 % VA sec.' },
          { label: 'Corridors industriels', value: 'Casa · Nouaceur · Jorf Lasfar' },
          { label: 'Exposition à l’IA', value: 'Modérée (14–15 %) · Usine 4.0' },
        ],
        lenses: {
          overview: {
            summary:
              '36,5 % du PIB régional et 45,1 % de la VA secondaire nationale : aéronautique à Nouaceur (Midparc), chimie à Jorf Lasfar, agro-industrie et BTP.',
            metric: '36,5 % PIB · 45,1 % VA sec.',
          },
          exposure: {
            summary:
              'Maintenance prédictive, contrôle qualité par vision (41 usines), robotique et optimisation énergie/sécurité ; exposition 15 % auto et 14 % textile.',
            metric: '15 % auto · 14 % textile',
          },
          territory: {
            summary:
              'Casa–Mohammedia (industrie lourde), Nouaceur–Berrechid (aéro/auto en croissance), El Jadida/Jorf Lasfar & Settat, Sidi Bennour & Benslimane (agro).',
            metric: '4 corridors industriels',
          },
        },
        kpis: [
          {
            factor: '01 · Poids économique régional',
            value: '45,1 % VA',
            label: 'VA secondaire nat. · 36,5 % du PIB régional',
            context:
              '57,6 % de la valeur industrielle nationale (~400 000 ouvriers) : aéro, auto, chimie, agro & BTP',
          },
          {
            factor: '02 · Exposition à l’IA & automatisation',
            value: '14–15 %',
            label: 'Exposition (15 % auto · 14 % textile) · 41 usines',
            context:
              'Vision qualité, maintenance prédictive, robotique d’assemblage & optimisation énergétique',
          },
          {
            factor: '03 · Vulnérabilité emploi & Settat',
            value: '21,5 %',
            label: 'Chômage à Settat · Écart Casa–périphéries',
            context:
              'Décalage entre opérateurs d’atelier et techniciens recherchés ; Loi 65-99 (art. 66–68)',
          },
          {
            factor: '04 · Besoin de formation & compétences',
            value: '250k–480k/an',
            label: 'Objectif national (vs 22 000 diplômés)',
            context:
              'Forte demande en mécatronique, automates PLC, maintenance prédictive et sécurité BTP',
          },
        ],
        provinces: [
          {
            id: 'casablanca',
            name: 'Casablanca',
            intensity: 'core',
            roleTag: 'Industrie historique & Logistique',
            focus:
              'Manufacture lourde, chimie, zones logistico-industrielles (Aïn Sebaâ, Sidi Bernoussi) et sièges d’ingénierie et de BTP.',
            aiImpact:
              'Modernisation des usines existantes par capteurs prédictifs, vision qualité et pilotage énergétique des ateliers.',
          },
          {
            id: 'mohammedia',
            name: 'Mohammedia',
            intensity: 'core',
            roleTag: 'Chimie, Énergie & Zones industrielles',
            focus:
              'Pôle historique chimie/raffinage, énergie et plateformes logistico-industrielles reliées au corridor littoral.',
            aiImpact:
              'Optimisation IA de la consommation d’eau et d’énergie sur sites industriels lourds et surveillance sécurité.',
          },
          {
            id: 'nouaceur',
            name: 'Nouaceur',
            intensity: 'core',
            roleTag: 'Aéronautique (Midparc) & Auto',
            focus:
              'Corridor industriel à forte croissance : aéronautique à Midparc, câblage et composants automobiles de rang 1 et 2.',
            aiImpact:
              'Forte demande en techniciens mécatronique, automates PLC et contrôle qualité par vision pour superviser les cellules robotisées.',
          },
          {
            id: 'berrechid',
            name: 'Berrechid',
            intensity: 'core',
            roleTag: 'Corridor auto & Créations d’entreprises',
            focus:
              'Équipementiers automobiles, câblage, zones industrielles en expansion et rythme très soutenu de nouvelles créations d’entreprises.',
            aiImpact:
              'Recul des tâches manuelles répétitives d’emballage et d’assemblage au profit de la maintenance industrielle et du MES.',
          },
          {
            id: 'el_jadida',
            name: 'El Jadida (Jorf Lasfar)',
            intensity: 'core',
            roleTag: 'Phosphates, Engrais & Industrie portuaire',
            focus:
              'Plateforme industrielle portuaire de Jorf Lasfar : phosphates, engrais, chimie lourde, énergie et matériaux de construction.',
            aiImpact:
              'L’IA optimise les consommations électriques/hydriques massives, anticipe les pannes de turbines et renforce la sécurité des chantiers.',
          },
          {
            id: 'settat',
            name: 'Settat',
            intensity: 'core',
            roleTag: 'Matériaux de construction & Pôle régional',
            focus:
              'Pôle manufacturier régional (matériaux de construction, textile, sous-traitance) marqué par un taux de chômage de 21,5 %.',
            aiImpact:
              'Tension forte entre postes d’exécution existants et nouveaux profils techniques exigés par les usines ; priorité au reskilling local.',
          },
          {
            id: 'sidi_bennour',
            name: 'Sidi Bennour',
            intensity: 'secondary',
            roleTag: 'Agro-industrie (Sucre & Lait)',
            focus:
              'Transformation agro-industrielle ancrée dans les Doukkala : sucrerie (1,59 MT betterave régionale), lait, viandes et aliments du bétail.',
            aiImpact:
              'Automatisation des lignes d’embouteillage/conditionnement et contrôle qualité capteurs sur la chaîne agroalimentaire.',
          },
          {
            id: 'benslimane',
            name: 'Benslimane',
            intensity: 'secondary',
            roleTag: 'Agro-industrie & BTP',
            focus:
              'Unités de transformation alimentaire (viandes blanches/rouges, laiterie, provendes) et matériaux de construction.',
            aiImpact:
              'Suivi sanitaire automatisé en usine agroalimentaire et capteurs de sécurité sur chantiers BTP.',
          },
          {
            id: 'mediouna',
            name: 'Médiouna',
            intensity: 'emerging',
            roleTag: 'Matériaux, BTP & Entrepôts',
            focus:
              'Carrières, matériaux de construction, plateformes BTP et extension manufacturière périurbaine au sud de Casablanca.',
            aiImpact:
              'Gestion de flotte et maintenance prédictive des engins BTP ainsi que traçabilité des flux de matériaux.',
          },
        ],
        aiImpactSplit: {
          sectionTitle: 'Comment l’IA transforme les métiers du secteur secondaire',
          sectionLead:
            'Entre automatisation des gestes d’inspection/emballage et montée en puissance des techniciens PLC, mécatronique et énergie.',
          automatedLabel: 'Tâches automatisées (Risque)',
          automatedItems: [
            'Inspection visuelle manuelle en bout de chaîne remplacée par la détection de défauts par caméra IA',
            'Assemblage répétitif, câblage simple et emballage standard sur lignes robotisées (15 % auto, 14 % textile)',
            'Relevés manuels de consommation électrique, d’eau et fiches papier d’arrêt machine',
          ],
          transformedLabel: 'Métiers transformés (Copilote IA)',
          transformedItems: [
            'Techniciens de maintenance passant du dépannage curatif à la maintenance prédictive guidée par capteurs',
            'Opérateurs de production devenant superviseurs, programmeurs et dépanneurs de cellules automatisées',
            'Chefs de chantier BTP et responsables HSE assistés par capteurs de sécurité industrielle et gestion énergétique',
          ],
          createdLabel: 'Nouveaux métiers créés (Opportunités)',
          createdItems: [
            'Techniciens en mécatronique, automates programmables (PLC) et robotique industrielle (Midparc / Berrechid)',
            'Ingénieurs optimisation énergie & eau pour grands complexes industriels (Jorf Lasfar & Mohammedia)',
            'Intégrateurs de systèmes MES, analystes qualité vision et spécialistes sécurité chantiers IA',
          ],
          tensionTitle: 'Tension clé : le fossé de compétences entre usines et périphéries',
          tensionText:
            'Il existe un décalage croissant entre les ouvriers actuellement en poste sur les lignes et les profils techniques (PLC, mécatronique, données) que recrutent les usines — doublé d’un écart de reconversion entre le corridor Casablanca/Nouaceur et les pôles périphériques de Settat ou El Jadida.',
        },
        beforeAfter: {
          moduleTitle: 'Transformation type (2000–2023 vs 2023–2035)',
          moduleLead:
            'Comparaison entre l’atelier manufacturier classique et l’usine connectée (aéronautique, Jorf Lasfar, agro-industrie).',
          before: {
            periodLabel: '2000–2023',
            workplaceExample: 'Atelier textile, câblage ou usine de matériaux (Aïn Sebaâ / Settat)',
            tasks:
              'Contrôle visuel manuel en fin de ligne, maintenance uniquement après panne et comptage manuel des pertes énergie/eau.',
            tools:
              'Machines mécaniques ou semi-automatiques isolées, tableurs hebdomadaires et équipements de maintenance curative.',
            skills:
              'Exécution rapide de gestes répétitifs d’assemblage/emballage et réparation mécanique classique.',
          },
          after: {
            periodLabel: '2023–2035',
            workplaceExample: 'Unité 4.0 Midparc (Nouaceur), Jorf Lasfar ou agro-industrie Sidi Bennour',
            tasks:
              'Supervision de cellules robotisées, maintenance prédictive par capteurs, optimisation énergie/eau et surveillance sécurité BTP.',
            tools:
              'Vision artificielle, capteurs prédictifs, automates PLC, systèmes MES temps réel et pilotage énergétique IA.',
            skills:
              'Mécatronique, programmation PLC, diagnostic de données d’atelier et requalification encadrée (Loi 65-99 art. 66–68).',
          },
        },
        territories: {
          sectionTitle: 'Settat vs Casablanca : lecture territoriale comparée',
          sectionLead:
            'Analyse des trois mêmes facteurs territoriaux : emploi local, impact concret de l’IA et frein prioritaire.',
          settat: {
            title: 'Settat, El Jadida & pôles périphériques',
            highlight: '21,5 % chômage · Écart de reskilling industriel',
            points: [
              {
                factor: 'Structure de l’emploi',
                text: 'Settat, Sidi Bennour et El Jadida combinent industrie des matériaux, agro-industrie (sucre, lait) et plateforme lourde de Jorf Lasfar.',
              },
              {
                factor: 'Effet concret de l’IA',
                text: 'Réduction du travail répétitif (étude sur 41 usines) et optimisation eau/énergie à Jorf Lasfar, créant une forte exigence de profils techniques.',
              },
              {
                factor: 'Frein & priorité',
                text: 'Réduire l’écart de formation avec Casablanca/Nouaceur par des passerelles locales en mécatronique, PLC et sécurité BTP.',
              },
            ],
          },
          casablanca: {
            title: 'Casablanca, Mohammedia, Nouaceur & Berrechid',
            highlight: '45,1 % VA secondaire · Midparc & corridor auto',
            points: [
              {
                factor: 'Structure de l’emploi',
                text: 'Corridors à forte croissance (Midparc à Nouaceur, câblage auto et créations d’entreprises à Berrechid) et chimie/raffinage à Casa–Mohammedia.',
              },
              {
                factor: 'Effet concret de l’IA',
                text: 'Déploiement avancé du contrôle qualité par vision, de la maintenance prédictive et des cellules robotisées supervisées.',
              },
              {
                factor: 'Frein & priorité',
                text: 'Pénurie de profils PLC/MES et application des articles 66–68 de la Loi 65-99 pour reclasser les opérateurs d’assemblage.',
              },
            ],
          },
        },
        groundVoices: [
          {
            location: 'Nouaceur & Berrechid',
            speakerOrCase: 'Midparc Aéronautique & Corridor Automobile',
            quoteOrSummary:
              'La montée en cadence de Midparc et la vague de créations d’entreprises à Berrechid déplacent le recrutement de l’opérateur de câblage standard vers le technicien PLC et maintenance prédictive.',
            contextNote: 'Corridor de croissance · 15 % exposition auto',
          },
          {
            location: 'El Jadida (Jorf Lasfar) & Mohammedia',
            speakerOrCase: 'Complexes énergétiques, phosphates & BTP',
            quoteOrSummary:
              'Sur les sites à forte intensité énergétique de Jorf Lasfar et Mohammedia, les algorithmes optimisent d’abord la consommation d’eau, d’électricité et la prévention des incidents sécurité.',
            contextNote: 'Industrie lourde & énergie',
          },
          {
            location: 'Settat & Sidi Bennour',
            speakerOrCase: 'Atelier, agro-industrie & Loi 65-99 (art. 66–68)',
            quoteOrSummary:
              'Entre usines de transformation (sucre, lait) et ateliers de Settat (21,5 % de chômage), le Code du travail impose consultation et reclassement interne avant tout licenciement technologique.',
            contextNote: 'Reconversion & cadre légal',
          },
        ],
        articlesSection: {
          title: 'Effets de l’IA, notes de terrain et sources sectorielles',
          lead:
            'Les trois mêmes axes d’analyse pour chaque secteur : emploi & territoire, outils d’IA déployés, droit & formation.',
          items: [
            {
              id: 'sec-emploi',
              category: 'employment',
              categoryLabel: 'Emploi',
              sourceMeta: 'HCP, 41 usines & Corridors · 4 min',
              title: '45,1 % de la VA secondaire, 36,5 % du PIB régional et tension sur les profils',
              excerpt:
                'Du dynamisme de Nouaceur–Berrechid et Jorf Lasfar au déficit de requalification sur les lignes d’assemblage de Settat.',
              fullText: [
                'Casablanca-Settat est le moteur industriel du pays : 45,1 % de la valeur ajoutée secondaire nationale, 36,5 % de son propre PIB régional et 57,6 % de la valeur manufacturière (~400 000 ouvriers).',
                'Alors que Casablanca et Mohammedia abritent l’industrie lourde et la chimie, Nouaceur (Midparc aéronautique) et Berrechid (câblage auto et créations d’entreprises) tirent la croissance, complétés par les phosphates de Jorf Lasfar et l’agro-industrie de Sidi Bennour–Benslimane.',
                'L’étude économétrique sur 41 usines marocaines confirme une exposition modérée (15 % auto, 14 % textile) qui comprime les gestes répétitifs mais révèle une pénurie de techniciens PLC et mécatronique hors de Casablanca/Nouaceur.',
              ],
              keyTakeaway:
                'L’enjeu majeur n’est pas la disparition des usines, mais le décalage géographique et technique des compétences vers Settat et El Jadida.',
              references: [
                'Comptes régionaux HCP — 45,1 % VA secondaire nationale & 36,5 % PIB régional',
                'Étude économétrique sur 41 entreprises manufacturières marocaines (TEM Journal)',
              ],
            },
            {
              id: 'sec-outils',
              category: 'ai_tools',
              categoryLabel: 'IA & Outils',
              sourceMeta: 'Usine 4.0, Jorf Lasfar & BTP · 3 min',
              title: 'Vision qualité, maintenance prédictive et optimisation énergie/sécurité',
              excerpt:
                'Comment caméras IA, automates et capteurs réduisent les pannes, économisent l’eau à Jorf Lasfar et sécurisent le BTP.',
              fullText: [
                'Sur les lignes d’assemblage, le contrôle qualité par vision détecte les défauts en continu et la maintenance prédictive par capteurs réduit les arrêts imprévus, déplaçant les effectifs vers la mécatronique et les automates PLC.',
                'La robotisation des tâches répétitives d’assemblage et de conditionnement accroît le besoin d’opérateurs capables de programmer, superviser et dépanner des cellules automatisées.',
                'Dans les pôles énergivores comme Jorf Lasfar et Mohammedia ainsi que sur les chantiers BTP, l’IA optimise la consommation d’eau et d’électricité tout en renforçant la sécurité industrielle.',
              ],
              keyTakeaway:
                'La maîtrise des capteurs, automates PLC et systèmes de gestion énergétique devient la norme des sites industriels régionaux.',
              references: [
                'Données nationales d’exposition sectorielle : Automobile (15 %) & Textile (14 %)',
                'Initiatives Industrie 4.0, énergie et BTP Casablanca-Settat',
              ],
            },
            {
              id: 'sec-sources',
              category: 'sources',
              categoryLabel: 'Sources & Rapports',
              sourceMeta: 'Loi 65-99 & Formation · 4 min',
              title: 'Formation (250k–480k/an) & Loi 65-99 (art. 66–68) : protéger et reconvertir',
              excerpt:
                'Obligation légale de reclassement technologique et urgence de former des techniciens hors de la métropole.',
              fullText: [
                'Les articles 66 à 68 du Code du travail (Loi 65-99) encadrent strictement les suppressions de postes pour motif technologique : justification technique, consultation des représentants du personnel et recherche active de reclassement.',
                'Pour réduire le décalage entre ouvriers d’atelier et nouveaux profils techniques, l’objectif national de 250 000 à 480 000 personnes formées par an (contre 22 000 diplômés) doit cibler les bassins de Settat, Berrechid et El Jadida.',
                'Les conventions entre industriels (Midparc, agro-industrie, BTP) et centres OFPPT constituent le levier le plus direct pour prévenir le chômage technologique.',
              ],
              keyTakeaway:
                'La Loi 65-99 impose consultation et reclassement interne, rendant la formation continue prioritaire dans chaque bassin industriel.',
              references: [
                'Code du travail marocain — Loi n° 65-99 (articles 66–68)',
                'Banque mondiale, Maroc.ma & AvocatLib — Cadre juridique et compétences',
              ],
            },
          ],
        },
      },

      tertiaire: {
        id: 'tertiaire',
        shortName: 'Tertiaire',
        fullTitle: 'Services, Finance, Offshoring, Tech & Commerce',
        subtitle:
          '27,6 % de la VA tertiaire nationale · 86 % des entreprises actives concentrées à Casablanca',
        cardColorHex: '#52607d',
        cardColorHoverHex: '#445069',
        image: './assets/aistudio/Banques__assurances_et_bureaux_27ecc2cb.webp',
        imageAlt:
          'Tours et sièges bancaires et financiers dans le quartier d’affaires de Casablanca',
        heroShiftSubtitle:
          'Premier employeur urbain de la région, le tertiaire produit 27,6 % de la valeur ajoutée tertiaire nationale (63,3 % de la finance, 19e mondial BPO, 34,5 % des développeurs), mais 86 % des entreprises actives se concentrent dans la seule préfecture de Casablanca face à des expositions IA allant jusqu’à 30 %.',
        heroMetrics: [
          { label: 'Poids régional & concentration', value: '27,6 % VA tert. · 86 % Casa' },
          { label: 'Pôles clés', value: 'Casa · Mohammedia · Nouaceur' },
          { label: 'Exposition à l’IA', value: 'Élevée (22–30 %) · BPO & Finance' },
        ],
        lenses: {
          overview: {
            summary:
              '27,6 % de la VA tertiaire nationale, 63,3 % de la finance et 86 % des entités actives à Casablanca (CFC, CasaNearshore, Technopark, Marina).',
            metric: '27,6 % VA tert. · 86 % à Casa',
          },
          exposure: {
            summary:
              'Exposition maximale : ~30 % BPO/offshoring (Niveau 1 automatisé) et 22 % banque-assurance ; 78,3 % des devs utilisent déjà l’IA chaque jour.',
            metric: '~30 % BPO · 22 % Banque',
          },
          territory: {
            summary:
              'Casa (sièges, CFC, Technopark), Mohammedia & Nouaceur (aéroport/logistique), et commerce/tourisme local à El Jadida, Settat, Berrechid, Benslimane & Sidi Bennour.',
            metric: 'Casa métropole vs 6 provinces',
          },
        },
        kpis: [
          {
            factor: '01 · Poids économique régional',
            value: '27,6 % VA',
            label: 'VA tertiaire nat. · 86 % des entités à Casablanca',
            context:
              '63,3 % de la finance nationale, 19e mondial BPO, 34,5 % des devs et 93–95 % de PME',
          },
          {
            factor: '02 · Exposition à l’IA & automatisation',
            value: '22–30 %',
            label: 'BPO (~30 %) & Banque (22 %) · 78,3 % devs IA/jour',
            context:
              'Scripts Niveau 1, saisie factures, conformité/scoring exposés ; 91,1 % devs consultent l’IA avant Google',
          },
          {
            factor: '03 · Vulnérabilité emploi & territoires',
            value: '~40 %',
            label: 'Devs envisageant l’émigration · Alerte FNCAMO',
            context:
              'Pression sur centres d’appels/back-office à Casa vs commerce informel et PME dans les autres provinces',
          },
          {
            factor: '04 · Besoin de formation & compétences',
            value: '17,5 % prêts',
            label: 'Devs bien formés · Scores PME (4,7 / 4,4 / 4,2)',
            context:
              'Pénurie en gouvernance data, cybersécurité, KPO et adoption freinée dans les TPE/PME',
          },
        ],
        provinces: [
          {
            id: 'casablanca',
            name: 'Casablanca',
            intensity: 'core',
            roleTag: 'CasaNearshore, CFC, Technopark & Marina',
            focus:
              'Héberge 86 % des entreprises actives de la région : finance/assurance (63,3 % nat.), BPO/centres d’appels, startups logicielles, conseil et sièges sociaux.',
            aiImpact:
              'Chatbots Niveau 1 (~30 % BPO) et automatisation back-office (22 % banque) poussent vers le KPO, le support IT multilingue, la cybersécurité et la data.',
          },
          {
            id: 'nouaceur',
            name: 'Nouaceur',
            intensity: 'core',
            roleTag: 'Hub aéroportuaire Mohammed V & Logistique',
            focus:
              'Services aéroportuaires et aéronautiques autour de Mohammed V, plateformes logistiques internationales et services aux parcs industriels.',
            aiImpact:
              'Prévision de flux passagers/fret, automatisation du dédouanement documentaire et demande en analystes logistiques.',
          },
          {
            id: 'mohammedia',
            name: 'Mohammedia',
            intensity: 'core',
            roleTag: 'Logistique portuaire, Université & Services',
            focus:
              'Services portuaires et logistiques, tissu universitaire/recherche et relais tertiaires de l’axe Casa–Rabat.',
            aiImpact:
              'Retombées recherche/IA, gestion intelligente des flux portuaires et pression sur les profils juniors de gestion.',
          },
          {
            id: 'el_jadida',
            name: 'El Jadida',
            intensity: 'secondary',
            roleTag: 'Commerce, Éco-tourisme côtier & Services',
            focus:
              'Commerce de détail, commerce informel, administration publique, santé/éducation et tourisme côtier en croissance.',
            aiImpact:
              'Arrivée plus graduelle via paiements digitaux, plateformes e-commerce, gestion des stocks PME et réservation touristique.',
          },
          {
            id: 'settat',
            name: 'Settat',
            intensity: 'secondary',
            roleTag: 'Administration, Commerce & Jeunes diplômés',
            focus:
              'Services publics, université, commerce de proximité et tissu de PME locales confronté à 21,5 % de chômage provincial.',
            aiImpact:
              'Forte attente des PME en marketing digital (4,7) et cloud (4,4) mais manque d’outils en darija et d’accès aux réseaux BPO/tech de Casa.',
          },
          {
            id: 'berrechid',
            name: 'Berrechid',
            intensity: 'secondary',
            roleTag: 'Services aux entreprises & Commerce',
            focus:
              'Services B2B liés au corridor industriel, distribution régionale, banques de proximité et commerce local.',
            aiImpact:
              'Numérisation progressive de la facturation, de la comptabilité PME et du suivi logistique B2B.',
          },
          {
            id: 'benslimane',
            name: 'Benslimane',
            intensity: 'secondary',
            roleTag: 'Éco-tourisme & Services publics',
            focus:
              'Administration, éducation/santé, commerce local et essor de l’éco-tourisme vert entre Casablanca et Rabat.',
            aiImpact:
              'Adoption ciblée sur la promotion touristique numérique, les paiements électroniques et la gestion administrative.',
          },
          {
            id: 'sidi_bennour',
            name: 'Sidi Bennour',
            intensity: 'emerging',
            roleTag: 'Commerce rural, Informel & Services publics',
            focus:
              'Commerce de détail largement informel et en face-à-face, administration publique, santé et éducation.',
            aiImpact:
              'Impact IA plus lent qu’à Casablanca : entre d’abord par le mobile money, les plateformes d’e-commerce et l’inventaire simplifié.',
          },
          {
            id: 'mediouna',
            name: 'Médiouna',
            intensity: 'emerging',
            roleTag: 'Distribution périurbaine & Proximité',
            focus:
              'Commerce de détail périurbain, transport et services locaux reliés au sud de la métropole casablancaise.',
            aiImpact:
              'Digitalisation des livraisons du dernier kilomètre, paiements mobiles et outils comptables légers.',
          },
        ],
        aiImpactSplit: {
          sectionTitle: 'Comment l’IA transforme les métiers du secteur tertiaire',
          sectionLead:
            'Du choc immédiat sur les scripts BPO et la saisie bancaire jusqu’à l’arrivée progressive de l’e-commerce dans les provinces.',
          automatedLabel: 'Tâches automatisées (Risque)',
          automatedItems: [
            'Appels et tickets Niveau 1 à scripts figés à CasaNearshore via chatbots et assistants vocaux (~30 % BPO)',
            'Saisie de factures, traitement documentaire, contrôles de conformité simples et scoring crédit basique (22 % banque)',
            'Codage routinier junior et traductions simples remplacés par assistants de code et modèles multilingues',
          ],
          transformedLabel: 'Métiers transformés (Copilote IA)',
          transformedItems: [
            'Agents BPO évoluant vers le conseil client complexe, le KPO, le KYC et la supervision des bots (Concentrix, Intelcia, Majorel)',
            'Développeurs seniors gagnant en productivité (78,3 % utilisent l’IA/jour ; 91,1 % avant Google) tandis que la barre monte pour les juniors',
            'Commerçants et gérants de PME (Sidi Bennour, Settat, El Jadida) adoptant paiements digitaux, e-commerce et gestion de stocks',
          ],
          createdLabel: 'Nouveaux métiers créés (Opportunités)',
          createdItems: [
            'Superviseurs d’agents IA, spécialistes support IT multilingue (ITO/ESO) et gestionnaires de litiges complexes',
            'Experts en gouvernance des données, audit algorithmique (Loi 09-08) et cybersécurité bancaire à CFC',
            'Accompagnateurs cloud & marketing digital pour TPE/PME (besoins mesurés : 4,7 marketing / 4,4 cloud) avec outils en darija',
          ],
          tensionTitle: 'Fracture à double vitesse : CasaNearshore/CFC vs TPE/PME et provinces',
          tensionText:
            'Pendant que les grands groupes de Casablanca déploient chatbots en darija et IA de conformité (avec 40 % des devs tentés par l’émigration et l’alerte de l’UMT-FNCAMO sur le BPO), les 93–95 % de TPE/PME peinent face aux coûts d’adoption et au manque d’outils adaptés dans les villes moyennes.',
        },
        beforeAfter: {
          moduleTitle: 'Transformation type (2000–2023 vs 2023–2035)',
          moduleLead:
            'Comparaison entre le modèle classique des services/centres d’appels et l’économie augmentée à Casablanca et dans les provinces.',
          before: {
            periodLabel: '2000–2023',
            workplaceExample: 'Centre d’appels CasaNearshore / Back-office bancaire & commerce local',
            tasks:
              'Traitement d’appels Niveau 1 sur scripts fixes, saisie manuelle de factures et dossiers KYC, codage sans assistant et commerce de détail papier.',
            tools:
              'CRM basiques, tableurs Excel, recherche Google classique pour les développeurs et caisse physique en province.',
            skills:
              'Rapidité d’exécution, respect de scripts standard ou comptabilité manuelle répétitive.',
          },
          after: {
            periodLabel: '2023–2035',
            workplaceExample: 'Pôle KPO/ITO, banque CFC (86 % des entités à Casa) & PME digitalisée',
            tasks:
              'Résolution de litiges complexes, supervision de chatbots en darija, gouvernance data/cybersécurité et vente omnicanale en province.',
            tools:
              'Assistants vocaux/chatbots, OCR et scoring automatisés (Loi 09-08), copilotes de code (91,1 % avant Google) et paiements/stocks cloud.',
            skills:
              'Esprit critique face aux résultats de l’IA, négociation complexe, cybersécurité, conformité et marketing digital PME.',
          },
        },
        territories: {
          sectionTitle: 'Settat vs Casablanca : lecture territoriale comparée',
          sectionLead:
            'Analyse des trois mêmes facteurs territoriaux : emploi local, impact concret de l’IA et frein prioritaire.',
          settat: {
            title: 'Settat, El Jadida, Sidi Bennour & PME des provinces',
            highlight: '93–95 % PME · Commerce de proximité & tourisme',
            points: [
              {
                factor: 'Structure de l’emploi',
                text: 'Commerce de détail, secteur informel, administration publique, santé/éducation et éco-tourisme côtier (El Jadida, Benslimane) avec 21,5 % de chômage à Settat.',
              },
              {
                factor: 'Effet concret de l’IA',
                text: 'Pénétration plus lente dans les commerces en face-à-face, démarrant par l’e-commerce, les paiements digitaux et les outils de stock (scores 152 PME : marketing 4,7 / cloud 4,4).',
              },
              {
                factor: 'Frein & priorité',
                text: 'Coût d’adoption, maturité des données et manque d’outils en darija : priorité aux formations pratiques abordables pour TPE/PME et jeunes diplômés.',
              },
            ],
          },
          casablanca: {
            title: 'Casablanca (CFC, CasaNearshore, Technopark) & Axe Mohammedia–Nouaceur',
            highlight: '86 % des entités actives · 63,3 % finance · 34,5 % devs',
            points: [
              {
                factor: 'Structure de l’emploi',
                text: 'Casablanca abrite 86 % des entreprises actives régionales (banques, assureurs, BPO, startups), épaulée par l’aéroport Mohammed V (Nouaceur) et les services portuaires/universitaires (Mohammedia).',
              },
              {
                factor: 'Effet concret de l’IA',
                text: 'Exposition directe (~30 % BPO, 22 % banque) : recul du Niveau 1 et de la saisie, pivot KPO/ITO et 78,3 % d’usage quotidien de l’IA chez les développeurs.',
              },
              {
                factor: 'Frein & priorité',
                text: 'Seuls 17,5 % des devs jugent leur formation suffisante (~40 % songent à émigrer) et l’UMT/FNCAMO exige une reconversion BPO encadrée par la Loi 65-99.',
              },
            ],
          },
        },
        groundVoices: [
          {
            location: 'CasaNearshore (Casablanca)',
            speakerOrCase: 'Syndicat FNCAMO / UMT vs pivot KPO & ITO',
            quoteOrSummary:
              'La FNCAMO (affiliée UMT) alerte sur le ralentissement des recrutements sous l’effet combiné de l’IA, des restrictions françaises sur le démarchage et du retour au GMT, exigeant des plans de reconversion avant tout licenciement.',
            contextNote: 'Voix syndicale · ~30 % exposition BPO',
          },
          {
            location: 'CFC & Technopark (Casablanca)',
            speakerOrCase: 'Banques (63,3 %) & Développeurs (34,5 %)',
            quoteOrSummary:
              'Les banques déploient chatbots en darija, scoring PME et conformité sous contrôle humain (Loi 09-08), tandis que 78,3 % des devs utilisent l’IA au quotidien mais ~40 % envisagent de partir.',
            contextNote: 'Écosystème finance & tech',
          },
          {
            location: 'Settat, El Jadida & Sidi Bennour',
            speakerOrCase: 'Étude sur 152 PME & Commerce de proximité',
            quoteOrSummary:
              'Hors de la préfecture de Casablanca (qui concentre 86 % des sociétés), l’IA arrive d’abord par les paiements électroniques, les plateformes et la demande forte en marketing digital (4,7) et cloud (4,4).',
            contextNote: 'Réalité des villes moyennes',
          },
        ],
        articlesSection: {
          title: 'Effets de l’IA, notes de terrain et sources sectorielles',
          lead:
            'Les trois mêmes axes d’analyse pour chaque secteur : emploi & territoire, outils d’IA déployés, droit & formation.',
          items: [
            {
              id: 'tert-emploi',
              category: 'employment',
              categoryLabel: 'Emploi',
              sourceMeta: 'HCP, BPO & State of Dev · 4 min',
              title: '27,6 % de la VA tertiaire nationale, 86 % des entités à Casa et choc BPO',
              excerpt:
                'Pourquoi l’hyper-concentration à Casablanca (CFC, CasaNearshore) contraste avec le commerce de proximité dans les 6 autres provinces.',
              fullText: [
                'Le secteur tertiaire génère 27,6 % de la valeur ajoutée tertiaire du Maroc et concentre 86 % des entreprises actives de la région dans la seule préfecture de Casablanca (63,3 % de la finance nationale, 34,5 % des développeurs, 19e mondial en AI Readiness BPO 2026).',
                'À CasaNearshore et dans la banque-assurance, les bots Niveau 1 (~30 % d’exposition BPO) et l’automatisation documentaire (22 % banque) poussent les acteurs (Concentrix, Intelcia, Majorel, Outsourcia) vers le KPO, le KYC et l’ITO — pendant que la FNCAMO réclame une reconversion nationale.',
                'En parallèle, Mohammedia et Nouaceur s’appuient sur la logistique aéroportuaire (Mohammed V) et portuaire, tandis qu’El Jadida, Settat, Berrechid, Benslimane et Sidi Bennour reposent sur le commerce, les services publics et l’éco-tourisme.',
              ],
              keyTakeaway:
                'Reconvertir les postes Niveau 1 à Casablanca tout en aidant les TPE/PME provinciales à accéder aux outils numériques est la double priorité.',
              references: [
                'Comptes régionaux HCP — 27,6 % VA tertiaire & 86 % des entités à Casablanca',
                'Global Outsourcing AI Readiness Index 2026 & communiqués FNCAMO/UMT',
              ],
            },
            {
              id: 'tert-outils',
              category: 'ai_tools',
              categoryLabel: 'IA & Outils',
              sourceMeta: 'Banques CFC, Devs & 152 PME · 3 min',
              title: 'Assistants de code, chatbots darija et adoption graduelle dans le commerce local',
              excerpt:
                'Des copilotes utilisés avant Google par 91,1 % des développeurs aux paiements digitaux et gestion de stocks dans les villes moyennes.',
              fullText: [
                'Dans la finance et les assurances de CFC (Attijariwafa, BCP, Bank of Africa, CIH, CdM, SG, Wafa, RMA, Saham, AtlantaSanad), l’IA gère détection de fraude/AML, traitement de factures, scoring crédit PME et chatbots en darija, français et anglais.',
                'Chez les développeurs, 78,3 % utilisent l’IA chaque jour et 91,1 % avant Google : la productivité des seniors s’envole mais la barre d’entrée augmente pour les juniors.',
                'Dans les 93–95 % de PME (152 étudiées) et les commerces de Sidi Bennour, Settat et El Jadida, les coûts et le manque de données freinent l’adoption, qui passe d’abord par l’e-commerce, le paiement digital et l’inventaire (scores : marketing 4,7, cloud 4,4, formation 4,2).',
              ],
              keyTakeaway:
                'L’écart entre grands groupes de CFC et TPE/PME locales exige des outils simples, abordables et compatibles avec l’arabe/darija.',
              references: [
                'State of Dev in Morocco & étude empirique sur 152 PME de Casablanca-Settat',
                'Données locales d’offres d’emploi (skills_frequency.csv : ~600 offres)',
              ],
            },
            {
              id: 'tert-sources',
              category: 'sources',
              categoryLabel: 'Sources & Rapports',
              sourceMeta: 'Lois 65-99 / 09-08 & Formation · 4 min',
              title: 'Lois 65-99 / 09-08 et formation (22k → 250k–480k/an) : sécuriser la transition',
              excerpt:
                'Reclassement obligatoire en BPO, contrôle humain des algorithmes bancaires et rétention des ingénieurs.',
              fullText: [
                'Les articles 66–68 de la Loi 65-99 imposent justification, consultation syndicale et recherche de reclassement avant tout licenciement technologique dans les centres d’appels et back-offices.',
                'Dans le crédit, l’assurance et le tri de CVs, la Loi 09-08 sur les données personnelles garantit qu’aucune décision automatisée n’est prise sans intervention humaine.',
                'Enfin, passer de 22 000 à 250 000–480 000 personnes formées par an est décisif pour combler la pénurie (17,5 % de devs bien formés) et freiner l’émigration (~40 %).',
              ],
              keyTakeaway:
                'Loi 65-99, Loi 09-08 et formation massive forment le socle de protection et de montée en compétence du tertiaire.',
              references: [
                'Code du travail (Loi 65-99, art. 66–68) & Protection des données (Loi 09-08)',
                "Banque mondiale — Morocco's Jobs Landscape & presse économique (Médias24, le360)",
              ],
            },
          ],
        },
      },
    },
  },

  en: {
    order: ['primaire', 'secondaire', 'tertiaire'],
    landing: {
      sectionTitle: 'Sectors',
      sectionSubtitle:
        'All three economic sectors analyzed through the same 4 variables: regional weight, AI exposure, provincial breakdown, and training gap.',
      lenses: [
        { id: 'overview', label: 'Overview' },
        { id: 'exposure', label: 'AI Exposure' },
        { id: 'territory', label: 'Provinces & Territory' },
      ],
      exploreLabel: 'Explore',
      compareButtonLabel: 'Compare all 3 sectors',
    },
    detail: {
      backToSectors: 'Back to Sectors',
      switcherAriaLabel: 'Switch economic sector',
      heroBadgeLabel: 'Structural shift 2000–2035',
      kpiSectionAria: '4 consistent studied factors',
      provinceSectionTitle: 'Interactive Territorial Map across all 9 Provinces & Prefectures',
      provinceSectionLead:
        'Select any province or prefecture on the schematic map or filter strip to see where economic activity concentrates and how AI reshapes local jobs.',
      provinceIntensityLabels: {
        core: 'Core driver',
        secondary: 'Supporting zone',
        emerging: 'Local hub',
      },
      provinceHubLabel: 'Local hubs & activities',
      provinceAiImpactLabel: 'AI impact on local jobs',
      mapRegionLabel: 'Casablanca-Settat (9 entities)',
      oceanLabel: 'Atlantic Ocean',
      periodToggleAria: 'Compare before and after AI',
      beforeTabLabel: '2000–2023',
      afterTabLabel: '2023–2035',
      workplaceLabel: 'Typical workplace',
      tasksLabel: 'Daily tasks',
      toolsLabel: 'Tools & technology',
      skillsLabel: 'Required skills',
      groundVoicesTitle: 'Local Reality & Ground Voices',
      groundVoicesLead:
        'Field snapshots, regional markets, and union or industry perspectives across Casablanca-Settat provinces.',
      articleFilters: [
        { id: 'all', label: 'All' },
        { id: 'employment', label: 'Employment' },
        { id: 'ai_tools', label: 'AI & Tools' },
        { id: 'sources', label: 'Sources & Reports' },
      ],
      readArticleLabel: 'Read full brief',
      closeModalLabel: 'Close reader',
      takeawayLabel: 'Regional takeaway',
      referencesLabel: 'Referenced sources',
      nextSectorPrefix: 'Next sector:',
      emptyArticlesText: 'No briefs available in this category.',
    },
    comparison: {
      title: 'Compare the 3 Sectors in Casablanca-Settat',
      subtitle:
        'Direct side-by-side matrix using identical variables: regional weight, AI exposure, provincial breakdown, skills gap, and legal safeguards.',
      backToSectors: 'Back to Sectors',
      criterionHeader: 'Studied Variable',
      openSectorLabel: 'Open sector brief',
      rows: [
        {
          criterion: '01 · Regional GDP Contribution (2024, M DH)',
          primaire: {
            lead: '19,436 M DH',
            note: '(down from 19,771 M DH in 2023)',
          },
          secondaire: {
            lead: '189,916 M DH',
            note: '(up from 176,047 M DH in 2023)',
          },
          tertiaire: {
            lead: '244,637 M DH',
            note: '(up from 226,350 M DH in 2023)',
          },
        },
        {
          criterion: '02 · Share of Regional GDP (2024, %)',
          primaire: {
            lead: '3.7%',
            note: '(of 520,894 M DH total regional GDP)',
          },
          secondaire: {
            lead: '36.5%',
            note: '(of 520,894 M DH total regional GDP)',
          },
          tertiaire: {
            lead: '47.0%',
            note: '(of 520,894 M DH total regional GDP)',
          },
        },
        {
          criterion: '03 · Share of National Sector VA (%)',
          primaire: {
            lead: '10.3%',
            note: '(2022 HCP; ~11.3% in original graphic)',
          },
          secondaire: {
            lead: '45.9%',
            note: '(2024 HCP; 45.1% in 2022)',
          },
          tertiaire: {
            lead: '27.6%',
            note: '(2022 HCP)',
          },
        },
        {
          criterion: '04 · AI & Automation Exposure Level',
          primaire: {
            lead: 'Low (near-term software)',
            body: '— physical/sensor-led wave (smart irrigation, livestock vision, 2035 robotics)',
          },
          secondaire: {
            lead: 'Moderate',
            body: '— ~15% auto, ~14% textile (predictive maintenance, vision defect control, robotics)',
          },
          tertiaire: {
            lead: 'High',
            body: '— ~30% BPO/offshoring, ~22% finance (Tier-1 GenAI chatbots, OCR/scoring, 78.3% daily dev AI use)',
          },
        },
        {
          criterion: '05 · Core Provincial Hubs',
          primaire:
            'Sidi Bennour (livestock), Settat (cereals/legumes), El Jadida & Mohammedia (fishing), Benslimane & Berrechid (market gardening)',
          secondaire:
            'Casablanca & Mohammedia (heavy/refining), Nouaceur (Midparc) & Berrechid, Jorf Lasfar & Settat (phosphates/materials), Sidi Bennour & Benslimane (agro)',
          tertiaire:
            'Casablanca (CFC, CasaNearshore, Technopark, Marina), Mohammedia & Nouaceur (airport/logistics), other 6 provinces (retail & eco-tourism)',
        },
        {
          criterion: '06 · Priority Skills Gap',
          primaire:
            'Agronomy/vocational tech, smart-irrigation engineering, livestock tech & port traceability',
          secondaire:
            'Mechatronics, PLC automation, predictive maintenance & BTP safety tech',
          tertiaire: {
            body: 'AI supervision, KPO/ITO, data governance & cybersecurity',
            note: '(17.5% of devs feel ready)',
          },
        },
        {
          criterion: '07 · Primary Workforce Tension',
          primaire: {
            body: 'Seasonal & rural female workers facing displacement',
            note: '(67.6% informality)',
          },
          secondaire: {
            body: 'Skills mismatch between shop-floor workers and technical hires',
            note: '(Settat/El Jadida)',
          },
          tertiaire: {
            body: 'Union warnings in BPO',
            note: '(UMT–FNCAMO)',
            after: '& ~40% developer emigration',
          },
        },
        {
          criterion: '08 · Key Legal / Policy Safeguards',
          primaire: {
            body: 'Generation Green framework & solidarity projects',
            note: '(54 projects)',
          },
          secondaire: {
            body: 'Labor Code',
            note: '(Law 65-99, Art. 66–68)',
          },
          tertiaire: {
            body: 'Labor Code & Data Protection',
            note: '(Law 65-99; Law 09-08, human review of AI scoring)',
          },
        },
      ],
    },
    sectors: {
      primaire: {
        id: 'primaire',
        shortName: 'Primary',
        fullTitle: 'Agriculture, Livestock, Fishing & Resources',
        subtitle:
          '~4% of regional GDP, yet 11.7% of Morocco’s agricultural VA and ~2.05M rural residents',
        cardColorHex: '#3f6a58',
        cardColorHoverHex: '#345849',
        image: './src/assets/images/agriculture_chaouia_settat_1797532815064.jpg',
        imageAlt:
          'Fertile Chaouia-Settat agricultural plains with drip irrigation and crop monitoring drone',
        heroShiftSubtitle:
          'Even though the primary sector accounts for only ~4% of Casablanca-Settat’s GDP (3.7% / 19,436M DH in 2024), it generates 11.7% of Morocco’s national agricultural value added and supports ~2.05 million rural inhabitants across Doukkala–Chaouia cereals, Sidi Bennour livestock (30% of primary VA), Atlantic fishing in El Jadida–Mohammedia, and market gardening in Benslimane–Berrechid.',
        heroMetrics: [
          { label: 'Regional & National Share', value: '~4% GDP · 11.7% Agr. VA' },
          { label: 'Driving Provinces', value: 'Sidi Bennour · Settat · El Jadida' },
          { label: 'AI Exposure Level', value: 'Low near-term · 2035 Robotics' },
        ],
        lenses: {
          overview: {
            summary:
              '11.7% of Morocco’s agricultural VA and ~2.05M rural residents: Doukkala–Chaouia cereals, livestock (30% of primary VA, 6-ha market in Sidi Bennour), and Atlantic fishing.',
            metric: '11.7% Agr. VA · ~2.05M rural',
          },
          exposure: {
            summary:
              'Smart soil/weather irrigation, satellite crop imaging (OCP/UM6P), livestock vision & port cold-chain AI ahead of 2035 robotics; seasonal workers exposed without training.',
            metric: 'Agritech · 2035 Robotics',
          },
          territory: {
            summary:
              'Sidi Bennour & Settat (cereals, 6-ha market), El Jadida & Mohammedia (maritime fishing), Benslimane & Berrechid (market gardening, poultry, forestry).',
            metric: '6 rural & coastal basins',
          },
        },
        kpis: [
          {
            factor: '01 · Regional Economic Weight',
            value: '11.7% VA',
            label: 'National agricultural VA (~4% GDP · ~2.05M rural)',
            context:
              '3.7% regional GDP in 2024 (19,436M DH), 1,263,042 ha SAU, 41.4M workdays & 30% VA from livestock',
          },
          {
            factor: '02 · AI & Robotics Exposure',
            value: '2035 · 2.9M',
            label: 'Smart sensors & vision now · 2035 robotics wave',
            context:
              'Precision irrigation, herd tracking & fishing forecasts; drought shock (-79.9% legumes)',
          },
          {
            factor: '03 · Settat & Workforce Vulnerability',
            value: '21.5%',
            label: 'Settat unemployment · 67.6% national informality',
            context:
              'Seasonal manual workers (rural women) face lower demand without training; Settat legumes 205.9k → 15.2k qx',
          },
          {
            factor: '04 · Training & Skills Gap',
            value: '56,990 ha',
            label: 'Drip-irrigated (of 168,238 ha) · Generation Green',
            context:
              'Agronomists, agro-tech technicians, 220 terroir groups & port cooperative traceability roles',
          },
        ],
        provinces: [
          {
            id: 'sidi_bennour',
            name: 'Sidi Bennour',
            intensity: 'core',
            roleTag: 'Doukkala Irrigated Plains & Livestock',
            focus:
              'Cereal heartland and irrigated perimeters; hosts Morocco’s largest livestock market (6 ha) as livestock generates 30% of the primary sector’s added value.',
            aiImpact:
              'Computer-vision herd health tracking and feed-ratio optimization create demand for agro-tech technicians over purely manual farmhands.',
          },
          {
            id: 'settat',
            name: 'Settat',
            intensity: 'core',
            roleTag: 'Chaouia Cereals & Livestock',
            focus:
              'Cereal heartland and Sardi sheep farming hit by severe drought (legumes dropped from 205.9k to 15.2k quintals) amid 21.5% unemployment.',
            aiImpact:
              'Soil/weather sensors and satellite imagery shift water management away from guesswork, while untrained seasonal workers face displacement.',
          },
          {
            id: 'el_jadida',
            name: 'El Jadida',
            intensity: 'core',
            roleTag: 'Maritime Fishing & Aquaculture',
            focus:
              'Atlantic coastal and artisanal fishing fleets, port landing logistics, coastal aquaculture, and Doukkala crop production.',
            aiImpact:
              'AI-assisted biomass/weather forecasting and cold-chain optimization reduce port waste and lift cooperative traceability roles.',
          },
          {
            id: 'mohammedia',
            name: 'Mohammedia',
            intensity: 'core',
            roleTag: 'Coastal Fishing & Port Logistics',
            focus:
              'Maritime coastal/artisanal fishing, landing port logistics, and cold-chain supply serving metropolitan Casablanca.',
            aiImpact:
              'Cold-chain monitoring and digital cooperative management reduce post-landing spoilage and formalize port supply workflows.',
          },
          {
            id: 'benslimane',
            name: 'Benslimane',
            intensity: 'core',
            roleTag: 'Market Gardening, Poultry & Forestry',
            focus:
              'Major market gardening (maraîchage), poultry/cattle breeding, and forestry/agro-pastoral zones bordering urban markets.',
            aiImpact:
              'Automated barn climate monitoring and early poultry/cattle disease detection create opportunities for vocational and agronomy graduates.',
          },
          {
            id: 'berrechid',
            name: 'Berrechid',
            intensity: 'core',
            roleTag: 'Market Gardening & Dairy/Poultry',
            focus:
              'Intensive vegetable production (part of 0.99 MT regional output), poultry farms, and cattle breeding linking Settat and Casablanca.',
            aiImpact:
              'Smart drip irrigation and automated feed/yield tracking raise demand for irrigation technicians and farm data coordinators.',
          },
          {
            id: 'mediouna',
            name: 'Médiouna',
            intensity: 'secondary',
            roleTag: 'Peri-urban Green Belt',
            focus:
              'Short-circuit market gardening and peri-urban livestock supplying Casablanca’s food markets under urban land pressure.',
            aiImpact:
              'Precision water scheduling on compact plots and digital farm-to-retail traceability.',
          },
          {
            id: 'nouaceur',
            name: 'Nouaceur',
            intensity: 'secondary',
            roleTag: 'Peri-urban Farming',
            focus:
              'Remaining cereal and dairy farms alongside fast-expanding industrial and airport logistics zones.',
            aiImpact:
              'Gradual shift of rural workers into mechanized agri-logistics or technical support roles.',
          },
          {
            id: 'casablanca',
            name: 'Casablanca',
            intensity: 'emerging',
            roleTag: 'Agritech R&D & Terroir Units',
            focus:
              'Agritech R&D linkages (OCP Group / UM6P), agricultural trade, and 22 certified processing units supporting 18 regional terroir products.',
            aiImpact:
              'Satellite yield forecasting and farm-level AI advisory models built in urban labs and deployed across rural provinces under Generation Green.',
          },
        ],
        aiImpactSplit: {
          sectionTitle: 'How AI Changes Jobs in the Primary Sector',
          sectionLead:
            'Comparing automated routine farm tasks against sensor-assisted agriculture, livestock vision, port cold-chain roles, and Generation Green careers.',
          automatedLabel: 'Automated Tasks (Risk)',
          automatedItems: [
            'Seasonal manual weeding, harvesting, and repetitive sorting if mechanization scales without training',
            'Guesswork irrigation scheduling without soil/weather sensors across water-stressed Chaouia and Doukkala plains',
            'Manual herd counting, paper feed logs, and untracked port landing tallies',
          ],
          transformedLabel: 'Transformed Roles (AI Copilot)',
          transformedItems: [
            'Farmers and irrigators assisted by satellite imagery (OCP/UM6P) and smart drip-irrigation alerts',
            'Livestock managers using computer vision and herd-tracking to detect disease early and optimize feed ratios',
            'Coastal fishers and port cooperatives using AI biomass/weather forecasts and cold-chain optimization',
          ],
          createdLabel: 'New Roles Created (Opportunities)',
          createdItems: [
            'Precision agriculture & smart-irrigation technicians (56,990 ha drip-equipped) under Generation Green',
            'Agro-tech livestock health and yield-monitoring specialists (Sidi Bennour & Berrechid)',
            'Formal cooperative managers, port traceability coordinators, and IGP terroir value-chain leads',
          ],
          tensionTitle: 'Who is exposed vs. who gains?',
          tensionText:
            'Seasonal manual workers (especially rural women, across a 67.6% informal labor market) face lower demand if mechanization scales without training; young graduates in agronomy and vocational institutes gain new opportunities through Generation Green digitalization.',
        },
        beforeAfter: {
          moduleTitle: 'Typical Shift (2000–2023 vs 2023–2035)',
          moduleLead:
            'Comparing the historical trajectory (Plan Maroc Vert, 4.1% of GDP) with climate stress, precision agritech, livestock vision, and 2035 robotics.',
          before: {
            periodLabel: '2000–2023',
            workplaceExample: 'Chaouia-Settat farm (4.1% regional GDP · 19,771M DH in 2023)',
            tasks:
              'Guesswork irrigation, jobless growth (-0.04 employment elasticity), and severe drought contraction (-79.9% regional legumes between 2020–21 and 2022–23).',
            tools:
              'Micro-irrigation expansion under Plan Maroc Vert (2008–2018) and 30 terroir projects (60M DH, 220 producer groups).',
            skills:
              'Seasonal manual farmhand labor and traditional livestock/fishing routines without predictive software.',
          },
          after: {
            periodLabel: '2023–2035',
            workplaceExample: 'Smart farm, Sidi Bennour livestock hub & El Jadida port (Generation Green)',
            tasks:
              'Technician-assisted precision irrigation, early livestock disease detection (30% primary VA), cold-chain loss reduction, and terroir labeling.',
            tools:
              'Soil/weather sensors, satellite imagery (OCP/UM6P), livestock computer vision, biomass/weather forecasts, and cold-chain optimization.',
            skills:
              'Agronomy/vocational graduates, smart-irrigation engineers, cooperative traceability managers, and maintenance ahead of 2035 robotics.',
          },
        },
        territories: {
          sectionTitle: 'Settat vs Casablanca: Comparative Territorial Lens',
          sectionLead:
            'Analyzing the exact same three territorial factors: local employment structure, concrete AI impact, and priority bottleneck.',
          settat: {
            title: 'Settat, Sidi Bennour & Rural/Coastal Basins (1,263,042 ha SAU)',
            highlight: '21.5% unemp. · Livestock 30% VA · 6-ha Market',
            points: [
              {
                factor: 'Employment Structure',
                text: 'Supporting ~2.05M rural inhabitants (41.4M workdays, 765,962 T cereals, 2.56M sheep), Settat faces 21.5% unemployment and a legume drop (205.9k → 15.2k qx), while Sidi Bennour anchors livestock.',
              },
              {
                factor: 'Concrete AI Impact',
                text: 'Smart irrigation, herd vision, and El Jadida fishing forecasts favor agro-tech technicians while putting untrained seasonal workers (especially rural women) at risk.',
              },
              {
                factor: 'Bottleneck & Priority',
                text: 'Water scarcity and training access: expand drip irrigation (56,990 ha of 168,238 ha irrigable), upskill seasonal workers, and scale 54 solidarity projects (420M DH).',
              },
            ],
          },
          casablanca: {
            title: 'Casablanca, Mohammedia & Metropolitan Support Hubs',
            highlight: '3.7% Regional GDP · Coastal Fishing & OCP/UM6P',
            points: [
              {
                factor: 'Employment Structure',
                text: 'Services rose from 52% (2000) to 60% (2019), lowering agriculture to ~4% of GDP (3.7% in 2024) while Mohammedia and El Jadida drive port fishing and cold-chain logistics.',
              },
              {
                factor: 'Concrete AI Impact',
                text: 'OCP Group and UM6P pilot satellite crop monitoring and farm AI advisory while Atlantic port cooperatives digitize cold-chain traceability.',
              },
              {
                factor: 'Bottleneck & Priority',
                text: 'Connect metropolitan agritech and 22 certified processing units to the 220 producer groups before the 2035 physical robotics wave.',
              },
            ],
          },
        },
        groundVoices: [
          {
            location: 'Sidi Bennour & Settat',
            speakerOrCase: '6-ha Livestock Market & 30% of Primary VA',
            quoteOrSummary:
              'Hosting Morocco’s largest livestock market (6 ha in Sidi Bennour), livestock delivers 30% of primary VA—critical buffer as drought slashed Settat legumes from 205.9k to 15.2k quintals.',
            contextNote: 'Field case · Doukkala–Chaouia',
          },
          {
            location: 'El Jadida & Mohammedia',
            speakerOrCase: 'Maritime Fishing & Port Cold-Chain',
            quoteOrSummary:
              'AI-assisted biomass/weather forecasting and cold-chain optimization curb landing waste, shifting value toward formal cooperative management and traceability.',
            contextNote: 'Atlantic coast · Fisheries',
          },
          {
            location: 'Chaouia & Benslimane–Berrechid',
            speakerOrCase: 'Seasonal Women Workers vs Generation Green Graduates',
            quoteOrSummary:
              'Without training, seasonal manual workers (especially rural women) face shrinking demand under mechanization, while young agronomy graduates capture Generation Green digital roles.',
            contextNote: 'Workforce tension · Rural inclusion',
          },
        ],
        articlesSection: {
          title: 'AI Effects, Field Briefs & Sector Sources',
          lead:
            'The exact same three analytical tracks across every sector: employment & territory, AI/agritech tools, and value chains/policy.',
          items: [
            {
              id: 'prim-emploi',
              category: 'employment',
              categoryLabel: 'Employment',
              sourceMeta: 'HCP Regional Accounts & Provinces · 4 min',
              title: '~4% of Regional GDP, 11.7% of National Agricultural VA & ~2.05M Rural Residents',
              excerpt:
                'Why framing the primary sector as farming alone misses livestock (30% of VA), Atlantic fishing, and market gardening.',
              fullText: [
                'Even though the primary sector accounts for ~4% of Casablanca-Settat’s GDP (3.7% / 19,436M DH in 2024 vs 4.1% in 2023), it represents 11.7% of Morocco’s national agricultural value added (11.3% primary VA in 2024, 41.4M workdays) and supports roughly 2.05 million rural inhabitants.',
                'Activity spans Doukkala–Chaouia cereals and Sidi Bennour’s 6-ha livestock market (30% of primary VA), Atlantic coastal/artisanal fishing in El Jadida and Mohammedia, and market gardening/poultry in Benslimane and Berrechid.',
                'Hit by a -79.9% drought drop in legumes (Settat plunging from 205.9k to 15.2k qx), seasonal manual workers—especially rural women in a 67.6% informal market—risk displacement ahead of 2035 robotics (2.9M national jobs) unless training scales up.',
              ],
              keyTakeaway:
                'Rural upskilling must protect seasonal workers while linking agronomy graduates to smart irrigation, livestock tech, and fishing cooperatives.',
              references: [
                'HCP — Regional Accounts 2023–2024 & Rural Demographics (~2.05M residents)',
                'National projections on physical automation & 2.9M at-risk jobs (2035 horizon)',
              ],
            },
            {
              id: 'prim-outils',
              category: 'ai_tools',
              categoryLabel: 'AI & Tools',
              sourceMeta: 'Generation Green, OCP/UM6P & Ports · 3 min',
              title: 'Smart Irrigation Sensors, Livestock Computer Vision & Fishing Supply Chains',
              excerpt:
                'How satellite water monitoring in Chaouia–Doukkala, herd tracking, and port cold-chain AI reshape daily work.',
              fullText: [
                'Across 1,263,042 ha SAU (56,990 ha drip-irrigated), AI-driven weather/soil sensors and satellite imagery (OCP Group / UM6P) replace guesswork irrigation with technician-assisted water optimization.',
                'In livestock (2.56M sheep, 768,490 cattle, 550M L milk, 310,000 T poultry), computer vision and herd-tracking detect disease early and optimize feed ratios.',
                'Along the El Jadida and Mohammedia coast, AI biomass/weather forecasts and cold-chain logistics cut landing waste and raise demand for cooperative traceability managers.',
              ],
              keyTakeaway:
                'Precision sensors, herd-tracking vision, and port cold-chain tools turn Generation Green digitalization into technician opportunities.',
              references: [
                'Generation Green 2020–2030 & OCP Group / UM6P Agritech',
                'Regional SAU (1,263,042 ha), drip irrigation (56,990 ha) & coastal fisheries data',
              ],
            },
            {
              id: 'prim-sources',
              category: 'sources',
              categoryLabel: 'Sources & Reports',
              sourceMeta: 'Regional Agricultural Plan & Terroir · 4 min',
              title: '18 Terroir Products (4 PGIs), 54 Solidarity Projects (420M DH) & 220 Groups',
              excerpt:
                'Full value-chain baseline: 60M DH in terroir (25,000 ha), 34,495 solidarity beneficiaries, and 22 certified units.',
              fullText: [
                'The Regional Agricultural Plan covers 18 terroir products—including 4 PGIs (Doukkali Grape, Ouled Frej Fig, Zenata Hot Pepper, Oued El Maleh Quince), Smen Doukkali, Sardi Sheep (420,000 head), honey (19,000 hives), white truffle, mint, and black olive.',
                'Between 2008 and 2019, 30 terroir projects (60M DH, 80% state-funded, 25,000 ha, 4,357 beneficiaries) grew producer groups from 50 to 220 with 22 certified processing units.',
                'Meanwhile, solidarity agriculture mobilizes 54 projects and 420M DH for 34,495 beneficiaries—a critical anchor against 33.6% national NEET rates.',
              ],
              keyTakeaway:
                'Certified PGI value chains, 220 producer groups, and 54 solidarity projects root rural employment across provinces.',
              references: [
                'Casablanca-Settat Regional Agricultural Plan (18 terroir products & solidarity agriculture)',
                'World Bank & HCP — Rural inclusion and employment (41.4M workdays · 19.3B DH)',
              ],
            },
          ],
        },
      },

      secondaire: {
        id: 'secondaire',
        shortName: 'Secondary',
        fullTitle: 'Industry, Energy, Agro-Industry & Construction',
        subtitle:
          'Structural powerhouse: 45.1% of Morocco’s secondary-sector VA and 36.5% of regional GDP',
        cardColorHex: '#4a607a',
        cardColorHoverHex: '#3e5168',
        image: './assets/aistudio/usine_et_industrie_1e3be117.jpg',
        imageAlt: 'Industrial manufacturing floor and production lines in Casablanca-Settat',
        heroShiftSubtitle:
          'Casablanca-Settat is Morocco’s structural industrial powerhouse, generating 45.1% of national secondary-sector value added (57.6% of manufacturing value, ~400,000 workers) and deriving 36.5% of its own regional GDP from manufacturing, energy (Jorf Lasfar), agro-industry, and construction (BTP).',
        heroMetrics: [
          { label: 'Regional & National Share', value: '36.5% GDP · 45.1% Sec. VA' },
          { label: 'Industrial Corridors', value: 'Casa · Nouaceur · Jorf Lasfar' },
          { label: 'AI Exposure Level', value: 'Moderate (14–15%) · Industry 4.0' },
        ],
        lenses: {
          overview: {
            summary:
              '36.5% of regional GDP and 45.1% of national secondary VA: Midparc aerospace in Nouaceur, Berrechid auto, Jorf Lasfar chemicals, agro-industry, and BTP.',
            metric: '36.5% GDP · 45.1% Sec. VA',
          },
          exposure: {
            summary:
              'Predictive maintenance, vision defect detection (41 plants), robotics, and energy/BTP safety AI; 15% auto and 14% textile exposure.',
            metric: '15% auto · 14% textile',
          },
          territory: {
            summary:
              'Casa–Mohammedia (heavy/refining), Nouaceur–Berrechid (high-growth corridors), Jorf Lasfar & Settat, Sidi Bennour & Benslimane (agro-processing).',
            metric: '4 industrial corridors',
          },
        },
        kpis: [
          {
            factor: '01 · Regional Economic Weight',
            value: '45.1% VA',
            label: 'National secondary VA · 36.5% regional GDP',
            context:
              '57.6% national industrial value (~400,000 workers): aerospace, auto, phosphates, agro & BTP',
          },
          {
            factor: '02 · AI & Automation Exposure',
            value: '14–15%',
            label: 'Exposure (15% auto · 14% textile) · 41 plants',
            context:
              'Vision QC, predictive maintenance, automated assembly cells & energy/safety optimization',
          },
          {
            factor: '03 · Settat & Workforce Vulnerability',
            value: '21.5%',
            label: 'Settat unemployment · Core-periphery reskilling gap',
            context:
              'Mismatch between existing floor workers and technical hires; Law 65-99 (Art. 66–68)',
          },
          {
            factor: '04 · Training & Skills Gap',
            value: '250k–480k/yr',
            label: 'National training target (vs 22k graduates)',
            context:
              'Demand for mechatronics, PLC programmers, predictive maintenance & BTP safety tech',
          },
        ],
        provinces: [
          {
            id: 'casablanca',
            name: 'Casablanca',
            intensity: 'core',
            roleTag: 'Legacy Plants & Logistics Zones',
            focus:
              'Heavy manufacturing, chemicals, industrial-logistics districts (Aïn Sebaâ, Sidi Bernoussi), and major BTP/engineering headquarters.',
            aiImpact:
              'Retrofitting legacy plants with sensor-driven predictive maintenance, vision defect control, and automated energy tracking.',
          },
          {
            id: 'mohammedia',
            name: 'Mohammedia',
            intensity: 'core',
            roleTag: 'Chemicals, Refining & Energy',
            focus:
              'Chemicals/refining heritage, energy hubs, and coastal industrial-logistics corridors.',
            aiImpact:
              'AI optimizes high-volume power and water consumption and monitors plant safety compliance.',
          },
          {
            id: 'nouaceur',
            name: 'Nouaceur',
            intensity: 'core',
            roleTag: 'Aerospace (Midparc) & Auto',
            focus:
              'High-growth industrial corridor anchored by Midparc aerospace, automotive wiring/components, and precision machining.',
            aiImpact:
              'Shifts headcount from visual inspection to mechatronics, PLC programming, and automated cell supervision.',
          },
          {
            id: 'berrechid',
            name: 'Berrechid',
            intensity: 'core',
            roleTag: 'Auto Corridor & New Firms',
            focus:
              'Automotive wiring/components hubs and fast-rising new business registrations driving industrial spillover south of Casablanca.',
            aiImpact:
              'Automation trims routine assembly and packaging while increasing demand for PLC/maintenance technicians.',
          },
          {
            id: 'el_jadida',
            name: 'El Jadida (Jorf Lasfar)',
            intensity: 'core',
            roleTag: 'Phosphates, Fertilizers & Heavy Port Industry',
            focus:
              'Jorf Lasfar port-linked heavy industry: phosphates/fertilizers, chemicals, power generation, and building materials.',
            aiImpact:
              'AI optimizes massive power and water consumption, prevents unplanned downtime, and enhances industrial safety.',
          },
          {
            id: 'settat',
            name: 'Settat',
            intensity: 'core',
            roleTag: 'Building Materials & Regional Hub',
            focus:
              'Building materials and regional manufacturing hubs facing a 21.5% provincial unemployment rate.',
            aiImpact:
              'Sharp mismatch between current floor workers and new technical profiles widens the reskilling gap versus Casa/Nouaceur.',
          },
          {
            id: 'sidi_bennour',
            name: 'Sidi Bennour',
            intensity: 'secondary',
            roleTag: 'Agro-Industrial Processing',
            focus:
              'Large-scale agro-industrial transformation (sugar refining from 1.59 MT regional beet, dairy, meat processing, animal feed).',
            aiImpact:
              'Automated packaging lines and sensor-driven food quality/cold-storage monitoring.',
          },
          {
            id: 'benslimane',
            name: 'Benslimane',
            intensity: 'secondary',
            roleTag: 'Agro-Industry & Construction',
            focus:
              'Meat, poultry, dairy, and feed processing units alongside regional construction materials.',
            aiImpact:
              'Automated processing controls and AI safety monitoring on industrial and construction sites.',
          },
          {
            id: 'mediouna',
            name: 'Médiouna',
            intensity: 'emerging',
            roleTag: 'Building Materials & Warehousing',
            focus:
              'Building materials, quarries, BTP logistics, and peri-urban industrial warehousing.',
            aiImpact:
              'Predictive fleet/equipment maintenance and automated inventory flow in regional BTP depots.',
          },
        ],
        aiImpactSplit: {
          sectionTitle: 'How AI Changes Jobs in the Secondary Sector',
          sectionLead:
            'Balancing vision-based quality control and robotics with mechatronics, PLC supervision, and industrial energy/safety roles.',
          automatedLabel: 'Automated Tasks (Risk)',
          automatedItems: [
            'Repetitive visual defect inspection on assembly lines replaced by camera-based vision systems',
            'Routine assembly, wiring subtasks, and manual packaging trimmed by automated cells (15% auto, 14% textile)',
            'Manual utility meter checks and reactive post-breakdown paper maintenance logs',
          ],
          transformedLabel: 'Transformed Roles (AI Copilot)',
          transformedItems: [
            'Maintenance crews shifting from reactive repairs to sensor-driven predictive maintenance',
            'Assembly operators upskilling to program, supervise, and troubleshoot automated robotic cells',
            'BTP and heavy-plant HSE managers using AI for industrial safety alerts and power/water efficiency',
          ],
          createdLabel: 'New Roles Created (Opportunities)',
          createdItems: [
            'Mechatronics, PLC automation, and robotics supervision technicians (Midparc / Berrechid)',
            'Industrial energy & water optimization engineers (Jorf Lasfar & Mohammedia)',
            'MES data integrators, vision QC specialists, and AI-enabled construction safety leads',
          ],
          tensionTitle: 'Key Tension: Floor-Worker Mismatch & Core–Periphery Reskilling Gap',
          tensionText:
            'Factories face a growing mismatch between existing shop-floor workers and the technical profiles (mechatronics, PLC, predictive maintenance) they are hiring—compounded by a sharp reskilling gap between Casablanca/Nouaceur and industrial peripheries like Settat or El Jadida.',
        },
        beforeAfter: {
          moduleTitle: 'Typical Shift (2000–2023 vs 2023–2035)',
          moduleLead:
            'Comparing legacy shop-floor routines with connected manufacturing in Nouaceur, Jorf Lasfar, and agro-industrial hubs.',
          before: {
            periodLabel: '2000–2023',
            workplaceExample: 'Assembly line, textile floor, or materials plant (Aïn Sebaâ / Settat)',
            tasks:
              'Manual end-of-line visual inspection, reactive maintenance only after breakdowns, and manual energy/scrap logs.',
            tools:
              'Standalone mechanical machines, weekly spreadsheets, and reactive repair toolkits.',
            skills:
              'Fast repetitive assembly/packaging execution and conventional mechanical troubleshooting.',
          },
          after: {
            periodLabel: '2023–2035',
            workplaceExample: 'Midparc aerospace (Nouaceur), Jorf Lasfar, or Sidi Bennour agro-plant',
            tasks:
              'Sensor-driven predictive maintenance, vision-based QC, automated cell supervision, and AI power/water/safety monitoring.',
            tools:
              'Computer vision cameras, predictive vibration/thermal sensors, PLC controllers, MES platforms, and energy AI.',
            skills:
              'Mechatronics, PLC programming, shop-floor data diagnostics, and protected redeployment under Law 65-99.',
          },
        },
        territories: {
          sectionTitle: 'Settat vs Casablanca: Comparative Territorial Lens',
          sectionLead:
            'Analyzing the exact same three territorial factors: local employment structure, concrete AI impact, and priority bottleneck.',
          settat: {
            title: 'Settat, El Jadida (Jorf Lasfar) & Industrial Peripheries',
            highlight: '21.5% unemp. · Reskilling Gap & Heavy Industry',
            points: [
              {
                factor: 'Employment Structure',
                text: 'Building materials and regional manufacturing in Settat, phosphates/fertilizers at Jorf Lasfar, and sugar/dairy agro-processing in Sidi Bennour.',
              },
              {
                factor: 'Concrete AI Impact',
                text: 'Automation trims routine tasks (41-plant study) while Jorf Lasfar deploys energy/water and safety AI, raising technical hiring standards.',
              },
              {
                factor: 'Bottleneck & Priority',
                text: 'Bridge the reskilling gap versus Casablanca/Nouaceur with local PLC, mechatronics, and industrial safety training.',
              },
            ],
          },
          casablanca: {
            title: 'Casablanca, Mohammedia, Nouaceur & Berrechid',
            highlight: '45.1% Secondary VA · Midparc & Berrechid Growth',
            points: [
              {
                factor: 'Employment Structure',
                text: 'Legacy manufacturing and chemicals in Casa–Mohammedia paired with fast-growing aerospace (Midparc) and auto corridors in Nouaceur–Berrechid.',
              },
              {
                factor: 'Concrete AI Impact',
                text: 'Rapid uptake of vision QC, predictive maintenance, and automated cells across Tier-1/Tier-2 suppliers.',
              },
              {
                factor: 'Bottleneck & Priority',
                text: 'Shortage of PLC/mechatronics technicians alongside Law 65-99 (Art. 66–68) internal redeployment for routine floor operators.',
              },
            ],
          },
        },
        groundVoices: [
          {
            location: 'Nouaceur & Berrechid',
            speakerOrCase: 'Midparc Aerospace & Fast-Growing Auto Corridor',
            quoteOrSummary:
              'With Midparc expanding and new business registrations surging in Berrechid, hiring is shifting decisively from routine assembly to mechatronics, PLC, and maintenance technicians.',
            contextNote: 'Growth corridor · 15% auto exposure',
          },
          {
            location: 'El Jadida (Jorf Lasfar) & Mohammedia',
            speakerOrCase: 'Phosphates, Power/Water AI & Industrial Safety',
            quoteOrSummary:
              'In high-energy hubs like Jorf Lasfar and Mohammedia, AI first delivers gains by optimizing massive power and water loads and flagging safety hazards in plants and construction.',
            contextNote: 'Heavy industry & BTP safety',
          },
          {
            location: 'Settat & Sidi Bennour',
            speakerOrCase: 'Shop-Floor Mismatch & Law 65-99 (Art. 66–68)',
            quoteOrSummary:
              'Closing the mismatch between existing floor workers in Settat/agro-plants and technical roles requires proactive training backed by Labor Code Art. 66–68 consultation and redeployment.',
            contextNote: 'Reskilling gap & labor law',
          },
        ],
        articlesSection: {
          title: 'AI Effects, Field Briefs & Sector Sources',
          lead:
            'The exact same three analytical tracks across every sector: employment & territory, AI tools deployed, and law/training.',
          items: [
            {
              id: 'sec-emploi',
              category: 'employment',
              categoryLabel: 'Employment',
              sourceMeta: 'HCP, 41 Plants & Corridors · 4 min',
              title: '45.1% of National Secondary VA, 36.5% Regional GDP & the Reskilling Divide',
              excerpt:
                'How Nouaceur–Berrechid, Jorf Lasfar, and Sidi Bennour agro-industry reshape blue-collar demand relative to Settat.',
              fullText: [
                'Casablanca-Settat is Morocco’s structural industrial powerhouse, generating 45.1% of national secondary-sector value added (57.6% of manufacturing value, ~400,000 workers) and accounting for 36.5% of its own regional GDP.',
                'Heavy manufacturing and chemicals anchor Casablanca and Mohammedia, aerospace (Midparc) and auto corridors drive Nouaceur and Berrechid, Jorf Lasfar leads phosphates and port industry, and Sidi Bennour–Benslimane process sugar, dairy, and meat.',
                'An econometric study of 41 Moroccan plants confirms moderate exposure (15% auto, 14% textile): routine assembly drops while mechatronics, PLC, and maintenance jobs expand—exposing a reskilling gap in Settat and El Jadida.',
              ],
              keyTakeaway:
                'Industrial AI shifts demand from repetitive inspection and packaging to PLC, mechatronics, and maintenance—requiring decentralized training.',
              references: [
                'HCP Regional Accounts — 45.1% national secondary VA & 36.5% regional GDP',
                'Econometric study of 41 Moroccan manufacturing firms (TEM Journal)',
              ],
            },
            {
              id: 'sec-outils',
              category: 'ai_tools',
              categoryLabel: 'AI & Tools',
              sourceMeta: 'Industry 4.0, Jorf Lasfar & BTP · 3 min',
              title: 'Predictive Maintenance, Vision QC, Robotics & Energy/Safety Optimization',
              excerpt:
                'From vision defect detection on assembly lines to water/power optimization at Jorf Lasfar and safety monitoring in BTP.',
              fullText: [
                'Vision-based defect detection and sensor-driven predictive maintenance curb unplanned assembly downtime, shifting headcount from repetitive visual checks toward mechatronics and PLC technicians.',
                'Automated cells trim routine assembly and packaging while elevating demand for operators who can program, supervise, and troubleshoot robotics.',
                'In energy-intensive complexes (Jorf Lasfar, Mohammedia) and BTP sites, AI optimizes electricity and water usage while monitoring industrial safety.',
              ],
              keyTakeaway:
                'Sensor diagnostics, PLC supervision, and energy/safety analytics define the core technical toolkit across regional plants.',
              references: [
                'National sectoral exposure metrics: Automotive (15%) & Textiles (14%)',
                'Regional Industry 4.0, energy optimization & BTP initiatives',
              ],
            },
            {
              id: 'sec-sources',
              category: 'sources',
              categoryLabel: 'Sources & Reports',
              sourceMeta: 'Law 65-99 & Training · 4 min',
              title: 'Training (250k–480k/yr) & Law 65-99 (Art. 66–68): Closing the Shop-Floor Gap',
              excerpt:
                'Mandatory technological redeployment rules and scaling technical institutes outside Casablanca and Nouaceur.',
              fullText: [
                'Morocco’s Labor Code (Law 65-99, Articles 66–68) mandates technical justification, employee-representative consultation, and active internal redeployment before technological layoffs.',
                'Combined with the national goal to expand training from 22,000 graduates to 250,000–480,000 learners per year, employers in Settat, Berrechid, and El Jadida have strong incentives to upskill shop-floor staff.',
                'Targeted partnerships with OFPPT and Midparc/agro-industrial clusters help bridge the core–periphery technical gap.',
              ],
              keyTakeaway:
                'Law 65-99 redeployment duties paired with local vocational reskilling protect existing factory workers during Industry 4.0 adoption.',
              references: [
                'Moroccan Labor Code — Law No. 65-99 (Articles 66–68)',
                'World Bank, Maroc.ma & AvocatLib — Legal and workforce insights',
              ],
            },
          ],
        },
      },

      tertiaire: {
        id: 'tertiaire',
        shortName: 'Tertiary',
        fullTitle: 'Services, Finance, Offshoring, Tech & Commerce',
        subtitle:
          '27.6% of Morocco’s tertiary VA · 86% of active corporate entities concentrated in Casablanca',
        cardColorHex: '#52607d',
        cardColorHoverHex: '#445069',
        image: './assets/aistudio/Banques__assurances_et_bureaux_27ecc2cb.webp',
        imageAlt:
          'Banking and financial towers in Casablanca Finance City business district',
        heroShiftSubtitle:
          'The region’s largest urban employer generates 27.6% of Morocco’s tertiary-sector value added (63.3% of national finance, 19th globally in BPO, 34.5% of devs), while housing 86% of active corporate entities inside Casablanca prefecture alone—creating sharp AI exposure gaps across provinces.',
        heroMetrics: [
          { label: 'Regional Share & Concentration', value: '27.6% Tert. VA · 86% Casa' },
          { label: 'Core & Provincial Hubs', value: 'Casa · Mohammedia · Nouaceur' },
          { label: 'AI Exposure Level', value: 'Highest (22–30%) · BPO & Finance' },
        ],
        lenses: {
          overview: {
            summary:
              '27.6% of national tertiary VA, 63.3% of finance, and 86% of regional corporate entities inside Casablanca (CFC, CasaNearshore, Technopark, Marina).',
            metric: '27.6% Tert. VA · 86% Casa',
          },
          exposure: {
            summary:
              'Steepest exposure: ~30% BPO/offshoring (Tier-1 bots) and 22% banking/insurance; 78.3% of developers use AI daily.',
            metric: '~30% BPO · 22% Finance',
          },
          territory: {
            summary:
              'Casablanca (HQs/CFC/BPO), Mohammedia & Nouaceur (Mohammed V airport/logistics), and retail/tourism across El Jadida, Settat, Berrechid, Benslimane & Sidi Bennour.',
            metric: 'Metro HQs vs 6 provinces',
          },
        },
        kpis: [
          {
            factor: '01 · Regional Economic Weight',
            value: '27.6% VA',
            label: 'National tertiary VA · 86% entities in Casa',
            context:
              '63.3% national finance, 19th globally BPO, 34.5% of Moroccan devs & 93–95% SMEs',
          },
          {
            factor: '02 · AI & Automation Exposure',
            value: '22–30%',
            label: 'BPO (~30%) & Finance (22%) · 78.3% devs AI/day',
            context:
              'Tier-1 scripts, invoices, compliance & basic credit scoring exposed; 91.1% devs use AI before Google',
          },
          {
            factor: '03 · Workforce & Territorial Vulnerability',
            value: '~40%',
            label: 'Devs eyeing emigration · FNCAMO BPO alert',
            context:
              'Call-center & back-office contraction in Casa vs informal retail and SME gaps in provinces',
          },
          {
            factor: '04 · Training & Skills Gap',
            value: '17.5% ready',
            label: 'Devs feel trained · SME scores (4.7 / 4.4 / 4.2)',
            context:
              'Demand for data governance, cybersecurity, KPO advisory & affordable SME digital tools',
          },
        ],
        provinces: [
          {
            id: 'casablanca',
            name: 'Casablanca',
            intensity: 'core',
            roleTag: 'CasaNearshore, Marina, Technopark & CFC',
            focus:
              'Houses 86% of the region’s active corporate entities: finance & insurance (63.3% nat.), BPO/call centers, software startups, consulting, and corporate HQs.',
            aiImpact:
              'GenAI bots automate Tier-1 scripts (~30% BPO) and OCR/scoring cuts back-office tasks (22% finance), pushing hiring to KPO, data governance, and cybersecurity.',
          },
          {
            id: 'nouaceur',
            name: 'Nouaceur',
            intensity: 'core',
            roleTag: 'Mohammed V Airport & Aviation Services',
            focus:
              'Airport and aviation services centered on Mohammed V International Airport, freight logistics, and industrial park support.',
            aiImpact:
              'Passenger/cargo flow forecasting and automated customs documentation reshape airport and logistics coordination roles.',
          },
          {
            id: 'mohammedia',
            name: 'Mohammedia',
            intensity: 'core',
            roleTag: 'Logistics & University/Research Spillovers',
            focus:
              'Port-linked logistics services, university/research spillovers, and tertiary corridors linking Casablanca and Rabat.',
            aiImpact:
              'Research-to-tech spillovers lift data analytics demand while automating routine logistics paperwork.',
          },
          {
            id: 'el_jadida',
            name: 'El Jadida',
            intensity: 'secondary',
            roleTag: 'Retail, Public Services & Coastal Tourism',
            focus:
              'Retail trade, informal commerce, public administration, education, healthcare, and growing coastal/eco-tourism.',
            aiImpact:
              'AI arrives slower via e-commerce platforms, digital payments, hotel booking analytics, and SME inventory tools.',
          },
          {
            id: 'settat',
            name: 'Settat',
            intensity: 'secondary',
            roleTag: 'Public Services, Retail & Local SMEs',
            focus:
              'Public administration, university ecosystem, retail trade, and local SMEs operating amid 21.5% provincial unemployment.',
            aiImpact:
              'SMEs report strong needs in digital marketing (4.7) and cloud (4.4) but struggle with costs, data readiness, and lack of Darija tools.',
          },
          {
            id: 'berrechid',
            name: 'Berrechid',
            intensity: 'secondary',
            roleTag: 'B2B Services & Retail Trade',
            focus:
              'Commercial banking, logistics services supporting industrial zones, and retail trade.',
            aiImpact:
              'Gradual shift to cloud invoicing, digital payments, and B2B inventory coordination.',
          },
          {
            id: 'benslimane',
            name: 'Benslimane',
            intensity: 'secondary',
            roleTag: 'Eco-Tourism & Public Administration',
            focus:
              'Public administration, education, healthcare, retail commerce, and growing eco-tourism.',
            aiImpact:
              'Digital booking platforms, e-payments, and targeted tourism marketing tools.',
          },
          {
            id: 'sidi_bennour',
            name: 'Sidi Bennour',
            intensity: 'emerging',
            roleTag: 'Informal Retail & Public Services',
            focus:
              'Largely human-facing and informal retail trade, agricultural markets, public administration, healthcare, and education.',
            aiImpact:
              'AI arrives slowest here—first through mobile e-commerce platforms, digital payments, and simple inventory apps.',
          },
          {
            id: 'mediouna',
            name: 'Médiouna',
            intensity: 'emerging',
            roleTag: 'Peri-urban Commerce & Distribution',
            focus:
              'Retail distribution, transport services, and local commerce serving southern Casablanca.',
            aiImpact:
              'Last-mile e-commerce delivery routing, mobile payments, and lightweight SME accounting.',
          },
        ],
        aiImpactSplit: {
          sectionTitle: 'How AI Changes Jobs in the Tertiary Sector',
          sectionLead:
            'Comparing Tier-1 BPO and back-office automation in Casablanca with developer shifts, SME barriers, and slower retail transitions in smaller cities.',
          automatedLabel: 'Automated Tasks (Risk)',
          automatedItems: [
            'Tier-1 call-center scripts and complaint routing at CasaNearshore via GenAI chatbots & voice bots (~30% BPO)',
            'Invoice entry, document processing, compliance checks, and basic credit scoring in banking/insurance (22%)',
            'Entry-level boilerplate coding and routine translation compressed by AI assistants',
          ],
          transformedLabel: 'Transformed Roles (AI Copilot)',
          transformedItems: [
            'Call-center agents shifting toward complex customer advisory, AI bot supervision, and multilingual IT support',
            'Senior developers boosting output with AI coding tools (78.3% daily) while the entry bar rises for junior coders',
            'Retailers in Sidi Bennour, Settat & El Jadida adopting e-commerce platforms, digital payments, and inventory tools',
          ],
          createdLabel: 'New Roles Created (Opportunities)',
          createdItems: [
            'KPO, KYC dispute resolution, AI interaction supervisors, and multilingual ITO/ESO specialists',
            'Data governance leads, Law 09-08 algorithmic auditors, and cybersecurity specialists in CFC banks',
            'Affordable cloud, e-commerce, and digital marketing specialists bridging the SME readiness gap',
          ],
          tensionTitle: 'Dual-Speed Divide: Metro Corporate Concentration vs Provincial SMEs & Retail',
          tensionText:
            'While Casablanca houses 86% of active corporate entities deploying GenAI and Darija bots (raising union warnings from UMT-FNCAMO and ~40% developer emigration intent), micro-enterprises, SMEs, and human-facing retail in Sidi Bennour, Settat, and El Jadida struggle with adoption costs, data readiness, and talent scarcity.',
        },
        beforeAfter: {
          moduleTitle: 'Typical Shift (2000–2023 vs 2023–2035)',
          moduleLead:
            'Comparing legacy BPO/back-office workflows with AI-supervised KPO, CFC data governance, and gradual provincial retail digitalization.',
          before: {
            periodLabel: '2000–2023',
            workplaceExample: 'CasaNearshore call center / Bank back-office & provincial shop',
            tasks:
              'Scripted Tier-1 call handling, manual invoice/KYC entry, unassisted coding, and cash-based human-facing retail.',
            tools:
              'Basic CRM queues, Excel spreadsheets, Google search for developers, and paper shop ledgers.',
            skills:
              'Typing speed, script adherence, and routine bookkeeping or teller operations.',
          },
          after: {
            periodLabel: '2023–2035',
            workplaceExample: 'KPO/ITO hub, CFC bank (86% firms in Casa) & digitalized local SME',
            tasks:
              'Complex dispute advisory, AI supervision, cybersecurity/data governance (Law 09-08), and omnichannel retail.',
            tools:
              'Multilingual voice/chat bots, OCR & AML automation, AI code assistants (91.1% before Google), and digital payment/inventory apps.',
            skills:
              'Critical verification, complex negotiation, cybersecurity, data governance, and accessible SME digital marketing.',
          },
        },
        territories: {
          sectionTitle: 'Settat vs Casablanca: Comparative Territorial Lens',
          sectionLead:
            'Analyzing the exact same three territorial factors: local employment structure, concrete AI impact, and priority bottleneck.',
          settat: {
            title: 'El Jadida, Settat, Berrechid, Benslimane & Sidi Bennour',
            highlight: '93–95% SMEs · Retail & Coastal Eco-Tourism',
            points: [
              {
                factor: 'Employment Structure',
                text: 'Retail trade, informal commerce, public administration, education, healthcare, and growing coastal/eco-tourism (El Jadida, Benslimane) amid 21.5% unemployment in Settat.',
              },
              {
                factor: 'Concrete AI Impact',
                text: 'AI arrives slower in human-facing commerce—entering first through e-commerce platforms, digital payments, and inventory tools (152 SMEs: 4.7 marketing / 4.4 cloud).',
              },
              {
                factor: 'Bottleneck & Priority',
                text: 'Adoption costs, data readiness, and scarce Darija/Arabic software: prioritize affordable SME digital training and tourism/commerce connectivity.',
              },
            ],
          },
          casablanca: {
            title: 'Casablanca (CasaNearshore, Marina, Technopark, CFC) & Mohammedia–Nouaceur',
            highlight: '86% Corporate Entities · 63.3% Finance · 34.5% Devs',
            points: [
              {
                factor: 'Employment Structure',
                text: 'Casablanca holds 86% of active regional corporate entities (CFC finance, BPO giants, software startups), backed by Mohammed V airport (Nouaceur) and Mohammedia logistics/research.',
              },
              {
                factor: 'Concrete AI Impact',
                text: 'Tier-1 BPO (~30%) and bank back-office (22%) contract while KPO/ITO and daily developer AI use (78.3%) expand.',
              },
              {
                factor: 'Bottleneck & Priority',
                text: 'Only 17.5% of devs feel adequately trained (~40% consider emigrating) while UMT-FNCAMO demands proactive BPO reskilling under Law 65-99.',
              },
            ],
          },
        },
        groundVoices: [
          {
            location: 'CasaNearshore (Casablanca)',
            speakerOrCase: 'UMT-FNCAMO Union Alert vs KPO Pivot',
            quoteOrSummary:
              'The UMT-affiliated call center union (FNCAMO) warns that AI—alongside French telemarketing restrictions and the return to GMT—is slowing hiring, urging national retraining before layoffs.',
            contextNote: 'Union voice · ~30% BPO exposure',
          },
          {
            location: 'CFC & Technopark (Casablanca)',
            speakerOrCase: 'Banking (63.3%) & Developers (34.5%)',
            quoteOrSummary:
              'Banks deploy Darija/French chatbots and fraud/credit AI under human oversight (Law 09-08), while 78.3% of devs use AI daily yet ~40% eye emigration.',
            contextNote: 'Finance & software hub',
          },
          {
            location: 'Sidi Bennour, Settat & El Jadida',
            speakerOrCase: '152 Local SMEs & Informal Retail Reality',
            quoteOrSummary:
              'Outside Casablanca prefecture (86% of regional companies), local retail stays human-facing: digital payments, e-commerce platforms, and affordable cloud tools lead adoption.',
            contextNote: 'Provincial retail & SMEs',
          },
        ],
        articlesSection: {
          title: 'AI Effects, Field Briefs & Sector Sources',
          lead:
            'The exact same three analytical tracks across every sector: employment & territory, AI tools deployed, and law/training.',
          items: [
            {
              id: 'tert-emploi',
              category: 'employment',
              categoryLabel: 'Employment',
              sourceMeta: 'HCP, BPO & State of Dev · 4 min',
              title: '27.6% National Tertiary VA, 86% Firms in Casablanca & the BPO Shift',
              excerpt:
                'Contrasting CasaNearshore/CFC hyper-concentration with aviation/logistics in Nouaceur–Mohammedia and retail in the 6 provinces.',
              fullText: [
                'The tertiary sector generates 27.6% of Morocco’s tertiary-sector value added and concentrates 86% of the region’s active corporate entities inside Casablanca prefecture alone (63.3% national finance, 34.5% devs, 19th globally in 2026 BPO AI Readiness).',
                'At CasaNearshore and CFC banks, Tier-1 GenAI bots (~30% BPO exposure) and document automation (22% finance) push employers toward KPO, multilingual IT support, and cybersecurity—prompting FNCAMO union calls for retraining.',
                'Meanwhile, Mohammedia and Nouaceur anchor airport/aviation and logistics spillovers, while El Jadida, Settat, Berrechid, Benslimane, and Sidi Bennour rely on retail, public services, and coastal/eco-tourism.',
              ],
              keyTakeaway:
                'Reskilling Level-1 urban workers while equipping provincial SMEs with accessible tools is essential for balanced regional growth.',
              references: [
                'HCP Regional Accounts — 27.6% national tertiary VA & 86% Casablanca entities',
                '2026 Global Outsourcing AI Readiness Index & FNCAMO/UMT union statements',
              ],
            },
            {
              id: 'tert-outils',
              category: 'ai_tools',
              categoryLabel: 'AI & Tools',
              sourceMeta: 'CFC Banks, Devs & 152 SMEs · 3 min',
              title: 'AI Coding Assistants, Darija Chatbots & Gradual Retail Digitalization',
              excerpt:
                'From 91.1% pre-Google AI adoption among developers to digital payments and inventory apps in Sidi Bennour and Settat.',
              fullText: [
                'Major Casablanca banks and insurers deploy AI for AML/fraud detection, SME credit decisioning, claims triage, and Darija/French/English chatbots—compressing data entry, junior accounting, and teller roles.',
                'Among software developers, 78.3% use AI daily (91.1% before Google), amplifying senior productivity while raising the bar for junior coders.',
                'Across smaller cities (Sidi Bennour, Settat, El Jadida) and 93–95% SMEs (152 surveyed), adoption costs and talent scarcity slow uptake—arriving first via e-commerce platforms, digital payments, and inventory tools.',
              ],
              keyTakeaway:
                'Reducing the gap between CFC leaders and local SMEs requires affordable tools in Arabic/Darija and practical training.',
              references: [
                'State of Dev in Morocco & empirical study of 152 Casablanca-Settat SMEs',
                'Local job postings dataset (skills_frequency.csv: ~600 postings)',
              ],
            },
            {
              id: 'tert-sources',
              category: 'sources',
              categoryLabel: 'Sources & Reports',
              sourceMeta: 'Laws 65-99 / 09-08 & Training · 4 min',
              title: 'Laws 65-99 / 09-08 & Training (22k → 250k–480k/yr): Securing the Shift',
              excerpt:
                'Mandatory BPO redeployment rules, human oversight of credit/HR AI, and retaining senior tech talent.',
              fullText: [
                'Labor Code Articles 66–68 (Law 65-99) require technical justification, union consultation, and redeployment searches prior to technological layoffs.',
                'In banking, insurance, and recruitment, Data Protection Law 09-08 restricts fully automated decisions without human review.',
                'Scaling digital training from 22,000 to 250,000–480,000 learners per year is crucial to close the readiness gap (17.5% trained) and curb ~40% developer emigration.',
              ],
              keyTakeaway:
                'Law 65-99, Law 09-08, and scaled digital education safeguard both displaced white-collar staff and growing tech hubs.',
              references: [
                'Labor Code (Law 65-99, Art. 66–68) & Data Protection Law (Law 09-08)',
                "World Bank — Morocco's Jobs Landscape & economic press (Médias24, le360)",
              ],
            },
          ],
        },
      },
    },
  },

  ar: {
    order: ['primaire', 'secondaire', 'tertiaire'],
    landing: {
      sectionTitle: 'القطاعات',
      sectionSubtitle:
        'تحليل القطاعات الاقتصادية الثلاثة وفق المتغيرات الأربعة نفسها: الوزن الجهوي، التعرض للذكاء الاصطناعي، التوزيع الترابي، وفجوة التكوين.',
      lenses: [
        { id: 'overview', label: 'نظرة عامة' },
        { id: 'exposure', label: 'التعرض للذكاء الاصطناعي' },
        { id: 'territory', label: 'الأقاليم والتراب' },
      ],
      exploreLabel: 'استكشف',
      compareButtonLabel: 'مقارنة القطاعات الثلاثة',
    },
    detail: {
      backToSectors: 'العودة إلى القطاعات',
      switcherAriaLabel: 'تبديل القطاع الاقتصادي',
      heroBadgeLabel: 'التحول الهيكلي 2000–2035',
      kpiSectionAria: 'العوامل الأربعة الموحدة للدراسة',
      provinceSectionTitle: 'خريطة ترابية تفاعلية للأقاليم والعمالات التسعة',
      provinceSectionLead:
        'اختر أي إقليم أو عمالة على الخريطة التخطيطية أو عبر الأزرار لاكتشاف مراكز النشاط وكيف يغير الذكاء الاصطناعي الوظائف محلياً.',
      provinceIntensityLabels: {
        core: 'قطب محرك',
        secondary: 'منطقة دعم',
        emerging: 'ارتكاز محلي',
      },
      provinceHubLabel: 'الأنشطة والأقطاب المحلية',
      provinceAiImpactLabel: 'أثر الذكاء الاصطناعي على الشغل',
      mapRegionLabel: 'الدار البيضاء-سطات (9 أقاليم وعمالات)',
      oceanLabel: 'المحيط الأطلسي',
      periodToggleAria: 'مقارنة قبل وبعد الذكاء الاصطناعي',
      beforeTabLabel: '2000–2023',
      afterTabLabel: '2023–2035',
      workplaceLabel: 'بيئة العمل النموذجية',
      tasksLabel: 'المهام اليومية',
      toolsLabel: 'الأدوات والتكنولوجيا',
      skillsLabel: 'المهارات المطلوبة',
      groundVoicesTitle: 'الواقع الميداني وأصوات الفاعلين',
      groundVoicesLead:
        'نماذج ميدانية، أسواق جهوية، ومواقف نقابية ومهنية عبر أقاليم جهة الدار البيضاء-سطات.',
      articleFilters: [
        { id: 'all', label: 'الكل' },
        { id: 'employment', label: 'الشغل' },
        { id: 'ai_tools', label: 'الذكاء والأدوات' },
        { id: 'sources', label: 'المصادر والتقارير' },
      ],
      readArticleLabel: 'اقرأ المذكرة كاملة',
      closeModalLabel: 'إغلاق القراءة',
      takeawayLabel: 'الخلاصة للجهة',
      referencesLabel: 'المراجع المعتمدة',
      nextSectorPrefix: 'القطاع التالي:',
      emptyArticlesText: 'لا توجد مذكرات في هذه الفئة.',
    },
    comparison: {
      title: 'مقارنة القطاعات الثلاثة بجهة الدار البيضاء-سطات',
      subtitle:
        'مقارنة مباشرة وفق المتغيرات نفسها: الوزن الجهوي، التعرض للذكاء الاصطناعي، التوزيع على الأقاليم، الكفاءات، والإطار القانوني.',
      backToSectors: 'العودة إلى القطاعات',
      criterionHeader: 'المتغير المدروس',
      openSectorLabel: 'افتح بطاقة القطاع',
      rows: [
        {
          criterion: '01 · المساهمة في الناتج الجهوي (2024، مليون درهم)',
          primaire: {
            lead: '19,436 م.د',
            note: '(انخفاضاً من 19,771 م.د في 2023)',
          },
          secondaire: {
            lead: '189,916 م.د',
            note: '(ارتفاعاً من 176,047 م.د في 2023)',
          },
          tertiaire: {
            lead: '244,637 م.د',
            note: '(ارتفاعاً من 226,350 م.د في 2023)',
          },
        },
        {
          criterion: '02 · الحصة من الناتج الجهوي (2024، %)',
          primaire: {
            lead: '3.7%',
            note: '(من إجمالي 520,894 م.د للناتج الجهوي)',
          },
          secondaire: {
            lead: '36.5%',
            note: '(من إجمالي 520,894 م.د للناتج الجهوي)',
          },
          tertiaire: {
            lead: '47.0%',
            note: '(من إجمالي 520,894 م.د للناتج الجهوي)',
          },
        },
        {
          criterion: '03 · الحصة من القيمة المضافة القطاعية الوطنية (%)',
          primaire: {
            lead: '10.3%',
            note: '(المندوبية السامية 2022؛ ~11.3% في الرسم الأصلي)',
          },
          secondaire: {
            lead: '45.9%',
            note: '(المندوبية السامية 2024؛ 45.1% في 2022)',
          },
          tertiaire: {
            lead: '27.6%',
            note: '(المندوبية السامية 2022)',
          },
        },
        {
          criterion: '04 · مستوى التعرض للذكاء الاصطناعي والأتمتة',
          primaire: {
            lead: 'منخفض (برمجيات المدى القريب)',
            body: '— موجة تقودها المستشعرات والعتاد (السقي الذكي، رؤية المواشي، روبوتات 2035)',
          },
          secondaire: {
            lead: 'متوسط',
            body: '— ~15% السيارات، ~14% النسيج (الصيانة التنبؤية، مراقبة العيوب بالرؤية، الروبوتات)',
          },
          tertiaire: {
            lead: 'مرتفع',
            body: '— ~30% ترحيل الخدمات، ~22% المالية (روبوتات المحادثة المستوى 1، OCR/التنقيط، 78.3% استخدام يومي للمطورين)',
          },
        },
        {
          criterion: '05 · الأقطاب الإقليمية المحورية',
          primaire:
            'سيدي بنور (تربية المواشي)، سطات (الحبوب والقطاني)، الجديدة والمحمدية (الصيد البحري)، بنسليمان وبرشيد (الخضروات)',
          secondaire:
            'الدار البيضاء والمحمدية (الصناعة الثقيلة والتكرير)، النواصر (ميدبارك) وبرشيد، الجرف الأصفر وسطات (الفوسفاط والمواد)، سيدي بنور وبنسليمان (الصناعة الغذائية)',
          tertiaire:
            'الدار البيضاء (CFC، كازانيرشور، تكنوبارك، مارينا)، المحمدية والنواصر (المطار واللوجستيك)، الأقاليم الستة الأخرى (التجارة والسياحة البيئية)',
        },
        {
          criterion: '06 · الفجوة ذات الأولوية في الكفاءات',
          primaire:
            'الهندسة الزراعية/التقنية، هندسة السقي الذكي، تقنيات تربية المواشي وتتبع الصيد بالموانئ',
          secondaire:
            'الميكاترونيك، أتمتة الأنظمة PLC، الصيانة التنبؤية وتقنيات السلامة في البناء',
          tertiaire: {
            body: 'الإشراف على الذكاء الاصطناعي، KPO/ITO، حوكمة البيانات والأمن السيبراني',
            note: '(17.5% من المطورين يشعرون بالجاهزية)',
          },
        },
        {
          criterion: '07 · التوتر الرئيسي في سوق الشغل',
          primaire: {
            body: 'العاملات الموسميات والقرويات مهددات بالإزاحة',
            note: '(67.6% قطاع غير مهيكل)',
          },
          secondaire: {
            body: 'تفاوت المهارات بين عمال الورشات والتوظيفات التقنية',
            note: '(سطات/الجديدة)',
          },
          tertiaire: {
            body: 'تحذيرات نقابية في قطاع ترحيل الخدمات',
            note: '(UMT–FNCAMO)',
            after: 'وهجرة ~40% من المطورين',
          },
        },
        {
          criterion: '08 · الضمانات القانونية والسياساتية الرئيسية',
          primaire: {
            body: 'إطار الجيل الأخضر والمشاريع التضامنية',
            note: '(54 مشروعاً)',
          },
          secondaire: {
            body: 'مدونة الشغل',
            note: '(القانون 65-99، المواد 66–68)',
          },
          tertiaire: {
            body: 'مدونة الشغل وحماية البيانات',
            note: '(القانون 65-99؛ القانون 09-08، المراجعة البشرية لتنقيط الذكاء الاصطناعي)',
          },
        },
      ],
    },
    sectors: {
      primaire: {
        id: 'primaire',
        shortName: 'الأولي',
        fullTitle: 'الفلاحة، تربية المواشي، الصيد البحري والموارد',
        subtitle:
          '~4% من الناتج الجهوي، لكنه يمثل 11,7% من القيمة الفلاحية الوطنية ويعيل ~2,05 مليون قروي',
        cardColorHex: '#3f6a58',
        cardColorHoverHex: '#345849',
        image: './src/assets/images/agriculture_chaouia_settat_1797532815064.jpg',
        imageAlt: 'سهول فلاحية في الشاوية-سطات مع السقي بالتنقيط وطائرة مسيّرة لمتابعة المحاصيل',
        heroShiftSubtitle:
          'رغم مساهمته بحوالي 4% فقط في الناتج الداخلي للجهة (3,7% و19.436 مليون درهم في 2024)، يحقق القطاع الأولي 11,7% من القيمة المضافة الفلاحية الوطنية ويعيل قرابة 2,05 مليون نسمة قروية بين حبوب سطات، مواشي سيدي بنور (30% من القيمة الأولية)، الصيد البحري بالجديدة والمحمدية، وخضروات بنسليمان وبرشيد.',
        heroMetrics: [
          { label: 'الوزن الجهوي والوطني', value: '~4% ناتج · 11,7% فلاحة' },
          { label: 'الأقاليم المحركة', value: 'سيدي بنور · سطات · الجديدة' },
          { label: 'التعرض للذكاء الاصطناعي', value: 'محدود حالياً · روبوتات 2035' },
        ],
        lenses: {
          overview: {
            summary:
              '11,7% من القيمة الفلاحية الوطنية و~2,05 مليون قروي: حبوب الشاوية-دكالة، المواشي (30% من القيمة الأولية، سوق 6 هكتارات بسيدي بنور) والصيد البحري.',
            metric: '11,7% فلاحة · ~2,05 م قروي',
          },
          exposure: {
            summary:
              'مستشعرات الري والصور الفضائية (OCP/UM6P)، رؤية حاسوبية لصحة القطيع وتبريد موانئ الصيد قبل موجة الروبوتات في 2035.',
            metric: 'أغري-تيك · روبوتات 2035',
          },
          territory: {
            summary:
              'سيدي بنور وسطات (حبوب ومواشٍ)، الجديدة والمحمدية (صيد بحري وتربية أحياء)، بنسليمان وبرشيد (خضروات ودواجن وغابات).',
            metric: '6 أحواض قروية وساحلية',
          },
        },
        kpis: [
          {
            factor: '01 · الوزن الاقتصادي الجهوي',
            value: '11,7% قيمة',
            label: 'القيمة الفلاحية الوطنية (~4% ناتج · ~2,05 م قروي)',
            context:
              '3,7% من الناتج الجهوي في 2024 (19.436 م.د)، 1.263.042 هـ صالحة للزراعة، 41,4 م يوم عمل و30% من تربية المواشي',
          },
          {
            factor: '02 · التعرض للذكاء الاصطناعي والروبوتات',
            value: '2035 · 2,9 م',
            label: 'مستشعرات ورؤية حالياً · روبوتات 2035',
            context:
              'ري ذكي، تتبع القطيع وتوقعات الصيد؛ صدمة الجفاف (-79,9% قطاني)',
          },
          {
            factor: '03 · هشاشة التشغيل وإقليم سطات',
            value: '21,5%',
            label: 'بطالة بسطات · 67,6% قطاع غير مهيكل وطنياً',
            context:
              'العمال الموسميون (خاصة النساء القرويات) مهددون دون تكوين؛ قطاني سطات: 205,9 ألف → 15,2 ألف قنطار',
          },
          {
            factor: '04 · الحاجة للتكوين والمهارات',
            value: '56.990 هـ',
            label: 'سقي بالتنقيط (من 168.238 هـ) · الجيل الأخضر',
            context:
              'مهندسو زراعة وري، تقنيو تربية المواشي، 220 تنظيماً مجالياً وتعاونيات التتبع البحري',
          },
        ],
        provinces: [
          {
            id: 'sidi_bennour',
            name: 'سيدي بنور',
            intensity: 'core',
            roleTag: 'سهول دكالة المسقية والمواشي',
            focus:
              'قلب الحبوب والمدارات المسقية؛ يحتضن أكبر سوق للمواشي بالمغرب (6 هكتارات) ضمن قطاع تربية المواشي الذي يولد 30% من القيمة المضافة الأولية.',
            aiImpact:
              'الرؤية الحاسوبية لصحة القطيع وضبط الأعلاف ترفع الطلب على تقنيي التكنولوجيا الزراعية بدل العمل اليدوي الصرف.',
          },
          {
            id: 'settat',
            name: 'سطات',
            intensity: 'core',
            roleTag: 'حبوب الشاوية وسلالة الصردي',
            focus:
              'حوض الحبوب وتربية أغنام الصردي المتأثر بالإجهاد المائي (تراجع القطاني من 205,9 ألف إلى 15,2 ألف قنطار) مع 21,5% بطالة.',
            aiImpact:
              'مستشعرات التربة والطقس والصور الفضائية (OCP/UM6P) تنقل السقي من التقدير العشوائي إلى التدبير التقني.',
          },
          {
            id: 'el_jadida',
            name: 'الجديدة',
            intensity: 'core',
            roleTag: 'الصيد البحري وتربية الأحياء المائية',
            focus:
              'أساطيل الصيد الساحلي والتقليدي، لوجستيك تفريغ الموانئ، تربية الأحياء المائية، وزراعات دكالة.',
            aiImpact:
              'توقعات الكتلة الحيوية والطقس بالذكاء الاصطناعي وتحسين سلسلة التبريد يقلصان الضياع بالميناء ويعززان مهن التتبع التعاوني.',
          },
          {
            id: 'mohammedia',
            name: 'المحمدية',
            intensity: 'core',
            roleTag: 'ميناء الصيد وسلسلة التبريد',
            focus:
              'نشاط الصيد البحري الساحلي والتقليدي، لوجستيك التفريغ والتبريد الموجه نحو الدار البيضاء الكبرى.',
            aiImpact:
              'تتبع درجات التبريد ورقمنة تسيير التعاونيات السمكية لتقليص الخسائر بعد التفريغ.',
          },
          {
            id: 'benslimane',
            name: 'بنسليمان',
            intensity: 'core',
            roleTag: 'الخضروات، الدواجن والغابات',
            focus:
              'منطقة رئيسية لإنتاج الخضروات (البواكر)، تربية الدواجن والأبقار، والمناطق الغابوية والرعوية.',
            aiImpact:
              'الكشف المبكر عن أمراض الدواجن والأبقار وتحسين استهلاك المياه يفتحان فرصاً لخريجي المعاهد الفلاحية.',
          },
          {
            id: 'berrechid',
            name: 'برشيد',
            intensity: 'core',
            roleTag: 'الخضروات والتربية المكثفة',
            focus:
              'سهل فلاحي مهم للخضروات (ضمن 0,99 مليون طن جهوياً)، الحليب والدواجن بين سطات والدار البيضاء.',
            aiImpact:
              'مستشعرات رطوبة التربة ومراقبة التغذية الحيوانية تزيد الحاجة لمهندسي الري وتقنيي البيانات الزراعية.',
          },
          {
            id: 'mediouna',
            name: 'مديونة',
            intensity: 'secondary',
            roleTag: 'الحزام الأخضر شبه الحضري',
            focus:
              'زراعات الخضر وتربية المواشي القريبة الممونة لأسواق الدار البيضاء تحت ضغط التمدد العمراني.',
            aiImpact:
              'تدبير دقيق للماء بالضيعات الصغرى وتتبع صحي رقمي نحو التوزيع الحضري.',
          },
          {
            id: 'nouaceur',
            name: 'النواصر',
            intensity: 'secondary',
            roleTag: 'فلاحة محيطة بالحاضرة',
            focus:
              'ضيعات حبوب وحليب محاذية للمناطق الصناعية واللوجستية للمطار.',
            aiImpact:
              'انتقال تدريجي لليد العاملة القروية نحو المكننة الزراعية أو الخدمات اللوجستية.',
          },
          {
            id: 'casablanca',
            name: 'الدار البيضاء',
            intensity: 'emerging',
            roleTag: 'البحث التطبيقي ووحدات التثمين',
            focus:
              'ربط مع أقطاب الابتكار الفلاحي (مجموعة OCP وUM6P) و22 وحدة صحية لتثمين 18 منتوجاً مجالياً.',
            aiImpact:
              'تطوير نماذج التتبع بالأقمار الاصطناعية والاستشارة الذكية الموجهة للفلاحين ضمن الجيل الأخضر.',
          },
        ],
        aiImpactSplit: {
          sectionTitle: 'كيف يغير الذكاء الاصطناعي المهن في القطاع الأولي',
          sectionLead:
            'توزيع واضح بين الأعمال اليدوية المهددة بالمكننة، المهن الفلاحية والبحرية المعززة بالتقنية، والفرص الجديدة.',
          automatedLabel: 'مهام مؤتمتة (مخاطر)',
          automatedItems: [
            'الأشغال الموسمية اليدوية والفرز المتكرر إذا توسعت المكننة دون برامج تكوين موازية',
            'تقدير السقي بالتجربة دون مستشعرات التربة والطقس في سهول الشاوية ودكالة المجهدة مائياً',
            'العد اليدوي للمواشي، سجلات الأعلاف الورقية وتفريغ المصطادات السمكية دون تتبع رقمي',
          ],
          transformedLabel: 'مهن متحولة (مساعد ذكي)',
          transformedItems: [
            'فلاحون يعتمدون على صور الأقمار الاصطناعية (OCP/UM6P) ومستشعرات الري الذكي بدل التخمين',
            'مربو المواشي يستخدمون الرؤية الحاسوبية لكشف الأمراض مبكراً وضبط نسب الأعلاف',
            'بحارة وتعاونيات موانئ الجديدة والمحمدية يعتمدون توقعات الكتلة الحيوية وتحسين سلسلة التبريد',
          ],
          createdLabel: 'مهن جديدة محدثة (فرص)',
          createdItems: [
            'تقنيو الزراعة الدقيقة والري الذكي (56.990 هـ بالتنقيط) ضمن رقمنة الجيل الأخضر',
            'متخصصو تتبع صحة القطيع والإنتاجية الحيوانية (سيدي بنور وبرشيد)',
            'مسيرو التعاونيات المهيكلة، مسؤولو التتبع المينائي وتثمين 18 منتوجاً مجالياً (4 IGP)',
          ],
          tensionTitle: 'من يتعرض للخطر ومن يربح؟',
          tensionText:
            'يواجه العمال الموسميون اليدويون (وخاصة النساء القرويات في سوق 67,6% منه غير مهيكل) تراجعاً في الطلب إذا تسارعت المكننة دون تكوين؛ في المقابل، يكسب الشباب خريجو الزراعة والتكوين المهني فرصاً جديدة عبر رقمنة الجيل الأخضر.',
        },
        beforeAfter: {
          moduleTitle: 'التحول النموذجي (2000–2023 مقابل 2023–2035)',
          moduleLead:
            'مقارنة المسار التاريخي (مخطط المغرب الأخضر، 4,1% من الناتج) بعصر المناخ والزراعة الدقيقة وموجة الروبوتات 2035.',
          before: {
            periodLabel: '2000–2023',
            workplaceExample: 'ضيعة بالشاوية-سطات (4,1% من الناتج · 19.771 م.د في 2023)',
            tasks:
              'سقي تقليدي بالتقدير، نمو بمرونة تشغيل سالبة (-0,04) ثم صدمة الجفاف (-79,9% قطاني بين 2020–21 و2022–23).',
            tools:
              'توسيع الري الموضعي في المغرب الأخضر (2008–2018) وإطلاق 30 مشروعاً مجالياً (60 م.د، 220 تنظيماً).',
            skills:
              'عمل يدوي موسمي في الضيعات والموانئ دون أدوات تنبؤ رقمية.',
          },
          after: {
            periodLabel: '2023–2035',
            workplaceExample: 'ضيعة ذكية، سوق سيدي بنور وميناء الجديدة (الجيل الأخضر)',
            tasks:
              'تسيير دقيق للماء، كشف مبكر لأمراض القطيع (30% من القيمة الأولية)، تقليص ضياع الصيد وتثمين العلامات المجالية.',
            tools:
              'مستشعرات الطقس والتربة، صور الأقمار الاصطناعية (OCP/UM6P)، رؤية حاسوبية للمواشي وتبريد مينائي محسن.',
            skills:
              'خريجو الزراعة والري الذكي، مسيرو 54 مشروعاً تضامنياً (34.495 مستفيداً) وصيانة ما قبل روبوتات 2035.',
          },
        },
        territories: {
          sectionTitle: 'سطات مقابل الدار البيضاء: قراءة ترابية مقارنة',
          sectionLead:
            'تحليل العوامل الترابية الثلاثة نفسها: بنية الشغل، الأثر الملموس للذكاء الاصطناعي، والعائق الرئيسي.',
          settat: {
            title: 'سطات، سيدي بنور والأحواض القروية والساحلية (1.263.042 هـ)',
            highlight: '21,5% بطالة · 30% مواشٍ · سوق 6 هكتارات',
            points: [
              {
                factor: 'بنية الشغل',
                text: 'يعيل ~2,05 مليون قروي (41,4 مليون يوم عمل، 2,56 مليون رأس غنم)، بينما تواجه سطات 21,5% بطالة وهبوط القطاني، وتتركز المواشي في سيدي بنور.',
              },
              {
                factor: 'الأثر الملموس للذكاء',
                text: 'الري الذكي ورؤية القطيع وتوقعات الصيد بالجديدة ترفع الحاجة للتقنيين بينما تهدد العمال الموسميين غير المكونين (67,6% غير مهيكل).',
              },
              {
                factor: 'العائق والأولوية',
                text: 'ندرة المياه والتكوين: تعميم التنقيط (56.990 من أصل 168.238 هـ)، تأهيل النساء القرويات وتعزيز 54 مشروعاً تضامنياً (420 م.د).',
              },
            ],
          },
          casablanca: {
            title: 'الدار البيضاء، المحمدية وأقطاب الدعم الحضرية',
            highlight: '3,7% ناتج جهوي · صيد بحري وتقنية OCP/UM6P',
            points: [
              {
                factor: 'بنية الشغل',
                text: 'ارتفعت الخدمات من 52% (2000) إلى 60% (2019)، فتراجعت حصة الفلاحة إلى ~4% من الناتج بينما تدعم المحمدية والجديدة الصيد البحري.',
              },
              {
                factor: 'الأثر الملموس للذكاء',
                text: 'تطوير الاستشارة الفلاحية وصور الأقمار الاصطناعية (OCP/UM6P) ورقمنة تتبع سلسلة التبريد بالتعاونيات المينائية.',
              },
              {
                factor: 'العائق والأولوية',
                text: 'ربط الابتكار الحضري و22 وحدة صحية مرخصة بـ 220 تنظيماً مجالياً قبل موجة الروبوتات في 2035.',
              },
            ],
          },
        },
        groundVoices: [
          {
            location: 'سيدي بنور وسطات',
            speakerOrCase: 'سوق 6 هكتارات وتربية المواشي (30% من القيمة الأولية)',
            quoteOrSummary:
              'أكبر سوق للمواشي في المغرب (6 هكتارات بسيدي بنور) يجسد الوزن الحيوي للثروة الحيوانية في وقت تراجعت فيه قطاني سطات تحت الجفاف من 205,9 ألف إلى 15,2 ألف قنطار.',
            contextNote: 'حالة ميدانية · دكالة-الشاوية',
          },
          {
            location: 'الجديدة والمحمدية',
            speakerOrCase: 'تعاونيات الصيد البحري وسلسلة التبريد المينائية',
            quoteOrSummary:
              'توقعات الكتلة الحيوية والطقس وتحسين التبريد بالموانئ تقلص الهدر وتنقل القيمة المضافة إلى تدبير التعاونيات المهيكلة والتتبع.',
            contextNote: 'الساحل الأطلسي · الصيد البحري',
          },
          {
            location: 'الشاوية وبنسليمان-برشيد',
            speakerOrCase: 'العاملات الموسميات مقابل خريجي الجيل الأخضر',
            quoteOrSummary:
              'دون مواكبة وتكوين، يواجه العمال الموسميون (وخاصة النساء القرويات) تراجع الطلب مع المكننة، بينما يغتنم خريجو الزراعة فرص الجيل الأخضر.',
            contextNote: 'توتر اجتماعي · إدماج قروي',
          },
        ],
        articlesSection: {
          title: 'آثار الذكاء الاصطناعي ومذكرات الميدان والمصادر',
          lead:
            'المحاور الثلاثة الموحدة نفسها لكل قطاع: الشغل والتراب، أدوات الذكاء والتقنية، وسلاسل القيمة والمؤسسات.',
          items: [
            {
              id: 'prim-emploi',
              category: 'employment',
              categoryLabel: 'الشغل',
              sourceMeta: 'المندوبية السامية والأقاليم · 4 د',
              title: '~4% من الناتج الجهوي، 11,7% من القيمة الفلاحية الوطنية و~2,05 مليون قروي',
              excerpt:
                'لماذا يغفل اختزال القطاع الأولي في الزراعة وحدها ثقل تربية المواشي (30%) والصيد الأطلسي والخضروات.',
              fullText: [
                'رغم أن القطاع الأولي يمثل ~4% من ناتج جهة الدار البيضاء-سطات (3,7% و19.436 مليون درهم في 2024 مقابل 4,1% في 2023)، إلا أنه ينتج 11,7% من القيمة المضافة الفلاحية الوطنية ويعيل نحو 2,05 مليون نسمة قروية.',
                'يتوزع النشاط بين حبوب دكالة-الشاوية وسوق المواشي بسيدي بنور (6 هكتارات، 30% من القيمة الأولية)، الصيد الساحلي والتقليدي بالجديدة والمحمدية، والخضروات والدواجن ببنسليمان وبرشيد.',
                'ومع تراجع القطاني بـ 79,9%، يتعرض العمال الموسميون—وخاصة النساء القرويات في قطاع 67,6% منه غير مهيكل—لخطر التهميش قبل موجة 2035 دون تكوين موازٍ.',
              ],
              keyTakeaway:
                'حماية العاملات الموسميات وربط خريجي الزراعة بالتقنية الذكية أولوية متلازمة عبر الأقاليم الستة.',
              references: [
                'المندوبية السامية للتخطيط — الحسابات الجهوية 2023–2024 والساكنة القروية',
                'توقعات الأتمتة الفيزيائية الوطنية (أفق 2035)',
              ],
            },
            {
              id: 'prim-outils',
              category: 'ai_tools',
              categoryLabel: 'الذكاء والأدوات',
              sourceMeta: 'الجيل الأخضر، OCP/UM6P والموانئ · 3 د',
              title: 'مستشعرات الري الذكي، الرؤية الحاسوبية للمواشي وتوقعات الصيد البحري',
              excerpt:
                'كيف تنقل البيانات الفضائية بالشاوية وتتبع القطيع والتبريد المينائي العمل اليومي نحو التقنية.',
              fullText: [
                'على مساحة 1.263.042 هكتاراً (56.990 هكتاراً بالتنقيط)، تحل مستشعرات الطقس والتربة والصور الفضائية (OCP/UM6P) محل التخمين نحو تدبير دقيق للماء.',
                'في تربية المواشي، تكشف الرؤية الحاسوبية وتتبع القطعان الأمراض مبكراً وتضبط حصص العلف.',
                'وفي موانئ الجديدة والمحمدية، تقلص توقعات الكتلة الحيوية وتحسين سلسلة التبريد الهدر وتعزز التتبع التعاوني.',
              ],
              keyTakeaway:
                'تخلق الزراعة الدقيقة وتتبع القطيع والتبريد المينائي طلباً مباشراً على التقنيين الشباب.',
              references: [
                'استراتيجية الجيل الأخضر 2020–2030 ومبادرات OCP / UM6P',
                'معطيات المساحة المزروعة والسقي والتعاونيات البحرية',
              ],
            },
            {
              id: 'prim-sources',
              category: 'sources',
              categoryLabel: 'المصادر والتقارير',
              sourceMeta: 'المخطط الفلاحي الجهوي · 4 د',
              title: '18 منتوجاً مجالياً (4 علامات جغرافية)، 54 مشروعاً تضامنياً و220 تنظيماً',
              excerpt:
                'حصيلة التثمين المحلي: 60 مليون درهم للمنتجات المجالية و34.495 مستفيداً في الفلاحة التضامنية.',
              fullText: [
                'يرصد المخطط الفلاحي الجهوي 18 منتوجاً مجالياً، بينها 4 علامات جغرافية محمية (العنب الدكالي، تين أولاد فرج، فلفل زناتة، سفرجل واد المالح) وسمن دكالة وأغنام الصردي (420 ألف رأس) والعسل (19 ألف خلية).',
                'بين 2008 و2019، رفع 30 مشروعاً مجالياً (60 مليون درهم) عدد التنظيمات من 50 إلى 220 مع 22 وحدة صحية مرخصة.',
                'وتعزز الفلاحة التضامنية هذا المسار بـ 54 مشروعاً و420 مليون درهم لفائدة 34.495 مستفيداً.',
              ],
              keyTakeaway:
                'التنظيمات الـ 220 والمشاريع التضامنية الـ 54 تشكل رافعة محلية لنشر التكنولوجيا وتثبيت التشغيل القروي.',
              references: [
                'المخطط الفلاحي الجهوي الدار البيضاء-سطات',
                'البنك الدولي والمندوبية السامية — الإدماج القروي والشغل',
              ],
            },
          ],
        },
      },

      secondaire: {
        id: 'secondaire',
        shortName: 'الثانوي',
        fullTitle: 'الصناعة، الطاقة، الصناعة الغذائية والبناء والأشغال العمومية',
        subtitle:
          'القاطرة الهيكلية للجهة: 45,1% من القيمة المضافة الثانوية الوطنية و36,5% من الناتج الجهوي',
        cardColorHex: '#4a607a',
        cardColorHoverHex: '#3e5168',
        image: './assets/aistudio/usine_et_industrie_1e3be117.jpg',
        imageAlt: 'خطوط الإنتاج الصناعي في جهة الدار البيضاء-سطات',
        heroShiftSubtitle:
          'يشكل القطاع الثانوي القاطرة الهيكلية للجهة: فهو يولد 45,1% من القيمة المضافة الثانوية للمغرب (57,6% من القيمة الصناعية، ~400 ألف عامل) ويسهم بـ 36,5% من الناتج الداخلي الجهوي عبر التصنيع والطاقة (الجرف الأصفر) والصناعة الغذائية والبناء.',
        heroMetrics: [
          { label: 'الوزن الجهوي والوطني', value: '36,5% ناتج · 45,1% ثانوي' },
          { label: 'الأقطاب الصناعية', value: 'البيضاء · النواصر · الجرف الأصفر' },
          { label: 'التعرض للذكاء الاصطناعي', value: 'متوسط (14–15%) · صناعة 4.0' },
        ],
        lenses: {
          overview: {
            summary:
              '36,5% من الناتج الجهوي و45,1% من القيمة الثانوية الوطنية: الطيران بالنواصر (ميدبارك)، السيارات ببرشيد، الفوسفاط بالجرف الأصفر، الغذاء والبناء.',
            metric: '36,5% ناتج · 45,1% ثانوي',
          },
          exposure: {
            summary:
              'الصيانة التنبؤية، فحص الجودة بالرؤية (41 مصنعاً)، الروبوتات وتحسين الطاقة والسلامة؛ التعرض 15% سيارات و14% نسيج.',
            metric: '15% سيارات · 14% نسيج',
          },
          territory: {
            summary:
              'البيضاء–المحمدية (صناعة ثقيلة)، النواصر–برشيد (طيران وسيارات)، الجرف الأصفر وسطات، وسيدي بنور–بنسليمان (صناعة غذائية).',
            metric: '4 أقطاب صناعية متكاملة',
          },
        },
        kpis: [
          {
            factor: '01 · الوزن الاقتصادي الجهوي',
            value: '45,1% قيمة',
            label: 'القيمة الثانوية الوطنية · 36,5% من الناتج الجهوي',
            context:
              '57,6% من القيمة الصناعية (~400 ألف عامل): طيران، سيارات، كيمياء، صناعة غذائية وبناء',
          },
          {
            factor: '02 · التعرض للذكاء الاصطناعي والأتمتة',
            value: '14–15%',
            label: 'تعرض (15% سيارات · 14% نسيج) · 41 مصنعاً',
            context:
              'فحص بالرؤية، صيانة تنبؤية، خلايا روبوتية وتحسين استهلاك الطاقة وسلامة الأوراش',
          },
          {
            factor: '03 · هشاشة التشغيل وإقليم سطات',
            value: '21,5%',
            label: 'بطالة بسطات · فجوة إعادة التأهيل بين الأقطاب',
            context:
              'تفاوت بين مهارات عمال المصانع والملفات التقنية المطلوبة؛ القانون 65-99 (المواد 66–68)',
          },
          {
            factor: '04 · الحاجة للتكوين والمهارات',
            value: '250–480 ألف',
            label: 'الهدف الوطني للتكوين سنوياً (مقابل 22 ألف خريج)',
            context:
              'طلب متصاعد على الميكاترونيك، أنظمة PLC، الصيانة التنبؤية وتقنيات السلامة الصناعية',
          },
        ],
        provinces: [
          {
            id: 'casablanca',
            name: 'الدار البيضاء',
            intensity: 'core',
            roleTag: 'المصانع الكبرى والمناطق اللوجستية',
            focus:
              'التصنيع الثقيل، الكيمياء، المناطق الصناعية اللوجستية (عين السبع وسيدي البرنوصي) ومقرات البناء والهندسة.',
            aiImpact:
              'تحديث المصانع القائمة بالصيانة التنبؤية وكاميرات فحص الجودة وتتبع الطاقة.',
          },
          {
            id: 'mohammedia',
            name: 'المحمدية',
            intensity: 'core',
            roleTag: 'الكيمياء، التكرير والطاقة',
            focus:
              'الصناعات الكيماوية والتكرير والطاقة والمناطق اللوجستية الصناعية على المحور الساحلي.',
            aiImpact:
              'تحسين استهلاك الكهرباء والمياه بالذكاء الاصطناعي ومراقبة السلامة الصناعية.',
          },
          {
            id: 'nouaceur',
            name: 'النواصر',
            intensity: 'core',
            roleTag: 'الطيران (ميدبارك) والسيارات',
            focus:
              'ممر صناعي عالي النمو: صناعة الطيران بميدبارك، كابلات ومكونات السيارات من الفئة الأولى والثانية.',
            aiImpact:
              'انتقال العمالة من المراقبة البصرية اليدوية إلى تقنيي الميكاترونيك وأنظمة PLC.',
          },
          {
            id: 'berrechid',
            name: 'برشيد',
            intensity: 'core',
            roleTag: 'ممر السيارات وإحداث المقاولات',
            focus:
              'مصانع مكونات السيارات ووتيرة متسارعة لإحداث الشركات الصناعية الجديدة جنوب الدار البيضاء.',
            aiImpact:
              'تقلص الأتمتة مهام التجميع والتغليف الروتينية وترفع الطلب على مشرفي الخلايا والصيانة.',
          },
          {
            id: 'el_jadida',
            name: 'الجديدة (الجرف الأصفر)',
            intensity: 'core',
            roleTag: 'الفوسفاط، الأسمدة والصناعة المينائية',
            focus:
              'المركب الصناعي المينائي الجرف الأصفر: الفوسفاط والأسمدة والطاقة ومواد البناء.',
            aiImpact:
              'تحسين استهلاك الطاقة والماء على نطاق واسع ومنع الأعطال المفاجئة وتعزيز سلامة الأوراش.',
          },
          {
            id: 'settat',
            name: 'سطات',
            intensity: 'core',
            roleTag: 'مواد البناء والقطب الجهوي',
            focus:
              'مواد البناء وأقطاب التصنيع الجهوية في إقليم يسجل 21,5% من البطالة.',
            aiImpact:
              'تباين واضح بين مهارات عمال المصانع الحاليين والملفات التقنية الجديدة يتطلب تأهيلاً محلياً.',
          },
          {
            id: 'sidi_bennour',
            name: 'سيدي بنور',
            intensity: 'secondary',
            roleTag: 'الصناعة الغذائية (السكر والحليب)',
            focus:
              'تحويل المنتوجات الفلاحية: صناعة السكر، الألبان، اللحوم والأعلاف.',
            aiImpact:
              'أتمتة خطوط التعبئة ومراقبة الجودة وسلسلة التبريد الصناعية.',
          },
          {
            id: 'benslimane',
            name: 'بنسليمان',
            intensity: 'secondary',
            roleTag: 'الصناعة الغذائية والبناء',
            focus:
              'وحدات تحويل اللحوم والحليب ومواد البناء.',
            aiImpact:
              'مراقبة الجودة الغذائية ومؤشرات السلامة بأوراش البناء.',
          },
          {
            id: 'mediouna',
            name: 'مديونة',
            intensity: 'emerging',
            roleTag: 'مواد البناء والمستودعات',
            focus:
              'مواد البناء واللوجستيك والامتداد الصناعي شبه الحضري.',
            aiImpact:
              'صيانة تنبؤية لآليات البناء وتدبير تدفقات المخزون.',
          },
        ],
        aiImpactSplit: {
          sectionTitle: 'كيف يغير الذكاء الاصطناعي المهن في القطاع الثانوي',
          sectionLead:
            'بين أتمتة الفحص البصري والتغليف وصعود تقنيي الميكاترونيك وأنظمة PLC والطاقة والسلامة.',
          automatedLabel: 'مهام مؤتمتة (مخاطر)',
          automatedItems: [
            'الفحص البصري اليدوي للعيوب في نهاية خطوط الإنتاج عبر كاميرات الرؤية الحاسوبية',
            'مهام التجميع الروتيني والتغليف القياسي (15% سيارات، 14% نسيج)',
            'تسجيل استهلاك الطاقة والمياه وأعطال الآلات ورقياً بعد توقفها',
          ],
          transformedLabel: 'مهن متحولة (مساعد ذكي)',
          transformedItems: [
            'فرق الصيانة التي تنتقل من الإصلاح بعد العطل إلى الصيانة التنبؤية عبر المستشعرات',
            'عمال الخطوط المتأهلون لبرمجة الخلايا المؤتمتة والإشراف عليها وحل أعطالها',
            'مسؤولو السلامة والطاقة في أوراش البناء ومصانع الجرف الأصفر والمحمدية',
          ],
          createdLabel: 'مهن جديدة محدثة (فرص)',
          createdItems: [
            'تقنيو الميكاترونيك والأنظمة المبرمجة PLC والروبوتات الصناعية (ميدبارك / برشيد)',
            'مهندسو ترشيد الطاقة والمياه بالمجمعات الثقيلة (الجرف الأصفر والمحمدية)',
            'مدمجو أنظمة MES ومحللو الجودة بالرؤية الذكية وسلامة الأوراش',
          ],
          tensionTitle: 'التوتر الأساسي: فجوة المهارات بين قلب الصناعة والأقاليم',
          tensionText:
            'تبرز فجوة بين عمال المصانع الحاليين والملفات التقنية الجديدة التي تبحث عنها المقاولات، وتزداد حدة في الفارق التكويني بين محور الدار البيضاء–النواصر والأطراف الصناعية مثل سطات والجديدة.',
        },
        beforeAfter: {
          moduleTitle: 'التحول النموذجي (2000–2023 مقابل 2023–2035)',
          moduleLead:
            'مقارنة المصنع التقليدي بالوحدات المتصلة في النواصر والجرف الأصفر وسيدي بنور.',
          before: {
            periodLabel: '2000–2023',
            workplaceExample: 'مصنع نسيج أو كابلات أو مواد بناء (عين السبع / سطات)',
            tasks:
              'فحص بصري يدوي، تدخل صيانة بعد العطل فقط، وحساب يدوي لاستهلاك الطاقة.',
            tools:
              'آلات ميكانيكية معزولة، جداول بيانات أسبوعية وأدوات صيانة علاجية.',
            skills:
              'إتقان الحركات المتكررة السريعة والإصلاح الميكانيكي الكلاسيكي.',
          },
          after: {
            periodLabel: '2023–2035',
            workplaceExample: 'ميدبارك (النواصر)، الجرف الأصفر أو مصنع غذائي بسيدي بنور',
            tasks:
              'صيانة تنبؤية بالمستشعرات، فحص جودة بالكاميرا، إشراف روبوتي وترشيد الطاقة والسلامة.',
            tools:
              'رؤية حاسوبية، مستشعرات تنبؤية، أنظمة PLC وMES وتحكم طاقي ذكي.',
            skills:
              'الميكاترونيك، برمجة PLC، تشخيص بيانات الورشة وإعادة الإدماج وفق القانون 65-99.',
          },
        },
        territories: {
          sectionTitle: 'سطات مقابل الدار البيضاء: قراءة ترابية مقارنة',
          sectionLead:
            'تحليل العوامل الترابية الثلاثة نفسها: بنية الشغل، الأثر الملموس للذكاء الاصطناعي، والعائق الرئيسي.',
          settat: {
            title: 'سطات، الجديدة (الجرف الأصفر) والأطراف الصناعية',
            highlight: '21,5% بطالة · فجوة التأهيل الصناعي',
            points: [
              {
                factor: 'بنية الشغل',
                text: 'مواد البناء والتصنيع بسطات، الفوسفاط بالجرف الأصفر، والتحويل الغذائي (السكر والحليب) بسيدي بنور.',
              },
              {
                factor: 'الأثر الملموس للذكاء',
                text: 'تقليص المهام المتكررة (دراسة 41 مصنعاً) وتحسين الطاقة والسلامة بالجرف الأصفر مع طلب متزايد على التقنيين.',
              },
              {
                factor: 'العائق والأولوية',
                text: 'ردم فجوة التكوين مقارنة بالبيضاء والنواصر عبر مسالك محلية في الميكاترونيك وPLC.',
              },
            ],
          },
          casablanca: {
            title: 'الدار البيضاء، المحمدية، النواصر وبرشيد',
            highlight: '45,1% قيمة ثانوية · ميدبارك ونمو برشيد',
            points: [
              {
                factor: 'بنية الشغل',
                text: 'الصناعة الثقيلة والكيمياء بالبيضاء والمحمدية، إضافة إلى نمو الطيران (ميدبارك) والسيارات وإحداث المقاولات ببرشيد.',
              },
              {
                factor: 'الأثر الملموس للذكاء',
                text: 'اعتماد متقدم للرؤية الذكية والصيانة التنبؤية والخلايا المؤتمتة.',
              },
              {
                factor: 'العائق والأولوية',
                text: 'نقص تقنيي PLC والميكاترونيك وتطبيق المواد 66–68 من مدونة الشغل لإعادة تأهيل العمال.',
              },
            ],
          },
        },
        groundVoices: [
          {
            location: 'النواصر وبرشيد',
            speakerOrCase: 'ميدبارك للطيران وممر السيارات السريع النمو',
            quoteOrSummary:
              'مع توسع ميدبارك وتسارع إحداث المقاولات في برشيد، ينتقل التوظيف من التجميع الروتيني نحو تقنيي الميكاترونيك والأنظمة المبرمجة والصيانة.',
            contextNote: 'ممر نمو · 15% تعرض سيارات',
          },
          {
            location: 'الجديدة (الجرف الأصفر) والمحمدية',
            speakerOrCase: 'الفوسفاط، ترشيد الطاقة والسلامة الصناعية',
            quoteOrSummary:
              'في المجمعات كثيفة الطاقة بالجرف الأصفر والمحمدية، يركز الذكاء الاصطناعي على تحسين استهلاك الكهرباء والمياه ومراقبة مخاطر السلامة في المصانع والبناء.',
            contextNote: 'صناعة ثقيلة وطاقة',
          },
          {
            location: 'سطات وسيدي بنور',
            speakerOrCase: 'فجوة المهارات والقانون 65-99 (المواد 66–68)',
            quoteOrSummary:
              'معالجة التباين بين عمال المصانع والأغذية بسطات وسيدي بنور والملفات التقنية تتطلب تكويناً استباقياً تحميه مواد مدونة الشغل لإعادة الإدماج.',
            contextNote: 'فجوة التأهيل والقانون',
          },
        ],
        articlesSection: {
          title: 'آثار الذكاء الاصطناعي ومذكرات الميدان والمصادر',
          lead:
            'المحاور الثلاثة الموحدة نفسها لكل قطاع: الشغل والتراب، أدوات الذكاء والتقنية، والقانون والتكوين.',
          items: [
            {
              id: 'sec-emploi',
              category: 'employment',
              categoryLabel: 'الشغل',
              sourceMeta: 'المندوبية السامية و41 مصنعاً · 4 د',
              title: '45,1% من القيمة الثانوية الوطنية، 36,5% من الناتج الجهوي وفجوة التأهيل',
              excerpt:
                'كيف تغير دينامية النواصر–برشيد والجرف الأصفر وسيدي بنور الطلب على الكفاءات مقارنة بسطات.',
              fullText: [
                'تمثل الجهة القوة الصناعية للمغرب بـ 45,1% من القيمة المضافة الثانوية الوطنية (57,6% من القيمة الصناعية، ~400 ألف عامل) و36,5% من ناتجها الداخلي.',
                'تجمع الخريطة الصناعية بين البيضاء والمحمدية (التصنيع والكيمياء)، النواصر وبرشيد (الطيران والسيارات)، الجرف الأصفر (الفوسفاط والميناء) وسيدي بنور–بنسليمان (الصناعة الغذائية).',
                'وتؤكد دراسة 41 مصنعاً مغربياً تراجع المهام المتكررة مقابل طلب متزايد على الميكاترونيك وPLC وصيانة الآلات.',
              ],
              keyTakeaway:
                'التحدي الصناعي هو سد الفجوة التقنية والجغرافية لتأهيل العمال في سطات والجديدة والمناطق المجاورة.',
              references: [
                'الحسابات الجهوية HCP — 45,1% قيمة ثانوية و36,5% ناتج جهوي',
                'دراسة اقتصادية قياسية على 41 مقاولة صناعية مغربية (TEM Journal)',
              ],
            },
            {
              id: 'sec-outils',
              category: 'ai_tools',
              categoryLabel: 'الذكاء والأدوات',
              sourceMeta: 'الصناعة 4.0 والجرف الأصفر · 3 د',
              title: 'الصيانة التنبؤية، الرؤية الذكية، الروبوتات وترشيد الطاقة والسلامة',
              excerpt:
                'تطبيقات تقليص الأعطال بالجودة الذكية وترشيد الكهرباء والمياه والسلامة في المصانع وأوراش البناء.',
              fullText: [
                'تقلص الصيانة التنبؤية وفحص العيوب بالرؤية الحاسوبية التوقفات المفاجئة وتنقل الوظائف من التفتيش البصري إلى تقنيي الميكاترونيك وPLC.',
                'كما تقلص الخلايا الروبوتية مهام التغليف والتجميع الروتينية وتزيد الحاجة لمشرفين قادرين على برمجتها.',
                'وفي الجرف الأصفر والمحمدية وأوراش البناء، يضبط الذكاء الاصطناعي استهلاك الطاقة والماء ويراقب السلامة.',
              ],
              keyTakeaway:
                'إتقان المستشعرات والأنظمة المبرمجة PLC وتحليل الطاقة والسلامة أصبح شرطاً أساسياً بالوحدات الحديثة.',
              references: [
                'مؤشرات التعرض القطاعية: السيارات (15%) والنسيج (14%)',
                'مبادرات الصناعة 4.0 وترشيد الطاقة والبناء بالجهة',
              ],
            },
            {
              id: 'sec-sources',
              category: 'sources',
              categoryLabel: 'المصادر والتقارير',
              sourceMeta: 'القانون 65-99 والتكوين · 4 د',
              title: 'التكوين (250–480 ألف/سنة) والقانون 65-99: حماية العمال وتأهيلهم',
              excerpt:
                'الالتزام القانوني بإعادة الإدماج التكنولوجي وضرورة توسيع مراكز التكوين المهني خارج الدار البيضاء.',
              fullText: [
                'تلزم المواد 66 إلى 68 من مدونة الشغل (القانون 65-99) بالتبرير التقني، استشارة ممثلي الأجراء والبحث عن إعادة الإدماج قبل أي تسريح تكنولوجي.',
                'ومع الهدف الوطني للرفع من 22 ألفاً إلى 250–480 ألف متكون سنوياً، تتضح أولوية توجيه التكوين التقني نحو سطات وبرشيد والجديدة.',
              ],
              keyTakeaway:
                'مدونة الشغل والتكوين التطبيقي المستمر يضمنان تحولاً آمناً لعمال المصانع نحو المهن التقنية الجديدة.',
              references: [
                'مدونة الشغل المغربية — القانون رقم 65-99 (المواد 66–68)',
                'البنك الدولي، Maroc.ma وAvocatLib',
              ],
            },
          ],
        },
      },

      tertiaire: {
        id: 'tertiaire',
        shortName: 'الثالثي',
        fullTitle: 'الخدمات، المالية، ترحيل الخدمات، التكنولوجيا والتجارة',
        subtitle:
          '27,6% من القيمة المضافة الثالثية الوطنية · 86% من الشركات النشطة بعمالة الدار البيضاء',
        cardColorHex: '#52607d',
        cardColorHoverHex: '#445069',
        image: './assets/aistudio/Banques__assurances_et_bureaux_27ecc2cb.webp',
        imageAlt: 'أبراج ومقرات الأبناك والمؤسسات المالية بقطب الدار البيضاء المالي',
        heroShiftSubtitle:
          'أكبر مشغل حضري بالجهة: ينتج 27,6% من القيمة المضافة الثالثية الوطنية (63,3% من المالية، المرتبة 19 عالمياً في BPO، 34,5% من المطورين)، مع تمركز 86% من الشركات النشطة في عمالة الدار البيضاء وحدها أمام تعرض للذكاء الاصطناعي يصل إلى 30%.',
        heroMetrics: [
          { label: 'الوزن الجهوي والتمركز', value: '27,6% ثالثي · 86% بالبيضاء' },
          { label: 'الأقطاب الرئيسية', value: 'البيضاء · المحمدية · النواصر' },
          { label: 'التعرض للذكاء الاصطناعي', value: 'مرتفع (22–30%) · BPO ومالية' },
        ],
        lenses: {
          overview: {
            summary:
              '27,6% من القيمة الثالثية الوطنية، 63,3% من المالية و86% من الشركات النشطة بالدار البيضاء (CFC، كازانيرشور، تكنوبارك، مارينا).',
            metric: '27,6% ثالثي · 86% بالبيضاء',
          },
          exposure: {
            summary:
              'أعلى تعرض: ~30% بمراكز النداء (أتمتة المستوى 1) و22% بالأبناك والتأمين؛ 78,3% من المطورين يستخدمون الذكاء الاصطناعي يومياً.',
            metric: '~30% BPO · 22% أبناك',
          },
          territory: {
            summary:
              'الدار البيضاء (مقرات ومالية وتكنولوجيا)، المحمدية والنواصر (المطار واللوجستيك)، والتجارة المحلية والسياحة بالجديدة وسطات وبرشيد وبنسليمان وسيدي بنور.',
            metric: 'المتروبول مقابل 6 أقاليم',
          },
        },
        kpis: [
          {
            factor: '01 · الوزن الاقتصادي الجهوي',
            value: '27,6% قيمة',
            label: 'القيمة الثالثية الوطنية · 86% شركات بالبيضاء',
            context:
              '63,3% من المالية الوطنية، الرتبة 19 عالمياً في BPO، 34,5% من المطورين و93–95% مقاولات صغرى ومتوسطة',
          },
          {
            factor: '02 · التعرض للذكاء الاصطناعي والأتمتة',
            value: '22–30%',
            label: 'ترحيل (~30%) وأبناك (22%) · 78,3% مطورون يومياً',
            context:
              'نصوص المستوى 1، الفواتير، الامتثال وتقييم القروض البسيط معرضة؛ 91,1% يستعملونه قبل غوغل',
          },
          {
            factor: '03 · هشاشة التشغيل والأقاليم',
            value: '~40%',
            label: 'مطورون يفكرون في الهجرة · تنبيه FNCAMO',
            context:
              'ضغط على مراكز النداء بالبيضاء مقابل تجارة تقليدية وغير مهيكلة بسطات وسيدي بنور والجديدة',
          },
          {
            factor: '04 · الحاجة للتكوين والمهارات',
            value: '17,5% مستعدون',
            label: 'مطورون راضون · مؤشرات المقاولات (4,7 / 4,4)',
            context:
              'طلب على حوكمة البيانات، الأمن السيبراني، KPO وأدوات رقمية منخفضة الكلفة بالدارجة',
          },
        ],
        provinces: [
          {
            id: 'casablanca',
            name: 'الدار البيضاء',
            intensity: 'core',
            roleTag: 'كازانيرشور، مارينا، تكنوبارك وCFC',
            focus:
              'تحتضن 86% من الشركات النشطة بالجهة: المالية والتأمين (63,3%)، مراكز النداء والترحيل، الشركات الناشئة، الاستشارات والمقرات الاجتماعية.',
            aiImpact:
              'روبوتات المحادثة والصوت تؤتمت المستوى 1 (~30% BPO) والمكاتب الخلفية (22% أبناك)، ما يدفع نحو KPO وحوكمة البيانات والأمن السيبراني.',
          },
          {
            id: 'nouaceur',
            name: 'النواصر',
            intensity: 'core',
            roleTag: 'مطار محمد الخامس والخدمات الجوية',
            focus:
              'خدمات المطار والطيران حول مطار محمد الخامس الدولي واللوجستيك وخدمات المناطق الصناعية.',
            aiImpact:
              'توقع تدفقات المسافرين والشحن وأتمتة وثائق الجمارك واللوجستيك.',
          },
          {
            id: 'mohammedia',
            name: 'المحمدية',
            intensity: 'core',
            roleTag: 'اللوجستيك، الجامعة والبحث العلمي',
            focus:
              'الخدمات اللوجستية المينائية والإشعاع الجامعي والبحثي على المحور الساحلي.',
            aiImpact:
              'انتقال مخرجات البحث نحو الخدمات الرقمية مقابل أتمتة الأعمال الإدارية البسيطة.',
          },
          {
            id: 'el_jadida',
            name: 'الجديدة',
            intensity: 'secondary',
            roleTag: 'التجارة والسياحة الساحلية والإيكولوجية',
            focus:
              'تجارة القرب، التجارة غير المهيكلة، الإدارة العمومية، التعليم، الصحة والسياحة الساحلية المتنامية.',
            aiImpact:
              'وصول أبطأ للذكاء الاصطناعي يبدأ عبر منصات التجارة الإلكترونية، الأداء الرقمي وتدبير المخزون.',
          },
          {
            id: 'settat',
            name: 'سطات',
            intensity: 'secondary',
            roleTag: 'الإدارة، التجارة والمقاولات الصغرى',
            focus:
              'الخدمات العمومية، الجامعة، التجارة المحلية والمقاولات الصغرى والمتوسطة وسط 21,5% بطالة.',
            aiImpact:
              'احتياج مرتفع للتسويق الرقمي (4,7) والسحابة (4,4) مع تحديات الكلفة ونقص الأدوات بالدارجة.',
          },
          {
            id: 'berrechid',
            name: 'برشيد',
            intensity: 'secondary',
            roleTag: 'خدمات المقاولات والتجارة',
            focus:
              'الخدمات الموجهة للشركات الصناعية والأبناك المحلية والتوزيع التجاري.',
            aiImpact:
              'اعتماد تدريجي للفوترة السحابية والأداء الإلكتروني وتنسيق اللوجستيك.',
          },
          {
            id: 'benslimane',
            name: 'بنسليمان',
            intensity: 'secondary',
            roleTag: 'السياحة الإيكولوجية والخدمات العمومية',
            focus:
              'الإدارة العمومية، الصحة، التعليم، التجارة المحلية ونمو السياحة البيئية.',
            aiImpact:
              'منصات الحجز الرقمي والأداء الإلكتروني والتسويق السياحي الذكي.',
          },
          {
            id: 'sidi_bennour',
            name: 'سيدي بنور',
            intensity: 'emerging',
            roleTag: 'التجارة التقليدية والخدمات العمومية',
            focus:
              'تجارة تقليدية مباشرة وغير مهيكلة أساساً، إلى جانب الإدارة العمومية والتعليم والصحة.',
            aiImpact:
              'يصل الذكاء الاصطناعي ببطء هنا عبر منصات التجارة الإلكترونية والأداء الرقمي وأدوات الجرد البسيطة.',
          },
          {
            id: 'mediouna',
            name: 'مديونة',
            intensity: 'emerging',
            roleTag: 'تجارة القرب والتوزيع شبه الحضري',
            focus:
              'توزيع السلع، النقل والخدمات القريبة المرتبطة بجنوب الدار البيضاء.',
            aiImpact:
              'رقمنة التوصيل المحلي والأداء عبر الهاتف والمحاسبة المبسطة.',
          },
        ],
        aiImpactSplit: {
          sectionTitle: 'كيف يغير الذكاء الاصطناعي المهن في القطاع الثالثي',
          sectionLead:
            'بين أتمتة مراكز النداء والمكاتب الخلفية بالبيضاء، تحول عمل المطورين، ووصول الرقمنة التدريجي للمقاولات والتجارة بالأقاليم.',
          automatedLabel: 'مهام مؤتمتة (مخاطر)',
          automatedItems: [
            'مكالمات ورسائل المستوى 1 بنصوص نمطية في كازانيرشور عبر روبوتات الدردشة والصوت (~30% BPO)',
            'إدخال الفواتير، معالجة الوثائق، فحص الامتثال البسيط وتقييم الائتمان الأساسي بالأبناك (22%)',
            'كتابة الشيفرات البرمجية الروتينية والترجمة الأولية التي تعوضها المساعدات الذكية',
          ],
          transformedLabel: 'مهن متحولة (مساعد ذكي)',
          transformedItems: [
            'مستشارو مراكز النداء ينتقلون إلى معالجة القضايا المعقدة، الإشراف على الروبوتات والدعم التقني متعدد اللغات',
            'المطورون ذوو الخبرة تضاعف إنتاجيتهم (78,3% يومياً) بينما يرتفع سقف الولوج أمام المبتدئين',
            'التجار والمقاولات الصغرى بسيدي بنور وسطات والجديدة يبدؤون بالأداء الرقمي والتجارة الإلكترونية والمخزون',
          ],
          createdLabel: 'مهن جديدة محدثة (فرص)',
          createdItems: [
            'مشرفو تفاعلات الذكاء الاصطناعي، أخصائيو KPO/KYC والدعم المعلومياتي متعدد اللغات (ITO)',
            'خبراء حوكمة البيانات، التدقيق الخوارزمي (القانون 09-08) والأمن السيبراني بأبناك CFC',
            'مختصو السحابة والتسويق الرقمي للمقاولات الصغرى والمتوسطة بأدوات ميسرة وبالدارجة',
          ],
          tensionTitle: 'انقسام بسرعتين: تمركز العاصمة الاقتصادية مقابل المقاولات الصغرى والأقاليم',
          tensionText:
            'بينما تحتضن عمالة الدار البيضاء 86% من الشركات النشطة المعتمدة للذكاء الاصطناعي (مع تنبيه نقابة FNCAMO وتفكير ~40% من المطورين في الهجرة)، تعاني المقاولات الصغرى والتجارة المباشرة في المدن المتوسطة من كلفة التبني وجاهزية البيانات وندرة الكفاءات.',
        },
        beforeAfter: {
          moduleTitle: 'التحول النموذجي (2000–2023 مقابل 2023–2035)',
          moduleLead:
            'مقارنة نموذج الخدمات ومراكز النداء الكلاسيكي بالاقتصاد الرقمي المعزز بالدار البيضاء والتدرج التكنولوجي بالأقاليم.',
          before: {
            periodLabel: '2000–2023',
            workplaceExample: 'مركز نداء كازانيرشور / مكتب بنكي خلفي وتجارة تقليدية',
            tasks:
              'معالجة مكالمات المستوى 1 بنصوص ثابتة، إدخال يدوي للفواتير والملفات، برمجة دون مساعد وتجارة نقدية.',
            tools:
              'أنظمة CRM بسيطة، جداول Excel، بحث غوغل التقليدي وسجلات ورقية.',
            skills:
              'سرعة الكتابة، الالتزام بالنصوص الجاهزة والمحاسبة الروتينية.',
          },
          after: {
            periodLabel: '2023–2035',
            workplaceExample: 'قطب KPO/ITO، بنك بـ CFC (86% شركات بالبيضاء) ومتجر متصل',
            tasks:
              'معالجة النزاعات المعقدة، الإشراف على روبوتات الدارجة، حوكمة البيانات (09-08) والتجارة المتعددة القنوات.',
            tools:
              'مساعدات صوتية/نصية، أتمتة OCR وAML، مساعدات برمجة (91,1% قبل غوغل) وتطبيقات الأداء والمخزون.',
            skills:
              'النقد والتحقق، التفاوض المعقد، الأمن السيبراني، حوكمة البيانات والتسويق الرقمي للمقاولات.',
          },
        },
        territories: {
          sectionTitle: 'سطات مقابل الدار البيضاء: قراءة ترابية مقارنة',
          sectionLead:
            'تحليل العوامل الترابية الثلاثة نفسها: بنية الشغل، الأثر الملموس للذكاء الاصطناعي، والعائق الرئيسي.',
          settat: {
            title: 'الجديدة، سطات، برشيد، بنسليمان وسيدي بنور',
            highlight: '93–95% مقاولات صغرى · تجارة القرب والسياحة',
            points: [
              {
                factor: 'بنية الشغل',
                text: 'تجارة التجزئة والتجارة غير المهيكلة، الإدارة العمومية، التعليم، الصحة والسياحة الساحلية والبيئية (الجديدة وبنسليمان) مع 21,5% بطالة بسطات.',
              },
              {
                factor: 'الأثر الملموس للذكاء',
                text: 'وصول أبطأ في التجارة المباشرة، يبدأ بمنصات التجارة الإلكترونية، الأداء الرقمي وأدوات المخزون (حاجيات 152 مقاولة: 4,7 تسويق / 4,4 سحابة).',
              },
              {
                factor: 'العائق والأولوية',
                text: 'كلفة التبني وجاهزية البيانات ونقص أدوات الدارجة: أولوية التكوين التطبيقي الميسر للمقاولات الصغرى والتجار.',
              },
            ],
          },
          casablanca: {
            title: 'الدار البيضاء (CFC، كازانيرشور، تكنوبارك) ومحور المحمدية–النواصر',
            highlight: '86% شركات الجهة · 63,3% مالية · 34,5% مطورون',
            points: [
              {
                factor: 'بنية الشغل',
                text: 'تركز الدار البيضاء 86% من الشركات النشطة بالجهة، مدعومة بخدمات مطار محمد الخامس بالنواصر واللوجستيك والبحث بالمحمدية.',
              },
              {
                factor: 'الأثر الملموس للذكاء',
                text: 'تأثر مباشر لمهام المستوى 1 (~30% BPO) والأعمال المكتبية (22% أبناك) مقابل توسع KPO واستخدام الذكاء لدى 78,3% من المطورين.',
              },
              {
                factor: 'العائق والأولوية',
                text: '17,5% فقط من المطورين يعتبرون تكوينهم كافياً (~40% يفكرون في الهجرة) مع مطالب نقابة FNCAMO بإعادة تأهيل شاملة.',
              },
            ],
          },
        },
        groundVoices: [
          {
            location: 'كازانيرشور (الدار البيضاء)',
            speakerOrCase: 'تنبيه نقابة FNCAMO / UMT مقابل التحول إلى KPO',
            quoteOrSummary:
              'تحذر نقابة مراكز النداء (FNCAMO/UMT) من تباطؤ التوظيف بفعل الذكاء الاصطناعي والقيود الفرنسية وتوقيت GMT، مطالبة ببرامج إعادة تأهيل وطنية قبل أي تسريح.',
            contextNote: 'صوت نقابي · ~30% تعرض BPO',
          },
          {
            location: 'القطب المالي CFC وتكنوبارك',
            speakerOrCase: 'الأبناك (63,3%) والمطورون (34,5%)',
            quoteOrSummary:
              'تعتمد الأبناك روبوتات بالدارجة والفرنسية وتقييم القروض مع المراقبة البشرية (القانون 09-08)، بينما يستعمل 78,3% من المطورين الذكاء يومياً ويفكر ~40% في الهجرة.',
            contextNote: 'قطب المالية والتكنولوجيا',
          },
          {
            location: 'سيدي بنور وسطات والجديدة',
            speakerOrCase: 'دراسة 152 مقاولة صغرى وواقع تجارة القرب',
            quoteOrSummary:
              'خارج عمالة الدار البيضاء (86% من الشركات)، تبقى التجارة وجهاً لوجه؛ وتدخل الرقمنة أولاً عبر الأداء الإلكتروني والمنصات واحتياجات التسويق (4,7) والسحابة (4,4).',
            contextNote: 'واقع المدن المتوسطة',
          },
        ],
        articlesSection: {
          title: 'آثار الذكاء الاصطناعي ومذكرات الميدان والمصادر',
          lead:
            'المحاور الثلاثة الموحدة نفسها لكل قطاع: الشغل والتراب، أدوات الذكاء والتقنية، والقانون والتكوين.',
          items: [
            {
              id: 'tert-emploi',
              category: 'employment',
              categoryLabel: 'الشغل',
              sourceMeta: 'المندوبية السامية، الترحيل والمطورون · 4 د',
              title: '27,6% من القيمة الثالثية، 86% من الشركات بالدار البيضاء وصدمة مراكز النداء',
              excerpt:
                'مقارنة التمركز المفرط بالبيضاء ومطار النواصر ولوجستيك المحمدية مع التجارة والخدمات بالأقاليم الستة.',
              fullText: [
                'ينتج القطاع الثالثي 27,6% من القيمة المضافة الثالثية بالمغرب ويجمع 86% من الشركات النشطة بالجهة داخل عمالة الدار البيضاء وحدها (63,3% مالية، 34,5% مطورون، المرتبة 19 عالمياً في BPO).',
                'في كازانيرشور والأبناك، تدفع روبوتات المستوى 1 (~30% BPO) وأتمتة الوثائق (22% أبناك) نحو خدمات المعرفة KPO والدعم التقني، مع تحذيرات نقابة FNCAMO.',
                'وفي الأقاليم الأخرى (الجديدة، سطات، برشيد، بنسليمان، سيدي بنور)، تبقى التجارة المحلية والإدارة العمومية والسياحة البيئية المحرك الرئيسي.',
              ],
              keyTakeaway:
                'التوازن يقتضي إعادة تأهيل عاملي المستوى 1 بالبيضاء وتسهيل ولوج المقاولات الصغرى بالأقاليم للأدوات الرقمية.',
              references: [
                'الحسابات الجهوية HCP — 27,6% قيمة ثالثية و86% شركات بالبيضاء',
                'مؤشر جاهزية الترحيل 2026 وبيانات نقابة FNCAMO/UMT',
              ],
            },
            {
              id: 'tert-outils',
              category: 'ai_tools',
              categoryLabel: 'الذكاء والأدوات',
              sourceMeta: 'الأبناك، المطورون و152 مقاولة · 3 د',
              title: 'مساعدات البرمجة، روبوتات الدارجة، والأداء الرقمي في تجارة المدن المتوسطة',
              excerpt:
                'من استعمال 91,1% من المطورين للذكاء قبل غوغل إلى أدوات المخزون والتجارة الإلكترونية في سيدي بنور وسطات.',
              fullText: [
                'تنشر الأبناك وشركات التأمين بكازابلانكا الذكاء لكشف الاحتيال ومعالجة الملفات وخدمة الزبناء بالدارجة، ما يقلص وظائف الإدخال البسيط والمحاسبة الأولية.',
                'ويستخدم 78,3% من المطورين الذكاء يومياً، ما يضاعف سرعة أصحاب الخبرة ويرفع متطلبات التوظيف على المبتدئين.',
                'في المقابل، تعاني المقاولات الصغرى والمتوسطة وتجار الأقاليم من الكلفة وجاهزية البيانات، فتبدأ الرقمنة عبر الأداء الإلكتروني والمنصات (التسويق 4,7، السحابة 4,4).',
              ],
              keyTakeaway:
                'توسيع الاستفادة يتطلب أدوات ميسرة متوافقة مع العربية والدارجة بعيداً عن تعقيد الأنظمة الكبرى.',
              references: [
                'State of Dev in Morocco ودراسة 152 مقاولة بجهة الدار البيضاء-سطات',
                'قاعدة معطيات عروض الشغل المحلية (~600 عرض)',
              ],
            },
            {
              id: 'tert-sources',
              category: 'sources',
              categoryLabel: 'المصادر والتقارير',
              sourceMeta: 'القانونان 65-99 / 09-08 والتكوين · 4 د',
              title: 'القانونان 65-99 و09-08 وهدف التكوين (250–480 ألف/سنة): تأمين التحول',
              excerpt:
                'شروط إعادة الإدماج بمراكز النداء، المراقبة البشرية للتنقيط البنكي وتثبيت الكفاءات الرقمية.',
              fullText: [
                'تفرض المواد 66–68 من مدونة الشغل (65-99) الاستشارة وإعادة الإدماج قبل أي تقليص تقني للمناصب.',
                'ويحمي القانون 09-08 المعطيات الشخصية بمنع القرارات المؤتمتة بالكامل دون إشراف بشري في الأبناك والتوظيف.',
                'كما يشكل رفع التكوين إلى 250–480 ألف متكون سنوياً شرطاً لمعالجة ضعف الجاهزية (17,5%) والحد من هجرة الأدمغة (~40%).',
              ],
              keyTakeaway:
                'الجمع بين القانون 65-99 والقانون 09-08 والتكوين الواسع يؤمّن الانتقال المهني في الخدمات والتكنولوجيا.',
              references: [
                'مدونة الشغل (65-99) وحماية المعطيات الشخصية (09-08)',
                'البنك الدولي — آفاق الشغل بالمغرب والصحافة الاقتصادية',
              ],
            },
          ],
        },
      },
    },
  },
};
