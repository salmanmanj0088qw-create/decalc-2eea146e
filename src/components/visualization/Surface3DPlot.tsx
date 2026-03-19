import { useRef, useMemo, useState, Suspense, lazy } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Text, Html } from "@react-three/drei";
import * as THREE from "three";
import { RotateCcw, Maximize2, Minimize2 } from "lucide-react";

interface Surface3DPlotProps {
  /** Math expression as a function of x and y, e.g. "x^3*y^2 + 2*x*y - Math.sin(x*y)" */
  expression: string;
  /** Human-readable label, e.g. "f(x,y) = x³y² + 2xy − sin(xy)" */
  label?: string;
  /** Range for x and y axes */
  range?: [number, number];
  /** Grid resolution */
  resolution?: number;
  /** Color scheme */
  colorScheme?: "viridis" | "plasma" | "cool" | "warm";
}

/** Safely evaluate a math expression as JS for given x, y */
const buildEvalFn = (expr: string): ((x: number, y: number) => number) => {
  // Normalize math notation to JS
  let js = expr
    .replace(/\^/g, "**")
    .replace(/sin\(/g, "Math.sin(")
    .replace(/cos\(/g, "Math.cos(")
    .replace(/tan\(/g, "Math.tan(")
    .replace(/exp\(/g, "Math.exp(")
    .replace(/log\(/g, "Math.log(")
    .replace(/ln\(/g, "Math.log(")
    .replace(/sqrt\(/g, "Math.sqrt(")
    .replace(/abs\(/g, "Math.abs(")
    .replace(/pi/gi, "Math.PI")
    // Handle implicit multiplication: 2x -> 2*x, xy -> x*y
    .replace(/(\d)([xyz])/g, "$1*$2")
    .replace(/([xyz])(\d)/g, "$1*$2")
    .replace(/([xyz])([xyz])/g, "$1*$2")
    .replace(/\)([xyz])/g, ")*$1")
    .replace(/([xyz])\(/g, "$1*(");

  // Remove duplicate Math.Math
  js = js.replace(/Math\.Math\./g, "Math.");

  try {
    const fn = new Function("x", "y", `"use strict"; try { return ${js}; } catch(e) { return 0; }`) as (x: number, y: number) => number;
    // Test it
    fn(0, 0);
    return fn;
  } catch {
    return () => 0;
  }
};

const colorLerp = (t: number, scheme: string): THREE.Color => {
  const c = new THREE.Color();
  const clamped = Math.max(0, Math.min(1, t));
  switch (scheme) {
    case "plasma":
      c.setHSL(0.85 - clamped * 0.75, 0.9, 0.35 + clamped * 0.35);
      break;
    case "cool":
      c.setHSL(0.5 + clamped * 0.17, 0.7, 0.4 + clamped * 0.25);
      break;
    case "warm":
      c.setHSL(0.08 - clamped * 0.08, 0.85, 0.4 + clamped * 0.3);
      break;
    default: // viridis-like
      c.setHSL(0.75 - clamped * 0.55, 0.8, 0.3 + clamped * 0.35);
  }
  return c;
};

function SurfaceMesh({ expression, range = [-3, 3], resolution = 60, colorScheme = "viridis" }: Surface3DPlotProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  const { geometry, zRange } = useMemo(() => {
    const evalFn = buildEvalFn(expression);
    const [min, max] = range;
    const step = (max - min) / resolution;
    const vertices: number[] = [];
    const indices: number[] = [];
    const zValues: number[] = [];

    // Generate vertices
    for (let i = 0; i <= resolution; i++) {
      for (let j = 0; j <= resolution; j++) {
        const x = min + i * step;
        const y = min + j * step;
        let z = evalFn(x, y);
        if (!isFinite(z)) z = 0;
        z = Math.max(-10, Math.min(10, z)); // clamp
        vertices.push(x, z * 0.3, y); // scale z for visual
        zValues.push(z);
      }
    }

    // Generate indices
    for (let i = 0; i < resolution; i++) {
      for (let j = 0; j < resolution; j++) {
        const a = i * (resolution + 1) + j;
        const b = a + 1;
        const c = (i + 1) * (resolution + 1) + j;
        const d = c + 1;
        indices.push(a, c, b);
        indices.push(b, c, d);
      }
    }

    const zMin = Math.min(...zValues);
    const zMax = Math.max(...zValues);

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();

    // Vertex colors based on z value
    const colors: number[] = [];
    for (const z of zValues) {
      const t = zMax > zMin ? (z - zMin) / (zMax - zMin) : 0.5;
      const col = colorLerp(t, colorScheme);
      colors.push(col.r, col.g, col.b);
    }
    geo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));

    return { geometry: geo, zRange: [zMin, zMax] as [number, number] };
  }, [expression, range, resolution, colorScheme]);

  // Gentle rotation
  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.08;
    }
  });

  return (
    <mesh ref={meshRef} geometry={geometry}>
      <meshStandardMaterial vertexColors side={THREE.DoubleSide} flatShading={false} />
    </mesh>
  );
}

function AxisLabels({ range }: { range: [number, number] }) {
  const [min, max] = range;
  return (
    <group>
      {/* X axis */}
      <Text position={[max + 0.5, 0, 0]} fontSize={0.3} color="#888">x</Text>
      {/* Y axis (displayed as z in 3D) */}
      <Text position={[0, 0, max + 0.5]} fontSize={0.3} color="#888">y</Text>
      {/* Z axis */}
      <Text position={[0, 3.5, 0]} fontSize={0.3} color="#888">f(x,y)</Text>
    </group>
  );
}

function GridFloor({ range }: { range: [number, number] }) {
  const size = range[1] - range[0];
  return (
    <gridHelper args={[size, 10, "#444444", "#2a2a2a"]} position={[0, -3, 0]} />
  );
}

const Surface3DPlot = ({ expression, label, range = [-3, 3], resolution = 60, colorScheme = "viridis" }: Surface3DPlotProps) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={`relative rounded-xl border border-border bg-card overflow-hidden transition-all ${expanded ? "h-[500px]" : "h-[320px]"}`}>
      {/* Header */}
      <div className="absolute top-3 left-3 z-10 flex items-center gap-2">
        {label && (
          <span className="px-2.5 py-1 rounded-md bg-background/80 backdrop-blur-sm text-xs font-mono text-foreground border border-border/50">
            {label}
          </span>
        )}
      </div>
      <div className="absolute top-3 right-3 z-10 flex gap-1.5">
        <button
          onClick={() => setExpanded(!expanded)}
          className="p-1.5 rounded-md bg-background/80 backdrop-blur-sm border border-border/50 text-muted-foreground hover:text-foreground transition-colors"
          aria-label={expanded ? "Collapse" : "Expand"}
        >
          {expanded ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
        </button>
      </div>

      {/* 3D Canvas */}
      <Canvas
        camera={{ position: [5, 4, 5], fov: 50 }}
        style={{ background: "transparent" }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 10, 5]} intensity={1} />
        <directionalLight position={[-5, 5, -5]} intensity={0.3} />
        <SurfaceMesh expression={expression} range={range} resolution={resolution} colorScheme={colorScheme} />
        <AxisLabels range={range} />
        <GridFloor range={range} />
        <OrbitControls enableDamping dampingFactor={0.1} enableZoom enablePan={false} />
      </Canvas>

      {/* Interaction hint */}
      <div className="absolute bottom-3 left-3 z-10">
        <span className="px-2 py-1 rounded-md bg-background/60 backdrop-blur-sm text-[10px] text-muted-foreground">
          Drag to rotate · Scroll to zoom
        </span>
      </div>
    </div>
  );
};

export default Surface3DPlot;
