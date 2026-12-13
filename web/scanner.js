/**
 * AquaBalance Pro - Calibrated EASYTEST 7-Way Auto Strip Vision Engine (v4.0)
 * Features:
 * 1. Recalibrated EASYTEST 7-Way Bottle Color Chart (40 exact white-normalized stops).
 * 2. Linear-Light von Kries White Balance + Hue-Preserving Highlight Scaling
 *    (handles strong phone AWB casts on wood/grass/indoor tables without clipping orange->yellow).
 * 3. Strip-First Structural Vision (Detector A: Parallel-Edge Ribbon + 1D Matched Filter,
 *    Detector B: Normalized Blob-Lattice Backup) with physical pad/gap ratio constraints
 *    and per-pad individual center + adaptive box-size snapping.
 * 4. Local-Gradient-Aware High-Res Sampling (60% core + 15% glare/shadow trim + adjacent gap WB).
 */

const ColorUtil = {
  hexToRgb(hex) {
    const clean = String(hex || '#FFFFFF').replace('#', '').trim();
    const num = parseInt(clean, 16);
    return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
  },

  rgbToHex(r, g, b) {
    const toHex = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0').toUpperCase();
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  },

  rgbToHsv(r, g, b) {
    const rn = r / 255;
    const gn = g / 255;
    const bn = b / 255;
    const max = Math.max(rn, gn, bn);
    const min = Math.min(rn, gn, bn);
    const d = max - min;
    let h = 0;
    if (d > 1e-6) {
      if (max === rn) {
        h = ((gn - bn) / d) % 6;
      } else if (max === gn) {
        h = (bn - rn) / d + 2;
      } else {
        h = (rn - gn) / d + 4;
      }
      h *= 60;
      if (h < 0) h += 360;
    }
    const s = max === 0 ? 0 : d / max;
    return [h, s, max];
  },

  sRgbToLinear(c) {
    c = c / 255;
    return c > 0.04045 ? Math.pow((c + 0.055) / 1.055, 2.4) : c / 12.92;
  },

  linearToSrgb(l) {
    const c = l > 0.0031308 ? 1.055 * Math.pow(Math.max(0, l), 1 / 2.4) - 0.055 : 12.92 * Math.max(0, l);
    return Math.max(0, Math.min(255, Math.round(c * 255)));
  },

  rgbToLab(r, g, b) {
    const lr = this.sRgbToLinear(r);
    const lg = this.sRgbToLinear(g);
    const lb = this.sRgbToLinear(b);

    // D65 Standard Illuminant sRGB -> XYZ
    const x = (lr * 0.4124 + lg * 0.3576 + lb * 0.1805) / 0.95047;
    const y = (lr * 0.2126 + lg * 0.7152 + lb * 0.0722) / 1.00000;
    const z = (lr * 0.0193 + lg * 0.1192 + lb * 0.9505) / 1.08883;

    const f = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);

    const fx = f(x);
    const fy = f(y);
    const fz = f(z);

    const L = 116 * fy - 16;
    const a = 500 * (fx - fy);
    const b_val = 200 * (fy - fz);

    return [L, a, b_val];
  },

  deltaE(lab1, lab2) {
    const dL = lab1[0] - lab2[0];
    const da = lab1[1] - lab2[1];
    const db = lab1[2] - lab2[2];
    return Math.sqrt(dL * dL + da * da + db * db);
  },

  /**
   * Standard CIEDE2000 Perceptual Color Difference (kL=1.5 reduces wet/shadow lightness sensitivity)
   */
  deltaE2000(lab1, lab2, kL = 1.5, kC = 1.0, kH = 1.0) {
    const [L1, a1, b1] = lab1;
    const [L2, a2, b2] = lab2;

    const rad2deg = 180 / Math.PI;
    const deg2rad = Math.PI / 180;

    const C1 = Math.sqrt(a1 * a1 + b1 * b1);
    const C2 = Math.sqrt(a2 * a2 + b2 * b2);
    const C_bar = (C1 + C2) / 2;

    const C_bar7 = Math.pow(C_bar, 7);
    const pow25_7 = 6103515625; // 25^7
    const G = 0.5 * (1 - Math.sqrt(C_bar7 / (C_bar7 + pow25_7)));

    const a1_prime = (1 + G) * a1;
    const a2_prime = (1 + G) * a2;

    const C1_prime = Math.sqrt(a1_prime * a1_prime + b1 * b1);
    const C2_prime = Math.sqrt(a2_prime * a2_prime + b2 * b2);

    const calcHuePrime = (bVal, aPrime) => {
      if (Math.abs(bVal) < 1e-9 && Math.abs(aPrime) < 1e-9) return 0;
      let h = Math.atan2(bVal, aPrime) * rad2deg;
      if (h < 0) h += 360;
      return h;
    };

    const h1_prime = calcHuePrime(b1, a1_prime);
    const h2_prime = calcHuePrime(b2, a2_prime);

    const dL_prime = L2 - L1;
    const dC_prime = C2_prime - C1_prime;

    let dh_prime = 0;
    if (C1_prime * C2_prime > 1e-9) {
      const diff = h2_prime - h1_prime;
      if (Math.abs(diff) <= 180) dh_prime = diff;
      else if (diff > 180) dh_prime = diff - 360;
      else dh_prime = diff + 360;
    }

    const dH_prime = 2 * Math.sqrt(C1_prime * C2_prime) * Math.sin((dh_prime / 2) * deg2rad);

    const L_bar_prime = (L1 + L2) / 2;
    const C_bar_prime = (C1_prime + C2_prime) / 2;

    let H_bar_prime = h1_prime + h2_prime;
    if (C1_prime * C2_prime > 1e-9) {
      if (Math.abs(h1_prime - h2_prime) <= 180) {
        H_bar_prime = (h1_prime + h2_prime) / 2;
      } else if (h1_prime + h2_prime < 360) {
        H_bar_prime = (h1_prime + h2_prime + 360) / 2;
      } else {
        H_bar_prime = (h1_prime + h2_prime - 360) / 2;
      }
    }

    const T =
      1 -
      0.17 * Math.cos((H_bar_prime - 30) * deg2rad) +
      0.24 * Math.cos((2 * H_bar_prime) * deg2rad) +
      0.32 * Math.cos((3 * H_bar_prime + 6) * deg2rad) -
      0.20 * Math.cos((4 * H_bar_prime - 63) * deg2rad);

    const dTheta = 30 * Math.exp(-Math.pow((H_bar_prime - 275) / 25, 2));
    const C_bar_prime7 = Math.pow(C_bar_prime, 7);
    const RC = 2 * Math.sqrt(C_bar_prime7 / (C_bar_prime7 + pow25_7));

    const L_term = L_bar_prime - 50;
    const SL = 1 + (0.015 * L_term * L_term) / Math.sqrt(20 + L_term * L_term);
    const SC = 1 + 0.045 * C_bar_prime;
    const SH = 1 + 0.015 * C_bar_prime * T;
    const RT = -Math.sin(2 * dTheta * deg2rad) * RC;

    const termL = dL_prime / (kL * SL);
    const termC = dC_prime / (kC * SC);
    const termH = dH_prime / (kH * SH);

    return Math.sqrt(termL * termL + termC * termC + termH * termH + RT * termC * termH);
  },
};

/**
 * Recalibrated EASYTEST 7-Way (7-in-1) Official Bottle Color Chart (Top to Bottom: Pads 1 to 7)
 */
const EasyTest7in1Chart = {
  // Pad 1: Total Hardness 總硬度 (ppm) -> [0, 100, 250, 500, 1000]
  hardness: [
    { val: 0, hex: '#0061B0' },
    { val: 100, hex: '#215EB1' },
    { val: 250, hex: '#4B419E' },
    { val: 500, hex: '#69308E' },
    { val: 1000, hex: '#81357D' },
  ],
  // Pad 2: Free Chlorine 游離氯 (ppm) -> [0, 0.5, 1, 3, 5, 10]
  fc: [
    { val: 0, hex: '#F7F7F7' },
    { val: 0.5, hex: '#FAF8F9' },
    { val: 1, hex: '#FAEFF6' },
    { val: 3, hex: '#EAB3DE' },
    { val: 5, hex: '#BC7DC0' },
    { val: 10, hex: '#8C336B' },
  ],
  // Pad 3: Total Bromine 總溴 (ppm) -> [0, 1, 2, 6, 10, 20]
  bromine: [
    { val: 0, hex: '#F7F7F7' },
    { val: 1, hex: '#FBF7F8' },
    { val: 2, hex: '#FAF0F6' },
    { val: 6, hex: '#EDB2DE' },
    { val: 10, hex: '#C478BF' },
    { val: 20, hex: '#98336F' },
  ],
  // Pad 4: Total Chlorine 總氯 (ppm) -> [0, 0.5, 1, 3, 5, 10]
  tc: [
    { val: 0, hex: '#FEF885' },
    { val: 0.5, hex: '#FEFD6E' },
    { val: 1, hex: '#EFF670' },
    { val: 3, hex: '#ACE162' },
    { val: 5, hex: '#68C462' },
    { val: 10, hex: '#41B177' },
  ],
  // Pad 5: Cyanuric Acid 氰尿酸 (ppm) -> [0, 30-50 (40), 100, 150, 240]
  cya: [
    { val: 0, hex: '#FFB75E' },
    { val: 40, hex: '#FCB18C', label: '30-50' },
    { val: 100, hex: '#FDA8A6' },
    { val: 150, hex: '#FD7F89' },
    { val: 240, hex: '#E380A1' },
  ],
  // Pad 6: Total Alkalinity 總鹼度 (ppm) -> [0, 40, 80, 120, 180, 240]
  ta: [
    { val: 0, hex: '#FFFCBF' },
    { val: 40, hex: '#E8F6DA' },
    { val: 80, hex: '#C2F2DC' },
    { val: 120, hex: '#93ECF1' },
    { val: 180, hex: '#69D9EE' },
    { val: 240, hex: '#54C8E1' },
  ],
  // Pad 7: pH 酸鹼值 -> [6.2, 6.8, 7.2, 7.8, 8.4, 9.0]
  ph: [
    { val: 6.2, hex: '#F9E120' },
    { val: 6.8, hex: '#FCBC2B' },
    { val: 7.2, hex: '#F9A429' },
    { val: 7.8, hex: '#F78321' },
    { val: 8.4, hex: '#F15D32' },
    { val: 9.0, hex: '#DE413A' },
  ],
};

// Precompute RGB and CIELAB for all 40 reference stops
Object.keys(EasyTest7in1Chart).forEach((key) => {
  EasyTest7in1Chart[key].forEach((stop) => {
    stop.rgb = ColorUtil.hexToRgb(stop.hex);
    stop.lab = ColorUtil.rgbToLab(stop.rgb[0], stop.rgb[1], stop.rgb[2]);
  });
});

const PAD_KEYS_ORDER = ['hardness', 'fc', 'bromine', 'tc', 'cya', 'ta', 'ph'];
const WHITE_LAB_REF = ColorUtil.rgbToLab(246, 246, 246);

function clampVal(v, minV, maxV) {
  return Math.max(minV, Math.min(maxV, v));
}

function l1ColorDist(a, b) {
  return Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]);
}

function medianRgbList(list) {
  if (!list || list.length === 0) return [246, 246, 246];
  const rs = list.map((c) => c[0]).sort((a, b) => a - b);
  const gs = list.map((c) => c[1]).sort((a, b) => a - b);
  const bs = list.map((c) => c[2]).sort((a, b) => a - b);
  const mid = Math.floor(list.length / 2);
  return [rs[mid], gs[mid], bs[mid]];
}

/**
 * Linear-Light von Kries Chromatic Adaptation + Exposure Normalization
 * Handles extreme phone AWB color casts (e.g. cyan-blue (106,188,253) on brown wood)
 * and dim indoor shots accurately. Returns linear-light RGB gains.
 */
function computeWhiteBalanceGains(whiteRgb) {
  if (!whiteRgb || whiteRgb.length < 3) return [1, 1, 1];
  const targetLin = ColorUtil.sRgbToLinear(246);
  const lr = ColorUtil.sRgbToLinear(Math.max(35, whiteRgb[0]));
  const lg = ColorUtil.sRgbToLinear(Math.max(35, whiteRgb[1]));
  const lb = ColorUtil.sRgbToLinear(Math.max(35, whiteRgb[2]));

  return [
    clampVal(targetLin / Math.max(0.015, lr), 0.45, 9.5),
    clampVal(targetLin / Math.max(0.015, lg), 0.45, 9.5),
    clampVal(targetLin / Math.max(0.015, lb), 0.45, 9.5),
  ];
}

/**
 * Apply linear-light gains with Hue-Preserving Highlight Scaling
 * (prevents single-channel clipping from shifting orange pH -> yellow).
 */
function applyGainsToRgb([r, g, b], [gR, gG, gB]) {
  let r1 = ColorUtil.sRgbToLinear(r) * gR;
  let g1 = ColorUtil.sRgbToLinear(g) * gG;
  let b1 = ColorUtil.sRgbToLinear(b) * gB;

  const mx = Math.max(r1, g1, b1);
  if (mx > 0.985) {
    const scale = 0.985 / mx;
    r1 *= scale;
    g1 *= scale;
    b1 *= scale;
  }

  return [
    ColorUtil.linearToSrgb(r1),
    ColorUtil.linearToSrgb(g1),
    ColorUtil.linearToSrgb(b1),
  ];
}

/**
 * Specular-Safe White Balance Refinement:
 * Detects when glossy PVC plastic picks up specular tint that matte wet pads do not share,
 * and evaluates damped chromatic adaptation or matte-white pad reference to minimize
 * 7-pad CIEDE2000 chart manifold error.
 */
function refineWhiteBalanceGains(rawPads, rawPlastic) {
  const fullG = computeWhiteBalanceGains(rawPlastic);
  const gMin = Math.min(...fullG);
  const gMax = Math.max(...fullG);
  const ratio = gMax / Math.max(0.01, gMin);

  if (ratio <= 1.28) {
    return { gains: fullG, tag: 'exact-plastic' };
  }

  const weights = [1.3, 1.1, 1.1, 1.3, 1.3, 1.2, 1.3];
  const targetLin = ColorUtil.sRgbToLinear(246);
  const pLin = rawPlastic.map((c) => Math.max(0.015, ColorUtil.sRgbToLinear(Math.max(35, c))));
  const avgLin = (pLin[0] + pLin[1] + pLin[2]) / 3;
  const expGain = clampVal(targetLin / Math.max(0.04, avgLin), 0.55, 3.5);

  const candidates = [];
  for (const alpha of [0.0, 0.25, 0.45, 0.65, 0.85, 1.0]) {
    const g = [0, 1, 2].map((c) => expGain * Math.pow(fullG[c] / expGain, alpha));
    candidates.push({ gains: g, prior: (1 - alpha) * 0.45, tag: `damp-${alpha}` });
  }

  const pMax = Math.max(...rawPlastic);
  const pMin = Math.min(...rawPlastic);
  const pSat = (pMax - pMin) / Math.max(1, pMax);

  for (const idx of [1, 2]) {
    const pr = rawPads[idx];
    if (!pr) continue;
    const lum = 0.2126 * pr[0] + 0.7152 * pr[1] + 0.0722 * pr[2];
    const prMax = Math.max(...pr);
    const prMin = Math.min(...pr);
    const sat = (prMax - prMin) / Math.max(1, prMax);
    if (lum > 125 && sat < pSat - 0.06) {
      const matteWhite = pr.map((c) => Math.min(250, Math.round(c / 0.88)));
      candidates.push({ gains: computeWhiteBalanceGains(matteWhite), prior: 0.35, tag: `matte-pad-${idx}` });
    }
  }

  let best = candidates[candidates.length - 1];
  let bestCost = Infinity;
  for (const cand of candidates) {
    let wDE = 0;
    let wSum = 0;
    for (let k = 0; k < 7; k++) {
      if (!rawPads[k]) continue;
      const corr = applyGainsToRgb(rawPads[k], cand.gains);
      const m = matchColorCielab(PAD_KEYS_ORDER[k], corr);
      wDE += m.deltaE * weights[k];
      wSum += weights[k];
    }
    if (wSum <= 0) continue;
    const cost = wDE / wSum + cand.prior;
    if (cost < bestCost) {
      bestCost = cost;
      best = cand;
    }
  }

  return best;
}

/**
 * Hue-Priority CIEDE2000 Multi-Segment Curve Matching against EASYTEST 7-Way Chart
 * Minimizes wet-pad lightness shift errors and guards neutral white FC/Bromine pads.
 */
function matchColorCielab(key, [r, g, b]) {
  const chart = EasyTest7in1Chart[key];
  if (!chart || chart.length === 0) return { val: 0, nearestHex: '#FFFFFF', deltaE: 999 };

  const sampleLab = ColorUtil.rgbToLab(r, g, b);
  const isPinkScale = key === 'fc' || key === 'bromine';
  const kL = isPinkScale ? 3.5 : 3.2;
  const kC = isPinkScale ? 0.9 : 1.3;
  const kH = isPinkScale ? 0.85 : 0.75;

  // Neutral wet-paper guard for FC & Bromine (no magenta/pink tint => 0 ppm)
  if (isPinkScale) {
    const chroma = Math.hypot(sampleLab[1], sampleLab[2]);
    if (sampleLab[1] <= 0.4 && chroma < 2.0) {
      return {
        val: 0,
        nearestHex: chart[0].hex,
        deltaE: ColorUtil.deltaE2000(sampleLab, chart[0].lab, kL, kC, kH),
      };
    }
  }

  if (chart.length === 1) {
    const dE = ColorUtil.deltaE2000(sampleLab, chart[0].lab, kL, kC, kH);
    return { val: chart[0].val, nearestHex: chart[0].hex, deltaE: dE };
  }

  let bestIdx = 0;
  let bestT = 0;
  let bestDE = Infinity;

  for (let i = 0; i < chart.length - 1; i++) {
    const labA = chart[i].lab;
    const labB = chart[i + 1].lab;

    for (let step = 0; step <= 10; step++) {
      const t = step / 10;
      const interpLab = [
        labA[0] + t * (labB[0] - labA[0]),
        labA[1] + t * (labB[1] - labA[1]),
        labA[2] + t * (labB[2] - labA[2]),
      ];
      const dE = ColorUtil.deltaE2000(sampleLab, interpLab, kL, kC, kH);

      if (dE < bestDE) {
        bestDE = dE;
        bestIdx = i;
        bestT = t;
      }
    }
  }

  const stopA = chart[bestIdx];
  const stopB = chart[bestIdx + 1];
  const rawVal = stopA.val + bestT * (stopB.val - stopA.val);

  let finalVal = rawVal;
  if (key === 'ph') {
    finalVal = Math.round(rawVal * 100) / 100;
  } else if (key === 'fc' || key === 'bromine' || key === 'tc') {
    finalVal = Math.round(rawVal * 10) / 10;
  } else {
    finalVal = Math.round(rawVal);
  }

  let nearestHex = bestT <= 0.5 ? stopA.hex : stopB.hex;
  let minStopDE = Infinity;
  for (let i = 0; i < chart.length; i++) {
    const d = ColorUtil.deltaE2000(sampleLab, chart[i].lab, kL, kC, kH);
    if (d < minStopDE) {
      minStopDE = d;
      nearestHex = chart[i].hex;
    }
  }

  return { val: finalVal, nearestHex, deltaE: bestDE };
}

/**
 * Strip-First Structural Vision Engine (V4)
 * Detector A: Color-Cast-Invariant Parallel-Edge Ribbon + 1D Lattice + Per-Pad Snapping
 * Detector B: Background-Normalized Blob-Lattice Backup (for white strip on pure white paper)
 */
const AutoStripDetector = {
  samplePixel(data, width, height, x, y) {
    const x0 = clampVal(Math.floor(x), 0, width - 1);
    const y0 = clampVal(Math.floor(y), 0, height - 1);
    const x1 = Math.min(width - 1, x0 + 1);
    const y1 = Math.min(height - 1, y0 + 1);
    const fx = clampVal(x - x0, 0, 1);
    const fy = clampVal(y - y0, 0, 1);

    const i00 = (y0 * width + x0) * 4;
    const i10 = (y0 * width + x1) * 4;
    const i01 = (y1 * width + x0) * 4;
    const i11 = (y1 * width + x1) * 4;

    const w00 = (1 - fx) * (1 - fy);
    const w10 = fx * (1 - fy);
    const w01 = (1 - fx) * fy;
    const w11 = fx * fy;

    return [
      Math.round(data[i00] * w00 + data[i10] * w10 + data[i01] * w01 + data[i11] * w11),
      Math.round(data[i00 + 1] * w00 + data[i10 + 1] * w10 + data[i01 + 1] * w01 + data[i11 + 1] * w11),
      Math.round(data[i00 + 2] * w00 + data[i10 + 2] * w10 + data[i01 + 2] * w01 + data[i11 + 2] * w11),
    ];
  },

  sampleCoreFromBuffer(data, width, height, cx, cy, outerSquareSize) {
    const coreSide = Math.max(3, Math.round(outerSquareSize * 0.60));
    const half = Math.floor(coreSide / 2);
    const startX = clampVal(Math.round(cx) - half, 0, Math.max(0, width - coreSide));
    const startY = clampVal(Math.round(cy) - half, 0, Math.max(0, height - coreSide));
    const endX = Math.min(width, startX + coreSide);
    const endY = Math.min(height, startY + coreSide);

    const pixels = [];
    for (let y = startY; y < endY; y++) {
      const rowOff = y * width * 4;
      for (let x = startX; x < endX; x++) {
        const idx = rowOff + x * 4;
        const r = data[idx];
        const g = data[idx + 1];
        const b = data[idx + 2];
        const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        pixels.push({ r, g, b, lum });
      }
    }

    if (pixels.length === 0) {
      return { rgb: [128, 128, 128], stdDev: 0, lum: 128 };
    }

    pixels.sort((a, b) => a.lum - b.lum);
    const cut = Math.floor(pixels.length * 0.15);
    const valid = pixels.slice(cut, Math.max(cut + 1, pixels.length - cut));

    let sumR = 0, sumG = 0, sumB = 0, sumLum = 0;
    for (let i = 0; i < valid.length; i++) {
      sumR += valid[i].r;
      sumG += valid[i].g;
      sumB += valid[i].b;
      sumLum += valid[i].lum;
    }
    const n = valid.length;
    const meanR = sumR / n;
    const meanG = sumG / n;
    const meanB = sumB / n;

    let varSum = 0;
    for (let i = 0; i < n; i++) {
      const dr = valid[i].r - meanR;
      const dg = valid[i].g - meanG;
      const db = valid[i].b - meanB;
      varSum += (dr * dr + dg * dg + db * db) / 3;
    }

    return {
      rgb: [Math.round(meanR), Math.round(meanG), Math.round(meanB)],
      stdDev: Math.sqrt(varSum / n),
      lum: sumLum / n,
    };
  },

  /**
   * Cluster bare strip plastic RGB samples WITHOUT any saturation cutoff
   * so blue/yellow camera AWB casts are captured accurately.
   */
  clusterPlasticRgb(samples) {
    if (!samples || samples.length === 0) return [246, 246, 246];
    if (samples.length === 1) return samples[0];

    const clusters = [];
    for (let i = 0; i < samples.length; i++) {
      const s = samples[i];
      let matched = null;
      let bestDist = 42;
      for (let c = 0; c < clusters.length; c++) {
        const cl = clusters[c];
        const d = l1ColorDist(s, cl.mean);
        if (d < bestDist) {
          bestDist = d;
          matched = cl;
        }
      }
      if (matched) {
        matched.items.push(s);
        const k = matched.items.length;
        matched.mean = [
          matched.mean[0] + (s[0] - matched.mean[0]) / k,
          matched.mean[1] + (s[1] - matched.mean[1]) / k,
          matched.mean[2] + (s[2] - matched.mean[2]) / k,
        ];
      } else {
        clusters.push({ mean: [...s], items: [s] });
      }
    }

    clusters.sort((a, b) => {
      const lumA = 0.2126 * a.mean[0] + 0.7152 * a.mean[1] + 0.0722 * a.mean[2];
      const lumB = 0.2126 * b.mean[0] + 0.7152 * b.mean[1] + 0.0722 * b.mean[2];
      const scoreA = a.items.length * 10 + (lumA > 110 ? 5 : 0);
      const scoreB = b.items.length * 10 + (lumB > 110 ? 5 : 0);
      return scoreB - scoreA;
    });

    return medianRgbList(clusters[0].items);
  },

  /**
   * Unified 7-Slot Hypothesis Evaluator (with Gap Plastic Verification,
   * No-Orphan-Pad Guard, Handle Orientation Bonus & Linear-Light White Balance)
   */
  evaluateHypothesis(data, width, height, p0, p6, forcedPlasticRgb = null) {
    const dx = (p6.x - p0.x) / 6;
    const dy = (p6.y - p0.y) / 6;
    const pitch = Math.hypot(dx, dy);
    if (pitch < 7.5) return null;

    const margin = 0.20 * pitch;
    for (let k = 0; k < 7; k++) {
      const px = p0.x + k * dx;
      const py = p0.y + k * dy;
      if (px < margin || px > width - margin || py < margin || py > height - margin) {
        return null;
      }
    }

    const boxSize = Math.max(5, pitch * 0.48);
    const gapSize = Math.max(3, Math.round(boxSize * 0.50));

    // Sample 6 inter-pad gaps + 2 handle points beyond Pad 7
    const gapSamples = [];
    const bareCandidates = [];
    for (let k = 0; k < 6; k++) {
      const gx = p0.x + (k + 0.5) * dx;
      const gy = p0.y + (k + 0.5) * dy;
      if (gx >= 2 && gx < width - 2 && gy >= 2 && gy < height - 2) {
        const s = this.sampleCoreFromBuffer(data, width, height, gx, gy, gapSize);
        gapSamples.push({ ...s, x: gx, y: gy, isHandle: false });
        if (s.stdDev < 24 && s.lum > 75) bareCandidates.push(s.rgb);
      }
    }

    const handlePts = [
      { x: p0.x + 7.05 * dx, y: p0.y + 7.05 * dy },
      { x: p0.x + 7.65 * dx, y: p0.y + 7.65 * dy },
    ];
    let handlePoint = null;
    const handleSamples = [];
    for (let i = 0; i < handlePts.length; i++) {
      const hp = handlePts[i];
      if (hp.x >= 2 && hp.x < width - 2 && hp.y >= 2 && hp.y < height - 2) {
        const s = this.sampleCoreFromBuffer(data, width, height, hp.x, hp.y, gapSize);
        handleSamples.push({ ...s, x: hp.x, y: hp.y, isHandle: true });
        if (s.stdDev < 24 && s.lum > 75) {
          bareCandidates.push(s.rgb);
          if (!handlePoint) handlePoint = { x: hp.x, y: hp.y };
        }
      }
    }
    if (!handlePoint) {
      handlePoint = {
        x: clampVal(p0.x + 7.05 * dx, 3, width - 3),
        y: clampVal(p0.y + 7.05 * dy, 3, height - 3),
      };
    }

    const plasticRgb = forcedPlasticRgb || this.clusterPlasticRgb(bareCandidates.length > 0 ? bareCandidates : gapSamples.map((g) => g.rgb));
    const wbGains = computeWhiteBalanceGains(plasticRgb);

    // Verify how cleanly the 6 gaps match plasticRgb (eliminates half-pitch gap misalignment!)
    let gapConsistentCount = 0;
    let gapPenalty = 0;
    for (let i = 0; i < gapSamples.length; i++) {
      const corrGap = applyGainsToRgb(gapSamples[i].rgb, wbGains);
      const gapDE = ColorUtil.deltaE(ColorUtil.rgbToLab(...corrGap), WHITE_LAB_REF);
      if (gapDE <= 14) {
        gapConsistentCount++;
      } else {
        gapPenalty += (gapDE - 14) * 0.9;
      }
    }
    const gapRatio = gapSamples.length > 0 ? gapConsistentCount / gapSamples.length : 0;

    // Handle match bonus (helps auto-orient top vs bottom!)
    let handleBonus = 0;
    for (let i = 0; i < handleSamples.length; i++) {
      const corrH = applyGainsToRgb(handleSamples[i].rgb, wbGains);
      const hDE = ColorUtil.deltaE(ColorUtil.rgbToLab(...corrH), WHITE_LAB_REF);
      if (hDE <= 14) handleBonus += 2.8;
      else if (hDE > 24) handleBonus -= 3.5; // Colored pad sitting where handle should be!
    }

    // No-Orphan-Pad Guard: check outside slots (-1 and +7) for misplaced colored pads
    let orphanPenalty = 0;
    const tipOutside = { x: p0.x - dx, y: p0.y - dy };
    if (tipOutside.x >= 2 && tipOutside.x < width - 2 && tipOutside.y >= 2 && tipOutside.y < height - 2) {
      const sTip = this.sampleCoreFromBuffer(data, width, height, tipOutside.x, tipOutside.y, boxSize);
      const corrTip = applyGainsToRgb(sTip.rgb, wbGains);
      const tipDE = ColorUtil.deltaE(ColorUtil.rgbToLab(...corrTip), WHITE_LAB_REF);
      // Tip outside Pad 1 might be background (different) or plastic tip (white), NOT a strong pad matching Pad 1 or 7
      if (tipDE > 22 && sTip.stdDev < 18) {
        const mTipAsHardness = matchColorCielab('hardness', corrTip).deltaE;
        if (mTipAsHardness < 12) orphanPenalty += 8.0;
      }
    }

    const weights = [1.3, 0.9, 0.9, 1.3, 1.3, 1.1, 1.3];
    const padSamples = [];
    let weightedDE = 0;
    let totalWeight = 0;
    let uniformityPenalty = 0;
    let anchorContrastBonus = 0;
    let anchorMatchedCount = 0;

    for (let k = 0; k < 7; k++) {
      const px = p0.x + k * dx;
      const py = p0.y + k * dy;
      const sample = this.sampleCoreFromBuffer(data, width, height, px, py, boxSize);
      const corrRgb = applyGainsToRgb(sample.rgb, wbGains);
      const match = matchColorCielab(PAD_KEYS_ORDER[k], corrRgb);

      weightedDE += match.deltaE * weights[k];
      totalWeight += weights[k];
      uniformityPenalty += Math.max(0, sample.stdDev - 18) * 0.20;

      if (k === 0 || k === 3 || k === 4 || k === 6) {
        if (match.deltaE < 13) anchorMatchedCount++;
        const padDistToPlastic = ColorUtil.deltaE(ColorUtil.rgbToLab(...corrRgb), WHITE_LAB_REF);
        if (padDistToPlastic > 16) {
          anchorContrastBonus += 2.6;
        } else if (padDistToPlastic < 8) {
          anchorContrastBonus -= 7.0; // Anchor pad looks identical to bare plastic -> misaligned!
        }
      }

      padSamples.push({
        x: px,
        y: py,
        rawRgb: sample.rgb,
        corrRgb,
        deltaE: match.deltaE,
        val: match.val,
        stdDev: sample.stdDev,
        boxSize,
      });
    }

    const meanWeightedDE = weightedDE / totalWeight;
    const score =
      meanWeightedDE +
      uniformityPenalty +
      gapPenalty +
      orphanPenalty -
      gapRatio * 14 -
      handleBonus -
      anchorContrastBonus;

    return {
      p0: { x: p0.x, y: p0.y },
      p6: { x: p6.x, y: p6.y },
      dx,
      dy,
      pitch,
      boxSize,
      plasticRgb,
      wbGains,
      gapRatio,
      handlePoint,
      padSamples,
      meanWeightedDE,
      anchorMatchedCount,
      score,
    };
  },

  /**
   * Detector A: Color-Cast-Invariant Parallel-Edge Ribbon Finder
   */
  detectByRibbon(data, width, height) {
    const minDim = Math.min(width, height);
    const maxDim = Math.max(width, height);
    if (minDim < 32) return null;

    // 1. Edge-orientation histogram (36 bins x 5 deg)
    const bins = new Float32Array(36);
    const stride = maxDim > 200 ? 2 : 1;
    for (let y = 1; y < height - 1; y += stride) {
      for (let x = 1; x < width - 1; x += stride) {
        let maxMag = 0;
        let bestGx = 0;
        let bestGy = 0;
        for (let ch = 0; ch < 3; ch++) {
          const iL = (y * width + (x - 1)) * 4 + ch;
          const iR = (y * width + (x + 1)) * 4 + ch;
          const iU = ((y - 1) * width + x) * 4 + ch;
          const iD = ((y + 1) * width + x) * 4 + ch;
          const gx = data[iR] - data[iL];
          const gy = data[iD] - data[iU];
          const mag = Math.abs(gx) + Math.abs(gy);
          if (mag > maxMag) {
            maxMag = mag;
            bestGx = gx;
            bestGy = gy;
          }
        }
        if (maxMag < 32) continue;
        // Strip axis is perpendicular to edge gradient
        const axisDeg = ((Math.atan2(bestGy, bestGx) * 180) / Math.PI + 90 + 180) % 180;
        const bin = Math.floor(axisDeg / 5) % 36;
        bins[bin] += maxMag;
      }
    }

    // Smooth circularly and pick top orientation peaks + 0° and 90°
    const smoothed = new Float32Array(36);
    for (let i = 0; i < 36; i++) {
      smoothed[i] = 0.25 * bins[(i + 35) % 36] + 0.5 * bins[i] + 0.25 * bins[(i + 1) % 36];
    }
    const peakAngles = [];
    for (let i = 0; i < 36; i++) {
      peakAngles.push({ deg: i * 5 + 2.5, val: smoothed[i] });
    }
    peakAngles.sort((a, b) => b.val - a.val);

    const candidateAngles = [90, 0];
    for (let i = 0; i < peakAngles.length && candidateAngles.length < 10; i++) {
      const deg = peakAngles[i].deg;
      const tooClose = candidateAngles.some((a) => {
        const diff = Math.abs(a - deg);
        return Math.min(diff, 180 - diff) < 4.0;
      });
      if (!tooClose) candidateAngles.push(deg);
    }

    // 2. Parallel-edge ribbon scan across candidate angles
    const ribbonCandidates = [];
    const scanAngle = (deg, uStartOpt = null, uEndOpt = null, wStartOpt = null, wEndOpt = null, uStep = 2, vStep = 3, wStep = 2) => {
      const rad = (deg * Math.PI) / 180;
      const ax = Math.cos(rad);
      const ay = Math.sin(rad);
      const nx = -ay;
      const ny = ax;

      const corners = [
        [0, 0],
        [width - 1, 0],
        [0, height - 1],
        [width - 1, height - 1],
      ];
      let uMin = Infinity, uMax = -Infinity, vMin = Infinity, vMax = -Infinity;
      for (const [cx, cy] of corners) {
        const u = cx * nx + cy * ny;
        const v = cx * ax + cy * ay;
        if (u < uMin) uMin = u;
        if (u > uMax) uMax = u;
        if (v < vMin) vMin = v;
        if (v > vMax) vMax = v;
      }

      const minW = wStartOpt !== null ? wStartOpt : Math.max(8, Math.round(minDim * 0.04));
      const maxW = wEndOpt !== null ? wEndOpt : Math.max(minW + 4, Math.round(minDim * 0.24));
      const uLo = uStartOpt !== null ? uStartOpt : uMin + minW * 0.6;
      const uHi = uEndOpt !== null ? uEndOpt : uMax - minW * 0.6;

      // Pre-sample rotated grid for fast scanning
      const du = uStep;
      const dv = vStep;
      const nU = Math.floor((uMax - uMin) / du) + 1;
      const nV = Math.floor((vMax - vMin) / dv) + 1;
      const gridR = new Int16Array(nU * nV).fill(-1);
      const gridG = new Int16Array(nU * nV);
      const gridB = new Int16Array(nU * nV);

      for (let vi = 0; vi < nV; vi++) {
        const v = vMin + vi * dv;
        for (let ui = 0; ui < nU; ui++) {
          const u = uMin + ui * du;
          const px = Math.round(v * ax + u * nx);
          const py = Math.round(v * ay + u * ny);
          if (px >= 0 && px < width && py >= 0 && py < height) {
            const off = (py * width + px) * 4;
            const gIdx = vi * nU + ui;
            gridR[gIdx] = data[off];
            gridG[gIdx] = data[off + 1];
            gridB[gIdx] = data[off + 2];
          }
        }
      }

      let bestForAngle = null;
      for (let W = minW; W <= maxW; W += wStep) {
        const flankOff = Math.round((0.82 * W) / du);
        const innerOff = Math.max(1, Math.round((0.24 * W) / du));
        const uiStart = Math.max(0, Math.floor((uLo - uMin) / du));
        const uiEnd = Math.min(nU - 1, Math.ceil((uHi - uMin) / du));

        for (let ui = uiStart; ui <= uiEnd; ui++) {
          const uCenter = uMin + ui * du;
          const uiL = ui - flankOff;
          const uiR = ui + flankOff;
          if (uiL < 0 || uiR >= nU) continue;

          // Scan contiguous strip segment along v
          let runLen = 0;
          let bestRunLen = 0;
          let runEdgeSum = 0;
          let bestEdgeSum = 0;
          let runSpreadSum = 0;
          let bestSpreadSum = 0;
          let prevRowRgb = null;
          let runModSum = 0;
          let bestModSum = 0;

          for (let vi = 0; vi < nV; vi++) {
            const rowOff = vi * nU;
            const cIdx = rowOff + ui;
            const lIdx = rowOff + uiL;
            const rIdx = rowOff + uiR;
            if (gridR[cIdx] < 0) {
              runLen = 0;
              prevRowRgb = null;
              continue;
            }

            const cr = gridR[cIdx], cg = gridG[cIdx], cb = gridB[cIdx];
            const inL = rowOff + Math.max(0, ui - innerOff);
            const inR = rowOff + Math.min(nU - 1, ui + innerOff);
            const spread =
              gridR[inL] >= 0 && gridR[inR] >= 0
                ? Math.abs(gridR[inL] - gridR[inR]) + Math.abs(gridG[inL] - gridG[inR]) + Math.abs(gridB[inL] - gridB[inR])
                : 0;

            const jumpL =
              gridR[lIdx] >= 0
                ? Math.abs(cr - gridR[lIdx]) + Math.abs(cg - gridG[lIdx]) + Math.abs(cb - gridB[lIdx])
                : 35;
            const jumpR =
              gridR[rIdx] >= 0
                ? Math.abs(cr - gridR[rIdx]) + Math.abs(cg - gridG[rIdx]) + Math.abs(cb - gridB[rIdx])
                : 35;
            const symJump = Math.min(jumpL, jumpR);

            if (symJump > 26 && spread < 65) {
              runLen++;
              runEdgeSum += symJump;
              runSpreadSum += spread;
              if (prevRowRgb) {
                runModSum += Math.abs(cr - prevRowRgb[0]) + Math.abs(cg - prevRowRgb[1]) + Math.abs(cb - prevRowRgb[2]);
              }
              prevRowRgb = [cr, cg, cb];

              if (runLen > bestRunLen) {
                bestRunLen = runLen;
                bestEdgeSum = runEdgeSum;
                bestSpreadSum = runSpreadSum;
                bestModSum = runModSum;
              }
            } else {
              runLen = 0;
              runEdgeSum = 0;
              runSpreadSum = 0;
              runModSum = 0;
              prevRowRgb = null;
            }
          }

          const physLen = bestRunLen * dv;
          if (physLen < Math.max(3.6 * W, minDim * 0.25)) continue;

          const meanEdge = bestEdgeSum / bestRunLen;
          const meanSpread = bestSpreadSum / bestRunLen;
          const meanMod = bestModSum / Math.max(1, bestRunLen - 1);
          const uniformity = 1 / (1 + meanSpread / 24);
          const modFactor = 0.35 + Math.min(2.2, meanMod / 18);
          const score = meanEdge * uniformity * Math.sqrt(physLen) * modFactor;

          if (!bestForAngle || score > bestForAngle.score) {
            bestForAngle = { deg, uCenter, W, score, physLen };
          }
        }
      }
      return bestForAngle;
    };

    for (const deg of candidateAngles) {
      const res = scanAngle(deg, null, null, null, null, 2, 3, Math.max(2, Math.round(minDim * 0.015)));
      if (res) ribbonCandidates.push(res);
    }

    if (ribbonCandidates.length === 0) return null;
    ribbonCandidates.sort((a, b) => b.score - a.score);

    // Refine top 2 ribbon candidates and evaluate 1D 7-pad lattice on each
    let bestFullDetection = null;
    const topRibbons = ribbonCandidates.slice(0, 2);

    for (const baseR of topRibbons) {
      let refined = baseR;
      for (let dDeg = -2.0; dDeg <= 2.0; dDeg += 0.5) {
        const res = scanAngle(
          (baseR.deg + dDeg + 180) % 180,
          baseR.uCenter - 4,
          baseR.uCenter + 4,
          Math.max(8, baseR.W - 4),
          baseR.W + 4,
          1,
          2,
          2
        );
        if (res && res.score > refined.score) refined = res;
      }

      const det = this.solveLatticeOnRibbon(data, width, height, refined);
      if (det && (!bestFullDetection || det.score < bestFullDetection.score)) {
        bestFullDetection = det;
      }
    }

    return bestFullDetection;
  },

  /**
   * Extract 1D centerline profile on a refined ribbon, cluster cast-independent plasticRgb,
   * solve 7-pad lattice with physical EASYTEST pitch rules, and snap each pad individually.
   */
  solveLatticeOnRibbon(data, width, height, ribbon) {
    const rad = (ribbon.deg * Math.PI) / 180;
    const ax = Math.cos(rad);
    const ay = Math.sin(rad);
    const nx = -ay;
    const ny = ax;
    const uC = ribbon.uCenter;
    const W = ribbon.W;

    // Project image corners along strip axis v
    const corners = [
      [0, 0],
      [width - 1, 0],
      [0, height - 1],
      [width - 1, height - 1],
    ];
    let vMin = Infinity, vMax = -Infinity;
    for (const [cx, cy] of corners) {
      const v = cx * ax + cy * ay;
      if (v < vMin) vMin = v;
      if (v > vMax) vMax = v;
    }

    // Build 1D profile at 1px step
    const profile = [];
    const bgJump = [];
    const offsets = [-0.22 * W, -0.11 * W, 0, 0.11 * W, 0.22 * W];

    for (let v = Math.ceil(vMin); v <= Math.floor(vMax); v++) {
      const centerPx = v * ax + uC * nx;
      const centerPy = v * ay + uC * ny;
      if (centerPx < 2 || centerPx >= width - 2 || centerPy < 2 || centerPy >= height - 2) continue;

      const sliceSamples = [];
      for (const off of offsets) {
        const sx = v * ax + (uC + off) * nx;
        const sy = v * ay + (uC + off) * ny;
        if (sx >= 1 && sx < width - 1 && sy >= 1 && sy < height - 1) {
          sliceSamples.push(this.samplePixel(data, width, height, sx, sy));
        }
      }
      if (sliceSamples.length === 0) continue;
      const rgb = medianRgbList(sliceSamples);

      const lx = v * ax + (uC - 0.85 * W) * nx;
      const ly = v * ay + (uC - 0.85 * W) * ny;
      const rx = v * ax + (uC + 0.85 * W) * nx;
      const ry = v * ay + (uC + 0.85 * W) * ny;
      const jL = lx >= 1 && lx < width - 1 && ly >= 1 && ly < height - 1 ? l1ColorDist(rgb, this.samplePixel(data, width, height, lx, ly)) : 40;
      const jR = rx >= 1 && rx < width - 1 && ry >= 1 && ry < height - 1 ? l1ColorDist(rgb, this.samplePixel(data, width, height, rx, ry)) : 40;

      profile.push({ v, rgb, x: centerPx, y: centerPy, lum: 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2] });
      bgJump.push(Math.min(jL, jR));
    }

    if (profile.length < Math.max(40, W * 4)) return null;

    // Find longest contiguous strip extent where center differs from flanks
    let bestS = 0, bestE = profile.length - 1, curS = 0, curLen = 0, bestLen = 0;
    for (let i = 0; i < profile.length; i++) {
      if (bgJump[i] > 20) {
        if (curLen === 0) curS = i;
        curLen++;
        if (curLen > bestLen) {
          bestLen = curLen;
          bestS = curS;
          bestE = i;
        }
      } else {
        curLen = 0;
      }
    }
    if (bestLen < Math.max(36, W * 3.5)) {
      bestS = 0;
      bestE = profile.length - 1;
    }

    const strip = profile.slice(bestS, bestE + 1);
    const L = strip.length;
    if (L < 36) return null;

    // Cast-independent plasticRgb clustering (flat pixels above 35th percentile luminance)
    const lums = strip.map((p) => p.lum).sort((a, b) => a - b);
    const lumP35 = lums[Math.floor(lums.length * 0.35)];
    const flatBare = [];
    for (let i = 2; i < L - 2; i++) {
      const grad = l1ColorDist(strip[i + 2].rgb, strip[i - 2].rgb);
      if (grad < 24 && strip[i].lum >= lumP35) {
        flatBare.push(strip[i].rgb);
      }
    }
    const plasticRgb = this.clusterPlasticRgb(flatBare.length >= 4 ? flatBare : strip.map((p) => p.rgb));
    const wbGains = computeWhiteBalanceGains(plasticRgb);

    // Compute normalized 1D padDiff curve
    const normRgb = new Array(L);
    const padDiff = new Float32Array(L);
    for (let i = 0; i < L; i++) {
      const c = applyGainsToRgb(strip[i].rgb, wbGains);
      normRgb[i] = c;
      padDiff[i] = ColorUtil.deltaE(ColorUtil.rgbToLab(...c), WHITE_LAB_REF);
    }

    // Physical EASYTEST pitch bounds relative to strip width W
    const minPitch = Math.max(8, 1.12 * W);
    const maxPitch = Math.min(2.55 * W, (L - 0.5 * W) / 6);
    if (maxPitch < minPitch) return null;

    const pitchStep = Math.max(1.5, (maxPitch - minPitch) / 14);
    const posStep = Math.max(1.5, W * 0.12);
    const padMargin = Math.max(3, Math.round(0.22 * W));

    let bestCandidate = null;
    const weights = [1.3, 0.9, 0.9, 1.3, 1.3, 1.1, 1.3];

    for (let pitch = minPitch; pitch <= maxPitch; pitch += pitchStep) {
      const span = 6 * pitch;
      const maxStart = L - padMargin - span;
      for (let i0 = padMargin; i0 <= maxStart; i0 += posStep) {
        for (const dir of [1, -1]) {
          const startIdx = dir === 1 ? i0 : i0 + span;
          const stepIdx = dir * pitch;

          // Quick gap check on 1D curve before full CIEDE2000 scoring
          let gapFail = 0;
          let gapOk = 0;
          for (let k = 0; k < 6; k++) {
            const gi = Math.round(startIdx + (k + 0.5) * stepIdx);
            const d = padDiff[clampVal(gi, 0, L - 1)];
            if (d <= 14) gapOk++;
            else gapFail += (d - 14) * 0.9;
          }

          let handleBonus = 0;
          for (const mult of [7.0, 7.5]) {
            const hi = Math.round(startIdx + mult * stepIdx);
            if (hi >= 0 && hi < L) {
              if (padDiff[hi] <= 14) handleBonus += 2.8;
              else if (padDiff[hi] > 24) handleBonus -= 3.5;
            }
          }

          // Orphan pad guard before Pad 1
          let orphanPenalty = 0;
          const preTip = Math.round(startIdx - stepIdx);
          if (preTip >= 0 && preTip < L && padDiff[preTip] > 22) {
            if (matchColorCielab('hardness', normRgb[preTip]).deltaE < 12) {
              orphanPenalty += 8.0;
            }
          }

          let weightedDE = 0;
          let totalW = 0;
          let contrastBonus = 0;
          for (let k = 0; k < 7; k++) {
            const pi = clampVal(Math.round(startIdx + k * stepIdx), 0, L - 1);
            const m = matchColorCielab(PAD_KEYS_ORDER[k], normRgb[pi]);
            weightedDE += m.deltaE * weights[k];
            totalW += weights[k];

            if (k === 0 || k === 3 || k === 4 || k === 6) {
              if (padDiff[pi] > 16) contrastBonus += 2.6;
              else if (padDiff[pi] < 8) contrastBonus -= 7.0;
            }
          }

          const gapRatio = gapOk / 6;
          const fastScore =
            weightedDE / totalW +
            gapFail +
            orphanPenalty -
            gapRatio * 14 -
            handleBonus -
            contrastBonus;

          if (!bestCandidate || fastScore < bestCandidate.fastScore) {
            bestCandidate = { startIdx, stepIdx, pitch, dir, fastScore };
          }
        }
      }
    }

    if (!bestCandidate) return null;

    // Per-pad individual center & adaptive box-size snapping on the 1D padDiff curve
    const snappedIndices = [];
    const snappedPadSizes = [];
    const halfSearch = Math.round(bestCandidate.pitch * 0.34);

    for (let k = 0; k < 7; k++) {
      const predIdx = clampVal(Math.round(bestCandidate.startIdx + k * bestCandidate.stepIdx), 0, L - 1);
      const lo = Math.max(0, predIdx - halfSearch);
      const hi = Math.min(L - 1, predIdx + halfSearch);

      let peakIdx = predIdx;
      let peakDiff = padDiff[predIdx];
      for (let i = lo; i <= hi; i++) {
        if (padDiff[i] > peakDiff) {
          peakDiff = padDiff[i];
          peakIdx = i;
        }
      }

      if (peakDiff > 14) {
        const thresh = Math.max(10, peakDiff * 0.45);
        let leftB = peakIdx;
        while (leftB > lo && padDiff[leftB - 1] >= thresh) leftB--;
        let rightB = peakIdx;
        while (rightB < hi && padDiff[rightB + 1] >= thresh) rightB++;

        const centerIdx = (leftB + rightB) / 2;
        const padSpan = rightB - leftB + 1;
        snappedIndices.push({ k, idx: centerIdx, isAnchor: true });
        snappedPadSizes.push(clampVal(padSpan * 0.88, 0.48 * W, 0.85 * W));
      } else {
        snappedIndices.push({ k, idx: predIdx, isAnchor: false });
        snappedPadSizes.push(clampVal(0.62 * W, 6, bestCandidate.pitch * 0.52));
      }
    }

    // Smoothly interpolate any non-chromatic white pads (FC=0, Br=0) between snapped neighbors
    const finalIndices = snappedIndices.map((s) => s.idx);
    for (let k = 0; k < 7; k++) {
      if (snappedIndices[k].isAnchor) continue;
      let prevAnchor = -1, nextAnchor = -1;
      for (let p = k - 1; p >= 0; p--) if (snappedIndices[p].isAnchor) { prevAnchor = p; break; }
      for (let n = k + 1; n < 7; n++) if (snappedIndices[n].isAnchor) { nextAnchor = n; break; }

      if (prevAnchor >= 0 && nextAnchor >= 0) {
        const frac = (k - prevAnchor) / (nextAnchor - prevAnchor);
        finalIndices[k] = finalIndices[prevAnchor] + frac * (finalIndices[nextAnchor] - finalIndices[prevAnchor]);
      }
    }

    // Evaluate final 2D high-precision hypothesis using snapped pad positions & global plasticRgb
    const p0Snapped = strip[clampVal(Math.round(finalIndices[0]), 0, L - 1)];
    const p6Snapped = strip[clampVal(Math.round(finalIndices[6]), 0, L - 1)];
    const hyp = this.evaluateHypothesis(data, width, height, p0Snapped, p6Snapped, plasticRgb);
    if (!hyp) return null;

    // Attach individually snapped pad coordinates & adaptive box sizes!
    hyp.snappedPads = [];
    for (let k = 0; k < 7; k++) {
      const pt = strip[clampVal(Math.round(finalIndices[k]), 0, L - 1)];
      const bSize = Math.max(5, snappedPadSizes[k]);
      const sample = this.sampleCoreFromBuffer(data, width, height, pt.x, pt.y, bSize);
      const corrRgb = applyGainsToRgb(sample.rgb, hyp.wbGains);
      const match = matchColorCielab(PAD_KEYS_ORDER[k], corrRgb);
      hyp.snappedPads.push({
        x: pt.x,
        y: pt.y,
        boxSize: bSize,
        rawRgb: sample.rgb,
        val: match.val,
        deltaE: match.deltaE,
      });
    }
    hyp.stripWidth = W;
    return hyp;
  },

  /**
   * Detector B: Paper-Normalized Blob-Lattice Backup (for white strip on pure white paper)
   */
  extractBlobs(data, width, height, normGains = null) {
    const imgArea = width * height;
    const minArea = Math.max(12, Math.round(imgArea * 0.00022));
    const maxArea = Math.round(imgArea * 0.055);
    const visited = new Uint8Array(imgArea);
    const blobs = [];

    const queueX = new Int32Array(Math.min(imgArea, 65536));
    const queueY = new Int32Array(Math.min(imgArea, 65536));

    const getRgb = (off) => {
      const raw = [data[off], data[off + 1], data[off + 2]];
      return normGains ? applyGainsToRgb(raw, normGains) : raw;
    };

    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        const pIdx = y * width + x;
        if (visited[pIdx]) continue;

        const [r, g, b] = getRgb(pIdx * 4);
        const maxC = Math.max(r, g, b);
        const minC = Math.min(r, g, b);
        const chroma = maxC - minC;
        if (chroma < 22 || maxC < 40) continue;

        let head = 0, tail = 0;
        queueX[tail] = x;
        queueY[tail] = y;
        tail++;
        visited[pIdx] = 1;

        let sumX = 0, sumY = 0, sumR = 0, sumG = 0, sumB = 0;
        let count = 0;
        let minX = x, maxX = x, minY = y, maxY = y;

        while (head < tail) {
          const cx = queueX[head];
          const cy = queueY[head];
          head++;

          const [cr, cg, cb] = getRgb((cy * width + cx) * 4);
          sumX += cx;
          sumY += cy;
          sumR += cr;
          sumG += cg;
          sumB += cb;
          count++;
          if (cx < minX) minX = cx;
          if (cx > maxX) maxX = cx;
          if (cy < minY) minY = cy;
          if (cy > maxY) maxY = cy;
          if (count > maxArea) break;

          const meanR = sumR / count;
          const meanG = sumG / count;
          const meanB = sumB / count;

          const nbs = [[cx - 1, cy], [cx + 1, cy], [cx, cy - 1], [cx, cy + 1]];
          for (let k = 0; k < 4; k++) {
            const nx = nbs[k][0], ny = nbs[k][1];
            if (nx < 0 || nx >= width || ny < 0 || ny >= height) continue;
            const nIdx = ny * width + nx;
            if (visited[nIdx]) continue;

            const [nr, ng, nb] = getRgb(nIdx * 4);
            const nChroma = Math.max(nr, ng, nb) - Math.min(nr, ng, nb);
            if (nChroma < 18) continue;

            if (Math.abs(nr - cr) + Math.abs(ng - cg) + Math.abs(nb - cb) > 52) continue;
            if (Math.abs(nr - meanR) + Math.abs(ng - meanG) + Math.abs(nb - meanB) > 78) continue;

            visited[nIdx] = 1;
            if (tail < queueX.length) {
              queueX[tail] = nx;
              queueY[tail] = ny;
              tail++;
            }
          }
        }

        if (count < minArea || count > maxArea) continue;
        const bw = maxX - minX + 1;
        const bh = maxY - minY + 1;
        const aspect = bw / bh;
        if (aspect < 0.42 || aspect > 2.4) continue;
        if (count / (bw * bh) < 0.42) continue;

        const avgR = Math.round(sumR / count);
        const avgG = Math.round(sumG / count);
        const avgB = Math.round(sumB / count);
        const avgChroma = Math.max(avgR, avgG, avgB) - Math.min(avgR, avgG, avgB);
        blobs.push({
          cx: sumX / count,
          cy: sumY / count,
          avgSize: (bw + bh) / 2,
          area: count,
          chroma: avgChroma,
          strength: avgChroma * Math.sqrt(count),
        });
      }
    }

    blobs.sort((a, b) => b.strength - a.strength);
    return blobs.slice(0, 22);
  },

  detectByNormalizedBlobs(data, width, height) {
    // Sample image borders to see if background is light paper (e.g. white strip on white paper)
    const borderSamples = [];
    for (let x = 4; x < width - 4; x += Math.max(4, Math.round(width * 0.1))) {
      borderSamples.push(this.samplePixel(data, width, height, x, 4));
      borderSamples.push(this.samplePixel(data, width, height, x, height - 5));
    }
    const borderMed = medianRgbList(borderSamples);
    const borderLum = 0.2126 * borderMed[0] + 0.7152 * borderMed[1] + 0.0722 * borderMed[2];
    const normGains = borderLum > 145 ? computeWhiteBalanceGains(borderMed) : null;

    const blobs = this.extractBlobs(data, width, height, normGains);
    if (blobs.length < 2) return null;

    const anchorSlotPairs = [[0, 6], [0, 4], [0, 3], [3, 6], [4, 6], [0, 5], [1, 6]];
    const seen = new Set();
    const candidates = [];

    const addCand = (p0, p6) => {
      if (candidates.length >= 160) return;
      const key = `${Math.round(p0.x / 4)},${Math.round(p0.y / 4)}->${Math.round(p6.x / 4)},${Math.round(p6.y / 4)}`;
      if (seen.has(key)) return;
      seen.add(key);
      candidates.push([p0, p6]);
    };

    for (let s = 0; s < anchorSlotPairs.length && candidates.length < 160; s++) {
      const [u, v] = anchorSlotPairs[s];
      const slotSpan = v - u;
      for (let i = 0; i < blobs.length && candidates.length < 160; i++) {
        for (let j = i + 1; j < blobs.length && candidates.length < 160; j++) {
          const bA = blobs[i], bB = blobs[j];
          const sizeRatio = bA.avgSize / Math.max(1, bB.avgSize);
          if (sizeRatio < 0.45 || sizeRatio > 2.2) continue;

          const dist = Math.hypot(bB.cx - bA.cx, bB.cy - bA.cy);
          const avgSize = (bA.avgSize + bB.avgSize) / 2;
          const pitch = dist / slotSpan;
          if (pitch < 7.5) continue;
          // Enforce physical EASYTEST pad-to-pitch ratio (prevents half-pitch aliasing!)
          if (pitch < 1.25 * avgSize || pitch > 2.65 * avgSize) continue;

          const dxF = (bB.cx - bA.cx) / slotSpan;
          const dyF = (bB.cy - bA.cy) / slotSpan;
          addCand({ x: bA.cx - u * dxF, y: bA.cy - u * dyF }, { x: bA.cx + (6 - u) * dxF, y: bA.cy + (6 - u) * dyF });

          const dxR = (bA.cx - bB.cx) / slotSpan;
          const dyR = (bA.cy - bB.cy) / slotSpan;
          addCand({ x: bB.cx - u * dxR, y: bB.cy - u * dyR }, { x: bB.cx + (6 - u) * dxR, y: bB.cy + (6 - u) * dyR });
        }
      }
    }

    let bestHyp = null;
    for (const [p0, p6] of candidates) {
      const hyp = this.evaluateHypothesis(data, width, height, p0, p6);
      if (hyp && (!bestHyp || hyp.score < bestHyp.score)) {
        bestHyp = hyp;
      }
    }
    return bestHyp;
  },

  /**
   * Main entry: Detect EASYTEST 7-Way strip in RGBA pixel buffer
   */
  detect(data, width, height) {
    if (!data || width < 16 || height < 16) {
      return {
        p0: { x: 0.5, y: 0.14 },
        p6: { x: 0.5, y: 0.74 },
        pads: PAD_KEYS_ORDER.map((_, idx) => ({ x: 0.5, y: 0.14 + idx * 0.10, boxSizeNorm: 0.06, val: 0, deltaE: 50 })),
        whitePoint: { x: 0.5, y: 0.86 },
        whiteRgb: [245, 245, 245],
        hasNeutralWhite: false,
        wbGains: [1, 1, 1],
        pitchNorm: 0.10,
        pitchPx: 12,
        boxSizeNorm: 0.06,
        angleRad: Math.PI / 2,
        confidence: 20,
        meanWeightedDE: 50,
        isFallback: true,
      };
    }

    const ribbonHyp = this.detectByRibbon(data, width, height);
    const blobHyp = this.detectByNormalizedBlobs(data, width, height);

    let bestHyp = null;
    if (ribbonHyp && blobHyp) {
      bestHyp = ribbonHyp.score <= blobHyp.score + 1.5 ? ribbonHyp : blobHyp;
    } else {
      bestHyp = ribbonHyp || blobHyp;
    }

    let isFallback = false;
    if (!bestHyp) {
      isFallback = true;
      const p0 = { x: width * 0.5, y: height * 0.14 };
      const p6 = { x: width * 0.5, y: height * 0.74 };
      bestHyp = this.evaluateHypothesis(data, width, height, p0, p6);
    } else if (bestHyp.meanWeightedDE > 18 || bestHyp.anchorMatchedCount < 2 || bestHyp.gapRatio < 0.33) {
      isFallback = true;
    }

    if (!bestHyp) {
      return {
        p0: { x: 0.5, y: 0.14 },
        p6: { x: 0.5, y: 0.74 },
        pads: PAD_KEYS_ORDER.map((_, idx) => ({ x: 0.5, y: 0.14 + idx * 0.10, boxSizeNorm: 0.06, val: 0, deltaE: 50 })),
        whitePoint: { x: 0.5, y: 0.86 },
        whiteRgb: [245, 245, 245],
        hasNeutralWhite: false,
        wbGains: [1, 1, 1],
        pitchNorm: 0.10,
        pitchPx: Math.max(8, Math.round(height * 0.10)),
        boxSizeNorm: 0.06,
        angleRad: Math.PI / 2,
        confidence: 20,
        meanWeightedDE: 50,
        isFallback: true,
      };
    }

    const padList = bestHyp.snappedPads || bestHyp.padSamples;
    let finalWbGains = bestHyp.wbGains;
    let finalMeanDE = bestHyp.meanWeightedDE;
    const refined = refineWhiteBalanceGains(
      padList.map((p) => p.rawRgb),
      bestHyp.plasticRgb
    );
    const useRefinedGains = refined && refined.tag !== 'exact-plastic' && refined.tag !== 'damp-1';
    if (useRefinedGains) {
      finalWbGains = refined.gains;
    }

    const padWeights = [1.3, 0.9, 0.9, 1.3, 1.3, 1.1, 1.3];
    let recomputedWDE = 0;
    let recomputedWSum = 0;
    const normPads = padList.map((p, idx) => {
      let val = p.val;
      let deltaE = p.deltaE;
      if (useRefinedGains && p.rawRgb) {
        const corr = applyGainsToRgb(p.rawRgb, finalWbGains);
        const m = matchColorCielab(PAD_KEYS_ORDER[idx], corr);
        val = m.val;
        deltaE = m.deltaE;
      }
      recomputedWDE += deltaE * padWeights[idx];
      recomputedWSum += padWeights[idx];
      return {
        x: p.x / width,
        y: p.y / height,
        boxSizeNorm: (p.boxSize || bestHyp.boxSize) / Math.max(width, height),
        val,
        deltaE,
      };
    });
    if (useRefinedGains && recomputedWSum > 0) {
      finalMeanDE = recomputedWDE / recomputedWSum;
    }

    const angleRad = Math.atan2(bestHyp.dy, bestHyp.dx);
    const confidence = clampVal(
      Math.round(98 - finalMeanDE * 1.9 + bestHyp.gapRatio * 10),
      15,
      99
    );

    return {
      p0: { x: bestHyp.p0.x / width, y: bestHyp.p0.y / height },
      p6: { x: bestHyp.p6.x / width, y: bestHyp.p6.y / height },
      pads: normPads,
      whitePoint: {
        x: bestHyp.handlePoint.x / width,
        y: bestHyp.handlePoint.y / height,
      },
      whiteRgb: bestHyp.plasticRgb,
      hasNeutralWhite: bestHyp.gapRatio >= 0.5,
      wbGains: finalWbGains,
      pitchNorm: bestHyp.pitch / Math.max(width, height),
      pitchPx: bestHyp.pitch,
      boxSizeNorm: bestHyp.boxSize / Math.max(width, height),
      angleRad,
      confidence,
      meanWeightedDE: finalMeanDE,
      isFallback,
    };
  },
};

const StripScanner = {
  canvas: null,
  ctx: null,
  overlay: null,
  loadedImage: null,
  hiResCanvas: null,
  hiResData: null,
  hiResW: 0,
  hiResH: 0,

  // Auto-detection result state (pure full-auto, no manual adjustment)
  autoDetection: null,
  isScanning: false,
  _scanToken: 0,
  _scanTimer: null,
  useWhiteBalance: true,
  whiteRef: {
    id: 'white',
    x: 0.5,
    y: 0.86,
    rgb: [248, 248, 248],
    hex: '#F8F8F8',
    wbGains: [1, 1, 1],
  },

  // Preview coordinates & dynamic box geometry on unrotated canvas (normalized 0..1)
  previewPadCoords: [],
  previewPadBoxes: [],
  previewStripAngleRad: Math.PI / 2,
  previewBoxRotDeg: 0,
  previewLabelNormal: { x: 1, y: 0 },
  previewWhiteCoord: { x: 0.5, y: 0.86 },

  // EASYTEST 7-Way vertical order (top to bottom: Pads 1 to 7)
  pads: [
    { id: 'hardness', key: 'hardness', num: 1, shortZh: '硬度', shortEn: 'TH', nameZh: '1. 總硬度', nameEn: '1. Total Hardness', x: 0.5, y: 0.14, color: '#215EB1', hex: '#215EB1', matchColor: '#215EB1', val: 100, unit: 'ppm', step: 20 },
    { id: 'fc', key: 'fc', num: 2, shortZh: '游離氯', shortEn: 'FC', nameZh: '2. 游離氯 (FC)', nameEn: '2. Free Chlorine', x: 0.5, y: 0.24, color: '#EAB3DE', hex: '#EAB3DE', matchColor: '#EAB3DE', val: 3.0, unit: 'ppm', step: 0.5 },
    { id: 'bromine', key: 'bromine', num: 3, shortZh: '總溴', shortEn: 'Br', nameZh: '3. 總溴 (Br)', nameEn: '3. Total Bromine', x: 0.5, y: 0.34, color: '#FAF0F6', hex: '#FAF0F6', matchColor: '#FAF0F6', val: 2.0, unit: 'ppm', step: 0.5 },
    { id: 'tc', key: 'tc', num: 4, shortZh: '總氯', shortEn: 'TC', nameZh: '4. 總氯 (TC)', nameEn: '4. Total Chlorine', x: 0.5, y: 0.44, color: '#ACE162', hex: '#ACE162', matchColor: '#ACE162', val: 3.0, unit: 'ppm', step: 0.5 },
    { id: 'cya', key: 'cya', num: 5, shortZh: '氰尿酸', shortEn: 'CYA', nameZh: '5. 氰尿酸 (CYA)', nameEn: '5. Cyanuric Acid', x: 0.5, y: 0.54, color: '#FCB18C', hex: '#FCB18C', matchColor: '#FCB18C', val: 40, unit: 'ppm', step: 5 },
    { id: 'ta', key: 'ta', num: 6, shortZh: '總鹼度', shortEn: 'TA', nameZh: '6. 總鹼度 (TA)', nameEn: '6. Total Alkalinity', x: 0.5, y: 0.64, color: '#C2F2DC', hex: '#C2F2DC', matchColor: '#C2F2DC', val: 80, unit: 'ppm', step: 5 },
    { id: 'ph', key: 'ph', num: 7, shortZh: 'pH', shortEn: 'pH', nameZh: '7. pH 酸鹼值', nameEn: '7. pH Level', x: 0.5, y: 0.74, color: '#F9A429', hex: '#F9A429', matchColor: '#F9A429', val: 7.2, unit: '', step: 0.05 },
  ],

  matchColorCielab(key, rgb) {
    return matchColorCielab(key, rgb);
  },

  initModal() {
    this.canvas = document.getElementById('scanner-canvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d', { willReadFrequently: true });
    this.overlay = document.getElementById('sampler-overlay');

    const box = document.getElementById('scanner-canvas-box');
    const w = box ? (box.clientWidth || 340) : 340;
    const h = box ? (box.clientHeight || 290) : 290;
    this.canvas.width = w;
    this.canvas.height = h;

    this.bindControls();

    if (!this.loadedImage) {
      this.renderIdleState();
    } else if (this.autoDetection && !this.autoDetection.isFallback) {
      const idleEl = document.getElementById('scanner-idle-placeholder');
      const retryEl = document.getElementById('scanner-retry-box');
      const gridEl = document.getElementById('sampled-preview-grid');
      const applyBtn = document.getElementById('modal-apply-scan-btn');
      if (idleEl) idleEl.style.display = 'none';
      if (retryEl) retryEl.style.display = 'none';
      this.renderPhotoPreview();
      this.sampleAllFromHighRes();
      this.renderAutoOverlay();
      this.updateAutoStatusUI();
      this.renderPreviewGrid();
      if (gridEl) gridEl.style.display = '';
      if (applyBtn) applyBtn.style.display = '';
    } else {
      this.renderFailureState();
    }
  },

  bindControls() {
    const handleFile = (e) => {
      if (e.target.files && e.target.files[0]) {
        this.handlePhotoFile(e.target.files[0]);
        e.target.value = '';
      }
    };

    const camInput = document.getElementById('modal-strip-camera-input');
    if (camInput && !camInput.dataset.bound) {
      camInput.dataset.bound = 'true';
      camInput.addEventListener('change', handleFile);
    }

    const fileInput = document.getElementById('modal-strip-input');
    if (fileInput && !fileInput.dataset.bound) {
      fileInput.dataset.bound = 'true';
      fileInput.addEventListener('change', handleFile);
    }

    const applyBtn = document.getElementById('modal-apply-scan-btn');
    if (applyBtn && !applyBtn.dataset.bound) {
      applyBtn.dataset.bound = 'true';
      applyBtn.addEventListener('click', () => {
        this.applyValues();
      });
    }
  },

  renderIdleState() {
    if (this.ctx && this.canvas) {
      this.ctx.fillStyle = '#0f1719';
      this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }
    if (this.overlay) this.overlay.innerHTML = '';

    const idleEl = document.getElementById('scanner-idle-placeholder');
    const statusEl = document.getElementById('scanner-auto-status');
    const retryEl = document.getElementById('scanner-retry-box');
    const gridEl = document.getElementById('sampled-preview-grid');
    const applyBtn = document.getElementById('modal-apply-scan-btn');

    if (idleEl) idleEl.style.display = 'flex';
    if (statusEl) statusEl.style.display = 'none';
    if (retryEl) retryEl.style.display = 'none';
    if (gridEl) {
      gridEl.innerHTML = '';
      gridEl.style.display = 'none';
    }
    if (applyBtn) applyBtn.style.display = 'none';
  },

  renderFailureState() {
    if (this.overlay) this.overlay.innerHTML = '';

    const idleEl = document.getElementById('scanner-idle-placeholder');
    const statusEl = document.getElementById('scanner-auto-status');
    const retryEl = document.getElementById('scanner-retry-box');
    const retryTextEl = document.getElementById('scanner-retry-text');
    const gridEl = document.getElementById('sampled-preview-grid');
    const applyBtn = document.getElementById('modal-apply-scan-btn');

    if (idleEl) idleEl.style.display = 'none';
    if (statusEl) statusEl.style.display = 'none';
    if (gridEl) {
      gridEl.innerHTML = '';
      gridEl.style.display = 'none';
    }
    if (applyBtn) applyBtn.style.display = 'none';

    if (this.ctx && this.canvas) {
      const w = this.canvas.width;
      const h = this.canvas.height;
      this.ctx.fillStyle = '#0f1719';
      this.ctx.fillRect(0, 0, w, h);

      if (this.loadedImage) {
        const imgW = this.loadedImage.width || this.hiResW || 1;
        const imgH = this.loadedImage.height || this.hiResH || 1;
        const scale = Math.min(w / imgW, h / imgH);
        const dw = imgW * scale;
        const dh = imgH * scale;
        const dx = (w - dw) / 2;
        const dy = (h - dh) / 2;
        this.ctx.drawImage(this.loadedImage, dx, dy, dw, dh);
      }
    }

    const isZh = !window.App || window.App.locale === 'zh';
    if (retryTextEl) {
      retryTextEl.textContent = isZh ? '請重拍，試紙完整入鏡即可' : 'Please retake — keep the entire strip in frame';
    }
    if (retryEl) retryEl.style.display = 'flex';
  },

  handlePhotoFile(file) {
    if (!file) return;
    const onLoadError = () => {
      this.isScanning = false;
      this.loadedImage = null;
      this.autoDetection = { isFallback: true };
      this.renderFailureState();
      if (window.App && typeof window.App.showToast === 'function') {
        const isZh = window.App.locale === 'zh';
        window.App.showToast(isZh ? '⚠️ 請重拍，試紙完整入鏡即可' : '⚠️ Please retake — keep the entire strip in frame');
      }
    };

    if (typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
      let objUrl = null;
      try {
        objUrl = URL.createObjectURL(file);
        const img = new Image();
        img.onload = () => {
          try { URL.revokeObjectURL(objUrl); } catch (e) {}
          this.runAutoScan(img);
        };
        img.onerror = () => {
          try { URL.revokeObjectURL(objUrl); } catch (e) {}
          onLoadError();
        };
        img.src = objUrl;
        return;
      } catch (e) {
        if (objUrl) {
          try { URL.revokeObjectURL(objUrl); } catch (ignored) {}
        }
      }
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => this.runAutoScan(img);
      img.onerror = onLoadError;
      img.src = event.target.result;
    };
    reader.onerror = onLoadError;
    reader.readAsDataURL(file);
  },

  triggerScanBeamAnimation() {
    const beam = document.getElementById('auto-scan-beam');
    if (!beam) return;
    beam.classList.remove('scanning-active');
    void beam.offsetWidth;
    beam.classList.add('scanning-active');
  },

  runAutoScan(imgOrCanvas) {
    try {
      const srcW = (imgOrCanvas && (imgOrCanvas.naturalWidth || imgOrCanvas.width)) || 0;
      const srcH = (imgOrCanvas && (imgOrCanvas.naturalHeight || imgOrCanvas.height)) || 0;
      if (srcW <= 0 || srcH <= 0) {
        this.isScanning = false;
        this.loadedImage = null;
        this.autoDetection = { isFallback: true };
        this.renderFailureState();
        return;
      }

      if (this._scanTimer) {
        clearTimeout(this._scanTimer);
        this._scanTimer = null;
      }
      const token = ++this._scanToken;

      const idleEl = document.getElementById('scanner-idle-placeholder');
      const retryEl = document.getElementById('scanner-retry-box');
      const gridEl = document.getElementById('sampled-preview-grid');
      const applyBtn = document.getElementById('modal-apply-scan-btn');
      if (idleEl) idleEl.style.display = 'none';
      if (retryEl) retryEl.style.display = 'none';
      if (gridEl) {
        gridEl.innerHTML = '';
        gridEl.style.display = 'none';
      }
      if (applyBtn) applyBtn.style.display = 'none';
      if (this.overlay) this.overlay.innerHTML = '';

      this.isScanning = true;
      this.updateAutoStatusUI();
      this.triggerScanBeamAnimation();

      // 1. Downsample into compact 800px buffer for sharp sampling + low memory
      const hiScale = Math.min(1, 800 / Math.max(srcW, srcH));
      const hiW = Math.max(48, Math.round(srcW * hiScale));
      const hiH = Math.max(48, Math.round(srcH * hiScale));
      if (!this.hiResCanvas) this.hiResCanvas = document.createElement('canvas');
      this.hiResCanvas.width = hiW;
      this.hiResCanvas.height = hiH;
      const hiCtx = this.hiResCanvas.getContext('2d', { willReadFrequently: true });
      hiCtx.drawImage(imgOrCanvas, 0, 0, hiW, hiH);
      this.hiResData = hiCtx.getImageData(0, 0, hiW, hiH).data;
      this.hiResW = hiW;
      this.hiResH = hiH;
      this.loadedImage = this.hiResCanvas;

      // 2. Fast detection buffer (max side 300px)
      const detScale = Math.min(1, 300 / Math.max(hiW, hiH));
      const detW = Math.max(40, Math.round(hiW * detScale));
      const detH = Math.max(40, Math.round(hiH * detScale));
      const detCanvas = document.createElement('canvas');
      detCanvas.width = detW;
      detCanvas.height = detH;
      const detCtx = detCanvas.getContext('2d', { willReadFrequently: true });
      detCtx.drawImage(this.hiResCanvas, 0, 0, detW, detH);
      const detData = detCtx.getImageData(0, 0, detW, detH).data;

      // 3. Yield briefly so UI paints "Scanning..." cleanly
      this._scanTimer = setTimeout(() => {
        this._scanTimer = null;
        if (token !== this._scanToken) return;
        try {
          this.autoDetection = AutoStripDetector.detect(detData, detW, detH);
          this.isScanning = false;

          if (!this.autoDetection || this.autoDetection.isFallback) {
            this.renderFailureState();
            return;
          }

          if (retryEl) retryEl.style.display = 'none';
          if (idleEl) idleEl.style.display = 'none';

          this.renderPhotoPreview();
          this.sampleAllFromHighRes();
          this.renderAutoOverlay();
          this.updateAutoStatusUI();
          this.renderPreviewGrid();

          if (gridEl) gridEl.style.display = '';
          if (applyBtn) applyBtn.style.display = '';
        } catch (err) {
          console.error('[StripScanner] Auto-detection error:', err);
          this.isScanning = false;
          this.autoDetection = { isFallback: true };
          this.renderFailureState();
        }
      }, 25);
    } catch (err) {
      console.error('[StripScanner] runAutoScan error:', err);
      this.isScanning = false;
      this.autoDetection = { isFallback: true };
      this.renderFailureState();
    }
  },

  /**
   * Returns active normalized pad centers & white handle directly from V4 autoDetection
   */
  getActiveGeometry() {
    const det = this.autoDetection;
    if (!det || det.isFallback || !det.p0 || !det.p6) return null;

    let pads = det.pads ? det.pads.map((p) => ({ ...p })) : [];
    const p0 = { ...det.p0 };
    const p6 = { ...det.p6 };
    const whitePoint = { ...det.whitePoint };

    if (pads.length !== 7) {
      const dx = (p6.x - p0.x) / 6;
      const dy = (p6.y - p0.y) / 6;
      pads = [];
      for (let k = 0; k < 7; k++) {
        pads.push({ x: p0.x + k * dx, y: p0.y + k * dy, boxSizeNorm: det.boxSizeNorm || 0.06 });
      }
    }

    return { p0, p6, pads, whitePoint, det };
  },

  /**
   * Render original photo upright & unrotated onto #scanner-canvas,
   * and compute dynamic position, size, and orientation for the 7 overlay boxes.
   */
  renderPhotoPreview() {
    if (!this.ctx || !this.canvas || !this.loadedImage) return;
    const box = document.getElementById('scanner-canvas-box');
    if (box && box.clientWidth > 0 && box.clientHeight > 0) {
      if (this.canvas.width !== box.clientWidth) this.canvas.width = box.clientWidth;
      if (this.canvas.height !== box.clientHeight) this.canvas.height = box.clientHeight;
    }

    const w = this.canvas.width;
    const h = this.canvas.height;
    const ctx = this.ctx;
    const img = this.loadedImage;
    const imgW = img.width || this.hiResW;
    const imgH = img.height || this.hiResH;

    ctx.fillStyle = '#0f1719';
    ctx.fillRect(0, 0, w, h);

    const scale = Math.min(w / imgW, h / imgH);
    const drawW = imgW * scale;
    const drawH = imgH * scale;
    const offsetX = (w - drawW) / 2;
    const offsetY = (h - drawH) / 2;

    // Keep photo upright & unrotated
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);

    const geom = this.getActiveGeometry();
    if (!geom) return;

    const projectToPreview = (ptNorm) => ({
      x: (offsetX + ptNorm.x * drawW) / w,
      y: (offsetY + ptNorm.y * drawH) / h,
    });

    const p0C = { x: offsetX + geom.p0.x * drawW, y: offsetY + geom.p0.y * drawH };
    const p6C = { x: offsetX + geom.p6.x * drawW, y: offsetY + geom.p6.y * drawH };
    const stripAngleRad = Math.atan2(p6C.y - p0C.y, p6C.x - p0C.x);
    this.previewStripAngleRad = stripAngleRad;
    this.previewBoxRotDeg = ((stripAngleRad - Math.PI / 2) * 180) / Math.PI;

    // Choose perpendicular unit normal pointing toward canvas center so pad badges stay in bounds
    const ux = Math.cos(stripAngleRad);
    const uy = Math.sin(stripAngleRad);
    const nA = { x: -uy, y: ux };
    const nB = { x: uy, y: -ux };
    const midX = (p0C.x + p6C.x) / 2;
    const midY = (p0C.y + p6C.y) / 2;
    const toCenterX = w / 2 - midX;
    const toCenterY = h / 2 - midY;
    const dotA = nA.x * toCenterX + nA.y * toCenterY;
    const dotB = nB.x * toCenterX + nB.y * toCenterY;
    if (Math.abs(dotA - dotB) > 1.5) {
      this.previewLabelNormal = dotA >= dotB ? nA : nB;
    } else {
      // Fallback when strip sits dead-center: prefer right side for vertical, above for horizontal
      const defaultA = nA.x * 0.8 + (-nA.y) * 0.6;
      const defaultB = nB.x * 0.8 + (-nB.y) * 0.6;
      this.previewLabelNormal = defaultA >= defaultB ? nA : nB;
    }

    this.previewPadCoords = [];
    this.previewPadBoxes = [];
    const maxImgDim = Math.max(imgW, imgH);

    for (let k = 0; k < 7; k++) {
      const padNorm = geom.pads[k];
      const norm = projectToPreview(padNorm);
      this.previewPadCoords.push(norm);
      this.pads[k].x = norm.x;
      this.pads[k].y = norm.y;

      const bNorm = padNorm.boxSizeNorm || geom.det.boxSizeNorm || 0.06;
      const bPx = clampVal(Math.round(bNorm * maxImgDim * scale), 10, 48);
      this.previewPadBoxes.push(bPx);
    }

    this.previewWhiteCoord = projectToPreview(geom.whitePoint);
  },

  renderStraightenedPreview() {
    this.renderPhotoPreview();
  },

  /**
   * Local-Gradient-Aware High-Res Pad Sampling
   * Uses bare plastic gap + handle samples to cancel both global AWB casts and lighting gradients.
   */
  sampleAllFromHighRes() {
    const geom = this.getActiveGeometry();
    if (!geom || !this.hiResData) return;

    const hiW = this.hiResW;
    const hiH = this.hiResH;
    const maxHiDim = Math.max(hiW, hiH);
    const padsPx = geom.pads.map((p) => ({
      x: p.x * hiW,
      y: p.y * hiH,
      boxSize: Math.max(6, Math.round((p.boxSizeNorm || geom.det.boxSizeNorm || 0.06) * maxHiDim)),
    }));

    // 1. Sample 6 inter-pad gaps + 2 handle spots
    const bareSamples = [];
    const gapRgbs = new Array(6).fill(null);

    for (let k = 0; k < 6; k++) {
      const gx = (padsPx[k].x + padsPx[k + 1].x) / 2;
      const gy = (padsPx[k].y + padsPx[k + 1].y) / 2;
      const gapBox = Math.max(4, Math.round(padsPx[k].boxSize * 0.50));
      if (gx >= 2 && gx < hiW - 2 && gy >= 2 && gy < hiH - 2) {
        const s = AutoStripDetector.sampleCoreFromBuffer(this.hiResData, hiW, hiH, gx, gy, gapBox);
        gapRgbs[k] = s.rgb;
        if (s.stdDev < 25 && s.lum > 70) bareSamples.push(s.rgb);
      }
    }

    const dx = (geom.p6.x - geom.p0.x) * hiW / 6;
    const dy = (geom.p6.y - geom.p0.y) * hiH / 6;
    for (const mult of [7.0, 7.5]) {
      const hx = geom.p0.x * hiW + mult * dx;
      const hy = geom.p0.y * hiH + mult * dy;
      if (hx >= 2 && hx < hiW - 2 && hy >= 2 && hy < hiH - 2) {
        const s = AutoStripDetector.sampleCoreFromBuffer(this.hiResData, hiW, hiH, hx, hy, Math.max(5, Math.round(padsPx[6].boxSize * 0.6)));
        if (s.stdDev < 25 && s.lum > 70) bareSamples.push(s.rgb);
      }
    }

    const globalPlasticRgb = AutoStripDetector.clusterPlasticRgb(
      bareSamples.length > 0 ? bareSamples : (geom.det.whiteRgb ? [geom.det.whiteRgb] : [[246, 246, 246]])
    );

    // 2. Collect raw pad cores and refine WB against glossy plastic specular glare
    const rawPadSamples = [];
    for (let k = 0; k < 7; k++) {
      const pPx = padsPx[k];
      rawPadSamples.push(AutoStripDetector.sampleCoreFromBuffer(this.hiResData, hiW, hiH, pPx.x, pPx.y, pPx.boxSize));
    }

    const refinedWb = refineWhiteBalanceGains(
      rawPadSamples.map((s) => s.rgb),
      globalPlasticRgb
    );
    const hasSpecularGlare = refinedWb.tag !== 'exact-plastic' && refinedWb.tag !== 'damp-1';
    const globalLinLum = Math.max(
      0.04,
      0.2126 * ColorUtil.sRgbToLinear(globalPlasticRgb[0]) +
        0.7152 * ColorUtil.sRgbToLinear(globalPlasticRgb[1]) +
        0.0722 * ColorUtil.sRgbToLinear(globalPlasticRgb[2])
    );

    this.whiteRef.rgb = globalPlasticRgb;
    this.whiteRef.hex = ColorUtil.rgbToHex(globalPlasticRgb[0], globalPlasticRgb[1], globalPlasticRgb[2]);
    this.whiteRef.wbGains = this.useWhiteBalance ? refinedWb.gains : [1, 1, 1];

    // 3. Sample each pad with local adjacent-gap compensation (luminance-only if specular glare detected)
    for (let k = 0; k < 7; k++) {
      const pad = this.pads[k];
      const sample = rawPadSamples[k];

      let localGains = [1, 1, 1];
      if (this.useWhiteBalance) {
        const adj = [];
        if (k > 0 && gapRgbs[k - 1] && l1ColorDist(gapRgbs[k - 1], globalPlasticRgb) < 55) adj.push(gapRgbs[k - 1]);
        if (k < 6 && gapRgbs[k] && l1ColorDist(gapRgbs[k], globalPlasticRgb) < 55) adj.push(gapRgbs[k]);
        if (k === 6 && bareSamples.length > 0) {
          const lastBare = bareSamples[bareSamples.length - 1];
          if (l1ColorDist(lastBare, globalPlasticRgb) < 55) adj.push(lastBare);
        }

        if (hasSpecularGlare) {
          let lumScale = 1.0;
          if (adj.length > 0) {
            const avgAdj = [
              adj.reduce((a, c) => a + c[0], 0) / adj.length,
              adj.reduce((a, c) => a + c[1], 0) / adj.length,
              adj.reduce((a, c) => a + c[2], 0) / adj.length,
            ];
            const adjLinLum = Math.max(
              0.04,
              0.2126 * ColorUtil.sRgbToLinear(avgAdj[0]) +
                0.7152 * ColorUtil.sRgbToLinear(avgAdj[1]) +
                0.0722 * ColorUtil.sRgbToLinear(avgAdj[2])
            );
            const rawRatio = clampVal(globalLinLum / adjLinLum, 0.75, 1.35);
            lumScale = 0.60 * rawRatio + 0.40 * 1.0;
          }
          localGains = refinedWb.gains.map((g) => g * lumScale);
        } else {
          let refRgb = globalPlasticRgb;
          if (adj.length > 0) {
            const avgAdj = [
              adj.reduce((a, c) => a + c[0], 0) / adj.length,
              adj.reduce((a, c) => a + c[1], 0) / adj.length,
              adj.reduce((a, c) => a + c[2], 0) / adj.length,
            ];
            refRgb = [
              Math.round(0.60 * avgAdj[0] + 0.40 * globalPlasticRgb[0]),
              Math.round(0.60 * avgAdj[1] + 0.40 * globalPlasticRgb[1]),
              Math.round(0.60 * avgAdj[2] + 0.40 * globalPlasticRgb[2]),
            ];
          }
          localGains = computeWhiteBalanceGains(refRgb);
        }
      }

      const [r, g, b] = applyGainsToRgb(sample.rgb, localGains);
      pad.color = `rgb(${r},${g},${b})`;
      pad.hex = ColorUtil.rgbToHex(r, g, b);

      const matchRes = matchColorCielab(pad.key, [r, g, b]);
      pad.val = matchRes.val;
      pad.matchColor = matchRes.nearestHex;
    }
  },

  renderAutoOverlay() {
    if (!this.overlay || !this.canvas) return;
    this.overlay.innerHTML = '';
    if (!this.autoDetection || this.autoDetection.isFallback) return;

    const w = this.canvas.width;
    const h = this.canvas.height;
    const isZh = !window.App || window.App.locale === 'zh';
    const rotDeg = this.previewBoxRotDeg || 0;
    const normal = this.previewLabelNormal || { x: 1, y: 0 };

    this.pads.forEach((pad, idx) => {
      const coord = this.previewPadCoords[idx] || { x: pad.x, y: pad.y };
      const boxPx = (this.previewPadBoxes && this.previewPadBoxes[idx]) || 22;
      const cxPx = coord.x * w;
      const cyPx = coord.y * h;

      const marker = document.createElement('div');
      marker.className = 'auto-pad-marker';
      marker.style.width = `${boxPx}px`;
      marker.style.height = `${boxPx}px`;
      marker.style.left = `${cxPx}px`;
      marker.style.top = `${cyPx}px`;

      const labelDist = boxPx * 0.5 + 10;
      const badgeX = clampVal(cxPx + normal.x * labelDist, 9, w - 9) - cxPx;
      const badgeY = clampVal(cyPx + normal.y * labelDist, 9, h - 9) - cyPx;

      marker.innerHTML = `
        <div class="auto-pad-frame" style="transform: rotate(${rotDeg.toFixed(1)}deg); border-color: ${pad.hex};">
          <div class="auto-core-reticle"></div>
        </div>
        <span class="auto-pad-num" style="left: calc(50% + ${badgeX.toFixed(1)}px); top: calc(50% + ${badgeY.toFixed(1)}px);">${pad.num}</span>
      `;
      this.overlay.appendChild(marker);
    });

    if (this.useWhiteBalance && this.previewWhiteCoord) {
      const wbTag = document.createElement('div');
      wbTag.className = 'auto-wb-badge';
      wbTag.style.left = `${clampVal(this.previewWhiteCoord.x * w, 36, w - 36)}px`;
      wbTag.style.top = `${clampVal(this.previewWhiteCoord.y * h, 14, h - 14)}px`;
      wbTag.innerHTML = `<span>⚪</span><span>${isZh ? '自動白平衡' : 'Auto WB'}</span>`;
      this.overlay.appendChild(wbTag);
    }
  },

  renderHandles() {
    if (!this.loadedImage) {
      this.renderIdleState();
      return;
    }
    if (!this.autoDetection || this.autoDetection.isFallback) {
      this.renderFailureState();
      return;
    }
    this.renderAutoOverlay();
    this.updateAutoStatusUI();
  },

  updateWhiteBalanceToggleUI() {
    // Auto white-balance is always enabled in pure auto-scan mode
  },

  updateAutoStatusUI() {
    const statusEl = document.getElementById('scanner-auto-status');
    if (!statusEl) return;
    const isZh = !window.App || window.App.locale === 'zh';
    const det = this.autoDetection;

    statusEl.classList.remove('status-scanning', 'status-locked', 'status-warn');

    if (this.isScanning) {
      statusEl.style.display = 'flex';
      statusEl.classList.add('status-scanning');
      statusEl.innerHTML = `
        <span class="auto-status-badge">${isZh ? '掃描中' : 'SCANNING'}</span>
        <span>${isZh ? '正在自動偵測 7 個色塊...' : 'Auto-detecting 7 pads...'}</span>
      `;
      return;
    }

    if (det && !det.isFallback) {
      statusEl.style.display = 'flex';
      statusEl.classList.add('status-locked');
      statusEl.innerHTML = `
        <span class="auto-status-badge">${isZh ? `已自動鎖定 ${det.confidence}%` : `AUTO LOCKED ${det.confidence}%`}</span>
        <span>${isZh ? '已自動辨識 7 個色塊並完成白平衡' : 'Auto-identified all 7 pads & white-balanced'}</span>
      `;
    } else {
      statusEl.style.display = 'none';
    }
  },

  renderPreviewGrid() {
    const grid = document.getElementById('sampled-preview-grid');
    if (!grid) return;
    grid.innerHTML = '';

    if (!this.autoDetection || this.autoDetection.isFallback) {
      grid.style.display = 'none';
      return;
    }

    grid.style.display = '';
    const isZh = !window.App || window.App.locale === 'zh';

    this.pads.forEach((pad) => {
      const item = document.createElement('div');
      item.className = 'sampled-row-item';

      let displayVal = pad.val;
      if (pad.key === 'ph') displayVal = pad.val.toFixed(2);
      else if (pad.key === 'fc' || pad.key === 'bromine' || pad.key === 'tc') displayVal = pad.val.toFixed(1);
      else displayVal = Math.round(pad.val);

      item.innerHTML = `
        <div class="sampled-title-col">
          <span class="pad-num-badge">${pad.num}</span>
          <span class="pad-name-text">${isZh ? pad.nameZh : pad.nameEn}</span>
        </div>

        <div class="sampled-swatches-col" title="${isZh ? '左：自動採樣校正色 / 右：EASYTEST瓶身標準色' : 'Left: Auto Calibrated / Right: EASYTEST Bottle Match'}">
          <div class="color-swatch-box" style="background-color: ${pad.color};" title="${pad.hex}"></div>
          <span class="hex-mini-code">${pad.hex}</span>
          <span class="swatch-arrow">⇢</span>
          <div class="color-swatch-box" style="background-color: ${pad.matchColor};" title="${pad.matchColor}"></div>
        </div>

        <div class="sampled-val-col">
          <span class="val-num" id="strip-val-${pad.key}">${displayVal}</span>
          <span class="val-unit">${pad.unit}</span>
        </div>
      `;

      grid.appendChild(item);
    });
  },

  applyValues() {
    if (!window.App || !this.autoDetection || this.autoDetection.isFallback) return;

    window.App.consumeScanQuota();

    const valMap = {};
    this.pads.forEach((p) => {
      valMap[p.key] = p.val;
    });

    if (valMap.ph !== undefined) window.App.currentTest.ph = valMap.ph;
    if (valMap.ta !== undefined) window.App.currentTest.ta = valMap.ta;
    if (valMap.hardness !== undefined) window.App.currentTest.ch = valMap.hardness;
    if (valMap.cya !== undefined) window.App.currentTest.cya = valMap.cya;
    if (valMap.tc !== undefined) window.App.currentTest.tc = valMap.tc;
    if (valMap.bromine !== undefined) window.App.currentTest.bromine = valMap.bromine;
    if (valMap.fc !== undefined) window.App.currentTest.fc = valMap.fc;

    window.App.completedSteps = {};
    window.App.saveState();
    window.App.renderCoreCards();
    window.App.renderHeader();
    window.App.calculateAndRenderSolution();

    document.getElementById('scanner-modal').style.display = 'none';

    const step3El = document.getElementById('step3-section');
    if (step3El && typeof step3El.scrollIntoView === 'function') {
      setTimeout(() => {
        step3El.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }

    const isZh = window.App.locale === 'zh';
    window.App.showToast(
      isZh
        ? '✅ 試紙 7 項數值已套用！請查看第 3 步加藥處方。'
        : '✅ All 7 strip readings applied! Check Step 3 treatment plan.'
    );
  },
};

if (typeof window !== 'undefined') {
  window.ColorUtil = ColorUtil;
  window.EasyTest7in1Chart = EasyTest7in1Chart;
  window.AutoStripDetector = AutoStripDetector;
  window.StripScanner = StripScanner;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    ColorUtil,
    EasyTest7in1Chart,
    computeWhiteBalanceGains,
    applyGainsToRgb,
    refineWhiteBalanceGains,
    matchColorCielab,
    AutoStripDetector,
    StripScanner,
  };
}
