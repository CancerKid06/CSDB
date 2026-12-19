import { useState } from 'react';
import { Briefcase } from 'lucide-react';
import type { SkillsSnapshotCopy, SnapshotKpiTone } from '../data/skillsSnapshot';

interface SkillsSnapshotBandProps {
  copy: SkillsSnapshotCopy;
}

const KPI_ACCENT_STYLES: Record<
  SnapshotKpiTone,
  { bar: string; value: string }
> = {
  soft_lang: {
    bar: 'bg-[#164B8C] dark:bg-[#5D9CEC]',
    value: 'text-[#164B8C] dark:text-[#63A4F5]',
  },
  finance_mgmt: {
    bar: 'bg-[#087A4B] dark:bg-[#24C284]',
    value: 'text-[#087A4B] dark:text-[#24C284]',
  },
  tech_ai: {
    bar: 'bg-[#C62838] dark:bg-[#F05D6B]',
    value: 'text-[#C62838] dark:text-[#F05D6B]',
  },
};

export function SkillsSnapshotBand({ copy }: SkillsSnapshotBandProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      aria-labelledby="workforce-snapshot-heading"
      className="overflow-hidden rounded-xl border border-[#DCE3EC] bg-white transition-colors duration-200 dark:border-[#1E324D] dark:bg-[#0E1F38]"
    >
      {/* Signature 3-color top stripe matching header, footer & observatory cards */}
      <div className="grid h-1 w-full grid-cols-3" aria-hidden="true">
        <span className="bg-[#164B8C] dark:bg-[#4E8FE6]" />
        <span className="bg-[#087A4B] dark:bg-[#24C284]" />
        <span className="bg-[#C62838] dark:bg-[#F05D6B]" />
      </div>

      <div className="space-y-6 p-6 sm:p-8">
        {/* Kicker & Heading matching the site's subpage hierarchy */}
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-[#5B708B] dark:text-[#9FB3CA]">
            {copy.eyebrow}
          </p>
          <h1
            id="workforce-snapshot-heading"
            className="mt-1 text-balance text-2xl font-extrabold tracking-tight text-[#0F2440] sm:text-3xl dark:text-[#EDF3FA]"
          >
            {copy.heading}
          </h1>
        </div>

        {/* 5-Column KPI Strip styled to match site benchmark & KPI cards */}
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
          {copy.kpis.map((kpi) => {
            const accent = KPI_ACCENT_STYLES[kpi.tone];
            return (
              <div
                key={kpi.value}
                className="overflow-hidden rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] dark:border-[#1E324D] dark:bg-[#0B192E]"
              >
                <div className={`h-[3px] w-full ${accent.bar}`} aria-hidden="true" />
                <div className="p-4 text-start">
                  <p
                    className={`font-display tabular-nums text-2xl font-extrabold leading-none tracking-tight ${accent.value}`}
                  >
                    <span dir="ltr" className="inline-block">
                      {kpi.value}
                    </span>
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#44556B] dark:text-[#B6C7DC]">
                    {kpi.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Wide Photo Frame */}
        <div className="overflow-hidden rounded-xl border border-[#DCE3EC] bg-[#F7F9FB] dark:border-[#1E324D] dark:bg-[#091526]">
          {!imageFailed ? (
            <img
              src={copy.imagePath}
              alt={copy.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
              className="aspect-[16/7] max-h-[420px] w-full object-cover"
            />
          ) : (
            <div className="flex aspect-[16/7] max-h-[420px] w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#EDF3FA] via-[#F7F9FB] to-white p-8 text-center dark:from-[#143750] dark:via-[#0F293A] dark:to-[#0A1C2A]">
              <Briefcase className="h-8 w-8 text-[#164B8C] dark:text-[#8CC2FF]" aria-hidden="true" />
              <p className="max-w-md text-sm font-medium text-[#44556B] dark:text-[#CBD9E8]">
                {copy.imageAlt}
              </p>
            </div>
          )}
        </div>

        {/* Bottom Synthesis Paragraph */}
        <p className="max-w-4xl text-sm leading-relaxed text-[#44556B] dark:text-[#B6C7DC]">
          {copy.synthesis}
        </p>
      </div>
    </section>
  );
}
