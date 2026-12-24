import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface AbiogenesisChapterProps {
  onOpenRosidsArticle?: () => void;
  onJumpToSimulator?: () => void;
}

const ABIOGENESIS_STAGES = [
  {
    number: '01',
    age: '4.40–4.10 Ga',
    title: 'Primordial Soup & Early Earth Feedstock',
    subtitle: 'Oparin–Haldane hypothesis & organic building blocks',
    paragraphs: [
      'Before biology existed, Earth’s Hadean surface cooled quickly enough for liquid water oceans to gather across dark basaltic crust. Volcanic outgassing blanketed the sky in water vapor, carbon dioxide, nitrogen, hydrogen sulfide, methane, and ammonia—with virtually zero free oxygen and no ozone layer to block intense ultraviolet sunlight.',
      'Independently in the 1920s, Alexander Oparin and J. B. S. Haldane proposed that energy from lightning, solar UV rays, and geothermal heat could drive those simple gases into a dilute “primordial soup” of organic molecules—amino acids, sugars, fatty acids, and nucleobases—gradually enriched further by carbon-rich meteorites and interplanetary dust raining onto young Earth.',
    ],
    formula: 'CH₄ + NH₃ + H₂O + CO₂ + UV / Lightning → HCN, HCHO, Amino Acids',
  },
  {
    number: '02',
    age: '1952 → Modern',
    title: 'The Miller–Urey Experiment & Geochemical Updates',
    subtitle: 'Proving abiotic chemistry creates the molecules of life',
    paragraphs: [
      'In 1952, Stanley Miller and Harold Urey sealed water, methane, ammonia, and hydrogen inside connected glass flasks, boiled the water to simulate ocean evaporation, and fired continuous electric sparks across the gas chamber to imitate volcanic lightning. Within a single week, the clear liquid turned amber-brown—rich in glycine, alanine, and other amino acids essential to living proteins.',
      'Later geochemical evidence showed that early Earth’s atmosphere was likely less reducing (richer in CO₂ and N₂ than pure methane and ammonia). Modern re-analyses of Miller’s preserved vials—especially his volcanic steam-spark apparatus—plus newer experiments in warm tidal ponds and iron-rich waters confirmed that amino acids and RNA precursors assemble robustly across diverse early-Earth settings.',
    ],
    formula: 'R-CHO + NH₃ + HCN + H₂O → R-CH(NH₂)COOH  (Strecker synthesis)',
  },
  {
    number: '03',
    age: '4.28–4.00 Ga',
    title: 'Alkaline Hydrothermal Vents & Natural Proton Batteries',
    subtitle: 'Deep-sea mineral chimneys as proto-cells',
    paragraphs: [
      'Open oceans dilute organic molecules quickly, making random assembly difficult. Deep-sea alkaline hydrothermal vents—modeled on the modern “Lost City” chimney field in the Atlantic—solve both dilution and energy supply at once. Warm, alkaline, hydrogen-rich fluids seep upward through porous iron-sulfide carbonate rock into cooler, mildly acidic Archean seawater.',
      'The tiny interconnected mineral pores concentrate organic precursors, while the natural pH difference across thin rock walls forms a continuous proton gradient—remarkably similar to the chemiosmotic proton-motive turbine (ATP synthase) that powers every plant, animal, and microbe living today.',
    ],
    formula: 'H₂ + CO₂ → HCOO⁻ + CH₃COS⁻  (catalyzed across FeS mineral pores)',
  },
  {
    number: '04',
    age: '4.00–3.90 Ga',
    title: 'The RNA World & Catalytic Ribozymes',
    subtitle: 'Resolving the DNA–protein paradox',
    paragraphs: [
      'Modern cells face an intriguing chicken-and-egg puzzle: DNA stores genetic blueprints, yet requires protein enzymes to copy itself; proteins perform cellular work, yet require DNA instructions to be built. The RNA World hypothesis suggests an elegant bridge: RNA can both store genetic code (like DNA) and fold into active catalysts called ribozymes (like protein enzymes).',
      'Mineral surfaces such as montmorillonite clay and repeated wet–dry cycles along hot spring margins help link short nucleotides into longer RNA polymers. Once a self-copying RNA system emerged, chemical evolution crossed into Darwinian natural selection—favoring sequences that replicated reliably and catalyzed useful metabolic steps. Only later did sturdier DNA take over long-term archives while versatile proteins assumed enzymatic labor.',
    ],
    formula: 'n(NMP) + clay / wet–dry cycles → Folded Catalytic RNA (Ribozymes)',
  },
  {
    number: '05',
    age: '3.90–2.70 Ga',
    title: 'Protocells, LUCA & the Road to Photosynthesis',
    subtitle: 'From lipid spheres to every living plant in Plantipedia',
    paragraphs: [
      'Unprotected self-replicating molecules are vulnerable to dilution and molecular “cheaters.” Amphiphilic fatty acids—molecules with one water-loving head and one water-fearing tail—spontaneously curl into hollow bilayer spheres (vesicles) in warm, slightly alkaline mineral water. When replicating RNA strands became enclosed inside fatty-acid membranes, the first protocells appeared.',
      'Out of countless early protocell lineages emerged LUCA (the Last Universal Common Ancestor, ~3.9 Ga)—not the first spark of life, but the common ancestor of all surviving cellular life on Earth, already equipped with DNA, ribosomes, cell membranes, and ATP metabolism. From there, early anoxygenic bacteria began capturing sunlight (3.45 Ga), cyanobacteria linked two photosystems to split water and release oxygen (2.7 Ga), and primary endosymbiosis (1.6 Ga) gifted that cyanobacterium to eukaryotes as the very first chloroplast—opening the unbroken chain that culminates in roses, oaks, ferns, and mosses.',
    ],
    formula: 'Fatty acids + RNA + H⁺ gradient → Protocell → LUCA → Cyanobacteria → Chloroplast',
  },
];

const HYPOTHESES_TABLE = [
  {
    name: 'Primordial Soup (Oparin–Haldane)',
    setting: 'Sunlit surface oceans & coastal tidal pools',
    energy: 'Lightning, UV radiation & geothermal heat',
    strength: 'Validated by Miller–Urey amino acid synthesis',
    openQuestion: 'Dilution in open seawater slows polymer formation',
  },
  {
    name: 'Alkaline Hydrothermal Vents',
    setting: 'Deep-sea porous carbonate/FeS chimneys',
    energy: 'Natural pH/proton & thermal gradients',
    strength: 'Mirrors universal ATP synthase energy coupling',
    openQuestion: 'Wet–dry cycles for long RNA chains are absent underwater',
  },
  {
    name: 'RNA World (Genetics-First)',
    setting: 'Clay-rich pools, volcanic glass & ice seams',
    energy: 'Chemical activation & wet–dry cycling',
    strength: 'Explains how heredity and catalysis began together',
    openQuestion: 'Prebiotic ribose & nucleotide assembly remains tricky',
  },
  {
    name: 'Iron–Sulfur (Metabolism-First)',
    setting: 'Mineral crusts bathed in volcanic H₂S / CO',
    energy: 'Redox reactions on transition-metal catalysts',
    strength: 'Echoes ancient FeS clusters in modern respiratory enzymes',
    openQuestion: 'Requires coupling to hereditary templates for evolution',
  },
  {
    name: 'Warm Little Ponds',
    setting: 'Terrestrial hot springs & evaporating pools',
    energy: 'Solar UV, wet–dry dehydration & mineral salts',
    strength: 'Naturally concentrates monomers and drives lipid/RNA assembly',
    openQuestion: 'How much dry land existed during the early Hadean?',
  },
  {
    name: 'Exogenous / Meteoritic Delivery',
    setting: 'Carbonaceous chondrite asteroids & comets',
    energy: 'Interstellar ice chemistry & impact shocks',
    strength: 'Murchison meteorite holds 70+ amino acids & nucleobases',
    openQuestion: 'Explains raw ingredients, not cellular self-assembly',
  },
];

const ABIOGENESIS_GLOSSARY = [
  {
    term: 'Abiogenesis',
    definition: 'The natural transition by which living, self-sustaining cellular systems emerged gradually from non-living geochemistry on early Earth.',
  },
  {
    term: 'Amphiphile',
    definition: 'A molecule (such as a fatty acid) with a water-attracting head and water-repelling tail that self-assembles into hollow cell-like vesicles.',
  },
  {
    term: 'Ribozyme',
    definition: 'An RNA molecule capable of catalyzing chemical reactions—demonstrating that nucleic acids can perform enzymatic work alongside proteins.',
  },
  {
    term: 'Chemiosmosis',
    definition: 'Generating cellular energy (ATP) by allowing hydrogen ions (protons) to flow down a concentration gradient across a thin membrane.',
  },
  {
    term: 'Stromatolite',
    definition: 'Layered dome-shaped rock structures built by ancient microbial mats trapping sediment—among Earth’s oldest physical fossils (3.45 Ga).',
  },
  {
    term: 'LUCA',
    definition: 'Last Universal Common Ancestor (~3.9 Ga): the shared cellular root of Bacteria, Archaea, and Eukarya, already using DNA, ribosomes, and ATP.',
  },
];

export const AbiogenesisChapter: React.FC<AbiogenesisChapterProps> = ({
  onOpenRosidsArticle,
  onJumpToSimulator,
}) => {
  return (
    <section
      id="abiogenesis-guide"
      aria-labelledby="abiogenesis-guide-heading"
      className="border-t border-[#D7DDD8] dark:border-[#223A30] bg-[#FFFFFF] dark:bg-[#0D1A15]"
    >
      <div className="mx-auto max-w-[1220px] px-6 py-14 lg:px-10 lg:py-20">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between pb-10 border-b border-[#D7DDD8] dark:border-[#223A30]">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#0F5E63] dark:text-[#58B0B5]">
              Original Abiogenesis Foundation · From Non-Living Chemistry to First Life
            </p>
            <h2
              id="abiogenesis-guide-heading"
              className="mt-2 font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#141B17] dark:text-[#E8F0EB]"
            >
              How life began before the first plant cell ever existed
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#505C55] dark:text-[#A2B8AC]">
              Scientifically grounded companion to your original Abiogenesis website and{' '}
              <span className="font-mono text-xs text-[#141B17] dark:text-[#E8F0EB]">soup.html</span>.
              Explore the five core stages that transformed volcanic gases and mineral water into
              LUCA, cyanobacteria, and the entire Plantipedia family tree.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {onJumpToSimulator && (
              <button
                type="button"
                onClick={onJumpToSimulator}
                className="rounded-md border border-[#D7DDD8] dark:border-[#243E34] bg-[#F6F7F5] dark:bg-[#11221B] px-3.5 py-2 text-xs font-medium text-[#141B17] dark:text-[#E8F0EB] hover:border-[#0F5E63] dark:hover:border-[#58B0B5] cursor-pointer"
              >
                Back to Simulator
              </button>
            )}
            <a
              href="https://shahjahankabir22459-ship-it.github.io/abiogenesis/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#0F5E63] dark:bg-[#4BA3A8] px-3.5 py-2 text-xs font-medium text-white dark:text-[#071616] hover:opacity-90"
            >
              <span>Original Site</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* 5 Editorial Stages */}
        <div className="divide-y divide-[#E4E8E5] dark:divide-[#223A30]">
          {ABIOGENESIS_STAGES.map((stage) => (
            <article
              key={stage.number}
              className="py-10 grid grid-cols-1 gap-6 lg:grid-cols-12 items-start"
            >
              <div className="lg:col-span-4">
                <div className="font-mono text-xs font-medium tabular-nums text-[#0F5E63] dark:text-[#58B0B5]">
                  Stage {stage.number} · {stage.age}
                </div>
                <h3 className="mt-2 font-serif text-2xl font-medium leading-snug text-[#141B17] dark:text-[#E8F0EB]">
                  {stage.title}
                </h3>
                <p className="mt-1.5 font-serif italic text-sm text-[#505C55] dark:text-[#95ADA1]">
                  {stage.subtitle}
                </p>
              </div>

              <div className="lg:col-span-8 space-y-4">
                {stage.paragraphs.map((text, idx) => (
                  <p
                    key={idx}
                    className="text-[15.5px] leading-[1.78] text-[#2B3730] dark:text-[#C5D6CE]"
                  >
                    {text}
                  </p>
                ))}
                <p className="pt-2 font-mono text-xs text-[#0F5E63] dark:text-[#66C2C7]">
                  {stage.formula}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Comparison Table: Leading Scientific Hypotheses */}
        <div className="mt-6 pt-10 border-t border-[#D7DDD8] dark:border-[#223A30]">
          <div className="max-w-2xl mb-5">
            <h3 className="font-serif text-2xl font-medium text-[#141B17] dark:text-[#E8F0EB]">
              Comparing the Leading Origin-of-Life Hypotheses
            </h3>
            <p className="mt-1.5 text-sm text-[#505C55] dark:text-[#95ADA1]">
              Origin-of-life researchers now treat abiogenesis as a systems-chemistry puzzle
              combining strengths across multiple models rather than one isolated pathway.
            </p>
          </div>

          <div className="overflow-x-auto rounded-md border border-[#D7DDD8] dark:border-[#223A30]">
            <table className="w-full min-w-[760px] text-left text-xs border-collapse">
              <thead className="bg-[#EDF0EC] dark:bg-[#13261F] text-[#141B17] dark:text-[#E8F0EB]">
                <tr>
                  <th className="py-3 px-4 font-semibold">Hypothesis</th>
                  <th className="py-3 px-4 font-semibold">Primary Setting</th>
                  <th className="py-3 px-4 font-semibold">Energy Source</th>
                  <th className="py-3 px-4 font-semibold">Key Strength</th>
                  <th className="py-3 px-4 font-semibold">Open Question</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4E8E5] dark:divide-[#223A30] bg-white dark:bg-[#0F1E18]">
                {HYPOTHESES_TABLE.map((row) => (
                  <tr key={row.name}>
                    <td className="py-3.5 px-4 font-medium text-[#141B17] dark:text-[#E8F0EB]">
                      {row.name}
                    </td>
                    <td className="py-3.5 px-4 text-[#505C55] dark:text-[#A2B8AC] leading-relaxed">
                      {row.setting}
                    </td>
                    <td className="py-3.5 px-4 text-[#505C55] dark:text-[#A2B8AC] leading-relaxed">
                      {row.energy}
                    </td>
                    <td className="py-3.5 px-4 text-[#1B4D3E] dark:text-[#5EC295] leading-relaxed">
                      {row.strength}
                    </td>
                    <td className="py-3.5 px-4 text-[#2B3730] dark:text-[#C5D6CE] leading-relaxed">
                      {row.openQuestion}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Abiogenesis Glossary */}
        <div className="mt-12 pt-10 border-t border-[#D7DDD8] dark:border-[#223A30]">
          <h3 className="font-serif text-2xl font-medium text-[#141B17] dark:text-[#E8F0EB]">
            Foundational Abiogenesis Glossary
          </h3>
          <dl className="mt-5 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {ABIOGENESIS_GLOSSARY.map((item) => (
              <div
                key={item.term}
                className="pt-4 border-t border-[#E4E8E5] dark:border-[#223A30]"
              >
                <dt className="font-serif text-base font-medium text-[#141B17] dark:text-[#E8F0EB]">
                  {item.term}
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-[#505C55] dark:text-[#A2B8AC]">
                  {item.definition}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Bridge into Plantipedia Monographs */}
        <div className="mt-12 rounded-md border border-[#D7DDD8] dark:border-[#223A30] bg-[#F6F7F5] dark:bg-[#11221B] p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#1B4D3E] dark:text-[#5EC295]">
              Next Chapter · From Microbes to Flowers
            </p>
            <p className="mt-1 font-serif text-lg text-[#141B17] dark:text-[#E8F0EB]">
              Continue directly into how cyanobacteria became chloroplasts inside roses, oaks, and
              mangoes.
            </p>
          </div>
          {onOpenRosidsArticle && (
            <button
              type="button"
              onClick={onOpenRosidsArticle}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#1B4D3E] dark:bg-[#4FB286] px-4 py-2.5 text-xs font-medium text-white dark:text-[#081510] hover:bg-[#143A2F] dark:hover:bg-[#62C297] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Read Rosids Monograph</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
