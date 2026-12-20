import type { LanguageCode } from './translations';

export type SnapshotKpiTone = 'soft_lang' | 'finance_mgmt' | 'tech_ai';

export interface SnapshotKpiItem {
  value: string;
  description: string;
  tone: SnapshotKpiTone;
}

export interface SkillsSnapshotCopy {
  eyebrow: string;
  heading: string;
  kpis: SnapshotKpiItem[];
  imagePath: string;
  imageAlt: string;
  synthesis: string;
}

export const SKILLS_SNAPSHOT_DATA: Record<LanguageCode, SkillsSnapshotCopy> = {
  fr: {
    eyebrow: '02 · Chiffres clés & aperçu du marché',
    heading: 'Ce que demandent réellement les recruteurs à Casablanca-Settat',
    kpis: [
      {
        value: '4 191',
        description: "Offres uniques dédupliquées sauvegardées (29/08/2025 → 20/12/2026)",
        tone: 'soft_lang',
      },
      {
        value: '91,0% / 19,4%',
        description: "Présentent un signal de français / d'anglais (7,2% arabe)",
        tone: 'soft_lang',
      },
      {
        value: '7,85%',
        description: "Des 7 236 apparitions groupées (90 j) comportent un signal d'IA",
        tone: 'tech_ai',
      },
      {
        value: '2 299',
        description: 'Offres avec compétences extraites (SAP, SQL, Power BI, Python)',
        tone: 'finance_mgmt',
      },
      {
        value: '100%',
        description: 'Des annonces sauvegardées ne divulguent pas de salaire',
        tone: 'tech_ai',
      },
    ],
    imagePath: './images/casa-settat-workforce.jpg',
    imageAlt:
      'Professionnels à Casablanca-Settat collaborant autour de tableaux de bord et d’outils numériques',
    synthesis:
      "Sur les 4 191 offres uniques analysées à Casablanca-Settat, les fondamentaux linguistiques (français dans 91,0 % des annonces, anglais dans 19,4 %) et les compétences humaines (communication, organisation, rigueur) restent dominants. Les signaux d'IA représentent 7,85 % des apparitions groupées sur 90 jours (229 mentions d'outillage direct et 339 de culture IA), avec une concentration plus marquée en marketing/contenu (13,72 %) et en logistique/industrie (8,05 %).",
  },

  en: {
    eyebrow: '02 · Key figures & workforce snapshot',
    heading: 'What Casablanca-Settat employers actually prioritize in job postings',
    kpis: [
      {
        value: '4,191',
        description: 'Deduplicated saved job postings (2025-08-29 → 2026-12-20)',
        tone: 'soft_lang',
      },
      {
        value: '91.0% / 19.4%',
        description: 'Show French / English signals (7.2% Arabic)',
        tone: 'soft_lang',
      },
      {
        value: '7.85%',
        description: 'Of 7,236 grouped 90-day appearances contain AI wording',
        tone: 'tech_ai',
      },
      {
        value: '2,299',
        description: 'Skill-tagged postings (SAP, SQL, Power BI, Python)',
        tone: 'finance_mgmt',
      },
      {
        value: '100%',
        description: 'Of saved postings do not disclose a salary',
        tone: 'tech_ai',
      },
    ],
    imagePath: './images/casa-settat-workforce.jpg',
    imageAlt:
      'Professionals in Casablanca-Settat collaborating around laptops and analytics dashboards',
    synthesis:
      'Across 4,191 deduplicated Casablanca-Settat job postings, language expectations (91.0% French, 19.4% English) and human fundamentals (communication, organization, rigor) still anchor employer demand. AI wording appears in 7.85% of 90-day grouped appearances (229 direct-tooling and 339 general-literacy signals), led by Marketing & Content (13.72%) and Logistics & Industry (8.05%).',
  },

  ar: {
    eyebrow: '02 · أرقام رئيسية ولمحة عن سوق الشغل',
    heading: 'ما يطلبه المشغلون فعلياً في جهة الدار البيضاء-سطات',
    kpis: [
      {
        value: '4 191',
        description: 'عرض شغل فريد دون تكرار محفوظ (2025-08-29 ← 2026-12-20)',
        tone: 'soft_lang',
      },
      {
        value: '91,0% / 19,4%',
        description: 'إشارة للغة الفرنسية / الإنجليزية (7,2% العربية)',
        tone: 'soft_lang',
      },
      {
        value: '7,85%',
        description: 'من 7 236 ظهوراً مجمّعاً (90 يوماً) تتضمن إشارة للذكاء الاصطناعي',
        tone: 'tech_ai',
      },
      {
        value: '2 299',
        description: 'عرضاً بمهارات مستخرجة (SAP وSQL وPower BI وPython)',
        tone: 'finance_mgmt',
      },
      {
        value: '100%',
        description: 'من الإعلانات المحفوظة لا تفصح عن الأجر',
        tone: 'tech_ai',
      },
    ],
    imagePath: './images/casa-settat-workforce.jpg',
    imageAlt:
      'مهنيون بجهة الدار البيضاء-سطات يعملون بشكل مشترك على حواسيب ولوحات قيادة رقمية',
    synthesis:
      'ضمن 4.191 عرض شغل موحد بجهة الدار البيضاء-سطات، تواصل اللغات (الفرنسية في 91,0% والإنجليزية في 19,4%) والمهارات السلوكية الأساسية هيمنتها على طلب المشغلين. أما إشارات الذكاء الاصطناعي فتظهر في 7,85% من الظهورات المجمّعة خلال 90 يوماً (229 أداة مباشرة و339 ثقافة عامة)، تتصدرها مهن التسويق والمحتوى (13,72%) واللوجستيك والصناعة (8,05%).',
  },
};
