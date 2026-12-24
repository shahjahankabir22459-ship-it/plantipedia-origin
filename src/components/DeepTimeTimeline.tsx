import React, { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  ERAS,
  EraId,
  TIMELINE_MILESTONES,
  formatDeepTime,
} from '../data/evolutionData';

interface DeepTimeTimelineProps {
  discoveredEras: string[];
  onJumpToNode: (nodeId: string) => void;
  isDark: boolean;
}

export const DeepTimeTimeline: React.FC<DeepTimeTimelineProps> = ({
  discoveredEras,
  onJumpToNode,
  isDark,
}) => {
  const [selectedEra, setSelectedEra] = useState<'all' | EraId>('all');

  const filteredMilestones = useMemo(() => {
    if (selectedEra === 'all') return TIMELINE_MILESTONES;
    return TIMELINE_MILESTONES.filter((m) => m.era === selectedEra);
  }, [selectedEra]);

  const activeEraInfo = useMemo(
    () => (selectedEra === 'all' ? null : ERAS.find((e) => e.id === selectedEra) || null),
    [selectedEra]
  );

  const chartW = 920;
  const chartH = 190;
  const padL = 48;
  const padR = 24;
  const padT = 20;
  const padB = 34;
  const innerW = chartW - padL - padR;
  const innerH = chartH - padT - padB;
  const maxO2 = 35;

  const points = useMemo(() => {
    return TIMELINE_MILESTONES.map((m, idx) => {
      const x = padL + (idx / (TIMELINE_MILESTONES.length - 1)) * innerW;
      const y = padT + innerH - (Math.min(maxO2, m.o2Percent) / maxO2) * innerH;
      return { x, y, milestone: m };
    });
  }, [innerW, innerH]);

  const linePath = useMemo(() => {
    return points
      .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
      .join(' ');
  }, [points]);

  const areaPath = useMemo(() => {
    if (points.length === 0) return '';
    const last = points[points.length - 1];
    const first = points[0];
    return `${linePath} L ${last.x.toFixed(1)} ${(padT + innerH).toFixed(1)} L ${first.x.toFixed(1)} ${(padT + innerH).toFixed(1)} Z`;
  }, [points, linePath, innerH]);

  const svgColors = isDark
    ? {
        grid: '#223A30',
        baseline: '#D6A665',
        area: '#58B0B5',
        line: '#58B0B5',
        dotActive: '#52B788',
        dotMuted: '#345245',
        dotStroke: '#0A1612',
        axisText: '#8CA599',
      }
    : {
        grid: '#DFE4E0',
        baseline: '#8C5820',
        area: '#0F5E63',
        line: '#0F5E63',
        dotActive: '#1B4D3E',
        dotMuted: '#BCC6BF',
        dotStroke: '#FFFFFF',
        axisText: '#68746C',
      };

  return (
    <section
      id="deep-timeline"
      aria-labelledby="timeline-heading"
      className="bg-[#FFFFFF] dark:bg-[#0D1A15]"
    >
      <div className="mx-auto max-w-[1320px] px-6 py-12 lg:px-10 lg:py-16">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between pb-10 border-b border-[#E4E8E5] dark:border-[#223A30]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#505C55] dark:text-[#95ADA1]">
              Deep-Time Chronicle · Atmospheric Oxygen & Flora
            </p>
            <h1
              id="timeline-heading"
              className="mt-2 font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#141B17] dark:text-[#E8F0EB]"
            >
              How early phototrophs built the sky that roses breathe
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-[#505C55] dark:text-[#A2B8AC]">
              Across 4.4 billion years, cyanobacteria and terrestrial forests lifted atmospheric
              oxygen from virtually zero to today’s 21%—opening the ecological stage for flowering
              life.
            </p>
          </div>
          <p className="text-xs text-[#505C55] dark:text-[#95ADA1] shrink-0">
            Eras explored in tree:{' '}
            <span className="font-mono tabular-nums font-medium text-[#141B17] dark:text-[#E8F0EB]">
              {discoveredEras.length}/{ERAS.length}
            </span>
          </p>
        </div>

        {/* Era Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-6">
          <button
            type="button"
            onClick={() => setSelectedEra('all')}
            className={`px-3.5 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedEra === 'all'
                ? 'bg-[#1B4D3E] dark:bg-[#4FB286] text-white dark:text-[#081510] border-[#1B4D3E] dark:border-[#4FB286]'
                : 'bg-[#F6F7F5] dark:bg-[#11221B] text-[#141B17] dark:text-[#E8F0EB] border-[#D7DDD8] dark:border-[#243E34]'
            }`}
          >
            All Eras
          </button>
          {ERAS.map((era) => {
            const active = selectedEra === era.id;
            const visited = discoveredEras.includes(era.id);
            return (
              <button
                key={era.id}
                type="button"
                onClick={() => setSelectedEra(era.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#1B4D3E] dark:bg-[#4FB286] text-white dark:text-[#081510] border-[#1B4D3E] dark:border-[#4FB286]'
                    : 'bg-[#F6F7F5] dark:bg-[#11221B] text-[#141B17] dark:text-[#E8F0EB] border-[#D7DDD8] dark:border-[#243E34]'
                }`}
              >
                {era.name}{' '}
                <span
                  className={`font-mono text-[10px] ${
                    active ? 'text-white/75 dark:text-[#081510]/75' : 'text-[#505C55] dark:text-[#95ADA1]'
                  }`}
                >
                  {era.span.split('–')[0]}
                </span>
                {visited && !active && (
                  <span className="ml-1.5 text-[10px] text-[#1B4D3E] dark:text-[#5EC295]" title="Visited in lineage explorer">
                    ✓
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {activeEraInfo && (
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border border-[#D7DDD8] dark:border-[#243E34] bg-[#F6F7F5] dark:bg-[#11221B] rounded-md px-5 py-3.5">
            <div>
              <span className="font-serif text-base font-medium text-[#141B17] dark:text-[#E8F0EB]">
                {activeEraInfo.name} Eon/Era
              </span>
              <span className="mx-2 text-[#9AA59F] dark:text-[#4D6B5D]">·</span>
              <span className="font-mono text-xs text-[#505C55] dark:text-[#95ADA1]">
                {activeEraInfo.span}
              </span>
              <p className="mt-1 text-xs text-[#505C55] dark:text-[#A2B8AC]">
                {activeEraInfo.description}
              </p>
            </div>
            <span className="font-mono text-xs font-medium text-[#0F5E63] dark:text-[#58B0B5] whitespace-nowrap shrink-0">
              {activeEraInfo.o2Range}
            </span>
          </div>
        )}

        {/* O₂ Chart */}
        <div className="rounded-md border border-[#D7DDD8] dark:border-[#223A30] bg-[#FBFBF9] dark:bg-[#0A1612] p-4 sm:p-6 overflow-x-auto">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs text-[#505C55] dark:text-[#95ADA1]">
            <span className="font-medium text-[#141B17] dark:text-[#E8F0EB]">
              Estimated Atmospheric Oxygen (O₂ %) Across Key Milestones
            </span>
            <span className="font-mono text-[11px]">Modern baseline: 21% O₂</span>
          </div>
          <svg
            viewBox={`0 0 ${chartW} ${chartH}`}
            className="w-full min-w-[640px] h-auto block"
            role="img"
            aria-label="Chart showing atmospheric oxygen rising from near zero during the Hadean to 31 percent during Carboniferous forests and 21 percent today"
          >
            {[0, 10, 21, 35].map((tick) => {
              const y = padT + innerH - (tick / maxO2) * innerH;
              return (
                <g key={tick}>
                  <line
                    x1={padL}
                    x2={chartW - padR}
                    y1={y}
                    y2={y}
                    stroke={tick === 21 ? svgColors.baseline : svgColors.grid}
                    strokeDasharray={tick === 21 ? '4 4' : undefined}
                    strokeWidth="1"
                  />
                  <text
                    x={padL - 8}
                    y={y + 3.5}
                    textAnchor="end"
                    fontSize="10"
                    fill={tick === 21 ? svgColors.baseline : svgColors.axisText}
                    className="font-mono tabular-nums"
                  >
                    {tick}%
                  </text>
                </g>
              );
            })}

            <path d={areaPath} fill={svgColors.area} fillOpacity={isDark ? '0.16' : '0.1'} />
            <path d={linePath} fill="none" stroke={svgColors.line} strokeWidth="2.2" />

            {points.map(({ x, y, milestone }) => {
              const isHighlighted = selectedEra === 'all' || milestone.era === selectedEra;
              return (
                <g
                  key={milestone.id}
                  className="cursor-pointer"
                  onClick={() => onJumpToNode(milestone.linkedNodeId)}
                >
                  <circle
                    cx={x}
                    cy={y}
                    r={isHighlighted ? 5.2 : 3.2}
                    fill={isHighlighted ? svgColors.dotActive : svgColors.dotMuted}
                    stroke={svgColors.dotStroke}
                    strokeWidth="1.5"
                  />
                  <text
                    x={x}
                    y={chartH - 12}
                    textAnchor="middle"
                    fontSize="9.5"
                    fill={svgColors.axisText}
                    className="font-mono tabular-nums"
                  >
                    {formatDeepTime(milestone.ageMa)}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Milestones */}
        <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-0 md:grid-cols-2 lg:grid-cols-3 border-t border-[#E4E8E5] dark:border-[#223A30]">
          {filteredMilestones.map((milestone) => (
            <article
              key={milestone.id}
              className="flex flex-col justify-between py-6 border-b border-[#E4E8E5] dark:border-[#223A30]"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#505C55] dark:text-[#95ADA1]">
                  <span>
                    {milestone.category} · {ERAS.find((e) => e.id === milestone.era)?.name}
                  </span>
                  <span className="font-mono tabular-nums font-medium text-[#141B17] dark:text-[#E8F0EB]">
                    {formatDeepTime(milestone.ageMa)}
                  </span>
                </div>
                <h2 className="mt-2 font-serif text-lg font-medium text-[#141B17] dark:text-[#E8F0EB]">
                  {milestone.label}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#505C55] dark:text-[#9FB6AA]">
                  {milestone.summary}
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between text-xs">
                <span className="font-mono tabular-nums text-[#0F5E63] dark:text-[#58B0B5]">
                  ~{milestone.o2Percent}% O₂
                </span>
                <button
                  type="button"
                  onClick={() => onJumpToNode(milestone.linkedNodeId)}
                  className="inline-flex items-center gap-1 font-medium text-[#1B4D3E] dark:text-[#5EC295] hover:underline underline-offset-4 cursor-pointer"
                >
                  <span>Inspect in Tree</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
