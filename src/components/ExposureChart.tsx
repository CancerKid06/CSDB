import { useEffect, useRef } from 'react';
import {
  Chart,
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  type ChartConfiguration,
  type Plugin,
} from 'chart.js';
import type { ExposureLevelItem } from '../data/translations';

export type { ExposureLevelItem };

Chart.register(BarController, BarElement, CategoryScale, LinearScale, Tooltip);

interface ExposureChartProps {
  levels: ExposureLevelItem[];
  isDark: boolean;
  seriesLabel: string;
  countSuffix: string;
  outOfLabel: string;
  examplesPrefix: string;
  ariaLabel: string;
}

const LIGHT_TONE_COLORS: Record<ExposureLevelItem['tone'], string> = {
  risk: '#C62838',
  amber: '#164B8C',
  neutral: '#5B708B',
  growth: '#087A4B',
};

const DARK_TONE_COLORS: Record<ExposureLevelItem['tone'], string> = {
  risk: '#F05D6B',
  amber: '#5D9CEC',
  neutral: '#8CA3BE',
  growth: '#24C284',
};

export function ExposureChart({
  levels,
  isDark,
  seriesLabel,
  countSuffix,
  outOfLabel,
  examplesPrefix,
  ariaLabel,
}: ExposureChartProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartRef = useRef<Chart<'bar'> | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (chartRef.current) {
      chartRef.current.destroy();
    }

    const toneColors = isDark ? DARK_TONE_COLORS : LIGHT_TONE_COLORS;
    const textPrimary = isDark ? '#EDF3FA' : '#0F2440';
    const textMuted = isDark ? '#9FB3CA' : '#5B708B';
    const gridColor = isDark ? '#1C314D' : '#EDF1F6';
    const tooltipBg = isDark ? '#081220' : '#0F2440';

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const valueLabelsPlugin: Plugin<'bar'> = {
      id: 'exposureValueLabels',
      afterDatasetsDraw(chart) {
        const { ctx, scales } = chart;
        const xScale = scales.x;
        const meta = chart.getDatasetMeta(0);
        const baseLeft = xScale?.left ?? 0;
        ctx.save();
        ctx.font = '500 12px "IBM Plex Mono", "IBM Plex Sans Arabic", monospace';
        ctx.fillStyle = textPrimary;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';

        meta.data.forEach((bar, index) => {
          const item = levels[index];
          if (!item) return;
          const targetX = xScale ? xScale.getPixelForValue(item.occupationsCount) : bar.x;
          const span = Math.max(1, targetX - baseLeft);
          const progress = Math.max(0, Math.min(1, (bar.x - baseLeft) / span));
          ctx.globalAlpha = prefersReducedMotion ? 1 : Math.pow(progress, 1.5);
          const label = `${item.occupationsCount} ${countSuffix} (${item.percentage.toFixed(1).replace('.', ',')}%)`;
          ctx.fillText(label, bar.x + 8, bar.y);
        });
        ctx.restore();
      },
    };

    const config: ChartConfiguration<'bar'> = {
      type: 'bar',
      data: {
        labels: levels.map((item) => item.shortLabel),
        datasets: [
          {
            label: seriesLabel,
            data: levels.map((item) => item.occupationsCount),
            backgroundColor: levels.map((item) => toneColors[item.tone]),
            borderRadius: 6,
            barThickness: 24,
          },
        ],
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        animation: prefersReducedMotion
          ? false
          : {
              duration: 850,
              easing: 'easeOutQuart',
              delay: (ctx) =>
                ctx.type === 'data' && ctx.mode === 'default' ? ctx.dataIndex * 85 : 0,
            },
        layout: {
          padding: {
            right: 155,
          },
        },
        plugins: {
          legend: {
            display: false,
          },
          tooltip: {
            backgroundColor: tooltipBg,
            borderColor: isDark ? '#2B4568' : 'transparent',
            borderWidth: isDark ? 1 : 0,
            titleFont: { family: 'Plus Jakarta Sans, IBM Plex Sans Arabic, sans-serif', size: 13, weight: 'bold' },
            bodyFont: { family: 'DM Sans, IBM Plex Sans Arabic, sans-serif', size: 12 },
            padding: 12,
            cornerRadius: 8,
            displayColors: true,
            callbacks: {
              title(items) {
                const idx = items[0]?.dataIndex ?? 0;
                return levels[idx]?.level ?? '';
              },
              label(context) {
                const item = levels[context.dataIndex];
                if (!item) return '';
                return ` ${item.occupationsCount} ${countSuffix} ${outOfLabel} (${item.percentage.toFixed(1).replace('.', ',')} %)`;
              },
              afterLabel(context) {
                const item = levels[context.dataIndex];
                return item ? ` ${examplesPrefix} ${item.examples}` : '';
              },
            },
          },
        },
        scales: {
          x: {
            beginAtZero: true,
            max: 160,
            grid: {
              color: gridColor,
            },
            border: {
              display: false,
            },
            ticks: {
              color: textMuted,
              font: { family: 'IBM Plex Mono, monospace', size: 11 },
              stepSize: 40,
            },
          },
          y: {
            grid: {
              display: false,
            },
            border: {
              display: false,
            },
            ticks: {
              color: textPrimary,
              font: { family: 'DM Sans, IBM Plex Sans Arabic, sans-serif', size: 12, weight: 500 },
            },
          },
        },
      },
      plugins: [valueLabelsPlugin],
    };

    chartRef.current = new Chart(canvas, config);

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
    };
  }, [levels, isDark, seriesLabel, countSuffix, outOfLabel, examplesPrefix]);

  return (
    <div dir="ltr" className="relative h-[220px] w-full">
      <canvas ref={canvasRef} aria-label={ariaLabel} />
    </div>
  );
}
