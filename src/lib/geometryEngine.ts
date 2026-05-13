/**
 * Geometry & Trigonometry Engine — deterministic, no AI.
 * Triangle solver (SSS/SAS/ASA/AAS/SSA), 2D/3D distance & angles,
 * polygon area, common shape areas/volumes/surface areas.
 */

const deg = (rad: number) => (rad * 180) / Math.PI;
const rad = (degVal: number) => (degVal * Math.PI) / 180;

export interface Triangle {
  a: number; b: number; c: number;       // side lengths
  A: number; B: number; C: number;       // angles in degrees
  area: number;
  perimeter: number;
  type: string;                           // SSS/SAS/etc.
}

/** Solve a triangle given any valid combination. Angles in degrees. */
export function solveTriangle(input: {
  a?: number; b?: number; c?: number;
  A?: number; B?: number; C?: number;
}): Triangle {
  let { a, b, c, A, B, C } = input;
  const known = (v: number | undefined) => v !== undefined && Number.isFinite(v) && v > 0;
  const sides = [a, b, c].filter(known).length;
  const angles = [A, B, C].filter(known).length;

  let kind = "";

  if (sides === 3) {
    kind = "SSS";
    A = deg(Math.acos((b!*b! + c!*c! - a!*a!) / (2*b!*c!)));
    B = deg(Math.acos((a!*a! + c!*c! - b!*b!) / (2*a!*c!)));
    C = 180 - A - B;
  } else if (sides === 2 && angles === 1) {
    // SAS if angle is between known sides; SSA otherwise
    if (known(a) && known(b) && known(C)) {
      kind = "SAS";
      c = Math.sqrt(a!*a! + b!*b! - 2*a!*b!*Math.cos(rad(C!)));
      A = deg(Math.asin(a! * Math.sin(rad(C!)) / c));
      B = 180 - C! - A;
    } else if (known(a) && known(c) && known(B)) {
      kind = "SAS";
      b = Math.sqrt(a!*a! + c!*c! - 2*a!*c!*Math.cos(rad(B!)));
      A = deg(Math.asin(a! * Math.sin(rad(B!)) / b));
      C = 180 - B! - A;
    } else if (known(b) && known(c) && known(A)) {
      kind = "SAS";
      a = Math.sqrt(b!*b! + c!*c! - 2*b!*c!*Math.cos(rad(A!)));
      B = deg(Math.asin(b! * Math.sin(rad(A!)) / a));
      C = 180 - A! - B;
    } else {
      kind = "SSA";
      // Use law of sines on the opposite-known pair
      // Find a side & its opposite angle that are both known
      const pairs: [number, number, "a"|"b"|"c", "A"|"B"|"C"][] = [];
      if (known(a) && known(A)) pairs.push([a!, A!, "a", "A"]);
      if (known(b) && known(B)) pairs.push([b!, B!, "b", "B"]);
      if (known(c) && known(C)) pairs.push([c!, C!, "c", "C"]);
      if (!pairs.length) throw new Error("SSA requires a known side and its opposite angle.");
      const [s0, ang0] = pairs[0];
      const sineRatio = s0 / Math.sin(rad(ang0));
      // Determine the other known side
      const sideNames: ("a"|"b"|"c")[] = ["a", "b", "c"];
      const sideVals = { a, b, c };
      const angleVals: Record<string, number | undefined> = { A, B, C };
      const otherSide = sideNames.find(n => known(sideVals[n]) && n !== pairs[0][2])!;
      const oppAngleName = otherSide.toUpperCase() as "A"|"B"|"C";
      const sinAng = sideVals[otherSide]! / sineRatio;
      if (sinAng > 1) throw new Error("No solution (SSA: side too short).");
      angleVals[oppAngleName] = deg(Math.asin(sinAng));
      // Compute remaining angle
      const used = new Set([pairs[0][3], oppAngleName]);
      const remaining = (["A","B","C"] as const).find(x => !used.has(x))!;
      angleVals[remaining] = 180 - angleVals[pairs[0][3]]! - angleVals[oppAngleName]!;
      // Compute remaining side
      const remSide = sideNames.find(n => !known(sideVals[n]))!;
      sideVals[remSide] = Math.sin(rad(angleVals[remSide.toUpperCase()]!)) * sineRatio;
      a = sideVals.a; b = sideVals.b; c = sideVals.c;
      A = angleVals.A; B = angleVals.B; C = angleVals.C;
    }
  } else if (sides === 1 && angles === 2) {
    kind = known(A) && known(B) ? (A! + B! < 180 ? "ASA/AAS" : "ASA/AAS") : "ASA/AAS";
    if (!known(A)) A = 180 - B! - C!;
    if (!known(B)) B = 180 - A! - C!;
    if (!known(C)) C = 180 - A! - B!;
    const sineRatio = known(a) ? a! / Math.sin(rad(A!))
                    : known(b) ? b! / Math.sin(rad(B!))
                    : c! / Math.sin(rad(C!));
    if (!known(a)) a = sineRatio * Math.sin(rad(A!));
    if (!known(b)) b = sineRatio * Math.sin(rad(B!));
    if (!known(c)) c = sineRatio * Math.sin(rad(C!));
  } else if (angles === 3) {
    throw new Error("AAA does not determine a unique triangle (similar triangles).");
  } else {
    throw new Error("Need 3 measurements (with at least one side) to solve a triangle.");
  }

  const s = (a! + b! + c!) / 2;
  const area = Math.sqrt(Math.max(0, s * (s - a!) * (s - b!) * (s - c!)));
  return {
    a: a!, b: b!, c: c!,
    A: A!, B: B!, C: C!,
    area,
    perimeter: a! + b! + c!,
    type: kind,
  };
}

// 2D / 3D vector helpers
export const distance2D = (p1: [number, number], p2: [number, number]) => Math.hypot(p2[0]-p1[0], p2[1]-p1[1]);
export const distance3D = (p1: [number, number, number], p2: [number, number, number]) =>
  Math.hypot(p2[0]-p1[0], p2[1]-p1[1], p2[2]-p1[2]);

export const midpoint2D = (p1: [number, number], p2: [number, number]): [number, number] =>
  [(p1[0]+p2[0])/2, (p1[1]+p2[1])/2];

export const angleBetweenVectors = (u: number[], v: number[]): number => {
  const dot = u.reduce((s, x, i) => s + x * v[i], 0);
  const nu = Math.hypot(...u), nv = Math.hypot(...v);
  if (nu === 0 || nv === 0) throw new Error("Zero-length vector.");
  return deg(Math.acos(Math.max(-1, Math.min(1, dot / (nu * nv)))));
};

/** Shoelace area of 2D polygon (vertices in order). */
export const polygonArea = (pts: [number, number][]): number => {
  let s = 0;
  for (let i = 0; i < pts.length; i++) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[(i + 1) % pts.length];
    s += x1 * y2 - x2 * y1;
  }
  return Math.abs(s) / 2;
};

// Common shapes
export const circle = (r: number) => ({
  area: Math.PI * r * r,
  circumference: 2 * Math.PI * r,
});
export const rectangle = (w: number, h: number) => ({
  area: w * h,
  perimeter: 2 * (w + h),
  diagonal: Math.hypot(w, h),
});
export const sphere = (r: number) => ({
  surfaceArea: 4 * Math.PI * r * r,
  volume: (4/3) * Math.PI * r * r * r,
});
export const cone = (r: number, h: number) => ({
  volume: (1/3) * Math.PI * r * r * h,
  slant: Math.hypot(r, h),
  lateralArea: Math.PI * r * Math.hypot(r, h),
  surfaceArea: Math.PI * r * (r + Math.hypot(r, h)),
});
export const cylinder = (r: number, h: number) => ({
  volume: Math.PI * r * r * h,
  surfaceArea: 2 * Math.PI * r * (r + h),
  lateralArea: 2 * Math.PI * r * h,
});
export const rectPrism = (l: number, w: number, h: number) => ({
  volume: l * w * h,
  surfaceArea: 2 * (l*w + l*h + w*h),
  diagonal: Math.hypot(l, w, h),
});
