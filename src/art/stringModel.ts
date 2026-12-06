/**
 * A doubly ruled "string model": two closed rails joined by two families of
 * straight threads with opposite twist. The same functions drive the GPU
 * shader (src/art/sculpture.ts) and the build-time SVG fallback, so both
 * renderings show the same object.
 */

export interface ModelParams {
  radiusA: number;
  radiusB: number;
  height: number;
  twist: number;
  lobes: number;
  lobeDepth: number;
  wave: number;
  tiltX: number;
  rotY: number;
  tiltZ: number;
}

export interface Camera {
  fov: number;
  distance: number;
}

export type Vec3 = [number, number, number];

const TAU = Math.PI * 2;

export const signature: ModelParams = {
  radiusA: 1.32,
  radiusB: 1.12,
  height: 1.28,
  twist: 2.3,
  lobes: 3,
  lobeDepth: 0.16,
  wave: 0.14,
  tiltX: 0.42,
  rotY: 0.35,
  tiltZ: -0.22,
};

export const signatureCamera: Camera = { fov: 32, distance: 7.4 };

export function railA(t: number, p: ModelParams): Vec3 {
  const theta = TAU * t;
  return [p.radiusA * Math.cos(theta), -p.height + 0.06 * Math.sin(2 * theta), p.radiusA * Math.sin(theta)];
}

export function railB(t: number, family: number, p: ModelParams): Vec3 {
  const theta = TAU * t + family * p.twist;
  const r = p.radiusB * (1 + p.lobeDepth * Math.cos(p.lobes * theta));
  return [r * Math.cos(theta), p.height + p.wave * Math.sin(p.lobes * theta), r * Math.sin(theta)];
}

/** Euler order XYZ, matching Object3D.rotation in Three.js: v' = Rx · Ry · Rz · v. */
export function rotate([x, y, z]: Vec3, p: ModelParams): Vec3 {
  const cz = Math.cos(p.tiltZ);
  const sz = Math.sin(p.tiltZ);
  let x1 = x * cz - y * sz;
  let y1 = x * sz + y * cz;
  let z1 = z;

  const cy = Math.cos(p.rotY);
  const sy = Math.sin(p.rotY);
  const x2 = x1 * cy + z1 * sy;
  const z2 = -x1 * sy + z1 * cy;
  x1 = x2;
  z1 = z2;

  const cx = Math.cos(p.tiltX);
  const sx = Math.sin(p.tiltX);
  const y3 = y1 * cx - z1 * sx;
  const z3 = y1 * sx + z1 * cx;
  return [x1, y3, z3];
}

export function project([x, y, z]: Vec3, camera: Camera, width: number, height: number) {
  const f = 1 / Math.tan((camera.fov * Math.PI) / 360);
  const depth = camera.distance - z;
  const aspect = width / height;
  const nx = (x * f) / depth / aspect;
  const ny = (y * f) / depth;
  return { x: ((nx + 1) / 2) * width, y: ((1 - ny) / 2) * height, depth };
}

export interface Bounds {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
}

export interface SvgLayer {
  d: string;
  opacity: number;
  family: number;
}

/**
 * Projects the resting pose into SVG paths. Threads are bucketed by depth so
 * nearer threads read slightly stronger, as they do in the shader.
 */
export function toSvgLayers(
  p: ModelParams,
  camera: Camera,
  width: number,
  height: number,
  threads: number,
  buckets = 3,
): { threads: SvgLayer[]; rails: string[]; bounds: Bounds } {
  const layers: { family: number; bucket: number; parts: string[] }[] = [];
  const bounds: Bounds = { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity };
  const fmt = (n: number) => n.toFixed(1);
  const track = (q: { x: number; y: number }) => {
    bounds.minX = Math.min(bounds.minX, q.x);
    bounds.maxX = Math.max(bounds.maxX, q.x);
    bounds.minY = Math.min(bounds.minY, q.y);
    bounds.maxY = Math.max(bounds.maxY, q.y);
  };

  for (const family of [1, -1]) {
    for (let b = 0; b < buckets; b++) layers.push({ family, bucket: b, parts: [] });
    for (let i = 0; i < threads; i++) {
      const t = i / threads;
      const a = project(rotate(railA(t, p), p), camera, width, height);
      const c = project(rotate(railB(t, family, p), p), camera, width, height);
      track(a);
      track(c);
      const mid = (a.depth + c.depth) / 2;
      const near = camera.distance - 1.6;
      const far = camera.distance + 1.6;
      const k = Math.min(buckets - 1, Math.max(0, Math.floor(((mid - near) / (far - near)) * buckets)));
      const layer = layers.find((l) => l.family === family && l.bucket === k);
      layer?.parts.push(`M${fmt(a.x)} ${fmt(a.y)}L${fmt(c.x)} ${fmt(c.y)}`);
    }
  }

  const rail = (fn: (t: number) => Vec3) => {
    const steps = 160;
    let d = "";
    for (let i = 0; i <= steps; i++) {
      const q = project(rotate(fn(i / steps), p), camera, width, height);
      track(q);
      d += `${i === 0 ? "M" : "L"}${fmt(q.x)} ${fmt(q.y)}`;
    }
    return d;
  };

  return {
    threads: layers
      .filter((l) => l.parts.length)
      .map((l) => ({
        d: l.parts.join(""),
        family: l.family,
        opacity: [0.62, 0.42, 0.24][l.bucket] ?? 0.3,
      })),
    rails: [rail((t) => railA(t, p)), rail((t) => railB(t, 0, p))],
    bounds,
  };
}

/**
 * A viewBox that fits `bounds` inside a width × height frame, keeping the
 * frame's aspect ratio. `pad` is [top, right, bottom, left] as fractions.
 */
export function fitViewBox(bounds: Bounds, width: number, height: number, pad: [number, number, number, number]) {
  const [pt, pr, pb, pl] = pad;
  const bw = bounds.maxX - bounds.minX;
  const bh = bounds.maxY - bounds.minY;
  const s = Math.min((width * (1 - pl - pr)) / bw, (height * (1 - pt - pb)) / bh);
  const vw = width / s;
  const vh = height / s;
  const cx = (bounds.minX + bounds.maxX) / 2 - ((pl - pr) * vw) / 2;
  const cy = (bounds.minY + bounds.maxY) / 2 - ((pt - pb) * vh) / 2;
  return [cx - vw / 2, cy - vh / 2, vw, vh].map((n) => n.toFixed(1)).join(" ");
}

/** Deterministic parameters for a project plate, derived from its slug. */
export function plateParams(seed: string): ModelParams {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const rand = () => {
    h ^= h << 13;
    h ^= h >>> 17;
    h ^= h << 5;
    return ((h >>> 0) % 10000) / 10000;
  };
  return {
    radiusA: 1.0 + rand() * 0.5,
    radiusB: 0.55 + rand() * 0.9,
    height: 0.7 + rand() * 0.75,
    twist: 1.2 + rand() * 1.9,
    lobes: 2 + Math.floor(rand() * 5),
    lobeDepth: 0.06 + rand() * 0.24,
    wave: rand() * 0.26,
    tiltX: 0.12 + rand() * 1.0,
    rotY: rand() * Math.PI,
    tiltZ: -0.6 + rand() * 1.2,
  };
}
