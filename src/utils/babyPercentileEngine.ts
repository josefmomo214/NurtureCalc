/**
 * Isolated Calculation Engine for Baby Weight-for-Age Percentiles (0 to 364 Days)
 * Using WHO Child Growth Standards LMS reference parameters.
 * 
 * Implements strict runtime validation, unrounded LMS z-score formula, standard-normal CDF,
 * and z-score [-3, +3] reporting range restriction.
 */

import { getDailyLms } from '../data/whoWeightLmsDaily';

export interface BabyPercentileInput {
  ageDays: number;
  weightKg: number;
  sex: 'boy' | 'girl';
}

export interface BabyPercentileResult {
  zScore: number | null;
  percentile: number | null;
  status: 'within_range' | 'out_of_range' | 'invalid_input' | 'reference_error';
  direction?: 'below' | 'above';
  message: string;
  lms: { l: number; m: number; s: number } | null;
}

/**
 * Standard normal cumulative distribution function (CDF) using Abramowitz & Stegun approximation.
 */
export function standardNormalCdf(z: number): number {
  const a1 = 0.319381530;
  const a2 = -0.356563782;
  const a3 = 1.781477937;
  const a4 = -1.821255978;
  const a5 = 1.330274429;

  const L = Math.abs(z);
  const k = 1.0 / (1.0 + 0.2316419 * L);
  const w = 1.0 - (1.0 / Math.sqrt(2 * Math.PI)) * Math.exp(-0.5 * L * L) *
    ((((a5 * k + a4) * k + a3) * k + a2) * k + a1) * k;

  return z >= 0 ? w : 1.0 - w;
}

/**
 * Calculates the weight-for-age z-score and percentile for an infant (0-364 days).
 */
export function calculateBabyWeightPercentile(input: BabyPercentileInput): BabyPercentileResult {
  // Validate input object before destructuring
  if (!input || typeof input !== 'object') {
    return {
      zScore: null,
      percentile: null,
      status: 'invalid_input',
      message: 'Invalid input object provided.',
      lms: null,
    };
  }

  const { ageDays, weightKg, sex } = input;

  // Validate age (integer from 0 through 364 days)
  if (typeof ageDays !== 'number' || !Number.isFinite(ageDays) || !Number.isInteger(ageDays) || ageDays < 0 || ageDays > 364) {
    return {
      zScore: null,
      percentile: null,
      status: 'invalid_input',
      message: 'Age must be an integer between 0 and 364 days.',
      lms: null,
    };
  }

  // Validate weight (positive finite number in kilograms)
  if (typeof weightKg !== 'number' || !Number.isFinite(weightKg) || weightKg <= 0) {
    return {
      zScore: null,
      percentile: null,
      status: 'invalid_input',
      message: 'Weight must be a positive finite number in kilograms.',
      lms: null,
    };
  }

  // Validate sex
  if (sex !== 'boy' && sex !== 'girl') {
    return {
      zScore: null,
      percentile: null,
      status: 'invalid_input',
      message: 'Sex must be either "boy" or "girl".',
      lms: null,
    };
  }

  const lmsRecord = getDailyLms(ageDays, sex);
  if (!lmsRecord) {
    return {
      zScore: null,
      percentile: null,
      status: 'reference_error',
      message: `No WHO reference data found for age ${ageDays} days and sex ${sex}.`,
      lms: null,
    };
  }

  const { l, m, s } = lmsRecord;

  // Validate reference parameters
  if (!Number.isFinite(l) || !Number.isFinite(m) || !Number.isFinite(s) || m <= 0 || s <= 0) {
    return {
      zScore: null,
      percentile: null,
      status: 'reference_error',
      message: 'Invalid reference parameters retrieved from dataset.',
      lms: { l, m, s },
    };
  }

  // Calculate LMS Z-score
  let zScore: number;
  if (Math.abs(l) < 1e-7) {
    zScore = Math.log(weightKg / m) / s;
  } else {
    zScore = (Math.pow(weightKg / m, l) - 1) / (l * s);
  }

  if (!Number.isFinite(zScore)) {
    return {
      zScore: null,
      percentile: null,
      status: 'reference_error',
      message: 'Calculation produced a non-finite z-score.',
      lms: { l, m, s },
    };
  }

  // Check z-score reporting range restriction [-3, +3]
  if (zScore < -3 || zScore > 3) {
    const direction = zScore < -3 ? 'below' : 'above';
    return {
      zScore: null,
      percentile: null,
      status: 'out_of_range',
      direction,
      message: 'This measurement falls outside this tool\'s numerical reporting range. Check the entered age and weight and discuss growth measurements with a qualified healthcare professional.',
      lms: { l, m, s },
    };
  }

  // Calculate unrounded percentile without clamping
  const percentile = standardNormalCdf(zScore) * 100;

  return {
    zScore,
    percentile,
    status: 'within_range',
    message: `Z-score: ${zScore.toFixed(3)} (${percentile.toFixed(1)}th percentile).`,
    lms: { l, m, s },
  };
}
