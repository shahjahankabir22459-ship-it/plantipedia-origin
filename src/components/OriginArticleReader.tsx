import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PLANTS } from '../data/evolutionData';
import {
  ORIGIN_ARTICLES,
  OriginArticle,
  getPlantsForArticle,
} from '../data/originArticles';
import { SpecimenPlate } from './SpecimenPlate';

interface OriginArticleReaderProps {
  article: OriginArticle;
  onBack: () => void;
  onOpenArticle: (articleId: string) => void;
  onTracePlant: (plantId: string) => void;
}

export const OriginArticleReader: React.FC<OriginArticleReaderProps> = ({
  article,
  onBack,
  onOpenArticle,
  onTracePlant,
}) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      if (max <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (window.scrollY / max) * 100)));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [article.id]);

  const members = getPlantsForArticle(article);
  const leadPlant = PLANTS.find((p) => p.id === article.leadPlantId) || members[0];
  const currentIdx = ORIGIN_ARTICLES.findIndex((a) => a.id === article.id);
  const prevArticle = currentIdx > 0 ? ORIGIN_ARTICLES[currentIdx - 1] : null;
  const nextArticle =
    currentIdx >= 0 && currentIdx < ORIGIN_ARTICLES.length - 1
      ? ORIGIN_ARTICLES[currentIdx + 1]
      : null;

  const scrollToAnchor = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <article className="relative">
      {/* Reading progress hairline */}
      <div className="fixed top-[69px] left-0 right-0 z-30 h-[2px] bg-transparent pointer-events-none">
        <div
          className="h-full bg-[#1B4D3E] dark:bg-[#4FB286] transition-all duration-100"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mx-auto max-w-[1220px] px-6 py-10 lg:px-10 lg:py-16">
        {/* Top Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#D7DDD8] dark:border-[#223A30]">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#505C55] dark:text-[#95ADA1] hover:text-[#141B17] dark:hover:text-[#E8F0EB] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Origin Articles</span>
          </button>

          <button
            type="button"
            onClick={() => onTracePlant(article.leadPlantId)}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#1B4D3E] dark:bg-[#4FB286] px-3.5 py-2 text-xs font-medium text-white dark:text-[#081510] hover:bg-[#143A2F] dark:hover:bg-[#62C297] cursor-pointer"
          >
            <span>Open {article.cladeName} in Tree</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Masthead */}
        <header className="pt-10 pb-8 max-w-3xl">
          <p className="text-xs font-medium text-[#505C55] dark:text-[#95ADA1]">
            {article.issueCode} · {article.scientificClade} · {article.divergenceAge} ·{' '}
            {article.readTime}
          </p>
          <h1 className="mt-3 font-serif text-[clamp(2rem,3.8vw,3.15rem)] font-medium leading-[1.1] tracking-tight text-[#141B17] dark:text-[#E8F0EB]">
            {article.title}
          </h1>
          <p className="mt-4 font-serif text-lg italic text-[#505C55] dark:text-[#A2B8AC]">
            {article.subtitle}
          </p>
          <p className="mt-4 font-mono text-[11px] text-[#505C55] dark:text-[#89A396]">
            {article.taxonomyChain}
          </p>
        </header>

        {/* Quick-Reference Scientific Snapshot Strip */}
        <div className="mb-10 grid grid-cols-1 sm:grid-cols-3 border-t border-b border-[#D7DDD8] dark:border-[#223A30] divide-y sm:divide-y-0 sm:divide-x divide-[#D7DDD8] dark:divide-[#223A30]">
          <div className="py-4 sm:pr-6">
            <div className="text-[11px] text-[#505C55] dark:text-[#95ADA1]">
              Photosynthetic Pathway
            </div>
            <div className="mt-1 text-sm font-medium text-[#141B17] dark:text-[#E8F0EB]">
              {article.photosyntheticPathway}
            </div>
          </div>
          <div className="py-4 sm:px-6">
            <div className="text-[11px] text-[#505C55] dark:text-[#95ADA1]">
              Origin Atmosphere
            </div>
            <div className="mt-1 text-sm font-medium text-[#141B17] dark:text-[#E8F0EB]">
              {article.atmosphereContext}
            </div>
          </div>
          <div className="py-4 sm:pl-6">
            <div className="text-[11px] text-[#505C55] dark:text-[#95ADA1]">
              Climate Regime
            </div>
            <div className="mt-1 text-sm font-medium text-[#141B17] dark:text-[#E8F0EB]">
              {article.climateEpoch}
            </div>
          </div>
        </div>

        {/* Shared-Origin Species Strip */}
        <div className="mb-10 rounded-md border border-[#D7DDD8] dark:border-[#223A30] bg-[#FFFFFF] dark:bg-[#0F1E18] p-6">
          <div className="flex flex-col gap-1 lg:flex-row lg:items-baseline lg:justify-between mb-4">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#1B4D3E] dark:text-[#5EC295]">
              Plants Sharing This Origin ({members.length})
            </h2>
            <p className="text-xs text-[#505C55] dark:text-[#95ADA1] max-w-2xl">
              {article.sharedOriginNote}
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {members.map((plant) => (
              <button
                key={plant.id}
                type="button"
                onClick={() => onTracePlant(plant.id)}
                className="flex items-center gap-3.5 text-left rounded-md border border-[#E4E8E5] dark:border-[#223A30] bg-[#F6F7F5] dark:bg-[#13261F] p-2.5 hover:border-[#1B4D3E] dark:hover:border-[#4FB286] transition-colors cursor-pointer"
              >
                <div className="w-14 shrink-0">
                  <SpecimenPlate plant={plant} aspectClass="aspect-square" />
                </div>
                <div className="min-w-0">
                  <p className="font-serif text-sm font-medium text-[#141B17] dark:text-[#E8F0EB] truncate">
                    {plant.commonName}
                  </p>
                  <p className="font-serif italic text-[11px] text-[#505C55] dark:text-[#95ADA1] truncate">
                    {plant.scientificName}
                  </p>
                  <p className="mt-0.5 text-[10px] font-medium text-[#1B4D3E] dark:text-[#5EC295]">
                    Trace →
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric Reading Canvas */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          {/* Main Editorial Column */}
          <div className="lg:col-span-8 space-y-10">
            <SpecimenPlate plant={leadPlant} aspectClass="aspect-[16/9]" showCaption />

            <p className="article-dropcap text-[16.5px] leading-[1.82] text-[#1F2923] dark:text-[#D9E5DF]">
              {article.intro}
            </p>

            {/* Pull Quote */}
            <blockquote className="py-6 border-t border-b border-[#D7DDD8] dark:border-[#223A30]">
              <p className="font-serif text-xl sm:text-2xl italic leading-snug text-[#141B17] dark:text-[#E8F0EB]">
                “{article.pullQuote}”
              </p>
            </blockquote>

            {/* Multi-paragraph Chapters */}
            <div className="space-y-9">
              {article.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-24">
                  <h2 className="font-serif text-2xl font-medium text-[#141B17] dark:text-[#E8F0EB]">
                    {section.heading}
                  </h2>
                  <div className="mt-3 space-y-4">
                    {section.body.map((paragraph, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-[16px] leading-[1.82] text-[#2B3730] dark:text-[#C5D6CE]"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            {/* Key Evolutionary Innovations Table */}
            <section id="innovations" className="scroll-mt-24 pt-6 border-t border-[#D7DDD8] dark:border-[#223A30]">
              <h2 className="font-serif text-2xl font-medium text-[#141B17] dark:text-[#E8F0EB]">
                Key Evolutionary Innovations
              </h2>
              <p className="mt-1.5 text-sm text-[#505C55] dark:text-[#95ADA1]">
                The anatomical and chemical breakthroughs accumulated along this branch.
              </p>
              <div className="mt-4 overflow-x-auto rounded-md border border-[#D7DDD8] dark:border-[#223A30]">
                <table className="w-full min-w-[560px] text-left text-xs border-collapse">
                  <thead className="bg-[#EDF0EC] dark:bg-[#13261F] text-[#141B17] dark:text-[#E8F0EB]">
                    <tr>
                      <th className="py-3 px-4 font-semibold">Trait / Innovation</th>
                      <th className="py-3 px-4 font-semibold whitespace-nowrap">Emerged</th>
                      <th className="py-3 px-4 font-semibold">Problem Solved</th>
                      <th className="py-3 px-4 font-semibold">Seen Today</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E4E8E5] dark:divide-[#223A30] bg-white dark:bg-[#0F1E18]">
                    {article.innovations.map((row) => (
                      <tr key={row.trait}>
                        <td className="py-3.5 px-4 font-medium text-[#141B17] dark:text-[#E8F0EB]">
                          {row.trait}
                        </td>
                        <td className="py-3.5 px-4 font-mono tabular-nums text-[#1B4D3E] dark:text-[#5EC295] whitespace-nowrap">
                          {row.emerged}
                        </td>
                        <td className="py-3.5 px-4 text-[#505C55] dark:text-[#A2B8AC] leading-relaxed">
                          {row.problemSolved}
                        </td>
                        <td className="py-3.5 px-4 text-[#2B3730] dark:text-[#C5D6CE] leading-relaxed">
                          {row.modernExample}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Species Comparison Table */}
            <section id="species-comparison" className="scroll-mt-24 pt-6 border-t border-[#D7DDD8] dark:border-[#223A30]">
              <h2 className="font-serif text-2xl font-medium text-[#141B17] dark:text-[#E8F0EB]">
                Species Comparison & Ancient Echoes
              </h2>
              <div className="mt-4 overflow-x-auto rounded-md border border-[#D7DDD8] dark:border-[#223A30]">
                <table className="w-full min-w-[560px] text-left text-xs border-collapse">
                  <thead className="bg-[#EDF0EC] dark:bg-[#13261F] text-[#141B17] dark:text-[#E8F0EB]">
                    <tr>
                      <th className="py-3 px-4 font-semibold">Species</th>
                      <th className="py-3 px-4 font-semibold whitespace-nowrap">Origin Age</th>
                      <th className="py-3 px-4 font-semibold">Primary Biome</th>
                      <th className="py-3 px-4 font-semibold">Ancient Cellular Echo</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E4E8E5] dark:divide-[#223A30] bg-white dark:bg-[#0F1E18]">
                    {article.speciesSpotlights.map((spot) => {
                      const p = PLANTS.find((item) => item.id === spot.plantId);
                      if (!p) return null;
                      return (
                        <tr key={spot.plantId}>
                          <td className="py-3.5 px-4">
                            <button
                              type="button"
                              onClick={() => onTracePlant(p.id)}
                              className="text-left group cursor-pointer"
                            >
                              <div className="font-medium text-[#1B4D3E] dark:text-[#5EC295] group-hover:underline">
                                {p.commonName}
                              </div>
                              <div className="font-serif italic text-[11px] text-[#505C55] dark:text-[#95ADA1]">
                                {p.scientificName}
                              </div>
                            </button>
                          </td>
                          <td className="py-3.5 px-4 font-mono tabular-nums text-[#141B17] dark:text-[#E8F0EB] whitespace-nowrap">
                            {spot.originAge}
                          </td>
                          <td className="py-3.5 px-4 text-[#505C55] dark:text-[#A2B8AC] leading-relaxed">
                            {spot.biome}
                          </td>
                          <td className="py-3.5 px-4 text-[#2B3730] dark:text-[#C5D6CE] leading-relaxed">
                            {spot.ancientEcho}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Botanical Glossary */}
            <section id="glossary" className="scroll-mt-24 pt-6 border-t border-[#D7DDD8] dark:border-[#223A30]">
              <h2 className="font-serif text-2xl font-medium text-[#141B17] dark:text-[#E8F0EB]">
                Key Terms & Glossary
              </h2>
              <dl className="mt-4 divide-y divide-[#E4E8E5] dark:divide-[#223A30] border-t border-b border-[#E4E8E5] dark:border-[#223A30]">
                {article.glossary.map((item) => (
                  <div key={item.term} className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2">
                    <dt className="sm:col-span-4 font-serif text-base font-medium text-[#141B17] dark:text-[#E8F0EB]">
                      {item.term}
                    </dt>
                    <dd className="sm:col-span-8 text-sm leading-relaxed text-[#505C55] dark:text-[#A2B8AC]">
                      {item.definition}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            {/* Fossil Record, Key Sites & Modern Legacy */}
            <section id="fossil-record" className="scroll-mt-24 pt-6 border-t border-[#D7DDD8] dark:border-[#223A30] space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0F5E63] dark:text-[#58B0B5]">
                    Fossil Evidence
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#505C55] dark:text-[#A2B8AC]">
                    {article.fossilRecord}
                  </p>
                </div>
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1B4D3E] dark:text-[#5EC295]">
                    Modern Legacy
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#505C55] dark:text-[#A2B8AC]">
                    {article.modernLegacy}
                  </p>
                </div>
              </div>

              <div className="rounded-md border border-[#D7DDD8] dark:border-[#223A30] bg-[#FFFFFF] dark:bg-[#0F1E18] p-5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#505C55] dark:text-[#95ADA1]">
                  Notable Fossil & Research Sites
                </h3>
                <ul className="mt-3 space-y-1.5 text-sm text-[#141B17] dark:text-[#E8F0EB]">
                  {article.keySites.map((site) => (
                    <li key={site} className="leading-relaxed">
                      · {site}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>

          {/* Right Margin Rail: Contents + Timeline */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            {/* Contents Jump Links */}
            <nav
              aria-label="Article sections"
              className="rounded-md border border-[#D7DDD8] dark:border-[#223A30] bg-[#FFFFFF] dark:bg-[#0F1E18] p-5"
            >
              <h2 className="font-serif text-base font-medium text-[#141B17] dark:text-[#E8F0EB]">
                In This Monograph
              </h2>
              <ul className="mt-3 space-y-2 text-xs text-[#505C55] dark:text-[#95ADA1]">
                {article.sections.map((section) => (
                  <li key={section.id}>
                    <button
                      type="button"
                      onClick={() => scrollToAnchor(section.id)}
                      className="text-left hover:text-[#1B4D3E] dark:hover:text-[#5EC295] transition-colors cursor-pointer"
                    >
                      {section.heading}
                    </button>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToAnchor('innovations')}
                    className="text-left hover:text-[#1B4D3E] dark:hover:text-[#5EC295] transition-colors cursor-pointer"
                  >
                    Key Evolutionary Innovations
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToAnchor('species-comparison')}
                    className="text-left hover:text-[#1B4D3E] dark:hover:text-[#5EC295] transition-colors cursor-pointer"
                  >
                    Species Comparison Table
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToAnchor('glossary')}
                    className="text-left hover:text-[#1B4D3E] dark:hover:text-[#5EC295] transition-colors cursor-pointer"
                  >
                    Key Terms & Glossary
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToAnchor('fossil-record')}
                    className="text-left hover:text-[#1B4D3E] dark:hover:text-[#5EC295] transition-colors cursor-pointer"
                  >
                    Fossil Evidence & Sites
                  </button>
                </li>
              </ul>
            </nav>

            {/* Key Thresholds Timeline */}
            <div className="rounded-md border border-[#D7DDD8] dark:border-[#223A30] bg-[#FFFFFF] dark:bg-[#0F1E18] p-5 space-y-4">
              <div>
                <h2 className="font-serif text-base font-medium text-[#141B17] dark:text-[#E8F0EB]">
                  Origin Timeline
                </h2>
                <p className="mt-1 text-xs text-[#505C55] dark:text-[#95ADA1]">
                  Thresholds along the {article.cladeName} branch
                </p>
              </div>

              <ol className="divide-y divide-[#E4E8E5] dark:divide-[#223A30]">
                {article.keyMilestones.map((m) => (
                  <li key={m.age} className="py-2.5">
                    <div className="font-mono text-xs font-medium tabular-nums text-[#1B4D3E] dark:text-[#5EC295]">
                      {m.age}
                    </div>
                    <div className="mt-0.5 text-xs text-[#141B17] dark:text-[#E8F0EB] leading-snug">
                      {m.event}
                    </div>
                  </li>
                ))}
              </ol>

              <button
                type="button"
                onClick={() => onTracePlant(article.leadPlantId)}
                className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#1B4D3E] dark:bg-[#4FB286] px-4 py-2.5 text-xs font-medium text-white dark:text-[#081510] hover:bg-[#143A2F] dark:hover:bg-[#62C297] cursor-pointer"
              >
                <span>Open Interactive Cladogram</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </aside>
        </div>

        {/* Previous / Next Monograph Navigation */}
        <nav
          aria-label="Adjacent monographs"
          className="mt-14 pt-8 border-t border-[#D7DDD8] dark:border-[#223A30] grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          {prevArticle ? (
            <button
              type="button"
              onClick={() => onOpenArticle(prevArticle.id)}
              className="text-left rounded-md border border-[#D7DDD8] dark:border-[#223A30] bg-white dark:bg-[#0F1E18] p-5 hover:border-[#1B4D3E] dark:hover:border-[#4FB286] transition-colors cursor-pointer"
            >
              <div className="inline-flex items-center gap-1.5 text-xs text-[#505C55] dark:text-[#95ADA1]">
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Previous Origin</span>
              </div>
              <div className="mt-1.5 font-serif text-lg font-medium text-[#141B17] dark:text-[#E8F0EB]">
                {prevArticle.title}
              </div>
            </button>
          ) : (
            <div />
          )}

          {nextArticle && (
            <button
              type="button"
              onClick={() => onOpenArticle(nextArticle.id)}
              className="text-left sm:text-right rounded-md border border-[#D7DDD8] dark:border-[#223A30] bg-white dark:bg-[#0F1E18] p-5 hover:border-[#1B4D3E] dark:hover:border-[#4FB286] transition-colors cursor-pointer"
            >
              <div className="inline-flex items-center gap-1.5 text-xs text-[#505C55] dark:text-[#95ADA1]">
                <span>Next Origin</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
              <div className="mt-1.5 font-serif text-lg font-medium text-[#141B17] dark:text-[#E8F0EB]">
                {nextArticle.title}
              </div>
            </button>
          )}
        </nav>
      </div>
    </article>
  );
};
