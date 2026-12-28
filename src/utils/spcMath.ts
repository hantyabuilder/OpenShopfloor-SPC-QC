import Decimal from 'decimal.js';

// Control chart constants for subgroup size n (2 to 10)
// A2, D3, D4 constants for X-bar and R charts
const SPC_CONSTANTS: Record<number, { A2: number; D3: number; D4: number; d2: number }> = {
  2: { A2: 1.880, D3: 0, D4: 3.267, d2: 1.128 },
  3: { A2: 1.023, D3: 0, D4: 2.574, d2: 1.693 },
  4: { A2: 0.729, D3: 0, D4: 2.282, d2: 2.059 },
  5: { A2: 0.577, D3: 0, D4: 2.114, d2: 2.326 },
  6: { A2: 0.483, D3: 0, D4: 2.004, d2: 2.534 },
  7: { A2: 0.419, D3: 0.076, D4: 1.924, d2: 2.704 },
  8: { A2: 0.373, D3: 0.136, D4: 1.864, d2: 2.847 },
  9: { A2: 0.337, D3: 0.184, D4: 1.816, d2: 2.970 },
  10: { A2: 0.308, D3: 0.223, D4: 1.777, d2: 3.078 },
};

export function calculateSubgroupStats(readings: number[]) {
  if (!readings || readings.length === 0) {
    return { mean: 0, range: 0 };
  }
  const decs = readings.map(r => new Decimal(r));
  const sum = decs.reduce((acc, val) => acc.plus(val), new Decimal(0));
  const mean = sum.dividedBy(decs.length).toNumber();
  
  const min = Decimal.min(...decs).toNumber();
  const max = Decimal.max(...decs).toNumber();
  const range = new Decimal(max).minus(min).toNumber();

  return { mean, range };
}

export interface ControlChartLimits {
  xBarCenter: number;
  xBarUcl: number;
  xBarLcl: number;
  rCenter: number;
  rUcl: number;
  rLcl: number;
}

export function calculateControlLimits(subgroups: { mean: number; range: number }[], n: number): ControlChartLimits {
  if (!subgroups || subgroups.length === 0) {
    return { xBarCenter: 0, xBarUcl: 0, xBarLcl: 0, rCenter: 0, rUcl: 0, rLcl: 0 };
  }

  const k = subgroups.length;
  const sumMeans = subgroups.reduce((acc, s) => acc.plus(s.mean), new Decimal(0));
  const xDoubleBar = sumMeans.dividedBy(k).toNumber();

  const sumRanges = subgroups.reduce((acc, s) => acc.plus(s.range), new Decimal(0));
  const rBar = sumRanges.dividedBy(k).toNumber();

  const constants = SPC_CONSTANTS[n] || SPC_CONSTANTS[5]; // Default n=5 if out of range

  const xBarUcl = new Decimal(xDoubleBar).plus(new Decimal(constants.A2).times(rBar)).toNumber();
  const xBarLcl = new Decimal(xDoubleBar).minus(new Decimal(constants.A2).times(rBar)).toNumber();

  const rUcl = new Decimal(constants.D4).times(rBar).toNumber();
  const rLcl = new Decimal(constants.D3).times(rBar).toNumber();

  return {
    xBarCenter: xDoubleBar,
    xBarUcl,
    xBarLcl,
    rCenter: rBar,
    rUcl,
    rLcl,
  };
}

export function calculateCapabilityIndices(
  subgroups: { mean: number; readings: number[] }[],
  usl: number,
  lsl: number,
  n: number
) {
  if (!subgroups || subgroups.length === 0) {
    return { cp: 0, cpk: 0, pp: 0, ppk: 0 };
  }

  // Calculate overall mean
  const allReadings = subgroups.flatMap(s => s.readings);
  if (allReadings.length === 0) return { cp: 0, cpk: 0, pp: 0, ppk: 0 };

  const totalSum = allReadings.reduce((acc, val) => acc.plus(val), new Decimal(0));
  const grandMean = totalSum.dividedBy(allReadings.length).toNumber();

  // Within-group standard deviation estimate (using d2)
  const constants = SPC_CONSTANTS[n] || SPC_CONSTANTS[5];
  const sumRanges = subgroups.reduce((acc, s) => {
    const r = s.readings.length > 0 ? Math.max(...s.readings) - Math.min(...s.readings) : 0;
    return acc.plus(r);
  }, new Decimal(0));
  const rBar = sumRanges.dividedBy(subgroups.length).toNumber();
  const sigmaWithin = rBar / constants.d2;

  // Overall standard deviation (sample std dev of all readings)
  const varianceSum = allReadings.reduce((acc, val) => {
    const diff = new Decimal(val).minus(grandMean);
    return acc.plus(diff.pow(2));
  }, new Decimal(0));
  const sigmaOverall = Math.sqrt(varianceSum.dividedBy(allReadings.length - 1 > 0 ? allReadings.length - 1 : 1).toNumber());

  // Cp = (USL - LSL) / (6 * sigmaWithin)
  const specSpread = new Decimal(usl).minus(lsl);
  const cp = sigmaWithin > 0 ? specSpread.dividedBy(6 * sigmaWithin).toNumber() : 0;

  // Cpk = min((USL - mean) / (3 * sigmaWithin), (mean - LSL) / (3 * sigmaWithin))
  const cpk1 = sigmaWithin > 0 ? new Decimal(usl).minus(grandMean).dividedBy(3 * sigmaWithin) : new Decimal(0);
  const cpk2 = sigmaWithin > 0 ? new Decimal(grandMean).minus(lsl).dividedBy(3 * sigmaWithin) : new Decimal(0);
  const cpk = Decimal.min(cpk1, cpk2).toNumber();

  // Pp = (USL - LSL) / (6 * sigmaOverall)
  const pp = sigmaOverall > 0 ? specSpread.dividedBy(6 * sigmaOverall).toNumber() : 0;

  // Ppk = min((USL - mean) / (3 * sigmaOverall), (mean - LSL) / (3 * sigmaOverall))
  const ppk1 = sigmaOverall > 0 ? new Decimal(usl).minus(grandMean).dividedBy(3 * sigmaOverall) : new Decimal(0);
  const ppk2 = sigmaOverall > 0 ? new Decimal(grandMean).minus(lsl).dividedBy(3 * sigmaOverall) : new Decimal(0);
  const ppk = Decimal.min(ppk1, ppk2).toNumber();

  return {
    cp: Number(cp.toFixed(2)),
    cpk: Number(cpk.toFixed(2)),
    pp: Number(pp.toFixed(2)),
    ppk: Number(ppk.toFixed(2)),
  };
}

export function checkNelsonRules(
  subgroups: { mean: number }[],
  limits: ControlChartLimits
): string[] {
  if (!subgroups || subgroups.length === 0) return [];
  const violations: string[] = [];
  const { xBarCenter, xBarUcl, xBarLcl } = limits;
  const sigmaEstimate = (xBarUcl - xBarCenter) / 3;

  if (sigmaEstimate <= 0) return [];

  const plus1Sigma = xBarCenter + sigmaEstimate;
  const plus2Sigma = xBarCenter + 2 * sigmaEstimate;
  const plus3Sigma = xBarUcl;

  const minus1Sigma = xBarCenter - sigmaEstimate;
  const minus2Sigma = xBarCenter - 2 * sigmaEstimate;
  const minus3Sigma = xBarLcl;

  // Rule 1: One point beyond 3 sigma
  const lastSub = subgroups[subgroups.length - 1];
  if (lastSub.mean > plus3Sigma || lastSub.mean < minus3Sigma) {
    violations.push('Nelson Rule 1: Point beyond 3σ control limits');
  }

  // Rule 2: Nine (or more) points in a row on one side of centerline
  if (subgroups.length >= 9) {
    const last9 = subgroups.slice(-9);
    const allAbove = last9.every(s => s.mean > xBarCenter);
    const allBelow = last9.every(s => s.mean < xBarCenter);
    if (allAbove || allBelow) {
      violations.push('Nelson Rule 2: 9 consecutive points on same side of center line');
    }
  }

  // Rule 3: Six (or more) points in a row continually increasing or decreasing
  if (subgroups.length >= 6) {
    const last6 = subgroups.slice(-6);
    let increasing = true;
    let decreasing = true;
    for (let i = 1; i < last6.length; i++) {
      if (last6[i].mean <= last6[i - 1].mean) increasing = false;
      if (last6[i].mean >= last6[i - 1].mean) decreasing = false;
    }
    if (increasing) violations.push('Nelson Rule 3: 6 consecutive points continually increasing');
    if (decreasing) violations.push('Nelson Rule 3: 6 consecutive points continually decreasing');
  }

  return violations;
}
