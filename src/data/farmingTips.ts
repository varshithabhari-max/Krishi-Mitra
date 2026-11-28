import { FarmingTip, TipCategory } from '../types';

export const TIP_CATEGORIES: TipCategory[] = [
  'Seed Selection',
  'Soil Preparation',
  'Fertilizer Management',
  'Irrigation',
  'Pest Control',
  'Harvesting',
  'Organic Farming',
];

export const FARMING_TIPS: FarmingTip[] = [
  {
    id: 'tip-seed-1',
    category: 'Seed Selection',
    title: 'Use Certified Seeds & Do a Simple Germination Test Before Sowing',
    seasonNote: 'All Seasons · Pre-Sowing',
    guidance:
      'Healthy germination determines uniform plant population. Always buy truthful-label or certified seeds from authorized dealers or Raitha Samparka Kendras / Krishi Kendras, and verify the batch validity date.',
    actionSteps: [
      'Count 100 seeds and place them between moist paper towels or a clean wet gunny cloth for 4–5 days.',
      'If fewer than 80 seeds sprout, increase the seed rate slightly or replace the seed lot.',
      'Treat seeds with recommended bio-agents like Trichoderma viride (4–10 g/kg seed) before sowing to guard against soil-borne damping-off.',
    ],
    cautionNote: 'Keep the seed purchase bill safely in case of crop insurance or germination disputes.',
  },
  {
    id: 'tip-soil-1',
    category: 'Soil Preparation',
    title: 'Deep Summer Ploughing & Soil Testing Every Two Years',
    seasonNote: 'Pre-Kharif · Summer',
    guidance:
      'Ploughing the field during hot summer months exposes hidden soil pupae, weed seeds, and fungal spores to sunlight while opening the topsoil to capture early pre-monsoon showers.',
    actionSteps: [
      'Collect soil samples in a clean bucket from 6–8 spots across your field (15 cm depth in a V-shape) after harvest.',
      'Submit the composite sample to your nearest Soil Testing Lab or KVK to get a free Soil Health Card.',
      'Incorporate well-decomposed Farmyard Manure (FYM) or compost 2–3 weeks before final harrowing.',
    ],
    cautionNote: 'Avoid ploughing when soil is overly wet, as heavy machinery compacts clay and black cotton soils.',
  },
  {
    id: 'tip-fert-1',
    category: 'Fertilizer Management',
    title: 'Apply Nitrogen in Split Doses Instead of One Heavy Basal Application',
    seasonNote: 'Vegetative & Tillering Stages',
    guidance:
      'Crops cannot absorb a full season of nitrogen at sowing time. Applying urea all at once leads to leaching, volatilization loss, and soft leafy growth that attracts sucking pests.',
    actionSteps: [
      'Apply full Phosphorus (P) and Potassium (K) along with 1/3 to 1/2 of Nitrogen as basal dose at sowing.',
      'Top-dress the remaining Nitrogen in 1–2 splits during active vegetative growth and panicle/flowering initiation.',
      'Use neem-coated urea and apply onto moist soil, ideally in the late afternoon.',
    ],
    cautionNote: 'Never broadcast urea just before heavy predicted rain or into standing deep water.',
  },
  {
    id: 'tip-irr-1',
    category: 'Irrigation',
    title: 'Protect Critical Moisture Stages & Adopt Alternate Furrow or Drip Irrigation',
    seasonNote: 'Flowering & Grain Filling',
    guidance:
      'Water stress during flowering, pod formation, or grain filling reduces yield far more than slight dry spells during early vegetative stages.',
    actionSteps: [
      'Irrigate early morning or late evening to cut evaporation loss in hot weather.',
      'Check moisture 10–15 cm below the surface by squeezing a handful of soil—if it forms a firm ball, irrigation can wait.',
      'Use organic crop residue mulching between rows in vegetables and orchards to keep roots cool and moist.',
    ],
    cautionNote: 'Avoid waterlogging around sensitive crops like pulses, chilli, and tomato, which triggers root rot.',
  },
  {
    id: 'tip-pest-1',
    category: 'Pest Control',
    title: 'Follow Integrated Pest Management (IPM): Monitor First, Spray Last',
    seasonNote: 'Active Crop Growth',
    guidance:
      'Beneficial insects like ladybird beetles, spiders, and lacewings naturally eat many field pests. Unnecessary broad-spectrum sprays kill friendly insects and trigger pest resurgence.',
    actionSteps: [
      'Install 4–5 yellow/blue sticky traps per acre for whiteflies/thrips and pheromone traps for fruit borers.',
      'Walk the field diagonally twice a week and inspect the underside of leaves.',
      'Start with neem oil (Azadirachtin 1500 ppm) or mechanical removal of infested leaves before escalating to targeted sprays.',
    ],
    cautionNote: 'Consult your local Agricultural Officer or KVK before mixing pesticides or spraying near harvest.',
  },
  {
    id: 'tip-harv-1',
    category: 'Harvesting',
    title: 'Harvest at Physiological Maturity & Dry Grains Properly Before Storage',
    seasonNote: 'Harvest & Post-Harvest',
    guidance:
      'Harvesting too early yields shriveled grains; waiting too long causes shattering and bird/rain losses. Excess grain moisture during storage causes fungal spoilage and aflatoxins.',
    actionSteps: [
      'For paddy and pulses, harvest when 80–85% of panicles or pods turn straw-colored and dry.',
      'Sun-dry harvested grain on clean tarpaulin sheets—not bare roadside soil—until grain moisture drops around 10–12%.',
      'Clean storage sacks/bins thoroughly and keep bags on wooden pallets away from damp walls.',
    ],
    cautionNote: 'Check the 5-day weather forecast before harvesting so cut crops are not caught in sudden rain.',
  },
  {
    id: 'tip-org-1',
    category: 'Organic Farming',
    title: 'Build Living Soil with Enriched Compost, Green Manuring & Bio-fertilizers',
    seasonNote: 'Year-Round Soil Care',
    guidance:
      'Organic carbon acts like a sponge for both water and nutrients. Combining green manure crops with bio-fertilizers steadily improves soil structure and lowers chemical input costs.',
    actionSteps: [
      'Grow green manure crops like Sunhemp (Dhaincha) or Cowpea and plough them into the soil 40–45 days after sowing before flowering.',
      'Enrich farm compost with rock phosphate or beneficial microbes like PSB and Azospirillum.',
      'Always keep compost pits shaded and slightly moist, never waterlogged.',
    ],
    cautionNote: 'Raw, undecomposed cow dung can burn young roots and introduce weeds—always compost fully for 60–90 days.',
  },
];
