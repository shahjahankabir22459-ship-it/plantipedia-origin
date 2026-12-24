import heroRoseImg from '../assets/images/hero_rose_cyanobacteria_1798087906688.jpg';
import ventOceanImg from '../assets/images/primordial_vent_ocean_1798087906237.jpg';
import specimenRoseImg from '../assets/images/specimen_rose_1798087907096.jpg';
import specimenLotusImg from '../assets/images/specimen_lotus_1798087908108.jpg';
import specimenGinkgoImg from '../assets/images/specimen_ginkgo_1798087907932.jpg';
import specimenSunflowerImg from '../assets/images/specimen_sunflower_1798089162389.jpg';
import specimenCactusImg from '../assets/images/specimen_cactus_1798089160193.jpg';
import specimenOrchidImg from '../assets/images/specimen_orchid_1798089163325.jpg';
import specimenWaterlilyImg from '../assets/images/specimen_waterlily_1798089160176.jpg';
import specimenFernImg from '../assets/images/specimen_fern_1798089161655.jpg';
import specimenMossImg from '../assets/images/specimen_moss_1798089162384.jpg';
import specimenTeaImg from '../assets/images/specimen_tea_1798089630225.jpg';
import specimenMangoImg from '../assets/images/specimen_mango_1798089631102.jpg';
import specimenOakImg from '../assets/images/specimen_oak_1798089631905.jpg';
import specimenFlytrapImg from '../assets/images/specimen_flytrap_1798089631721.jpg';
import specimenBambooImg from '../assets/images/specimen_bamboo_1798089633335.jpg';
import specimenRiceImg from '../assets/images/specimen_rice_1798089632312.jpg';

export type EraId =
  | 'hadean'
  | 'archean'
  | 'proterozoic'
  | 'paleozoic'
  | 'mesozoic'
  | 'cenozoic';

export type PlantCladeFilter =
  | 'all'
  | 'flowering'
  | 'gymnosperms'
  | 'spore-bearing';

export type SpecimenGlyph =
  | 'rose'
  | 'lotus'
  | 'ginkgo'
  | 'fern'
  | 'pine'
  | 'moss'
  | 'oak'
  | 'orchid'
  | 'bamboo'
  | 'cactus'
  | 'sunflower'
  | 'waterlily'
  | 'sequoia'
  | 'cycad'
  | 'flytrap'
  | 'rice'
  | 'mango'
  | 'tea';

export interface EvolutionNode {
  id: string;
  label: string;
  scientificName: string;
  rank: string;
  ageMa: number; // Millions of years ago
  era: EraId;
  parentId: string | null;
  summary: string;
  innovation: string;
  atmosphereNote: string;
  fossilEvidence: string;
  /** Coordinates in the horizontal SVG cladogram (viewBox 1120 x 620) */
  x: number;
  y: number;
  domain: 'abiogenesis' | 'photosynthesis' | 'land-plant' | 'seed' | 'flowering';
}

export interface PlantSpecies {
  id: string;
  commonName: string;
  scientificName: string;
  family: string;
  order: string;
  cladeGroup: Exclude<PlantCladeFilter, 'all'>;
  cladeLabel: string;
  originAgeMa: number;
  /** Complete ancestor ID path from oldest origin node to nearest clade node on the tree */
  lineageNodeIds: string[];
  parentNodeId: string;
  habitat: string;
  keyAdaptation: string;
  originStory: string;
  primordialLink: string;
  imageUrl?: string;
  glyph: SpecimenGlyph;
  /** Tree leaf y-coordinate when rendered */
  treeY: number;
}

export interface EraInfo {
  id: EraId;
  name: string;
  span: string;
  startMa: number;
  endMa: number;
  description: string;
  o2Range: string;
}

export interface TimelineMilestone {
  id: string;
  ageMa: number;
  label: string;
  era: EraId;
  category: 'Chemistry' | 'Biology' | 'Botany' | 'Atmosphere';
  summary: string;
  linkedNodeId: string;
  o2Percent: number;
}

export interface SoupPreset {
  id: string;
  name: string;
  ageLabel: string;
  temperature: number; // °C (20 - 120)
  energy: number;      // UV & lightning % (0 - 100)
  minerals: number;    // Hydrothermal vent flow % (0 - 100)
  ph: number;          // Alkalinity (4.0 - 10.5)
  headline: string;
  reaction: string;
  explanation: string;
}

export const HERO_IMAGE = heroRoseImg;
export const VENT_IMAGE = ventOceanImg;

export const ERAS: EraInfo[] = [
  {
    id: 'hadean',
    name: 'Hadean',
    span: '4.54–4.00 Ga',
    startMa: 4540,
    endMa: 4000,
    description: 'Molten crust cools into basaltic oceans, alkaline hydrothermal vents, and early prebiotic chemistry.',
    o2Range: '< 0.001% O₂',
  },
  {
    id: 'archean',
    name: 'Archean',
    span: '4.00–2.50 Ga',
    startMa: 4000,
    endMa: 2500,
    description: 'First cellular life, LUCA, anoxygenic phototrophs, and the invention of water-splitting photosynthesis.',
    o2Range: '< 0.01% O₂',
  },
  {
    id: 'proterozoic',
    name: 'Proterozoic',
    span: '2.50–0.54 Ga',
    startMa: 2500,
    endMa: 541,
    description: 'Great Oxidation Event builds an ozone shield; primary endosymbiosis creates the first chloroplast.',
    o2Range: '0.1%–10% O₂',
  },
  {
    id: 'paleozoic',
    name: 'Paleozoic',
    span: '541–252 Ma',
    startMa: 541,
    endMa: 252,
    description: 'Green algae step onto bare rock; mosses, vascular ferns, towering lycophytes, and early seeds emerge.',
    o2Range: '15%–35% O₂',
  },
  {
    id: 'mesozoic',
    name: 'Mesozoic',
    span: '252–66 Ma',
    startMa: 252,
    endMa: 66,
    description: 'Ginkgos and conifers dominate Jurassic skies before early angiosperms ignite the floral revolution.',
    o2Range: '14%–26% O₂',
  },
  {
    id: 'cenozoic',
    name: 'Cenozoic',
    span: '66 Ma–Present',
    startMa: 66,
    endMa: 0,
    description: 'Coevolution with bees, birds, and mammals diversifies roses, orchids, grasses, and fruit trees.',
    o2Range: '21% O₂',
  },
];

export const EVOLUTION_NODES: EvolutionNode[] = [
  {
    id: 'hydrothermal-vents',
    label: 'Alkaline Vent Chemistry',
    scientificName: 'Prebiotic geochemistry',
    rank: 'Abiogenesis',
    ageMa: 4280,
    era: 'hadean',
    parentId: null,
    summary: 'Warm mineral-rich alkaline fluids meeting acidic early oceans formed natural proton gradients inside porous iron-sulfide rock chimneys.',
    innovation: 'Catalytic mineral pores & natural pH gradients powering carbon fixation.',
    atmosphereNote: 'Dense CO₂, N₂, H₂O vapor; virtually zero free oxygen.',
    fossilEvidence: 'Nuvvuagittuq banded iron formations & putative tubular micro-precipitates (Quebec).',
    x: 64,
    y: 310,
    domain: 'abiogenesis',
  },
  {
    id: 'rna-protocells',
    label: 'RNA & Protocells',
    scientificName: 'Ribozymes & vesicles',
    rank: 'Pre-cellular',
    ageMa: 4000,
    era: 'hadean',
    parentId: 'hydrothermal-vents',
    summary: 'Fatty acid membranes spontaneously wrapped around catalytic RNA strands capable of storing information and promoting chemical reactions.',
    innovation: 'Hereditary molecular templates housed inside semi-permeable lipid boundaries.',
    atmosphereNote: 'Heavy bombardment easing; liquid oceans stable across the globe.',
    fossilEvidence: 'Experimental wet-dry cycle syntheses & conserved ribosomal RNA catalytic cores.',
    x: 158,
    y: 310,
    domain: 'abiogenesis',
  },
  {
    id: 'luca',
    label: 'LUCA',
    scientificName: 'Last Universal Common Ancestor',
    rank: 'Common Root',
    ageMa: 3900,
    era: 'archean',
    parentId: 'rna-protocells',
    summary: 'Every living organism—from ocean microbes to garden roses—shares the same DNA code, ATP energy currency, and ribosome machinery inherited from LUCA.',
    innovation: 'Universal genetic code, ATP synthase proton turbine, and protein translation.',
    atmosphereNote: 'Anoxic Archean ocean warmed by a fainter young sun and high greenhouse CO₂.',
    fossilEvidence: '355+ universal protein families conserved across Bacteria and Archaea.',
    x: 248,
    y: 310,
    domain: 'abiogenesis',
  },
  {
    id: 'anoxygenic-photo',
    label: 'Early Phototrophs',
    scientificName: 'Anoxygenic bacteria',
    rank: 'Metabolism',
    ageMa: 3450,
    era: 'archean',
    parentId: 'luca',
    summary: 'Before oxygen existed, ancient bacteria evolved bacteriochlorophyll pigments to harvest infrared and visible light using H₂S or iron instead of water.',
    innovation: 'Light-driven electron transport chains converting photons into chemical energy.',
    atmosphereNote: 'Sunlit shallow seas free of UV-shielding ozone; organisms sheltered beneath mats.',
    fossilEvidence: '3.45 Ga Pilbara stromatolite domes and carbon isotope fractionation signatures.',
    x: 338,
    y: 310,
    domain: 'photosynthesis',
  },
  {
    id: 'cyanobacteria',
    label: 'Cyanobacteria',
    scientificName: 'Oxygenic phototrophs',
    rank: 'Phylum',
    ageMa: 2700,
    era: 'archean',
    parentId: 'anoxygenic-photo',
    summary: 'The breakthrough that remade Earth: linking two photosystems together to split abundant H₂O molecules, harvesting electrons and releasing O₂ as a byproduct.',
    innovation: 'Photosystems I & II coupled for water-splitting oxygenic photosynthesis.',
    atmosphereNote: 'Oxygen begins accumulating locally in coastal mats, oxidizing dissolved iron.',
    fossilEvidence: 'Widespread Proterozoic banded iron formations and 2.7 Ga microbialite reefs.',
    x: 430,
    y: 310,
    domain: 'photosynthesis',
  },
  {
    id: 'archaeplastida',
    label: 'Primary Endosymbiosis',
    scientificName: 'Archaeplastida',
    rank: 'Supergroup',
    ageMa: 1600,
    era: 'proterozoic',
    parentId: 'cyanobacteria',
    summary: 'A eukaryotic cell engulfed a free-living cyanobacterium—and kept it alive rather than digesting it. That symbiote became the very first chloroplast.',
    innovation: 'True plant plastids carrying cyanobacterial chlorophyll inside eukaryotic cells.',
    atmosphereNote: 'Following the Great Oxidation Event, rising O₂ and an ozone layer shield shallow seas.',
    fossilEvidence: 'Bangiomorpha pubescens (1.05 Ga) and older red/green algal biomarkers.',
    x: 526,
    y: 310,
    domain: 'photosynthesis',
  },
  {
    id: 'viridiplantae',
    label: 'Green Algae',
    scientificName: 'Viridiplantae',
    rank: 'Kingdom',
    ageMa: 950,
    era: 'proterozoic',
    parentId: 'archaeplastida',
    summary: 'Ancestral green algae refined chlorophyll a and b, starch storage inside chloroplasts, and rigid cellulose cell walls for freshwater life.',
    innovation: 'Cellulose cell walls and dual chlorophyll a/b harvesting bright sunlit waters.',
    atmosphereNote: 'Neoproterozoic oxygen rises further ahead of the Snowball Earth glaciations.',
    fossilEvidence: 'Proterocladus antiquus (~1.0 Ga) multicellular green seaweed fossils.',
    x: 616,
    y: 310,
    domain: 'photosynthesis',
  },
  {
    id: 'embryophytes',
    label: 'First Land Plants',
    scientificName: 'Embryophyta',
    rank: 'Clade',
    ageMa: 470,
    era: 'paleozoic',
    parentId: 'viridiplantae',
    summary: 'Stepping out of freshwater margins onto bare rock, ancestral land plants partnered with mycorrhizal fungi and grew waxy cuticles to resist drying air.',
    innovation: 'Waxy cuticle, protected multicellular embryos, and root-fungus symbiosis.',
    atmosphereNote: 'High CO₂ (~12× modern) and intensifying soil weathering cool Earth’s climate.',
    fossilEvidence: 'Ordovician cryptospores (470 Ma) resembling modern liverwort and moss spores.',
    x: 706,
    y: 310,
    domain: 'land-plant',
  },
  {
    id: 'bryophytes',
    label: 'Bryophytes',
    scientificName: 'Bryophyta s.l.',
    rank: 'Division',
    ageMa: 450,
    era: 'paleozoic',
    parentId: 'embryophytes',
    summary: 'Non-vascular pioneers—mosses, liverworts, and hornworts—that retained water-dependent swimming sperm and carpeted the earliest damp continents.',
    innovation: 'Desiccation-tolerant tissues anchoring Earth’s very first terrestrial soils.',
    atmosphereNote: 'Expanding moss carpets draw down CO₂, helping trigger Ordovician cooling.',
    fossilEvidence: 'Devonian bryophyte compression fossils such as Pallavicinites.',
    x: 794,
    y: 530,
    domain: 'land-plant',
  },
  {
    id: 'tracheophytes',
    label: 'Vascular Plants',
    scientificName: 'Tracheophyta',
    rank: 'Clade',
    ageMa: 425,
    era: 'paleozoic',
    parentId: 'embryophytes',
    summary: 'Lignin-reinforced xylem tubes allowed water to climb against gravity while phloem transported sugars downward—making upright stems and forests possible.',
    innovation: 'Lignified xylem plumbing, true roots, and branching sporophyte stems.',
    atmosphereNote: 'Deepening root systems accelerate oxygen production toward 25–35% in later eras.',
    fossilEvidence: 'Cooksonia (425 Ma) and exquisite 3D silica-preserved Rhynie Chert plants (407 Ma).',
    x: 794,
    y: 268,
    domain: 'land-plant',
  },
  {
    id: 'monilophytes',
    label: 'Ferns & Allies',
    scientificName: 'Polypodiopsida',
    rank: 'Class',
    ageMa: 360,
    era: 'paleozoic',
    parentId: 'tracheophytes',
    summary: 'Broad frond leaves (megaphylls) maximized light capture across shaded Carboniferous swamp forests while reproducing via wind-borne spores.',
    innovation: 'True megaphyll fronds with branched veins and coiled fiddlehead unfurling.',
    atmosphereNote: 'Peak Paleozoic oxygen (~30–35%) fueled towering fern forests and coal beds.',
    fossilEvidence: 'Archaeopteris and Carboniferous Psaronius tree-fern petrifactions.',
    x: 884,
    y: 468,
    domain: 'land-plant',
  },
  {
    id: 'spermatophytes',
    label: 'Seed Plants',
    scientificName: 'Spermatophyta',
    rank: 'Clade',
    ageMa: 319,
    era: 'paleozoic',
    parentId: 'tracheophytes',
    summary: 'Packaging the embryo inside a tough seed coat with stored food and airborne pollen freed plants from needing liquid water for fertilization.',
    innovation: 'Protective seeds and pollen grains conquering dry upland interiors.',
    atmosphereNote: 'Pangea’s arid continental heartland favored drought-ready seed dispersal.',
    fossilEvidence: 'Elkinsia polymorpha (360 Ma) early seed-fern cupules and Carboniferous seeds.',
    x: 884,
    y: 222,
    domain: 'seed',
  },
  {
    id: 'gymnosperms',
    label: 'Gymnosperms',
    scientificName: 'Gymnospermae',
    rank: 'Clade',
    ageMa: 290,
    era: 'paleozoic',
    parentId: 'spermatophytes',
    summary: 'Naked-seed masters—conifers, ginkgos, and cycads—that built the Earth’s tallest trees and endured Jurassic droughts and dinosaur herbivory.',
    innovation: 'Resinous wood, needle/fan foliage, and woody protective cones.',
    atmosphereNote: 'Warm Mesozoic greenhouse climates supported polar conifer forests.',
    fossilEvidence: 'Permian Walchia conifers and Jurassic Ginkgo yimaensis fossil leaves.',
    x: 974,
    y: 388,
    domain: 'seed',
  },
  {
    id: 'angiosperms',
    label: 'Flowering Plants',
    scientificName: 'Angiospermae',
    rank: 'Clade',
    ageMa: 140,
    era: 'mesozoic',
    parentId: 'spermatophytes',
    summary: 'Flowers turned insects and birds into precision pollination partners, while enclosed ovaries ripened into fruits that broadcast seeds across every continent.',
    innovation: 'Enclosed carpels (fruits), double fertilization, and rapid vessel elements.',
    atmosphereNote: 'High leaf vein density cooled tropical climates and spurred insect coevolution.',
    fossilEvidence: 'Montsechia (130 Ma) and Archaefructus aquatic early flowers (125 Ma).',
    x: 974,
    y: 162,
    domain: 'flowering',
  },
  {
    id: 'monocots',
    label: 'Monocots',
    scientificName: 'Monocotyledonae',
    rank: 'Clade',
    ageMa: 130,
    era: 'mesozoic',
    parentId: 'angiosperms',
    summary: 'A singular seed leaf, parallel leaf veins, and trimerous flowers launched the astonishing radiation of orchids, palms, bamboos, and grain crops.',
    innovation: 'Parallel venation, scattered vascular bundles, and fibrous root mats.',
    atmosphereNote: 'Later Cenozoic cooling expanded vast C4 grasslands powered by monocots.',
    fossilEvidence: 'Early Cretaceous monocot pollen and fossil grass phytoliths (66 Ma).',
    x: 1054,
    y: 266,
    domain: 'flowering',
  },
  {
    id: 'eudicots',
    label: 'Eudicots',
    scientificName: 'Eudicotyledonae',
    rank: 'Clade',
    ageMa: 125,
    era: 'mesozoic',
    parentId: 'angiosperms',
    summary: 'Representing roughly 75% of all flowering plants, eudicots united three-grooved pollen, net-veined leaves, and dazzling petal architectures.',
    innovation: 'Tricolpate pollen and modular floral whorls attracting diverse pollinators.',
    atmosphereNote: 'Explosive Cretaceous radiation reshaped terrestrial food webs.',
    fossilEvidence: 'Tricolpate fossil pollen beds (125 Ma) and Leefructus eudicot stems.',
    x: 1054,
    y: 112,
    domain: 'flowering',
  },
];

/** Detailed Rosaceae branch steps shown in the Rose / Plant lineage stepper (extra taxonomic depth beyond main overview SVG) */
export const EXTENDED_TAXON_STEPS: Record<string, EvolutionNode[]> = {
  rose: [
    {
      id: 'rosids',
      label: 'Rosids',
      scientificName: 'Rosidae',
      rank: 'Super-clade',
      ageMa: 105,
      era: 'mesozoic',
      parentId: 'eudicots',
      summary: 'A powerhouse branch of eudicots comprising over a quarter of flowering species—including oaks, apples, beans, mangoes, and roses.',
      innovation: 'Nitrogen-fixing predisposition and richly diverse woody growth habits.',
      atmosphereNote: 'Mid-Cretaceous hothouse earth carpeted with expanding broad-leaved canopies.',
      fossilEvidence: 'Late Cretaceous rosid wood and floral mesofossils from New Jersey and Europe.',
      x: 1054,
      y: 112,
      domain: 'flowering',
    },
    {
      id: 'rosales',
      label: 'Rosales Order',
      scientificName: 'Rosales',
      rank: 'Order',
      ageMa: 90,
      era: 'mesozoic',
      parentId: 'rosids',
      summary: 'Bringing together roses, figs, elms, and mulberries—characterized by reduced or cup-shaped floral bases (hypanthia) bearing nectar.',
      innovation: 'Cup-like hypanthium structures protecting ovules while advertising nectar.',
      atmosphereNote: 'Coevolving bumblebees and beetles diversify pollination efficiency.',
      fossilEvidence: 'Cretaceous fossil wood and Paleocene floral compressions.',
      x: 1054,
      y: 112,
      domain: 'flowering',
    },
    {
      id: 'rosaceae',
      label: 'Rose Family',
      scientificName: 'Rosaceae',
      rank: 'Family',
      ageMa: 85,
      era: 'mesozoic',
      parentId: 'rosales',
      summary: 'The orchard and garden family: roses, cherries, apples, strawberries, and almonds—famous for five-petaled symmetry and vitamin-rich fruits.',
      innovation: 'Pentamerous blossoms, serrated compound leaves, and fleshy animal-dispersed hips.',
      atmosphereNote: 'Temperate forests expand northward after the K–Pg extinction event.',
      fossilEvidence: 'Eocene fossil leaves and fruits from the Princeton Chert and Florissant beds.',
      x: 1054,
      y: 112,
      domain: 'flowering',
    },
    {
      id: 'rosa',
      label: 'True Roses',
      scientificName: 'Rosa chinensis',
      rank: 'Genus / Species',
      ageMa: 35,
      era: 'cenozoic',
      parentId: 'rosaceae',
      summary: 'Wild five-petaled roses radiated across the Northern Hemisphere with sharp prickles, volatile fragrance chemistry, and repeating-bloom mutants prized in gardens.',
      innovation: 'Terpenoid scent plumes, hooked epidermal prickles, and colorful rose hips.',
      atmosphereNote: 'Modern 21% O₂ atmosphere; temperate seasonal cycles encourage vibrant petal displays.',
      fossilEvidence: 'Florissant Fossil Beds (34 Ma, Colorado) yield unmistakable Rosa petiolules and prickles.',
      x: 1054,
      y: 112,
      domain: 'flowering',
    },
  ],
};

export const PLANTS: PlantSpecies[] = [
  {
    id: 'rose',
    commonName: 'Heritage Rose',
    scientificName: 'Rosa chinensis',
    family: 'Rosaceae',
    order: 'Rosales',
    cladeGroup: 'flowering',
    cladeLabel: 'Eudicot · Rosid',
    originAgeMa: 35,
    lineageNodeIds: [
      'hydrothermal-vents',
      'rna-protocells',
      'luca',
      'anoxygenic-photo',
      'cyanobacteria',
      'archaeplastida',
      'viridiplantae',
      'embryophytes',
      'tracheophytes',
      'spermatophytes',
      'angiosperms',
      'eudicots',
      'rosids',
      'rosales',
      'rosaceae',
      'rosa',
    ],
    parentNodeId: 'eudicots',
    habitat: 'Temperate gardens, sunny woodland edges, Asian river valleys',
    keyAdaptation: 'Fragrant pentamerous flowers, defensive prickles, fleshy rose hips',
    originStory: 'Every crimson petal of a garden rose runs on sunlight-splitting chemistry invented by ocean cyanobacteria 2.7 billion years ago. After engulfing that bacterium to form chloroplasts, its ancestors climbed onto rock (470 Ma), built lignified stems (425 Ma), invented seeds (319 Ma), and burst into insect-pollinated flowers (140 Ma) before radiating into true Rosa species ~35 million years ago.',
    primordialLink: 'Its chlorophyll porphyrin ring shares a core architecture forged inside ancient Archean oceans.',
    imageUrl: specimenRoseImg,
    glyph: 'rose',
    treeY: 56,
  },
  {
    id: 'oak',
    commonName: 'English Oak',
    scientificName: 'Quercus robur',
    family: 'Fagaceae',
    order: 'Fagales',
    cladeGroup: 'flowering',
    cladeLabel: 'Eudicot · Rosid',
    originAgeMa: 56,
    lineageNodeIds: [
      'hydrothermal-vents',
      'rna-protocells',
      'luca',
      'anoxygenic-photo',
      'cyanobacteria',
      'archaeplastida',
      'viridiplantae',
      'embryophytes',
      'tracheophytes',
      'spermatophytes',
      'angiosperms',
      'eudicots',
    ],
    parentNodeId: 'eudicots',
    habitat: 'Northern temperate deciduous forests',
    keyAdaptation: 'Wind-pollinated catkins, tannin-rich heartwood, mast-fruiting acorns',
    originStory: 'Oaks share their rosid ancestry with roses, diverging during the Cretaceous before hardening into keystone forest monarchs bearing nutrient-dense acorns that sustain entire ecosystems.',
    primordialLink: 'Pairs Devonian mycorrhizal fungal partnerships with deep taproots tapping ancient mineral cycles.',
    imageUrl: specimenOakImg,
    glyph: 'oak',
    treeY: 84,
  },
  {
    id: 'mango',
    commonName: 'Mango',
    scientificName: 'Mangifera indica',
    family: 'Anacardiaceae',
    order: 'Sapindales',
    cladeGroup: 'flowering',
    cladeLabel: 'Eudicot · Rosid',
    originAgeMa: 60,
    lineageNodeIds: [
      'hydrothermal-vents',
      'rna-protocells',
      'luca',
      'anoxygenic-photo',
      'cyanobacteria',
      'archaeplastida',
      'viridiplantae',
      'embryophytes',
      'tracheophytes',
      'spermatophytes',
      'angiosperms',
      'eudicots',
    ],
    parentNodeId: 'eudicots',
    habitat: 'Tropical monsoon lowlands & evergreen foothills',
    keyAdaptation: 'Large aromatic drupe fruit attracting primate and avian seed dispersers',
    originStory: 'Rooted in the same Cretaceous rosid burst as the rose, mango evolved sweeping evergreen canopies and sugar-loaded fruits whose volatile esters lure tropical dispersers far from the parent trunk.',
    primordialLink: 'Stores solar carbohydrates synthesized by Calvin-cycle enzymes inherited from early bacteria.',
    imageUrl: specimenMangoImg,
    glyph: 'mango',
    treeY: 112,
  },
  {
    id: 'lotus',
    commonName: 'Sacred Lotus',
    scientificName: 'Nelumbo nucifera',
    family: 'Nelumbonaceae',
    order: 'Proteales',
    cladeGroup: 'flowering',
    cladeLabel: 'Early Eudicot',
    originAgeMa: 115,
    lineageNodeIds: [
      'hydrothermal-vents',
      'rna-protocells',
      'luca',
      'anoxygenic-photo',
      'cyanobacteria',
      'archaeplastida',
      'viridiplantae',
      'embryophytes',
      'tracheophytes',
      'spermatophytes',
      'angiosperms',
      'eudicots',
    ],
    parentNodeId: 'eudicots',
    habitat: 'Warm freshwater ponds, deltas, and slow riverbeds',
    keyAdaptation: 'Super-hydrophobic self-cleaning wax leaves & floral thermoregulation',
    originStory: 'A living monument of the early eudicot branch, sacred lotus returned its lineage to freshwater—warming its blooms to ~30°C to entice beetle pollinators and keeping its seeds viable for over a thousand years.',
    primordialLink: 'Its nanoscale wax crystals refine the ancient waterproof cuticle invented when plants first left water.',
    imageUrl: specimenLotusImg,
    glyph: 'lotus',
    treeY: 140,
  },
  {
    id: 'sunflower',
    commonName: 'Sunflower',
    scientificName: 'Helianthus annuus',
    family: 'Asteraceae',
    order: 'Asterales',
    cladeGroup: 'flowering',
    cladeLabel: 'Eudicot · Asterid',
    originAgeMa: 45,
    lineageNodeIds: [
      'hydrothermal-vents',
      'rna-protocells',
      'luca',
      'anoxygenic-photo',
      'cyanobacteria',
      'archaeplastida',
      'viridiplantae',
      'embryophytes',
      'tracheophytes',
      'spermatophytes',
      'angiosperms',
      'eudicots',
    ],
    parentNodeId: 'eudicots',
    habitat: 'Open prairies, grasslands, and sunlit plains',
    keyAdaptation: 'Composite head of hundreds of florets tracking the sun in Fibonacci spirals',
    originStory: 'What looks like one flower is actually a cooperative metropolis of tiny florets arranged for maximum pollination efficiency, guided by circadian genes tracing deep into eukaryotic time.',
    primordialLink: 'Heliotropic stem bending relies on auxin transport systems originating in early green algae.',
    imageUrl: specimenSunflowerImg,
    glyph: 'sunflower',
    treeY: 168,
  },
  {
    id: 'tea',
    commonName: 'Tea Plant',
    scientificName: 'Camellia sinensis',
    family: 'Theaceae',
    order: 'Ericales',
    cladeGroup: 'flowering',
    cladeLabel: 'Eudicot · Asterid',
    originAgeMa: 50,
    lineageNodeIds: [
      'hydrothermal-vents',
      'rna-protocells',
      'luca',
      'anoxygenic-photo',
      'cyanobacteria',
      'archaeplastida',
      'viridiplantae',
      'embryophytes',
      'tracheophytes',
      'spermatophytes',
      'angiosperms',
      'eudicots',
    ],
    parentNodeId: 'eudicots',
    habitat: 'Misty highland monsoon forests of East & South Asia',
    keyAdaptation: 'Caffeine and polyphenol chemistry deterring herbivorous insects',
    originStory: 'High in misty cloud forests, Camellia evolved potent alkaloid defenses—later cherished worldwide as tea—built atop cellular stress pathways inherited from early land plants.',
    primordialLink: 'Polyphenol antioxidants evolved originally to shield photosynthetic tissues from harsh UV light.',
    imageUrl: specimenTeaImg,
    glyph: 'tea',
    treeY: 196,
  },
  {
    id: 'cactus',
    commonName: 'Prickly Pear',
    scientificName: 'Opuntia ficus-indica',
    family: 'Cactaceae',
    order: 'Caryophyllales',
    cladeGroup: 'flowering',
    cladeLabel: 'Eudicot · Caryophyllid',
    originAgeMa: 35,
    lineageNodeIds: [
      'hydrothermal-vents',
      'rna-protocells',
      'luca',
      'anoxygenic-photo',
      'cyanobacteria',
      'archaeplastida',
      'viridiplantae',
      'embryophytes',
      'tracheophytes',
      'spermatophytes',
      'angiosperms',
      'eudicots',
    ],
    parentNodeId: 'eudicots',
    habitat: 'Arid deserts, rocky plateaus, and coastal scrub',
    keyAdaptation: 'Nighttime CAM photosynthesis, succulent stems, leaves transformed into spines',
    originStory: 'Cacti pushed the plant body plan to its desert extreme: opening pores only after sunset to trap carbon without losing precious water, turning stems green to photosynthesize directly.',
    primordialLink: 'Rewires the same RuBisCO enzyme first forged when Earth’s skies were thick with CO₂.',
    imageUrl: specimenCactusImg,
    glyph: 'cactus',
    treeY: 224,
  },
  {
    id: 'flytrap',
    commonName: 'Venus Flytrap',
    scientificName: 'Dionaea muscipula',
    family: 'Droseraceae',
    order: 'Caryophyllales',
    cladeGroup: 'flowering',
    cladeLabel: 'Eudicot · Caryophyllid',
    originAgeMa: 25,
    lineageNodeIds: [
      'hydrothermal-vents',
      'rna-protocells',
      'luca',
      'anoxygenic-photo',
      'cyanobacteria',
      'archaeplastida',
      'viridiplantae',
      'embryophytes',
      'tracheophytes',
      'spermatophytes',
      'angiosperms',
      'eudicots',
    ],
    parentNodeId: 'eudicots',
    habitat: 'Nutrient-poor acidic coastal bogs of the Carolinas',
    keyAdaptation: 'Electrical snap-trap leaves triggered by two rapid mechanical touches',
    originStory: 'Stranded in nitrogen-starved soils, ancestors of the flytrap repurposed defensive jasmonate signaling and electrical ion channels into the fastest carnivorous trap in the botanical world.',
    primordialLink: 'Uses calcium-ion action potentials built from membrane proteins predating animals and plants.',
    imageUrl: specimenFlytrapImg,
    glyph: 'flytrap',
    treeY: 252,
  },
  {
    id: 'orchid',
    commonName: 'Moth Orchid',
    scientificName: 'Phalaenopsis aphrodite',
    family: 'Orchidaceae',
    order: 'Asparagales',
    cladeGroup: 'flowering',
    cladeLabel: 'Monocot',
    originAgeMa: 83,
    lineageNodeIds: [
      'hydrothermal-vents',
      'rna-protocells',
      'luca',
      'anoxygenic-photo',
      'cyanobacteria',
      'archaeplastida',
      'viridiplantae',
      'embryophytes',
      'tracheophytes',
      'spermatophytes',
      'angiosperms',
      'monocots',
    ],
    parentNodeId: 'monocots',
    habitat: 'Humid tropical rainforest canopies (epiphytic)',
    keyAdaptation: 'Velamen-coated aerial roots & ultra-specialized insect-mimicking petals',
    originStory: 'One of the largest flowering families on Earth, orchids depend on microscopic fungal partners to germinate dust-fine seeds—echoing the exact fungus-plant pact that colonized land 470 million years ago.',
    primordialLink: 'Obligate orchid mycorrhizae preserve the oldest terrestrial symbiosis in plant history.',
    imageUrl: specimenOrchidImg,
    glyph: 'orchid',
    treeY: 280,
  },
  {
    id: 'bamboo',
    commonName: 'Giant Bamboo',
    scientificName: 'Phyllostachys edulis',
    family: 'Poaceae',
    order: 'Poales',
    cladeGroup: 'flowering',
    cladeLabel: 'Monocot · Grass',
    originAgeMa: 45,
    lineageNodeIds: [
      'hydrothermal-vents',
      'rna-protocells',
      'luca',
      'anoxygenic-photo',
      'cyanobacteria',
      'archaeplastida',
      'viridiplantae',
      'embryophytes',
      'tracheophytes',
      'spermatophytes',
      'angiosperms',
      'monocots',
    ],
    parentNodeId: 'monocots',
    habitat: 'Warm temperate & subtropical mountain slopes',
    keyAdaptation: 'Hollow silica-stiffened culms growing up to a meter per day',
    originStory: 'Technically a giant grass, bamboo abandoned solid wood to rocket upward via intercalary meristems, forming interlocking underground rhizome networks that resist storm winds.',
    primordialLink: 'Parallel vascular bundles solve the same gravity challenge vascular plants faced 425 Ma.',
    imageUrl: specimenBambooImg,
    glyph: 'bamboo',
    treeY: 308,
  },
  {
    id: 'rice',
    commonName: 'Asian Rice',
    scientificName: 'Oryza sativa',
    family: 'Poaceae',
    order: 'Poales',
    cladeGroup: 'flowering',
    cladeLabel: 'Monocot · Grass',
    originAgeMa: 65,
    lineageNodeIds: [
      'hydrothermal-vents',
      'rna-protocells',
      'luca',
      'anoxygenic-photo',
      'cyanobacteria',
      'archaeplastida',
      'viridiplantae',
      'embryophytes',
      'tracheophytes',
      'spermatophytes',
      'angiosperms',
      'monocots',
    ],
    parentNodeId: 'monocots',
    habitat: 'Flooded river plains and seasonal wetlands',
    keyAdaptation: 'Hollow aerenchyma channels funneling oxygen from leaves down to submerged roots',
    originStory: 'Born at the dawn of the Cenozoic, grasses like rice learned to thrive in waterlogged mud by piping oxygen downward—eventually feeding more than half of human civilization.',
    primordialLink: 'Converts sunlight and CO₂ into grain starch using the ancient cyanobacterial plastid factory.',
    imageUrl: specimenRiceImg,
    glyph: 'rice',
    treeY: 336,
  },
  {
    id: 'waterlily',
    commonName: 'White Water Lily',
    scientificName: 'Nymphaea alba',
    family: 'Nymphaeaceae',
    order: 'Nymphaeales',
    cladeGroup: 'flowering',
    cladeLabel: 'Basal Angiosperm',
    originAgeMa: 130,
    lineageNodeIds: [
      'hydrothermal-vents',
      'rna-protocells',
      'luca',
      'anoxygenic-photo',
      'cyanobacteria',
      'archaeplastida',
      'viridiplantae',
      'embryophytes',
      'tracheophytes',
      'spermatophytes',
      'angiosperms',
    ],
    parentNodeId: 'angiosperms',
    habitat: 'Calm lakes, oxbows, and tranquil ponds',
    keyAdaptation: 'Spiral petal transition and floating air-filled leaf pads',
    originStory: 'Diverging near the very root of flowering plants before monocots and eudicots split, water lilies offer a living window into the Cretaceous morning of floral evolution.',
    primordialLink: 'Gradual leaf-to-petal spirals illustrate how ancestral leaves became the first flowers.',
    imageUrl: specimenWaterlilyImg,
    glyph: 'waterlily',
    treeY: 364,
  },
  {
    id: 'ginkgo',
    commonName: 'Ginkgo',
    scientificName: 'Ginkgo biloba',
    family: 'Ginkgoaceae',
    order: 'Ginkgoales',
    cladeGroup: 'gymnosperms',
    cladeLabel: 'Gymnosperm · Relic',
    originAgeMa: 270,
    lineageNodeIds: [
      'hydrothermal-vents',
      'rna-protocells',
      'luca',
      'anoxygenic-photo',
      'cyanobacteria',
      'archaeplastida',
      'viridiplantae',
      'embryophytes',
      'tracheophytes',
      'spermatophytes',
      'gymnosperms',
    ],
    parentNodeId: 'gymnosperms',
    habitat: 'Temperate mountain refugia and urban avenues worldwide',
    keyAdaptation: 'Dichotomous fan leaves, swimming sperm inside pollen, remarkable cellular longevity',
    originStory: 'The sole surviving species of an entire Jurassic lineage. Unchanged in leaf silhouette for over 170 million years, Ginkgo watched dinosaurs come and go, enduring through unmatched resistance to pests and pollution.',
    primordialLink: 'Retains ancient motile sperm—an evolutionary echo of freshwater algal ancestors.',
    imageUrl: specimenGinkgoImg,
    glyph: 'ginkgo',
    treeY: 394,
  },
  {
    id: 'pine',
    commonName: 'Scots Pine',
    scientificName: 'Pinus sylvestris',
    family: 'Pinaceae',
    order: 'Pinales',
    cladeGroup: 'gymnosperms',
    cladeLabel: 'Gymnosperm · Conifer',
    originAgeMa: 225,
    lineageNodeIds: [
      'hydrothermal-vents',
      'rna-protocells',
      'luca',
      'anoxygenic-photo',
      'cyanobacteria',
      'archaeplastida',
      'viridiplantae',
      'embryophytes',
      'tracheophytes',
      'spermatophytes',
      'gymnosperms',
    ],
    parentNodeId: 'gymnosperms',
    habitat: 'Boreal taiga, sandy uplands, and alpine ridges',
    keyAdaptation: 'Antifreeze-rich needle leaves, resin ducts, winged wind-borne seeds',
    originStory: 'Pines traded showy petals for cold-hardy efficiency. Narrow resinous needles shed heavy winter snow while woody cones shield naked seeds until spring winds release them.',
    primordialLink: 'Built upon the Permian seed innovation that broke free of aquatic fertilization.',
    glyph: 'pine',
    treeY: 422,
  },
  {
    id: 'sequoia',
    commonName: 'Coast Redwood',
    scientificName: 'Sequoia sempervirens',
    family: 'Cupressaceae',
    order: 'Pinales',
    cladeGroup: 'gymnosperms',
    cladeLabel: 'Gymnosperm · Conifer',
    originAgeMa: 150,
    lineageNodeIds: [
      'hydrothermal-vents',
      'rna-protocells',
      'luca',
      'anoxygenic-photo',
      'cyanobacteria',
      'archaeplastida',
      'viridiplantae',
      'embryophytes',
      'tracheophytes',
      'spermatophytes',
      'gymnosperms',
    ],
    parentNodeId: 'gymnosperms',
    habitat: 'Fog-drenched Pacific coastal temperate rainforests',
    keyAdaptation: 'Tannin-armored fireproof bark and direct fog absorption through canopy needles',
    originStory: 'Earth’s tallest living organisms lift water more than 115 meters upward without a mechanical pump—using passive evaporation across lignified xylem pipes pioneered 425 million years ago.',
    primordialLink: 'Towering proof of how lignin transformed simple green filaments into sky-reaching architecture.',
    glyph: 'sequoia',
    treeY: 450,
  },
  {
    id: 'cycad',
    commonName: 'Sago Cycad',
    scientificName: 'Cycas revoluta',
    family: 'Cycadaceae',
    order: 'Cycadales',
    cladeGroup: 'gymnosperms',
    cladeLabel: 'Gymnosperm · Cycad',
    originAgeMa: 280,
    lineageNodeIds: [
      'hydrothermal-vents',
      'rna-protocells',
      'luca',
      'anoxygenic-photo',
      'cyanobacteria',
      'archaeplastida',
      'viridiplantae',
      'embryophytes',
      'tracheophytes',
      'spermatophytes',
      'gymnosperms',
    ],
    parentNodeId: 'gymnosperms',
    habitat: 'Rocky coastal cliffs and subtropical islands',
    keyAdaptation: 'Coralloid roots housing live nitrogen-fixing cyanobacteria',
    originStory: 'Not a palm at all, cycads are Permian survivors that still cultivate live cyanobacterial colonies inside upward-growing coral-like roots—directly trading sugars for atmospheric nitrogen.',
    primordialLink: 'A living double link: chloroplasts inside cells and free cyanobacteria in its roots.',
    glyph: 'cycad',
    treeY: 478,
  },
  {
    id: 'fern',
    commonName: 'Boston Fern',
    scientificName: 'Nephrolepis exaltata',
    family: 'Nephrolepidaceae',
    order: 'Polypodiales',
    cladeGroup: 'spore-bearing',
    cladeLabel: 'Vascular Spore Plant',
    originAgeMa: 360,
    lineageNodeIds: [
      'hydrothermal-vents',
      'rna-protocells',
      'luca',
      'anoxygenic-photo',
      'cyanobacteria',
      'archaeplastida',
      'viridiplantae',
      'embryophytes',
      'tracheophytes',
      'monilophytes',
    ],
    parentNodeId: 'monilophytes',
    habitat: 'Humid shaded forest understories and mossy ravines',
    keyAdaptation: 'Feathered megaphyll fronds and spring-loaded spore catapults (sporangia)',
    originStory: 'Ferns conquered the planet long before the first flower ever opened. Without seeds or fruit, their delicate fronds uncoil from prehistoric fiddleheads and cast microscopic spores on forest breezes.',
    primordialLink: 'Free-living gametophyte heart-shaped flakes still require rain droplets for swimming sperm.',
    imageUrl: specimenFernImg,
    glyph: 'fern',
    treeY: 512,
  },
  {
    id: 'moss',
    commonName: 'Haircap Moss',
    scientificName: 'Polytrichum commune',
    family: 'Polytrichaceae',
    order: 'Polytrichales',
    cladeGroup: 'spore-bearing',
    cladeLabel: 'Bryophyte · Pioneer',
    originAgeMa: 450,
    lineageNodeIds: [
      'hydrothermal-vents',
      'rna-protocells',
      'luca',
      'anoxygenic-photo',
      'cyanobacteria',
      'archaeplastida',
      'viridiplantae',
      'embryophytes',
      'bryophytes',
    ],
    parentNodeId: 'bryophytes',
    habitat: 'Damp peat bogs, cool boulders, and temperate woodland floors',
    keyAdaptation: 'Extreme desiccation survival and water-wicking leafy cushions',
    originStory: 'Closely mirroring Earth’s first brave land colonizers, mosses lack true roots and wood—absorbing mist directly through single-cell-thick leaves and slowly turning bare stone into living soil.',
    primordialLink: 'The closest living portrait of the green threshold between ocean algae and terrestrial forests.',
    imageUrl: specimenMossImg,
    glyph: 'moss',
    treeY: 548,
  },
];

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    id: 'm-oceans',
    ageMa: 4400,
    label: 'First Liquid Oceans',
    era: 'hadean',
    category: 'Chemistry',
    summary: 'Zircon crystals from Western Australia show Earth cooled rapidly enough to hold liquid water oceans.',
    linkedNodeId: 'hydrothermal-vents',
    o2Percent: 0,
  },
  {
    id: 'm-vents',
    ageMa: 4280,
    label: 'Hydrothermal Vent Reactors',
    era: 'hadean',
    category: 'Chemistry',
    summary: 'Warm alkaline chimneys created mineral pores and natural proton gradients driving organic synthesis.',
    linkedNodeId: 'hydrothermal-vents',
    o2Percent: 0,
  },
  {
    id: 'm-luca',
    ageMa: 3900,
    label: 'LUCA Emerges',
    era: 'archean',
    category: 'Biology',
    summary: 'The universal cellular ancestor establishes DNA, RNA, ribosomes, and ATP energy exchange.',
    linkedNodeId: 'luca',
    o2Percent: 0,
  },
  {
    id: 'm-cyano',
    ageMa: 2700,
    label: 'Oxygenic Cyanobacteria',
    era: 'archean',
    category: 'Biology',
    summary: 'Photosystems I & II link together to split water, releasing free oxygen into the ancient ocean.',
    linkedNodeId: 'cyanobacteria',
    o2Percent: 0.02,
  },
  {
    id: 'm-goe',
    ageMa: 2400,
    label: 'Great Oxidation Event',
    era: 'proterozoic',
    category: 'Atmosphere',
    summary: 'Free O₂ floods the atmosphere, rusting global iron deposits and building Earth’s protective ozone layer.',
    linkedNodeId: 'cyanobacteria',
    o2Percent: 2.0,
  },
  {
    id: 'm-endo',
    ageMa: 1600,
    label: 'First Chloroplast',
    era: 'proterozoic',
    category: 'Botany',
    summary: 'A host eukaryote retains a captured cyanobacterium, giving rise to Archaeplastida—the plant lineage.',
    linkedNodeId: 'archaeplastida',
    o2Percent: 4.0,
  },
  {
    id: 'm-land',
    ageMa: 470,
    label: 'Colonization of Land',
    era: 'paleozoic',
    category: 'Botany',
    summary: 'Green algal descendants partner with fungi and grow waxy cuticles to establish the first bryophytes.',
    linkedNodeId: 'embryophytes',
    o2Percent: 18,
  },
  {
    id: 'm-vascular',
    ageMa: 425,
    label: 'Lignin & Vascular Stems',
    era: 'paleozoic',
    category: 'Botany',
    summary: 'Xylem water tubes allow stems to grow skyward, paving the way for roots, ferns, and Earth’s first forests.',
    linkedNodeId: 'tracheophytes',
    o2Percent: 22,
  },
  {
    id: 'm-seeds',
    ageMa: 319,
    label: 'First Seed Plants',
    era: 'paleozoic',
    category: 'Botany',
    summary: 'Protective seeds and pollen grains free gymnosperms to spread across dry continental interiors.',
    linkedNodeId: 'spermatophytes',
    o2Percent: 31,
  },
  {
    id: 'm-flowers',
    ageMa: 140,
    label: 'Floral Revolution',
    era: 'mesozoic',
    category: 'Botany',
    summary: 'Angiosperms introduce flowers, fruits, and insect partnerships that overtake global ecosystems.',
    linkedNodeId: 'angiosperms',
    o2Percent: 24,
  },
  {
    id: 'm-eudicots',
    ageMa: 125,
    label: 'Eudicot Diversification',
    era: 'mesozoic',
    category: 'Botany',
    summary: 'Lineages leading to roses, lotus, oaks, mangoes, and sunflowers branch rapidly across Cretaceous continents.',
    linkedNodeId: 'eudicots',
    o2Percent: 23,
  },
  {
    id: 'm-rosa',
    ageMa: 35,
    label: 'True Roses Radiate',
    era: 'cenozoic',
    category: 'Botany',
    summary: 'Fossil prickles and leaves in Colorado confirm Rosa blossoming across cool Northern Hemisphere meadows.',
    linkedNodeId: 'eudicots',
    o2Percent: 21,
  },
];

export const SOUP_PRESETS: SoupPreset[] = [
  {
    id: 'hadean',
    name: 'Hadean Ocean',
    ageLabel: '4.4 Ga',
    temperature: 92,
    energy: 78,
    minerals: 50,
    ph: 5.8,
    headline: 'Volcanic lightning & hot acidic seas',
    reaction: 'CH₄ + NH₃ + H₂O + UV/Lightning → HCN + HCHO',
    explanation: 'Ultraviolet rays and storm discharges slice simple volcanic gases into reactive aldehydes and hydrogen cyanide—the raw feedstock for amino acids.',
  },
  {
    id: 'vent',
    name: 'Alkaline Vent',
    ageLabel: '4.28 Ga',
    temperature: 74,
    energy: 24,
    minerals: 95,
    ph: 9.6,
    headline: 'Proton gradients across iron-sulfide chimneys',
    reaction: 'H₂ + CO₂ → HCOO⁻ + CH₃COS⁻ (via FeS catalysts)',
    explanation: 'Warm, alkaline vent fluid meets cooler acidic seawater across porous mineral walls, mirroring the natural proton-motive battery used by living cells today.',
  },
  {
    id: 'miller',
    name: 'Miller-Urey Spark',
    ageLabel: '4.1 Ga',
    temperature: 68,
    energy: 92,
    minerals: 36,
    ph: 7.4,
    headline: 'Amino acid rain accumulates in tidal pools',
    reaction: 'R-CHO + NH₃ + HCN → R-CH(NH₂)COOH (Strecker)',
    explanation: 'Sustained spark energy generates glycine, alanine, and organic precursors that concentrate as shallow coastal ponds warm and evaporate.',
  },
  {
    id: 'rna',
    name: 'RNA World',
    ageLabel: '4.0 Ga',
    temperature: 54,
    energy: 46,
    minerals: 78,
    ph: 7.6,
    headline: 'Ribozymes fold and catalyze self-replication',
    reaction: 'n(NMP) + clay/mineral template → Catalytic RNA',
    explanation: 'Moderate temperatures preserve fragile nucleotide backbones while iron/magnesium ions stabilize folded RNA strands capable of both storing and executing chemistry.',
  },
  {
    id: 'protocells',
    name: 'First Protocells',
    ageLabel: '3.9 Ga',
    temperature: 44,
    energy: 35,
    minerals: 68,
    ph: 8.1,
    headline: 'Lipid membranes capture early pigment molecules',
    reaction: 'Fatty acids + RNA → Self-assembled bilayer vesicle',
    explanation: 'Amphiphilic lipids naturally curl into hollow spheres inside warm, slightly alkaline mineral water—sheltering metabolic polymers and laying the stage for LUCA and later photosynthesis.',
  },
];

export function formatDeepTime(ageMa: number): string {
  if (ageMa >= 1000) {
    return `${(ageMa / 1000).toFixed(ageMa % 100 === 0 ? 1 : 2)} Ga`;
  }
  return `${ageMa.toLocaleString()} Ma`;
}

export function getFullNodeMap(): Record<string, EvolutionNode> {
  const map: Record<string, EvolutionNode> = {};
  for (const node of EVOLUTION_NODES) {
    map[node.id] = node;
  }
  for (const list of Object.values(EXTENDED_TAXON_STEPS)) {
    for (const node of list) {
      map[node.id] = node;
    }
  }
  return map;
}

export function getLineageNodesForPlant(plant: PlantSpecies): EvolutionNode[] {
  const map = getFullNodeMap();
  return plant.lineageNodeIds
    .map((id) => map[id])
    .filter((node): node is EvolutionNode => Boolean(node));
}

export function findLastCommonAncestor(
  plantA: PlantSpecies,
  plantB: PlantSpecies
): EvolutionNode | null {
  const map = getFullNodeMap();
  const setB = new Set(plantB.lineageNodeIds);
  let lastMatch: EvolutionNode | null = null;
  for (const id of plantA.lineageNodeIds) {
    if (setB.has(id) && map[id]) {
      lastMatch = map[id];
    }
  }
  return lastMatch;
}
