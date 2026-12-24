import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Bookmark, BookmarkCheck, BookOpen, Search } from 'lucide-react';
import {
  PLANTS,
  PlantCladeFilter,
  formatDeepTime,
} from '../data/evolutionData';
import { getArticleForPlant } from '../data/originArticles';
import { SpecimenPlate } from './SpecimenPlate';

interface PlantIndexProps {
  selectedPlantId: string;
  savedPlantIds: string[];
  onToggleSave: (id: string) => void;
  onTracePlant: (id: string) => void;
  onOpenArticle: (articleId: string) => void;
}

export const PlantIndex: React.FC<PlantIndexProps> = ({
  selectedPlantId,
  savedPlantIds,
  onToggleSave,
  onTracePlant,
  onOpenArticle,
}) => {
  const [query, setQuery] = useState<string>('');
  const [filter, setFilter] = useState<'saved' | PlantCladeFilter>('all');

  const visiblePlants = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PLANTS.filter((p) => {
      if (filter === 'saved' && !savedPlantIds.includes(p.id)) return false;
      if (filter !== 'all' && filter !== 'saved' && p.cladeGroup !== filter) return false;
      if (!q) return true;
      return (
        p.commonName.toLowerCase().includes(q) ||
        p.scientificName.toLowerCase().includes(q) ||
        p.family.toLowerCase().includes(q) ||
        p.cladeLabel.toLowerCase().includes(q)
      );
    });
  }, [query, filter, savedPlantIds]);

  return (
    <section
      id="plant-index"
      aria-labelledby="index-heading"
      className="border-t border-[#D7DDD8] dark:border-[#223A30] bg-[#F6F7F5] dark:bg-[#091310]"
    >
      <div className="mx-auto max-w-[1320px] px-6 py-14 lg:px-10 lg:py-20">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between pb-10 border-b border-[#D7DDD8] dark:border-[#223A30]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#505C55] dark:text-[#95ADA1]">
              Plantipedia Ecosystem Directory · {PLANTS.length} Catalogued Lineages
            </p>
            <h2
              id="index-heading"
              className="mt-2 font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#141B17] dark:text-[#E8F0EB]"
            >
              Browse every plant’s evolutionary dossier
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#505C55] dark:text-[#A2B8AC]">
              Search by common name, genus, or family—jump straight to the tree or open that
              plant’s canonical shared-origin article.
            </p>
          </div>

          <div className="relative w-full lg:w-80">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6A756E] dark:text-[#7E988C]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search rose, pine, Rosaceae..."
              aria-label="Search Plantipedia species"
              className="w-full rounded-md border border-[#D7DDD8] dark:border-[#243E34] bg-white dark:bg-[#0F1E18] pl-9 pr-3 py-2.5 text-sm text-[#141B17] dark:text-[#E8F0EB] placeholder:text-[#7A857E] dark:placeholder:text-[#6B867A] focus:border-[#1B4D3E] dark:focus:border-[#4FB286] focus:outline-none"
            />
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-6">
          <div className="flex items-center gap-1 p-1 rounded-lg bg-[#E7ECE8] dark:bg-[#13261F] overflow-x-auto no-scrollbar">
            {(
              [
                { id: 'all', label: `All (${PLANTS.length})` },
                { id: 'flowering', label: 'Flowering' },
                { id: 'gymnosperms', label: 'Ancient Seeds' },
                { id: 'spore-bearing', label: 'Ferns & Moss' },
                { id: 'saved', label: `Saved (${savedPlantIds.length})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === tab.id
                    ? 'bg-white dark:bg-[#1E3A2F] text-[#141B17] dark:text-[#E8F0EB] shadow-sm'
                    : 'text-[#505C55] dark:text-[#95ADA1] hover:text-[#141B17] dark:hover:text-[#E8F0EB]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <p className="text-xs text-[#505C55] dark:text-[#95ADA1]">
            Showing{' '}
            <span className="font-mono tabular-nums text-[#141B17] dark:text-[#E8F0EB]">
              {visiblePlants.length}
            </span>{' '}
            species
          </p>
        </div>

        {/* Grid */}
        {visiblePlants.length === 0 ? (
          <div className="rounded-md border border-[#D7DDD8] dark:border-[#223A30] bg-white dark:bg-[#0F1E18] p-12 text-center">
            <p className="font-serif text-xl text-[#141B17] dark:text-[#E8F0EB]">
              {filter === 'saved' ? 'No saved lineages yet' : 'No plants match your search'}
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setFilter('all');
              }}
              className="mt-5 rounded-md bg-[#1B4D3E] dark:bg-[#4FB286] px-4 py-2 text-xs font-medium text-white dark:text-[#081510] cursor-pointer"
            >
              Show All Plants
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visiblePlants.map((plant) => {
              const isSelected = plant.id === selectedPlantId;
              const isSaved = savedPlantIds.includes(plant.id);
              const article = getArticleForPlant(plant.id);
              return (
                <article
                  key={plant.id}
                  className={`flex flex-col rounded-md border bg-white dark:bg-[#0F1E18] p-4 transition-colors ${
                    isSelected
                      ? 'border-[#1B4D3E] dark:border-[#4FB286]'
                      : 'border-[#D7DDD8] dark:border-[#223A30] hover:border-[#9CA8A0] dark:hover:border-[#3A6351]'
                  }`}
                >
                  <SpecimenPlate plant={plant} aspectClass="aspect-[4/3]" />

                  <div className="mt-4 flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#505C55] dark:text-[#95ADA1]">
                        <span className="truncate">
                          {plant.family} · {plant.cladeLabel}
                        </span>
                        <span className="font-mono tabular-nums shrink-0 text-[#141B17] dark:text-[#E8F0EB]">
                          ~{formatDeepTime(plant.originAgeMa)}
                        </span>
                      </div>
                      <h3 className="mt-1.5 font-serif text-xl font-medium text-[#141B17] dark:text-[#E8F0EB]">
                        {plant.commonName}
                      </h3>
                      <p className="font-serif italic text-xs text-[#505C55] dark:text-[#95ADA1]">
                        {plant.scientificName}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#505C55] dark:text-[#9FB6AA] line-clamp-3">
                        {plant.originStory}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#E4E8E5] dark:border-[#223A30] flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-4">
                        <button
                          type="button"
                          onClick={() => onTracePlant(plant.id)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B4D3E] dark:text-[#5EC295] hover:underline underline-offset-4 cursor-pointer"
                        >
                          <span>Trace</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        {article && (
                          <button
                            type="button"
                            onClick={() => onOpenArticle(article.id)}
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#0F5E63] dark:text-[#58B0B5] hover:underline underline-offset-4 cursor-pointer"
                          >
                            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Article</span>
                          </button>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onToggleSave(plant.id)}
                        aria-label={isSaved ? `Remove ${plant.commonName} from saved` : `Save ${plant.commonName}`}
                        className="inline-flex items-center gap-1 text-xs text-[#505C55] dark:text-[#95ADA1] hover:text-[#141B17] dark:hover:text-[#E8F0EB] cursor-pointer"
                      >
                        {isSaved ? (
                          <>
                            <BookmarkCheck className="w-3.5 h-3.5 text-[#1B4D3E] dark:text-[#5EC295]" aria-hidden="true" />
                            <span className="text-[#1B4D3E] dark:text-[#5EC295] font-medium">Saved</span>
                          </>
                        ) : (
                          <>
                            <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Save</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
