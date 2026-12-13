/**
 * AquaBalance Pro Chemistry Engine, Water Quality Score (0-100) & Unit Converter
 */

var safeNum =
  window.safeNum ||
  ((val, def) =>
    val !== null && val !== undefined && val !== '' && Number.isFinite(Number(val))
      ? Number(val)
      : def);

const UnitUtil = {
  LITERS_PER_GAL: 3.78541,
  GRAMS_PER_OZ: 28.35,
  GRAMS_PER_LB: 453.592,
  ML_PER_FL_OZ: 29.57,

  galToL(gal) { return gal * this.LITERS_PER_GAL; },
  lToGal(l) { return l / this.LITERS_PER_GAL; },
  fToC(f) { return ((f - 32) * 5) / 9; },
  cToF(c) { return (c * 9) / 5 + 32; },
  gToOz(g) { return g / this.GRAMS_PER_OZ; },
  mlToFlOz(ml) { return ml / this.ML_PER_FL_OZ; },

  /**
   * Formats solid weight in Metric (g / kg) or US Imperial (oz / lbs)
   */
  formatWeight(grams, isMetric) {
    if (grams <= 0) return isMetric ? '0 g' : '0 oz';
    if (isMetric) {
      if (grams >= 1000) return `${(grams / 1000).toFixed(2)} kg (${Math.round(grams)} g)`;
      return `${Math.round(grams)} g`;
    } else {
      const oz = grams / this.GRAMS_PER_OZ;
      if (oz >= 16) {
        const lbs = oz / 16;
        return `${lbs.toFixed(2)} lbs (${oz.toFixed(1)} oz)`;
      }
      return `${oz.toFixed(1)} oz`;
    }
  },

  /**
   * Formats solid weight + household spoon reference (tbsp / tsp)
   */
  formatWeightWithSpoons(grams, isMetric, isZh, includeSpoons = true) {
    const baseStr = this.formatWeight(grams, isMetric);
    if (!includeSpoons || grams <= 0) return baseStr;

    if (grams < 12) {
      const tsp = Math.max(0.5, Math.round((grams / 5) * 2) / 2);
      return isZh ? `${baseStr} (約 ${tsp} 茶匙)` : `${baseStr} (~${tsp} tsp)`;
    }
    const tbsp = Math.max(1, Math.round(grams / 15));
    return isZh ? `${baseStr} (約 ${tbsp} 湯匙)` : `${baseStr} (~${tbsp} tbsp)`;
  },

  /**
   * Formats liquid volume in Metric (ml / L) or US Imperial (fl oz / cups / qt)
   */
  formatVolume(ml, isMetric, isZh = true) {
    if (ml <= 0) return isMetric ? '0 ml' : '0 fl oz';
    if (isMetric) {
      if (ml >= 1000) return `${(ml / 1000).toFixed(2)} L (${Math.round(ml)} ml)`;
      return `${Math.round(ml)} ml`;
    } else {
      const flOz = ml / this.ML_PER_FL_OZ;
      if (flOz >= 32) {
        const qt = flOz / 32;
        return `${flOz.toFixed(1)} fl oz (${qt.toFixed(2)} qt)`;
      }
      if (flOz >= 16) {
        const cups = flOz / 8;
        return isZh
          ? `${flOz.toFixed(1)} fl oz (約 ${cups.toFixed(1)} 杯)`
          : `${flOz.toFixed(1)} fl oz (~${cups.toFixed(1)} cups)`;
      }
      return `${flOz.toFixed(1)} fl oz`;
    }
  },

  /**
   * Formats liquid volume + household spoon/cup reference
   */
  formatLiquidWithHousehold(ml, isMetric, isZh, includeHousehold = true) {
    const baseStr = this.formatVolume(ml, isMetric, isZh);
    if (!includeHousehold || ml <= 0) return baseStr;

    // If imperial >= 16 fl oz, cups/qt is already included in baseStr
    const flOz = ml / this.ML_PER_FL_OZ;
    if (!isMetric && flOz >= 16) return baseStr;

    if (ml < 120) {
      const tbsp = Math.max(1, Math.round(ml / 15));
      return isZh ? `${baseStr} (約 ${tbsp} 湯匙)` : `${baseStr} (~${tbsp} tbsp)`;
    }
    const cups = (ml / 240).toFixed(1);
    return isZh ? `${baseStr} (約 ${cups} 杯)` : `${baseStr} (~${cups} cups)`;
  },

  formatPoolVolume(gallons, isMetric, isZh = true) {
    if (isMetric) {
      const liters = Math.round(this.galToL(gallons));
      return `${liters.toLocaleString()} L`;
    }
    return `${Math.round(gallons).toLocaleString()} gal`;
  },

  formatTemp(tempF, isMetric) {
    if (isMetric) {
      const c = this.fToC(tempF);
      return `${c.toFixed(1)} °C`;
    }
    return `${Math.round(tempF)} °F`;
  },
};

const BodyTypeSpecs = {
  swimSpa: {
    defaultVolume: 1500,
    temp: { min: 82, max: 88, unit: '°F' },
    ph: { min: 7.4, max: 7.6, unit: 'pH' },
    ta: { min: 80, max: 120, unit: 'ppm' },
    fc: { min: 2.0, max: 4.0, unit: 'ppm' },
    bromine: { min: 3.0, max: 5.0, unit: 'ppm' },
    ch: { min: 150, max: 250, unit: 'ppm' },
    cya: { min: 30, max: 50, unit: 'ppm' },
  },
  hotTub: {
    defaultVolume: 400,
    temp: { min: 100, max: 104, unit: '°F' },
    ph: { min: 7.4, max: 7.6, unit: 'pH' },
    ta: { min: 80, max: 120, unit: 'ppm' },
    fc: { min: 3.0, max: 5.0, unit: 'ppm' },
    bromine: { min: 4.0, max: 6.0, unit: 'ppm' },
    ch: { min: 150, max: 250, unit: 'ppm' },
    cya: { min: 30, max: 50, unit: 'ppm' },
  },
  pool: {
    defaultVolume: 15000,
    temp: { min: 78, max: 82, unit: '°F' },
    ph: { min: 7.4, max: 7.6, unit: 'pH' },
    ta: { min: 80, max: 120, unit: 'ppm' },
    fc: { min: 2.0, max: 4.0, unit: 'ppm' },
    bromine: { min: 2.0, max: 4.0, unit: 'ppm' },
    ch: { min: 200, max: 400, unit: 'ppm' },
    cya: { min: 30, max: 50, unit: 'ppm' },
  },
};

const ChemistryEngine = {
  roundClean(val, decimals = 2) {
    const num = Number(val);
    if (!Number.isFinite(num)) return 0;
    const factor = Math.pow(10, decimals);
    return Math.round(num * factor) / factor;
  },

  getActiveSanitizerReading(profile, test) {
    if (profile && profile.sanitizer === 'bromine') {
      return this.roundClean(
        safeNum(test && test.bromine, safeNum(test && test.fc, 3.5)),
        1
      );
    }
    return this.roundClean(safeNum(test && test.fc, 3.0), 1);
  },

  evaluateParamDetail(val, range) {
    if (val === undefined || val === null || val === '' || !Number.isFinite(Number(val))) {
      return { status: 'action', direction: 'low' };
    }
    const v = this.roundClean(val, 2);
    if (v >= range.min && v <= range.max) {
      return { status: 'ideal', direction: 'ok' };
    }
    const direction = v < range.min ? 'low' : 'high';
    const span = range.max - range.min;
    const cautionDelta = this.roundClean(span * 0.2, 2);
    if (v >= this.roundClean(range.min - cautionDelta, 2) && v <= this.roundClean(range.max + cautionDelta, 2)) {
      return { status: 'caution', direction };
    }
    return { status: 'action', direction };
  },

  evaluateParam(val, range) {
    return this.evaluateParamDetail(val, range).status;
  },

  /**
   * 0-100 Water Quality Health Score Engine
   * Dynamically respects the active Pool Type (hotTub / swimSpa / pool) and Sanitizer (chlorine / bromine)
   * Weights:
   * - pH (30%): specs.ph.min - specs.ph.max ideal; -5 pts per 0.1 deviation
   * - FC/Br (30%): sanRange.min - sanRange.max ideal; severe penalty below 1.0 ppm (sanitation failure)
   * - TA (20%): specs.ta.min - specs.ta.max ideal; -3 pts per 10 ppm deviation
   * - CH (20%): specs.ch.min - specs.ch.max ideal; -2 pts per 20 ppm deviation
   */
  calculateWaterScore(profile, test) {
    const specs = BodyTypeSpecs[(profile && profile.type) || 'swimSpa'] || BodyTypeSpecs.swimSpa;
    const isBromine = profile && profile.sanitizer === 'bromine';
    const sanRange = isBromine ? specs.bromine : specs.fc;

    const ph = this.roundClean(safeNum(test && test.ph, 7.5), 2);
    const san = this.getActiveSanitizerReading(profile, test);
    const ta = this.roundClean(safeNum(test && test.ta, 100), 0);
    const ch = this.roundClean(safeNum(test && test.ch, 200), 0);

    // 1. pH Deduction (Max 30 pts): specs.ph.min - specs.ph.max ideal, -5 pts per 0.1 deviation
    let phDev = 0;
    if (ph < specs.ph.min) phDev = this.roundClean(specs.ph.min - ph, 2);
    else if (ph > specs.ph.max) phDev = this.roundClean(ph - specs.ph.max, 2);
    const phDed = Math.min(30, Math.round((phDev / 0.1) * 5 * 10) / 10);
    const phScore = Math.max(0, Math.round(30 - phDed));

    // 2. Sanitizer Deduction (Max 30 pts): sanRange.min - sanRange.max ideal, < 1.0 ppm severe deduction
    let fcDed = 0;
    if (san >= sanRange.min && san <= sanRange.max) {
      fcDed = 0;
    } else if (san < 1.0) {
      // Severe deduction for sanitation failure (< 1.0 ppm)
      fcDed = Math.min(30, 22 + (1.0 - Math.max(0, san)) * 8);
    } else if (san < sanRange.min) {
      fcDed = ((sanRange.min - san) / Math.max(1, sanRange.min - 1.0)) * 12;
    } else {
      // High Sanitizer (> sanRange.max)
      fcDed = Math.min(30, (san - sanRange.max) * 3.5);
    }
    fcDed = Math.round(fcDed * 10) / 10;
    const fcScore = Math.max(0, Math.round(30 - fcDed));

    // 3. TA Deduction (Max 20 pts): specs.ta.min - specs.ta.max ideal, -3 pts per 10 ppm deviation
    let taDev = 0;
    if (ta < specs.ta.min) taDev = specs.ta.min - ta;
    else if (ta > specs.ta.max) taDev = ta - specs.ta.max;
    const taDed = Math.min(20, Math.round((taDev / 10) * 3 * 10) / 10);
    const taScore = Math.max(0, Math.round(20 - taDed));

    // 4. CH Deduction (Max 20 pts): specs.ch.min - specs.ch.max ideal, -2 pts per 20 ppm deviation
    let chDev = 0;
    if (ch < specs.ch.min) chDev = specs.ch.min - ch;
    else if (ch > specs.ch.max) chDev = ch - specs.ch.max;
    const chDed = Math.min(20, Math.round((chDev / 20) * 2 * 10) / 10);
    const chScore = Math.max(0, Math.round(20 - chDed));

    let totalScore = Math.max(0, Math.min(100, Math.round(100 - (phDed + fcDed + taDed + chDed))));
    const isSanitizerDangerouslyLow = isBromine ? san < 2.0 : san < 1.0;
    if (isSanitizerDangerouslyLow) {
      totalScore = Math.min(55, totalScore);
    }

    let tier = 'excellent';
    let badgeZh = '優良 / 適合暢游 🏊‍♂️';
    let badgeEn = 'Excellent / Ready to Swim 🏊‍♂️';
    let descZh = '水質潔淨平衡，殺菌力與舒適度皆在最佳狀態！';
    let descEn = 'Water is clean, balanced, and safe for swimming!';

    if (isSanitizerDangerouslyLow) {
      tier = 'poor';
      badgeZh = '⚠️ 殺菌劑嚴重不足・請勿下水';
      badgeEn = '⚠️ Sanitizer Too Low — Do Not Enter';
      descZh = '有效消毒劑濃度過低，請先依下方步驟 3 補充氯/溴並完成循環後再下水。';
      descEn = 'Active sanitizer is dangerously low. Follow Step 3 to replenish chlorine/bromine and circulate before entering.';
    } else if (totalScore >= 90) {
      tier = 'excellent';
      badgeZh = '優良 / 適合暢游 🏊‍♂️';
      badgeEn = 'Excellent / Ready to Swim 🏊‍♂️';
      descZh = '水質潔淨平衡，殺菌力與酸鹼度皆在最佳狀態！';
      descEn = 'Water is clean, balanced, and ideal for swimming!';
    } else if (totalScore >= 75) {
      tier = 'good';
      badgeZh = '良好 / 需輕微調節';
      badgeEn = 'Good / Minor Adjustment Needed';
      descZh = '整體水質良好，可依下方步驟 3 處方進行日常微調。';
      descEn = 'Overall good water quality. Follow Step 3 for minor tuning.';
    } else if (totalScore >= 60) {
      tier = 'caution';
      badgeZh = '注意 / 水質微偏';
      badgeEn = 'Caution / Slightly Imbalanced';
      descZh = '部分核心指標偏離標準，建議先完成加藥循環後再使用。';
      descEn = 'Some parameters are off-target. Adjust water before heavy use.';
    } else {
      tier = 'poor';
      badgeZh = '警告 / 水質失衡，請勿下水 ⚠️';
      badgeEn = 'Poor / Imbalanced, Do Not Swim ⚠️';
      descZh = '水質嚴重失衡或消毒不足，請勿下水！請立即依下方處方調整。';
      descEn = 'Water is severely imbalanced or unsanitary. Do not enter water!';
    }

    return {
      score: totalScore,
      tier,
      unsafeToEnter: isSanitizerDangerouslyLow,
      badgeZh,
      badgeEn,
      descZh,
      descEn,
      breakdown: {
        ph: { score: phScore, max: 30 },
        fc: { score: fcScore, max: 30 },
        ta: { score: taScore, max: 20 },
        ch: { score: chScore, max: 20 },
      },
    };
  },

  calculateTF(tempF) {
    if (tempF <= 32) return 0.0;
    if (tempF <= 37) return 0.1;
    if (tempF <= 46) return 0.2;
    if (tempF <= 53) return 0.3;
    if (tempF <= 60) return 0.4;
    if (tempF <= 66) return 0.5;
    if (tempF <= 76) return 0.6;
    if (tempF <= 84) return 0.7;
    if (tempF <= 94) return 0.8;
    return 0.9;
  },

  calculateCF(ch) {
    const safeCh = safeNum(ch, 200);
    const clamped = Math.max(safeCh, 10);
    return Math.log10(clamped) - 0.4;
  },

  calculateAF(ta, cya) {
    const safeTa = safeNum(ta, 100);
    const safeCya = safeNum(cya, 0);
    const adjTA = Math.max(safeTa - Math.max(safeCya, 0) * 0.33, 5);
    return Math.log10(adjTA);
  },

  calculateLsi(ph, tempF, ch, ta, cya, tds = 1000) {
    const safePh = safeNum(ph, 7.5);
    const safeTempF = safeNum(tempF, 82);
    const safeCh = safeNum(ch, 200);
    const safeTa = safeNum(ta, 100);
    const safeCya = safeNum(cya, 40);
    const safeTds = safeNum(tds, 1000);

    const tf = this.calculateTF(safeTempF);
    const cf = this.calculateCF(safeCh);
    const af = this.calculateAF(safeTa, safeCya);
    const tdsF = safeTds <= 1000 ? 12.1 : safeTds <= 2000 ? 12.2 : 12.3;

    const rawLsi = safePh + tf + cf + af - tdsF;
    const lsi = Math.round(rawLsi * 100) / 100;

    let status = 'balanced';
    if (lsi < -0.3) status = 'corrosive';
    else if (lsi > 0.3) status = 'scaling';

    return { lsi, status, tf, cf, af, tdsF };
  },

  /**
   * Generates dosage recommendations strictly tailored to the user's current water state,
   * pool volume (volumeGallons), and chemical inventory, formatted in 'imperial' or 'metric'.
   */
  generatePrescription(profile, test, inventory = {}, unitSystem = 'metric') {
    const recs = [];
    const rawVol = safeNum(profile && profile.volumeGallons, 1500);
    if (rawVol <= 0) return recs;
    const vol = Math.max(50, rawVol);

    const isMetric = unitSystem === 'metric';
    const specs = BodyTypeSpecs[(profile && profile.type) || 'swimSpa'] || BodyTypeSpecs.swimSpa;
    const volFactor = vol / 10000;

    const curPh = this.roundClean(safeNum(test && test.ph, 7.5), 2);
    const curTa = this.roundClean(safeNum(test && test.ta, 100), 0);
    const curCh = this.roundClean(safeNum(test && test.ch, 200), 0);
    const curCya = this.roundClean(safeNum(test && test.cya, 40), 0);
    const curSan = this.getActiveSanitizerReading(profile, test);
    const curTc = this.roundClean(safeNum(test && test.tc, curSan), 1);
    const curTempF = safeNum(test && test.tempF, 82);

    const hasChem = (id) => {
      const v = inventory && inventory[id];
      if (v && typeof v === 'object') return !!v.inStock;
      return !!v;
    };

    const hasBakingSoda = hasChem('sodium_bicarbonate');
    const hasSodaAsh = hasChem('soda_ash');
    const hasDryAcid = hasChem('dry_acid');
    const hasMuriatic = hasChem('muriatic_acid');
    const hasDichlor = hasChem('dichlor_56');
    const hasLiquidCl = hasChem('liquid_chlorine_10');
    const hasCalHypo = hasChem('cal_hypo_65');
    const hasBromineGranules = hasChem('bromine_granules');
    const hasCalcium = hasChem('calcium_chloride');
    const hasDechlor = hasChem('thiosulfate');
    const hasCyanuricAcid =
      inventory && inventory.cyanuric_acid !== undefined ? hasChem('cyanuric_acid') : true;

    const taIsLow = curTa < specs.ta.min;
    const taIsHigh = curTa > specs.ta.max;
    const targetTa = (specs.ta.min + specs.ta.max) / 2;

    // -------------------------------------------------------------------------
    // 1. TOTAL ALKALINITY (Priority 1: buffers pH)
    // -------------------------------------------------------------------------
    if (taIsLow) {
      const delta = targetTa - curTa;
      // 1.5 lbs (680.4 g) Sodium Bicarbonate raises TA by 10 ppm in 10,000 gal (68.04 g per 1 ppm)
      const doseGrams = Math.max(1, Math.round(delta * volFactor * 68.04));
      const doseZh = UnitUtil.formatWeightWithSpoons(doseGrams, isMetric, true, true);
      const doseEn = UnitUtil.formatWeightWithSpoons(doseGrams, isMetric, false, true);
      const stateTagZh = `現狀 ${curTa} ppm → 目標 ${targetTa} ppm (+${Math.round(delta)} ppm)`;
      const stateTagEn = `Current ${curTa} ppm → Target ${targetTa} ppm (+${Math.round(delta)} ppm)`;

      if (hasBakingSoda) {
        recs.push({
          priority: 1,
          type: 'action',
          param: 'Total Alkalinity (TA)',
          paramZh: '總鹼度 TA',
          paramEn: 'Total Alkalinity (TA)',
          stateTagZh,
          stateTagEn,
          nameZh: '小蘇打 (升總鹼度 TA)',
          nameEn: 'Baking Soda (Alkalinity Increaser)',
          doseStandard: doseGrams,
          doseTextZh: doseZh,
          doseTextEn: doseEn,
          instructionZh: `依目前總鹼度 ${curTa} ppm 計算，請將小蘇打溶解於冷水桶後，在水流循環時緩慢倒入以提升至標準 ${targetTa} ppm。`,
          instructionEn: `Based on current TA (${curTa} ppm), dissolve Baking Soda in a bucket of water and pour evenly around perimeter to reach ${targetTa} ppm.`,
          timeHintZh: '循環 30 分鐘',
          timeHintEn: 'run jets for 30 mins',
          waitMins: 30,
        });
      } else {
        recs.push({
          priority: 1,
          type: 'missing',
          chemKey: 'sodium_bicarbonate',
          param: 'Total Alkalinity (TA)',
          paramZh: '總鹼度 TA',
          paramEn: 'Total Alkalinity (TA)',
          stateTagZh,
          stateTagEn,
          nameZh: '小蘇打 (升總鹼度 TA)',
          nameEn: 'Baking Soda (Alkalinity Increaser)',
          shopNameZh: '小蘇打 (升總鹼度 TA)',
          shopNameEn: 'Baking Soda (Alkalinity Increaser)',
          shopSpecZh: '碳酸氫鈉 100%（泳池專賣店或賣場搜尋：小蘇打粉 / 總鹼度提升劑）',
          shopSpecEn: 'Sodium Bicarbonate 100% (Amazon / Home Depot: Pool & Spa Alkalinity Increaser)',
          neededDoseZh: doseZh,
          neededDoseEn: doseEn,
          alertTitleZh: `⚠️ 缺少藥劑：總鹼度 TA 過低 (${curTa} ppm → 目標 ${targetTa} ppm)`,
          alertTitleEn: `⚠️ Missing Chemical: Total Alkalinity too low (${curTa} ppm → Target ${targetTa} ppm)`,
          alertDescZh: `請勾選或添購【小蘇打 (升總鹼度 TA)】，依目前水量需添加約 ${doseZh}。重要提示：未調高總鹼度前請勿單獨大量加酸！`,
          alertDescEn: `Please add or purchase [Baking Soda (Alkalinity Increaser)], need approx ${doseEn} for your pool volume. Do NOT add acid before raising TA!`,
        });
      }
    } else if (taIsHigh) {
      const delta = curTa - targetTa;
      const stateTagZh = `現狀 ${curTa} ppm → 目標 ${targetTa} ppm (-${Math.round(delta)} ppm)`;
      const stateTagEn = `Current ${curTa} ppm → Target ${targetTa} ppm (-${Math.round(delta)} ppm)`;

      if (hasDryAcid || !hasMuriatic) {
        // 2.1 lbs (952.5 g) Dry Acid (93.2% NaHSO4) lowers TA by 10 ppm in 10,000 gal (95.25 g per 1 ppm)
        const doseGrams = Math.max(1, Math.round(delta * volFactor * 95.25));
        const doseZh = UnitUtil.formatWeightWithSpoons(doseGrams, isMetric, true, true);
        const doseEn = UnitUtil.formatWeightWithSpoons(doseGrams, isMetric, false, true);
        if (hasDryAcid) {
          recs.push({
            priority: 1,
            type: 'action',
            param: 'Total Alkalinity (TA)',
            paramZh: '總鹼度 TA',
            paramEn: 'Total Alkalinity (TA)',
            stateTagZh,
            stateTagEn,
            nameZh: '乾酸 (降 pH/TA)',
            nameEn: 'Dry Acid / Sodium Bisulfate (pH/TA Reducer)',
            doseStandard: doseGrams,
            doseTextZh: doseZh,
            doseTextEn: doseEn,
            instructionZh: `依目前總鹼度 ${curTa} ppm 計算，在冷水桶預溶乾酸後關閉打氣噴頭，分次倒入深水區調降至 ${targetTa} ppm（亦會同步調降 pH）。`,
            instructionEn: `Based on current TA (${curTa} ppm), pre-dissolve Dry Acid and pour in stages into deep water with aerators off to reach ${targetTa} ppm.`,
            timeHintZh: '循環 30 分鐘',
            timeHintEn: 'run jets for 30 mins',
            waitMins: 30,
          });
        } else {
          recs.push({
            priority: 1,
            type: 'missing',
            chemKey: 'dry_acid',
            param: 'Total Alkalinity (TA)',
            paramZh: '總鹼度 TA',
            paramEn: 'Total Alkalinity (TA)',
            stateTagZh,
            stateTagEn,
            nameZh: '乾酸 (降 pH/TA)',
            nameEn: 'Dry Acid / Sodium Bisulfate (pH/TA Reducer)',
            shopNameZh: '乾酸 (降 pH/TA)',
            shopNameEn: 'Dry Acid / Sodium Bisulfate (pH/TA Reducer)',
            shopSpecZh: '硫酸氫鈉 93.2% 顆粒（泳池專賣店搜尋：乾酸 / 降酸劑）',
            shopSpecEn: 'Sodium Bisulfate 93.2% Granular (Amazon / Home Depot: Pool & Spa pH & Alkalinity Decreaser)',
            neededDoseZh: doseZh,
            neededDoseEn: doseEn,
            alertTitleZh: `⚠️ 缺少藥劑：總鹼度 TA 過高 (${curTa} ppm → 目標 ${targetTa} ppm)`,
            alertTitleEn: `⚠️ Missing Chemical: Total Alkalinity too high (${curTa} ppm → Target ${targetTa} ppm)`,
            alertDescZh: `手邊缺少降酸藥劑，建議添購【乾酸 (降 pH/TA)】或【鹽酸 (降 pH/TA)】調降總鹼度，依目前水量需約 ${doseZh}。`,
            alertDescEn: `No acid available. Purchase [Dry Acid / Sodium Bisulfate (pH/TA Reducer)] or [Muriatic Acid] to reduce TA (need ~${doseEn}).`,
          });
        }
      } else {
        // 26 fl oz (768.9 mL) Muriatic Acid (31.45% HCl) lowers TA by 10 ppm in 10,000 gal (76.89 mL per 1 ppm)
        const doseMl = Math.max(1, Math.round(delta * volFactor * 76.89));
        const doseZh = UnitUtil.formatLiquidWithHousehold(doseMl, isMetric, true, true);
        const doseEn = UnitUtil.formatLiquidWithHousehold(doseMl, isMetric, false, true);
        recs.push({
          priority: 1,
          type: 'action',
          param: 'Total Alkalinity (TA)',
          paramZh: '總鹼度 TA',
          paramEn: 'Total Alkalinity (TA)',
          stateTagZh,
          stateTagEn,
          nameZh: '鹽酸 (降 pH/TA)',
          nameEn: 'Muriatic Acid',
          doseStandard: doseMl,
          doseTextZh: doseZh,
          doseTextEn: doseEn,
          instructionZh: `依目前總鹼度 ${curTa} ppm 計算，開啟水泵循環並配戴手套，分次緩慢倒入鹽酸調降至 ${targetTa} ppm。`,
          instructionEn: `Based on current TA (${curTa} ppm), pour Muriatic Acid slowly into deep end with pump running to reach ${targetTa} ppm.`,
          timeHintZh: '循環 30 分鐘',
          timeHintEn: 'run jets for 30 mins',
          waitMins: 30,
        });
      }
    }

    // -------------------------------------------------------------------------
    // 2. CALCIUM HARDNESS (Priority 2: protects heater & shell)
    // -------------------------------------------------------------------------
    const targetCh = (specs.ch.min + specs.ch.max) / 2;
    if (curCh < specs.ch.min) {
      const delta = targetCh - curCh;
      // 1.2 lbs (544.3 g) Calcium Chloride (77%-80%) raises CH by 10 ppm in 10,000 gal (54.43 g per 1 ppm)
      const doseGrams = Math.max(1, Math.round(delta * volFactor * 54.43));
      const doseZh = UnitUtil.formatWeightWithSpoons(doseGrams, isMetric, true, true);
      const doseEn = UnitUtil.formatWeightWithSpoons(doseGrams, isMetric, false, true);
      const stateTagZh = `現狀 ${curCh} ppm → 目標 ${targetCh} ppm (+${Math.round(delta)} ppm)`;
      const stateTagEn = `Current ${curCh} ppm → Target ${targetCh} ppm (+${Math.round(delta)} ppm)`;

      if (hasCalcium) {
        recs.push({
          priority: 2,
          type: 'action',
          param: 'Calcium Hardness (CH)',
          paramZh: '總硬度 CH',
          paramEn: 'Calcium Hardness (CH)',
          stateTagZh,
          stateTagEn,
          nameZh: '氯化鈣 (升硬度)',
          nameEn: 'Calcium Chloride (Hardness Increaser)',
          doseStandard: doseGrams,
          doseTextZh: doseZh,
          doseTextEn: doseEn,
          instructionZh: `依目前總硬度 ${curCh} ppm 計算，在冷水中溶解氯化鈣（溶解會放熱！），分次倒入池中提升至 ${targetCh} ppm。`,
          instructionEn: `Based on current CH (${curCh} ppm), dissolve Calcium Chloride in cold water (generates heat!) and add in stages to reach ${targetCh} ppm.`,
          timeHintZh: '循環 30 分鐘',
          timeHintEn: 'run jets for 30 mins',
          waitMins: 30,
        });
      } else {
        recs.push({
          priority: 2,
          type: 'missing',
          chemKey: 'calcium_chloride',
          param: 'Calcium Hardness (CH)',
          paramZh: '總硬度 CH',
          paramEn: 'Calcium Hardness (CH)',
          stateTagZh,
          stateTagEn,
          nameZh: '氯化鈣 (升硬度)',
          nameEn: 'Calcium Chloride (Hardness Increaser)',
          shopNameZh: '氯化鈣 (升硬度)',
          shopNameEn: 'Calcium Chloride (Hardness Increaser)',
          shopSpecZh: '氯化鈣 77%–100% 片狀或顆粒（泳池專賣店搜尋：氯化鈣 / 鈣硬度提升劑）',
          shopSpecEn: 'Calcium Chloride 77%–100% Flakes/Granules (Amazon / Home Depot: Pool Calcium Hardness Increaser)',
          neededDoseZh: doseZh,
          neededDoseEn: doseEn,
          alertTitleZh: `⚠️ 缺少藥劑：總硬度過低 (${curCh} ppm → 目標 ${targetCh} ppm)`,
          alertTitleEn: `⚠️ Missing Chemical: Calcium Hardness too low (${curCh} ppm → Target ${targetCh} ppm)`,
          alertDescZh: `請勾選或添購【氯化鈣 (升硬度)】，依目前水量需添加約 ${doseZh}。硬度過低會腐蝕加熱器與金屬管件！`,
          alertDescEn: `Please purchase [Calcium Chloride (Hardness Increaser)], need approx ${doseEn}. Low calcium corrodes heaters!`,
        });
      }
    } else if (curCh > specs.ch.max) {
      const dilutionPct = Math.min(80, Math.max(10, Math.round(((curCh - specs.ch.max) / curCh) * 100)));
      const drainGal = Math.max(1, Math.round(vol * (dilutionPct / 100)));
      const drainLiters = Math.max(1, Math.round(UnitUtil.galToL(drainGal)));
      const drainVolZh = isMetric ? `${drainLiters.toLocaleString()} L` : `${drainGal.toLocaleString()} gal`;
      const drainVolEn = isMetric ? `${drainLiters.toLocaleString()} L` : `${drainGal.toLocaleString()} gal`;

      recs.push({
        priority: 2,
        type: 'action',
        param: 'Calcium Hardness (CH)',
        paramZh: '總硬度 CH',
        paramEn: 'Calcium Hardness (CH)',
        stateTagZh: `現狀 ${curCh} ppm → 目標 ≤${specs.ch.max} ppm`,
        stateTagEn: `Current ${curCh} ppm → Target ≤${specs.ch.max} ppm`,
        nameZh: '部分排水換水稀釋',
        nameEn: 'Partial Drain & Refill',
        doseStandard: dilutionPct,
        doseTextZh: `換水約 ${dilutionPct}% (約 ${drainVolZh})`,
        doseTextEn: `${dilutionPct}% Drain (~${drainVolEn})`,
        instructionZh: `目前總硬度 ${curCh} ppm 超出上限 (${specs.ch.max} ppm)。化學藥劑無法降低鈣硬度，請依目前總水量排出約 ${drainVolZh} 並補入新鮮自來水稀釋。`,
        instructionEn: `Current CH (${curCh} ppm) exceeds ${specs.ch.max} ppm. Drain approx ${drainVolEn} (${dilutionPct}% of pool) and refill with fresh water.`,
        timeHintZh: '換水後重新循環 30 分鐘',
        timeHintEn: 'refill and circulate 30 mins',
        waitMins: 30,
      });
    }

    // -------------------------------------------------------------------------
    // 3. pH LEVEL (Priority 3: buffered by current TA)
    // -------------------------------------------------------------------------
    const targetPh = this.roundClean((specs.ph.min + specs.ph.max) / 2, 2);
    // Carbonate buffer scaling factor based on actual current TA (1.0x at TA 100 ppm)
    const taBufferFactor = Math.max(0.5, Math.min(1.8, curTa / 100));

    if (curPh > specs.ph.max) {
      const phDropDiff = this.roundClean(curPh - targetPh, 2);
      const deltaSteps = phDropDiff * 10; // number of 0.1 pH units above targetPh
      const stateTagZh = `現狀 pH ${curPh.toFixed(2)} → 目標 ${targetPh.toFixed(2)} (TA ${curTa} ppm 緩衝計算)`;
      const stateTagEn = `Current pH ${curPh.toFixed(2)} → Target ${targetPh.toFixed(2)} (at TA ${curTa} ppm)`;
      const isLargePhDrop = curPh >= 8.0 || phDropDiff >= 0.399;

      // If TA is ALSO high, Step 1 already prescribes acid to lower TA (which simultaneously lowers pH).
      if (taIsHigh && (hasDryAcid || hasMuriatic)) {
        recs.push({
          priority: 3,
          type: 'warning',
          param: 'pH Level',
          paramZh: 'pH 酸鹼值',
          paramEn: 'pH Level',
          stateTagZh,
          stateTagEn,
          nameZh: 'pH 將隨總鹼度加酸同步下降',
          nameEn: 'pH Will Drop with TA Acid Treatment',
          alertTitleZh: `ℹ️ pH 酸鹼值偏高 (${curPh.toFixed(2)}) — 勿重複疊加酸劑`,
          alertTitleEn: `ℹ️ High pH (${curPh.toFixed(2)}) — Avoid Double-Dosing Acid`,
          alertDescZh: `上方調整總鹼度 (TA ${curTa} ppm) 所加入的酸劑會同步調降 pH 值！請先完成上方加酸與 30 分鐘水泵循環後，重新檢測 pH 是否已進入 ${specs.ph.min}-${specs.ph.max}，避免一次加酸過量。`,
          alertDescEn: `The acid added above to lower TA (${curTa} ppm) will also lower pH. Circulate for 30 mins and re-test pH before adding any extra acid.`,
          waitMins: 30,
        });
      } else if (hasDryAcid || (!hasMuriatic && (!profile || profile.type !== 'pool'))) {
        // 6.0 oz (170.1 g) Dry Acid lowers pH by 0.1 unit in 10,000 gal at TA 100 ppm
        const totalDoseGrams = Math.max(1, Math.round(deltaSteps * volFactor * 170.1 * taBufferFactor));
        const firstDoseGrams = isLargePhDrop ? Math.max(1, Math.round(totalDoseGrams / 2)) : totalDoseGrams;
        const totalSimpleZh = UnitUtil.formatWeight(totalDoseGrams, isMetric);
        const totalSimpleEn = UnitUtil.formatWeight(totalDoseGrams, isMetric);
        const totalDoseZh = UnitUtil.formatWeightWithSpoons(totalDoseGrams, isMetric, true, true);
        const totalDoseEn = UnitUtil.formatWeightWithSpoons(totalDoseGrams, isMetric, false, true);
        const doseZh = isLargePhDrop
          ? `${UnitUtil.formatWeightWithSpoons(firstDoseGrams, isMetric, true, true)} (第 1/2 次)`
          : totalDoseZh;
        const doseEn = isLargePhDrop
          ? `${UnitUtil.formatWeightWithSpoons(firstDoseGrams, isMetric, false, true)} (Dose 1 of 2)`
          : totalDoseEn;
        const largeDropHintZh = isLargePhDrop
          ? ` ⚠️ 總需約 ${totalSimpleZh}，為防止酸鹼劇烈震盪損壞設備，上方已自動折半顯示『首次安全劑量』。請先投入此份量並開啟循環幫浦 1~2 小時後複測（單次調降幅度較大，請先投入 1/2 建議劑量，運轉循環幫浦 1~2 小時後複測，切勿一次全數倒入以免腐蝕設備）。`
          : '';
        const largeDropHintEn = isLargePhDrop
          ? ` ⚠️ Total needed is approx ${totalSimpleEn}. To prevent drastic pH shock and equipment damage, the dose above is halved to show the "First Safe Dose (Dose 1 of 2)". Add this amount first, run the circulation pump for 1–2 hours, and retest.`
          : '';

        if (hasDryAcid) {
          recs.push({
            priority: 3,
            type: 'action',
            param: 'pH Level',
            paramZh: 'pH 酸鹼值',
            paramEn: 'pH Level',
            stateTagZh,
            stateTagEn,
            nameZh: '乾酸 (降 pH/TA)',
            nameEn: 'Dry Acid / Sodium Bisulfate (pH/TA Reducer)',
            doseStandard: firstDoseGrams,
            totalDoseStandard: totalDoseGrams,
            doseTextZh: doseZh,
            doseTextEn: doseEn,
            instructionZh:
              (taIsLow
                ? `⚠️ 提示：目前總鹼度 TA (${curTa} ppm) 偏低，建議先補足小蘇打穩定總鹼度後，再依現狀 pH ${curPh.toFixed(2)} 分次加入乾酸調降至 ${targetPh.toFixed(2)}。`
                : `依目前 pH ${curPh.toFixed(2)} 與總鹼度 ${curTa} ppm 計算，啟動噴流循環，將乾酸分次均勻撒入池中調降至 ${targetPh.toFixed(2)}。`) +
              largeDropHintZh,
            instructionEn:
              (taIsLow
                ? `Notice: TA (${curTa} ppm) is low. Raise TA with Baking Soda first, then add Dry Acid gradually to lower pH from ${curPh.toFixed(2)} to ${targetPh.toFixed(2)}.`
                : `Based on current pH (${curPh.toFixed(2)}) and TA (${curTa} ppm), add Dry Acid gradually with jets running to reach ${targetPh.toFixed(2)}.`) +
              largeDropHintEn,
            timeHintZh: '循環 30 分鐘',
            timeHintEn: 'run jets for 30 mins',
            waitMins: 30,
          });
        } else {
          recs.push({
            priority: 3,
            type: 'missing',
            chemKey: 'dry_acid',
            param: 'pH Level',
            paramZh: 'pH 酸鹼值',
            paramEn: 'pH Level',
            stateTagZh,
            stateTagEn,
            nameZh: '乾酸 (降 pH/TA)',
            nameEn: 'Dry Acid / Sodium Bisulfate (pH/TA Reducer)',
            shopNameZh: '乾酸 (降 pH/TA)',
            shopNameEn: 'Dry Acid / Sodium Bisulfate (pH/TA Reducer)',
            shopSpecZh: '硫酸氫鈉 93.2% 顆粒（泳池專賣店搜尋：乾酸 / 降酸劑）',
            shopSpecEn: 'Sodium Bisulfate 93.2% Granular (Amazon / Home Depot: Pool & Spa pH Decreaser / Dry Acid)',
            neededDoseZh: totalDoseZh,
            neededDoseEn: totalDoseEn,
            alertTitleZh: `⚠️ 缺少藥劑：pH 酸鹼值過高 (${curPh.toFixed(2)} → 目標 ${targetPh.toFixed(2)})`,
            alertTitleEn: `⚠️ Missing Chemical: pH too high (${curPh.toFixed(2)} → Target ${targetPh.toFixed(2)})`,
            alertDescZh: `請勾選或添購【乾酸 (降 pH/TA)】或【鹽酸 (降 pH/TA)】，依目前水量與現狀需約 ${totalDoseZh}。${largeDropHintZh}`,
            alertDescEn: `Please purchase [Dry Acid / Sodium Bisulfate (pH/TA Reducer)] or [Muriatic Acid], need approx ${totalDoseEn}.${largeDropHintEn}`,
          });
        }
      } else if (hasMuriatic) {
        // 4.8 fl oz (142.0 mL) 31.45% Muriatic Acid lowers pH by 0.1 unit in 10,000 gal at TA 100 ppm
        const totalDoseMl = Math.max(1, Math.round(deltaSteps * volFactor * 142.0 * taBufferFactor));
        const firstDoseMl = isLargePhDrop ? Math.max(1, Math.round(totalDoseMl / 2)) : totalDoseMl;
        const totalSimpleZh = UnitUtil.formatVolume(totalDoseMl, isMetric, true);
        const totalSimpleEn = UnitUtil.formatVolume(totalDoseMl, isMetric, false);
        const totalDoseZh = UnitUtil.formatLiquidWithHousehold(totalDoseMl, isMetric, true, true);
        const totalDoseEn = UnitUtil.formatLiquidWithHousehold(totalDoseMl, isMetric, false, true);
        const doseZh = isLargePhDrop
          ? `${UnitUtil.formatLiquidWithHousehold(firstDoseMl, isMetric, true, true)} (第 1/2 次)`
          : totalDoseZh;
        const doseEn = isLargePhDrop
          ? `${UnitUtil.formatLiquidWithHousehold(firstDoseMl, isMetric, false, true)} (Dose 1 of 2)`
          : totalDoseEn;
        const largeDropHintZh = isLargePhDrop
          ? ` ⚠️ 總需約 ${totalSimpleZh}，為防止酸鹼劇烈震盪損壞設備，上方已自動折半顯示『首次安全劑量』。請先投入此份量並開啟循環幫浦 1~2 小時後複測（單次調降幅度較大，請先投入 1/2 建議劑量，運轉循環幫浦 1~2 小時後複測，切勿一次全數倒入以免腐蝕設備）。`
          : '';
        const largeDropHintEn = isLargePhDrop
          ? ` ⚠️ Total needed is approx ${totalSimpleEn}. To prevent drastic pH shock and equipment damage, the dose above is halved to show the "First Safe Dose (Dose 1 of 2)". Add this amount first, run the circulation pump for 1–2 hours, and retest.`
          : '';

        recs.push({
          priority: 3,
          type: 'action',
          param: 'pH Level',
          paramZh: 'pH 酸鹼值',
          paramEn: 'pH Level',
          stateTagZh,
          stateTagEn,
          nameZh: '鹽酸 (降 pH/TA)',
          nameEn: 'Muriatic Acid',
          doseStandard: firstDoseMl,
          totalDoseStandard: totalDoseMl,
          doseTextZh: doseZh,
          doseTextEn: doseEn,
          instructionZh: `依目前 pH ${curPh.toFixed(2)} 與總鹼度 ${curTa} ppm 計算，在出水口水流前分次緩慢倒入鹽酸調降至 ${targetPh.toFixed(2)}。` + largeDropHintZh,
          instructionEn: `Based on current pH (${curPh.toFixed(2)}) and TA (${curTa} ppm), add Muriatic Acid slowly in front of return jet to reach ${targetPh.toFixed(2)}.` + largeDropHintEn,
          timeHintZh: '循環 30 分鐘',
          timeHintEn: 'run jets for 30 mins',
          waitMins: 30,
        });
      } else {
        const totalDoseGrams = Math.max(1, Math.round(deltaSteps * volFactor * 170.1 * taBufferFactor));
        const totalSimpleZh = UnitUtil.formatWeight(totalDoseGrams, isMetric);
        const totalSimpleEn = UnitUtil.formatWeight(totalDoseGrams, isMetric);
        const totalDoseZh = UnitUtil.formatWeightWithSpoons(totalDoseGrams, isMetric, true, true);
        const totalDoseEn = UnitUtil.formatWeightWithSpoons(totalDoseGrams, isMetric, false, true);
        const largeDropHintZh = isLargePhDrop
          ? ` ⚠️ 總需約 ${totalSimpleZh}，為防止酸鹼劇烈震盪損壞設備，請分次先投入 1/2 建議劑量並開啟循環幫浦 1~2 小時後複測。`
          : '';
        const largeDropHintEn = isLargePhDrop
          ? ` ⚠️ Total needed is approx ${totalSimpleEn}. Add 1/2 of the recommended dose first, run the circulation pump for 1–2 hours, and retest.`
          : '';
        recs.push({
          priority: 3,
          type: 'missing',
          chemKey: 'dry_acid',
          param: 'pH Level',
          paramZh: 'pH 酸鹼值',
          paramEn: 'pH Level',
          stateTagZh,
          stateTagEn,
          nameZh: '乾酸 (降 pH/TA)',
          nameEn: 'Dry Acid / Sodium Bisulfate (pH/TA Reducer)',
          shopNameZh: '乾酸 (降 pH/TA)',
          shopNameEn: 'Dry Acid / Sodium Bisulfate (pH/TA Reducer)',
          shopSpecZh: '硫酸氫鈉 93.2% 顆粒 或 鹽酸（泳池專賣店搜尋：乾酸 / 降酸劑）',
          shopSpecEn: 'Sodium Bisulfate 93.2% or Muriatic Acid 31.45% (Amazon / Home Depot: Pool pH Decreaser)',
          neededDoseZh: totalDoseZh,
          neededDoseEn: totalDoseEn,
          alertTitleZh: `⚠️ 缺少藥劑：pH 酸鹼值過高 (${curPh.toFixed(2)} → 目標 ${targetPh.toFixed(2)})`,
          alertTitleEn: `⚠️ Missing Chemical: pH too high (${curPh.toFixed(2)} → Target ${targetPh.toFixed(2)})`,
          alertDescZh: `請添購【乾酸 (降 pH/TA)】或【鹽酸 (降 pH/TA)】調降 pH（依目前水量需約 ${totalDoseZh}）。${largeDropHintZh}`,
          alertDescEn: `Please purchase [Dry Acid / Sodium Bisulfate (pH/TA Reducer)] or [Muriatic Acid] to reduce pH (need ~${totalDoseEn}).${largeDropHintEn}`,
        });
      }
    } else if (curPh < specs.ph.min) {
      const phDiff = this.roundClean(targetPh - curPh, 2);
      const deltaSteps = phDiff * 10;
      const stateTagZh = `現狀 pH ${curPh.toFixed(2)} → 目標 ${targetPh.toFixed(2)} (TA ${curTa} ppm 緩衝計算)`;
      const stateTagEn = `Current pH ${curPh.toFixed(2)} → Target ${targetPh.toFixed(2)} (at TA ${curTa} ppm)`;
      const isLargePhRaise = phDiff >= 0.399;
      // 3.0 oz (85.05 g) Soda Ash (Na2CO3) raises pH by 0.1 unit in 10,000 gal at TA 100 ppm
      const totalDoseGrams = Math.max(1, Math.round(deltaSteps * volFactor * 85.05 * taBufferFactor));
      const firstDoseGrams = isLargePhRaise ? Math.max(1, Math.round(totalDoseGrams / 2)) : totalDoseGrams;
      const totalSimpleZh = UnitUtil.formatWeight(totalDoseGrams, isMetric);
      const totalSimpleEn = UnitUtil.formatWeight(totalDoseGrams, isMetric);
      const totalDoseZh = UnitUtil.formatWeightWithSpoons(totalDoseGrams, isMetric, true, true);
      const totalDoseEn = UnitUtil.formatWeightWithSpoons(totalDoseGrams, isMetric, false, true);
      const doseZh = isLargePhRaise
        ? `${UnitUtil.formatWeightWithSpoons(firstDoseGrams, isMetric, true, true)} (第 1/2 次)`
        : totalDoseZh;
      const doseEn = isLargePhRaise
        ? `${UnitUtil.formatWeightWithSpoons(firstDoseGrams, isMetric, false, true)} (Dose 1 of 2)`
        : totalDoseEn;
      const splitHintZh = isLargePhRaise
        ? ` ⚠️ 總需約 ${totalSimpleZh}，為防止酸鹼劇烈震盪損壞設備，上方已自動折半顯示『首次安全劑量』。請先投入此份量並開啟循環幫浦 1~2 小時後複測（建議分 2 次加入，同時注意添加純鹼會推升總鹼度 (TA)）。`
        : ' 💡 建議分 2 次加入（每次先加 1/2 劑量，運轉循環幫浦 30 分鐘～2 小時後複測），且注意添加純鹼同時會推升總鹼度 (TA)。';
      const splitHintEn = isLargePhRaise
        ? ` ⚠️ Total needed is approx ${totalSimpleEn}. To prevent drastic pH shock and equipment damage, the dose above is halved to show the "First Safe Dose (Dose 1 of 2)". Add this amount first, run the circulation pump for 1–2 hours, and retest (note: Soda Ash also raises Total Alkalinity (TA)).`
        : ' 💡 Recommended: Split into 2 additions (add 1/2 dose first, circulate for 30–120 mins and retest), and note that Soda Ash also raises Total Alkalinity (TA).';

      if (hasSodaAsh) {
        recs.push({
          priority: 3,
          type: 'action',
          param: 'pH Level',
          paramZh: 'pH 酸鹼值',
          paramEn: 'pH Level',
          stateTagZh,
          stateTagEn,
          nameZh: '純鹼 (升 pH)',
          nameEn: 'Soda Ash (pH Increaser)',
          doseStandard: firstDoseGrams,
          totalDoseStandard: totalDoseGrams,
          doseTextZh: doseZh,
          doseTextEn: doseEn,
          instructionZh: `依目前 pH ${curPh.toFixed(2)} 計算，將純鹼充分溶於冷水後平均灑於水面，提升至標準 ${targetPh.toFixed(2)}。` + splitHintZh,
          instructionEn: `Based on current pH (${curPh.toFixed(2)}), pre-dissolve Soda Ash in water and broadcast evenly to reach ${targetPh.toFixed(2)}.` + splitHintEn,
          timeHintZh: '循環 30 分鐘',
          timeHintEn: 'run jets for 30 mins',
          waitMins: 30,
        });
      } else {
        recs.push({
          priority: 3,
          type: 'missing',
          chemKey: 'soda_ash',
          param: 'pH Level',
          paramZh: 'pH 酸鹼值',
          paramEn: 'pH Level',
          stateTagZh,
          stateTagEn,
          nameZh: '純鹼 (升 pH)',
          nameEn: 'Soda Ash (pH Increaser)',
          shopNameZh: '純鹼 (升 pH)',
          shopNameEn: 'Soda Ash (pH Increaser)',
          shopSpecZh: '碳酸鈉 100%（泳池專賣店搜尋：純鹼 / 酸鹼值提升劑）',
          shopSpecEn: 'Sodium Carbonate 100% (Amazon / Home Depot: Pool & Spa pH Increaser / Soda Ash)',
          neededDoseZh: totalDoseZh,
          neededDoseEn: totalDoseEn,
          alertTitleZh: `⚠️ 缺少藥劑：pH 酸鹼值過低 (${curPh.toFixed(2)} → 目標 ${targetPh.toFixed(2)})`,
          alertTitleEn: `⚠️ Missing Chemical: pH too low (${curPh.toFixed(2)} → Target ${targetPh.toFixed(2)})`,
          alertDescZh: `請添購【純鹼 (升 pH)】以提升偏酸的水質，依目前水量需添加約 ${totalDoseZh}。${splitHintZh}`,
          alertDescEn: `Please purchase [Soda Ash (pH Increaser)] to raise acidic water, need approx ${totalDoseEn}.${splitHintEn}`,
        });
      }
    }

    // -------------------------------------------------------------------------
    // 3B. CYANURIC ACID / STABILIZER (Chlorine mode + CYA < 30 ppm)
    // -------------------------------------------------------------------------
    const isBromine = profile && profile.sanitizer === 'bromine';
    if (!isBromine && curCya < 30) {
      const targetCya = 40;
      const deltaCya = Math.max(0, targetCya - curCya);
      // 368.5 g (13 oz) per 10,000 gal raises CYA by 10 ppm
      const doseGrams = Math.max(1, Math.round((deltaCya / 10) * volFactor * 368.5));
      const doseZh = UnitUtil.formatWeightWithSpoons(doseGrams, isMetric, true, true);
      const doseEn = UnitUtil.formatWeightWithSpoons(doseGrams, isMetric, false, true);
      const stateTagZh = `現狀 CYA ${curCya} ppm → 目標 ${targetCya} ppm (+${Math.round(deltaCya)} ppm)`;
      const stateTagEn = `Current CYA ${curCya} ppm → Target ${targetCya} ppm (+${Math.round(deltaCya)} ppm)`;
      const cyaInstructionZh =
        '穩定劑溶解較慢，請緩慢倒入撇渣器 (Skimmer) 或裝入濾襪懸掛於出水口前，投藥後 24 小時內避免反洗濾桶。';
      const cyaInstructionEn =
        'Stabilizer dissolves slowly. Pour slowly into the skimmer or place in a skimmer sock in front of a return jet. Avoid backwashing the filter for 24 hours after dosing.';

      if (hasCyanuricAcid) {
        recs.push({
          priority: 3.5,
          type: 'action',
          param: 'Cyanuric Acid (CYA)',
          paramZh: '氰尿酸 (CYA)',
          paramEn: 'Cyanuric Acid (CYA)',
          stateTagZh,
          stateTagEn,
          nameZh: '氰尿酸穩定劑 (升 CYA)',
          nameEn: 'Cyanuric Acid Stabilizer (CYA Increaser)',
          doseStandard: doseGrams,
          doseTextZh: doseZh,
          doseTextEn: doseEn,
          instructionZh: cyaInstructionZh,
          instructionEn: cyaInstructionEn,
          timeHintZh: '循環 30 分鐘 (24小時內勿反洗)',
          timeHintEn: 'circulate 30 mins (no backwash for 24h)',
          waitMins: 30,
        });
      } else {
        recs.push({
          priority: 3.5,
          type: 'missing',
          chemKey: 'cyanuric_acid',
          param: 'Cyanuric Acid (CYA)',
          paramZh: '氰尿酸 (CYA)',
          paramEn: 'Cyanuric Acid (CYA)',
          stateTagZh,
          stateTagEn,
          nameZh: '氰尿酸穩定劑 (升 CYA)',
          nameEn: 'Cyanuric Acid Stabilizer (CYA Increaser)',
          shopNameZh: '氰尿酸穩定劑 (升 CYA)',
          shopNameEn: 'Cyanuric Acid Stabilizer (Pool Conditioner)',
          shopSpecZh: '氰尿酸 100% 顆粒/粉劑（泳池專賣店搜尋：氰尿酸 / 氯穩定劑）',
          shopSpecEn: 'Cyanuric Acid 100% Granular Stabilizer & Conditioner',
          neededDoseZh: doseZh,
          neededDoseEn: doseEn,
          alertTitleZh: `⚠️ 缺少藥劑：氰尿酸 CYA 過低 (${curCya} ppm → 目標 ${targetCya} ppm)`,
          alertTitleEn: `⚠️ Missing Chemical: Cyanuric Acid (CYA) too low (${curCya} ppm → Target ${targetCya} ppm)`,
          alertDescZh: `請勾選或添購【氰尿酸穩定劑 (升 CYA)】（目標 40 ppm，需約 ${doseZh}）。${cyaInstructionZh}`,
          alertDescEn: `Please purchase [Cyanuric Acid Stabilizer] (target 40 ppm, need ~${doseEn}). ${cyaInstructionEn}`,
        });
      }
    }

    // -------------------------------------------------------------------------
    // 4. SANITIZER (FC / Bromine / Combined Chlorine / CYA)
    // -------------------------------------------------------------------------
    const sanRange = isBromine ? specs.bromine : specs.fc;
    const targetSan = this.roundClean((sanRange.min + sanRange.max) / 2, 1);

    if (curSan > sanRange.max) {
      const delta = this.roundClean(curSan - sanRange.max, 1);
      const stateTagZh = `現狀 ${curSan.toFixed(1)} ppm → 目標 ≤${sanRange.max.toFixed(1)} ppm (-${delta.toFixed(1)} ppm)`;
      const stateTagEn = `Current ${curSan.toFixed(1)} ppm → Target ≤${sanRange.max.toFixed(1)} ppm (-${delta.toFixed(1)} ppm)`;

      if (hasDechlor) {
        // 0.92 oz (26.0 g) Sodium Thiosulfate neutralizes 1 ppm FC in 10,000 gal
        const doseGrams = Math.max(1, Math.round(delta * volFactor * 26.0));
        const doseZh = UnitUtil.formatWeightWithSpoons(doseGrams, isMetric, true, true);
        const doseEn = UnitUtil.formatWeightWithSpoons(doseGrams, isMetric, false, true);
        recs.push({
          priority: 4,
          type: 'action',
          param: isBromine ? 'Total Bromine' : 'Free Chlorine (FC)',
          paramZh: isBromine ? '總溴濃度 Br' : '游離氯 FC',
          paramEn: isBromine ? 'Total Bromine' : 'Free Chlorine (FC)',
          stateTagZh,
          stateTagEn,
          nameZh: '除氯劑',
          nameEn: 'Chlorine Neutralizer',
          doseStandard: doseGrams,
          doseTextZh: doseZh,
          doseTextEn: doseEn,
          instructionZh: `依目前濃度 ${curSan.toFixed(1)} ppm 計算，加入除氯劑快速中和過量消毒劑至安全範圍 (≤${sanRange.max} ppm)，或掀開保溫蓋自然散逸。`,
          instructionEn: `Based on current ${curSan.toFixed(1)} ppm, add neutralizer to reduce sanitizer down to ${sanRange.max} ppm, or open cover to dissipate.`,
          timeHintZh: '掀開保溫蓋循環 20 分鐘',
          timeHintEn: 'run jets with cover open for 20 mins',
          waitMins: 20,
        });
      } else {
        recs.push({
          priority: 4,
          type: 'warning',
          param: isBromine ? 'Total Bromine' : 'Free Chlorine (FC)',
          paramZh: isBromine ? '總溴濃度 Br' : '游離氯 FC',
          paramEn: isBromine ? 'Total Bromine' : 'Free Chlorine (FC)',
          stateTagZh,
          stateTagEn,
          nameZh: '暫停投藥並開蓋散逸',
          nameEn: 'Natural Sanitizer Dissipation',
          alertTitleZh: `ℹ️ ${isBromine ? '總溴濃度' : '游離氯'}過高 (${curSan.toFixed(1)} ppm → 目標 ${sanRange.min}-${sanRange.max} ppm)`,
          alertTitleEn: `ℹ️ High ${isBromine ? 'Bromine' : 'Free Chlorine'} (${curSan.toFixed(1)} ppm → Target ${sanRange.min}-${sanRange.max} ppm)`,
          alertDescZh: `請暫停投藥！掀開水池保溫蓋並開啟噴流循環（或勾選「除氯劑」計算中和劑量），讓消毒劑自然散逸降至標準範圍 (${sanRange.min}-${sanRange.max} ppm) 後再下水。`,
          alertDescEn: `Stop adding sanitizer! Open cover and run jets (or enable Chlorine Neutralizer in Step 2) to let levels drop to ${sanRange.min}-${sanRange.max} ppm before entering.`,
          waitMins: 20,
        });
      }
    } else if (curSan < sanRange.min) {
      const delta = this.roundClean(targetSan - curSan, 1);
      const stateTagZh = `現狀 ${curSan.toFixed(1)} ppm → 目標 ${targetSan.toFixed(1)} ppm (+${delta.toFixed(1)} ppm)`;
      const stateTagEn = `Current ${curSan.toFixed(1)} ppm → Target ${targetSan.toFixed(1)} ppm (+${delta.toFixed(1)} ppm)`;

      if (isBromine) {
        // 1.4 oz (39.7 g) Bromine Granules raises Bromine by 1 ppm in 10,000 gal
        const doseGrams = Math.max(1, Math.round(delta * volFactor * 39.7));
        const doseZh = UnitUtil.formatWeightWithSpoons(doseGrams, isMetric, true, true);
        const doseEn = UnitUtil.formatWeightWithSpoons(doseGrams, isMetric, false, true);
        if (hasBromineGranules) {
          recs.push({
            priority: 4,
            type: 'action',
            param: 'Total Bromine',
            paramZh: '總溴濃度 Br',
            paramEn: 'Total Bromine',
            stateTagZh,
            stateTagEn,
            nameZh: '溴殺菌顆粒 / 溴錠',
            nameEn: 'Bromine Granules / Tablets',
            doseStandard: doseGrams,
            doseTextZh: doseZh,
            doseTextEn: doseEn,
            instructionZh: `依目前總溴 ${curSan.toFixed(1)} ppm 計算，添加溴殺菌顆粒提升至 ${targetSan.toFixed(1)} ppm，維持穩定抑菌力。`,
            instructionEn: `Based on current Bromine (${curSan.toFixed(1)} ppm), add Bromine granules to reach ${targetSan.toFixed(1)} ppm.`,
            timeHintZh: '循環 20 分鐘',
            timeHintEn: 'run jets for 20 mins',
            waitMins: 20,
          });
        } else {
          recs.push({
            priority: 4,
            type: 'missing',
            chemKey: 'bromine_granules',
            param: 'Total Bromine',
            paramZh: '總溴濃度 Br',
            paramEn: 'Total Bromine',
            stateTagZh,
            stateTagEn,
            nameZh: '溴殺菌顆粒 / 溴錠',
            nameEn: 'Bromine Granules / Tablets',
            shopNameZh: '溴錠 / 溴殺菌顆粒 (BCDMH)',
            shopNameEn: 'Bromine Tablets / Granules (BCDMH)',
            shopSpecZh: '溴氯二甲基海因 (BCDMH) 顆粒或溴錠（泳池/Spa 專賣店搜尋：溴錠 / 溴消毒粉）',
            shopSpecEn: 'BCDMH Bromine Granules or Tablets (Amazon / Home Depot: Spa & Pool Bromine Sanitizer)',
            neededDoseZh: doseZh,
            neededDoseEn: doseEn,
            alertTitleZh: `⚠️ 缺少藥劑：總溴濃度過低 (${curSan.toFixed(1)} ppm → 目標 ${targetSan.toFixed(1)} ppm)`,
            alertTitleEn: `⚠️ Missing Chemical: Total Bromine too low (${curSan.toFixed(1)} ppm → Target ${targetSan.toFixed(1)} ppm)`,
            alertDescZh: `請勾選或添購【溴殺菌顆粒 / 溴錠】（依目前水量需約 ${doseZh}），水質缺乏消毒保護！`,
            alertDescEn: `Please purchase [Bromine Granules / Tablets] (need ~${doseEn}). Water lacks sanitation!`,
          });
        }
      } else {
        if (hasLiquidCl && !hasDichlor) {
          // 12.8 fl oz (378.5 mL) 10% Liquid Chlorine raises FC by 1 ppm in 10,000 gal
          const doseMl = Math.max(1, Math.round(delta * volFactor * 378.5));
          const doseZh = UnitUtil.formatLiquidWithHousehold(doseMl, isMetric, true, true);
          const doseEn = UnitUtil.formatLiquidWithHousehold(doseMl, isMetric, false, true);
          recs.push({
            priority: 4,
            type: 'action',
            param: 'Free Chlorine (FC)',
            paramZh: '游離氯 FC',
            paramEn: 'Free Chlorine (FC)',
            stateTagZh,
            stateTagEn,
            nameZh: '漂白水 / 次氯酸鈉 (10%)',
            nameEn: 'Bleach / Liquid Chlorine (10%)',
            doseStandard: doseMl,
            doseTextZh: doseZh,
            doseTextEn: doseEn,
            instructionZh: `依目前游離氯 ${curSan.toFixed(1)} ppm 計算，將次氯酸鈉溶液倒入出水口前方提升至 ${targetSan.toFixed(1)} ppm。`,
            instructionEn: `Based on current FC (${curSan.toFixed(1)} ppm), pour 10% liquid chlorine in front of return jets to reach ${targetSan.toFixed(1)} ppm.`,
            timeHintZh: '掀開保溫蓋循環 20 分鐘',
            timeHintEn: 'run jets with cover open for 20 mins',
            waitMins: 20,
          });
        } else if (hasDichlor) {
          // 2.4 oz (68.04 g) Dichlor 56% raises FC by 1 ppm in 10,000 gal
          const doseGrams = Math.max(1, Math.round(delta * volFactor * 68.04));
          const doseZh = UnitUtil.formatWeightWithSpoons(doseGrams, isMetric, true, true);
          const doseEn = UnitUtil.formatWeightWithSpoons(doseGrams, isMetric, false, true);
          recs.push({
            priority: 4,
            type: 'action',
            param: 'Free Chlorine (FC)',
            paramZh: '游離氯 FC',
            paramEn: 'Free Chlorine (FC)',
            stateTagZh,
            stateTagEn,
            nameZh: '二氯殺菌顆粒',
            nameEn: 'Dichlor Granules',
            doseStandard: doseGrams,
            doseTextZh: doseZh,
            doseTextEn: doseEn,
            instructionZh: `依目前游離氯 ${curSan.toFixed(1)} ppm 計算，打開保溫蓋並啟動噴流，將二氯殺菌顆粒均勻撒入水中提升至 ${targetSan.toFixed(1)} ppm。`,
            instructionEn: `Based on current FC (${curSan.toFixed(1)} ppm), sprinkle Dichlor granules over water with cover off and jets on to reach ${targetSan.toFixed(1)} ppm.`,
            timeHintZh: '掀開保溫蓋循環 20 分鐘',
            timeHintEn: 'run jets with cover open for 20 mins',
            waitMins: 20,
          });
        } else if (hasCalHypo) {
          // 2.0 oz (56.7 g) Cal-Hypo 65% raises FC by 1 ppm in 10,000 gal
          const doseGrams = Math.max(1, Math.round(delta * volFactor * 56.7));
          const doseZh = UnitUtil.formatWeightWithSpoons(doseGrams, isMetric, true, true);
          const doseEn = UnitUtil.formatWeightWithSpoons(doseGrams, isMetric, false, true);
          recs.push({
            priority: 4,
            type: 'action',
            param: 'Free Chlorine (FC)',
            paramZh: '游離氯 FC',
            paramEn: 'Free Chlorine (FC)',
            stateTagZh,
            stateTagEn,
            nameZh: '次氯酸鈣 (漂白粉 65%)',
            nameEn: 'Cal-Hypo 65% (Calcium Hypochlorite)',
            doseStandard: doseGrams,
            doseTextZh: doseZh,
            doseTextEn: doseEn,
            instructionZh: `依目前游離氯 ${curSan.toFixed(1)} ppm 計算，請先將次氯酸鈣於冷水桶中充分預溶，靜置後將上層清液沿池邊倒入提升至 ${targetSan.toFixed(1)} ppm（注意：次氯酸鈣同時會略微增加鈣硬度 CH）。`,
            instructionEn: `Based on current FC (${curSan.toFixed(1)} ppm), pre-dissolve Cal-Hypo 65% in a bucket of cool water and pour around the pool perimeter to reach ${targetSan.toFixed(1)} ppm (Note: Cal-Hypo also slightly increases Calcium Hardness).`,
            timeHintZh: '掀開保溫蓋循環 30 分鐘',
            timeHintEn: 'run jets with cover open for 30 mins',
            waitMins: 30,
          });
        } else {
          const doseGrams = Math.max(1, Math.round(delta * volFactor * 68.04));
          const doseZh = UnitUtil.formatWeightWithSpoons(doseGrams, isMetric, true, true);
          const doseEn = UnitUtil.formatWeightWithSpoons(doseGrams, isMetric, false, true);
          recs.push({
            priority: 4,
            type: 'missing',
            chemKey: 'dichlor_56',
            param: 'Free Chlorine (FC)',
            paramZh: '游離氯 FC',
            paramEn: 'Free Chlorine (FC)',
            stateTagZh,
            stateTagEn,
            nameZh: '二氯殺菌顆粒',
            nameEn: 'Dichlor Granules',
            shopNameZh: '二氯殺菌顆粒 或 漂白水 / 次氯酸鈉',
            shopNameEn: 'Dichlor Granules or Bleach / Liquid Chlorine',
            shopSpecZh: '二氯異氰尿酸鈉 56% 顆粒 或 次氯酸鈉溶液（泳池專賣店搜尋：二氯殺菌顆粒）',
            shopSpecEn: 'Sodium Dichloro-s-triazinetrione 56% (Amazon / Home Depot: Spa & Pool Dichlor Sanitizer Granules)',
            neededDoseZh: doseZh,
            neededDoseEn: doseEn,
            alertTitleZh: `⚠️ 缺少藥劑：游離氯過低 (${curSan.toFixed(1)} ppm → 目標 ${targetSan.toFixed(1)} ppm)`,
            alertTitleEn: `⚠️ Missing Chemical: Free Chlorine too low (${curSan.toFixed(1)} ppm → Target ${targetSan.toFixed(1)} ppm)`,
            alertDescZh: `請勾選或添購【二氯殺菌顆粒】、【漂白水 / 次氯酸鈉】或【次氯酸鈣】（依目前水量需約 ${doseZh}），水質缺乏消毒保護！`,
            alertDescEn: `Please purchase [Dichlor Granules], [Bleach / Liquid Chlorine], or [Cal-Hypo 65%] (need ~${doseEn}). Water lacks sanitation!`,
          });
        }
      }
    }

    // Combined Chlorine (CC = Math.max(0, TC - FC) >= 0.5 ppm) or MPS Shock fallback
    const combinedCl = !isBromine ? this.roundClean(Math.max(0, curTc - curSan), 1) : 0;
    if (
      (combinedCl >= 0.5 && hasChem('mps_shock')) ||
      (hasChem('mps_shock') && curSan < sanRange.min && !hasDichlor && !hasLiquidCl && !hasCalHypo)
    ) {
      // Standard MPS Shock dose: 16 oz (453.6 g) per 10,000 gallons
      const shockFactor = combinedCl >= 1.0 ? combinedCl : 1.0;
      const doseGrams = Math.max(5, Math.round(shockFactor * volFactor * 453.6));
      const doseZh = UnitUtil.formatWeightWithSpoons(doseGrams, isMetric, true, true);
      const doseEn = UnitUtil.formatWeightWithSpoons(doseGrams, isMetric, false, true);
      recs.push({
        priority: 4.2,
        type: 'action',
        param: 'MPS Shock',
        paramZh: '無氯氧化震盪',
        paramEn: 'Non-Chlorine Shock (MPS)',
        stateTagZh: combinedCl >= 0.5 ? `結合氯 CC ${combinedCl.toFixed(1)} ppm (TC ${curTc.toFixed(1)} - FC ${curSan.toFixed(1)})` : `氧化活化水質`,
        stateTagEn: combinedCl >= 0.5 ? `Combined Cl ${combinedCl.toFixed(1)} ppm (TC ${curTc.toFixed(1)} - FC ${curSan.toFixed(1)})` : `Shock Oxidation`,
        nameZh: '無氯震盪劑',
        nameEn: 'Non-Chlorine Shock (MPS)',
        doseStandard: doseGrams,
        doseTextZh: doseZh,
        doseTextEn: doseEn,
        instructionZh: '依目前水量計算，加入無氯震盪劑快速氧化分解水中有機結合氯（氯胺）與雜質，不增加氰尿酸。',
        instructionEn: 'Based on pool volume, add Non-Chlorine Shock (MPS) to oxidize combined chloramines and organics without raising CYA.',
        timeHintZh: '掀開保溫蓋循環 20 分鐘',
        timeHintEn: 'run jets with cover open for 20 mins',
        waitMins: 20,
      });
    }

    // High CYA (Chlorine Lock) check when CYA >= 100 ppm in Chlorine mode
    if (!isBromine && curCya >= 100) {
      const cyaDilutionPct = Math.min(80, Math.max(15, Math.round(((curCya - 50) / curCya) * 100)));
      const drainGal = Math.max(1, Math.round(vol * (cyaDilutionPct / 100)));
      const drainLiters = Math.max(1, Math.round(UnitUtil.galToL(drainGal)));
      const drainVolStr = isMetric ? `${drainLiters.toLocaleString()} L` : `${drainGal.toLocaleString()} gal`;
      recs.push({
        priority: 4.5,
        type: 'warning',
        param: 'Cyanuric Acid (CYA)',
        paramZh: '氰尿酸 CYA',
        paramEn: 'Cyanuric Acid (CYA)',
        stateTagZh: `現狀 CYA ${curCya} ppm → 理想 30-50 ppm`,
        stateTagEn: `Current CYA ${curCya} ppm → Ideal 30-50 ppm`,
        nameZh: '高氰尿酸部分換水建議',
        nameEn: 'High CYA Partial Drain Advice',
        alertTitleZh: `⚠️ 氰尿酸 CYA 過高 (${curCya} ppm) — 易發生「氯鎖現象」`,
        alertTitleEn: `⚠️ Cyanuric Acid Too High (${curCya} ppm) — Risk of Chlorine Lock`,
        alertDescZh: `氰尿酸超過 100 ppm 會大幅鈍化游離氯的殺菌力。建議部分排水約 ${cyaDilutionPct}%（約 ${drainVolStr}）並補入新鮮自來水降至 30-50 ppm，並暫時改用次氯酸鈉（漂白水）取代二氯顆粒。`,
        alertDescEn: `CYA above 100 ppm locks up free chlorine effectiveness. Partially drain ~${cyaDilutionPct}% (~${drainVolStr}) and refill with fresh water to lower CYA to 30-50 ppm.`,
        waitMins: 30,
      });
    }

    // -------------------------------------------------------------------------
    // 5. WATER MAINTENANCE & PROTECTION (Scale Inhibitor — scaled by pool volume!)
    // -------------------------------------------------------------------------
    const isHighHardness = curCh > specs.ch.max;
    const lsiRes = this.calculateLsi(curPh, curTempF, curCh, curTa, curCya);
    const isScalingLsi = lsiRes && lsiRes.status === 'scaling';
    // Standard Metal & Scale Inhibitor dose: 1 fl oz (30 mL) per 1,000 gallons (300 mL per 10,000 gallons)
    const scaleMl = Math.max(10, Math.round(volFactor * 300));
    const scaleDoseZh = UnitUtil.formatLiquidWithHousehold(scaleMl, isMetric, true, true);
    const scaleDoseEn = UnitUtil.formatLiquidWithHousehold(scaleMl, isMetric, false, true);

    if (isHighHardness || isScalingLsi) {
      const stateTagZh = `現狀 CH ${curCh} ppm / LSI ${lsiRes.lsi >= 0 ? '+' : ''}${lsiRes.lsi.toFixed(2)}`;
      const stateTagEn = `Current CH ${curCh} ppm / LSI ${lsiRes.lsi >= 0 ? '+' : ''}${lsiRes.lsi.toFixed(2)}`;
      if (hasChem('scale_inhibitor')) {
        recs.push({
          priority: 5,
          type: 'action',
          param: 'Scale & Metal Protection',
          paramZh: '防垢與金屬保護',
          paramEn: 'Scale & Metal Protection',
          stateTagZh,
          stateTagEn,
          nameZh: '水垢/金屬抑制劑',
          nameEn: 'Metal & Scale Inhibitor',
          doseStandard: scaleMl,
          doseTextZh: scaleDoseZh,
          doseTextEn: scaleDoseEn,
          instructionZh: `目前總硬度或飽和指數 (LSI ${lsiRes.lsi >= 0 ? '+' : ''}${lsiRes.lsi.toFixed(2)}) 偏高易生水垢。依目前水量加入水垢/金屬抑制劑 ${scaleDoseZh}，保護加熱器與噴嘴。`,
          instructionEn: `High hardness or scaling LSI (${lsiRes.lsi >= 0 ? '+' : ''}${lsiRes.lsi.toFixed(2)}). Add ${scaleDoseEn} Metal & Scale Inhibitor for your pool volume to prevent scale.`,
          timeHintZh: '加入後運轉 20 分鐘',
          timeHintEn: 'run jets for 20 mins',
          waitMins: 20,
        });
      } else {
        recs.push({
          priority: 5,
          type: 'missing',
          chemKey: 'scale_inhibitor',
          param: 'Scale & Metal Protection',
          paramZh: '防垢與金屬保護',
          paramEn: 'Scale & Metal Protection',
          stateTagZh,
          stateTagEn,
          nameZh: '水垢/金屬抑制劑',
          nameEn: 'Metal & Scale Inhibitor',
          shopNameZh: '水垢/金屬抑制劑',
          shopNameEn: 'Metal & Scale Inhibitor',
          shopSpecZh: '泳池與按摩池專用防垢螯合劑（泳池專賣店搜尋：水垢與金屬抑制劑）',
          shopSpecEn: 'Pool & Spa Metal & Scale Inhibitor Liquid (Amazon / Home Depot: Stain & Scale Preventer / Sequestering Agent)',
          neededDoseZh: scaleDoseZh,
          neededDoseEn: scaleDoseEn,
          alertTitleZh: `⚠️ 缺少藥劑：水質具結垢風險 (CH ${curCh} ppm / LSI ${lsiRes.lsi >= 0 ? '+' : ''}${lsiRes.lsi.toFixed(2)})`,
          alertTitleEn: `⚠️ Missing Chemical: Scaling Risk (CH ${curCh} ppm / LSI ${lsiRes.lsi >= 0 ? '+' : ''}${lsiRes.lsi.toFixed(2)})`,
          alertDescZh: `目前水質易結水垢，建議添購【水垢/金屬抑制劑】（依目前水量需約 ${scaleDoseZh}）保護加熱器與噴嘴。`,
          alertDescEn: `High scaling risk. Purchase [Metal & Scale Inhibitor] (~${scaleDoseEn} for your pool volume) to protect heater and jets.`,
        });
      }
    }

    return recs.sort((a, b) => a.priority - b.priority);
  },

  /**
   * Formats a clean, clipboard-ready Shopping List of missing chemicals
   * with strictly separated language dictionaries.
   */
  formatShoppingList(recs, profile, unitSystem = 'metric', locale = 'zh') {
    const missingItems = (recs || []).filter((r) => r.type === 'missing');
    if (missingItems.length === 0) return '';

    const isZh = locale === 'zh';
    const isMetric = unitSystem === 'metric';
    const volStr = UnitUtil.formatPoolVolume(safeNum(profile && profile.volumeGallons, 1500), isMetric, isZh);
    const now = new Date();
    const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

    // Deduplicate by chemKey or shopNameEn
    const seen = new Set();
    const uniqueMissing = [];
    missingItems.forEach((item) => {
      const key = item.chemKey || item.shopNameEn || item.nameEn;
      if (!seen.has(key)) {
        seen.add(key);
        uniqueMissing.push(item);
      }
    });

    const lines = [];
    if (isZh) {
      lines.push(`🛒 【AquaBalance Pro 水質缺藥補貨清單】`);
      lines.push(`📅 日期：${dateStr} ｜ 水池水量：${volStr}`);
      lines.push(`----------------------------------------`);
      uniqueMissing.forEach((item, idx) => {
        lines.push(`${idx + 1}. ${item.shopNameZh || item.nameZh}`);
        lines.push(`   • 規格說明：${item.shopSpecZh || item.nameZh}`);
        lines.push(`   • 本次預估用量：約 ${item.neededDoseZh || '--'}`);
      });
      lines.push(`----------------------------------------`);
      lines.push(`💡 採購提示：可於泳池設備專賣店或各大網路購物平台搜尋上述藥品名稱購買。`);
    } else {
      lines.push(`🛒 [AquaBalance Pro - Missing Chemicals Shopping List]`);
      lines.push(`📅 Date: ${dateStr} | Pool Volume: ${volStr}`);
      lines.push(`----------------------------------------`);
      uniqueMissing.forEach((item, idx) => {
        lines.push(`${idx + 1}. ${item.shopNameEn || item.nameEn}`);
        lines.push(`   • Store / Spec: ${item.shopSpecEn || item.nameEn}`);
        lines.push(`   • Estimated Dose Needed: ~${item.neededDoseEn || '--'}`);
      });
      lines.push(`----------------------------------------`);
      lines.push(`💡 Tip: Search the chemical specs above on Amazon, Home Depot, Lowe's, or local pool supply stores.`);
    }

    return lines.join('\n');
  },
};

window.safeNum = safeNum;
window.ChemistryEngine = ChemistryEngine;
window.UnitUtil = UnitUtil;
window.BodyTypeSpecs = BodyTypeSpecs;
