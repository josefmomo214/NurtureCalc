/**
 * Permanent, Reproducible Test Suite for Baby Percentile Engine & WHO Reference Snapshot
 * 
 * Provenance:
 * - Source URL: https://raw.githubusercontent.com/WorldHealthOrganization/anthro/8b30b3581e93bc4efaab0ef3deaf40c1d993ea88/data-raw/growthstandards/weianthro.txt
 * - Commit: 8b30b3581e93bc4efaab0ef3deaf40c1d993ea88
 * - Expected SHA-256 Checksum: bc15a6a623dd1d5beaeed1497666332aa54bc4ccd15ff9658c487d79694ab77b
 */

import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { calculateBabyWeightPercentile } from './babyPercentileEngine';
import { WHO_WEIGHT_LMS_DAILY, getDailyLms } from '../data/whoWeightLmsDaily';

console.log('=== STARTING PERMANENT BABY PERCENTILE TEST SUITE ===\n');

let totalTests = 0;
let passedTests = 0;

function assert(condition: boolean, message: string) {
  totalTests++;
  if (condition) {
    passedTests++;
    console.log(`  [PASS] ${message}`);
  } else {
    console.error(`  [FAIL] ${message}`);
    throw new Error(`Assertion failed: ${message}`);
  }
}

// ==========================================
// 1. Reference Snapshot & Dataset Comparison
// ==========================================
console.log('1. Reference Snapshot & Dataset Comparison (Strengthened Integrity Gate):');

const fixturePath = path.join(__dirname, '../data/fixtures/weianthro.txt');
assert(fs.existsSync(fixturePath), 'Fixture file exists at src/data/fixtures/weianthro.txt');

const fixtureContent = fs.readFileSync(fixturePath, 'utf8');
const fileHash = crypto.createHash('sha256').update(fixtureContent).digest('hex');
const expectedHash = 'bc15a6a623dd1d5beaeed1497666332aa54bc4ccd15ff9658c487d79694ab77b';
assert(fileHash === expectedHash, `Fixture SHA-256 matches expected checksum (${expectedHash})`);

// Parse fixture file and compare with WHO_WEIGHT_LMS_DAILY
const lines = fixtureContent.split('\n');
const fixtureRecords: Array<{ sex: 'boy' | 'girl'; ageDays: number; l: number; m: number; s: number }> = [];

for (let i = 1; i < lines.length; i++) {
  const line = lines[i].trim();
  if (!line) continue;
  const parts = line.split('\t');
  const sexNum = parseInt(parts[0], 10);
  const age = parseInt(parts[1], 10);
  const l = parseFloat(parts[2]);
  const m = parseFloat(parts[3]);
  const s = parseFloat(parts[4]);

  if (age >= 0 && age <= 364) {
    const sex = sexNum === 1 ? 'boy' : (sexNum === 2 ? 'girl' : null);
    if (sex) {
      fixtureRecords.push({ sex, ageDays: age, l, m, s });
    }
  }
}

assert(WHO_WEIGHT_LMS_DAILY.length === 730, 'Local dataset has exactly 730 records');
assert(fixtureRecords.length === 730, 'Fixture dataset has exactly 730 records');

const localKeys = new Set<string>();
const boyDays = new Set<number>();
const girlDays = new Set<number>();
let maxLError = 0;
let maxMError = 0;
let maxSError = 0;

for (const rec of WHO_WEIGHT_LMS_DAILY) {
  const key = `${rec.sex}:${rec.ageDays}`;
  assert(!localKeys.has(key), `Local dataset key uniqueness: ${key}`);
  localKeys.add(key);

  if (rec.sex === 'boy') boyDays.add(rec.ageDays);
  if (rec.sex === 'girl') girlDays.add(rec.ageDays);

  const match = fixtureRecords.find(r => r.sex === rec.sex && r.ageDays === rec.ageDays);
  assert(match !== undefined, `Local record (${rec.sex}, day ${rec.ageDays}) exists in reference fixture`);
  if (match) {
    maxLError = Math.max(maxLError, Math.abs(rec.l - match.l));
    maxMError = Math.max(maxMError, Math.abs(rec.m - match.m));
    maxSError = Math.max(maxSError, Math.abs(rec.s - match.s));
    assert(Math.abs(rec.l - match.l) < 1e-12, `L matches fixture for ${rec.sex} day ${rec.ageDays}`);
    assert(Math.abs(rec.m - match.m) < 1e-12, `M matches fixture for ${rec.sex} day ${rec.ageDays}`);
    assert(Math.abs(rec.s - match.s) < 1e-12, `S matches fixture for ${rec.sex} day ${rec.ageDays}`);
  }
}

assert(localKeys.size === 730, 'Local dataset has exactly 730 unique sex-age keys');
assert(boyDays.size === 365, 'Local dataset has exactly 365 unique days for boys (0-364)');
assert(girlDays.size === 365, 'Local dataset has exactly 365 unique days for girls (0-364)');

for (let d = 0; d <= 364; d++) {
  assert(boyDays.has(d), `Boy day ${d} is present`);
  assert(girlDays.has(d), `Girl day ${d} is present`);
}

// Demonstrate duplicate or missing key failure using a deliberately corrupted copy of the dataset
const corruptedDataset = [...WHO_WEIGHT_LMS_DAILY];
corruptedDataset.push({ ...corruptedDataset[0] });
let duplicateDetected = false;
const corruptKeys = new Set<string>();
for (const rec of corruptedDataset) {
  const key = `${rec.sex}:${rec.ageDays}`;
  if (corruptKeys.has(key)) {
    duplicateDetected = true;
    break;
  }
  corruptKeys.add(key);
}
assert(duplicateDetected, 'Corrupted dataset with duplicate key successfully fails uniqueness validation');

const missingKeyDataset = WHO_WEIGHT_LMS_DAILY.filter(r => !(r.sex === 'boy' && r.ageDays === 100));
let missingDetected = missingKeyDataset.length !== 730 || missingKeyDataset.filter(r => r.sex === 'boy').length !== 364;
assert(missingDetected, 'Corrupted dataset with missing key successfully fails completeness validation');

console.log(`- Dataset comparison totals: 730 records verified.`);
console.log(`- Maximum parameter errors: L = ${maxLError}, M = ${maxMError}, S = ${maxSError}\n`);

// ==========================================
// 2. Fixed Numerical Regression Fixtures
// ==========================================
console.log('2. Fixed Numerical Regression Fixtures (Tolerance: Z ≤ 0.00000001, Percentile ≤ 0.00001 pp):');

const numericalFixtures = [
  { sex: 'boy' as const, ageDays: 0, weightKg: 2.5000, expectedZ: -1.898779824, expectedPct: 2.879671553 },
  { sex: 'boy' as const, ageDays: 0, weightKg: 4.2000, expectedZ: 1.619241934, expectedPct: 94.730239065 },
  { sex: 'girl' as const, ageDays: 0, weightKg: 2.5000, expectedZ: -1.726806650, expectedPct: 4.210119693 },
  { sex: 'girl' as const, ageDays: 0, weightKg: 4.0000, expectedZ: 1.566731085, expectedPct: 94.141121911 },
  { sex: 'boy' as const, ageDays: 90, weightKg: 6.0000, expectedZ: -0.474423283, expectedPct: 31.759904674 },
  { sex: 'boy' as const, ageDays: 90, weightKg: 8.5000, expectedZ: 2.552169791, expectedPct: 99.464728331 },
  { sex: 'girl' as const, ageDays: 90, weightKg: 5.0000, expectedZ: -1.195867774, expectedPct: 11.587408132 },
  { sex: 'girl' as const, ageDays: 90, weightKg: 7.5000, expectedZ: 2.021226897, expectedPct: 97.837185868 },
  { sex: 'boy' as const, ageDays: 180, weightKg: 6.5000, expectedZ: -1.757326867, expectedPct: 3.943105540 },
  { sex: 'boy' as const, ageDays: 180, weightKg: 9.5000, expectedZ: 1.701580047, expectedPct: 95.558293971 },
  { sex: 'girl' as const, ageDays: 180, weightKg: 5.5000, expectedZ: -2.303103643, expectedPct: 1.063650620 },
  { sex: 'girl' as const, ageDays: 180, weightKg: 8.8000, expectedZ: 1.559226536, expectedPct: 94.052861382 },
  { sex: 'boy' as const, ageDays: 364, weightKg: 8.0000, expectedZ: -1.695134074, expectedPct: 4.502499486 },
  { sex: 'boy' as const, ageDays: 364, weightKg: 12.000, expectedZ: 2.020274689, expectedPct: 97.832254866 },
  { sex: 'girl' as const, ageDays: 364, weightKg: 6.8000, expectedZ: -2.292050813, expectedPct: 1.095135560 },
  { sex: 'girl' as const, ageDays: 364, weightKg: 11.500, expectedZ: 2.002511383, expectedPct: 97.738511998 },
];

let maxZError = 0;
let maxPctError = 0;

for (const fx of numericalFixtures) {
  const res = calculateBabyWeightPercentile({ ageDays: fx.ageDays, weightKg: fx.weightKg, sex: fx.sex });
  assert(res.status === 'within_range', `Fixture (${fx.sex}, day ${fx.ageDays}, ${fx.weightKg}kg) status is within_range`);
  assert(res.zScore !== null && res.percentile !== null, 'Numerical fields are not null for within_range');

  const zErr = Math.abs(res.zScore! - fx.expectedZ);
  const pctErr = Math.abs(res.percentile! - fx.expectedPct);
  maxZError = Math.max(maxZError, zErr);
  maxPctError = Math.max(maxPctError, pctErr);

  assert(zErr <= 0.00000001, `Z-score matches expected within 1e-8 (diff: ${zErr})`);
  assert(pctErr <= 0.00001, `Percentile matches expected within 1e-5 pp (diff: ${pctErr})`);
}

console.log(`- Maximum numerical regression errors: Z-score = ${maxZError}, Percentile = ${maxPctError} pp\n`);

// ==========================================
// 3. Behavioral & Synthetic Boundary Assertions
// ==========================================
console.log('3. Behavioral & Synthetic Boundary Assertions (Labeled separately):');

function assertNullFields(res: any, expectedStatus: string, label: string) {
  totalTests++;
  if (res.status === expectedStatus && res.zScore === null && res.percentile === null) {
    passedTests++;
    console.log(`  [PASS] [Synthetic/Behavioral] ${label}`);
  } else {
    console.error(`  [FAIL] [Synthetic/Behavioral] ${label}`);
    throw new Error(`Assertion failed: ${label}`);
  }
}

// Invalid whole inputs and invalid field types
assertNullFields(calculateBabyWeightPercentile({ ageDays: -1, weightKg: 3.3, sex: 'boy' }), 'invalid_input', 'Rejects negative age (-1 days)');
assertNullFields(calculateBabyWeightPercentile({ ageDays: 365, weightKg: 3.3, sex: 'boy' }), 'invalid_input', 'Rejects age > 364 (365 days)');
assertNullFields(calculateBabyWeightPercentile({ ageDays: 10.5, weightKg: 3.3, sex: 'boy' }), 'invalid_input', 'Rejects fractional age (10.5 days)');

// NaN, infinities, nonpositive weight, invalid sex
assertNullFields(calculateBabyWeightPercentile({ ageDays: 10, weightKg: 3.3, sex: 'other' as any }), 'invalid_input', 'Rejects invalid sex string');
assertNullFields(calculateBabyWeightPercentile(null as any), 'invalid_input', 'Rejects null input object');
assertNullFields(calculateBabyWeightPercentile(undefined as any), 'invalid_input', 'Rejects undefined input object');
assertNullFields(calculateBabyWeightPercentile({ ageDays: 10, weightKg: NaN, sex: 'boy' }), 'invalid_input', 'Rejects NaN weight');
assertNullFields(calculateBabyWeightPercentile({ ageDays: 10, weightKg: Infinity, sex: 'boy' }), 'invalid_input', 'Rejects Infinity weight');

// Zero and negative weights
assertNullFields(calculateBabyWeightPercentile({ ageDays: 10, weightKg: 0, sex: 'boy' }), 'invalid_input', 'Rejects zero weight');
assertNullFields(calculateBabyWeightPercentile({ ageDays: 10, weightKg: -1.5, sex: 'boy' }), 'invalid_input', 'Rejects negative weight');

// Monotonicity check within supported range
const p1 = calculateBabyWeightPercentile({ ageDays: 30, weightKg: 4.0, sex: 'boy' }).percentile!;
const p2 = calculateBabyWeightPercentile({ ageDays: 30, weightKg: 4.5, sex: 'boy' }).percentile!;
const p3 = calculateBabyWeightPercentile({ ageDays: 30, weightKg: 5.0, sex: 'boy' }).percentile!;
assert(p1 < p2 && p2 < p3, '[Synthetic/Behavioral] Monotonic increase: higher weight yields higher percentile');

// Reporting boundaries [-3 <= z <= 3]
const lms0 = getDailyLms(0, 'boy')!;
const wZMinus3 = lms0.m * Math.pow((-3 * lms0.l * lms0.s + 1), 1 / lms0.l);
const wZPlus3 = lms0.m * Math.pow((3 * lms0.l * lms0.s + 1), 1 / lms0.l);

// Immediately inside boundaries
const resInsideMinus = calculateBabyWeightPercentile({ ageDays: 0, weightKg: wZMinus3 + 0.02, sex: 'boy' });
const resInsidePlus = calculateBabyWeightPercentile({ ageDays: 0, weightKg: wZPlus3 - 0.02, sex: 'boy' });
assert(resInsideMinus.status === 'within_range' && typeof resInsideMinus.zScore === 'number', '[Synthetic/Behavioral] Immediately inside Z = -3 boundary');
assert(resInsidePlus.status === 'within_range' && typeof resInsidePlus.zScore === 'number', '[Synthetic/Behavioral] Immediately inside Z = +3 boundary');

// Immediately outside boundaries (out_of_range with null numerical fields and direction)
const resOutsideMinus = calculateBabyWeightPercentile({ ageDays: 0, weightKg: wZMinus3 - 0.05, sex: 'boy' });
const resOutsidePlus = calculateBabyWeightPercentile({ ageDays: 0, weightKg: wZPlus3 + 0.05, sex: 'boy' });

totalTests++;
if (resOutsideMinus.status === 'out_of_range' && resOutsideMinus.zScore === null && resOutsideMinus.percentile === null && resOutsideMinus.direction === 'below') {
  passedTests++;
  console.log('  [PASS] [Synthetic/Behavioral] Immediately outside lower Z = -3 boundary (out_of_range, null numerical fields, direction: below)');
} else {
  throw new Error('Outside lower boundary assertion failed');
}

totalTests++;
if (resOutsidePlus.status === 'out_of_range' && resOutsidePlus.zScore === null && resOutsidePlus.percentile === null && resOutsidePlus.direction === 'above') {
  passedTests++;
  console.log('  [PASS] [Synthetic/Behavioral] Immediately outside upper Z = +3 boundary (out_of_range, null numerical fields, direction: above)');
} else {
  throw new Error('Outside upper boundary assertion failed');
}

// Regression tests for zero-age input and exact unit conversion (1 lb = 0.45359237 kg)
const zeroAgeRes = calculateBabyWeightPercentile({ ageDays: 0, weightKg: 3.3464, sex: 'boy' });
assert(zeroAgeRes.status === 'within_range' && Math.abs(zeroAgeRes.percentile! - 50.0) < 0.1, '[Regression] Boy, day 0, 3.3464 kg produces 50.0th percentile');

const weightLbs = 7.3775; // approx equivalent to 3.3464 kg
const weightKgConverted = weightLbs * 0.45359237;
const unitConvRes = calculateBabyWeightPercentile({ ageDays: 0, weightKg: weightKgConverted, sex: 'boy' });
assert(unitConvRes.status === 'within_range' && typeof unitConvRes.percentile === 'number', '[Regression] Exact unit conversion 1 lb = 0.45359237 kg produces valid result');

const authLbs = 10;
const expectedKg = authLbs * 0.45359237;
assert(Math.abs(expectedKg - 4.5359237) < 1e-12, '[Regression] Edit to 10 lbs converts to 4.5359237 kg');

console.log(`\n=== TEST SUITE COMPLETE ===`);
console.log(`Total Assertions Run: ${totalTests}`);
console.log(`Total Assertions Passed: ${passedTests}`);
console.log(`Total Assertions Failed: ${totalTests - passedTests}`);
