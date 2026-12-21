import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Home } from 'lucide-react';
import type { LanguageCode } from '../data/translations';
import { INSTITUTIONAL_EASE } from './InstitutionalMotion';

export type DedicatedPageId =
  | 'before_after'
  | 'skills'
  | 'sectors'
  | 'solutions'
  | 'sources'
  | 'profile';

interface SubPageChromeProps {
  lang: LanguageCode;
  pageId: DedicatedPageId;
  pageLabels: Record<DedicatedPageId, string>;
  onNavigateHome: () => void;
  onNavigatePage: (pageId: DedicatedPageId) => void;
  fullBleed?: boolean;
  children: ReactNode;
}

const PAGE_SEQUENCE: DedicatedPageId[] = [
  'before_after',
  'skills',
  'sectors',
  'profile',
  'solutions',
];

const CHROME_COPY: Record<
  LanguageCode,
  {
    backToHome: string;
    previousLabel: string;
    nextLabel: string;
    homeLabel: string;
  }
> = {
  fr: {
    backToHome: "Retour à l'accueil",
    previousLabel: 'Page précédente',
    nextLabel: 'Page suivante',
    homeLabel: 'Accueil',
  },
  en: {
    backToHome: 'Back to Home',
    previousLabel: 'Previous page',
    nextLabel: 'Next page',
    homeLabel: 'Home',
  },
  ar: {
    backToHome: 'العودة إلى الرئيسية',
    previousLabel: 'الصفحة السابقة',
    nextLabel: 'الصفحة التالية',
    homeLabel: 'الرئيسية',
  },
};

export function SubPageChrome({
  lang,
  pageId,
  pageLabels,
  onNavigateHome,
  onNavigatePage,
  fullBleed = false,
  children,
}: SubPageChromeProps) {
  const copy = CHROME_COPY[lang];
  const currentIndex = PAGE_SEQUENCE.indexOf(pageId);
  const prevId =
    currentIndex > 0 ? PAGE_SEQUENCE[currentIndex - 1] : null;
  const nextId =
    currentIndex >= 0 && currentIndex < PAGE_SEQUENCE.length - 1
      ? PAGE_SEQUENCE[currentIndex + 1]
      : null;

  const containerClass = fullBleed
    ? 'mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-10'
    : '';

  return (
    <div
      className={
        fullBleed
          ? 'space-y-10'
          : 'mx-auto w-full max-w-[1400px] space-y-10 px-4 sm:px-6 lg:px-10'
      }
    >
      {/* Top Breadcrumb & Quick Page Switcher */}
      <div className={containerClass}>
        <div className="flex flex-col justify-between gap-4 border-b border-[#DCE3EC] pb-5 sm:flex-row sm:items-center dark:border-[#1E324D]">
          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex min-h-[40px] items-center gap-2 self-start rounded-lg border border-[#DCE3EC] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F2440] whitespace-nowrap shrink-0 transition-colors hover:border-[#164B8C] hover:text-[#164B8C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B8C] dark:border-[#243B59] dark:bg-[#0E1F38] dark:text-[#EDF3FA] dark:hover:border-[#5D9CEC] dark:hover:text-[#63A4F5]"
          >
            <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
            <span>{copy.backToHome}</span>
          </button>

          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label={pageLabels[pageId]}
          >
            {PAGE_SEQUENCE.map((id) => {
              const isActive = id === pageId;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onNavigatePage(id)}
                  className={`relative min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B8C] ${
                    isActive
                      ? 'text-white dark:text-[#091526]'
                      : 'border border-[#DCE3EC] bg-white text-[#44556B] hover:border-[#164B8C]/60 hover:text-[#0B2547] dark:border-[#243B59] dark:bg-[#0E1F38] dark:text-[#B6C7DC] dark:hover:border-[#5D9CEC]/60 dark:hover:text-[#EDF3FA]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="subpage-active-tab"
                      transition={{ duration: 0.28, ease: INSTITUTIONAL_EASE }}
                      aria-hidden="true"
                      className="absolute inset-0 -z-0 rounded-lg bg-[#0B2547] shadow-sm dark:bg-[#5D9CEC]"
                    />
                  )}
                  <span className="relative z-10">{pageLabels[id]}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Dedicated Page Content */}
      <div className={fullBleed ? 'space-y-12' : ''}>{children}</div>

      {/* Bottom Prev / Home / Next Page Bar */}
      <div className={containerClass}>
        <nav
          aria-label={pageLabels[pageId]}
          className="flex flex-col items-stretch justify-between gap-3 rounded-2xl border border-[#DCE3EC] bg-white p-5 sm:flex-row sm:items-center dark:border-[#1E324D] dark:bg-[#0E1F38]"
        >
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onNavigateHome}
              className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] px-3.5 py-2 text-xs font-semibold text-[#0F2440] whitespace-nowrap shrink-0 transition-colors hover:border-[#164B8C] dark:border-[#243B59] dark:bg-[#132948] dark:text-[#EDF3FA]"
            >
              <Home className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy.homeLabel}</span>
            </button>

            {prevId && (
              <button
                type="button"
                onClick={() => onNavigatePage(prevId)}
                className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-[#DCE3EC] bg-white px-4 py-2 text-xs font-semibold text-[#0F2440] whitespace-nowrap shrink-0 transition-colors hover:border-[#164B8C] hover:text-[#164B8C] dark:border-[#243B59] dark:bg-[#0E1F38] dark:text-[#EDF3FA] dark:hover:border-[#5D9CEC] dark:hover:text-[#63A4F5]"
              >
                <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
                <span>
                  {copy.previousLabel}: {pageLabels[prevId]}
                </span>
              </button>
            )}
          </div>

          {nextId && (
            <button
              type="button"
              onClick={() => onNavigatePage(nextId)}
              className="btn-institutional-sheen inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#0B2547] px-5 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#164B8C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B8C] dark:bg-[#2566B5] dark:hover:bg-[#3175C8]"
            >
              <span>
                {copy.nextLabel}: {pageLabels[nextId]}
              </span>
              <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
            </button>
          )}
        </nav>
      </div>
    </div>
  );
}
