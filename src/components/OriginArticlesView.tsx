import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import { PLANTS } from '../data/evolutionData';
import { ORIGIN_ARTICLES, getPlantsForArticle } from '../data/originArticles';
import { SpecimenPlate } from './SpecimenPlate';

interface OriginArticlesViewProps {
  onOpenArticle: (articleId: string) => void;
  onTracePlant: (plantId: string) => void;
  onOpenAbiogenesis: () => void;
}

export const OriginArticlesView: React.FC<OriginArticlesViewProps> = ({
  onOpenArticle,
  onTracePlant,
  onOpenAbiogenesis,
}) => {
  const [query, setQuery] = useState('');
  const [scope, setScope] = useState<'all' | 'shared' | 'unique'>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ORIGIN_ARTICLES.filter((article) => {
      if (scope === 'shared' && article.plantIds.length < 2) return false;
      if (scope === 'unique' && article.plantIds.length !== 1) return false;
      if (!q) return true;
      const memberNames = getPlantsForArticle(article)
        .map((p) => `${p.commonName} ${p.scientificName} ${p.family}`)
        .join(' ')
        .toLowerCase();
      return (
        article.title.toLowerCase().includes(q) ||
        article.cladeName.toLowerCase().includes(q) ||
        article.subtitle.toLowerCase().includes(q) ||
        memberNames.includes(q)
      );
    });
  }, [query, scope]);

  return (
    <section className="mx-auto max-w-[1320px] px-6 py-12 lg:px-10 lg:py-16">
      {/* Header */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between pb-8 border-b border-[#D7DDD8] dark:border-[#223A30]">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#505C55] dark:text-[#95ADA1]">
            Plantipedia Origins Library · {ORIGIN_ARTICLES.length} Canonical Articles for{' '}
            {PLANTS.length} Species
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#141B17] dark:text-[#E8F0EB]">
            Shared-origin botanical monographs
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-[#505C55] dark:text-[#A2B8AC]">
            Instead of repeating identical history for closely related plants, species that share
            the exact same evolutionary origin—like Rose, Oak, and Mango—are gathered together in
            one definitive web article.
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
            placeholder="Search rose, orchid, gymnosperm..."
            aria-label="Search origin articles"
            className="w-full rounded-md border border-[#D7DDD8] dark:border-[#243E34] bg-white dark:bg-[#0F1E18] pl-9 pr-3 py-2.5 text-sm text-[#141B17] dark:text-[#E8F0EB] placeholder:text-[#7A857E] dark:placeholder:text-[#6B867A] focus:border-[#1B4D3E] dark:focus:border-[#4FB286] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E]/20"
          />
        </div>
      </div>

      {/* Prologue Card: Original Abiogenesis Chapter */}
      <div className="mt-6 rounded-md border border-[#D7DDD8] dark:border-[#223A30] bg-[#FFFFFF] dark:bg-[#0F1E18] p-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#0F5E63] dark:text-[#58B0B5]">
            Prologue · 4.4–2.7 Ga (Before Plants)
          </p>
          <p className="mt-1 font-serif text-lg font-medium text-[#141B17] dark:text-[#E8F0EB]">
            Abiogenesis: Primordial Soup, Miller–Urey, Hydrothermal Vents & the RNA World
          </p>
          <p className="mt-1 text-xs text-[#505C55] dark:text-[#95ADA1]">
            Start before the very first chloroplast—read the complete original foundation on how
            non-living chemistry became LUCA and early photosynthetic bacteria.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenAbiogenesis}
          className="inline-flex items-center gap-1.5 rounded-md bg-[#0F5E63] dark:bg-[#4BA3A8] px-4 py-2 text-xs font-medium text-white dark:text-[#071616] hover:opacity-90 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Read Abiogenesis Guide</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 py-6">
        <div className="flex items-center gap-1 p-1 rounded-lg bg-[#E7ECE8] dark:bg-[#13261F]">
          {(
            [
              { id: 'all', label: `All Origins (${ORIGIN_ARTICLES.length})` },
              {
                id: 'shared',
                label: `Multi-Plant Origins (${
                  ORIGIN_ARTICLES.filter((a) => a.plantIds.length > 1).length
                })`,
              },
              {
                id: 'unique',
                label: `Single-Lineage (${
                  ORIGIN_ARTICLES.filter((a) => a.plantIds.length === 1).length
                })`,
              },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setScope(tab.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                scope === tab.id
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
            {filtered.length}
          </span>{' '}
          articles
        </p>
      </div>

      {/* Articles Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-md border border-[#D7DDD8] dark:border-[#223A30] bg-white dark:bg-[#0F1E18] p-12 text-center">
          <p className="font-serif text-xl text-[#141B17] dark:text-[#E8F0EB]">
            No origin monographs match your filter
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setScope('all');
            }}
            className="mt-5 rounded-md bg-[#1B4D3E] dark:bg-[#4FB286] px-4 py-2 text-xs font-medium text-white dark:text-[#081510] cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => {
            const coverPlant =
              PLANTS.find((p) => p.id === article.leadPlantId) || PLANTS[0];
            const members = getPlantsForArticle(article);
            return (
              <article
                key={article.id}
                className="flex flex-col rounded-md border border-[#D7DDD8] dark:border-[#223A30] bg-white dark:bg-[#0F1E18] p-5 hover:border-[#9CA8A0] dark:hover:border-[#4FB286] transition-colors"
              >
                <SpecimenPlate plant={coverPlant} aspectClass="aspect-[4/3]" />

                <div className="mt-4 flex flex-1 flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#505C55] dark:text-[#95ADA1]">
                      <span>{article.cladeName}</span>
                      <span className="font-mono tabular-nums text-[#141B17] dark:text-[#E8F0EB]">
                        {article.divergenceAge}
                      </span>
                    </div>
                    <h2 className="mt-1.5 font-serif text-xl font-medium leading-snug text-[#141B17] dark:text-[#E8F0EB]">
                      {article.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#505C55] dark:text-[#9FB6AA] line-clamp-3">
                      {article.subtitle}
                    </p>

                    <div className="mt-4 pt-3 border-t border-[#EDF0EC] dark:border-[#1E332B] text-xs text-[#505C55] dark:text-[#95ADA1]">
                      <span className="font-medium text-[#141B17] dark:text-[#E8F0EB]">
                        Covers {members.length === 1 ? '1 species' : `${members.length} shared-origin species`}:
                      </span>{' '}
                      {members.map((m) => m.commonName).join(' · ')}
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#E4E8E5] dark:border-[#223A30] flex items-center justify-between gap-3 text-xs">
                    <button
                      type="button"
                      onClick={() => onOpenArticle(article.id)}
                      className="inline-flex items-center gap-1.5 font-semibold text-[#1B4D3E] dark:text-[#5EC295] hover:underline underline-offset-4 cursor-pointer"
                    >
                      <span>Read Article</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onTracePlant(article.leadPlantId)}
                      className="text-[#505C55] dark:text-[#95ADA1] hover:text-[#141B17] dark:hover:text-[#E8F0EB] cursor-pointer"
                    >
                      Trace in Tree
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
