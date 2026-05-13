import { describe, it, expect } from "vitest";
import {
  solveTriangle, distance2D, distance3D, angleBetweenVectors,
  polygonArea, circle, sphere, cone, cylinder, rectPrism,
} from "@/lib/geometryEngine";

describe("geometryEngine", () => {
  it("solves 3-4-5 right triangle (SSS)", () => {
    const t = solveTriangle({ a: 3, b: 4, c: 5 });
    expect(t.C).toBeCloseTo(90, 6);
    expect(t.area).toBeCloseTo(6);
    expect(t.type).toBe("SSS");
  });
  it("solves SAS triangle", () => {
    const t = solveTriangle({ a: 5, b: 7, C: 60 });
    expect(t.c).toBeCloseTo(Math.sqrt(25 + 49 - 2*5*7*0.5), 6);
  });
  it("solves ASA triangle", () => {
    const t = solveTriangle({ A: 60, B: 60, c: 1 });
    expect(t.a).toBeCloseTo(1, 6);
    expect(t.b).toBeCloseTo(1, 6);
  });
  it("rejects AAA", () => {
    expect(() => solveTriangle({ A: 60, B: 60, C: 60 })).toThrow();
  });

  it("distance2D (0,0)-(3,4)=5", () => expect(distance2D([0,0],[3,4])).toBe(5));
  it("distance3D (0,0,0)-(1,2,2)=3", () => expect(distance3D([0,0,0],[1,2,2])).toBe(3));
  it("angle between (1,0) and (0,1) = 90°", () => {
    expect(angleBetweenVectors([1,0],[0,1])).toBeCloseTo(90);
  });

  it("polygonArea unit square = 1", () => {
    expect(polygonArea([[0,0],[1,0],[1,1],[0,1]])).toBeCloseTo(1);
  });
  it("polygonArea triangle (0,0)(4,0)(0,3) = 6", () => {
    expect(polygonArea([[0,0],[4,0],[0,3]])).toBeCloseTo(6);
  });

  it("circle r=2: area=4π, circ=4π", () => {
    const c = circle(2);
    expect(c.area).toBeCloseTo(4*Math.PI);
    expect(c.circumference).toBeCloseTo(4*Math.PI);
  });
  it("sphere r=3: volume=36π, SA=36π", () => {
    const s = sphere(3);
    expect(s.volume).toBeCloseTo(36*Math.PI);
    expect(s.surfaceArea).toBeCloseTo(36*Math.PI);
  });
  it("cone r=3 h=4: slant=5, V=12π", () => {
    const c = cone(3, 4);
    expect(c.slant).toBeCloseTo(5);
    expect(c.volume).toBeCloseTo(12*Math.PI);
  });
  it("cylinder r=2 h=5: V=20π, SA=28π", () => {
    const c = cylinder(2, 5);
    expect(c.volume).toBeCloseTo(20*Math.PI);
    expect(c.surfaceArea).toBeCloseTo(28*Math.PI);
  });
  it("rectPrism 1x2x3: V=6, SA=22, diag=√14", () => {
    const r = rectPrism(1, 2, 3);
    expect(r.volume).toBe(6);
    expect(r.surfaceArea).toBe(22);
    expect(r.diagonal).toBeCloseTo(Math.sqrt(14));
  });
});
