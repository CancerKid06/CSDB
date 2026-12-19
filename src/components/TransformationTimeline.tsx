import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { TimelineStep } from '../data/translations';

export type { TimelineStep };

interface TransformationTimelineProps {
  guide: string;
  steps: TimelineStep[];
  selectedStepId: string;
  onSelectStep: (id: string) => void;
  labels: {
    timelineAriaLabel: string;
    prevLabel: string;
    nextLabel: string;
    ofWord: string;
    pointsHeading: string;
    workerImpactHeading: string;
    comparisonHeading: string;
    beforeLabel: string;
    afterLabel: string;
  };
}

export function TransformationTimeline({
  guide,
  steps,
  selectedStepId,
  onSelectStep,
  labels,
}: TransformationTimelineProps) {
  const activeIndex = Math.max(
    0,
    steps.findIndex((s) => s.id === selectedStepId)
  );
  const activeStep = steps[activeIndex] ?? steps[0];
  if (!activeStep) return null;

  const progressPercent =
    steps.length > 1 ? (activeIndex / (steps.length - 1)) * 100 : 0;

  const phaseAccent =
    activeStep.phaseTone === 'before'
      ? 'text-[#0F2440] dark:text-[#EDF3FA]'
      : activeStep.phaseTone === 'transition'
        ? 'text-[#C62838] dark:text-[#F05D6B]'
        : 'text-[#087A4B] dark:text-[#24C284]';

  const handlePrev = () => {
    if (activeIndex > 0) {
      onSelectStep(steps[activeIndex - 1].id);
    }
  };

  const handleNext = () => {
    if (activeIndex < steps.length - 1) {
      onSelectStep(steps[activeIndex + 1].id);
    }
  };

  return (
    <div className="rounded-xl border border-[#DCE3EC] bg-white p-6 md:p-8 dark:border-[#1E324D] dark:bg-[#0E1F38]">
      <div className="flex flex-col justify-between gap-4 border-b border-[#DCE3EC] pb-5 sm:flex-row sm:items-end dark:border-[#1E324D]">
        <p className="max-w-3xl text-sm leading-relaxed text-[#44556B] dark:text-[#B6C7DC]">
          {guide}
        </p>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handlePrev}
            disabled={activeIndex === 0}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] px-3 py-1.5 text-xs font-semibold text-[#0F2440] whitespace-nowrap shrink-0 transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B8C] dark:border-[#243B59] dark:bg-[#132948] dark:text-[#EDF3FA] dark:hover:bg-[#183358]"
          >
            <ChevronLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            <span>{labels.prevLabel}</span>
          </button>
          <button
            type="button"
            onClick={handleNext}
            disabled={activeIndex === steps.length - 1}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#164B8C] px-3.5 py-1.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#113B6F] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B8C] dark:bg-[#2566B5] dark:hover:bg-[#3175C8]"
          >
            <span>{labels.nextLabel}</span>
            <ChevronRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Desktop horizontal chronological track */}
      <div className="relative mt-8 hidden lg:block">
        <div
          className="absolute top-4 end-[12.5%] start-[12.5%] h-0.5 bg-[#DCE3EC] dark:bg-[#243B59]"
          aria-hidden="true"
        />
        <div
          className="absolute top-4 start-[12.5%] h-0.5 bg-[#164B8C] transition-all duration-200 dark:bg-[#5D9CEC]"
          style={{ width: `${progressPercent * 0.75}%` }}
          aria-hidden="true"
        />

        <div
          className="relative grid grid-cols-4 gap-4"
          role="tablist"
          aria-label={labels.timelineAriaLabel}
        >
          {steps.map((step, index) => {
            const isSelected = step.id === activeStep.id;
            const isVisited = index <= activeIndex;

            return (
              <button
                key={step.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectStep(step.id)}
                className="group flex flex-col items-center text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#164B8C]"
              >
                <span
                  className={`font-mono-tabular relative z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 text-xs font-bold transition-all duration-150 ${
                    isSelected
                      ? 'scale-110 border-[#164B8C] bg-[#164B8C] text-white shadow-sm dark:border-[#5D9CEC] dark:bg-[#5D9CEC] dark:text-[#091526]'
                      : isVisited
                        ? 'border-[#164B8C] bg-white text-[#164B8C] dark:border-[#5D9CEC] dark:bg-[#0E1F38] dark:text-[#5D9CEC]'
                        : 'border-[#C5D0DE] bg-white text-[#5B708B] group-hover:border-[#8EA0B8] group-hover:text-[#0F2440] dark:border-[#2B4364] dark:bg-[#0E1F38] dark:text-[#9FB3CA] dark:group-hover:border-[#4E6D96] dark:group-hover:text-[#EDF3FA]'
                  }`}
                >
                  {index + 1}
                </span>

                <span
                  className={`font-mono-tabular mt-3 text-xs font-semibold transition-colors ${
                    isSelected
                      ? 'text-[#164B8C] dark:text-[#63A4F5]'
                      : 'text-[#5B708B] dark:text-[#9FB3CA]'
                  }`}
                >
                  {step.period}
                </span>
                <span
                  className={`mt-1 text-sm font-bold leading-snug transition-colors ${
                    isSelected
                      ? 'text-[#0F2440] dark:text-[#EDF3FA]'
                      : 'text-[#334863] group-hover:text-[#0F2440] dark:text-[#B6C7DC] dark:group-hover:text-[#EDF3FA]'
                  }`}
                >
                  {step.title}
                </span>
                <span className="mt-1 text-xs text-[#5B708B] dark:text-[#8CA3BE]">
                  {step.phaseLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile / Tablet vertical chronological track */}
      <div
        className="relative mt-6 space-y-3 lg:hidden"
        role="tablist"
        aria-label={labels.timelineAriaLabel}
      >
        {steps.map((step, index) => {
          const isSelected = step.id === activeStep.id;
          return (
            <button
              key={step.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onSelectStep(step.id)}
              className={`flex w-full items-start gap-3.5 rounded-lg border p-3.5 text-start transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B8C] ${
                isSelected
                  ? 'border-[#164B8C] bg-[#164B8C]/[0.05] dark:border-[#5D9CEC] dark:bg-[#5D9CEC]/10'
                  : 'border-[#DCE3EC] bg-[#F7F9FB] hover:bg-white dark:border-[#1E324D] dark:bg-[#132948] dark:hover:bg-[#163053]'
              }`}
            >
              <span
                className={`font-mono-tabular mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold ${
                  isSelected
                    ? 'border-[#164B8C] bg-[#164B8C] text-white dark:border-[#5D9CEC] dark:bg-[#5D9CEC] dark:text-[#091526]'
                    : 'border-[#C5D0DE] bg-white text-[#5B708B] dark:border-[#2B4364] dark:bg-[#0E1F38] dark:text-[#9FB3CA]'
                }`}
              >
                {index + 1}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-mono-tabular text-xs font-semibold text-[#164B8C] dark:text-[#63A4F5]">
                    {step.period}
                  </span>
                  <span className="text-xs text-[#5B708B] dark:text-[#9FB3CA]">
                    {step.phaseLabel}
                  </span>
                </div>
                <p className="mt-0.5 text-sm font-bold text-[#0F2440] dark:text-[#EDF3FA]">
                  {step.title}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active timeline stage content */}
      <div
        role="tabpanel"
        aria-live="polite"
        className="mt-8 rounded-xl border border-[#DCE3EC] bg-[#F7F9FB] p-5 sm:p-6 dark:border-[#1E324D] dark:bg-[#0B192E]"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#DCE3EC] pb-4 dark:border-[#1E324D]">
          <div>
            <p className={`text-xs font-semibold ${phaseAccent}`}>
              {activeStep.stepNumber} {labels.ofWord} {steps.length} · {activeStep.phaseLabel}
            </p>
            <h3 className="mt-1 text-lg font-bold text-[#0F2440] sm:text-xl dark:text-[#EDF3FA]">
              <span className="font-mono-tabular text-[#164B8C] dark:text-[#63A4F5]">
                {activeStep.period}
              </span>{' '}
              — {activeStep.title}
            </h3>
          </div>
        </div>

        <p className="mt-4 text-sm font-medium leading-relaxed text-[#0F2440] sm:text-base dark:text-[#EDF3FA]">
          {activeStep.summary}
        </p>

        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-7">
            <p className="text-xs font-semibold text-[#5B708B] dark:text-[#9FB3CA]">
              {labels.pointsHeading}
            </p>
            <ul className="space-y-2.5 text-sm leading-relaxed text-[#334863] dark:text-[#C8D7EA]">
              {activeStep.keyPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#164B8C] dark:bg-[#5D9CEC]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="rounded-lg border border-[#DCE3EC] bg-white p-4 dark:border-[#1E324D] dark:bg-[#0E1F38]">
              <p className="text-xs font-semibold text-[#087A4B] dark:text-[#24C284]">
                {labels.workerImpactHeading}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#0F2440] dark:text-[#EDF3FA]">
                {activeStep.workerImpact}
              </p>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-5">
            <p className="text-xs font-semibold text-[#5B708B] dark:text-[#9FB3CA]">
              {labels.comparisonHeading}
            </p>
            <div className="rounded-lg border border-[#C62838]/25 bg-white p-4 dark:border-[#F05D6B]/30 dark:bg-[#0E1F38]">
              <p className="text-xs font-semibold text-[#C62838] dark:text-[#F05D6B]">
                {labels.beforeLabel}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#0F2440] dark:text-[#EDF3FA]">
                {activeStep.beforePoint}
              </p>
            </div>
            <div className="rounded-lg border border-[#087A4B]/30 bg-white p-4 dark:border-[#24C284]/30 dark:bg-[#0E1F38]">
              <p className="text-xs font-semibold text-[#087A4B] dark:text-[#24C284]">
                {labels.afterLabel}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#0F2440] dark:text-[#EDF3FA]">
                {activeStep.afterPoint}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
