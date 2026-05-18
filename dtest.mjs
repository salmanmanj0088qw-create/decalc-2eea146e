import { solveEquation } from "./src/lib/equationSolver.ts";
const inputs = [
  "derivative of x^3*sin(x)",
  "derivative of x^2*cos(x)",
  "derivative of e^x*sin(x)",
  "derivative of ln(x^2+1)",
  "derivative of sqrt(1+x^2)",
  "derivative of tan(x)",
];
for (const i of inputs) {
  const r = solveEquation(i);
  console.log(i, "=>", r.finalAnswer);
}
