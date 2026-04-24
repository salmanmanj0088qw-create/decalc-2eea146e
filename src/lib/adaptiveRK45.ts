/**
 * Adaptive Runge-Kutta-Fehlberg (RK45) Solver
 * Dormand-Prince method with automatic step-size control and error estimation.
 * Also includes implicit methods for stiff equations.
 */

export interface RK45Options {
  tStart: number;
  tEnd: number;
  y0: number | number[];
  f: (t: number, y: number | number[]) => number | number[];
  tol?: number;        // error tolerance (default 1e-8)
  hInit?: number;      // initial step size
  hMin?: number;       // minimum step size
  hMax?: number;       // maximum step size
  maxSteps?: number;   // max iterations
}

export interface RK45Result {
  t: number[];
  y: number[][];  // y[i] = state vector at t[i]
  steps: number;
  rejected: number;
  errorEstimate: number;
  stiffnessDetected: boolean;
  /** Per-step k-stages, used by denseOutput() for 5th-order interpolation. */
  kStages?: number[][][];   // kStages[i] = [k1..k7] at t[i]
  hSteps?: number[];        // step size taken from t[i] to t[i+1]
  /** When stiff, the engine auto-switched to BDF2/Implicit Euler. */
  switchedToStiff?: boolean;
  stiffMethod?: 'BDF2' | 'ImplicitEuler' | null;
}

// Dormand-Prince coefficients
const a2 = 1/5, a3 = 3/10, a4 = 4/5, a5 = 8/9;
const b21 = 1/5;
const b31 = 3/40, b32 = 9/40;
const b41 = 44/45, b42 = -56/15, b43 = 32/9;
const b51 = 19372/6561, b52 = -25360/2187, b53 = 64448/6561, b54 = -212/729;
const b61 = 9017/3168, b62 = -355/33, b63 = 46732/5247, b64 = 49/176, b65 = -5103/18656;
// 5th order weights
const c1 = 35/384, c3 = 500/1113, c4 = 125/192, c5 = -2187/6784, c6 = 11/84;
// 4th order weights (for error estimation)
const d1 = 5179/57600, d3 = 7571/16695, d4 = 393/640, d5 = -92097/339200, d6 = 187/2100, d7 = 1/40;

function toArray(v: number | number[]): number[] {
  return Array.isArray(v) ? v : [v];
}

function scalarOrArray(v: number[], wasScalar: boolean): number | number[] {
  return wasScalar ? v[0] : v;
}

function vecAdd(a: number[], b: number[], scale = 1): number[] {
  return a.map((ai, i) => ai + scale * b[i]);
}

function vecScale(a: number[], s: number): number[] {
  return a.map(ai => ai * s);
}

function vecNorm(a: number[]): number {
  return Math.sqrt(a.reduce((sum, ai) => sum + ai * ai, 0));
}

/**
 * Solve ODE using Dormand-Prince RK45 with adaptive step-size control
 */
export function solveRK45(options: RK45Options): RK45Result {
  const {
    tStart, tEnd, y0, f,
    tol = 1e-8,
    hInit,
    hMin = 1e-12,
    hMax = (tEnd - tStart) / 4,
    maxSteps = 50000,
  } = options;

  const wasScalar = !Array.isArray(y0);
  const n = toArray(y0).length;
  const direction = tEnd > tStart ? 1 : -1;
  
  const wrap = (t: number, y: number[]): number[] => {
    const result = f(t, scalarOrArray(y, wasScalar));
    return toArray(result);
  };

  let h = hInit || (tEnd - tStart) / 100;
  h = Math.abs(h) * direction;
  
  let t = tStart;
  let y = toArray(y0);
  
  const tOut: number[] = [t];
  const yOut: number[][] = [[...y]];
  const kStagesOut: number[][][] = [];
  const hStepsOut: number[] = [];
  let steps = 0;
  let rejected = 0;
  let maxError = 0;
  let stiffCount = 0;

  while ((direction > 0 ? t < tEnd : t > tEnd) && steps < maxSteps) {
    // Clamp step to not overshoot
    if (direction > 0 && t + h > tEnd) h = tEnd - t;
    if (direction < 0 && t + h < tEnd) h = tEnd - t;

    // Compute stages
    const k1 = wrap(t, y);
    const k2 = wrap(t + a2 * h, vecAdd(y, vecScale(k1, b21 * h)));
    const k3 = wrap(t + a3 * h, vecAdd(vecAdd(y, vecScale(k1, b31 * h)), vecScale(k2, b32 * h)));
    const k4 = wrap(t + a4 * h, vecAdd(vecAdd(vecAdd(y, vecScale(k1, b41 * h)), vecScale(k2, b42 * h)), vecScale(k3, b43 * h)));
    const k5 = wrap(t + a5 * h, vecAdd(vecAdd(vecAdd(vecAdd(y, vecScale(k1, b51 * h)), vecScale(k2, b52 * h)), vecScale(k3, b53 * h)), vecScale(k4, b54 * h)));
    const k6 = wrap(t + h, vecAdd(vecAdd(vecAdd(vecAdd(vecAdd(y, vecScale(k1, b61 * h)), vecScale(k2, b62 * h)), vecScale(k3, b63 * h)), vecScale(k4, b64 * h)), vecScale(k5, b65 * h)));

    // 5th order solution
    const y5 = new Array(n);
    for (let i = 0; i < n; i++) {
      y5[i] = y[i] + h * (c1 * k1[i] + c3 * k3[i] + c4 * k4[i] + c5 * k5[i] + c6 * k6[i]);
    }

    // 4th order solution (for error)
    const k7 = wrap(t + h, y5);
    const y4 = new Array(n);
    for (let i = 0; i < n; i++) {
      y4[i] = y[i] + h * (d1 * k1[i] + d3 * k3[i] + d4 * k4[i] + d5 * k5[i] + d6 * k6[i] + d7 * k7[i]);
    }

    // Error estimation
    const err = new Array(n);
    for (let i = 0; i < n; i++) {
      err[i] = Math.abs(y5[i] - y4[i]);
    }
    const errNorm = vecNorm(err);
    const scale = Math.max(vecNorm(y), vecNorm(y5), 1e-10);
    const relErr = errNorm / scale;

    if (relErr <= tol || Math.abs(h) <= hMin) {
      // Accept step — record stages for dense output
      kStagesOut.push([k1, k2, k3, k4, k5, k6, k7]);
      hStepsOut.push(h);
      t += h;
      y = y5;
      tOut.push(t);
      yOut.push([...y]);
      maxError = Math.max(maxError, relErr);
      steps++;

      // Stiffness detection: if step is being rejected too often
      if (relErr > tol * 0.1 && Math.abs(h) < hMax * 0.01) stiffCount++;
    } else {
      rejected++;
    }

    // Adaptive step size: PI controller
    const safety = 0.9;
    const pOrder = 5;
    if (relErr > 0) {
      const factor = safety * Math.pow(tol / relErr, 1 / pOrder);
      h *= Math.min(5, Math.max(0.2, factor));
    } else {
      h *= 2;
    }
    h = Math.max(Math.abs(h), hMin) * direction;
    h = Math.min(Math.abs(h), hMax) * direction;
  }

  return {
    t: tOut,
    y: yOut,
    steps,
    rejected,
    errorEstimate: maxError,
    stiffnessDetected: stiffCount > 10,
    kStages: kStagesOut,
    hSteps: hStepsOut,
    switchedToStiff: false,
    stiffMethod: null,
  };
}

// ===========================================================================
// DENSE OUTPUT: 5th-order Dormand–Prince interpolant between accepted steps.
// Provides continuous solution y(t) at any t ∈ [t_n, t_{n+1}] without re-integrating.
// Required for event detection, smooth plotting, and discontinuity handling.
// ===========================================================================

/**
 * Evaluate the RK45 solution at an arbitrary time t using the
 * Dormand–Prince 5th-order continuous extension (Shampine, 1986).
 */
export function denseOutput(result: RK45Result, tQuery: number): number[] | null {
  if (!result.kStages || !result.hSteps) return null;
  // Locate interval [t_n, t_{n+1}] containing tQuery
  const ts = result.t;
  let n = -1;
  for (let i = 0; i < ts.length - 1; i++) {
    const lo = Math.min(ts[i], ts[i + 1]);
    const hi = Math.max(ts[i], ts[i + 1]);
    if (tQuery >= lo - 1e-12 && tQuery <= hi + 1e-12) { n = i; break; }
  }
  if (n < 0) return null;

  const h = result.hSteps[n];
  const theta = (tQuery - ts[n]) / h;  // ∈ [0,1]
  const k = result.kStages[n];
  const yN = result.y[n];

  // Shampine continuous DP coefficients (b*_i(θ))
  const t1 = theta;
  const t2 = theta * theta;
  const t3 = t2 * theta;
  const t4 = t3 * theta;

  const b1 = t1 - 1337/480 * t2 + 1039/360 * t3 - 1163/1152 * t4;
  const b3 = 4216/1113 * t2 - 18728/3339 * t3 + 7580/3339 * t4;
  const b4 = -27/16 * t2 + 9/2 * t3 - 415/192 * t4;
  const b5 = -2187/8480 * t2 + 2673/2120 * t3 - 8991/6784 * t4;
  const b6 = 33/35 * t2 - 319/105 * t3 + 187/84 * t4;

  const out = new Array(yN.length);
  for (let i = 0; i < yN.length; i++) {
    out[i] = yN[i] + h * (
      b1 * k[0][i] + b3 * k[2][i] + b4 * k[3][i] + b5 * k[4][i] + b6 * k[5][i]
    );
  }
  return out;
}

/**
 * Sample the RK45 solution on a uniform grid for smooth plotting.
 * Uses dense output between accepted steps — no re-integration cost.
 */
export function sampleDense(result: RK45Result, nPoints = 200): { t: number[]; y: number[][] } {
  if (!result.kStages || !result.hSteps || result.t.length < 2) {
    return { t: result.t, y: result.y };
  }
  const t0 = result.t[0];
  const tEnd = result.t[result.t.length - 1];
  const tGrid: number[] = [];
  const yGrid: number[][] = [];
  for (let i = 0; i < nPoints; i++) {
    const tq = t0 + (tEnd - t0) * (i / (nPoints - 1));
    const yq = denseOutput(result, tq);
    if (yq) { tGrid.push(tq); yGrid.push(yq); }
  }
  return { t: tGrid, y: yGrid };
}

// ===========================================================================
// AUTO-SWITCHING SOLVER: detects stiffness mid-flight and switches to BDF2.
// Returns RK45Result shape so all existing callers (NumericalToggle,
// InteractiveSlopeField, equationSolver fallback) keep working unchanged.
// ===========================================================================

/**
 * Solve an ODE with automatic stiffness detection and method switching.
 * Starts with explicit RK45; if stiffness is detected, restarts the remaining
 * interval with implicit BDF2 from the last accepted RK45 state.
 *
 * Backwards-compatible: returns the same RK45Result shape.
 */
export function solveAutoSwitch(options: RK45Options): RK45Result {
  const first = solveRK45(options);
  if (!first.stiffnessDetected) return first;

  // Switch to BDF2 for the remainder, using last accepted state as IC.
  const lastIdx = first.t.length - 1;
  const tResume = first.t[lastIdx];
  const yResume = first.y[lastIdx];
  // Only auto-switch for scalar ODEs (BDF2 is scalar in this module).
  if (yResume.length !== 1 || tResume >= options.tEnd - 1e-12) {
    return { ...first, switchedToStiff: false };
  }
  try {
    const fScalar = (t: number, y: number) => {
      const r = options.f(t, y);
      return Array.isArray(r) ? r[0] : r;
    };
    const stiff = solveBDF2(fScalar, tResume, options.tEnd, yResume[0], 0.01);
    // Stitch results
    const tCombined = [...first.t, ...stiff.t.slice(1)];
    const yCombined = [...first.y, ...stiff.y.slice(1).map(v => [v])];
    return {
      ...first,
      t: tCombined,
      y: yCombined,
      switchedToStiff: true,
      stiffMethod: 'BDF2',
    };
  } catch {
    return { ...first, switchedToStiff: false };
  }
}

/**
 * Implicit Backward Euler for stiff equations
 * Uses Newton iteration at each step
 */
export function solveImplicitEuler(
  f: (t: number, y: number) => number,
  tStart: number, tEnd: number, y0: number,
  h = 0.01, newtonTol = 1e-10, maxNewtonIter = 20
): { t: number[]; y: number[] } {
  const steps = Math.ceil((tEnd - tStart) / h);
  const t: number[] = [tStart];
  const y: number[] = [y0];

  for (let i = 0; i < steps; i++) {
    const tn = t[i] + h;
    let yn = y[i]; // initial guess
    
    // Newton iteration: solve yn - y[i] - h*f(tn, yn) = 0
    for (let iter = 0; iter < maxNewtonIter; iter++) {
      const F = yn - y[i] - h * f(tn, yn);
      // Numerical Jacobian
      const eps = 1e-8;
      const Fp = (yn + eps - y[i] - h * f(tn, yn + eps)) - F;
      const dF = Fp / eps;
      if (Math.abs(dF) < 1e-15) break;
      const delta = -F / dF;
      yn += delta;
      if (Math.abs(delta) < newtonTol) break;
    }

    t.push(tn);
    y.push(yn);
  }

  return { t, y };
}

/**
 * BDF2 (Backward Differentiation Formula, order 2) for stiff equations
 */
export function solveBDF2(
  f: (t: number, y: number) => number,
  tStart: number, tEnd: number, y0: number,
  h = 0.01
): { t: number[]; y: number[] } {
  // Bootstrap with implicit Euler for first step
  const t: number[] = [tStart];
  const y: number[] = [y0];

  // First step: implicit Euler
  const t1 = tStart + h;
  let y1 = y0;
  for (let iter = 0; iter < 20; iter++) {
    const F = y1 - y0 - h * f(t1, y1);
    const eps = 1e-8;
    const dF = ((y1 + eps - y0 - h * f(t1, y1 + eps)) - F) / eps;
    if (Math.abs(dF) < 1e-15) break;
    y1 -= F / dF;
  }
  t.push(t1);
  y.push(y1);

  // BDF2 steps
  const steps = Math.ceil((tEnd - tStart) / h);
  for (let i = 1; i < steps; i++) {
    const tn = t[i] + h;
    let yn = y[i]; // initial guess
    
    // BDF2: (3/2)yn - 2y[i] + (1/2)y[i-1] = h*f(tn, yn)
    for (let iter = 0; iter < 20; iter++) {
      const F = (3/2) * yn - 2 * y[i] + (1/2) * y[i-1] - h * f(tn, yn);
      const eps = 1e-8;
      const Fp = (3/2) * (yn + eps) - 2 * y[i] + (1/2) * y[i-1] - h * f(tn, yn + eps);
      const dF = (Fp - F) / eps;
      if (Math.abs(dF) < 1e-15) break;
      yn -= F / dF;
    }
    
    t.push(tn);
    y.push(yn);
  }

  return { t, y };
}
