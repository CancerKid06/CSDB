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
        value: '~600',
        description: "Offres d'emploi récentes analysées dans la région et au Maroc",
        tone: 'soft_lang',
      },
      {
        value: '48,8%',
        description: "Exigent l'organisation, 1er critère devant la rigueur (41,8%)",
        tone: 'soft_lang',
      },
      {
        value: '15,8% / 12,3%',
        description: "Demandent la maîtrise du français et de l'anglais professionnels",
        tone: 'soft_lang',
      },
      {
        value: '9,2%',
        description: 'Ciblent la comptabilité, en tête des compétences de gestion',
        tone: 'finance_mgmt',
      },
      {
        value: '< 1%',
        description: "Citent l'IA pure, alors que SAP, SQL et Power BI progressent",
        tone: 'tech_ai',
      },
    ],
    imagePath: './images/casa-settat-workforce.jpg',
    imageAlt:
      'Professionnels à Casablanca-Settat collaborant autour de tableaux de bord et d’outils numériques',
    synthesis:
      "Sur le terrain, les fondamentaux humains et linguistiques — organisation, rigueur, communication et bilinguisme — dominent encore largement les offres d'emploi à Casablanca-Settat. Toutefois, la diffusion de l'IA dans les entreprises déplace progressivement l'avantage vers les profils capables d'associer ces qualités humaines à la lecture de données (SQL, Power BI), aux logiciels de gestion (SAP, ERP) et à la supervision des assistants IA.",
  },

  en: {
    eyebrow: '02 · Key figures & workforce snapshot',
    heading: 'What Casablanca-Settat employers actually prioritize in job postings',
    kpis: [
      {
        value: '~600',
        description: 'Recent job postings analyzed across Casa-Settat & Morocco',
        tone: 'soft_lang',
      },
      {
        value: '48.8%',
        description: 'Require organization, ranking #1 ahead of rigor (41.8%)',
        tone: 'soft_lang',
      },
      {
        value: '15.8% / 12.3%',
        description: 'Request French and English workplace proficiency',
        tone: 'soft_lang',
      },
      {
        value: '9.2%',
        description: 'Target accounting, leading management & finance skills',
        tone: 'finance_mgmt',
      },
      {
        value: '< 1%',
        description: 'Explicitly cite pure AI, while SAP, SQL & BI adoption rises',
        tone: 'tech_ai',
      },
    ],
    imagePath: './images/casa-settat-workforce.jpg',
    imageAlt:
      'Professionals in Casablanca-Settat collaborating around laptops and analytics dashboards',
    synthesis:
      'Human fundamentals—organization, rigor, communication, and bilingual fluency—still dominate employer demand across Casablanca-Settat job postings. At the same time, accelerating AI adoption is shifting hiring expectations toward professionals who combine these core strengths with data literacy (SQL, Power BI, Tableau), ERP fluency (SAP), and active supervision of AI tools.',
  },

  ar: {
    eyebrow: '02 · أرقام رئيسية ولمحة عن سوق الشغل',
    heading: 'ما يطلبه المشغلون فعلياً في جهة الدار البيضاء-سطات',
    kpis: [
      {
        value: '~600',
        description: 'عرض شغل حديث جرى تحليله في الجهة وعلى الصعيد الوطني',
        tone: 'soft_lang',
      },
      {
        value: '48,8%',
        description: 'تشترط التنظيم في الصدارة متقدمةً على الدقة (41,8%)',
        tone: 'soft_lang',
      },
      {
        value: '15,8% / 12,3%',
        description: 'تطلب إتقان اللغتين الفرنسية والإنجليزية في بيئة العمل',
        tone: 'soft_lang',
      },
      {
        value: '9,2%',
        description: 'تستهدف المحاسبة في مقدمة مهارات التدبير والمالية',
        tone: 'finance_mgmt',
      },
      {
        value: '< 1%',
        description: 'تذكر الذكاء الاصطناعي الخالص مقابل تنامي الطلب على SAP وSQL',
        tone: 'tech_ai',
      },
    ],
    imagePath: './images/casa-settat-workforce.jpg',
    imageAlt:
      'مهنيون بجهة الدار البيضاء-سطات يعملون بشكل مشترك على حواسيب ولوحات قيادة رقمية',
    synthesis:
      'لا تزال الكفاءات البشرية واللغوية الأساسية — مثل التنظيم والدقة والتواصل وإتقان اللغات — تهيمن على أغلب عروض الشغل في جهة الدار البيضاء-سطات. غير أن توسع استعمال الذكاء الاصطناعي في المقاولات يدفع تدريجياً نحو تفضيل الكفاءات التي تجمع بين هذه الأساسيات وإلمام فعلي بالبيانات (SQL وPower BI) وبرمجيات التسيير (SAP وERP) والإشراف على أدوات الذكاء الاصطناعي.',
  },
};
