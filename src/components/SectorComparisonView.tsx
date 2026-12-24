import { ArrowLeft, ArrowRight, Factory, Landmark, Sprout } from 'lucide-react';
import type { SectorComparisonCell, SectorId, SectorModuleCopy } from '../data/sectorModels';

interface SectorComparisonViewProps {
  data: SectorModuleCopy;
  onSelectSector: (sectorId: SectorId) => void;
  onBackToSectors: () => void;
}

const SECTOR_HEADER_STYLE: Record<SectorId, { bg: string; Icon: typeof Sprout }> = {
  primaire: { bg: 'bg-[#3f6a58]', Icon: Sprout },
  secondaire: { bg: 'bg-[#4a607a]', Icon: Factory },
  tertiaire: { bg: 'bg-[#52607d]', Icon: Landmark },
};

function renderComparisonCell(cell: string | SectorComparisonCell) {
  if (typeof cell === 'string') {
    return cell;
  }
  return (
    <>
      {cell.lead && (
        <strong className="font-bold text-[#0F2440] tabular-nums dark:text-[#EDF3FA]">
          {cell.lead}
        </strong>
      )}
      {cell.body && (
        <>
          {cell.lead ? ' ' : ''}
          <span>{cell.body}</span>
        </>
      )}
      {cell.note && (
        <>
          {cell.lead || cell.body ? ' ' : ''}
          <em className="italic text-[#5B708B] dark:text-[#9FB3CA]">{cell.note}</em>
        </>
      )}
      {cell.after && (
        <>
          {' '}
          <span>{cell.after}</span>
        </>
      )}
    </>
  );
}

export function SectorComparisonView({
  data,
  onSelectSector,
  onBackToSectors,
}: SectorComparisonViewProps) {
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DCE3EC] pb-5 dark:border-[#1E324D]">
        <button
          type="button"
          onClick={onBackToSectors}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#DCE3EC] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F2440] whitespace-nowrap shrink-0 transition-colors hover:border-[#164B8C] hover:text-[#164B8C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B8C] dark:border-[#243B59] dark:bg-[#0E1F38] dark:text-[#EDF3FA] dark:hover:border-[#5D9CEC] dark:hover:text-[#63A4F5]"
        >
          <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
          <span>{data.comparison.backToSectors}</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          {data.order.map((sectorId) => (
            <button
              key={sectorId}
              type="button"
              onClick={() => onSelectSector(sectorId)}
              className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-opacity hover:opacity-90 ${SECTOR_HEADER_STYLE[sectorId].bg}`}
            >
              {data.sectors[sectorId].shortName}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h1 className="text-balance text-2xl font-extrabold tracking-tight text-[#0F2440] sm:text-3xl dark:text-[#EDF3FA]">
          {data.comparison.title}
        </h1>
        <div
          className="mt-2 h-1 w-12 rounded-full bg-[#164B8C] dark:bg-[#5D9CEC]"
          aria-hidden="true"
        />
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#44556B] dark:text-[#B6C7DC]">
          {data.comparison.subtitle}
        </p>
      </div>

      {/* Desktop 4-Column Comparison Matrix */}
      <div className="hidden overflow-hidden rounded-2xl border border-[#DCE3EC] bg-white md:block dark:border-[#1E324D] dark:bg-[#0E1F38]">
        <table className="w-full border-collapse text-start">
          <thead>
            <tr className="border-b border-[#DCE3EC] dark:border-[#1E324D]">
              <th
                scope="col"
                className="w-1/4 bg-[#F7F9FB] p-5 text-start text-xs font-bold tracking-wide text-[#5B708B] dark:bg-[#0B192E] dark:text-[#9FB3CA]"
              >
                {data.comparison.criterionHeader}
              </th>
              {data.order.map((sectorId) => {
                const sector = data.sectors[sectorId];
                const { bg, Icon } = SECTOR_HEADER_STYLE[sectorId];
                return (
                  <th key={sectorId} scope="col" className={`w-1/4 p-5 text-start text-white ${bg}`}>
                    <div className="flex items-center gap-2 text-xs font-medium text-white/80">
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{sector.shortName}</span>
                    </div>
                    <p className="mt-1 text-sm font-bold leading-snug text-white">
                      {sector.fullTitle}
                    </p>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {data.comparison.rows.map((row) => (
              <tr
                key={row.criterion}
                className="border-t border-[#EDF1F6] align-top dark:border-[#1E324D]"
              >
                <th
                  scope="row"
                  className="bg-[#F7F9FB]/60 p-5 text-start text-sm font-bold text-[#0F2440] dark:bg-[#0B192E]/60 dark:text-[#EDF3FA]"
                >
                  {row.criterion}
                </th>
                <td className="p-5 text-sm leading-relaxed text-[#334863] dark:text-[#C8D7EA]">
                  {renderComparisonCell(row.primaire)}
                </td>
                <td className="p-5 text-sm leading-relaxed text-[#334863] dark:text-[#C8D7EA]">
                  {renderComparisonCell(row.secondaire)}
                </td>
                <td className="p-5 text-sm leading-relaxed text-[#334863] dark:text-[#C8D7EA]">
                  {renderComparisonCell(row.tertiaire)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t border-[#DCE3EC] bg-[#F7F9FB] dark:border-[#1E324D] dark:bg-[#0B192E]">
              <td className="p-5" />
              {data.order.map((sectorId) => (
                <td key={sectorId} className="p-5">
                  <button
                    type="button"
                    onClick={() => onSelectSector(sectorId)}
                    className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold text-white whitespace-nowrap transition-opacity hover:opacity-90 ${SECTOR_HEADER_STYLE[sectorId].bg}`}
                  >
                    <span>{data.comparison.openSectorLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
                  </button>
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Mobile Stacked Cards */}
      <div className="space-y-4 md:hidden">
        {data.comparison.rows.map((row) => (
          <article
            key={row.criterion}
            className="overflow-hidden rounded-xl border border-[#DCE3EC] bg-white dark:border-[#1E324D] dark:bg-[#0E1F38]"
          >
            <h2 className="border-b border-[#DCE3EC] bg-[#F7F9FB] px-4 py-3 text-sm font-bold text-[#0F2440] dark:border-[#1E324D] dark:bg-[#0B192E] dark:text-[#EDF3FA]">
              {row.criterion}
            </h2>
            <div className="divide-y divide-[#EDF1F6] dark:divide-[#1E324D]">
              <div className="p-4">
                <p className="text-xs font-bold text-[#3f6a58] dark:text-[#6EC29E]">
                  {data.sectors.primaire.shortName}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#334863] dark:text-[#C8D7EA]">
                  {renderComparisonCell(row.primaire)}
                </p>
              </div>
              <div className="p-4">
                <p className="text-xs font-bold text-[#4a607a] dark:text-[#8EB5E0]">
                  {data.sectors.secondaire.shortName}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#334863] dark:text-[#C8D7EA]">
                  {renderComparisonCell(row.secondaire)}
                </p>
              </div>
              <div className="p-4">
                <p className="text-xs font-bold text-[#52607d] dark:text-[#A4B7DF]">
                  {data.sectors.tertiaire.shortName}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#334863] dark:text-[#C8D7EA]">
                  {renderComparisonCell(row.tertiaire)}
                </p>
              </div>
            </div>
          </article>
        ))}

        <div className="grid grid-cols-1 gap-3 pt-2">
          {data.order.map((sectorId) => (
            <button
              key={sectorId}
              type="button"
              onClick={() => onSelectSector(sectorId)}
              className={`flex min-h-[44px] items-center justify-between rounded-xl px-5 py-3 text-sm font-semibold text-white ${SECTOR_HEADER_STYLE[sectorId].bg}`}
            >
              <span>{data.sectors[sectorId].fullTitle}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
