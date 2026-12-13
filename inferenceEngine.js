/**
 * IPSMA Expert System — Forward-Chaining Inference Engine & Working Memory
 * Course: STINK2124 Expert System & Knowledge Engineering (UUM Group A1)
 *
 * Architecture:
 *   1. WorkingMemory  — stores user facts + inferred intermediate results
 *   2. Match helpers  — domain predicates used by plant rules R37–R39
 *   3. InferenceEngine — classic forward chaining (repeat until quiescence)
 *   4. UI controller  — step-by-step questionnaire and result rendering
 *
 * This is NOT hard-coded page if/else logic. Conclusions are produced by
 * firing declarative rules from rules.js against Working Memory.
 */
/* ========================================================================
 * WORKING MEMORY
 * ======================================================================== */
/**
 * Working Memory (WM) holds all known facts during a consultation session.
 * Facts are key/value pairs. List facts (e.g. recommended_plants) are arrays.
 * Each assertion is logged for transparency / coursework explanation.
 */
function WorkingMemory() {
  this.facts = {};
  this.trace = []; // { ruleId, key, value, timestamp }
}
WorkingMemory.prototype.reset = function () {
  this.facts = {};
  this.trace = [];
};
WorkingMemory.prototype.get = function (key) {
  return Object.prototype.hasOwnProperty.call(this.facts, key)
    ? this.facts[key]
    : undefined;
};
WorkingMemory.prototype.has = function (key) {
  return Object.prototype.hasOwnProperty.call(this.facts, key);
};
/**
 * Assert a fact. Returns true if WM changed (new key or different value).
 * Unchanged re-assertions return false so the engine can detect quiescence.
 */
WorkingMemory.prototype.assert = function (key, value, ruleId) {
  var previous = this.get(key);
  var changed = !this.has(key) || !_deepEqual(previous, value);
  if (changed) {
    this.facts[key] = value;
    this.trace.push({
      ruleId: ruleId || "input",
      key: key,
      value: value,
      at: Date.now()
    });
  }
  return changed;
};
/** Append a value to a list-fact (creates the list if missing). */
WorkingMemory.prototype.assertInList = function (key, value, ruleId) {
  var list = this.has(key) ? this.facts[key].slice() : [];
  if (list.indexOf(value) === -1) {
    list.push(value);
    return this.assert(key, list, ruleId);
  }
  return false;
};
WorkingMemory.prototype.snapshot = function () {
  return JSON.parse(JSON.stringify(this.facts));
};
function _deepEqual(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}
/* ========================================================================
 * DOMAIN MATCHING HELPERS (used by R37–R39 / R48–R49)
 * ======================================================================== */
/**
 * Does plant light_demand fit allowed_light_demand?
 * Hierarchy: low ⊂ medium_or_lower ⊂ any
 * Plant value "any" means the species is light-flexible → fits all rooms.
 */
function isLightCompatible(plantDemand, allowed) {
  if (plantDemand === "any") return true;
  if (allowed === "any") return true;
  if (allowed === "medium_or_lower") {
    return plantDemand === "low" || plantDemand === "medium_or_lower";
  }
  if (allowed === "low") {
    return plantDemand === "low";
  }
  return false;
}
/**
 * Does plant humidity_preference fit allowed_humidity_preference?
 * Hierarchy: low ⊂ low_or_medium ⊂ any; medium fits low_or_medium and any
 * Plant value "any" means humidity-flexible → fits all humidity conditions.
 */
function isHumidityCompatible(plantPref, allowed) {
  if (plantPref === "any") return true;
  if (allowed === "any") return true;
  if (allowed === "low") {
    return plantPref === "low";
  }
  if (allowed === "low_or_medium") {
    return (
      plantPref === "low" ||
      plantPref === "low_or_medium" ||
      plantPref === "medium"
    );
  }
  return false;
}
/**
 * Temperature: required "any" accepts all; plant "any" tolerates all environments.
 */
function isTempCompatible(plantTol, required) {
  if (required === "any") return true;
  if (plantTol === "any") return true;
  return plantTol === required;
}
/**
 * Water need must not exceed max allowed (numeric rank comparison).
 * max = "any" accepts everything.
 */
function isWaterCompatible(plantNeed, maxNeed) {
  if (maxNeed === "any") return true;
  var ranks = CONSTANTS.WATER_RANK;
  return ranks[plantNeed] <= ranks[maxNeed];
}
/**
 * Difficulty must not exceed max allowed.
 * max = "any_difficulty" accepts everything.
 */
function isDifficultyCompatible(plantDiff, maxDiff) {
  if (maxDiff === "any_difficulty") return true;
  var ranks = CONSTANTS.DIFFICULTY_RANK;
  return ranks[plantDiff] <= ranks[maxDiff];
}
function isToxicityCompatible(plantTox, required) {
  if (required === "any") return true;
  return plantTox === required;
}
/**
 * Allergy constraint: required low_allergen accepts only low_allergen plants.
 * medium allergen plants are excluded when the user has allergy concerns.
 */
function isAllergenCompatible(plantAllergen, required) {
  if (required === "any") return true;
  if (required === "low_allergen") return plantAllergen === "low_allergen";
  return plantAllergen === required;
}
function isPriceCompatible(plantPrice, maxPrice) {
  if (maxPrice === "no_limit") return true;
  return plantPrice <= maxPrice;
}
/**
 * Map plant light_demand onto an ordinal light level for R48/R49 comparison.
 * low → 1, medium_or_lower → 2, any → matches environment (flexible)
 */
function plantLightLevel(plantDemand, lightCondition) {
  if (plantDemand === "any") return envLightLevel(lightCondition);
  if (plantDemand === "low") return CONSTANTS.LIGHT_RANK.low;
  if (plantDemand === "medium_or_lower") return CONSTANTS.LIGHT_RANK.medium;
  return CONSTANTS.LIGHT_RANK.bright;
}
function envLightLevel(lightCondition) {
  return CONSTANTS.LIGHT_RANK[lightCondition];
}
/**
 * Light match score (higher = better). Used by sort rule R41.
 * Exact level match scores highest.
 */
function lightMatchScore(plant, lightCondition) {
  var p = plantLightLevel(plant.light_demand, lightCondition);
  var e = envLightLevel(lightCondition);
  if (p === e) return 3;
  if (p < e) return 2; // plant can handle less; still workable with shade
  return 1;
}
/* ========================================================================
 * CONDITION EVALUATION
 * ======================================================================== */
/** All key/value pairs in `pattern` must match current WM facts. */
function matchesAll(wm, pattern) {
  if (!pattern) return true;
  var keys = Object.keys(pattern);
  for (var i = 0; i < keys.length; i++) {
    var k = keys[i];
    if (wm.get(k) !== pattern[k]) return false;
  }
  return true;
}
/** At least one pattern in the array must fully match. */
function matchesAny(wm, patterns) {
  if (!patterns || !patterns.length) return false;
  for (var i = 0; i < patterns.length; i++) {
    if (matchesAll(wm, patterns[i])) return true;
  }
  return false;
}
/** Fact-rule antecedent satisfied? */
function factRuleMatches(wm, rule) {
  if (rule.whenAny) return matchesAny(wm, rule.whenAny);
  if (rule.when) return matchesAll(wm, rule.when);
  return false;
}
/** Plant-care rule antecedent satisfied for a given recommended plant? */
function careRuleMatches(wm, plant, rule) {
  if (rule.whenWm && !matchesAll(wm, rule.whenWm)) return false;
  if (rule.whenWmNot) {
    var keys = Object.keys(rule.whenWmNot);
    for (var i = 0; i < keys.length; i++) {
      if (wm.get(keys[i]) === rule.whenWmNot[keys[i]]) return false;
    }
  }
  if (rule.whenPlant) {
    var pk = Object.keys(rule.whenPlant);
    for (var j = 0; j < pk.length; j++) {
      if (plant[pk[j]] !== rule.whenPlant[pk[j]]) return false;
    }
  }
  if (rule.whenLightRelation) {
    var lightCond = wm.get("light_condition");
    var pLevel = plantLightLevel(plant.light_demand, lightCond);
    var eLevel = envLightLevel(lightCond);
    if (rule.whenLightRelation === "equal" && pLevel !== eLevel) return false;
    if (rule.whenLightRelation === "plant_less_than_env" && !(pLevel < eLevel)) {
      return false;
    }
  }
  return true;
}
/* ========================================================================
 * PLANT CHECKS (R37–R39)
 * ======================================================================== */
function checkEnvironmentCompatible(wm, plant) {
  return (
    isLightCompatible(plant.light_demand, wm.get("allowed_light_demand")) &&
    isHumidityCompatible(
      plant.humidity_preference,
      wm.get("allowed_humidity_preference")
    ) &&
    isTempCompatible(
      plant.temp_tolerance,
      wm.get("required_temperature_tolerance")
    ) &&
    isWaterCompatible(plant.water_need, wm.get("max_plant_water_need"))
  );
}
function checkUserCompatible(wm, plant) {
  return (
    isDifficultyCompatible(plant.difficulty, wm.get("max_plant_difficulty")) &&
    isToxicityCompatible(plant.toxicity, wm.get("required_toxicity_level")) &&
    isAllergenCompatible(
      plant.allergen_level,
      wm.get("required_allergen_level")
    ) &&
    isPriceCompatible(plant.price, wm.get("max_plant_price"))
  );
}
function checkRecommended(wm, plant) {
  var envList = wm.get("environment_compatible") || [];
  var userList = wm.get("user_compatible") || [];
  return envList.indexOf(plant.id) !== -1 && userList.indexOf(plant.id) !== -1;
}
/* ========================================================================
 * FORWARD-CHAINING INFERENCE ENGINE
 * ======================================================================== */
function InferenceEngine(rules, plants) {
  this.rules = rules;
  this.plants = plants;
  this.wm = new WorkingMemory();
  this.firedLog = []; // ordered list of fired rule ids (for coursework demo)
}
InferenceEngine.prototype.loadFacts = function (userInputs) {
  this.wm.reset();
  this.firedLog = [];
  var keys = Object.keys(userInputs);
  for (var i = 0; i < keys.length; i++) {
    this.wm.assert(keys[i], userInputs[keys[i]], "user_input");
  }
};
/**
 * Classic forward chaining:
 *   REPEAT
 *     for each rule whose antecedent matches WM
 *       fire consequent (assert new facts)
 *   UNTIL no rule changes WM (quiescence)
 *
 * Plant rules are evaluated for every plant in the knowledge base.
 * Aggregate rules run after fact/plant phases stabilize.
 */
InferenceEngine.prototype.run = function () {
  var maxCycles = 100; // safety valve against infinite loops
  var cycle = 0;
  var changed = true;
  // ---- Phase A: fact rules (R1–R36, R40–R41) until quiescence ----
  while (changed && cycle < maxCycles) {
    changed = false;
    cycle += 1;
    for (var i = 0; i < this.rules.length; i++) {
      var rule = this.rules[i];
      if (rule.type !== "fact") continue;
      if (!factRuleMatches(this.wm, rule)) continue;
      var assertKeys = Object.keys(rule.assert);
      for (var a = 0; a < assertKeys.length; a++) {
        var key = assertKeys[a];
        if (this.wm.assert(key, rule.assert[key], rule.id)) {
          changed = true;
          this._logFire(rule.id);
        }
      }
    }
  }
  // ---- Phase B: plant matching rules R37 → R38 → R39 ----
  // Ordered intentionally: environment first, then user, then recommend.
  this._firePlantRule("R37");
  this._firePlantRule("R38");
  this._firePlantRule("R39");
  // Ensure sort criteria exists (should already from R40/R41 in Phase A)
  // Re-fire sort criteria fact rules once more in case experience was late
  for (var s = 0; s < this.rules.length; s++) {
    var sr = this.rules[s];
    if (sr.type !== "fact") continue;
    if (sr.id !== "R40" && sr.id !== "R41") continue;
    if (!factRuleMatches(this.wm, sr)) continue;
    var sk = Object.keys(sr.assert);
    for (var si = 0; si < sk.length; si++) {
      this.wm.assert(sk[si], sr.assert[sk[si]], sr.id);
      this._logFire(sr.id);
    }
  }
  // ---- Phase C: aggregate R42 (sort) ----
  this._sortRecommendations();
  // ---- Phase D: care guide rules R43–R55 then R56 ----
  this._buildCareGuides();
  return this.getResult();
};
InferenceEngine.prototype._logFire = function (ruleId) {
  if (this.firedLog.indexOf(ruleId) === -1) {
    this.firedLog.push(ruleId);
  }
};
InferenceEngine.prototype._firePlantRule = function (ruleId) {
  var rule = null;
  for (var i = 0; i < this.rules.length; i++) {
    if (this.rules[i].id === ruleId) {
      rule = this.rules[i];
      break;
    }
  }
  if (!rule) return;
  var self = this;
  this.plants.forEach(function (plant) {
    var ok = false;
    if (rule.check === "environment_compatible") {
      ok = checkEnvironmentCompatible(self.wm, plant);
    } else if (rule.check === "user_compatible") {
      ok = checkUserCompatible(self.wm, plant);
    } else if (rule.check === "recommended_plant") {
      ok = checkRecommended(self.wm, plant);
    }
    if (ok) {
      if (self.wm.assertInList(rule.assertList, plant.id, rule.id)) {
        self._logFire(rule.id);
      }
    }
  });
};
/** R42 — sort recommended plants by active sort_criteria. */
InferenceEngine.prototype._sortRecommendations = function () {
  var ids = (this.wm.get("recommended_plants") || []).slice();
  var criteria = this.wm.get("sort_criteria");
  var self = this;
  ids.sort(function (aId, bId) {
    var a = getPlantById(aId);
    var b = getPlantById(bId);
    if (criteria === "difficulty_then_price") {
      var dA = CONSTANTS.DIFFICULTY_RANK[a.difficulty];
      var dB = CONSTANTS.DIFFICULTY_RANK[b.difficulty];
      if (dA !== dB) return dA - dB;
      return a.price - b.price;
    }
    // light_match_then_price (R41)
    var lightCond = self.wm.get("light_condition");
    var sA = lightMatchScore(a, lightCond);
    var sB = lightMatchScore(b, lightCond);
    if (sA !== sB) return sB - sA; // higher match first
    return a.price - b.price;
  });
  this.wm.assert("recommended_plants", ids, "R42");
  this._logFire("R42");
};
/**
 * R43–R56 — for each recommended plant, fire care rules then compile guide.
 */
InferenceEngine.prototype._buildCareGuides = function () {
  var ids = this.wm.get("recommended_plants") || [];
  var guides = {};
  var careRules = this.rules.filter(function (r) {
    return r.type === "plant_care";
  });
  for (var i = 0; i < ids.length; i++) {
    var plant = getPlantById(ids[i]);
    var partial = {
      watering: null,
      watering_adjustment: null,
      light: null,
      humidity: null,
      pest: null
    };
    for (var r = 0; r < careRules.length; r++) {
      var rule = careRules[r];
      if (!careRuleMatches(this.wm, plant, rule)) continue;
      // First matching tip wins per field (rules are mutually exclusive by design)
      if (!partial[rule.careField]) {
        partial[rule.careField] = rule.careValue;
        this._logFire(rule.id);
      }
    }
    // Fallback light tip when neither R48 nor R49 fired (e.g. plant needs more light)
    if (!partial.light) {
      partial.light =
        "Place the plant where it can receive the brightest suitable light available in the room.";
    }
    // Fallback humidity for low_or_medium preference in non-humid rooms
    if (!partial.humidity) {
      if (this.wm.get("humidity_condition") === "humid") {
        // R50 should have fired; keep empty only if somehow missed
        partial.humidity =
          "The room is humid. Improve ventilation and avoid extra misting.";
      } else {
        partial.humidity =
          "Current humidity is acceptable. Occasional misting is optional but not required.";
      }
    }
    // R56 — compile final structured care guide
    guides[plant.id] = {
      plantId: plant.id,
      plantName: plant.name,
      watering: partial.watering,
      watering_adjustment: partial.watering_adjustment,
      light: partial.light,
      humidity: partial.humidity,
      pest: partial.pest,
      summary:
        "Watering: " +
        partial.watering +
        " " +
        partial.watering_adjustment +
        " | Light: " +
        partial.light +
        " | Humidity: " +
        partial.humidity +
        " | Pest control: " +
        partial.pest
    };
  }
  this.wm.assert("care_guides", guides, "R56");
  this._logFire("R56");
};
InferenceEngine.prototype.getResult = function () {
  var ids = this.wm.get("recommended_plants") || [];
  var guides = this.wm.get("care_guides") || {};
  var recommendations = ids.map(function (id) {
    var plant = getPlantById(id);
    return {
      plant: plant,
      careGuide: guides[id] || null
    };
  });
  return {
    recommendations: recommendations,
    workingMemory: this.wm.snapshot(),
    firedRules: this.firedLog.slice(),
    trace: this.wm.trace.slice()
  };
};
/* ========================================================================
 * UI CONTROLLER — step-by-step expert consultation
 * ======================================================================== */
var AppState = {
  step: -1, // -1 = welcome, 0..n-1 = questions, n = results
  answers: {},
  engine: null,
  result: null
};
function initApp() {
  AppState.engine = new InferenceEngine(RULES, PLANTS);
  AppState.step = -1;
  AppState.answers = {};
  AppState.result = null;
  render();
}
function startConsultation() {
  AppState.step = 0;
  AppState.answers = {};
  AppState.result = null;
  render();
}
function selectAnswer(value) {
  var q = QUESTIONS[AppState.step];
  AppState.answers[q.id] = value;
  if (AppState.step < QUESTIONS.length - 1) {
    AppState.step += 1;
    render();
  } else {
    runInferenceAndShowResults();
  }
}
function goBack() {
  if (AppState.step > 0) {
    AppState.step -= 1;
    render();
  } else if (AppState.step === 0) {
    AppState.step = -1;
    render();
  }
}
function runInferenceAndShowResults() {
  showLoading(true);
  // Brief delay so the loading screen is visible (simulates expert reasoning)
  setTimeout(function () {
    AppState.engine.loadFacts(AppState.answers);
    AppState.result = AppState.engine.run();
    AppState.step = QUESTIONS.length;
    showLoading(false);
    render();
  }, 700);
}
function restart() {
  initApp();
}
function showLoading(visible) {
  var el = document.getElementById("loading-screen");
  if (!el) return;
  el.classList.toggle("hidden", !visible);
}
function render() {
  var root = document.getElementById("app");
  if (!root) return;
  if (AppState.step === -1) {
    root.innerHTML = renderWelcome();
  } else if (AppState.step >= 0 && AppState.step < QUESTIONS.length) {
    root.innerHTML = renderQuestion(AppState.step);
  } else {
    root.innerHTML = renderResults(AppState.result);
  }
}
function renderWelcome() {
  return (
    '<section class="panel welcome">' +
    '<p class="eyebrow">STINK2124 · UUM Group A1</p>' +
    "<h1>IPSMA</h1>" +
    '<p class="fullname">Indoor Plant Selection and Maintenance Recommendation</p>' +
    '<p class="lead">An expert system that uses <strong>forward chaining</strong> over a ' +
    "declarative rule base (R1–R56) to recommend indoor plants and generate " +
    "personalized care guides from your room conditions and care profile.</p>" +
    '<ul class="feature-list">' +
    "<li>Working Memory stores facts and intermediate conclusions</li>" +
    "<li>Knowledge base separated into plants, rules, and constants</li>" +
    "<li>Step-by-step consultation, one question at a time</li>" +
    "</ul>" +
    '<button type="button" class="btn primary" onclick="startConsultation()">Start Consultation</button>' +
    "</section>"
  );
}
function renderQuestion(index) {
  var q = QUESTIONS[index];
  var total = QUESTIONS.length;
  var progress = Math.round(((index + 1) / total) * 100);
  var selected = AppState.answers[q.id];
  var optionsHtml = q.options
    .map(function (opt) {
      var active = selected === opt.value ? " active" : "";
      return (
        '<button type="button" class="option-btn' +
        active +
        '" onclick="selectAnswer(\'' +
        opt.value +
        "')\">" +
        '<span class="option-label">' +
        opt.label +
        "</span>" +
        "</button>"
      );
    })
    .join("");
  return (
    '<section class="panel question">' +
    '<div class="progress-meta">' +
    "<span>Question " +
    (index + 1) +
    " of " +
    total +
    "</span>" +
    "<span>" +
    progress +
    "%</span>" +
    "</div>" +
    '<div class="progress-bar"><div class="progress-fill" style="width:' +
    progress +
    '%"></div></div>' +
    "<h2>" +
    q.title +
    "</h2>" +
    '<p class="prompt">' +
    q.prompt +
    "</p>" +
    '<details class="why-box">' +
    "<summary>Why do you ask this?</summary>" +
    "<p>" +
    q.whyText +
    "</p>" +
    "</details>" +
    '<div class="options">' +
    optionsHtml +
    "</div>" +
    '<div class="nav-row">' +
    '<button type="button" class="btn ghost" onclick="goBack()">Back</button>' +
    "</div>" +
    "</section>"
  );
}
function renderResults(result) {
  if (!result) {
    return '<section class="panel"><p>No result available.</p></section>';
  }
  var recs = result.recommendations;
  var html =
    '<section class="panel results">' +
    '<p class="eyebrow">Inference complete</p>' +
    "<h2>Recommendation Results</h2>";
  if (!recs.length) {
    html +=
      '<div class="empty-state">' +
      "<p>No plants in the knowledge base match your current constraints.</p>" +
      "<p>Try relaxing your <strong>budget</strong> or <strong>humidity</strong> requirements, " +
      "or choose a brighter room if possible, then run the consultation again.</p>" +
      "</div>";
  } else {
    html +=
      '<p class="lead">' +
      recs.length +
      " plant" +
      (recs.length > 1 ? "s" : "") +
      " recommended (sorted by rule R40–R42).</p>";
    html += '<div class="plant-list">';
    for (var i = 0; i < recs.length; i++) {
      var item = recs[i];
      var p = item.plant;
      var g = item.careGuide;
      html +=
        '<article class="plant-card">' +
        '<div class="plant-head">' +
        "<h3>" +
        p.name +
        (p.commonName ? " · " + p.commonName : "") +
        "</h3>" +
        '<p class="sci">' +
        p.scientific_name +
        "</p>" +
        '<p class="desc">' +
        p.description +
        "</p>" +
        '<ul class="attrs">' +
        "<li>Light demand: <strong>" +
        p.light_demand +
        "</strong></li>" +
        "<li>Difficulty: <strong>" +
        p.difficulty +
        "</strong></li>" +
        "<li>Toxicity: <strong>" +
        p.toxicity +
        "</strong></li>" +
        "<li>Price: <strong>RM" +
        p.price +
        "</strong></li>" +
        "</ul>" +
        "</div>" +
        '<div class="care-guide">' +
        "<h4>Personalized Care Guide</h4>" +
        "<dl>" +
        "<dt>Watering</dt><dd>" +
        escapeHtml(g.watering) +
        "</dd>" +
        "<dt>Watering adjustment</dt><dd>" +
        escapeHtml(g.watering_adjustment) +
        "</dd>" +
        "<dt>Light</dt><dd>" +
        escapeHtml(g.light) +
        "</dd>" +
        "<dt>Humidity</dt><dd>" +
        escapeHtml(g.humidity) +
        "</dd>" +
        "<dt>Pest control</dt><dd>" +
        escapeHtml(g.pest) +
        "</dd>" +
        "</dl>" +
        "</div>" +
        "</article>";
    }
    html += "</div>";
  }
  // HOW button - explanation of recommendation logic
  html +=
    '<details class="trace-panel">' +
    "<summary>How was this recommendation made?</summary>" +
    "<h4>Reasoning method</h4>" +
    "<p>This system uses <strong>forward chaining</strong> over 56 IF-THEN production rules. Your answers are stored as facts in Working Memory. The inference engine repeatedly matches facts against rule conditions, fires satisfied rules, and adds new conclusions until the final plant list is produced.</p>" +
    "<h4>Rules fired in this consultation</h4>" +
    "<p><strong>Fired rules:</strong> " +
    result.firedRules.join(", ") +
    "</p>" +
    "<h4>Full Working Memory snapshot</h4>" +
    "<pre>" +
    escapeHtml(JSON.stringify(result.workingMemory, null, 2)) +
    "</pre>" +
    "</details>";
  html +=
    '<div class="nav-row">' +
    '<button type="button" class="btn primary" onclick="restart()">Retake Test</button>' +
    "</div>" +
    "</section>";
  return html;
}
function escapeHtml(str) {
  if (str == null) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
/* Boot */
document.addEventListener("DOMContentLoaded", initApp);
