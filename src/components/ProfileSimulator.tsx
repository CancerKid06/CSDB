import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  TrendingUp,
  X,
} from 'lucide-react';
import { INSTITUTIONAL_EASE } from './InstitutionalMotion';
import type { LocalizedContent, SimulatorFilterId, SimulatorRole } from '../data/translations';

export type { SimulatorRole };

interface ProfileSimulatorProps {
  roles: SimulatorRole[];
  copy: LocalizedContent['simulatorSection']['copy'];
}

export function ProfileSimulator({ roles, copy }: ProfileSimulatorProps) {
  const [selectedRoleId, setSelectedRoleId] = useState<string>(roles[0]?.id ?? '');
  const [skillLevel, setSkillLevel] = useState<number>(35);
  const [sectorFilter, setSectorFilter] = useState<SimulatorFilterId>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const activeRole = roles.find((r) => r.id === selectedRoleId) ?? roles[0];
  if (!activeRole) return null;

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredRoles = roles.filter((role) => {
    const matchesSector = sectorFilter === 'all' || role.sectorGroup === sectorFilter;
    const matchesQuery =
      !normalizedQuery ||
      role.label.toLowerCase().includes(normalizedQuery) ||
      role.sectorContext.toLowerCase().includes(normalizedQuery);
    return matchesSector && matchesQuery;
  });

  const adjustedRisk = Math.max(
    12,
    Math.min(92, Math.round(activeRole.baseExposure - skillLevel * 0.48))
  );

  const levelTier =
    skillLevel < 34
      ? copy.tierBeginner
      : skillLevel < 68
        ? copy.tierIntermediate
        : copy.tierAdvanced;

  const status =
    adjustedRisk >= 64
      ? {
          label: copy.statusHighLabel,
          colorClass: 'text-[#C62838] dark:text-[#F05D6B]',
          bgClass:
            'bg-[#C62838]/[0.07] border-[#C62838]/30 dark:bg-[#F05D6B]/10 dark:border-[#F05D6B]/30',
          barBgClass: 'bg-[#C62838] dark:bg-[#F05D6B]',
          Icon: AlertTriangle,
          summary: copy.statusHighSummary,
        }
      : adjustedRisk >= 40
        ? {
            label: copy.statusMidLabel,
            colorClass: 'text-[#164B8C] dark:text-[#63A4F5]',
            bgClass:
              'bg-[#164B8C]/[0.07] border-[#164B8C]/30 dark:bg-[#5D9CEC]/10 dark:border-[#5D9CEC]/30',
            barBgClass: 'bg-[#164B8C] dark:bg-[#5D9CEC]',
            Icon: TrendingUp,
            summary: copy.statusMidSummary,
          }
        : {
            label: copy.statusLowLabel,
            colorClass: 'text-[#087A4B] dark:text-[#24C284]',
            bgClass:
              'bg-[#087A4B]/[0.07] border-[#087A4B]/30 dark:bg-[#24C284]/10 dark:border-[#24C284]/30',
            barBgClass: 'bg-[#087A4B] dark:bg-[#24C284]',
            Icon: ShieldCheck,
            summary: copy.statusLowSummary,
          };

  const recommendedSkills =
    skillLevel < 50 ? activeRole.foundationalSkills : activeRole.advancedSkills;

  const StatusIcon = status.Icon;

  return (
    <div className="rounded-xl border border-[#DCE3EC] bg-white p-6 md:p-8 dark:border-[#1E324D] dark:bg-[#0E1F38]">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Controls Column */}
        <div className="space-y-6 lg:col-span-5">
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <label className="block text-sm font-semibold text-[#0F2440] dark:text-[#EDF3FA]">
                {copy.step1Label}
              </label>
              <span className="font-mono-tabular text-xs font-medium text-[#5B708B] dark:text-[#9FB3CA]">
                {filteredRoles.length} {copy.rolesCountSuffix}
              </span>
            </div>

            {/* Sector filter tabs */}
            <div
              className="mt-3 flex flex-wrap items-center gap-1.5"
              role="tablist"
              aria-label={copy.sectorFilterAriaLabel}
            >
              {copy.sectorFilters.map((filterItem) => {
                const isActive = sectorFilter === filterItem.id;
                return (
                  <button
                    key={filterItem.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSectorFilter(filterItem.id)}
                    className={`relative min-h-[34px] rounded-md border px-2.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B8C] ${
                      isActive
                        ? 'border-transparent text-white dark:text-[#091526]'
                        : 'border-[#DCE3EC] bg-[#F7F9FB] text-[#44556B] hover:border-[#B8C5D6] hover:text-[#0F2440] dark:border-[#1E324D] dark:bg-[#132948] dark:text-[#B6C7DC] dark:hover:border-[#32517A] dark:hover:text-[#EDF3FA]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="simulator-sector-active"
                        transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                        className="absolute inset-0 rounded-md bg-[#0B2547] shadow-sm dark:bg-[#F6C84C]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{filterItem.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Search bar */}
            <div className="relative mt-3">
              <Search
                className="pointer-events-none absolute top-1/2 start-3 h-4 w-4 -translate-y-1/2 text-[#5B708B] dark:text-[#8CA3BE]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={copy.searchPlaceholder}
                aria-label={copy.searchAriaLabel}
                className="min-h-[40px] w-full rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] py-2 ps-9 pe-9 text-sm text-[#0F2440] placeholder:text-[#5B708B] focus:border-[#164B8C] focus:bg-white focus:outline-none dark:border-[#1E324D] dark:bg-[#132948] dark:text-[#EDF3FA] dark:placeholder:text-[#8CA3BE] dark:focus:border-[#5D9CEC] dark:focus:bg-[#0B192E]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={copy.resetFilterLabel}
                  className="absolute top-1/2 end-2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-[#5B708B] transition-colors hover:bg-[#DCE3EC]/60 hover:text-[#0F2440] dark:text-[#8CA3BE] dark:hover:bg-[#1E324D] dark:hover:text-[#EDF3FA]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Scrollable roles list or empty state */}
            {filteredRoles.length > 0 ? (
              <div
                className="mt-3 flex max-h-[340px] flex-col gap-2 overflow-y-auto pe-1"
                role="radiogroup"
                aria-label={copy.radioAriaLabel}
              >
                {filteredRoles.map((role) => {
                  const isSelected = role.id === activeRole.id;
                  return (
                    <button
                      key={role.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setSelectedRoleId(role.id)}
                      className={`flex min-h-[44px] w-full shrink-0 items-center justify-start rounded-lg border px-4 py-2.5 text-start text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B8C] ${
                        isSelected
                          ? 'border-[#164B8C] bg-[#164B8C]/[0.07] text-[#0F2440] dark:border-[#5D9CEC] dark:bg-[#5D9CEC]/15 dark:text-[#EDF3FA]'
                          : 'border-[#DCE3EC] bg-[#F7F9FB] text-[#44556B] hover:border-[#B8C5D6] hover:text-[#0F2440] dark:border-[#1E324D] dark:bg-[#132948] dark:text-[#B6C7DC] dark:hover:border-[#32517A] dark:hover:text-[#EDF3FA]'
                      }`}
                    >
                      <span className="truncate">{role.label}</span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="mt-3 rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] p-5 text-center dark:border-[#1E324D] dark:bg-[#132948]">
                <p className="text-sm text-[#44556B] dark:text-[#B6C7DC]">{copy.emptySearchText}</p>
                <button
                  type="button"
                  onClick={() => {
                    setSectorFilter('all');
                    setSearchQuery('');
                  }}
                  className="mt-3 inline-flex min-h-[36px] items-center rounded-md border border-[#164B8C] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#164B8C] transition-colors hover:bg-[#164B8C] hover:text-white dark:border-[#5D9CEC] dark:bg-[#0E1F38] dark:text-[#63A4F5] dark:hover:bg-[#5D9CEC] dark:hover:text-[#091526]"
                >
                  {copy.resetFilterLabel}
                </button>
              </div>
            )}
          </div>

          <div className="border-t border-[#DCE3EC] pt-6 dark:border-[#1E324D]">
            <div className="flex items-center justify-between gap-4">
              <label
                htmlFor="ai-skill-slider"
                className="flex items-center gap-2 text-sm font-semibold text-[#0F2440] dark:text-[#EDF3FA]"
              >
                <SlidersHorizontal
                  className="h-4 w-4 shrink-0 text-[#164B8C] dark:text-[#63A4F5]"
                  aria-hidden="true"
                />
                <span>{copy.step2Label}</span>
              </label>
              <span className="font-mono-tabular shrink-0 text-sm font-semibold text-[#164B8C] dark:text-[#63A4F5]">
                {levelTier} ({skillLevel}/100)
              </span>
            </div>

            <div className="mt-4">
              <input
                id="ai-skill-slider"
                type="range"
                min={0}
                max={100}
                step={1}
                value={skillLevel}
                onChange={(e) => setSkillLevel(Number(e.target.value))}
                className="skill-slider w-full"
              />
              <div className="mt-2 flex justify-between text-xs text-[#5B708B] dark:text-[#8CA3BE]">
                <span>{copy.scaleMin}</span>
                <span>{copy.scaleMid}</span>
                <span>{copy.scaleMax}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Result Column */}
        <div className="space-y-6 border-t border-[#DCE3EC] pt-6 lg:col-span-7 lg:border-t-0 lg:border-s lg:pt-0 lg:ps-8 dark:border-[#1E324D]">
          <p className="text-xs leading-relaxed text-[#5B708B] dark:text-[#9FB3CA]">
            {copy.riskExplanation}
          </p>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeRole.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: INSTITUTIONAL_EASE }}
              className="space-y-6"
            >
              <div className={`rounded-xl border p-5 transition-colors duration-200 ${status.bgClass}`}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <StatusIcon className={`h-5 w-5 shrink-0 ${status.colorClass}`} aria-hidden="true" />
                    <span className={`text-base font-bold ${status.colorClass}`}>{status.label}</span>
                  </div>
                  <span className="font-mono-tabular text-sm font-semibold text-[#0F2440] dark:text-[#EDF3FA]">
                    {copy.exposurePrefix} {adjustedRisk} / 100
                  </span>
                </div>
                <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-white/90 dark:bg-[#091526]/80">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: adjustedRisk / 100 }}
                    transition={{ type: 'spring', stiffness: 220, damping: 28 }}
                    className={`h-full w-full origin-left rounded-full rtl:origin-right ${status.barBgClass}`}
                  />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#334863] dark:text-[#C8D7EA]">
                  {status.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <motion.div
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2, ease: INSTITUTIONAL_EASE }}
                  className="rounded-xl border border-[#C62838]/25 bg-[#F7F9FB] p-4 transition-shadow hover:shadow-md dark:border-[#F05D6B]/30 dark:bg-[#0B192E]"
                >
                  <p className="text-xs font-semibold text-[#C62838] dark:text-[#F05D6B]">
                    {copy.beforeLabel}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#0F2440] dark:text-[#EDF3FA]">
                    {activeRole.beforeAI}
                  </p>
                </motion.div>
                <motion.div
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2, ease: INSTITUTIONAL_EASE }}
                  className="rounded-xl border border-[#087A4B]/30 bg-[#F7F9FB] p-4 transition-shadow hover:shadow-md dark:border-[#24C284]/30 dark:bg-[#0B192E]"
                >
                  <p className="text-xs font-semibold text-[#087A4B] dark:text-[#24C284]">
                    {copy.afterLabel}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#0F2440] dark:text-[#EDF3FA]">
                    {activeRole.afterAI}
                  </p>
                </motion.div>
              </div>

              <div className="border-t border-[#DCE3EC] pt-5 dark:border-[#1E324D]">
                <h3 className="text-sm font-semibold text-[#0F2440] dark:text-[#EDF3FA]">
                  {copy.prioritySkillsTitle}
                </h3>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {recommendedSkills.map((skill, idx) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.22, delay: idx * 0.04, ease: INSTITUTIONAL_EASE }}
                      whileHover={{ y: -2 }}
                      className="flex items-start gap-3 rounded-xl border border-[#DCE3EC] bg-white p-3.5 transition-colors hover:border-[#164B8C]/40 dark:border-[#1E324D] dark:bg-[#0B192E] dark:hover:border-[#F6C84C]/40"
                    >
                      <span className="font-mono-tabular text-xs font-semibold text-[#C8962E] dark:text-[#F6C84C]">
                        0{idx + 1}.
                      </span>
                      <span className="text-sm font-medium leading-snug text-[#0F2440] dark:text-[#EDF3FA]">
                        {skill}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
