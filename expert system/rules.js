/**
 * IPSMA Expert System — Rule Base (R1–R56)
 * Course: STINK2124 Expert System & Knowledge Engineering (UUM Group A1)
 *
 * Rules are declarative knowledge objects. The inference engine evaluates
 * antecedents against Working Memory and asserts consequents (forward chaining).
 *
 * Rule types:
 *   - "fact"        : if WM facts match → assert new WM facts (R1–R36, R40–R41)
 *   - "plant"       : evaluated once per plant candidate (R37–R39, R43–R55)
 *   - "aggregate"   : list-level operations (R42, R56)
 */

const RULES = Object.freeze([
  // =====================================================================
  // ENVIRONMENT RULES R1–R17
  // =====================================================================

  // R1: light = direct → light_condition = bright
  {
    id: "R1",
    type: "fact",
    description: "Direct sunlight maps to bright light condition",
    when: { light: "direct" },
    assert: { light_condition: "bright" }
  },
  // R2: light = indirect → light_condition = medium
  {
    id: "R2",
    type: "fact",
    description: "Indirect light maps to medium light condition",
    when: { light: "indirect" },
    assert: { light_condition: "medium" }
  },
  // R3: light = low → light_condition = low
  {
    id: "R3",
    type: "fact",
    description: "Low light maps to low light condition",
    when: { light: "low" },
    assert: { light_condition: "low" }
  },

  // R4: humidity < 40% → humidity_condition = dry
  {
    id: "R4",
    type: "fact",
    description: "Humidity below 40% is dry",
    when: { humidity: "lt40" },
    assert: { humidity_condition: "dry" }
  },
  // R5: humidity 40%–60% → humidity_condition = moderate
  {
    id: "R5",
    type: "fact",
    description: "Humidity 40%–60% is moderate",
    when: { humidity: "40to60" },
    assert: { humidity_condition: "moderate" }
  },
  // R6: humidity > 60% → humidity_condition = humid
  {
    id: "R6",
    type: "fact",
    description: "Humidity above 60% is humid",
    when: { humidity: "gt60" },
    assert: { humidity_condition: "humid" }
  },

  // R7: temperature < 20°C → required_temperature_tolerance = cool_tolerant
  {
    id: "R7",
    type: "fact",
    description: "Cool rooms need cool-tolerant plants",
    when: { temperature: "lt20" },
    assert: { required_temperature_tolerance: "cool_tolerant" }
  },
  // R8: temperature 20–27°C → required_temperature_tolerance = any
  {
    id: "R8",
    type: "fact",
    description: "Comfortable temperature accepts any plant tolerance",
    when: { temperature: "20to27" },
    assert: { required_temperature_tolerance: "any" }
  },
  // R9: temperature > 27°C → required_temperature_tolerance = heat_tolerant
  {
    id: "R9",
    type: "fact",
    description: "Warm rooms need heat-tolerant plants",
    when: { temperature: "gt27" },
    assert: { required_temperature_tolerance: "heat_tolerant" }
  },

  // R10: poor drainage → max_plant_water_need = low
  {
    id: "R10",
    type: "fact",
    description: "Poor drainage limits plants to low water need",
    when: { drainage: "poor" },
    assert: { max_plant_water_need: "low" }
  },
  // R11: good drainage → max_plant_water_need = any
  {
    id: "R11",
    type: "fact",
    description: "Good drainage allows any water need",
    when: { drainage: "good" },
    assert: { max_plant_water_need: "any" }
  },

  // R12: light_condition = bright → allowed_light_demand = any
  {
    id: "R12",
    type: "fact",
    description: "Bright light allows any plant light demand",
    when: { light_condition: "bright" },
    assert: { allowed_light_demand: "any" }
  },
  // R13: light_condition = medium → allowed_light_demand = medium_or_lower
  {
    id: "R13",
    type: "fact",
    description: "Medium light allows medium-or-lower light demand",
    when: { light_condition: "medium" },
    assert: { allowed_light_demand: "medium_or_lower" }
  },
  // R14: light_condition = low → allowed_light_demand = low
  {
    id: "R14",
    type: "fact",
    description: "Low light allows only low light demand plants",
    when: { light_condition: "low" },
    assert: { allowed_light_demand: "low" }
  },

  // R15: humidity_condition = dry → allowed_humidity_preference = low
  {
    id: "R15",
    type: "fact",
    description: "Dry air allows only low-humidity preference plants",
    when: { humidity_condition: "dry" },
    assert: { allowed_humidity_preference: "low" }
  },
  // R16: humidity_condition = moderate → allowed_humidity_preference = low_or_medium
  {
    id: "R16",
    type: "fact",
    description: "Moderate humidity allows low or medium preference",
    when: { humidity_condition: "moderate" },
    assert: { allowed_humidity_preference: "low_or_medium" }
  },
  // R17: humidity_condition = humid → allowed_humidity_preference = any
  {
    id: "R17",
    type: "fact",
    description: "Humid air allows any humidity preference",
    when: { humidity_condition: "humid" },
    assert: { allowed_humidity_preference: "any" }
  },

  // =====================================================================
  // USER CARE CAPABILITY RULES R18–R28
  // =====================================================================

  // R18: care time < 30 min → available_care_level = low
  {
    id: "R18",
    type: "fact",
    description: "Less than 30 minutes weekly care → low care level",
    when: { care_time: "lt30" },
    assert: { available_care_level: "low" }
  },
  // R19: care time 30–60 min → available_care_level = medium
  {
    id: "R19",
    type: "fact",
    description: "30–60 minutes weekly care → medium care level",
    when: { care_time: "30to60" },
    assert: { available_care_level: "medium" }
  },
  // R20: care time > 60 min → available_care_level = high
  {
    id: "R20",
    type: "fact",
    description: "More than 60 minutes weekly care → high care level",
    when: { care_time: "gt60" },
    assert: { available_care_level: "high" }
  },

  // R21–R23: experience mapping (input already uses same tokens; still asserted for clarity)
  {
    id: "R21",
    type: "fact",
    description: "Experience novice → experience_level = novice",
    when: { experience: "novice" },
    assert: { experience_level: "novice" }
  },
  {
    id: "R22",
    type: "fact",
    description: "Experience intermediate → experience_level = intermediate",
    when: { experience: "intermediate" },
    assert: { experience_level: "intermediate" }
  },
  {
    id: "R23",
    type: "fact",
    description: "Experience expert → experience_level = expert",
    when: { experience: "expert" },
    assert: { experience_level: "expert" }
  },

  // R24: care_level = low → max_plant_difficulty = easy
  {
    id: "R24",
    type: "fact",
    description: "Low care level restricts difficulty to easy",
    when: { available_care_level: "low" },
    assert: { max_plant_difficulty: "easy" }
  },
  // R25: care_level = medium AND experience = novice → max_plant_difficulty = easy
  {
    id: "R25",
    type: "fact",
    description: "Medium care + novice → easy plants only",
    when: { available_care_level: "medium", experience_level: "novice" },
    assert: { max_plant_difficulty: "easy" }
  },
  // R26: care_level = medium AND (intermediate OR expert) → max_plant_difficulty = moderate
  {
    id: "R26",
    type: "fact",
    description: "Medium care + intermediate/expert → up to moderate",
    whenAny: [
      { available_care_level: "medium", experience_level: "intermediate" },
      { available_care_level: "medium", experience_level: "expert" }
    ],
    assert: { max_plant_difficulty: "moderate" }
  },
  // R27: care_level = high AND (novice OR intermediate) → max_plant_difficulty = moderate
  {
    id: "R27",
    type: "fact",
    description: "High care + novice/intermediate → up to moderate",
    whenAny: [
      { available_care_level: "high", experience_level: "novice" },
      { available_care_level: "high", experience_level: "intermediate" }
    ],
    assert: { max_plant_difficulty: "moderate" }
  },
  // R28: care_level = high AND experience = expert → max_plant_difficulty = any_difficulty
  {
    id: "R28",
    type: "fact",
    description: "High care + expert → any difficulty",
    when: { available_care_level: "high", experience_level: "expert" },
    assert: { max_plant_difficulty: "any_difficulty" }
  },

  // =====================================================================
  // SAFETY & BUDGET RULES R29–R36
  // =====================================================================

  // R29: pets = yes → required_toxicity_level = non_toxic
  {
    id: "R29",
    type: "fact",
    description: "Pets present → require non-toxic plants",
    when: { pets: "yes" },
    assert: { required_toxicity_level: "non_toxic" }
  },
  // R30: pets = no → required_toxicity_level = any
  {
    id: "R30",
    type: "fact",
    description: "No pets → any toxicity level allowed",
    when: { pets: "no" },
    assert: { required_toxicity_level: "any" }
  },

  // R31: allergy = yes → required_allergen_level = low_allergen
  {
    id: "R31",
    type: "fact",
    description: "Allergy concern → require low-allergen plants",
    when: { allergy: "yes" },
    assert: { required_allergen_level: "low_allergen" }
  },
  // R32: allergy = no → required_allergen_level = any
  {
    id: "R32",
    type: "fact",
    description: "No allergy concern → any allergen level",
    when: { allergy: "no" },
    assert: { required_allergen_level: "any" }
  },

  // R33–R36: budget → max_plant_price
  {
    id: "R33",
    type: "fact",
    description: "Budget < RM30 → max price 30",
    when: { budget: "lt30" },
    assert: { max_plant_price: 30 }
  },
  {
    id: "R34",
    type: "fact",
    description: "Budget RM30–80 → max price 80",
    when: { budget: "30to80" },
    assert: { max_plant_price: 80 }
  },
  {
    id: "R35",
    type: "fact",
    description: "Budget RM81–150 → max price 150",
    when: { budget: "81to150" },
    assert: { max_plant_price: 150 }
  },
  {
    id: "R36",
    type: "fact",
    description: "Budget > RM150 → no price limit",
    when: { budget: "gt150" },
    assert: { max_plant_price: "no_limit" }
  },

  // =====================================================================
  // PLANT MATCHING RULES R37–R39
  // =====================================================================

  // R37: environment compatibility for a plant
  {
    id: "R37",
    type: "plant",
    description:
      "Light, humidity, temperature and water need match environment constraints",
    check: "environment_compatible",
    assertList: "environment_compatible"
  },
  // R38: user compatibility for a plant
  {
    id: "R38",
    type: "plant",
    description:
      "Difficulty, toxicity, allergen and price match user constraints",
    check: "user_compatible",
    assertList: "user_compatible"
  },
  // R39: recommended if both environment and user compatible
  {
    id: "R39",
    type: "plant",
    description: "Environment compatible AND user compatible → recommend plant",
    check: "recommended_plant",
    assertList: "recommended_plants"
  },

  // =====================================================================
  // SORTING RULES R40–R42
  // =====================================================================

  // R40: novice → sort by lowest difficulty, then lowest price
  {
    id: "R40",
    type: "fact",
    description: "Novice users: sort by difficulty then price",
    when: { experience_level: "novice" },
    assert: { sort_criteria: "difficulty_then_price" }
  },
  // R41: intermediate or expert → sort by light match then price
  {
    id: "R41",
    type: "fact",
    description: "Intermediate/expert: sort by light match then price",
    whenAny: [
      { experience_level: "intermediate" },
      { experience_level: "expert" }
    ],
    assert: { sort_criteria: "light_match_then_price" }
  },
  // R42: apply sort criteria to recommended plant list
  {
    id: "R42",
    type: "aggregate",
    description: "Sort the recommended plant list by active criteria",
    action: "sort_recommendations"
  },

  // =====================================================================
  // CARE GUIDE RULES R43–R56
  // =====================================================================

  // R43: watering_frequency = low → every 2–3 weeks
  {
    id: "R43",
    type: "plant_care",
    description: "Low watering frequency care tip",
    whenPlant: { watering_frequency: "low" },
    careField: "watering",
    careValue: "Water once every 2–3 weeks. Allow the soil to dry fully between waterings."
  },
  // R44: watering_frequency = moderate → once per week
  {
    id: "R44",
    type: "plant_care",
    description: "Moderate watering frequency care tip",
    whenPlant: { watering_frequency: "moderate" },
    careField: "watering",
    careValue: "Water about once per week. Keep the soil lightly moist, not soggy."
  },
  // R45: watering_frequency = high → 2–3 times per week
  {
    id: "R45",
    type: "plant_care",
    description: "High watering frequency care tip",
    whenPlant: { watering_frequency: "high" },
    careField: "watering",
    careValue: "Water 2–3 times per week. Do not let the soil stay bone-dry for long."
  },

  // R46: poor drainage → reduce frequency, use airy soil
  {
    id: "R46",
    type: "plant_care",
    description: "Poor drainage watering adjustment",
    whenWm: { drainage: "poor" },
    careField: "watering_adjustment",
    careValue:
      "Reduce watering frequency and use a well-aerated, free-draining soil mix to avoid root rot."
  },
  // R47: good drainage → follow standard frequency
  {
    id: "R47",
    type: "plant_care",
    description: "Good drainage watering adjustment",
    whenWm: { drainage: "good" },
    careField: "watering_adjustment",
    careValue: "Follow the standard watering frequency for this plant."
  },

  // R48: plant light demand matches environment light → keep in place, rotate weekly
  {
    id: "R48",
    type: "plant_care",
    description: "Matched light advice",
    whenLightRelation: "equal",
    careField: "light",
    careValue:
      "Light demand matches the room. Keep the plant in place and rotate the pot weekly for even growth."
  },
  // R49: plant light demand < environment light → shade / move away from window
  {
    id: "R49",
    type: "plant_care",
    description: "Plant needs less light than available",
    whenLightRelation: "plant_less_than_env",
    careField: "light",
    careValue:
      "Available light is stronger than the plant needs. Use a sheer curtain or place the pot farther from the window."
  },

  // R50: humid environment → ventilate, avoid misting
  {
    id: "R50",
    type: "plant_care",
    description: "Humid-room humidity advice",
    whenWm: { humidity_condition: "humid" },
    careField: "humidity",
    careValue:
      "The room is humid. Improve ventilation and avoid extra misting to prevent fungal issues."
  },
  // R51: moderate humidity AND plant prefers medium humidity → group plants / pebble tray
  {
    id: "R51",
    type: "plant_care",
    description: "Boost humidity for medium-preference plants",
    whenWm: { humidity_condition: "moderate" },
    whenPlant: { humidity_preference: "medium" },
    careField: "humidity",
    careValue:
      "Group plants together or place the pot on a pebble tray with water to gently raise local humidity."
  },
  // R52: plant prefers low humidity AND environment is not humid → no extra humidifying
  {
    id: "R52",
    type: "plant_care",
    description: "Low-humidity plants need no extra humidity",
    whenWmNot: { humidity_condition: "humid" },
    whenPlant: { humidity_preference: "low" },
    careField: "humidity",
    careValue: "No extra humidification is needed for this low-humidity plant."
  },

  // R53: humid → check fungus gnats / mealybugs, avoid waterlogged soil
  {
    id: "R53",
    type: "plant_care",
    description: "Pest advice for humid rooms",
    whenWm: { humidity_condition: "humid" },
    careField: "pest",
    careValue:
      "Watch for fungus gnats and mealybugs. Avoid waterlogged soil and remove debris promptly."
  },
  // R54: moderate humidity → check aphids / scale every two weeks
  {
    id: "R54",
    type: "plant_care",
    description: "Pest advice for moderate humidity",
    whenWm: { humidity_condition: "moderate" },
    careField: "pest",
    careValue: "Inspect every two weeks for aphids and scale insects on leaves and stems."
  },
  // R55: dry → check spider mites, wipe leaves regularly
  {
    id: "R55",
    type: "plant_care",
    description: "Pest advice for dry rooms",
    whenWm: { humidity_condition: "dry" },
    careField: "pest",
    careValue:
      "Check for spider mites. Wipe leaves regularly with a damp cloth to keep dust and mites down."
  },

  // R56: aggregate watering, light, humidity and pest tips into final care guide
  {
    id: "R56",
    type: "aggregate",
    description: "Compile final maintenance guide for each recommended plant",
    action: "compile_care_guides"
  }
]);
