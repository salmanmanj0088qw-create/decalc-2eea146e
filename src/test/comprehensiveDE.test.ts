import { describe, it, expect } from "vitest";
import { solveEquation } from "@/lib/equationSolver";

/** Reject placeholder/broken answers */
function assertValid(answer: string) {
  expect(answer).toBeTruthy();
  expect(answer.toLowerCase()).not.toContain("could not");
  expect(answer.toLowerCase()).not.toContain("not yet supported");
  expect(answer).not.toContain("undefined");
  expect(answer).not.toContain("NaN");
}

const solved = (eq: string) => {
  const r = solveEquation(eq);
  assertValid(r.finalAnswer);
  expect(r.steps.length).toBeGreaterThan(0);
  return r;
};

// ===== FIRST-ORDER ODEs =====

describe("Separable ODEs", () => {
  it("#1: dy/dx = xy → y = Ce^(x²/2)", () => {
    const r = solved("dy/dx = xy");
    expect(r.finalAnswer).toMatch(/e.*x.*2/i);
  });

  it("#15: dy/dx = y² - 1 (autonomous separable)", () => {
    const r = solved("dy/dx = y^2 - 1");
    expect(r.steps.length).toBeGreaterThan(0);
  });

  it("#17: xdy - ydx = 0 → y = Cx", () => {
    const r = solved("dy/dx = y/x");
    expect(r.finalAnswer).toMatch(/C.*x|y\s*=\s*Cx/i);
  });
});

describe("Homogeneous ODEs (y/x type)", () => {
  it("#3: dy/dx = (x² + y²)/(2xy)", () => {
    const r = solved("dy/dx = (x^2 + y^2)/(2xy)");
    expect(r.steps.length).toBeGreaterThan(0);
  });

  it("#4: dy/dx = (x+y)/x", () => {
    const r = solved("dy/dx = (x+y)/x");
    expect(r.steps.length).toBeGreaterThan(0);
  });
});

describe("Exact Equations", () => {
  it("#5: (2xy + y²) dx + (x² + 2xy) dy = 0", () => {
    const r = solved("(2xy + y^2) dx + (x^2 + 2xy) dy = 0");
    expect(r.steps.length).toBeGreaterThan(0);
  });
});

describe("Bernoulli Equations", () => {
  it("#7: y' + y = y²x (Bernoulli)", () => {
    const r = solved("bernoulli y' + y = y^2 * x");
    expect(r.equationType).toBeTruthy();
  });
});

describe("Riccati Equations", () => {
  it("#10: dy/dx = 2 + 3y + y²", () => {
    const r = solved("riccati y' = 2 + 3y + y^2");
    expect(r.equationType).toContain("Riccati");
  });
});

describe("Lagrange Equations", () => {
  it("#11: y = xp + p² (Clairaut special case)", () => {
    const r = solved("lagrange y = x*p + p^2");
    expect(r.finalAnswer).toMatch(/C/);
  });

  it("#13: y = xy' + (y')² (Clairaut form)", () => {
    const r = solved("clairaut y = xy' + (y')^2");
    expect(r.equationType).toContain("Clairaut");
  });
});

// ===== SECOND-ORDER ODEs =====

describe("Second-Order Linear ODEs (constant coefficients)", () => {
  it("#21: y'' + 3y' + 2y = 0 → distinct real roots", () => {
    const r = solved("y'' + 3y' + 2y = 0");
    expect(r.finalAnswer).toContain("e^(-1x)");
    expect(r.finalAnswer).toContain("e^(-2x)");
  });

  it("#22: y'' + 4y' + 3y = e^x → nonhomogeneous", () => {
    const r = solved("y'' + 4y' + 3y = e^(1x)");
    expect(r.finalAnswer).toMatch(/e.*x/);
  });

  it("#28: y'' + 5y' + 6y = cos(2x) (forced oscillator)", () => {
    const r = solved("y'' + 5y' + 6y = cos(2x)");
    expect(r.finalAnswer).toMatch(/cos|sin/);
  });

  it("#29: y'' + 2y' + 10y = 0 (damped, complex roots)", () => {
    const r = solved("y'' + 2y' + 10y = 0");
    expect(r.finalAnswer).toContain("cos(3x)");
    expect(r.finalAnswer).toContain("sin(3x)");
  });
});

describe("Cauchy-Euler Equations", () => {
  it("#24: x²y'' + 5xy' + 6y = 0 (complex roots)", () => {
    const r = solved("cauchy x²y'' + 5xy' + 6y = 0");
    expect(r.finalAnswer).toContain("x^");
  });
});

describe("Higher-Order ODEs", () => {
  it("#30: y''' - 3y'' + 3y' - y = e^x (triple root)", () => {
    const r = solveEquation("y''' - 3y'' + 3y' - y = 0");
    assertValid(r.finalAnswer);
    expect(r.equationType).toContain("3rd-order");
  });

  it("#32: y'''' - 2y'' + y = 0 (4th order)", () => {
    const r = solveEquation("y'''' - 2y'' + y = 0");
    assertValid(r.finalAnswer);
    expect(r.equationType).toContain("4th-order");
  });

  it("#73: y'''' + 4y'' + 4y = 0", () => {
    const r = solveEquation("y'''' + 4y'' + 4y = 0");
    expect(r.steps.length).toBeGreaterThan(0);
  });
});

// ===== SPECIAL FUNCTION ODEs =====

describe("Special Function ODEs", () => {
  it("#51: Bessel equation", () => {
    const r = solveEquation("bessel x²y'' + xy' + (x² - 4)y = 0");
    expect(r.finalAnswer).toContain("J");
    expect(r.finalAnswer).toContain("Y");
  });

  it("#53: Legendre equation", () => {
    const r = solveEquation("legendre (1-x²)y'' - 2xy' + 6y = 0");
    expect(r.finalAnswer).toContain("P");
  });

  it("#54: Airy equation y'' - xy = 0", () => {
    const r = solveEquation("airy y'' - xy = 0");
    expect(r.finalAnswer).toContain("Ai");
    expect(r.finalAnswer).toContain("Bi");
  });
});

// ===== IVP (Initial Value Problems) =====

describe("Initial Value Problems", () => {
  it("#20: y' = -15y, y(0)=1 (stiff)", () => {
    const r = solved("y' + 15y = 0, y(0) = 1");
    expect(r.finalAnswer).toContain("e^(-15x)");
  });

  it("y'' + y = 0, y(0) = 1, y'(0) = 0", () => {
    const r = solved("y'' + y = 0, y(0) = 1, y'(0) = 0");
    expect(r.finalAnswer).toContain("cos");
  });
});

// ===== PDEs =====

describe("PDEs", () => {
  it("#36: Transport equation u_t + cu_x = 0", () => {
    const r = solveEquation("transport u_t + cu_x = 0");
    expect(r.finalAnswer).toContain("f(x");
    expect(r.equationType).toContain("Transport");
  });

  it("#44: Burgers-type u*u_x + u_y = 0", () => {
    const r = solveEquation("burgers u*u_x + u_y = 0");
    expect(r.finalAnswer).toContain("f(y");
    expect(r.equationType).toContain("Burgers");
  });
});

// ===== NONLINEAR ODEs =====

describe("Nonlinear ODEs", () => {
  it("#61: Van der Pol equation", () => {
    const r = solveEquation("van der pol y'' - mu(1-y²)y' + y = 0");
    expect(r.equationType).toContain("Van der Pol");
  });

  it("#62: Duffing equation", () => {
    const r = solveEquation("duffing y'' + y + y^3 = cos(t)");
    expect(r.equationType).toContain("Duffing");
  });

  it("#63: Lorenz system", () => {
    const r = solveEquation("lorenz dx/dt = sigma(y-x), dy/dt = x(rho-z)-y, dz/dt = xy - beta*z");
    expect(r.equationType).toContain("Lorenz");
  });
});

// ===== DERIVATIVES =====

describe("Derivative correctness", () => {
  it("d/dx[x^3] = 3x²", () => {
    const r = solved("derivative of x^3");
    expect(r.finalAnswer).toMatch(/3\s*\*?\s*x/);
  });

  it("d/dx[sin(x)] = cos(x)", () => {
    const r = solved("derivative of sin(x)");
    expect(r.finalAnswer).toContain("cos");
  });

  it("d/dx[e^(3x)] contains 3", () => {
    const r = solved("derivative of e^(3x)");
    expect(r.finalAnswer).toContain("3");
  });

  it("d/dx[ln(x)] = 1/x", () => {
    const r = solved("derivative of ln(x)");
    expect(r.finalAnswer).toMatch(/1\s*\/\s*x/);
  });
});

// ===== INTEGRALS =====

describe("Integral correctness", () => {
  it("∫ x² dx contains x^3", () => {
    const r = solved("integral of x^2");
    expect(r.finalAnswer).toMatch(/x\^?3|x³/);
  });

  it("∫ sin(x) dx contains cos", () => {
    const r = solved("integral of sin(x)");
    expect(r.finalAnswer).toContain("cos");
  });

  it("∫ 1/x dx = ln|x|", () => {
    const r = solved("∫1/x dx");
    expect(r.finalAnswer).toMatch(/ln|log/);
  });
});

// ===== QUADRATICS =====

describe("Quadratic correctness", () => {
  it("x² - 5x + 6 = 0 → x = 2, 3", () => {
    const r = solved("x^2 - 5x + 6 = 0");
    expect(r.finalAnswer).toContain("2");
    expect(r.finalAnswer).toContain("3");
  });
});

// ===== LIMITS =====

describe("Limits", () => {
  it("lim x→0 sin(x)/x = 1", () => {
    const r = solveEquation("limit x→0 sin(x)/x");
    expect(r.finalAnswer).toContain("1");
  });
});

// ===== TRIG / EXP / LOG EQUATIONS =====

describe("Trigonometric & Exponential Equations", () => {
  it("sin(x) = 0.5 → π/6", () => {
    const r = solveEquation("sin(x) = 0.5");
    expect(r.finalAnswer).toContain("π/6");
  });

  it("e^x = 5 → x = ln(5)", () => {
    const r = solveEquation("e^x = 5");
    expect(r.finalAnswer).toContain("ln");
  });

  it("2^x = 8 → x = 3", () => {
    const r = solveEquation("2^x = 8");
    expect(r.finalAnswer).toContain("3");
  });
});

// ===== SYSTEMS =====

describe("Systems of equations", () => {
  it("2x + 3y = 7, x - y = 1", () => {
    const r = solveEquation("2x + 3y = 7, x - y = 1");
    expect(r.steps.length).toBeGreaterThan(0);
  });
});

// ===== LAPLACE TRANSFORMS =====

describe("Laplace transforms", () => {
  it("L{e^(3t)} = 1/(s-3)", () => {
    const r = solved("L{e^(3t)}");
    expect(r.finalAnswer).toContain("1/(s");
  });

  it("L{sin(4t)} = 4/(s²+16)", () => {
    const r = solved("Laplace sin(4t)");
    expect(r.finalAnswer).toContain("4/(s²");
  });
});

// ===== MATRIX OPERATIONS =====

describe("Matrix operations", () => {
  it("determinant [[3,8],[4,6]]", () => {
    const r = solveEquation("determinant [[3,8],[4,6]]");
    expect(r.finalAnswer).toBeTruthy();
    expect(r.equationType).toContain("Matrix");
  });

  it("eigenvalues [[2,1],[1,2]]", () => {
    const r = solveEquation("eigenvalues [[2,1],[1,2]]");
    expect(r.finalAnswer).toBeTruthy();
  });
});
