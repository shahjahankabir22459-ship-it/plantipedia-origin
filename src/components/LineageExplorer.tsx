import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  GitBranch,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import {
  EVOLUTION_NODES,
  EvolutionNode,
  PLANTS,
  PlantCladeFilter,
  PlantSpecies,
  findLastCommonAncestor,
  formatDeepTime,
  getLineageNodesForPlant,
} from '../data/evolutionData';
import { getArticleForPlant } from '../data/originArticles';
import { SpecimenPlate } from './SpecimenPlate';

interface LineageExplorerProps {
  selectedPlantId: string;
  onSelectPlant: (id: string) => void;
  focusNodeId: string | null;
  onClearFocusNode: () => void;
  savedPlantIds: string[];
  onToggleSave: (id: string) => void;
  onDiscoverEra: (era: string) => void;
  onOpenArticle: (articleId: string) => void;
  isDark: boolean;
}

const DOMAIN_META: Record<EvolutionNode['domain'], { label: string }> = {
  abiogenesis: { label: 'Prebiotic Origin' },
  photosynthesis: { label: 'Photosynthetic Dawn' },
  'land-plant': { label: 'Terrestrial Flora' },
  seed: { label: 'Seed Architecture' },
  flowering: { label: 'Floral Radiation' },
};

function curvePath(x1: number, y1: number, x2: number, y2: number): string {
  const mx = (x1 + x2) / 2;
  return `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
}

export const LineageExplorer: React.FC<LineageExplorerProps> = ({
  selectedPlantId,
  onSelectPlant,
  focusNodeId,
  onClearFocusNode,
  savedPlantIds,
  onToggleSave,
  onDiscoverEra,
  onOpenArticle,
  isDark,
}) => {
  const [comparePlantId, setComparePlantId] = useState<string>('');
  const [cladeFilter, setCladeFilter] = useState<PlantCladeFilter>('all');
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const selectedPlant = useMemo(
    () => PLANTS.find((p) => p.id === selectedPlantId) || PLANTS[0],
    [selectedPlantId]
  );

  const matchingArticle = useMemo(
    () => getArticleForPlant(selectedPlant.id),
    [selectedPlant.id]
  );

  const comparePlant = useMemo(
    () => (comparePlantId ? PLANTS.find((p) => p.id === comparePlantId) || null : null),
    [comparePlantId]
  );

  const lineageSteps = useMemo(() => getLineageNodesForPlant(selectedPlant), [selectedPlant]);

  const lcaNode = useMemo(() => {
    if (!comparePlant || comparePlant.id === selectedPlant.id) return null;
    return findLastCommonAncestor(selectedPlant, comparePlant);
  }, [selectedPlant, comparePlant]);

  useEffect(() => {
    setIsPlaying(false);
    setStepIndex(Math.max(0, lineageSteps.length - 1));
  }, [selectedPlant.id, lineageSteps.length]);

  useEffect(() => {
    if (!focusNodeId) return;
    const idx = lineageSteps.findIndex((n) => n.id === focusNodeId);
    if (idx >= 0) {
      setStepIndex(idx);
      setIsPlaying(false);
    }
    onClearFocusNode();
  }, [focusNodeId, lineageSteps, onClearFocusNode]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setStepIndex((prev) => {
        if (prev >= lineageSteps.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1700);
    return () => window.clearInterval(timer);
  }, [isPlaying, lineageSteps.length]);

  const activeStepNode = lineageSteps[stepIndex] || lineageSteps[0];

  useEffect(() => {
    if (activeStepNode) {
      onDiscoverEra(activeStepNode.era);
    }
  }, [activeStepNode, onDiscoverEra]);

  const filteredPlants = useMemo(() => {
    if (cladeFilter === 'all') return PLANTS;
    return PLANTS.filter((p) => p.cladeGroup === cladeFilter);
  }, [cladeFilter]);

  const primaryNodeSet = useMemo(() => new Set(selectedPlant.lineageNodeIds), [selectedPlant]);
  const compareNodeSet = useMemo(
    () => (comparePlant ? new Set(comparePlant.lineageNodeIds) : new Set<string>()),
    [comparePlant]
  );

  const highlightedSvgNodeId = useMemo(() => {
    if (!activeStepNode) return null;
    if (EVOLUTION_NODES.some((n) => n.id === activeStepNode.id)) {
      return activeStepNode.id;
    }
    return selectedPlant.parentNodeId;
  }, [activeStepNode, selectedPlant.parentNodeId]);

  const nodeMap = useMemo(() => {
    const m: Record<string, EvolutionNode> = {};
    for (const n of EVOLUTION_NODES) m[n.id] = n;
    return m;
  }, []);

  const isSaved = savedPlantIds.includes(selectedPlant.id);

  // SVG theme palette synced cleanly with light / dark green theme
  const palette = isDark
    ? {
        primary: '#52B788',
        compare: '#58B0B5',
        lca: '#D6A665',
        inactiveEdge: '#223A30',
        inactiveLeaf: '#1D3229',
        inactiveStroke: '#4D6B5D',
        inactiveNodeBg: '#0F1E18',
        textStrong: '#E8F0EB',
        textMuted: '#89A396',
        textEra: '#7D988B',
        flowDash: '#091310',
      }
    : {
        primary: '#1B4D3E',
        compare: '#0F5E63',
        lca: '#8C5820',
        inactiveEdge: '#D2D8D3',
        inactiveLeaf: '#DCE1DD',
        inactiveStroke: '#8F9B93',
        inactiveNodeBg: '#FFFFFF',
        textStrong: '#141B17',
        textMuted: '#5F6B64',
        textEra: '#505C55',
        flowDash: '#FFFFFF',
      };

  const handleReplayFromOrigin = () => {
    setStepIndex(0);
    setIsPlaying(true);
  };

  return (
    <section
      id="lineage-tree"
      aria-labelledby="lineage-heading"
      className="bg-[#FFFFFF] dark:bg-[#0D1A15]"
    >
      <div className="mx-auto max-w-[1320px] px-6 py-12 lg:px-10 lg:py-16">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between pb-8 border-b border-[#E4E8E5] dark:border-[#223A30]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#505C55] dark:text-[#95ADA1]">
              Interactive Cladogram · 4.28 Ga to Present
            </p>
            <h1
              id="lineage-heading"
              className="mt-2 font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#141B17] dark:text-[#E8F0EB]"
            >
              Trace any plant backward to the first photosynthetic spark
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-[#505C55] dark:text-[#A2B8AC]">
              Select any of the {PLANTS.length} Plantipedia species to trace its unbroken ancestry
              back to alkaline vents, or compare two plants to locate their last common ancestor.
            </p>
          </div>

          {/* Compare Dropdown */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <label
              htmlFor="compare-select"
              className="flex items-center gap-2 text-xs font-medium text-[#505C55] dark:text-[#95ADA1]"
            >
              <GitBranch className="w-3.5 h-3.5 text-[#0F5E63] dark:text-[#58B0B5]" aria-hidden="true" />
              <span>Compare with</span>
            </label>
            <select
              id="compare-select"
              value={comparePlantId}
              onChange={(e) => setComparePlantId(e.target.value)}
              className="rounded-md border border-[#D7DDD8] dark:border-[#243E34] bg-[#F6F7F5] dark:bg-[#11221B] px-3 py-2 text-sm text-[#141B17] dark:text-[#E8F0EB] focus:border-[#1B4D3E] dark:focus:border-[#4FB286] focus:outline-none"
            >
              <option value="">Single lineage trace</option>
              {PLANTS.filter((p) => p.id !== selectedPlant.id).map((p) => (
                <option key={p.id} value={p.id}>
                  {p.commonName} ({p.scientificName})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Filter & Plant Selector Bar */}
        <div className="flex flex-col gap-4 py-6 border-b border-[#E4E8E5] dark:border-[#223A30] lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-1 p-1 rounded-lg bg-[#EDF0EC] dark:bg-[#13261F] w-fit">
            {(
              [
                { id: 'all', label: 'All Plants' },
                { id: 'flowering', label: 'Flowering' },
                { id: 'gymnosperms', label: 'Ancient Seeds' },
                { id: 'spore-bearing', label: 'Ferns & Moss' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCladeFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  cladeFilter === tab.id
                    ? 'bg-white dark:bg-[#1E3A2F] text-[#141B17] dark:text-[#E8F0EB] shadow-sm'
                    : 'text-[#505C55] dark:text-[#95ADA1] hover:text-[#141B17] dark:hover:text-[#E8F0EB]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 lg:pb-0">
            {filteredPlants.map((plant) => {
              const isActive = plant.id === selectedPlant.id;
              const isComp = comparePlant?.id === plant.id;
              return (
                <button
                  key={plant.id}
                  type="button"
                  onClick={() => onSelectPlant(plant.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#1B4D3E] dark:bg-[#4FB286] text-white dark:text-[#081510] border-[#1B4D3E] dark:border-[#4FB286]'
                      : isComp
                      ? 'bg-[#E3EFF0] dark:bg-[#143033] text-[#0F5E63] dark:text-[#66C2C7] border-[#0F5E63] dark:border-[#58B0B5]'
                      : 'bg-white dark:bg-[#10201A] text-[#141B17] dark:text-[#DCE8E1] border-[#D7DDD8] dark:border-[#243E34] hover:border-[#1B4D3E] dark:hover:border-[#4FB286]'
                  }`}
                >
                  {plant.commonName}
                </button>
              );
            })}
          </div>
        </div>

        {/* Comparison Summary */}
        {comparePlant && lcaNode && (
          <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border border-[#D7DDD8] dark:border-[#243E34] bg-[#F6F7F5] dark:bg-[#11221B] px-5 py-3.5 rounded-md">
            <div className="text-sm text-[#141B17] dark:text-[#E8F0EB]">
              <span className="font-semibold text-[#1B4D3E] dark:text-[#5EC295]">
                {selectedPlant.commonName}
              </span>{' '}
              and{' '}
              <span className="font-semibold text-[#0F5E63] dark:text-[#58B0B5]">
                {comparePlant.commonName}
              </span>{' '}
              last shared an ancestor at{' '}
              <button
                type="button"
                onClick={() => {
                  const idx = lineageSteps.findIndex((n) => n.id === lcaNode.id);
                  if (idx >= 0) {
                    setStepIndex(idx);
                    setIsPlaying(false);
                  }
                }}
                className="font-semibold underline underline-offset-4 decoration-[#8C5820] dark:decoration-[#D6A665] text-[#8C5820] dark:text-[#D6A665] cursor-pointer"
              >
                {lcaNode.label}
              </button>{' '}
              ({lcaNode.scientificName})
            </div>
            <div className="flex items-center gap-4 text-xs text-[#505C55] dark:text-[#95ADA1]">
              <span className="font-mono tabular-nums font-medium text-[#141B17] dark:text-[#E8F0EB]">
                Diverged ~{formatDeepTime(lcaNode.ageMa)}
              </span>
              <button
                type="button"
                onClick={() => setComparePlantId('')}
                className="text-xs underline underline-offset-2 hover:text-[#141B17] dark:hover:text-[#E8F0EB] cursor-pointer"
              >
                Clear
              </button>
            </div>
          </div>
        )}

        {/* Interactive Split */}
        <div className="mt-8 grid grid-cols-1 gap-8 xl:grid-cols-12 items-start">
          {/* Cladogram Stage */}
          <div className="xl:col-span-8 flex flex-col gap-4">
            <div className="rounded-md border border-[#D7DDD8] dark:border-[#223A30] bg-[#FBFBF9] dark:bg-[#0A1612] overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E8E5] dark:border-[#223A30] px-5 py-3 text-xs text-[#505C55] dark:text-[#95ADA1]">
                <div className="flex flex-wrap items-center gap-5">
                  <span className="inline-flex items-center gap-2">
                    <span
                      className="inline-block w-5 h-0.5"
                      style={{ backgroundColor: palette.primary }}
                      aria-hidden="true"
                    />
                    <span>{selectedPlant.commonName} lineage</span>
                  </span>
                  {comparePlant && (
                    <span className="inline-flex items-center gap-2">
                      <span
                        className="inline-block w-5 border-t-2 border-dashed"
                        style={{ borderColor: palette.compare }}
                        aria-hidden="true"
                      />
                      <span>{comparePlant.commonName} lineage</span>
                    </span>
                  )}
                  {lcaNode && (
                    <span className="inline-flex items-center gap-2">
                      <span
                        className="inline-block w-2.5 h-2.5 rotate-45"
                        style={{ backgroundColor: palette.lca }}
                        aria-hidden="true"
                      />
                      <span>Shared ancestor</span>
                    </span>
                  )}
                </div>
                <span className="font-mono text-[11px] tabular-nums">
                  Click any node to inspect
                </span>
              </div>

              <div className="overflow-x-auto">
                <svg
                  viewBox="0 0 1230 600"
                  className="w-full min-w-[760px] h-auto block select-none"
                  role="img"
                  aria-label={`Evolutionary phylogenetic tree tracing ${selectedPlant.commonName} back to alkaline hydrothermal vents`}
                >
                  <g className="pointer-events-none">
                    <rect x="0" y="0" width="205" height="600" fill={isDark ? '#58B0B5' : '#0F5E63'} fillOpacity={isDark ? '0.06' : '0.035'} />
                    <rect x="205" y="0" width="275" height="600" fill={isDark ? '#4FB286' : '#1B4D3E'} fillOpacity={isDark ? '0.04' : '0.025'} />
                    <rect x="480" y="0" width="180" height="600" fill={isDark ? '#58B0B5' : '#0F5E63'} fillOpacity={isDark ? '0.05' : '0.03'} />
                    <rect x="660" y="0" width="270" height="600" fill={isDark ? '#4FB286' : '#1B4D3E'} fillOpacity={isDark ? '0.035' : '0.02'} />
                    <rect x="930" y="0" width="300" height="600" fill={isDark ? '#D6A665' : '#9B3654'} fillOpacity={isDark ? '0.03' : '0.02'} />

                    <text x="20" y="24" fill={palette.textEra} className="font-mono" fontSize="10">
                      HADEAN · 4.3 Ga
                    </text>
                    <text x="220" y="24" fill={palette.textEra} className="font-mono" fontSize="10">
                      ARCHEAN · 3.9–2.5 Ga
                    </text>
                    <text x="492" y="24" fill={palette.textEra} className="font-mono" fontSize="10">
                      PROTEROZOIC · 1.6 Ga
                    </text>
                    <text x="675" y="24" fill={palette.textEra} className="font-mono" fontSize="10">
                      PALEOZOIC · 470–290 Ma
                    </text>
                    <text x="945" y="24" fill={palette.textEra} className="font-mono" fontSize="10">
                      MESOZOIC–NOW · 140 Ma
                    </text>
                  </g>

                  {/* Background inactive edges */}
                  <g>
                    {EVOLUTION_NODES.map((node) => {
                      if (!node.parentId) return null;
                      const parent = nodeMap[node.parentId];
                      if (!parent) return null;
                      return (
                        <path
                          key={`bg-${node.id}`}
                          d={curvePath(parent.x, parent.y, node.x, node.y)}
                          fill="none"
                          stroke={palette.inactiveEdge}
                          strokeWidth="1.6"
                        />
                      );
                    })}
                    {PLANTS.map((plant) => {
                      const parent = nodeMap[plant.parentNodeId];
                      if (!parent) return null;
                      return (
                        <path
                          key={`leaf-bg-${plant.id}`}
                          d={curvePath(parent.x, parent.y, 1110, plant.treeY)}
                          fill="none"
                          stroke={palette.inactiveLeaf}
                          strokeWidth="1.2"
                        />
                      );
                    })}
                  </g>

                  {/* Compare path */}
                  {comparePlant && (
                    <g>
                      {EVOLUTION_NODES.map((node) => {
                        if (!node.parentId) return null;
                        const parent = nodeMap[node.parentId];
                        if (!parent) return null;
                        if (compareNodeSet.has(node.id) && compareNodeSet.has(parent.id)) {
                          return (
                            <path
                              key={`cmp-${node.id}`}
                              d={curvePath(parent.x, parent.y, node.x, node.y)}
                              fill="none"
                              stroke={palette.compare}
                              strokeWidth="2.8"
                              strokeDasharray="6 5"
                            />
                          );
                        }
                        return null;
                      })}
                      {nodeMap[comparePlant.parentNodeId] && (
                        <path
                          d={curvePath(
                            nodeMap[comparePlant.parentNodeId].x,
                            nodeMap[comparePlant.parentNodeId].y,
                            1110,
                            comparePlant.treeY
                          )}
                          fill="none"
                          stroke={palette.compare}
                          strokeWidth="2.6"
                          strokeDasharray="6 5"
                        />
                      )}
                    </g>
                  )}

                  {/* Primary active path */}
                  <g>
                    {EVOLUTION_NODES.map((node) => {
                      if (!node.parentId) return null;
                      const parent = nodeMap[node.parentId];
                      if (!parent) return null;
                      if (primaryNodeSet.has(node.id) && primaryNodeSet.has(parent.id)) {
                        return (
                          <g key={`act-${node.id}`}>
                            <path
                              d={curvePath(parent.x, parent.y, node.x, node.y)}
                              fill="none"
                              stroke={palette.primary}
                              strokeWidth="3.2"
                            />
                            <path
                              d={curvePath(parent.x, parent.y, node.x, node.y)}
                              fill="none"
                              stroke={palette.flowDash}
                              strokeWidth="1.2"
                              strokeDasharray="4 10"
                              opacity="0.55"
                              className="lineage-flow"
                            />
                          </g>
                        );
                      }
                      return null;
                    })}
                    {nodeMap[selectedPlant.parentNodeId] && (
                      <path
                        d={curvePath(
                          nodeMap[selectedPlant.parentNodeId].x,
                          nodeMap[selectedPlant.parentNodeId].y,
                          1110,
                          selectedPlant.treeY
                        )}
                        fill="none"
                        stroke={palette.primary}
                        strokeWidth="3.2"
                      />
                    )}
                  </g>

                  {/* Nodes */}
                  {EVOLUTION_NODES.map((node) => {
                    const isPrimary = primaryNodeSet.has(node.id);
                    const isCompare = compareNodeSet.has(node.id);
                    const isCurrent = highlightedSvgNodeId === node.id;
                    const isLCA = lcaNode?.id === node.id;
                    const labelBelow =
                      node.y >= 380 ||
                      node.id === 'luca' ||
                      node.id === 'cyanobacteria' ||
                      node.id === 'viridiplantae';
                    const labelY = isCurrent ? node.y - 20 : labelBelow ? node.y + 20 : node.y - 16;

                    return (
                      <g
                        key={node.id}
                        className="cursor-pointer focus:outline-none"
                        role="button"
                        tabIndex={0}
                        aria-label={`${node.label}, ${formatDeepTime(node.ageMa)}`}
                        onClick={() => {
                          const idx = lineageSteps.findIndex((n) => n.id === node.id);
                          if (idx >= 0) {
                            setStepIndex(idx);
                            setIsPlaying(false);
                          }
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            const idx = lineageSteps.findIndex((n) => n.id === node.id);
                            if (idx >= 0) {
                              setStepIndex(idx);
                              setIsPlaying(false);
                            }
                          }
                        }}
                      >
                        {isCurrent && (
                          <circle
                            cx={node.x}
                            cy={node.y}
                            r="15"
                            fill={palette.primary}
                            fillOpacity="0.18"
                            stroke={palette.primary}
                            strokeWidth="1.2"
                          />
                        )}

                        {isLCA ? (
                          <polygon
                            points={`${node.x},${node.y - 9} ${node.x + 9},${node.y} ${node.x},${node.y + 9} ${node.x - 9},${node.y}`}
                            fill={palette.lca}
                            stroke={palette.inactiveNodeBg}
                            strokeWidth="2"
                          />
                        ) : (
                          <circle
                            cx={node.x}
                            cy={node.y}
                            r={isCurrent ? 8 : isPrimary || isCompare ? 6.5 : 4.5}
                            fill={
                              isCurrent || isPrimary
                                ? palette.primary
                                : isCompare
                                ? palette.compare
                                : palette.inactiveNodeBg
                            }
                            stroke={
                              isPrimary
                                ? palette.primary
                                : isCompare
                                ? palette.compare
                                : palette.inactiveStroke
                            }
                            strokeWidth="2"
                          />
                        )}

                        <text
                          x={node.x}
                          y={labelY}
                          textAnchor="middle"
                          fontSize={isCurrent ? '11.5' : '10'}
                          fontWeight={isCurrent || isPrimary ? 600 : 400}
                          fill={isCurrent || isPrimary || isCompare ? palette.textStrong : palette.textMuted}
                        >
                          {node.label}
                        </text>
                        <text
                          x={node.x}
                          y={labelY + 11}
                          textAnchor="middle"
                          fontSize="9"
                          fill={palette.textMuted}
                          className="font-mono tabular-nums"
                        >
                          {formatDeepTime(node.ageMa)}
                        </text>
                      </g>
                    );
                  })}

                  {/* Leaf Labels */}
                  {PLANTS.map((plant: PlantSpecies) => {
                    const isActive = plant.id === selectedPlant.id;
                    const isComp = comparePlant?.id === plant.id;
                    return (
                      <g
                        key={plant.id}
                        className="cursor-pointer"
                        role="button"
                        tabIndex={0}
                        aria-label={`Select ${plant.commonName}`}
                        onClick={() => onSelectPlant(plant.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onSelectPlant(plant.id);
                          }
                        }}
                      >
                        <circle
                          cx={1110}
                          cy={plant.treeY}
                          r={isActive || isComp ? 5 : 3}
                          fill={
                            isActive
                              ? palette.primary
                              : isComp
                              ? palette.compare
                              : palette.inactiveStroke
                          }
                        />
                        <text
                          x={1122}
                          y={plant.treeY + 3.5}
                          fontSize={isActive || isComp ? '11.5' : '10.5'}
                          fontWeight={isActive || isComp ? 600 : 400}
                          fill={
                            isActive
                              ? palette.primary
                              : isComp
                              ? palette.compare
                              : palette.textMuted
                          }
                        >
                          {plant.commonName}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* Stepper Rail */}
            <div className="rounded-md border border-[#D7DDD8] dark:border-[#223A30] bg-[#F6F7F5] dark:bg-[#11221B] p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="text-xs text-[#505C55] dark:text-[#95ADA1]">
                  <span className="font-semibold text-[#141B17] dark:text-[#E8F0EB]">
                    {selectedPlant.commonName} Lineage Path
                  </span>{' '}
                  · Step{' '}
                  <span className="font-mono tabular-nums font-medium text-[#141B17] dark:text-[#E8F0EB]">
                    {stepIndex + 1}/{lineageSteps.length}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setStepIndex((i) => Math.max(0, i - 1));
                    }}
                    disabled={stepIndex === 0}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#D7DDD8] dark:border-[#243E34] bg-white dark:bg-[#0F1E18] px-2.5 py-1.5 text-xs font-medium text-[#141B17] dark:text-[#E8F0EB] hover:border-[#1B4D3E] dark:hover:border-[#4FB286] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Older</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (stepIndex >= lineageSteps.length - 1) {
                        handleReplayFromOrigin();
                      } else {
                        setIsPlaying((p) => !p);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#1B4D3E] dark:bg-[#4FB286] px-3 py-1.5 text-xs font-medium text-white dark:text-[#081510] hover:bg-[#143A2F] dark:hover:bg-[#62C297] cursor-pointer"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Pause</span>
                      </>
                    ) : stepIndex >= lineageSteps.length - 1 ? (
                      <>
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Replay from Origin</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Play Trace</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setStepIndex((i) => Math.min(lineageSteps.length - 1, i + 1));
                    }}
                    disabled={stepIndex >= lineageSteps.length - 1}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#D7DDD8] dark:border-[#243E34] bg-white dark:bg-[#0F1E18] px-2.5 py-1.5 text-xs font-medium text-[#141B17] dark:text-[#E8F0EB] hover:border-[#1B4D3E] dark:hover:border-[#4FB286] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <span>Newer</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
                {lineageSteps.map((step, idx) => {
                  const active = idx === stepIndex;
                  const past = idx < stepIndex;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => {
                        setIsPlaying(false);
                        setStepIndex(idx);
                      }}
                      className={`text-left px-3 py-2 rounded-md border transition-colors cursor-pointer min-w-0 ${
                        active
                          ? 'bg-[#1B4D3E] dark:bg-[#4FB286] text-white dark:text-[#081510] border-[#1B4D3E] dark:border-[#4FB286]'
                          : past
                          ? 'bg-white dark:bg-[#0F1E18] text-[#141B17] dark:text-[#E8F0EB] border-[#B6C4BC] dark:border-[#345949] hover:border-[#1B4D3E] dark:hover:border-[#4FB286]'
                          : 'bg-transparent text-[#505C55] dark:text-[#95ADA1] border-[#D7DDD8] dark:border-[#223A30] hover:border-[#1B4D3E] dark:hover:border-[#4FB286]'
                      }`}
                    >
                      <div
                        className={`font-mono text-[10px] tabular-nums ${
                          active
                            ? 'text-white/80 dark:text-[#081510]/80'
                            : 'text-[#6A756E] dark:text-[#86A093]'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')} · {formatDeepTime(step.ageMa)}
                      </div>
                      <div className="text-xs font-medium truncate">{step.label}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Dossier */}
          <aside className="xl:col-span-4 flex flex-col gap-5 rounded-md border border-[#D7DDD8] dark:border-[#223A30] bg-[#FBFBF9] dark:bg-[#0F1E18] p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[#505C55] dark:text-[#95ADA1]">
                  {selectedPlant.cladeLabel} · {selectedPlant.family}
                </p>
                <h2 className="mt-1 font-serif text-2xl font-medium text-[#141B17] dark:text-[#E8F0EB]">
                  {selectedPlant.commonName}
                </h2>
                <p className="font-serif italic text-sm text-[#505C55] dark:text-[#95ADA1]">
                  {selectedPlant.scientificName}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onToggleSave(selectedPlant.id)}
                className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSaved
                    ? 'border-[#1B4D3E] dark:border-[#4FB286] bg-[#1B4D3E] dark:bg-[#4FB286] text-white dark:text-[#081510]'
                    : 'border-[#D7DDD8] dark:border-[#243E34] bg-white dark:bg-[#13261F] text-[#141B17] dark:text-[#E8F0EB]'
                }`}
              >
                {isSaved ? (
                  <>
                    <BookmarkCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Saved</span>
                  </>
                ) : (
                  <>
                    <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Save</span>
                  </>
                )}
              </button>
            </div>

            <SpecimenPlate plant={selectedPlant} aspectClass="aspect-[4/3]" />

            {matchingArticle && (
              <button
                type="button"
                onClick={() => onOpenArticle(matchingArticle.id)}
                className="w-full flex items-center justify-between gap-3 rounded-md border border-[#D7DDD8] dark:border-[#2A463B] bg-white dark:bg-[#13261F] px-3.5 py-2.5 text-left hover:border-[#1B4D3E] dark:hover:border-[#4FB286] transition-colors cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-medium text-[#1B4D3E] dark:text-[#5EC295]">
                    Read Shared-Origin Monograph
                  </div>
                  <div className="text-xs text-[#141B17] dark:text-[#E8F0EB] truncate">
                    {matchingArticle.title}
                  </div>
                </div>
                <BookOpen className="w-4 h-4 text-[#1B4D3E] dark:text-[#5EC295] shrink-0" aria-hidden="true" />
              </button>
            )}

            {activeStepNode && (
              <div className="pt-4 border-t border-[#E4E8E5] dark:border-[#223A30]">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-xs font-medium text-[#505C55] dark:text-[#95ADA1]">
                    {DOMAIN_META[activeStepNode.domain].label} · {activeStepNode.rank}
                  </span>
                  <span className="font-mono text-xs font-medium tabular-nums text-[#1B4D3E] dark:text-[#5EC295]">
                    ~{formatDeepTime(activeStepNode.ageMa)}
                  </span>
                </div>
                <h3 className="mt-1 font-serif text-xl font-medium text-[#141B17] dark:text-[#E8F0EB]">
                  {activeStepNode.label}
                </h3>
                <p className="text-xs font-serif italic text-[#505C55] dark:text-[#95ADA1]">
                  {activeStepNode.scientificName}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#2D3831] dark:text-[#C5D6CE]">
                  {activeStepNode.summary}
                </p>

                <dl className="mt-4 divide-y divide-[#E4E8E5] dark:divide-[#223A30] text-xs">
                  <div className="py-2.5">
                    <dt className="font-medium text-[#505C55] dark:text-[#95ADA1]">
                      Key Innovation
                    </dt>
                    <dd className="mt-0.5 text-[#141B17] dark:text-[#E8F0EB] leading-relaxed">
                      {activeStepNode.innovation}
                    </dd>
                  </div>
                  <div className="py-2.5">
                    <dt className="font-medium text-[#505C55] dark:text-[#95ADA1]">
                      Atmosphere & Setting
                    </dt>
                    <dd className="mt-0.5 text-[#141B17] dark:text-[#E8F0EB] leading-relaxed">
                      {activeStepNode.atmosphereNote}
                    </dd>
                  </div>
                  <div className="py-2.5">
                    <dt className="font-medium text-[#505C55] dark:text-[#95ADA1]">
                      Fossil & Molecular Record
                    </dt>
                    <dd className="mt-0.5 text-[#141B17] dark:text-[#E8F0EB] leading-relaxed">
                      {activeStepNode.fossilEvidence}
                    </dd>
                  </div>
                </dl>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
};
