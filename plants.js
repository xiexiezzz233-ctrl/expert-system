/**
 * IPSMA Expert System — Plant Knowledge Base
 * Course: STINK2124 Expert System & Knowledge Engineering (UUM Group A1)
 *
 * 15 indoor plants with attributes that align to the IPSMA rule enumerations.
 * Attribute values are consumed by matching rules R37–R39 and care rules R43–R56.
 */

const PLANTS = Object.freeze([
  // ========== Original 5 ==========
  Object.freeze({
    id: "snake_plant",
    name: "Snake Plant",
    // commonName: "虎尾兰",
    scientific_name: "Sansevieria trifasciata",
    description:
      "A hardy upright plant with stiff, sword-shaped leaves. Excellent for beginners and low-light rooms.",
    light_demand: "low",
    humidity_preference: "low",
    temp_tolerance: "any",
    water_need: "low",
    watering_frequency: "low",
    toxicity: "non_toxic",
    difficulty: "easy",
    allergen_level: "low_allergen",
    price: 25
  }),

  Object.freeze({
    id: "pothos",
    name: "Pothos",
    // commonName: "绿萝",
    scientific_name: "Epipremnum aureum",
    description:
      "A trailing vine with heart-shaped leaves. Fast-growing and forgiving, but toxic if chewed by pets.",
    light_demand: "medium_or_lower",
    humidity_preference: "low_or_medium",
    temp_tolerance: "any",
    water_need: "moderate",
    watering_frequency: "moderate",
    toxicity: "toxic",
    difficulty: "easy",
    allergen_level: "low_allergen",
    price: 20
  }),

  Object.freeze({
    id: "zz_plant",
    name: "ZZ Plant",
    // commonName: "金钱树",
    scientific_name: "Zamioculcas zamiifolia",
    description:
      "Glossy, drought-tolerant foliage plant that thrives on neglect and low light. Toxic to pets.",
    light_demand: "low",
    humidity_preference: "low",
    temp_tolerance: "any",
    water_need: "low",
    watering_frequency: "low",
    toxicity: "toxic",
    difficulty: "easy",
    allergen_level: "low_allergen",
    price: 35
  }),

  Object.freeze({
    id: "peace_lily",
    name: "Peace Lily",
    // commonName: "和平百合",
    scientific_name: "Spathiphyllum wallisii",
    description:
      "Elegant white blooms and lush leaves. Prefers medium light and steadier humidity. Toxic to pets.",
    light_demand: "medium_or_lower",
    humidity_preference: "medium",
    temp_tolerance: "any",
    water_need: "moderate",
    watering_frequency: "moderate",
    toxicity: "toxic",
    difficulty: "moderate",
    allergen_level: "low_allergen",
    price: 45
  }),

  Object.freeze({
    id: "spider_plant",
    name: "Spider Plant",
    // commonName: "吊兰",
    scientific_name: "Chlorophytum comosum",
    description:
      "Arching leaves with baby plantlets. Pet-safe, adaptable, and suitable for hanging pots.",
    light_demand: "medium_or_lower",
    humidity_preference: "low_or_medium",
    temp_tolerance: "any",
    water_need: "moderate",
    watering_frequency: "moderate",
    toxicity: "non_toxic",
    difficulty: "easy",
    allergen_level: "low_allergen",
    price: 28
  }),

  // ========== Added 10 ==========
  Object.freeze({
    id: "areca_palm",
    name: "Areca Palm",
    // commonName: "散尾葵",
    scientific_name: "Dypsis lutescens",
    description:
      "Feathery fronds that soften bright-to-medium rooms. Pet-safe, but needs steadier moisture and humidity.",
    light_demand: "medium_or_lower",
    humidity_preference: "medium",
    temp_tolerance: "any",
    water_need: "moderate",
    watering_frequency: "moderate",
    toxicity: "non_toxic",
    difficulty: "moderate",
    allergen_level: "low_allergen",
    price: 65
  }),

  Object.freeze({
    id: "boston_fern",
    name: "Boston Fern",
    // commonName: "波士顿蕨",
    scientific_name: "Nephrolepis exaltata",
    description:
      "A classic cascading fern that loves cool air and consistent moisture. Pet-safe with higher care needs.",
    light_demand: "medium_or_lower",
    humidity_preference: "any",
    temp_tolerance: "cool_tolerant",
    water_need: "high",
    watering_frequency: "high",
    toxicity: "non_toxic",
    difficulty: "moderate",
    allergen_level: "low_allergen",
    price: 45
  }),

  Object.freeze({
    id: "rubber_plant",
    name: "Rubber Plant",
    // commonName: "橡皮树",
    scientific_name: "Ficus elastica",
    description:
      "Bold glossy leaves and an easy growth habit. Toxic to pets; thrives in medium indoor light.",
    light_demand: "medium_or_lower",
    humidity_preference: "low_or_medium",
    temp_tolerance: "any",
    water_need: "moderate",
    watering_frequency: "moderate",
    toxicity: "toxic",
    difficulty: "easy",
    allergen_level: "low_allergen",
    price: 55
  }),

  Object.freeze({
    id: "monstera_deliciosa",
    name: "Monstera Deliciosa",
    // commonName: "龟背竹",
    scientific_name: "Monstera deliciosa",
    description:
      "Iconic split leaves for statement spaces. Needs moderate care and is toxic if ingested by pets.",
    light_demand: "medium_or_lower",
    humidity_preference: "low_or_medium",
    temp_tolerance: "any",
    water_need: "moderate",
    watering_frequency: "moderate",
    toxicity: "toxic",
    difficulty: "moderate",
    allergen_level: "low_allergen",
    price: 120
  }),

  Object.freeze({
    id: "english_ivy",
    name: "English Ivy",
    // commonName: "常春藤",
    scientific_name: "Hedera helix",
    description:
      "Trailing or climbing vine suited to cooler rooms. Toxic to pets and may bother allergy-sensitive users.",
    light_demand: "medium_or_lower",
    humidity_preference: "medium",
    temp_tolerance: "cool_tolerant",
    water_need: "moderate",
    watering_frequency: "moderate",
    toxicity: "toxic",
    difficulty: "moderate",
    allergen_level: "medium",
    price: 35
  }),

  Object.freeze({
    id: "aloe_vera",
    name: "Aloe Vera",
    // commonName: "芦荟",
    scientific_name: "Aloe vera",
    description:
      "Succulent with gel-filled leaves. Heat-tolerant and low-water, but toxic to pets.",
    light_demand: "any",
    humidity_preference: "low",
    temp_tolerance: "heat_tolerant",
    water_need: "low",
    watering_frequency: "low",
    toxicity: "toxic",
    difficulty: "easy",
    allergen_level: "low_allergen",
    price: 28
  }),

  Object.freeze({
    id: "money_tree_pachira",
    name: "Money Tree (Pachira)",
    // commonName: "发财树",
    scientific_name: "Pachira aquatica",
    description:
      "Braided-trunk houseplant with hand-shaped leaves. Easy care, low water need, toxic to pets.",
    light_demand: "medium_or_lower",
    humidity_preference: "low_or_medium",
    temp_tolerance: "any",
    water_need: "low",
    watering_frequency: "low",
    toxicity: "toxic",
    difficulty: "easy",
    allergen_level: "low_allergen",
    price: 75
  }),

  Object.freeze({
    id: "lucky_bamboo",
    name: "Lucky Bamboo",
    // commonName: "富贵竹",
    scientific_name: "Dracaena sanderiana",
    description:
      "Upright stems often grown in water or soil. Low-light tolerant and easy, but toxic to pets.",
    light_demand: "low",
    humidity_preference: "low_or_medium",
    temp_tolerance: "any",
    water_need: "moderate",
    watering_frequency: "moderate",
    toxicity: "toxic",
    difficulty: "easy",
    allergen_level: "low_allergen",
    price: 22
  }),

  Object.freeze({
    id: "fiddle_leaf_fig",
    name: "Fiddle Leaf Fig",
    // commonName: "琴叶榕",
    scientific_name: "Ficus lyrata",
    description:
      "Large violin-shaped leaves for experienced growers. Demanding care and toxic to pets.",
    light_demand: "any",
    humidity_preference: "low_or_medium",
    temp_tolerance: "any",
    water_need: "moderate",
    watering_frequency: "moderate",
    toxicity: "toxic",
    difficulty: "hard",
    allergen_level: "low_allergen",
    price: 180
  }),

  Object.freeze({
    id: "nerve_plant",
    name: "Nerve Plant",
    // commonName: "网纹草",
    scientific_name: "Fittonia albivenis",
    description:
      "Colorful veined foliage that likes warmth and frequent watering. Pet-safe but advanced care.",
    light_demand: "medium_or_lower",
    humidity_preference: "any",
    temp_tolerance: "heat_tolerant",
    water_need: "high",
    watering_frequency: "high",
    toxicity: "non_toxic",
    difficulty: "hard",
    allergen_level: "low_allergen",
    price: 32
  })
]);

/** Look up a plant object by id. */
function getPlantById(plantId) {
  return PLANTS.find(function (p) {
    return p.id === plantId;
  }) || null;
}
