/**
 * IPSMA Expert System — Constants & Enumerations
 * Course: STINK2124 Expert System & Knowledge Engineering (UUM Group A1)
 *
 * All option values used by the UI and inference rules live here so the
 * knowledge base stays consistent and easy to maintain.
 */
const CONSTANTS = Object.freeze({
  // ---- User input: Light level ----
  LIGHT: Object.freeze({
    DIRECT: "direct",       // Direct / bright sunlight
    INDIRECT: "indirect",   // Indirect / filtered light
    LOW: "low"              // Low light
  }),
  // ---- User input: Humidity range ----
  HUMIDITY: Object.freeze({
    LOW: "lt40",            // < 40%
    MODERATE: "40to60",     // 40% – 60%
    HIGH: "gt60"            // > 60%
  }),
  // ---- User input: Temperature range ----
  TEMPERATURE: Object.freeze({
    COOL: "lt20",           // < 20°C
    COMFORTABLE: "20to27",  // 20 – 27°C
    WARM: "gt27"            // > 27°C
  }),
  // ---- User input: Pot drainage ----
  DRAINAGE: Object.freeze({
    POOR: "poor",
    GOOD: "good"
  }),
  // ---- User input: Weekly care time ----
  CARE_TIME: Object.freeze({
    LT30: "lt30",           // < 30 minutes
    M30TO60: "30to60",      // 30 – 60 minutes
    GT60: "gt60"            // > 60 minutes
  }),
  // ---- User input: Experience ----
  EXPERIENCE: Object.freeze({
    NOVICE: "novice",
    INTERMEDIATE: "intermediate",
    EXPERT: "expert"
  }),
  // ---- User input: Pets / Allergy / Budget ----
  YES_NO: Object.freeze({
    YES: "yes",
    NO: "no"
  }),
  BUDGET: Object.freeze({
    LT30: "lt30",           // < RM30
    RM30_80: "30to80",      // RM30 – RM80
    RM81_150: "81to150",    // RM81 – RM150
    GT150: "gt150"          // > RM150
  }),
  // ---- Derived: Light condition (R1–R3) ----
  LIGHT_CONDITION: Object.freeze({
    BRIGHT: "bright",
    MEDIUM: "medium",
    LOW: "low"
  }),
  // ---- Derived: Humidity condition (R4–R6) ----
  HUMIDITY_CONDITION: Object.freeze({
    DRY: "dry",
    MODERATE: "moderate",
    HUMID: "humid"
  }),
  // ---- Derived / plant: Temperature tolerance ----
  TEMP_TOLERANCE: Object.freeze({
    COOL_TOLERANT: "cool_tolerant",
    ANY: "any",
    HEAT_TOLERANT: "heat_tolerant"
  }),
  // ---- Derived: Max plant water need (R10–R11) ----
  WATER_NEED: Object.freeze({
    LOW: "low",
    MODERATE: "moderate",
    HIGH: "high",
    ANY: "any"
  }),
  // ---- Derived: Allowed light demand (R12–R14) ----
  LIGHT_DEMAND: Object.freeze({
    LOW: "low",
    MEDIUM_OR_LOWER: "medium_or_lower",
    ANY: "any"
  }),
  // ---- Derived: Allowed humidity preference (R15–R17) ----
  HUMIDITY_PREFERENCE: Object.freeze({
    LOW: "low",
    LOW_OR_MEDIUM: "low_or_medium",
    MEDIUM: "medium",
    ANY: "any"
  }),
  // ---- Derived: Care / experience / difficulty ----
  CARE_LEVEL: Object.freeze({
    LOW: "low",
    MEDIUM: "medium",
    HIGH: "high"
  }),
  DIFFICULTY: Object.freeze({
    EASY: "easy",
    MODERATE: "moderate",
    HARD: "hard",
    ANY: "any_difficulty"
  }),
  // ---- Derived: Toxicity / allergen / price ----
  TOXICITY: Object.freeze({
    NON_TOXIC: "non_toxic",
    TOXIC: "toxic",
    ANY: "any"
  }),
  ALLERGEN: Object.freeze({
    LOW: "low_allergen",
    MEDIUM: "medium",
    ANY: "any"
  }),
  PRICE_LIMIT: Object.freeze({
    NO_LIMIT: "no_limit"
  }),
  // ---- Sorting criteria (R40–R41) ----
  SORT_CRITERIA: Object.freeze({
    DIFFICULTY_THEN_PRICE: "difficulty_then_price",
    LIGHT_MATCH_THEN_PRICE: "light_match_then_price"
  }),
  // Numeric ranks used by matching helpers
  WATER_RANK: Object.freeze({ low: 1, moderate: 2, high: 3 }),
  DIFFICULTY_RANK: Object.freeze({ easy: 1, moderate: 2, hard: 3 }),
  LIGHT_RANK: Object.freeze({ low: 1, medium: 2, bright: 3 })
});
/**
 * Questionnaire steps (one question per page).
 * Labels are English for the course prototype UI.
 */
const QUESTIONS = Object.freeze([
  {
    id: "light",
    title: "Room Light Level",
    prompt: "What is the typical light level in the room where the plant will live?",
    whyText: "Light is the most critical factor for plant survival. Different species evolved for different light intensities. Mismatched light will cause weak growth, leaf drop, or death over time.",
    options: [
      { value: CONSTANTS.LIGHT.DIRECT, label: "Direct sunlight" },
      { value: CONSTANTS.LIGHT.INDIRECT, label: "Indirect / filtered light" },
      { value: CONSTANTS.LIGHT.LOW, label: "Low light" }
    ]
  },
  {
    id: "humidity",
    title: "Indoor Humidity",
    prompt: "What is the usual indoor humidity range?",
    whyText: "Humidity affects how fast plants lose water through their leaves. Tropical plants need higher humidity; desert-adapted plants prefer dry air.",
    options: [
      { value: CONSTANTS.HUMIDITY.LOW, label: "Less than 40%" },
      { value: CONSTANTS.HUMIDITY.MODERATE, label: "40% – 60%" },
      { value: CONSTANTS.HUMIDITY.HIGH, label: "Greater than 60%" }
    ]
  },
  {
    id: "temperature",
    title: "Room Temperature",
    prompt: "What is the typical room temperature?",
    whyText: "Indoor plants have specific temperature tolerance ranges. Persistent temperatures outside their range cause stress, leaf damage, or root failure.",
    options: [
      { value: CONSTANTS.TEMPERATURE.COOL, label: "Below 20°C" },
      { value: CONSTANTS.TEMPERATURE.COMFORTABLE, label: "20°C – 27°C" },
      { value: CONSTANTS.TEMPERATURE.WARM, label: "Above 27°C" }
    ]
  },
  {
    id: "drainage",
    title: "Pot Drainage Condition",
    prompt: "Check the bottom of your plant pot. Which statement matches it?",
    whyText: "Poor drainage is the #1 cause of root rot and plant death in indoor gardening. We adjust watering advice based on how easily excess water can escape.",
    options: [
      { value: CONSTANTS.DRAINAGE.POOR, label: "No drainage hole / fully sealed pot" },
      { value: CONSTANTS.DRAINAGE.GOOD, label: "Has drainage hole(s) at the bottom" }
    ]
  },
  {
    id: "care_time",
    title: "Weekly Care Time",
    prompt: "How much time can you spend on plant care each week?",
    whyText: "Your available weekly time sets the maximum maintenance difficulty. Busy users only get low-effort plants to avoid neglect and death.",
    options: [
      { value: CONSTANTS.CARE_TIME.LT30, label: "Less than 30 minutes" },
      { value: CONSTANTS.CARE_TIME.M30TO60, label: "30 – 60 minutes" },
      { value: CONSTANTS.CARE_TIME.GT60, label: "More than 60 minutes" }
    ]
  },
  {
    id: "experience",
    title: "Care Experience",
    prompt: "How would you describe your plant-care experience?",
    whyText: "Your experience level changes how we rank recommendations. Beginners get the most forgiving plants first; experienced users get better-fit species.",
    options: [
      { value: CONSTANTS.EXPERIENCE.NOVICE, label: "Novice" },
      { value: CONSTANTS.EXPERIENCE.INTERMEDIATE, label: "Intermediate" },
      { value: CONSTANTS.EXPERIENCE.EXPERT, label: "Expert" }
    ]
  },
  {
    id: "pets",
    title: "Pets at Home",
    prompt: "Do you have cats or dogs at home?",
    whyText: "Many common houseplants are toxic to cats and dogs if chewed. If you have pets, we automatically exclude all toxic species as a safety filter.",
    options: [
      { value: CONSTANTS.YES_NO.YES, label: "Yes" },
      { value: CONSTANTS.YES_NO.NO, label: "No" }
    ]
  },
  {
    id: "allergy",
    title: "Allergy Concern",
    prompt: "Do you have concerns about plant-related allergies?",
    whyText: "Some plants produce more pollen or fine particles that can trigger allergies. We filter to low-allergen species when this is a concern.",
    options: [
      { value: CONSTANTS.YES_NO.YES, label: "Yes" },
      { value: CONSTANTS.YES_NO.NO, label: "No" }
    ]
  },
  {
    id: "budget",
    title: "Budget per Plant",
    prompt: "What is your budget for a single plant (Malaysian Ringgit)?",
    whyText: "Your budget sets the upper price limit so all recommendations stay within what you are willing to spend.",
    options: [
      { value: CONSTANTS.BUDGET.LT30, label: "Less than RM30" },
      { value: CONSTANTS.BUDGET.RM30_80, label: "RM30 – RM80" },
      { value: CONSTANTS.BUDGET.RM81_150, label: "RM81 – RM150" },
      { value: CONSTANTS.BUDGET.GT150, label: "More than RM150" }
    ]
  }
]);
