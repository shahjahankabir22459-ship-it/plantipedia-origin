import { PLANTS, PlantSpecies } from './evolutionData';

export interface ArticleSection {
  id: string;
  heading: string;
  body: string[];
}

export interface InnovationRow {
  trait: string;
  emerged: string;
  problemSolved: string;
  modernExample: string;
}

export interface SpeciesSpotlight {
  plantId: string;
  originAge: string;
  biome: string;
  signatureTrait: string;
  ancientEcho: string;
}

export interface GlossaryItem {
  term: string;
  definition: string;
}

export interface OriginArticle {
  id: string;
  slug: string;
  issueCode: string;
  title: string;
  subtitle: string;
  cladeName: string;
  scientificClade: string;
  taxonomyChain: string;
  divergenceAge: string;
  divergenceNodeId: string;
  readTime: string;
  photosyntheticPathway: string;
  atmosphereContext: string;
  climateEpoch: string;
  leadPlantId: string;
  /** All Plantipedia species that share this canonical origin article (no duplicates) */
  plantIds: string[];
  sharedOriginNote: string;
  intro: string;
  pullQuote: string;
  sections: ArticleSection[];
  innovations: InnovationRow[];
  speciesSpotlights: SpeciesSpotlight[];
  keyMilestones: { age: string; event: string }[];
  fossilRecord: string;
  keySites: string[];
  glossary: GlossaryItem[];
  modernLegacy: string;
}

export const ORIGIN_ARTICLES: OriginArticle[] = [
  {
    id: 'rosids',
    slug: 'rosids-lineage',
    issueCode: 'Origin Monograph 01',
    title: 'The Rosid Lineage: From Vents to Petals, Wood & Fruit',
    subtitle: 'How heritage roses, English oaks, and mango trees branched from one Cretaceous flowering ancestor',
    cladeName: 'Rosids',
    scientificClade: 'Rosidae',
    taxonomyChain: 'Archaeplastida · Embryophyta · Tracheophyta · Angiospermae · Eudicotyledonae · Rosidae',
    divergenceAge: '~105 Ma',
    divergenceNodeId: 'eudicots',
    readTime: '9 min read',
    photosyntheticPathway: 'C3 (RuBisCO daytime fixation)',
    atmosphereContext: 'O₂ ~22–26% · CO₂ ~600–1,000 ppm at origin',
    climateEpoch: 'Mid-Cretaceous Hothouse → Temperate Cenozoic',
    leadPlantId: 'rose',
    plantIds: ['rose', 'oak', 'mango'],
    sharedOriginNote:
      'Rose, English Oak, and Mango all share the same Rosid origin branch from hydrothermal chemistry through Cretaceous eudicots, so they are united here in one canonical article.',
    intro:
      'Before a single crimson rose opened in a garden, before acorns nourished temperate forests, and before mangoes scented monsoon valleys, all three shared one ancestral flowering lineage during the mid-Cretaceous hothouse. Tracing their story backward peels away 105 million years of petals, bark, and fruit—revealing the vascular plumbing forged in Devonian swamps, the captured cyanobacterial chloroplasts of Proterozoic seas, and the universal ATP energy machinery sparked near Hadean vents.',
    pullQuote:
      'Every serrated rose leaf, oak canopy, and mango frond runs the same water-splitting photosynthesis invented by ocean bacteria 2.7 billion years ago.',
    sections: [
      {
        id: 'chemical-dawn',
        heading: '1. From Alkaline Vents to the First Chloroplast',
        body: [
          'The deepest chapters of the Rosid story belong to all living organisms. Roughly 4.28 billion years ago, warm alkaline mineral water filtering through porous iron-sulfide chimneys met cooler acidic seawater, generating natural proton gradients across mineral walls. Those steady micro-voltages drove carbon fixation long before cells existed, laying the biochemical foundation for ATP synthase—the rotary molecular turbine still spinning inside every leaf cell of a rose, oak, or mango today.',
          'Once RNA polymers and self-assembling fatty-acid membranes enclosed those metabolic cycles into early protocells, the Last Universal Common Ancestor (LUCA, ~3.9 Ga) established the shared DNA code and ribosomes inherited by all flora. Around 2.7 billion years ago, cyanobacteria evolved a breathtaking leap: linking Photosystem I and Photosystem II together to split abundant water (H₂O) using sunlight. Electrons powered sugar synthesis, while free oxygen (O₂) escaped as a transformative byproduct.',
          'Roughly 1.6 billion years ago, an ancestral eukaryotic cell engulfed a free-living cyanobacterium—and retained it rather than digesting it. That singular primary endosymbiosis created Archaeplastida and handed every future plant its chloroplast, complete with its own tiny circular genome and double membrane.',
        ],
      },
      {
        id: 'land-plumbing',
        heading: '2. Stepping onto Rock & Building Skyward Plumbing',
        body: [
          'Around 470 million years ago, freshwater green algae crept onto damp, rocky continents. Without true roots or bark, they survived by forming symbioses with arbuscular mycorrhizal fungi—trading solar sugars for rock-bound phosphorus—and coating their shoots in a waxy cuticle that reduced water loss to dry air.',
          'By 425 million years ago, lignin—a tough, rot-resistant polymer—reinforced xylem tubes so water could be pulled upward under tension from soil to sunlit tips while phloem distributed sugars downward. Seeds arrived near 319 million years ago, packaging vulnerable embryos inside drought-proof coats alongside wind-borne pollen, freeing ancestors of woody trees and shrubs from needing rain puddles for fertilization.',
        ],
      },
      {
        id: 'cretaceous-burst',
        heading: '3. The Mid-Cretaceous Rosid Radiation',
        body: [
          'After enclosed carpels (flowers and fruits) ignited the angiosperm expansion around 140 Ma and three-grooved tricolpate pollen marked true eudicots at 125 Ma, the Rosid super-clade exploded into extraordinary ecological variety. Today it contains more than 70,000 species—roughly one quarter of all flowering plants.',
          'Rosids also evolved superior leaf hydraulic networks: dense branching veins paired with wide vessel elements in their xylem let them transpire far faster and absorb CO₂ more rapidly than neighboring conifers, effectively cooling tropical air and accelerating the rise of lush, layered broad-leaved rainforests across the Late Cretaceous.',
        ],
      },
      {
        id: 'three-divergent-paths',
        heading: '4. One Origin, Three Iconic Botanical Strategies',
        body: [
          'Within the Rosid burst, three distinct orders diverged toward very different survival strategies. In Fagales, English oak (Quercus robur) traded bright insect-luring petals for inconspicuous wind-pollinated catkins, invested heavily in tannin-rich decay-resistant heartwood, and synchronized bumper acorn crops (mast fruiting) to overwhelm seed predators so some acorns always germinate.',
          'In Sapindales, mango (Mangifera indica) adapted to warm monsoon lowlands with towering evergreen canopies and fragrant, sugar-packed drupes whose bright skin and volatile esters enlist primates, bats, and birds to ferry seeds miles from the parent trunk.',
          'In Rosales, the rose family (Rosaceae) refined cup-shaped hypanthia that cradle nectar and protect ovules, crowned by five-petaled blossoms. True Rosa species radiated across cool Northern Hemisphere meadows around 35 million years ago—adding hooked epidermal prickles against browsers, vitamin-rich red rose hips, and intricate terpenoid fragrance plumes tuned to bees and beetles.',
        ],
      },
    ],
    innovations: [
      {
        trait: 'Oxygenic Photosystems I & II',
        emerged: '~2.70 Ga',
        problemSolved: 'Harvested electrons directly from water instead of scarce sulfur or iron',
        modernExample: 'Thylakoid membranes inside every green leaf of rose, oak, and mango',
      },
      {
        trait: 'Lignified Xylem & Vessel Elements',
        emerged: '425–140 Ma',
        problemSolved: 'Lifted high volumes of water against gravity to support woody canopies',
        modernExample: 'Oak heartwood timber, woody mango trunks, and arched rose canes',
      },
      {
        trait: 'Tricolpate Pollen & Double Fertilization',
        emerged: '140–125 Ma',
        problemSolved: 'Rapid germination and nutrient-rich endosperm feeding young embryos',
        modernExample: 'High-efficiency fruit and seed development across all Rosids',
      },
      {
        trait: 'Hypanthium & Terpenoid Scent',
        emerged: '85–35 Ma',
        problemSolved: 'Protected developing ovules while guiding precision insect pollinators',
        modernExample: 'Fragrant cup-shaped blossoms and fleshy hips of Heritage Rose',
      },
    ],
    speciesSpotlights: [
      {
        plantId: 'rose',
        originAge: '~35 Ma',
        biome: 'Temperate woodland edges & gardens',
        signatureTrait: 'Pentamerous fragrant flowers, epidermal prickles, rose hips',
        ancientEcho: 'Chlorophyll porphyrin ring derived from Archean phototrophs',
      },
      {
        plantId: 'oak',
        originAge: '~56 Ma',
        biome: 'Northern temperate deciduous forests',
        signatureTrait: 'Wind-borne catkins, tannin-rich wood, mast-fruiting acorns',
        ancientEcho: 'Obligate ectomycorrhizal fungal trade echoing 470 Ma land pact',
      },
      {
        plantId: 'mango',
        originAge: '~60 Ma',
        biome: 'Tropical monsoon lowlands & foothills',
        signatureTrait: 'Evergreen resinous canopy & large animal-dispersed drupe',
        ancientEcho: 'Calvin-cycle sugar packing powered by RuBisCO enzymes',
      },
    ],
    keyMilestones: [
      { age: '2.70 Ga', event: 'Cyanobacteria evolve oxygenic water-splitting photosynthesis' },
      { age: '1.60 Ga', event: 'Primary endosymbiosis creates the ancestral chloroplast' },
      { age: '425 Ma', event: 'Lignified vascular stems make upright woody plants possible' },
      { age: '140 Ma', event: 'Angiosperms introduce enclosed fruits and insect pollination' },
      { age: '105 Ma', event: 'Rosid super-clade branches toward oaks, mangoes, and roses' },
      { age: '35 Ma', event: 'Fossil prickles confirm wild Rosa radiating across temperate meadows' },
    ],
    fossilRecord:
      'Late Cretaceous rosid wood and floral mesofossils capture early separation between major orders. By the Eocene (34 Ma), the Florissant Fossil Beds in Colorado preserve unmistakable Rosa leaves and prickles alongside ancient oaks and temperate hardwoods.',
    keySites: [
      'Nuvvuagittuq Belt, Quebec (4.28–3.77 Ga mineral precipitates)',
      'Rhynie Chert, Scotland (407 Ma 3D vascular plant fossils)',
      'Raritan Formation, New Jersey (90 Ma Cretaceous floral mesofossils)',
      'Florissant Fossil Beds, Colorado (34 Ma Rosa & Fagaceae compressions)',
    ],
    glossary: [
      {
        term: 'Primary Endosymbiosis',
        definition: 'The ancient event where a eukaryotic cell engulfed a free-living cyanobacterium and retained it as the first chloroplast.',
      },
      {
        term: 'Hypanthium',
        definition: 'The cup- or tube-shaped floral base formed by fused petals, sepals, and stamens—signature architecture of the rose family.',
      },
      {
        term: 'Tricolpate Pollen',
        definition: 'Pollen grains bearing three microscopic grooves or pores, the defining fossil signature of true eudicots.',
      },
      {
        term: 'Mast Fruiting',
        definition: 'Synchronized heavy seed production across an entire tree population every few years to satiate predators and ensure survival.',
      },
    ],
    modernLegacy:
      'Today, rosids represent more than a quarter of all flowering plant species—supplying hardwood forests, orchard crops, legumes, cotton, and the world’s most widely cultivated garden roses.',
  },
  {
    id: 'early-eudicots',
    slug: 'sacred-lotus-lineage',
    issueCode: 'Origin Monograph 02',
    title: 'Early Eudicots: Sacred Lotus & the Return to Water',
    subtitle: 'An ancient 115-million-year-old lineage combining Cretaceous floral architecture with self-cleaning physics',
    cladeName: 'Early Eudicots (Proteales)',
    scientificClade: 'Proteales',
    taxonomyChain: 'Archaeplastida · Embryophyta · Angiospermae · Eudicotyledonae · Proteales · Nelumbonaceae',
    divergenceAge: '~115 Ma',
    divergenceNodeId: 'eudicots',
    readTime: '6 min read',
    photosyntheticPathway: 'C3 (upper-surface stomatal exchange)',
    atmosphereContext: 'O₂ ~24–26% · Warm Cretaceous river deltas',
    climateEpoch: 'Early–Late Cretaceous Greenhouse',
    leadPlantId: 'lotus',
    plantIds: ['lotus'],
    sharedOriginNote:
      'Sacred Lotus represents a remarkably distinct early eudicot branch (Proteales) that diverged well before rosids, asterids, or modern desert plants—earning its own standalone monograph.',
    intro:
      'Long after the earliest green algae abandoned freshwater for dry continents, the ancestor of the sacred lotus turned back toward rivers and calm deltas. Yet it carried every terrestrial innovation back with it: rigid vascular stems, waterproof cuticles refined into microscopic lotus-effect wax crystals, and a warm-blooded blossom capable of regulating its own temperature to draw beetle pollinators.',
    pullQuote:
      'In returning to freshwater, the sacred lotus transformed an ancient anti-drying leaf wax into nature’s purest self-cleaning surface.',
    sections: [
      {
        id: 'cuticle-reinvention',
        heading: '1. Turning an Anti-Drying Shield into Water-Repelling Physics',
        body: [
          'When ancestors of land plants first climbed out of freshwater 470 million years ago, their chief enemy was evaporation. They survived by secreting a thin waxy cuticle over exposed epidermal cells. Roughly 350 million years later, Nelumbo reversed that ecological migration—returning to flooded pond basins while refining its cuticle into microscopic bumps coated in waxy tubules.',
          'Water droplets hitting a lotus leaf cannot spread flat; they rest atop tiny air cushions suspended between wax crystals, rolling away like liquid mercury and lifting mud, dust, and fungal spores cleanly off the leaf surface.',
        ],
      },
      {
        id: 'thermoregulation',
        heading: '2. Floral Thermoregulation & Millennial Seeds',
        body: [
          'During blooming, the sacred lotus activates an alternative oxidase pathway inside its spongy central receptacle, burning stored starch to hold flower temperature steady between 30°C and 35°C even when cool dawn air drops to 10°C. That steady warmth acts as a cozy shelter for beetle pollinators and helps launch sweet floral scent across morning mist.',
          'Equally remarkable is seed longevity: sealed inside an ultra-dense waterproof pericarp and rich in antioxidant repair enzymes, lotus seeds recovered from dry lakebeds in northeastern China have germinated cleanly after more than 1,200 years of dormancy.',
        ],
      },
      {
        id: 'proteales-survivor',
        heading: '3. A Lone Aquatic Survivor of Proteales',
        body: [
          'Genetic analyses placed Nelumbo in the order Proteales—making its closest living relatives surprising terrestrial giants like sycamore/plane trees (Platanus) and Australian proteas. Despite the K–Pg asteroid impact 66 million years ago and Ice Age cooling, lotus retained almost the exact circular leaf shape it displayed during the age of dinosaurs.',
        ],
      },
    ],
    innovations: [
      {
        trait: 'Nanoscale Epicuticular Wax',
        emerged: '~115 Ma',
        problemSolved: 'Prevented algae, mud, and pathogens from smothering floating/emergent leaves',
        modernExample: 'Super-hydrophobic "lotus effect" self-cleaning leaves',
      },
      {
        trait: 'Internal Air Canals (Aerenchyma)',
        emerged: '~115 Ma',
        problemSolved: 'Pumped oxygen from sunlit leaves down to anoxic pond-bottom rhizomes',
        modernExample: 'Spongy hollow lotus stems and submerged rhizomes',
      },
      {
        trait: 'Floral Thermogenesis',
        emerged: 'Cretaceous–Cenozoic',
        problemSolved: 'Boosted scent release and rewarded cold-blooded beetle pollinators',
        modernExample: 'Warm ~30–35°C blooming lotus receptacles',
      },
    ],
    speciesSpotlights: [
      {
        plantId: 'lotus',
        originAge: '~115 Ma',
        biome: 'Warm freshwater ponds, deltas & marshes',
        signatureTrait: 'Self-cleaning hydrophobic pads, warm blossoms, 1,000-year seeds',
        ancientEcho: 'Refines the 470 Ma terrestrial waxy cuticle for wetland mastery',
      },
    ],
    keyMilestones: [
      { age: '470 Ma', event: 'First waxy cuticles emerge to hold moisture on bare rock' },
      { age: '125 Ma', event: 'Tricolpate-pollen eudicots begin rapid radiation' },
      { age: '115 Ma', event: 'Early Nelumbo relatives anchor freshwater delta wetlands' },
      { age: '66 Ma', event: 'Deep aquatic rhizomes help lotus endure the K–Pg extinction winter' },
    ],
    fossilRecord:
      'Cretaceous compression fossils from the Dakota Formation (North America) and East Asia preserve circular peltate leaves displaying the exact radiating venation seen in modern Nelumbo nucifera.',
    keySites: [
      'Dakota Formation, Kansas & Nebraska (100 Ma leaf compressions)',
      'Songliao Basin, China (Late Cretaceous Nelumbo relatives)',
      'Pulantien Dry Lakebed, Liaoning (1,200-year-old viable fossil seeds)',
    ],
    glossary: [
      {
        term: 'Peltate Leaf',
        definition: 'A shield-shaped leaf whose stalk attaches near the center of the underside rather than along the outer edge.',
      },
      {
        term: 'Thermogenesis',
        definition: 'Biological heat generation inside plant tissues via controlled metabolic respiration, rare outside select ancient flowering groups.',
      },
      {
        term: 'Aerenchyma',
        definition: 'Open, gas-filled internal channels inside aquatic plant stems that funnel oxygen downward to submerged roots.',
      },
    ],
    modernLegacy:
      'Inspires self-cleaning architectural glass, waterproof textiles, and antifouling surfaces worldwide while standing as one of the longest-persisting flowering plant architectures on Earth.',
  },
  {
    id: 'asterids',
    slug: 'asterids-lineage',
    issueCode: 'Origin Monograph 03',
    title: 'Asterids: Solar Tracking, Defense Chemistry & Tea',
    subtitle: 'How sunflowers and highland tea plants share one evolutionary heritage built on fused petals and biochemical mastery',
    cladeName: 'Asterids',
    scientificClade: 'Asteridae',
    taxonomyChain: 'Archaeplastida · Embryophyta · Angiospermae · Eudicotyledonae · Asteridae',
    divergenceAge: '~100 Ma',
    divergenceNodeId: 'eudicots',
    readTime: '7 min read',
    photosyntheticPathway: 'C3 (high-irradiance acclimation)',
    atmosphereContext: 'O₂ ~21–24% · Cooling Cenozoic grasslands & mist forests',
    climateEpoch: 'Late Cretaceous → Oligocene–Miocene Expansion',
    leadPlantId: 'sunflower',
    plantIds: ['sunflower', 'tea'],
    sharedOriginNote:
      'Sunflower (Asteraceae) and Tea Plant (Theaceae) both belong to the Asterid super-clade, sharing the same evolutionary ascent from ancient algae through Cretaceous eudicots.',
    intro:
      'At first glance, a prairie sunflower tracking the daily arc of the sun and a misty highland tea shrub appear worlds apart. Yet beneath their divergent lifestyles lies the shared blueprint of the Asterids: sophisticated secondary chemistry crafted originally to shield chloroplasts from harsh UV radiation, fused floral architectures optimized for efficient pollination, and circadian growth loops inherited from ancestral eukaryotes.',
    pullQuote:
      'The antioxidants celebrated in a morning cup of tea began as ancient molecular sunscreen protecting delicate leaf cells.',
    sections: [
      {
        id: 'uv-shielding',
        heading: '1. From Ancient UV Shields to Modern Botanical Chemistry',
        body: [
          'When early plants emerged from water onto sunlit rock, ultraviolet light threatened both DNA and delicate photosynthetic pigment complexes. They responded by building phenylpropanoid pathways that generated flavones, tannins, and polyphenols to absorb harmful rays.',
          'Over tens of millions of years, Asterids turned that ancestral sunscreen into a sweeping chemical arsenal. In misty Asian uplands, Camellia sinensis concentrated polyphenols (catechins) alongside caffeine—an alkaloid that disrupts insect nervous systems and prevents neighboring seeds from crowding its soil.',
        ],
      },
      {
        id: 'heliotropism',
        heading: '2. Auxin Rhythms & the Composite Flower City',
        body: [
          'Young sunflowers turn smoothly from east to west each day to maximize sunlight reaching developing leaves, then reset eastward overnight. That graceful bending relies on circadian clocks and uneven auxin hormone transport—regulatory systems whose precursors evolved in freshwater green algae long before stems existed.',
          'Even more remarkably, what looks like one giant blossom is actually a tightly packed metropolis (capitulum) of hundreds of tiny individual florets arranged in opposing Fibonacci spirals. Packing florets mathematically maximizes pollination speed and seed yield per square centimeter.',
        ],
      },
      {
        id: 'asterid-dominance',
        heading: '3. Why Asterids Thrive in Modern Climates',
        body: [
          'As global climates cooled and dried through the Cenozoic, Asterids radiated explosively—often forming fused petal tubes (sympetalous flowers) that conceal nectar inside precision corridors matched to bees, butterflies, and hummingbirds. Together with Rosids, they make up the vast majority of today’s flowering landscapes.',
        ],
      },
    ],
    innovations: [
      {
        trait: 'Phenylpropanoid Antioxidants',
        emerged: '470 Ma → refined ~50 Ma',
        problemSolved: 'Absorbed damaging UV radiation and deterred chewing herbivores',
        modernExample: 'Catechins, polyphenols, and caffeine inside Camellia sinensis leaves',
      },
      {
        trait: 'Composite Flower Head (Capitulum)',
        emerged: '~45 Ma',
        problemSolved: 'Converted many tiny flowers into one unmistakable pollinator target',
        modernExample: 'Fibonacci-spiraled disc florets of Helianthus annuus',
      },
      {
        trait: 'Heliotropic Circadian Tracking',
        emerged: 'Deep algal roots → refined Cenozoic',
        problemSolved: 'Maximized daily photon harvest and morning flower warmth for bees',
        modernExample: 'Young sunflower buds facing sunrise each morning',
      },
    ],
    speciesSpotlights: [
      {
        plantId: 'sunflower',
        originAge: '~45 Ma',
        biome: 'Open temperate prairies & sunlit plains',
        signatureTrait: 'Composite Fibonacci floret head & solar stem tracking',
        ancientEcho: 'Circadian auxin transport rooted in early green algae',
      },
      {
        plantId: 'tea',
        originAge: '~50 Ma',
        biome: 'Misty subtropical highland forests',
        signatureTrait: 'High polyphenol & caffeine defensive leaf chemistry',
        ancientEcho: 'Antioxidant pigments forged as ancient UV shields',
      },
    ],
    keyMilestones: [
      { age: '950 Ma', event: 'Green algae establish circadian light-sensing and auxin precursors' },
      { age: '125 Ma', event: 'Eudicot ancestors diversify specialized secondary metabolites' },
      { age: '100 Ma', event: 'Asterid clade diverges from rosids during Cretaceous hothouse' },
      { age: '50–45 Ma', event: 'Early Camellia and Asteraceae expand across cooling Cenozoic landscapes' },
    ],
    fossilRecord:
      'Paleocene and Eocene fossil pollen from Patagonia (Raiguenrayun cura, 47.5 Ma) firmly documents early composite heads of Asteraceae, while fossilized Camellia leaves and seeds emerge across East Asian mountain sediments.',
    keySites: [
      'Patagonia Eocene beds, Argentina (47.5 Ma early Asteraceae capitulum)',
      'Yunnan & Assam highland sediments (fossil Camellia relatives)',
      'North American Miocene plains (early sunflower fruit fossils)',
    ],
    glossary: [
      {
        term: 'Capitulum',
        definition: 'A dense flower head made of dozens to hundreds of tiny sessile florets seated on a common disc, typical of sunflowers and daisies.',
      },
      {
        term: 'Heliotropism',
        definition: 'Directional growth or daily movement of stems and leaves in response to the sun’s moving angle across the sky.',
      },
      {
        term: 'Polyphenols',
        definition: 'Complex carbon-ring compounds built by plants for UV protection, structural defense, and herbivore deterrence.',
      },
    ],
    modernLegacy:
      'Asterids dominate human kitchens and gardens—encompassing tea, coffee, olives, basil, potatoes, tomatoes, carrots, and sunflowers.',
  },
  {
    id: 'caryophyllales',
    slug: 'caryophyllales-lineage',
    issueCode: 'Origin Monograph 04',
    title: 'Caryophyllales: Extreme Survival in Deserts & Bogs',
    subtitle: 'One resilient eudicot origin uniting drought-hardened cacti and electrically triggered Venus flytraps',
    cladeName: 'Caryophyllales',
    scientificClade: 'Caryophyllales',
    taxonomyChain: 'Archaeplastida · Embryophyta · Angiospermae · Eudicotyledonae · Caryophyllales',
    divergenceAge: '~95 Ma',
    divergenceNodeId: 'eudicots',
    readTime: '7 min read',
    photosyntheticPathway: 'CAM (Cactus) & C3 + Carnivory (Flytrap)',
    atmosphereContext: 'O₂ ~21% · Falling Cenozoic CO₂ favoring water-saving innovation',
    climateEpoch: 'Late Cretaceous → Arid Miocene Radiation',
    leadPlantId: 'cactus',
    plantIds: ['cactus', 'flytrap'],
    sharedOriginNote:
      'Prickly Pear Cactus and Venus Flytrap both descend from the resilient Caryophyllales branch—proving how one common ancestor can solve opposite extremes of scarcity.',
    intro:
      'Where soil is too dry for forests or too acidic for roots to gather nitrogen, members of the Caryophyllales thrive. Both the desert prickly pear cactus and the bog-dwelling Venus flytrap evolved from the exact same Cretaceous lineage—rewiring ancient photosynthetic enzymes and membrane ion channels to conquer Earth’s harshest margins.',
    pullQuote:
      'A cactus waiting for midnight carbon and a flytrap snapping shut in a fraction of a second share one resourceful eudicot ancestor.',
    sections: [
      {
        id: 'cam-carbon',
        heading: '1. Rewiring RuBisCO for Midnight Breathing',
        body: [
          'Ordinary land plants open their stomatal pores by day to capture CO₂, inevitably losing water vapor in arid heat. Prickly pear (Opuntia) kept the exact same RuBisCO carbon-fixing enzyme inherited from cyanobacteria 2.7 billion years ago—but decoupled uptake from sunlight.',
          'Using Crassulacean Acid Metabolism (CAM), cacti open their pores only during cool desert nights, storing incoming CO₂ inside vacuoles as malic acid. At dawn, the pores seal shut while chloroplasts break down the acid internally, cutting water loss by up to 80–90% compared to standard C3 leaves.',
        ],
      },
      {
        id: 'electrical-traps',
        heading: '2. Repurposing Membrane Currents into a Snap-Trap',
        body: [
          'In acidic coastal Carolina bogs nearly devoid of nitrogen and phosphorus, Dionaea muscipula abandoned passive waiting altogether. Its hinged leaves emit tiny electrical action potentials mediated by calcium ions—built from membrane channel proteins older than both plants and animals.',
          'Requiring two mechanical touches within ~20 seconds prevents costly false alarms from falling raindrops. Once triggered, rapid water-pressure shifts invert the curved leaf lobes in ~100 milliseconds, forming a sealed digestive stomach that extracts nitrogen straight from insect exoskeletons.',
        ],
      },
      {
        id: 'extreme-radiations',
        heading: '3. Shared Adaptability Across Opposite Worlds',
        body: [
          'What unites a fleshy desert pad covered in needle-modified leaves with a crimson bog trap? Their shared Caryophyllales genetic toolkit favors pigment versatility (including betalains in cacti), stress-inducible hormone loops (jasmonate signaling), and fearless remodeling of ordinary flat leaves into radically specialized organs.',
        ],
      },
    ],
    innovations: [
      {
        trait: 'CAM Nighttime Photosynthesis',
        emerged: '~35–10 Ma (Miocene aridity)',
        problemSolved: 'Captured atmospheric CO₂ without evaporating scarce water in desert sun',
        modernExample: 'Succulent green pads of Opuntia ficus-indica',
      },
      {
        trait: 'Leaf-to-Spine Reduction',
        emerged: '~35 Ma',
        problemSolved: 'Eliminated evaporative leaf surface while shielding water-rich stems',
        modernExample: 'Clusters of sharp spines and glochids along prickly pear margins',
      },
      {
        trait: 'Calcium-Ion Action Potentials',
        emerged: 'Ancient cellular roots → ~25 Ma trap',
        problemSolved: 'Counted two rapid touches to fire an energy-saving carnivorous snap',
        modernExample: '100-millisecond hinged lobes of Dionaea muscipula',
      },
    ],
    speciesSpotlights: [
      {
        plantId: 'cactus',
        originAge: '~35 Ma',
        biome: 'Arid deserts, rocky plateaus & scrub',
        signatureTrait: 'CAM nighttime carbon capture, water-storing cladodes, defensive spines',
        ancientEcho: 'Time-shifts the ancient cyanobacterial RuBisCO enzyme',
      },
      {
        plantId: 'flytrap',
        originAge: '~25 Ma',
        biome: 'Nutrient-poor acidic coastal bogs',
        signatureTrait: 'Two-touch electrical counting & rapid hydraulic leaf closure',
        ancientEcho: 'Reuses calcium-ion membrane gates predating multicellular life',
      },
    ],
    keyMilestones: [
      { age: '3.90 Ga', event: 'Early cells establish ion-gradient membrane transport' },
      { age: '2.70 Ga', event: 'RuBisCO carbon fixation anchors photosynthetic ecosystems' },
      { age: '95 Ma', event: 'Caryophyllales branch splits within diversifying eudicots' },
      { age: '35–25 Ma', event: 'Arid cooling expands cacti while acidic bogs drive carnivorous traps' },
    ],
    fossilRecord:
      'Succulent stems and delicate bog traps rarely fossilize in rock. Instead, researchers pair genomic divergence clocks with sub-fossil desert packrat middens (preserving Opuntia spines and seeds over 40,000 years) to reconstruct their expansion.',
    keySites: [
      'Southwestern North American packrat middens (Late Pleistocene Opuntia)',
      'Coastal plain peat bogs, Carolinas (living refugia of Dionaea)',
      'Andean arid basins (centers of early Cactaceae radiation)',
    ],
    glossary: [
      {
        term: 'CAM Photosynthesis',
        definition: 'A water-saving strategy in which stomata open at night to store CO₂ as organic acids for daytime processing inside sealed leaves.',
      },
      {
        term: 'Cladode',
        definition: 'A flattened, green photosynthetic stem (such as a prickly pear pad) performing the role of true leaves.',
      },
      {
        term: 'Action Potential',
        definition: 'A rapid traveling wave of electrical voltage across cell membranes driven by shifting calcium and potassium ions.',
      },
    ],
    modernLegacy:
      'Highlights the extraordinary plasticity of ancient plant genes when pushed into nutrient-starved or moisture-scarce habitats.',
  },
  {
    id: 'monocots',
    slug: 'monocots-lineage',
    issueCode: 'Origin Monograph 05',
    title: 'Monocots: Parallel Veins, Grasslands & Canopy Orchids',
    subtitle: 'How moth orchids, giant bamboo, and Asian rice emerged from a single-cotyledon branch 130 million years ago',
    cladeName: 'Monocots',
    scientificClade: 'Monocotyledonae',
    taxonomyChain: 'Archaeplastida · Embryophyta · Angiospermae · Monocotyledonae',
    divergenceAge: '~130 Ma',
    divergenceNodeId: 'monocots',
    readTime: '8 min read',
    photosyntheticPathway: 'C3 (Bamboo, Rice) & Epiphytic CAM (Orchid)',
    atmosphereContext: 'O₂ ~21–24% · Late Cenozoic grass expansion',
    climateEpoch: 'Early Cretaceous → Miocene Grassland Boom',
    leadPlantId: 'orchid',
    plantIds: ['orchid', 'bamboo', 'rice'],
    sharedOriginNote:
      'Moth Orchid, Giant Bamboo, and Asian Rice all descend from the Monocot branch—grouped together here to eliminate duplicate origin histories.',
    intro:
      'Early in the flowering revolution, one lineage broke away with a radically minimalist blueprint: a single embryonic seed leaf, parallel leaf veins, scattered vascular bundles, and trimerous flowers arranged in multiples of three. From that quiet Cretaceous split rose Earth’s most dazzling rainforest epiphytes and the fast-growing grasses that rebuilt entire continents.',
    pullQuote:
      'From delicate orchids perched in misty treetops to rice grains feeding half of humanity, monocots share one streamlined vascular design.',
    sections: [
      {
        id: 'monocot-blueprint',
        heading: '1. Abandoning Wood for Streamlined Flexibility',
        body: [
          'Unlike oaks or roses, monocots lost the ability to lay down true annual wood rings via a vascular cambium. Instead, they scattered reinforced vascular bundles throughout flexible stems and switched to fibrous adventitious root mats that resist pulling and erosion across wind-swept plains.',
          'Parallel leaf venation provides multiple backup highways for water and sugar—meaning a single chewing insect bite across the edge of a rice or bamboo blade rarely cuts off the entire tip from the stem.',
        ],
      },
      {
        id: 'orchid-fungi',
        heading: '2. Orchids & the Fungal Pact That Never Ended',
        body: [
          'When green algae first climbed onto bare continents 470 million years ago, they depended entirely on symbiotic fungi to dissolve minerals from rock. Moth orchids (Phalaenopsis) preserve that exact partnership inside microscopic, dust-like seeds containing zero stored food.',
          'Without encountering a compatible mycorrhizal fungus to supply initial carbon and phosphorus, an orchid seed cannot sprout. High in humid tropical canopies, spongy white velamen coatings around aerial roots capture passing mist and dew directly from thin air.',
        ],
      },
      {
        id: 'grass-revolution',
        heading: '3. Silica Stems & Floodplain Rice Channels',
        body: [
          'Within the grass family (Poaceae), both giant bamboo and Asian rice reworked monocot anatomy for explosive growth and resilience. Bamboo stiffens hollow cylindrical culms with silica particles and grows from active joints (intercalary meristems), allowing young shoots to surge upward by nearly a meter in a single day.',
          'Rice mastered the opposite challenge—waterlogged river deltas—by forming hollow aerenchyma air pipes that conduct oxygen from sunlit upper leaves straight down to submerged roots, transforming low-oxygen mud into humanity’s most vital calorie source.',
        ],
      },
    ],
    innovations: [
      {
        trait: 'Single Cotyledon & Parallel Veins',
        emerged: '~130 Ma',
        problemSolved: 'Redundant water-transport pathways along flexible narrow blades',
        modernExample: 'Broad lance leaves of bamboo, rice, and moth orchids',
      },
      {
        trait: 'Dust Seeds & Velamen Aerial Roots',
        emerged: '~83 Ma',
        problemSolved: 'Airborne colonization of high rainforest branches without soil',
        modernExample: 'Epiphytic Phalaenopsis orchids clinging to mossy canopy bark',
      },
      {
        trait: 'Silica Phytoliths & Intercalary Growth',
        emerged: '66–45 Ma',
        problemSolved: 'Wore down herbivore teeth and rapidly regrew after grazing or storms',
        modernExample: 'Hollow bamboo culms and floodplain rice grains',
      },
    ],
    speciesSpotlights: [
      {
        plantId: 'orchid',
        originAge: '~83 Ma',
        biome: 'Humid tropical rainforest canopies',
        signatureTrait: 'Obligate fungal germination, velamen aerial roots, sculpted labellum',
        ancientEcho: 'Preserves the 470 Ma plant-fungus symbiosis in every seed',
      },
      {
        plantId: 'bamboo',
        originAge: '~45 Ma',
        biome: 'Warm temperate & subtropical slopes',
        signatureTrait: 'Hollow silica-reinforced culms & rapid joint-based growth',
        ancientEcho: 'Solves Devonian upright gravity loads without solid wood',
      },
      {
        plantId: 'rice',
        originAge: '~65 Ma',
        biome: 'Flooded river plains & seasonal wetlands',
        signatureTrait: 'Aerenchyma oxygen tubes & starch-dense grain panicles',
        ancientEcho: 'Packs solar sugars from cyanobacterial plastids into grain',
      },
    ],
    keyMilestones: [
      { age: '470 Ma', event: 'Plant-fungus symbiosis enables early terrestrial colonization' },
      { age: '130 Ma', event: 'Monocots diverge from early flowering ancestors' },
      { age: '83 Ma', event: 'Early orchids partner with canopy fungi and specialized pollinators' },
      { age: '65–45 Ma', event: 'Grass lineages diversify across cooling Cenozoic riverbeds and slopes' },
    ],
    fossilRecord:
      'Microscopic silica phytoliths trapped inside 66-million-year-old fossilized dinosaur dung document the arrival of grasses just before the K–Pg extinction. Meanwhile, a stingless bee preserved in Dominican amber carries attached orchid pollen (pollinia), confirming ancient insect-orchid partnerships.',
    keySites: [
      'Lameta Formation, India (66 Ma fossil grass phytoliths)',
      'Dominican Amber deposits (15–20 Ma orchid pollinia on fossil bees)',
      'Yangtze River valley archaeological sites (early Oryza sativa domestication)',
    ],
    glossary: [
      {
        term: 'Velamen',
        definition: 'A spongy, silvery multilayered outer skin covering aerial orchid roots that rapidly absorbs rain and humid air.',
      },
      {
        term: 'Phytoliths',
        definition: 'Microscopic rigid silica bodies deposited inside grass leaf cells that deter grazing animals and fossilize cleanly for millions of years.',
      },
      {
        term: 'Intercalary Meristem',
        definition: 'A growth zone located at the base of stem nodes and grass blades—enabling bamboo to shoot upward quickly and grass to regrow after cutting.',
      },
    ],
    modernLegacy:
      'Monocots anchor global food security (rice, wheat, maize, sugarcane) and define vast tropical jungles, bamboo groves, and prairie biomes.',
  },
  {
    id: 'basal-angiosperms',
    slug: 'water-lily-lineage',
    issueCode: 'Origin Monograph 06',
    title: 'Basal Angiosperms: The Morning of Flowers',
    subtitle: 'White water lily preserves the earliest floral architecture before monocots and eudicots split',
    cladeName: 'Basal Angiosperms',
    scientificClade: 'Nymphaeales',
    taxonomyChain: 'Archaeplastida · Embryophyta · Angiospermae · Nymphaeales · Nymphaeaceae',
    divergenceAge: '~130 Ma',
    divergenceNodeId: 'angiosperms',
    readTime: '6 min read',
    photosyntheticPathway: 'C3 (upper-epidermal stomata)',
    atmosphereContext: 'O₂ ~24% · High-CO₂ Early Cretaceous freshwater lakes',
    climateEpoch: 'Early Cretaceous Dawn of Flowers',
    leadPlantId: 'waterlily',
    plantIds: ['waterlily'],
    sharedOriginNote:
      'White Water Lily sits closer to the root of all flowering plants than either monocots or eudicots, giving it a dedicated origin monograph.',
    intro:
      'Long before rose gardens or prairie grasses existed, calm Early Cretaceous ponds cradled some of Earth’s earliest true blossoms. Diverging near the very base of the angiosperm family tree, the white water lily bridges the ancient world of cones and fronds with the vibrant explosion of modern petals.',
    pullQuote:
      'Look closely at a blooming water lily and you see leaves gradually transforming into petals—a living blueprint of the first flower.',
    sections: [
      {
        id: 'spiral-transition',
        heading: '1. Gradual Spirals from Leaf to Petal',
        body: [
          'Charles Darwin famously called the sudden appearance of diverse flowering plants in the fossil record an "abominable mystery." Living basal angiosperms like Nymphaea alba offer crucial clues. Unlike the crisp five-part rings of a rose, water lily blossoms transition smoothly across overlapping spirals—from green outer sepals into snowy petals and pollen-bearing stamens.',
          'Botanists observe literal intermediate organs in the middle rings: narrow petal-tips carrying yellow pollen sacs along their edges. That living gradient demonstrates directly how ancestral reproductive leaves gradually became advertising petals.',
        ],
      },
      {
        id: 'wetland-cradle',
        heading: '2. Quiet Ponds as the Nursery of Early Flowers',
        body: [
          'Many of the earliest known fossil flowers lived in or alongside tranquil freshwater lakes. Buoyed by water rather than needing thick woody trunks to stand tall, early aquatic angiosperms could grow rapidly, bloom quickly, and reproduce in a single season—beating slow-growing conifers to disturbed shorelines.',
        ],
      },
      {
        id: 'day-night-rhythm',
        heading: '3. Beetle Pools & Closing Petals',
        body: [
          'First-day water lily flowers produce a small glistening pool of sweet, nutrient-rich fluid in their center. Visiting beetles slip down into the fluid, dusting the sticky stigma with pollen from earlier flowers before escaping dusted in fresh pollen. Over the following days, the blossom opens and closes rhythmically with sunlight before pulling spent fruits gently beneath the surface to ripen safely.',
        ],
      },
    ],
    innovations: [
      {
        trait: 'Enclosed Carpels (Proto-Fruits)',
        emerged: '~140–130 Ma',
        problemSolved: 'Shielded ovules from hungry beetles and fungi inside a sealed chamber',
        modernExample: 'Ripening submerged seed pods of Nymphaea alba',
      },
      {
        trait: 'Spiral Petal-Stamen Gradient',
        emerged: '~130 Ma',
        problemSolved: 'Turned flat reproductive leaves into visible pollination displays',
        modernExample: 'Overlapping creamy-white spiral rings inside water lily blooms',
      },
      {
        trait: 'Upper-Surface Stomata Only',
        emerged: 'Cretaceous wetland shift',
        problemSolved: 'Prevented floating leaves from flooding their breathing pores',
        modernExample: 'Glossy notched green lily pads resting on pond mirrors',
      },
    ],
    speciesSpotlights: [
      {
        plantId: 'waterlily',
        originAge: '~130 Ma',
        biome: 'Calm lakes, oxbows & tranquil ponds',
        signatureTrait: 'Spiral leaf-to-petal bloom transition & floating air-filled pads',
        ancientEcho: 'Mirrors the earliest flowering architecture before eudicots split',
      },
    ],
    keyMilestones: [
      { age: '319 Ma', event: 'Early seed plants evolve ovules and airborne pollen' },
      { age: '140 Ma', event: 'Enclosed carpels mark the dawn of angiosperms' },
      { age: '130 Ma', event: 'Early water-lily ancestors bloom across quiet Cretaceous lakes' },
    ],
    fossilRecord:
      'Exquisitely preserved 125-million-year-old aquatic fossils such as Archaefructus (Liaoning, China) and fossilized Cretaceous Nymphaeales seeds from Portugal confirm freshwater basins as a primary cradle of flowering diversity.',
    keySites: [
      'Yixian Formation, Liaoning, China (125 Ma aquatic Archaefructus)',
      'Vale de Água, Portugal (125 Ma early water-lily seed fossils)',
      'Florissant & Green River basins (Eocene Nymphaeaceae records)',
    ],
    glossary: [
      {
        term: 'Basal Angiosperm',
        definition: 'One of the earliest-diverging flowering plant lineages branching near the root of the angiosperm family tree before monocots and eudicots.',
      },
      {
        term: 'Carpel',
        definition: 'The folded leaf-like structure that encloses plant ovules inside an ovary—the defining innovation distinguishing flowering plants from gymnosperms.',
      },
    ],
    modernLegacy:
      'Provides an irreplaceable evolutionary Rosetta Stone for understanding how every fruit, petal, and blossom on Earth came into being.',
  },
  {
    id: 'gymnosperms',
    slug: 'gymnosperms-lineage',
    issueCode: 'Origin Monograph 07',
    title: 'Gymnosperms: Naked Seeds, Living Fossils & Sky Giants',
    subtitle: 'One resilient Paleozoic heritage uniting ginkgo, Scots pine, coast redwood, and the sago cycad',
    cladeName: 'Gymnosperms',
    scientificClade: 'Gymnospermae',
    taxonomyChain: 'Archaeplastida · Embryophyta · Tracheophyta · Spermatophyta · Gymnospermae',
    divergenceAge: '~290 Ma',
    divergenceNodeId: 'gymnosperms',
    readTime: '9 min read',
    photosyntheticPathway: 'C3 (resinous needle, fan & frond retention)',
    atmosphereContext: 'O₂ ~28–32% at Permian dawn · Arid Pangean interiors',
    climateEpoch: 'Permian → Jurassic Golden Age → Modern Boreal & Coastal Refugia',
    leadPlantId: 'ginkgo',
    plantIds: ['ginkgo', 'pine', 'sequoia', 'cycad'],
    sharedOriginNote:
      'Ginkgo, Scots Pine, Coast Redwood, and Sago Cycad all share the naked-seed Gymnosperm origin—consolidated into one comprehensive monograph.',
    intro:
      'Over 150 million years before the first rose opened, vast forests of naked-seed plants carpeted supercontinent Pangea. From hardy northern pines and fog-drinking coastal redwoods to the sole surviving fan-leaved ginkgo and cyanobacteria-housing cycads, all four share the Paleozoic breakthrough that severed land plants from dependence on rain for fertilization.',
    pullQuote:
      'Inside the upward-growing roots of a sago cycad, live cyanobacteria still trade nitrogen for sugar—a living echo of how chloroplasts began.',
    sections: [
      {
        id: 'seeds-freedom',
        heading: '1. Conquering Dry Interiors with Seeds & Pollen',
        body: [
          'Ferns and mosses stayed tethered to damp valleys because their sperm needed liquid rainwater films to swim toward eggs. Around 319 million years ago, early seed plants revolutionized reproduction by wrapping developing embryos inside tough drought-proof coats packed with food reserves—and delivering sperm inside tiny airborne pollen grains.',
          'Gymnosperms (“naked seeds,” born openly on cone scales rather than sealed inside fleshy fruits) used that toolkit to march across Pangea’s dry inland plateaus and endure both the End-Permian extinction (252 Ma) and the age of dinosaurs.',
        ],
      },
      {
        id: 'ginkgo-cycad-relics',
        heading: '2. Relics Bearing Ancient Cellular Echoes',
        body: [
          'Ginkgo biloba is the last survivor of an entire branch that shaded Jurassic fern meadows. Its fan-shaped leaves retain primitive dichotomous branching veins—each vein splitting cleanly into two like an ancient fern frond—and its pollen grains still release flagellated swimming sperm inside the ovule chamber.',
          'Sago cycads (Cycas revoluta) carry an even deeper bond with Earth’s origins. Alongside the chloroplasts inside their leaves, cycads cultivate live colonies of free-living cyanobacteria (Nostoc) inside coral-like upward-growing roots—trading plant sugars directly for usable nitrogen converted from the sky.',
        ],
      },
      {
        id: 'conifer-titans',
        heading: '3. Cold-Hardy Needles & 115-Meter Water Towers',
        body: [
          'Conifers mastered both freezing winters and soaring vertical engineering. Scots pine (Pinus sylvestris) minimizes winter water loss with waxy needle leaves infused with antifreeze resins, keeping green photosystems alive across short sub-arctic summers.',
          'Coast redwood (Sequoia sempervirens) scales the lignified xylem tubes pioneered 425 million years ago to more than 115 meters tall. Without a mechanical heart, redwoods pull water skyward using passive evaporation tension—supplemented in dry summer months by absorbing drifting Pacific fog straight through canopy needles.',
        ],
      },
    ],
    innovations: [
      {
        trait: 'Naked Seeds & Airborne Pollen',
        emerged: '319–290 Ma',
        problemSolved: 'Enabled fertilization and embryo dormancy across dry continental interiors',
        modernExample: 'Woody pine cones, redwood cones, and paired ginkgo seeds',
      },
      {
        trait: 'Coralloid Root Symbiosis',
        emerged: 'Permian–Triassic',
        problemSolved: 'Captured atmospheric nitrogen directly in poor coastal sands',
        modernExample: 'Live cyanobacterial colonies inside Cycas revoluta roots',
      },
      {
        trait: 'Resin Ducts & Tannin Bark',
        emerged: '~225–150 Ma',
        problemSolved: 'Sealed wounds against beetles, fungi, freezing air, and forest fire',
        modernExample: 'Pine pitch and foot-thick fireproof coast redwood bark',
      },
    ],
    speciesSpotlights: [
      {
        plantId: 'ginkgo',
        originAge: '~270 Ma',
        biome: 'Temperate mountain refugia & city avenues',
        signatureTrait: 'Dichotomous fan leaves, swimming sperm, unmatched resilience',
        ancientEcho: 'Leaf venation & motile sperm echo prehistoric aquatic ancestors',
      },
      {
        plantId: 'pine',
        originAge: '~225 Ma',
        biome: 'Boreal taiga, sandy uplands & alpine ridges',
        signatureTrait: 'Waxy antifreeze needles, resin defenses, winged wind seeds',
        ancientEcho: 'Permian cone architecture dominating cold northern latitudes',
      },
      {
        plantId: 'sequoia',
        originAge: '~150 Ma',
        biome: 'Fog-drenched Pacific coastal rainforests',
        signatureTrait: '115 m height, fire-resistant bark, direct canopy fog absorption',
        ancientEcho: 'Tallest expression of Devonian lignified xylem water pipes',
      },
      {
        plantId: 'cycad',
        originAge: '~280 Ma',
        biome: 'Rocky coastal cliffs & subtropical islands',
        signatureTrait: 'Stiff palm-like crown & nitrogen-fixing cyanobacterial roots',
        ancientEcho: 'Living double pact with cyanobacteria inside & outside cells',
      },
    ],
    keyMilestones: [
      { age: '425 Ma', event: 'Lignified xylem tubes make towering woody trunks possible' },
      { age: '319 Ma', event: 'Protective seeds and pollen unlock dry inland habitats' },
      { age: '290 Ma', event: 'Permian gymnosperms diversify into conifers, cycads, and ginkgos' },
      { age: '170 Ma', event: 'Jurassic Ginkgo foliage matches today’s living street trees' },
    ],
    fossilRecord:
      'Permian Walchia conifers, Triassic petrified forests in Arizona, and Jurassic Ginkgo yimaensis leaves chronicle nearly 300 million years of continuous dominance and endurance across multiple planetary extinctions.',
    keySites: [
      'Petrified Forest National Park, Arizona (225 Ma Triassic conifer logs)',
      'Yima Coal Mine, Henan, China (170 Ma Jurassic Ginkgo fossils)',
      'Yorkshire Jurassic Coast, UK (preserved cycad & ginkgo fronds)',
    ],
    glossary: [
      {
        term: 'Gymnosperm',
        definition: 'Literally “naked seed”—a seed-bearing plant whose ovules sit exposed on scales or cones rather than sealed inside a fruit.',
      },
      {
        term: 'Dichotomous Venation',
        definition: 'A primitive leaf vein pattern where each vein forks repeatedly into two equal branches rather than forming a closed net.',
      },
      {
        term: 'Coralloid Roots',
        definition: 'Specialized upward-growing knobby roots in cycads that shelter live nitrogen-fixing cyanobacterial filaments.',
      },
    ],
    modernLegacy:
      'Still blankets Earth’s northern boreal belt, anchors towering coastal fog forests, and stores vast reserves of long-lived terrestrial carbon.',
  },
  {
    id: 'ferns',
    slug: 'ferns-lineage',
    issueCode: 'Origin Monograph 08',
    title: 'Vascular Spore Plants: The Fern Forests Before Seeds',
    subtitle: 'Broad megaphyll fronds and wind-borne spores that built the Carboniferous coal age',
    cladeName: 'Ferns & Allies',
    scientificClade: 'Polypodiopsida',
    taxonomyChain: 'Archaeplastida · Embryophyta · Tracheophyta · Polypodiopsida',
    divergenceAge: '~360 Ma',
    divergenceNodeId: 'monilophytes',
    readTime: '6 min read',
    photosyntheticPathway: 'C3 (shade-adapted deep understory efficiency)',
    atmosphereContext: 'O₂ peaked ~30–35% · Falling CO₂ triggered broad leaf evolution',
    climateEpoch: 'Devonian → Carboniferous Coal Forests',
    leadPlantId: 'fern',
    plantIds: ['fern'],
    sharedOriginNote:
      'Boston Fern branches after vascular plumbing appeared but long before seeds evolved, occupying its own distinct Paleozoic origin story.',
    intro:
      'Long before pinecones or flowers shaded the Earth, ferns engineered the wide, light-harvesting leaves we take for granted today. Unfurling from tight coiled fiddleheads, their fronds thrived across humid Carboniferous swamp basins—pumping oxygen to roughly 30–35% of the ancient atmosphere and laying down vast coal seams beneath our feet.',
    pullQuote:
      'Every fern frond unfurling in a shaded ravine reenacts a 360-million-year-old forest design forged without a single seed.',
    sections: [
      {
        id: 'broad-leaf-invention',
        heading: '1. How Dropping CO₂ Invented the Broad Leaf',
        body: [
          'The earliest vascular land plants like Cooksonia (425 Ma) were leafless green forks. For tens of millions of years, Earth’s dense CO₂ sky kept air hot, meaning wide flat leaves would have overheated without cooling pores. As expanding early vegetation pulled CO₂ down dramatically during the Devonian, plants gained permission to flatten twigs into wide, veined fronds (megaphylls) packed with cooling stomata.',
        ],
      },
      {
        id: 'two-stage-life',
        heading: '2. Between Two Worlds: Spores & Swimming Sperm',
        body: [
          'Even today, ferns never form seeds or flowers. Beneath mature Boston fern fronds sit rows of microscopic sporangia acting like spring-loaded catapults: as they dry, cells snap backward and fling thousands of dust-fine spores onto forest breezes.',
          'When a spore lands on moist soil, it grows into a tiny, independent heart-shaped flake (gametophyte) only a few millimeters wide. There, motile sperm still wait for a film of rainwater to swim toward an egg—preserving a living threshold between ancient ocean algae and terrestrial forests.',
        ],
      },
      {
        id: 'shadow-renewal',
        heading: '3. Surviving the Rise of Flowering Canopies',
        body: [
          'When flowering trees crowded out older swamp forests during the Cretaceous, ferns didn’t vanish—they adapted brilliantly to deep shadow by acquiring a rare photoreceptor gene (neochrome) that harvests both red and blue dappled light slipping past upper canopies.',
        ],
      },
    ],
    innovations: [
      {
        trait: 'Megaphyll Fronds & Fiddleheads',
        emerged: '~360 Ma',
        problemSolved: 'Expanded photosynthetic area while protecting tender coiled tips',
        modernExample: 'Feathered arching fronds of Nephrolepis exaltata',
      },
      {
        trait: 'Elastic Spore Catapults',
        emerged: 'Carboniferous',
        problemSolved: 'Launched wind-borne reproductive spores away from parent shade',
        modernExample: 'Underside sori rows releasing microscopic dust spores',
      },
      {
        trait: 'Neochrome Shade Sensor',
        emerged: 'Cretaceous (~140 Ma)',
        problemSolved: 'Out-competed rival herbs in dim forest floors under leafy trees',
        modernExample: 'Lush evergreen ferns carpeting shaded ravines',
      },
    ],
    speciesSpotlights: [
      {
        plantId: 'fern',
        originAge: '~360 Ma',
        biome: 'Humid shaded forest understories & ravines',
        signatureTrait: 'Coiled fiddlehead fronds, spring-loaded spores, dual-light sensing',
        ancientEcho: 'Independent gametophyte still relies on rain films for swimming sperm',
      },
    ],
    keyMilestones: [
      { age: '425 Ma', event: 'Early vascular stems lift spore-bearing plants upright' },
      { age: '360 Ma', event: 'Broad frond leaves fuel soaring fern diversification' },
      { age: '300 Ma', event: 'Peak Carboniferous oxygen (~30–35%) accompanies vast swamp forests' },
      { age: '140 Ma', event: 'Shady understory ferns innovate alongside emerging flowering trees' },
    ],
    fossilRecord:
      'Carboniferous coal balls and shales preserve towering Psaronius tree ferns down to individual root hairs, coiled fiddleheads, and microscopic spore walls.',
    keySites: [
      'Mazon Creek, Illinois (307 Ma Carboniferous frond nodules)',
      'Joggins Fossil Cliffs, Nova Scotia (classic coal-age swamp forests)',
      'Rhynie Chert, Scotland (407 Ma early fern-ally precursors)',
    ],
    glossary: [
      {
        term: 'Megaphyll',
        definition: 'A large true leaf possessing branching vascular veins, allowing broad light-harvesting surfaces.',
      },
      {
        term: 'Sporangium',
        definition: 'A tiny stalked capsule that produces and launches wind-borne spores, often via a drying spring-loaded ring called an annulus.',
      },
      {
        term: 'Gametophyte',
        definition: 'The tiny, independent, free-living sexual stage of the fern life cycle that produces eggs and swimming sperm.',
      },
    ],
    modernLegacy:
      'Thrives across cool woodland understories worldwide, stabilizing damp soils and recalling the emerald dawn of Earth’s forest ecosystems.',
  },
  {
    id: 'bryophytes',
    slug: 'moss-bryophyte-lineage',
    issueCode: 'Origin Monograph 09',
    title: 'Bryophytes: The Green Threshold Between Sea & Stone',
    subtitle: 'How haircap moss mirrors Earth’s earliest terrestrial pioneers 450 million years ago',
    cladeName: 'Bryophytes',
    scientificClade: 'Bryophyta',
    taxonomyChain: 'Archaeplastida · Embryophyta · Bryophyta · Polytrichopsida',
    divergenceAge: '~450 Ma',
    divergenceNodeId: 'bryophytes',
    readTime: '6 min read',
    photosyntheticPathway: 'C3 (direct surface water & CO₂ uptake)',
    atmosphereContext: 'O₂ ~16–18% · Very high Ordovician CO₂ (~10–14× modern)',
    climateEpoch: 'Ordovician Land Colonization → Modern Boreal Peatlands',
    leadPlantId: 'moss',
    plantIds: ['moss'],
    sharedOriginNote:
      'Haircap Moss represents the non-vascular pioneer branch closest to the original land-plant transition—distinct from ferns, seed plants, and flowering lineages.',
    intro:
      'Before forests, roots, or wood existed, continents were silent expanses of weathered basalt and bare sand. Around 470 million years ago, hardy green algal descendants crept out of freshwater margins, partnered with fungi, and wove the very first living carpets across stone. Modern mosses remain our clearest living window into that transformative leap.',
    pullQuote:
      'Without a single drop of wood or a single true root, tiny moss cushions helped turn lifeless rock into Earth’s first living soil.',
    sections: [
      {
        id: 'bare-rock',
        heading: '1. Surviving Open Air Without Wood or Plumbing',
        body: [
          'Because bryophytes branched off before lignin-stiffened xylem pipes evolved, most mosses remain low cushions hugging damp earth and stone. Instead of pulling water upward through deep roots, their delicate single-cell-thick leaves absorb mist, dew, and rain directly across their entire surface.',
          'Haircap moss (Polytrichum commune) stands taller than most neighbors by evolving simple primitive conducting cells (hydroids and leptoids)—a fascinating preview of the vascular pipes that ferns, pines, and roses would later harden with lignin.',
        ],
      },
      {
        id: 'terraforming',
        heading: '2. Terraforming the Ancient Continents',
        body: [
          'By secreting gentle organic acids onto bare stone and trapping windblown dust inside dense green tufts, early bryophytes dramatically sped up mineral weathering. Drawing massive quantities of CO₂ out of the thick Ordovician atmosphere helped trigger global cooling and paved the way for Earth’s first fertile terrestrial soils.',
        ],
      },
      {
        id: 'resurrection',
        heading: '3. Desiccation Tolerance & Spore Capsules',
        body: [
          'Unable to seal moisture inside deep bark, mosses perfected survival by drying out gracefully. Packed with protective sugars and repair proteins, dry moss cushions pause metabolism for months—then resume active emerald photosynthesis within minutes of rainfall. Slender upright brown capsules (sporophytes) lift microscopic spores into passing breezes to start new cushions across damp boulders.',
        ],
      },
    ],
    innovations: [
      {
        trait: 'Protected Multicellular Embryo',
        emerged: '~470 Ma',
        problemSolved: 'Sheltered vulnerable young offspring from drying air and harsh UV rays',
        modernExample: 'Stalked spore capsules rising neatly above Polytrichum stars',
      },
      {
        trait: 'Desiccation Suspension',
        emerged: 'Ordovician–Silurian',
        problemSolved: 'Survived droughts without deep root reservoirs or thick bark',
        modernExample: 'Moss carpets springing back to life minutes after rain',
      },
      {
        trait: 'Primitive Hydroid Conducting Cells',
        emerged: '~450 Ma',
        problemSolved: 'Transported internal moisture along upright leafy stems',
        modernExample: 'Tall star-tipped cushions of Polytrichum commune',
      },
    ],
    speciesSpotlights: [
      {
        plantId: 'moss',
        originAge: '~450 Ma',
        biome: 'Damp peat bogs, cool boulders & woodland floors',
        signatureTrait: 'Direct leaf moisture absorption, extreme drying tolerance, spore capsules',
        ancientEcho: 'Closest living portrait of the green step from algae to land',
      },
    ],
    keyMilestones: [
      { age: '950 Ma', event: 'Freshwater green algae build cellulose cell walls' },
      { age: '470 Ma', event: 'First land-plant spores appear in Ordovician sediments' },
      { age: '450 Ma', event: 'Non-vascular bryophytes blanket damp coastal continents' },
      { age: 'Modern', event: 'Global peat moss bogs lock away more carbon than all tropical forests combined' },
    ],
    fossilRecord:
      'Microscopic Ordovician cryptospores (470 Ma) recovered across Oman and Argentina match the layered spore walls of living liverworts and mosses. Later Devonian compression fossils like Pallavicinites preserve delicate thalli in remarkable detail.',
    keySites: [
      'Oman Ordovician strata (470 Ma earliest land-plant cryptospores)',
      'Northwest Argentina sedimentary basins (early bryophyte spore beds)',
      'New York Devonian shales (Pallavicinites hepatic compression fossils)',
    ],
    glossary: [
      {
        term: 'Cryptospore',
        definition: 'Microscopic tough-walled fossil spores left by Earth’s very first non-vascular land plants before stems or roots appeared.',
      },
      {
        term: 'Desiccation Tolerance',
        definition: 'The ability of an organism to dry down almost completely during drought and revive intact once liquid water returns.',
      },
      {
        term: 'Hydroids',
        definition: 'Simple water-conducting cells inside tall mosses like Polytrichum that foreshadow true lignified xylem tubes.',
      },
    ],
    modernLegacy:
      'Northern peat moss bogs remain one of Earth’s single largest long-term carbon vaults—quietly stabilizing watersheds and global climate just as their ancestors did 450 million years ago.',
  },
];

export function getArticleForPlant(plantId: string): OriginArticle | undefined {
  return ORIGIN_ARTICLES.find((article) => article.plantIds.includes(plantId));
}

export function getPlantsForArticle(article: OriginArticle): PlantSpecies[] {
  return article.plantIds
    .map((id) => PLANTS.find((p) => p.id === id))
    .filter((p): p is PlantSpecies => Boolean(p));
}
