export interface EnginePreset {
  id: string;
  label: string;
  summary: string;
  mountainHeight: number; // meters: 500 - 6500
  monsoonStrength: number; // %: 10 - 100
  oceanCurrentHeat: number; // index 10 - 100
  straitOpenness: number; // %: 0 - 100
  deltaSiltFlow: number; // %: 10 - 100
}

export const ENGINE_PRESETS: EnginePreset[] = [
  {
    id: 'balanced',
    label: 'Balanced Planetary Loop',
    summary:
      'Moderate mountain uplift catches ocean moisture, feeding fertile alluvial deltas while open sea straits keep global grain and energy moving.',
    mountainHeight: 3600,
    monsoonStrength: 74,
    oceanCurrentHeat: 68,
    straitOpenness: 92,
    deltaSiltFlow: 76,
  },
  {
    id: 'rain-shadow',
    label: 'Extreme Rain Shadow',
    summary:
      'High tectonic uplift strips moisture on the windward slope. Windward valleys flood while the leeward interior turns into an arid basin.',
    mountainHeight: 6100,
    monsoonStrength: 62,
    oceanCurrentHeat: 60,
    straitOpenness: 85,
    deltaSiltFlow: 42,
  },
  {
    id: 'strait-closure',
    label: 'Chokepoint Lockup',
    summary:
      'Rivers and crops remain healthy, yet closing a single 30-kilometer sea strait doubles maritime freight costs and cuts fertilizer shipments.',
    mountainHeight: 3200,
    monsoonStrength: 72,
    oceanCurrentHeat: 68,
    straitOpenness: 12,
    deltaSiltFlow: 74,
  },
  {
    id: 'monsoon-collapse',
    label: 'Weakened Monsoon',
    summary:
      'Cooler ocean surface gradients stall seasonal wind reversal. Snowpack shrinks, river deltas salt up, and technology cannot conjure rain.',
    mountainHeight: 3500,
    monsoonStrength: 22,
    oceanCurrentHeat: 30,
    straitOpenness: 88,
    deltaSiltFlow: 28,
  },
];

export interface SurvivalTerrain {
  id: string;
  biome: string;
  elevation: string;
  coordinates: string;
  techIllusion: string;
  techFailurePoint: string;
  geographicReality: string;
  survivalRule: string;
  question: string;
  options: {
    id: string;
    label: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export const SURVIVAL_TERRAINS: SurvivalTerrain[] = [
  {
    id: 'arid-basin',
    biome: 'Arid Alluvial Basin',
    elevation: '420 m',
    coordinates: '29.4° N · 31.1° E',
    techIllusion: 'GPS routing & bottled water logistics',
    techFailurePoint:
      'Without cell towers or chilled freight trucks, flat desert highways offer zero shade, zero surface water, and lethal daytime heat.',
    geographicReality:
      'Water collects predictably where mountain runoff meets valley gravel fans (alluvial fans) and along dry riverbeds (wadis) where subsurface moisture lingers near deep-rooted vegetation.',
    survivalRule:
      'Follow converging drainage lines downhill toward canyon mouths rather than walking straight across open plains.',
    question: 'Power and GPS are offline in an arid valley. Where do you search first for reliable subsurface water?',
    options: [
      {
        id: 'ridge',
        label: 'Along the highest exposed windward ridge',
        isCorrect: false,
        explanation: 'Ridges shed rainwater rapidly through gravity and face maximum wind evaporation.',
      },
      {
        id: 'fan',
        label: 'At the outer bend of a dry canyon mouth where green brush clusters',
        isCorrect: true,
        explanation:
          'Correct. Canyon mouths drop heavy runoff into porous alluvial gravel, trapping cool groundwater shallow enough for phreatophyte roots.',
      },
      {
        id: 'saltpan',
        label: 'Center of a bright white flat playa lakebed',
        isCorrect: false,
        explanation: 'Playa basins concentrate dissolved salts; standing water there is often briny and undrinkable.',
      },
    ],
  },
  {
    id: 'mountain-shadow',
    biome: 'Alpine Rain-Shadow Divide',
    elevation: '2,850 m',
    coordinates: '32.2° N · 77.6° E',
    techIllusion: 'Weather app forecasts & insulated synthetic gear',
    techFailurePoint:
      'Regional weather models smooth over micro-valleys; a sunny morning forecast misses rapid orographic cloud condensation 600 meters higher.',
    geographicReality:
      'Prevailing winds forced upward by steep slopes cool adiabatically (~6.5 °C per 1,000 m), dumping rain and snow on the windward face while leaving the leeward valley dry.',
    survivalRule:
      'Camp on leeward mid-slopes out of katabatic cold-air drainage sinks, never on riverbanks or exposed cols.',
    question: 'Nightfall approaches in a high mountain pass. Why should you avoid pitching shelter right at the flat valley floor?',
    options: [
      {
        id: 'cold-sink',
        label: 'Dense cold night air slides down slopes and pools at the valley bottom',
        isCorrect: true,
        explanation:
          'Correct. Katabatic drainage makes valley floors dramatically colder than mid-slope benches and exposes camps to flash meltwater surges.',
      },
      {
        id: 'oxygen',
        label: 'Oxygen pressure drops lower at the valley floor than on the ridge',
        isCorrect: false,
        explanation: 'Air pressure is actually higher at lower elevation; the danger on the floor is cold-air pooling and flood channels.',
      },
      {
        id: 'wind',
        label: 'Prevailing jet streams always accelerate fastest on flat valley bottoms',
        isCorrect: false,
        explanation: 'Wind speeds peak over exposed ridges and narrow saddles, whereas cold dense air settles into calm valley bowls.',
      },
    ],
  },
  {
    id: 'coastal-delta',
    biome: 'Tidal River Delta',
    elevation: '4 m',
    coordinates: '22.3° N · 90.4° E',
    techIllusion: 'Satellite navigation & concrete seawalls',
    techFailurePoint:
      'Digital maps rarely update shifting sandbars after a single monsoon surge, and rigid walls starve marshes of the silt that keeps land above rising tides.',
    geographicReality:
      'Deltas are living balances between river sediment deposition and tidal erosion. Elevated natural levees along main river channels stay driest and carry fertile soil.',
    survivalRule:
      'Read water turbidity and vegetation zonation: freshwater reeds signal drinkable upstream lens water; mangroves mark brackish tidal reach.',
    question: 'In a vast coastal delta after storm flooding, which zone naturally stands highest above brackish water?',
    options: [
      {
        id: 'backswamp',
        label: 'The flat mud basins far behind the river channel',
        isCorrect: false,
        explanation: 'Backswamps sit lowest and trap stagnant brackish floodwater longest.',
      },
      {
        id: 'levee',
        label: 'Natural raised silt banks immediately bordering the main river channel',
        isCorrect: true,
        explanation:
          'Correct. When rivers overflow, coarse heavy silt drops first right next to the bank, building elevated natural levees used for villages and crops.',
      },
      {
        id: 'mudflat',
        label: 'Outer tidal mudflats facing the open bay',
        isCorrect: false,
        explanation: 'Outer mudflats absorb daily tidal surges and saltwater intrusion.',
      },
    ],
  },
  {
    id: 'boreal-taiga',
    biome: 'Subarctic Boreal Shield',
    elevation: '310 m',
    coordinates: '61.5° N · 98.2° W',
    techIllusion: 'Thermal lithium batteries & mechanized trails',
    techFailurePoint:
      'Lithium cells lose half their output in deep subzero cold, and snowdrifts erase road markers within hours.',
    geographicReality:
      'Glacial scour carved thousands of interconnected lakes over impermeable granite shield rock. South-facing slopes receive oblique winter sun, while spruce boughs shed snow and wind.',
    survivalRule:
      'Travel frozen river corridors only where current stays slow, shelter inside dense evergreen timberlines, and orient by moss-free sunlit ridges.',
    question: 'Why do boreal rivers remain navigable travel corridors in deep winter yet pose hidden danger at river bends?',
    options: [
      {
        id: 'current-ice',
        label: 'Faster outer-bend currents erode ice from underneath, leaving thin crust',
        isCorrect: true,
        explanation:
          'Correct. Even at -30 °C, swift current on the outside of a meander or over narrows scours ice thin beneath an unbroken layer of snow.',
      },
      {
        id: 'saltwater',
        label: 'Boreal rivers carry ocean saltwater hundreds of miles inland',
        isCorrect: false,
        explanation: 'Inland shield rivers are freshwater; turbulence and thermal springs—not salt—keep bends thin.',
      },
      {
        id: 'geothermal',
        label: 'Granite shields emit uniform volcanic heat along every bend',
        isCorrect: false,
        explanation: 'Ancient craton granite is geologically stable and cold; hydraulic velocity explains thin ice on outer bends.',
      },
    ],
  },
];

export interface HistoryChapter {
  id: string;
  era: string;
  region: string;
  title: string;
  geographicDriver: string;
  humanOutcome: string;
  keyMetric: string;
  detail: string;
  contrastNote: string;
}

export const HISTORY_CHAPTERS: HistoryChapter[] = [
  {
    id: 'nile-vs-mesopotamia',
    era: '3100 BCE – 1000 BCE',
    region: 'Nile Valley & Mesopotamia',
    title: 'Why Predictable Floods Built Pharaohs While Erratic Rivers Built Walled Cities',
    geographicDriver: 'Annual monsoon-driven Nile pulse vs. snowmelt flash floods of the Tigris–Euphrates',
    humanOutcome:
      'Egypt’s Nile rose gently every summer and receded by autumn, leaving black silt across a desert-shielded corridor—encouraging unified central rule for 3,000 years.',
    keyMetric: '1,000 km navigable downstream current vs. prevailing north wind upstream',
    detail:
      'Boats drifted north with the Nile current and sailed south with the Mediterranean trade winds, turning the river into a natural two-way highway. Meanwhile, Mesopotamia’s rivers flooded violently in late spring just before harvest, fostering fortified rival city-states and pessimistic flood myths.',
    contrastNote: 'Same latitude band, vastly different river physics—producing opposite political worlds.',
  },
  {
    id: 'monsoon-highway',
    era: '200 BCE – 1500 CE',
    region: 'Indian Ocean Basin',
    title: 'Seasonal Wind Reversals Connected Three Continents Without Steam',
    geographicDriver: 'Differential heating between the Asian landmass and the Indian Ocean',
    humanOutcome:
      'Arabian, East African, Indian, and Malay mariners timed whole economies to the clockwork monsoon: sailing southwest in winter and northeast in summer.',
    keyMetric: '6-month wind reversal cycle across 6,000 km of open sea',
    detail:
      'Because sailors had to wait months in foreign ports for the winds to flip, cosmopolitan trading cities like Calicut, Kilwa, and Malacca emerged—blending languages, navigation mathematics, textiles, and spices centuries before European oceanic voyages.',
    contrastNote: 'Atmospheric pressure differences wrote the shipping schedule of the ancient world.',
  },
  {
    id: 'eurasian-axis',
    era: '8000 BCE – 1400 CE',
    region: 'Eurasia vs. The Americas',
    title: 'East–West Latitude Continuity Accelerated Crops, Livestock, and Ideas',
    geographicDriver: 'Continental orientation along matching climate bands vs. North–South bottlenecks',
    humanOutcome:
      'Wheat, barley, horses, and metallurgy domesticated in one Eurasian zone thrived thousands of kilometers east or west because day length and seasons remained consistent.',
    keyMetric: '11,000 km shared temperate belt from Iberia to Korea',
    detail:
      'In the Americas and Africa, migrating north-to-south meant crossing equatorial jungles, arid belts, and shifting day lengths—forcing crops like maize to adapt genetically over millennia before crossing climatic barriers.',
    contrastNote: 'Continental geometry quietly tilted the speed of technological diffusion.',
  },
  {
    id: 'passes-and-steppe',
    era: '400 BCE – 1700 CE',
    region: 'Eurasian Steppe & Mountain Gates',
    title: 'A Few Narrow Mountain Passes Funneled Empires for Two Millennia',
    geographicDriver: 'Tectonic mountain walls pierced by glacial gaps (Khyber Pass, Dzungarian Gate)',
    humanOutcome:
      'Steppe horse cultures possessed unmatched flatland mobility across 8,000 km of grassland, yet every campaign into settled civilizations funneled through a handful of passes.',
    keyMetric: '53 km Khyber corridor linking Central Asia to the Indus Plain',
    detail:
      'Mountain barriers turned isolated valleys into cultural fortresses while turning narrow gaps into priceless geopolitical hinges—explaining why capitals, forts, and trade tolls clustered repeatedly on the exact same coordinates.',
    contrastNote: 'Topography narrows history down to choke points you can walk across in a day.',
  },
];

export interface ChokepointData {
  id: string;
  name: string;
  region: string;
  minWidthKm: string;
  dailyTransit: string;
  globalShare: string;
  detourPenalty: string;
  connectedSystems: string;
  economicMechanism: string;
  mapX: number;
  mapY: number;
}

export const CHOKEPOINTS: ChokepointData[] = [
  {
    id: 'malacca',
    name: 'Strait of Malacca',
    region: 'Southeast Asia',
    minWidthKm: '2.8 km (Phillips Channel)',
    dailyTransit: '90,000+ vessels / year',
    globalShare: '~30% of global seaborne trade',
    detourPenalty: '+1,200 nautical miles via Sunda/Lombok',
    connectedSystems: 'Connects Indian Ocean energy suppliers to East Asian manufacturing hubs.',
    economicMechanism:
      'Its narrowest navigable lane is less than 3 km wide. Rerouting supertankers through deeper Indonesian straits adds days of fuel burn, tightens global vessel supply, and spikes semiconductor and LNG delivery costs.',
    mapX: 618,
    mapY: 196,
  },
  {
    id: 'hormuz',
    name: 'Strait of Hormuz',
    region: 'Persian Gulf',
    minWidthKm: '39 km (3 km shipping lanes)',
    dailyTransit: '~20 million barrels/day',
    globalShare: '~20% of global petroleum & LNG trade',
    detourPenalty: 'Limited pipeline bypass; sea route has no alternative',
    connectedSystems: 'Links desert hydrocarbon basins directly to Asian and European power grids.',
    economicMechanism:
      'Despite high-tech financial markets, global fertilizer, plastics, and diesel prices still hinge on a single tectonic pinch-point formed where the Arabian Plate collides with Eurasia.',
    mapX: 508,
    mapY: 146,
  },
  {
    id: 'suez',
    name: 'Suez Canal & Bab el-Mandeb',
    region: 'Red Sea Corridor',
    minWidthKm: '205 m canal width',
    dailyTransit: '~60 ships / day',
    globalShare: '~12% of global trade & 30% of containers',
    detourPenalty: '+10 to 14 days around Cape of Good Hope (+6,000 km)',
    connectedSystems: 'Connects Mediterranean European demand with Asian ports.',
    economicMechanism:
      'When a single vessel wedged diagonally across the canal in 2021, roughly $9 billion per day in goods froze—forcing factories across Europe to halt just-in-time assembly lines.',
    mapX: 452,
    mapY: 138,
  },
  {
    id: 'panama',
    name: 'Panama Canal',
    region: 'Central American Isthmus',
    minWidthKm: '33.5 m lock chambers',
    dailyTransit: '~36 ships / day (rain-dependent)',
    globalShare: '~5% of global maritime trade',
    detourPenalty: '+13,000 km around Cape Horn',
    connectedSystems: 'Links Atlantic grain & LNG exports to Pacific markets—powered entirely by rainforest rainfall.',
    economicMechanism:
      'Every ship transit flushes 200 million liters of freshwater from Lake Gatún into the sea. When El Niño dries the watershed, global shipping literally slows down because of local rainfall.',
    mapX: 215,
    mapY: 184,
  },
];

export interface TransportMode {
  mode: string;
  relativeCostPerTonKm: number; // baseline ocean = 1
  costLabel: string;
  note: string;
}

export const TRANSPORT_PHYSICS: TransportMode[] = [
  {
    mode: 'Ocean Container / Bulk Vessel',
    relativeCostPerTonKm: 1,
    costLabel: '1.0× baseline',
    note: 'Buoyancy eliminates vertical support friction; one ship carries up to 24,000 containers.',
  },
  {
    mode: 'Inland Barge (Navigable River)',
    relativeCostPerTonKm: 2.2,
    costLabel: '2.2× baseline',
    note: 'Explains why Rotterdam, Shanghai, New Orleans, and Cairo sit on deep river mouths.',
  },
  {
    mode: 'Freight Rail',
    relativeCostPerTonKm: 6.5,
    costLabel: '6.5× baseline',
    note: 'Efficient over flat plains, yet steep mountain grades exponentially raise locomotive energy.',
  },
  {
    mode: 'Highway Trucking',
    relativeCostPerTonKm: 18,
    costLabel: '18.0× baseline',
    note: 'Flexible for last-mile delivery, but prohibitively expensive for bulk grain, ore, or timber.',
  },
];

export type FactCategory = 'All' | 'Survival' | 'History' | 'Economics' | 'Planetary Loops';

export interface AtlasFact {
  id: string;
  category: Exclude<FactCategory, 'All'>;
  title: string;
  headlineMetric: string;
  summary: string;
  engineMechanism: string;
}

export const ATLAS_FACTS: AtlasFact[] = [
  {
    id: 'sahara-amazon',
    category: 'Planetary Loops',
    title: 'Sahara Desert Dust Fertilizes the Amazon Rainforest',
    headlineMetric: '27.7 million tons of dust / year',
    summary:
      'Trade winds lift mineral dust from Chad’s ancient Bodélé Depression—a dried prehistoric lakebed—and carry it 4,800 km across the Atlantic to replenish Amazonian phosphorus.',
    engineMechanism:
      'Tropical rain constantly leaches phosphorus from Amazon soils. Without a desert an ocean away, the world’s largest rainforest would slowly starve of nutrients.',
  },
  {
    id: 'altitude-population',
    category: 'Survival',
    title: 'Half of Humanity Lives Within 200 km of a Coastline',
    headlineMetric: '90% live in Northern Hemisphere',
    summary:
      'Human settlement hugs low coastal plains, river valleys, and temperate rainfall belts—leaving vast interiors, mountain spines, and high latitudes sparsely inhabited.',
    engineMechanism:
      'Low elevations concentrate oxygen density, mild maritime temperatures, deep alluvial soils, and effortless water transport.',
  },
  {
    id: 'bangladesh-silt',
    category: 'Survival',
    title: 'Himalayan Erosion Feeds Over 170 Million People Downstream',
    headlineMetric: '1 billion tons of sediment / year',
    summary:
      'Monsoon rains wash mineral-rich rock flour off the rising Himalayas down the Ganges and Brahmaputra, renewing Bangladesh’s farmland every single flood season.',
    engineMechanism:
      'Plate tectonics uplifts the mountain range while atmospheric rivers quarry it—creating the planet’s most productive agricultural delta.',
  },
  {
    id: 'mercator-distortion',
    category: 'Planetary Loops',
    title: 'Africa Could Fit the USA, China, India, and Most of Europe Inside It',
    headlineMetric: '30.37 million km² true area',
    summary:
      'Standard 16th-century Mercator web maps preserve compass angles for sailing by stretching polar landmasses—making Greenland look as large as Africa when Africa is 14× larger.',
    engineMechanism:
      'Projecting a 3D sphere onto a 2D cylinder distorts scale exponentially toward the poles, warping how generations mentally weigh continents.',
  },
  {
    id: 'panama-rainwater',
    category: 'Economics',
    title: 'Global Supply Chains Run on Panamanian Rainforest Rain',
    headlineMetric: '200M liters per vessel transit',
    summary:
      'Unlike Suez, the Panama Canal lifts massive ships 26 meters above sea level using freshwater locks fed solely by Lake Gatún’s seasonal rain.',
    engineMechanism:
      'When regional droughts drop lake levels by a few feet, container vessels must offload cargo or pay steep rerouting premiums.',
  },
  {
    id: 'antarctica-desert',
    category: 'Planetary Loops',
    title: 'Antarctica Holds 90% of Earth’s Ice Yet Is the World’s Largest Desert',
    headlineMetric: '< 166 mm coastal precipitation / yr',
    summary:
      'Extreme cold strips the air of its capacity to hold water vapor, making the Antarctic plateau drier than the Sahara.',
    engineMechanism:
      'Its frozen dome reflects solar radiation back to space and drives cold, dense bottom water that powers global ocean circulation.',
  },
  {
    id: 'lithium-geology',
    category: 'Economics',
    title: 'Clean Energy Tech Still Depends on Ancient Tectonic Evaporite Basins',
    headlineMetric: '~55% of lithium resources in Andean Salars',
    summary:
      'Electric vehicle batteries and grid storage rely on concentrated lithium brines trapped inside high-altitude Andean salt flats formed by volcanic uplift and closed drainage.',
    engineMechanism:
      'Technology appears weightless on a screen, yet every battery cell traces directly to specific geological accidents millions of years old.',
  },
  {
    id: 'warm-water-ports',
    category: 'History',
    title: 'Why the World’s Largest Country Spent Centuries Searching for Warm-Water Ports',
    headlineMetric: '60%+ of Russian coastline icebound in winter',
    summary:
      'Despite bordering three oceans, most of Russia’s northern shoreline freezes solid for months, while its major rivers flow northward into the Arctic.',
    engineMechanism:
      'Ice-free maritime access dictates year-round trade economics—explaining centuries of geopolitical competition around the Black Sea and Baltic corridors.',
  },
];

export interface ChallengeQuestion {
  id: string;
  pillar: 'Survival' | 'Economics' | 'History' | 'Planetary Engine';
  prompt: string;
  options: {
    id: string;
    label: string;
    isCorrect: boolean;
  }[];
  takeaway: string;
}

export const EARTH_CHALLENGE_QUESTIONS: ChallengeQuestion[] = [
  {
    id: 'q1-shipping',
    pillar: 'Economics',
    prompt: 'Why does moving bulk grain or electronics across an ocean cost ~18× less per ton-kilometer than trucking it over highways?',
    options: [
      {id: 'a', label: 'Water buoyancy carries cargo weight with minimal friction', isCorrect: true},
      {id: 'b', label: 'Ocean tankers travel faster than highway trucks', isCorrect: false},
      {id: 'c', label: 'Marine diesel is tax-free across every inland border', isCorrect: false},
    ],
    takeaway:
      'Physics sets the price: water supports massive tonnage effortlessly, which is why coastal ports and navigable rivers dominate global wealth.',
  },
  {
    id: 'q2-sahara',
    pillar: 'Planetary Engine',
    prompt: 'Which distant ecosystem relies on 27.7 million tons of Sahara Desert mineral dust blowing across the Atlantic every year?',
    options: [
      {id: 'a', label: 'The Rocky Mountain alpine timberline', isCorrect: false},
      {id: 'b', label: 'The Amazon Rainforest soil canopy', isCorrect: true},
      {id: 'c', label: 'The Siberian boreal permafrost', isCorrect: false},
    ],
    takeaway:
      'Heavy tropical rains wash phosphorus out of Amazon soils; wind-carried dust from Chad’s ancient lakebed replenishes it across 4,800 km of ocean.',
  },
  {
    id: 'q3-panama',
    pillar: 'Survival',
    prompt: 'What natural resource actually powers the Panama Canal’s ship-lifting locks between the Atlantic and Pacific oceans?',
    options: [
      {id: 'a', label: 'Seawater pumped directly from Pacific tides', isCorrect: false},
      {id: 'b', label: 'Freshwater rainfall stored in tropical Lake Gatún', isCorrect: true},
      {id: 'c', label: 'Subterranean volcanic steam vents', isCorrect: false},
    ],
    takeaway:
      'Every vessel transit drains 200 million liters of freshwater into the sea. When regional rainforest rainfall drops, global trade slows down.',
  },
  {
    id: 'q4-eurasia',
    pillar: 'History',
    prompt: 'Why did domesticated wheat, horses, and metallurgy spread much faster across Eurasia than across the Americas?',
    options: [
      {id: 'a', label: 'Eurasia stretches East–West along matching daylight and climate bands', isCorrect: true},
      {id: 'b', label: 'Eurasia has zero mountain ranges or deserts', isCorrect: false},
      {id: 'c', label: 'Ancient Eurasian farmers used paved stone highways everywhere', isCorrect: false},
    ],
    takeaway:
      'Plants and animals adapted to one latitude thrive effortlessly thousands of kilometers east or west, whereas North–South movement hits rapid climate shifts.',
  },
  {
    id: 'q5-survival-valley',
    pillar: 'Survival',
    prompt: 'If power and GPS fail in rugged mountain terrain, why is camping on the flat valley floor often colder and riskier than a mid-slope bench?',
    options: [
      {id: 'a', label: 'Dense cold air sinks downhill overnight and pools at the bottom', isCorrect: true},
      {id: 'b', label: 'Jet-stream winds always blow hardest inside sheltered basins', isCorrect: false},
      {id: 'c', label: 'Air pressure drops lower in valleys than on high peaks', isCorrect: false},
    ],
    takeaway:
      'Katabatic drainage channels freezing night air and sudden meltwater surges into valley troughs—a survival rule technology never changes.',
  },
];

