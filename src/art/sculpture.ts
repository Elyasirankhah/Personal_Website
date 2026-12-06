import {
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  Group,
  LineSegments,
  PerspectiveCamera,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
} from "three";
import { signature, signatureCamera, type ModelParams } from "./stringModel";

const vertexShader = /* glsl */ `
  attribute float aT;
  attribute float aEnd;
  attribute float aFamily;
  attribute float aRail;

  uniform float uRadiusA;
  uniform float uRadiusB;
  uniform float uHeight;
  uniform float uTwist;
  uniform float uLobes;
  uniform float uLobeDepth;
  uniform float uWave;
  uniform float uReveal;

  varying float vEnd;
  varying float vFamily;
  varying float vRail;
  varying float vDepth;
  varying float vLocal;

  const float TAU = 6.28318530718;

  vec3 railA(float t) {
    float th = TAU * t;
    return vec3(uRadiusA * cos(th), -uHeight + 0.06 * sin(2.0 * th), uRadiusA * sin(th));
  }

  vec3 railB(float t, float family) {
    float th = TAU * t + family * uTwist;
    float r = uRadiusB * (1.0 + uLobeDepth * cos(uLobes * th));
    return vec3(r * cos(th), uHeight + uWave * sin(uLobes * th), r * sin(th));
  }

  void main() {
    vec3 p = mix(railA(aT), railB(aT, aFamily), aEnd);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    vEnd = aEnd;
    vFamily = aFamily;
    vRail = aRail;
    vDepth = -mv.z;
    vLocal = clamp(uReveal * 1.6 - aT * 0.6, 0.0, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  precision highp float;

  uniform float uCameraDistance;
  uniform float uReveal;
  uniform float uOnLight;
  uniform vec3 uPlatinum;
  uniform vec3 uIce;
  uniform vec3 uTitanium;

  varying float vEnd;
  varying float vFamily;
  varying float vRail;
  varying float vDepth;
  varying float vLocal;

  void main() {
    float nearness = 1.0 - smoothstep(uCameraDistance - 1.7, uCameraDistance + 1.7, vDepth);

    if (vRail > 0.5) {
      if (vLocal <= 0.0) discard;
      gl_FragColor = vec4(uPlatinum, 0.35 + 0.45 * nearness);
      return;
    }

    if (vEnd > vLocal) discard;

    float sheen = vFamily > 0.0 ? 0.6 + 0.4 * vEnd : 0.6 + 0.4 * (1.0 - vEnd);
    vec3 color = vFamily > 0.0 ? mix(uTitanium, uPlatinum, nearness) : mix(uTitanium, uIce, nearness);
    float alpha = mix(0.1, 0.22, uOnLight) + mix(0.42, 0.58, uOnLight) * nearness;
    gl_FragColor = vec4(color, alpha * sheen);
  }
`;

function buildGeometry(threads: number, railSteps: number) {
  const t: number[] = [];
  const end: number[] = [];
  const family: number[] = [];
  const rail: number[] = [];
  const position: number[] = [];

  const push = (ti: number, ei: number, fi: number, ri: number) => {
    t.push(ti);
    end.push(ei);
    family.push(fi);
    rail.push(ri);
    position.push(0, 0, 0);
  };

  for (const f of [1, -1]) {
    for (let i = 0; i < threads; i++) {
      const ti = i / threads;
      push(ti, 0, f, 0);
      push(ti, 1, f, 0);
    }
  }

  for (const e of [0, 1]) {
    for (let i = 0; i < railSteps; i++) {
      push(i / railSteps, e, 0, 1);
      push((i + 1) / railSteps, e, 0, 1);
    }
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(position, 3));
  geometry.setAttribute("aT", new Float32BufferAttribute(t, 1));
  geometry.setAttribute("aEnd", new Float32BufferAttribute(end, 1));
  geometry.setAttribute("aFamily", new Float32BufferAttribute(family, 1));
  geometry.setAttribute("aRail", new Float32BufferAttribute(rail, 1));
  return geometry;
}

export interface SculptureHandle {
  dispose(): void;
}

/**
 * Mounts the WebGL sculpture into `host`. Resolves once the first frame is
 * drawn so the caller can cross-fade from the SVG fallback.
 */
export function mountSculpture(host: HTMLElement, params: ModelParams = signature): SculptureHandle {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.setClearColor(0x000000, 0);
  const canvas = renderer.domElement;
  canvas.setAttribute("aria-hidden", "true");
  canvas.className = "sculpture-canvas";
  host.appendChild(canvas);

  const scene = new Scene();
  const camera = new PerspectiveCamera(signatureCamera.fov, 1, 0.1, 50);
  camera.position.set(0, 0, signatureCamera.distance);

  const tokenColor = (name: string, fallback: string) => {
    const raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
    return new Color(raw);
  };

  const syncPalette = () => {
    uniforms.uPlatinum.value.copy(tokenColor("--platinum", "#eeede8"));
    uniforms.uIce.value.copy(tokenColor("--ice", "#abc8f5"));
    uniforms.uTitanium.value.copy(tokenColor("--titanium", "#8d99aa"));
    uniforms.uOnLight.value = document.documentElement.dataset.theme === "light" ? 1 : 0;
  };

  const uniforms = {
    uRadiusA: { value: params.radiusA },
    uRadiusB: { value: params.radiusB },
    uHeight: { value: params.height },
    uTwist: { value: params.twist },
    uLobes: { value: params.lobes },
    uLobeDepth: { value: params.lobeDepth },
    uWave: { value: params.wave },
    uReveal: { value: 0 },
    uCameraDistance: { value: signatureCamera.distance },
    uOnLight: { value: 0 },
    uPlatinum: { value: new Color("#eeede8") },
    uIce: { value: new Color("#abc8f5") },
    uTitanium: { value: new Color("#8d99aa") },
  };
  syncPalette();

  const material = new ShaderMaterial({
    uniforms,
    vertexShader,
    fragmentShader,
    transparent: true,
    depthTest: false,
    depthWrite: false,
  });

  const geometry = buildGeometry(220, 256);
  const lines = new LineSegments(geometry, material);
  lines.frustumCulled = false;
  const group = new Group();
  group.add(lines);
  group.rotation.set(params.tiltX, params.rotY, params.tiltZ);
  scene.add(group);

  const resize = () => {
    const { width, height } = host.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // Match the SVG fallback (800 × 1000, "meet"): shrink to fit a narrow box instead of clipping.
    camera.zoom = Math.min(1, camera.aspect / 0.8);
    camera.updateProjectionMatrix();
  };
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(host);
  resize();

  const pointer = { x: 0, y: 0 };
  const eased = { x: 0, y: 0 };
  const onPointer = (event: PointerEvent) => {
    const rect = host.getBoundingClientRect();
    pointer.x = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1));
    pointer.y = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1));
  };
  window.addEventListener("pointermove", onPointer, { passive: true });

  let visible = true;
  let frame = 0;
  let last = performance.now();
  let clock = 0;
  let revealStart = -1;

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) start();
  });
  io.observe(host);

  const onVisibility = () => {
    if (!document.hidden) start();
  };
  document.addEventListener("visibilitychange", onVisibility);
  document.addEventListener("ei:theme", syncPalette);

  const tick = (now: number) => {
    frame = 0;
    if (!visible || document.hidden) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    clock += dt;

    if (revealStart < 0) revealStart = now;
    const r = Math.min(1, (now - revealStart) / 1900);
    uniforms.uReveal.value = 1 - Math.pow(1 - r, 3);

    eased.x += (pointer.x - eased.x) * Math.min(1, dt * 2.4);
    eased.y += (pointer.y - eased.y) * Math.min(1, dt * 2.4);

    uniforms.uTwist.value = params.twist + 0.22 * Math.sin(clock * 0.16) + eased.x * 0.32;
    group.rotation.set(
      params.tiltX + eased.y * 0.12,
      params.rotY + clock * 0.045 + eased.x * 0.18,
      params.tiltZ,
    );

    renderer.render(scene, camera);
    if (r >= 1 && !host.classList.contains("is-live")) host.classList.add("is-live");
    frame = requestAnimationFrame(tick);
  };

  function start() {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }

  host.classList.add("is-webgl");
  start();

  return {
    dispose() {
      cancelAnimationFrame(frame);
      io.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", onVisibility);
      document.removeEventListener("ei:theme", syncPalette);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      canvas.remove();
      host.classList.remove("is-webgl", "is-live");
    },
  };
}
