import React, { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, BookOpen, FlaskConical, GitBranch } from 'lucide-react';
import { HERO_IMAGE, PLANTS } from '../data/evolutionData';
import { ORIGIN_ARTICLES, getPlantsForArticle } from '../data/originArticles';
import { SpecimenPlate } from './SpecimenPlate';

export type AppView = 'home' | 'tree' | 'articles' | 'article' | 'lab' | 'timeline';

interface HomePageProps {
  onNavigate: (view: AppView) => void;
  onOpenArticle: (articleId: string) => void;
  onTracePlant: (plantId: string) => void;
  savedCount: number;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenArticle,
  onTracePlant,
  savedCount,
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const leadArticle = ORIGIN_ARTICLES[0]; // Rosids: Rose, Oak, Mango
  const secondaryArticles = [ORIGIN_ARTICLES[6], ORIGIN_ARTICLES[4]]; // Gymnosperms & Monocots
  const remainingArticles = ORIGIN_ARTICLES.filter(
    (a) => a.id !== leadArticle.id && !secondaryArticles.some((s) => s.id === a.id)
  );

  const leadPlant = PLANTS.find((p) => p.id === leadArticle.leadPlantId) || PLANTS[0];

  return (
    <div>
      {/* Curatorial Exhibition Hero */}
      <section className="mx-auto max-w-[1320px] px-6 pt-12 pb-10 lg:px-10 lg:pt-16 lg:pb-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-medium text-[#505C55] dark:text-[#95ADA1]">
              Plantipedia Ecosystem · Origins of Life Home
            </p>
            <h1 className="mt-4 font-serif text-[clamp(2.35rem,4.3vw,3.85rem)] font-medium leading-[1.06] tracking-tight text-[#141B17] dark:text-[#E8F0EB]">
              From primordial chemistry to every living plant
            </h1>
            <p className="mt-5 max-w-[54ch] text-[16px] leading-[1.68] text-[#505C55] dark:text-[#A2B8AC]">
              Your Abiogenesis portal, expanded into the evolutionary heart of Plantipedia. Explore
              how ocean chemistry sparked photosynthesis, read shared-origin monographs for all{' '}
              {PLANTS.length} catalogued plants, and trace any species back through 4.28 billion
              years.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onNavigate('articles')}
                className="inline-flex items-center gap-2 rounded-md bg-[#1B4D3E] dark:bg-[#4FB286] px-5 py-3 text-sm font-medium text-white dark:text-[#081510] hover:bg-[#143A2F] dark:hover:bg-[#62C297] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Read Origin Articles</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onTracePlant('rose')}
                className="text-sm font-medium text-[#141B17] dark:text-[#E8F0EB] underline underline-offset-4 decoration-[#8F9B93] dark:decoration-[#3A5A4C] hover:decoration-[#1B4D3E] dark:hover:decoration-[#5EC295] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Open Lineage Tree
              </button>
            </div>

            <div className="mt-10 pt-5 border-t border-[#D7DDD8] dark:border-[#223A30] flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#505C55] dark:text-[#95ADA1]">
              <span>4.28 Billion Years Mapped</span>
              <span aria-hidden="true">·</span>
              <span>{ORIGIN_ARTICLES.length} Canonical Origin Articles</span>
              <span aria-hidden="true">·</span>
              <span>{savedCount} Saved Lineages</span>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <figure className="flex flex-col w-full h-full">
              <div className="relative flex-1 min-h-[320px] overflow-hidden rounded-md border border-[#D7DDD8] dark:border-[#223A30] bg-[#E8ECE8] dark:bg-[#10211B]">
                {!heroImgFailed ? (
                  <img
                    src={HERO_IMAGE}
                    alt="Blooming heritage rose rising above mineral water containing emerald filaments of cyanobacteria"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full object-cover lg:h-full"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center p-10 text-center">
                    <p className="font-serif italic text-lg text-[#505C55] dark:text-[#95ADA1]">
                      Plate I — Heritage Rose & Filamentous Cyanobacteria
                    </p>
                  </div>
                )}
              </div>
              <figcaption className="mt-2.5 flex items-baseline justify-between gap-4 font-serif text-xs italic text-[#505C55] dark:text-[#95ADA1]">
                <span>Plate I — Rosa chinensis above filamentous photosynthetic algae</span>
                <span className="font-mono not-italic text-[10px] shrink-0">2.7 Ga → Present</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-Width 4-Column Deep-Time Strip */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 border-t border-b border-[#D7DDD8] dark:border-[#223A30] divide-y lg:divide-y-0 lg:divide-x divide-[#D7DDD8] dark:divide-[#223A30]">
          {[
            { value: '4.28 Ga', label: 'Hydrothermal vent chemistry' },
            { value: '2.70 Ga', label: 'First oxygenic cyanobacteria' },
            { value: `${ORIGIN_ARTICLES.length}`, label: 'Shared-origin monographs' },
            { value: `${PLANTS.length}`, label: 'Plantipedia species mapped' },
          ].map((item, idx) => (
            <div
              key={item.label}
              className={`py-5 ${idx % 2 === 1 ? 'pl-5 lg:pl-7' : 'pr-4 lg:pr-7'} ${
                idx >= 2 ? 'lg:pl-7' : ''
              }`}
            >
              <div className="font-mono text-2xl sm:text-[28px] font-medium tabular-nums tracking-tight text-[#141B17] dark:text-[#E8F0EB]">
                {item.value}
              </div>
              <div className="mt-1 text-xs text-[#505C55] dark:text-[#95ADA1]">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Portal Gateway: 3 Core Interactive Destinations */}
      <section className="border-t border-[#D7DDD8] dark:border-[#223A30] bg-[#FFFFFF] dark:bg-[#0D1A15]">
        <div className="mx-auto max-w-[1320px] px-6 py-16 lg:px-10">
          <div className="max-w-xl mb-10">
            <p className="text-xs font-medium text-[#505C55] dark:text-[#95ADA1]">
              Interactive Modules
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#141B17] dark:text-[#E8F0EB]">
              Explore the portal by chapter
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                title: 'Interactive Lineage Tree',
                meta: 'Cladogram · 18 Species · Compare LCA',
                body: 'Click any plant to illuminate its unbroken path back to alkaline vents, compare two plants side by side, and play the evolutionary timeline step by step.',
                action: 'Open Tree',
                icon: GitBranch,
                onClick: () => onNavigate('tree'),
              },
              {
                title: 'Origin Monographs',
                meta: `${ORIGIN_ARTICLES.length} Articles · Zero Duplicates`,
                body: 'In-depth botanical web articles grouped strictly by evolutionary origin. When species like Rose, Oak, and Mango share one origin, they unite in one rich dossier.',
                action: 'Browse Articles',
                icon: BookOpen,
                onClick: () => onNavigate('articles'),
              },
              {
                title: 'Primordial Soup Lab',
                meta: 'Live Canvas · Reimagined from soup.html',
                body: 'Tune early ocean temperature, UV energy, vent minerals, and pH to watch amino acids, RNA strands, and lipid protocells emerge in real time.',
                action: 'Launch Lab',
                icon: FlaskConical,
                onClick: () => onNavigate('lab'),
              },
            ].map((door) => {
              const Icon = door.icon;
              return (
                <button
                  key={door.title}
                  type="button"
                  onClick={door.onClick}
                  className="text-left flex flex-col justify-between rounded-md border border-[#D7DDD8] dark:border-[#223A30] bg-[#FBFBF9] dark:bg-[#11221B] p-6 hover:border-[#1B4D3E] dark:hover:border-[#4FB286] transition-colors group cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs text-[#505C55] dark:text-[#95ADA1]">{door.meta}</span>
                      <Icon
                        className="w-4 h-4 text-[#1B4D3E] dark:text-[#5EC295] shrink-0"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-3 font-serif text-xl font-medium text-[#141B17] dark:text-[#E8F0EB]">
                      {door.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#505C55] dark:text-[#9FB6AA]">
                      {door.body}
                    </p>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B4D3E] dark:text-[#5EC295] group-hover:underline underline-offset-4">
                    <span>{door.action}</span>
                    <ArrowDownRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3-Tier Editorial Front Page: Shared-Origin Articles */}
      <section className="border-t border-[#D7DDD8] dark:border-[#223A30] bg-[#F6F7F5] dark:bg-[#091310]">
        <div className="mx-auto max-w-[1320px] px-6 py-16 lg:px-10 lg:py-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between pb-8 border-b border-[#D7DDD8] dark:border-[#223A30]">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#505C55] dark:text-[#95ADA1]">
                Featured Botanical Origins · One Article per Unique Lineage
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#141B17] dark:text-[#E8F0EB]">
                Origin Monographs
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('articles')}
              className="text-xs font-semibold text-[#1B4D3E] dark:text-[#5EC295] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
            >
              View all {ORIGIN_ARTICLES.length} monographs →
            </button>
          </div>

          {/* Tier 1: Lead Monograph */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch pt-8 pb-10 border-b border-[#D7DDD8] dark:border-[#223A30]">
            <div className="lg:col-span-6">
              <SpecimenPlate plant={leadPlant} aspectClass="aspect-[4/3]" />
            </div>
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs text-[#505C55] dark:text-[#95ADA1]">
                {leadArticle.issueCode} · {leadArticle.divergenceAge} · {leadArticle.readTime}
              </p>
              <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-medium leading-snug text-[#141B17] dark:text-[#E8F0EB]">
                {leadArticle.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#505C55] dark:text-[#A2B8AC]">
                {leadArticle.subtitle}
              </p>
              <p className="mt-4 text-xs text-[#1B4D3E] dark:text-[#5EC295]">
                Shared origin covering:{' '}
                <span className="font-medium text-[#141B17] dark:text-[#E8F0EB]">
                  {getPlantsForArticle(leadArticle)
                    .map((p) => p.commonName)
                    .join(', ')}
                </span>
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenArticle(leadArticle.id)}
                  className="inline-flex items-center gap-2 rounded-md bg-[#1B4D3E] dark:bg-[#4FB286] px-4 py-2.5 text-xs font-medium text-white dark:text-[#081510] hover:bg-[#143A2F] dark:hover:bg-[#62C297] cursor-pointer"
                >
                  <span>Read Monograph</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onTracePlant('rose')}
                  className="text-xs font-medium text-[#505C55] dark:text-[#95ADA1] hover:text-[#141B17] dark:hover:text-[#E8F0EB] underline underline-offset-4 cursor-pointer"
                >
                  Trace Rose on Tree
                </button>
              </div>
            </div>
          </div>

          {/* Tier 2: Secondary Shared-Origin Features */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 py-10 border-b border-[#D7DDD8] dark:border-[#223A30]">
            {secondaryArticles.map((article) => {
              const coverPlant =
                PLANTS.find((p) => p.id === article.leadPlantId) || PLANTS[0];
              const members = getPlantsForArticle(article);
              return (
                <article
                  key={article.id}
                  className="flex flex-col justify-between rounded-md border border-[#D7DDD8] dark:border-[#223A30] bg-white dark:bg-[#0F1E18] p-5"
                >
                  <div>
                    <SpecimenPlate plant={coverPlant} aspectClass="aspect-[16/9]" />
                    <p className="mt-4 text-xs text-[#505C55] dark:text-[#95ADA1]">
                      {article.issueCode} · {article.divergenceAge} · {article.readTime}
                    </p>
                    <h3 className="mt-1.5 font-serif text-xl font-medium text-[#141B17] dark:text-[#E8F0EB]">
                      {article.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#505C55] dark:text-[#9FB6AA]">
                      {article.subtitle}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#E4E8E5] dark:border-[#223A30] flex flex-wrap items-center justify-between gap-3 text-xs">
                    <span className="text-[#505C55] dark:text-[#95ADA1]">
                      {members.length} plants: {members.map((m) => m.commonName).join(', ')}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenArticle(article.id)}
                      className="font-semibold text-[#1B4D3E] dark:text-[#5EC295] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Read Article →
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Tier 3: Remaining Monograph Index Rows */}
          <div className="divide-y divide-[#D7DDD8] dark:divide-[#223A30]">
            {remainingArticles.map((article) => {
              const members = getPlantsForArticle(article);
              return (
                <button
                  key={article.id}
                  type="button"
                  onClick={() => onOpenArticle(article.id)}
                  className="w-full text-left py-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between hover:bg-[#EDF0EC]/70 dark:hover:bg-[#11221B] px-3 -mx-3 rounded-md transition-colors cursor-pointer"
                >
                  <div>
                    <div className="text-xs text-[#505C55] dark:text-[#95ADA1]">
                      {article.cladeName} · {article.divergenceAge} · {members.map((m) => m.commonName).join(', ')}
                    </div>
                    <h3 className="mt-0.5 font-serif text-lg font-medium text-[#141B17] dark:text-[#E8F0EB]">
                      {article.title}
                    </h3>
                  </div>
                  <span className="text-xs font-medium text-[#1B4D3E] dark:text-[#5EC295] whitespace-nowrap shrink-0">
                    Read · {article.readTime}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quiet Ecosystem Chronicle Bridge */}
      <section className="border-t border-[#D7DDD8] dark:border-[#223A30] bg-[#FFFFFF] dark:bg-[#0D1A15]">
        <div className="mx-auto max-w-[1320px] px-6 py-14 lg:px-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#0F5E63] dark:text-[#58B0B5]">
              Deep-Time Atmospheric Chronicle
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-medium text-[#141B17] dark:text-[#E8F0EB]">
              See how early microbes filled Earth’s sky with oxygen
            </h2>
            <p className="mt-2 text-sm text-[#505C55] dark:text-[#9FB6AA]">
              Scrub from the Hadean ocean through the Great Oxidation Event and the Carboniferous
              fern age to the modern 21% O₂ atmosphere.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('timeline')}
            className="inline-flex items-center gap-2 rounded-md border border-[#D7DDD8] dark:border-[#2A463B] bg-[#F6F7F5] dark:bg-[#13261F] px-4 py-2.5 text-xs font-medium text-[#141B17] dark:text-[#E8F0EB] hover:border-[#1B4D3E] dark:hover:border-[#4FB286] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Open Deep Timeline</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
};
