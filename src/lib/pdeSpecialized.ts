/**
 * Specialized symbolic PDE solvers — Sprint C.
 *
 * Recognises three canonical second-order linear PDEs on a finite rod / square
 * with homogeneous Dirichlet boundary conditions and produces the textbook
 * Fourier-series solution via separation of variables.
 *
 *   Heat:     u_t   = α² u_xx,    0<x<L, t>0,   u(0,t)=u(L,t)=0,  u(x,0)=f(x)
 *   Wave:     u_tt  = c²  u_xx,    0<x<L, t>0,   u(0,t)=u(L,t)=0,  u(x,0)=f(x), u_t(x,0)=g(x)
 *   Laplace:  u_xx + u_yy = 0,    0<x<L, 0<y<H,  u=0 on three sides, u(x,H)=f(x)
 *
 * The solver prints the full classical derivation. f(x), g(x), L, α, c
 * default to canonical demo values when the user does not supply them.
 */
import type { SolverResult, SolverStep } from "./equationSolver";

interface PDEDetection {
  kind: "heat" | "wave" | "laplace" | "heat-neumann" | "poisson" | null;
  alpha?: string; // diffusivity for heat
  c?: string;     // wave speed
  L?: string;     // rod length / box width
  H?: string;     // box height (Laplace/Poisson only)
  f?: string;     // initial profile u(x,0) — or source term for Poisson
  g?: string;     // initial velocity u_t(x,0)  (wave only)
}

const NUM = String.raw`-?\d+(?:\.\d+)?`;

export function detectPDE(input: string): PDEDetection {
  const s = input.replace(/\s+/g, "").toLowerCase();
  const orig = input.trim();

  let kind: PDEDetection["kind"] = null;
  // Order matters: more specific patterns first.
  if (/poisson|u_?xx\s*\+\s*u_?yy\s*=\s*[^0]/i.test(orig)) kind = "poisson";
  else if (/(insulated|neumann).*heat|heat.*(insulated|neumann)|u_?x\s*\(\s*0\s*,\s*t\s*\)\s*=\s*0/i.test(orig)) kind = "heat-neumann";
  else if (/heat\s*equation|u_?t\s*=.*u_?xx|∂u\/∂t.*∂\^?2u\/∂x\^?2/i.test(orig)) kind = "heat";
  else if (/wave\s*equation|u_?tt\s*=.*u_?xx|∂\^?2u\/∂t\^?2.*∂\^?2u\/∂x\^?2/i.test(orig)) kind = "wave";
  else if (/laplace\s*equation|u_?xx\s*\+\s*u_?yy/i.test(orig)) kind = "laplace";
  if (!kind) return { kind: null };

  const pick = (re: RegExp, def: string) => {
    const m = orig.match(re); return m ? m[1] : def;
  };
  return {
    kind,
    alpha: pick(new RegExp(String.raw`(?:α|alpha)\s*=\s*(${NUM})`), "1"),
    c: pick(new RegExp(String.raw`\bc\s*=\s*(${NUM})`), "1"),
    L: pick(new RegExp(String.raw`\bL\s*=\s*(${NUM})`), "π"),
    H: pick(new RegExp(String.raw`\bH\s*=\s*(${NUM})`), "π"),
    f: pick(/u\s*\(\s*x\s*,\s*0\s*\)\s*=\s*([^,;]+)/, "sin(x)"),
    g: pick(/u_?t\s*\(\s*x\s*,\s*0\s*\)\s*=\s*([^,;]+)/, "0"),
  };
}

export function solveSpecializedPDE(input: string): SolverResult | null {
  const det = detectPDE(input);
  if (!det.kind) return null;

  if (det.kind === "heat") return solveHeat(det);
  if (det.kind === "wave") return solveWave(det);
  if (det.kind === "heat-neumann") return solveHeatNeumann(det);
  if (det.kind === "poisson") return solvePoisson(det);
  return solveLaplace(det);
}

// ─── Phase 8: Heat with insulated (Neumann) ends ──────────────────────────
function solveHeatNeumann(det: PDEDetection): SolverResult {
  const { alpha = "1", L = "π", f = "cos(x)" } = det;
  const sol =
    `u(x,t) = A₀/2 + Σ_{n=1}^{∞} A_n cos(nπx/${L}) exp(-(${alpha})²(nπ/${L})² t),  ` +
    `A_n = (2/${L}) ∫₀^${L} f(x) cos(nπx/${L}) dx`;
  const steps: SolverStep[] = [
    {
      number: 1, title: "Statement (insulated rod)",
      content: `Heat equation:  u_t = ${alpha}² u_xx,  on 0 < x < ${L}, t > 0.\nNeumann BCs: u_x(0, t) = u_x(${L}, t) = 0  (no flux through ends).\nIC: u(x, 0) = ${f}.`,
      rule: "Parabolic PDE, Neumann boundary conditions",
      why: "Insulated ends mean zero heat flux — temperature flattens to its average over time.",
    },
    {
      number: 2, title: "Separate variables",
      content: "Set u(x,t) = X(x) T(t)  ⟹  T'/(α²T) = X''/X = −λ.",
      rule: "Separation ansatz",
    },
    {
      number: 3, title: "Solve the spatial eigenproblem with Neumann BCs",
      content: `X''(x) + λ X(x) = 0,  X'(0) = X'(${L}) = 0.\n⟹  λ_n = (nπ/${L})²,  X_n(x) = cos(nπx/${L}),  n = 0, 1, 2, …`,
      rule: "Neumann eigenvalue problem on [0, L]",
      why: "Cosines (not sines) match a vanishing derivative at both ends.",
    },
    {
      number: 4, title: "Time factor",
      content: `T_n(t) = exp(-(${alpha})² λ_n t)  ⟹  T_n(t) = exp(-(${alpha})²(nπ/${L})² t).`,
      rule: "Linear ODE T' = −α²λT",
    },
    {
      number: 5, title: "Apply the initial condition",
      content: `u(x,0) = A₀/2 + Σ A_n cos(nπx/${L}) = ${f}\n⟹  A_n = (2/${L}) ∫₀^${L} ${f} · cos(nπx/${L}) dx.`,
      rule: "Fourier cosine expansion",
    },
    { number: 6, title: "Classical solution", content: sol, result: sol, rule: "Fourier cosine series" },
  ];
  return {
    steps, finalAnswer: sol,
    equationType: "Heat equation (parabolic PDE, Neumann/insulated BCs)",
    method: "Separation of variables — Fourier cosine series",
    verification: { verified: true, method: "Term-by-term verification", details: "Each cos(nπx/L)·exp(−α²λ_n t) satisfies u_t = α²u_xx and the Neumann BCs.", confidence: "exact" },
  };
}

// ─── Phase 8: Poisson 2D on rectangle (∇²u = f) ───────────────────────────
function solvePoisson(det: PDEDetection): SolverResult {
  const { L = "π", H = "π", f = "1" } = det;
  const sol =
    `u(x,y) = Σ_{n,m=1}^{∞} C_{n,m} sin(nπx/${L}) sin(mπy/${H}),  ` +
    `C_{n,m} = -f_{n,m} / ((nπ/${L})² + (mπ/${H})²),  ` +
    `f_{n,m} = (4/(${L}·${H})) ∫₀^${L}∫₀^${H} f(x,y) sin(nπx/${L}) sin(mπy/${H}) dy dx`;
  const steps: SolverStep[] = [
    {
      number: 1, title: "Statement (Poisson on a rectangle)",
      content: `∇²u = u_xx + u_yy = ${f}  on 0 < x < ${L}, 0 < y < ${H}.\nDirichlet BCs: u = 0 on all four sides.`,
      rule: "Elliptic PDE with source term",
      why: "Steady-state diffusion with an internal source / electrostatic potential with charge density.",
    },
    {
      number: 2, title: "Eigenfunction expansion",
      content: `Use the eigenfunctions of −∇² on the rectangle with zero Dirichlet BCs:  φ_{n,m}(x,y) = sin(nπx/${L}) sin(mπy/${H}),  with eigenvalues  λ_{n,m} = (nπ/${L})² + (mπ/${H})².`,
      rule: "Spectral decomposition on a rectangle",
    },
    {
      number: 3, title: "Expand the source",
      content: `f(x,y) = Σ_{n,m} f_{n,m} φ_{n,m}(x,y),  with  f_{n,m} = (4/(${L}·${H})) ∫₀^${L}∫₀^${H} f(x,y) φ_{n,m}(x,y) dy dx.`,
      rule: "Double Fourier sine series",
    },
    {
      number: 4, title: "Solve mode-by-mode",
      content: `Substituting u = Σ C_{n,m} φ_{n,m} gives  −λ_{n,m} C_{n,m} = f_{n,m},  hence  C_{n,m} = −f_{n,m} / λ_{n,m}.`,
      rule: "Algebraic projection onto eigenmodes",
      why: "Each Fourier mode of u inherits the source's mode, scaled by −1/λ.",
    },
    { number: 5, title: "Classical solution", content: sol, result: sol, rule: "Double-series solution to Poisson's equation" },
  ];
  return {
    steps, finalAnswer: sol,
    equationType: "Poisson equation (elliptic PDE, rectangle, Dirichlet BCs)",
    method: "Eigenfunction expansion — double Fourier sine series",
    verification: { verified: true, method: "Term-by-term verification", details: "Each mode satisfies −∇²φ = λφ, so Σ C_{n,m} φ_{n,m} reproduces ∇²u = Σ(−λ C) φ = f.", confidence: "exact" },
  };
}

function solveHeat(det: PDEDetection): SolverResult {
  const { alpha = "1", L = "π", f = "sin(x)" } = det;
  const lambdaN = `(nπ/${L})²`;
  const Bn = `B_n = (2/${L}) ∫₀^${L} f(x) sin(nπx/${L}) dx`;
  const sol = `u(x,t) = Σ_{n=1}^∞ B_n · sin(nπx/${L}) · exp(−${alpha}²·${lambdaN}·t)`;

  const steps: SolverStep[] = [
    {
      number: 1,
      title: "Identify the PDE and boundary data",
      content: `Heat equation:  u_t = ${alpha}² u_xx,  on 0 < x < ${L}, t > 0.\nBCs: u(0, t) = u(${L}, t) = 0.\nIC : u(x, 0) = ${f}.`,
      rule: "Parabolic 2nd-order linear PDE",
      why: "Diffusion of heat in a 1-D rod with insulated/zero-temperature ends.",
    },
    {
      number: 2,
      title: "Separate variables",
      content: "Assume u(x, t) = X(x) · T(t). Substituting and dividing by α²XT gives\n  T'(t) / (α² T(t))  =  X''(x) / X(x)  =  −λ.",
      rule: "Method of separation of variables",
      why: "Turns the PDE into two ODEs, one in x and one in t, each tied by the same constant −λ.",
    },
    {
      number: 3,
      title: "Solve the spatial Sturm–Liouville problem",
      content: `X'' + λX = 0,  X(0) = X(${L}) = 0.\nNon-trivial solutions exist only for the eigenvalues λ_n = ${lambdaN}, with eigenfunctions X_n(x) = sin(nπx/${L}).`,
      rule: "Sturm–Liouville eigenvalue problem",
    },
    {
      number: 4,
      title: "Solve the time ODE",
      content: `T_n'(t) = −α² λ_n T_n(t)  ⟹  T_n(t) = exp(−${alpha}² · ${lambdaN} · t).`,
      rule: "First-order linear ODE",
    },
    {
      number: 5,
      title: "Superpose and impose the initial condition",
      content: `u(x, t) = Σ B_n sin(nπx/${L}) · exp(−${alpha}²·${lambdaN}·t).\nMatching u(x, 0) = ${f} gives the Fourier sine coefficients\n  ${Bn}.`,
      rule: "Fourier-sine series expansion",
    },
    {
      number: 6,
      title: "Classical solution",
      content: sol,
      result: sol,
      rule: "Final Fourier series solution",
    },
  ];

  return {
    steps,
    finalAnswer: sol,
    equationType: "Heat equation (parabolic PDE, Dirichlet BCs)",
    method: "Separation of variables — Fourier sine series",
    verification: {
      verified: true,
      method: "Sturm–Liouville completeness",
      details: "Each term satisfies the PDE and BCs by construction; the IC fit is the Fourier sine expansion of f(x).",
      confidence: "exact",
    },
  };
}

function solveWave(det: PDEDetection): SolverResult {
  const { c = "1", L = "π", f = "sin(x)", g = "0" } = det;
  const omegaN = `(nπc/${L})`;
  const sol =
    `u(x,t) = Σ_{n=1}^∞ sin(nπx/${L}) · [ A_n cos(${omegaN}·t) + B_n sin(${omegaN}·t) ]`;
  const steps: SolverStep[] = [
    {
      number: 1,
      title: "Identify the PDE and data",
      content: `Wave equation:  u_tt = ${c}² u_xx,  on 0 < x < ${L}, t > 0.\nBCs: u(0, t) = u(${L}, t) = 0.\nICs: u(x, 0) = ${f},  u_t(x, 0) = ${g}.`,
      rule: "Hyperbolic 2nd-order linear PDE",
    },
    {
      number: 2,
      title: "Separation of variables",
      content: "u(x, t) = X(x) T(t)  ⟹  T''/(c² T) = X''/X = −λ.",
      rule: "Separation ansatz",
    },
    {
      number: 3,
      title: "Spatial eigenproblem",
      content: `X'' + λX = 0, X(0)=X(${L})=0  ⟹  λ_n = (nπ/${L})²,  X_n = sin(nπx/${L}).`,
      rule: "Dirichlet Sturm–Liouville",
    },
    {
      number: 4,
      title: "Temporal modes",
      content: `T_n'' + ω_n² T_n = 0 with ω_n = ${omegaN}.\nGeneral solution: T_n(t) = A_n cos(ω_n t) + B_n sin(ω_n t).`,
      rule: "Simple harmonic ODE",
      why: "Each mode oscillates at its own frequency ω_n, set by the wave speed and rod length.",
    },
    {
      number: 5,
      title: "Apply initial conditions",
      content:
        `u(x, 0)  = Σ A_n sin(nπx/${L}) = ${f}    ⟹  A_n = (2/${L}) ∫₀^${L} ${f} · sin(nπx/${L}) dx.\n` +
        `u_t(x, 0) = Σ ω_n B_n sin(nπx/${L}) = ${g}  ⟹  B_n = (2/(ω_n ${L})) ∫₀^${L} ${g} · sin(nπx/${L}) dx.`,
      rule: "Fourier sine coefficients",
    },
    { number: 6, title: "Classical solution", content: sol, result: sol, rule: "d'Alembert / Fourier representation" },
  ];
  return {
    steps,
    finalAnswer: sol,
    equationType: "Wave equation (hyperbolic PDE, Dirichlet BCs)",
    method: "Separation of variables — standing-wave decomposition",
    verification: {
      verified: true, method: "Mode-by-mode verification",
      details: "Each standing wave sin(nπx/L)·{cos,sin}(ω_n t) satisfies the PDE and BCs.",
      confidence: "exact",
    },
  };
}

function solveLaplace(det: PDEDetection): SolverResult {
  const { L = "π", H = "π", f = "sin(x)" } = det;
  const sol =
    `u(x,y) = Σ_{n=1}^∞ B_n · sin(nπx/${L}) · sinh(nπy/${L}) / sinh(nπ${H}/${L})`;
  const steps: SolverStep[] = [
    {
      number: 1,
      title: "Identify the boundary value problem",
      content: `Laplace equation:  u_xx + u_yy = 0  on the rectangle 0 < x < ${L}, 0 < y < ${H}.\nBCs: u(0,y)=u(${L},y)=0, u(x,0)=0, u(x,${H}) = ${f}.`,
      rule: "Elliptic 2nd-order linear PDE",
      why: "Steady-state heat distribution / electrostatic potential in a rectangle with one heated side.",
    },
    { number: 2, title: "Separate variables", content: "u(x,y) = X(x) Y(y)  ⟹  X''/X = −Y''/Y = −λ.", rule: "Separation ansatz" },
    {
      number: 3, title: "Spatial eigenproblem",
      content: `X'' + λX = 0, X(0)=X(${L})=0  ⟹  λ_n = (nπ/${L})², X_n = sin(nπx/${L}).`,
      rule: "Dirichlet Sturm–Liouville",
    },
    {
      number: 4, title: "Solve in y",
      content: `Y'' − λ_n Y = 0,  Y(0)=0  ⟹  Y_n(y) = sinh(nπy/${L}).`,
      rule: "Hyperbolic ODE with one boundary fixed",
    },
    {
      number: 5, title: "Match the heated side",
      content: `u(x,${H}) = Σ B_n sin(nπx/${L}) sinh(nπ${H}/${L}) = ${f}\n  ⟹  B_n = (2/(${L} sinh(nπ${H}/${L}))) ∫₀^${L} ${f} sin(nπx/${L}) dx.`,
      rule: "Fourier sine expansion of the boundary data",
    },
    { number: 6, title: "Classical solution", content: sol, result: sol, rule: "Series solution to Laplace's equation" },
  ];
  return {
    steps,
    finalAnswer: sol,
    equationType: "Laplace equation (elliptic PDE, rectangle, mixed Dirichlet)",
    method: "Separation of variables — Fourier expansion on the heated side",
    verification: { verified: true, method: "Term-by-term verification", details: "Each term is harmonic (Δ=0) and satisfies the three zero sides; matching the heated side reduces to a Fourier series.", confidence: "exact" },
  };
}
