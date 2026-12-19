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
import type { SkillCategoryId, SkillItem } from '../data/translations';

export type { SkillCategoryId, SkillItem };

Chart.register(BarController, BarElement, CategoryScale, LinearScale, Tooltip);

interface SkillsChartProps {
  skills: SkillItem[];
  isDark: boolean;
  seriesLabel: string;
  tooltipPrefix: string;
  ariaLabel: string;
}

const LIGHT_CATEGORY_COLORS: Record<SkillCategoryId, string> = {
  soft_lang: '#164B8C',
  finance_mgmt: '#087A4B',
  tech_ai: '#C62838',
};

const DARK_CATEGORY_COLORS: Record<SkillCategoryId, string> = {
  soft_lang: '#5D9CEC',
  finance_mgmt: '#24C284',
  tech_ai: '#F05D6B',
};

export function SkillsChart({
  skills,
  isDark,
  seriesLabel,
  tooltipPrefix,
  ariaLabel,
}: SkillsChartProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartRef = useRef<Chart<'bar'> | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (chartRef.current) {
      chartRef.current.destroy();
    }

    const sortedSkills = [...skills].sort((a, b) => b.percentage - a.percentage);
    const categoryColors = isDark ? DARK_CATEGORY_COLORS : LIGHT_CATEGORY_COLORS;
    const textPrimary = isDark ? '#EDF3FA' : '#0F2440';
    const textMuted = isDark ? '#9FB3CA' : '#5B708B';
    const gridColor = isDark ? '#1C314D' : '#EDF1F6';
    const tooltipBg = isDark ? '#081220' : '#0F2440';

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const valueLabelsPlugin: Plugin<'bar'> = {
      id: 'skillsValueLabels',
      afterDatasetsDraw(chart) {
        const { ctx, scales } = chart;
        const xScale = scales.x;
        const meta = chart.getDatasetMeta(0);
        const baseLeft = xScale?.left ?? 0;
        ctx.save();
        ctx.font = '500 12px "IBM Plex Mono", monospace';
        ctx.fillStyle = textPrimary;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';

        meta.data.forEach((bar, index) => {
          const item = sortedSkills[index];
          if (!item) return;
          const targetX = xScale ? xScale.getPixelForValue(item.percentage) : bar.x;
          const span = Math.max(1, targetX - baseLeft);
          const progress = Math.max(0, Math.min(1, (bar.x - baseLeft) / span));
          ctx.globalAlpha = prefersReducedMotion ? 1 : Math.pow(progress, 1.5);
          const label =
            item.displayPercentage ?? `${item.percentage.toFixed(1).replace('.', ',')}%`;
          ctx.fillText(label, bar.x + 8, bar.y);
        });
        ctx.restore();
      },
    };

    const maxVal = Math.max(...sortedSkills.map((s) => s.percentage), 10);
    const suggestedMax = maxVal > 30 ? 58 : maxVal > 12 ? 25 : 12;

    const config: ChartConfiguration<'bar'> = {
      type: 'bar',
      data: {
        labels: sortedSkills.map((s) => s.name),
        datasets: [
          {
            label: seriesLabel,
            data: sortedSkills.map((s) => s.percentage),
            backgroundColor: sortedSkills.map((s) => categoryColors[s.categoryId]),
            hoverBackgroundColor: isDark ? '#93C5FD' : '#0F2440',
            borderRadius: 5,
            barThickness: sortedSkills.length > 10 ? 18 : 24,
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
              duration: 750,
              easing: 'easeOutQuart',
              delay: (ctx) =>
                ctx.type === 'data' && ctx.mode === 'default'
                  ? Math.min(ctx.dataIndex * 45, 450)
                  : 0,
            },
        layout: {
          padding: {
            right: 64,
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
            callbacks: {
              label(context) {
                const item = sortedSkills[context.dataIndex];
                if (!item) return '';
                const pct =
                  item.displayPercentage ?? `${item.percentage.toFixed(1).replace('.', ',')}%`;
                return ` ${tooltipPrefix} ${pct} (${item.categoryLabel})`;
              },
              afterLabel(context) {
                const item = sortedSkills[context.dataIndex];
                return item?.note ? ` ${item.note}` : '';
              },
            },
          },
        },
        scales: {
          x: {
            beginAtZero: true,
            suggestedMax,
            grid: {
              color: gridColor,
            },
            border: {
              display: false,
            },
            ticks: {
              color: textMuted,
              font: { family: 'IBM Plex Mono, monospace', size: 11 },
              callback(value) {
                return `${value}%`;
              },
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
  }, [skills, isDark, seriesLabel, tooltipPrefix]);

  const dynamicHeight = Math.max(260, skills.length * 34 + 32);

  return (
    <div dir="ltr" className="relative w-full" style={{ height: `${dynamicHeight}px` }}>
      <canvas ref={canvasRef} aria-label={ariaLabel} />
    </div>
  );
}
