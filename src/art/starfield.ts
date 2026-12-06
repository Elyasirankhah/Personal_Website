import {
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  Vector2,
  WebGLRenderer,
} from "three";

const vertexShader = /* glsl */ `
  attribute float aScale;
  attribute float aKind;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec2 uFlow;
  varying float vKind;
  varying float vTwinkle;

  void main() {
    vec3 p = position;
    float pace = 0.62 + 0.9 * clamp((p.z + 7.0) / 14.0, 0.0, 1.0);
    p.x += uFlow.x * pace;
    p.y += uFlow.y * pace;
    p.x = mod(p.x + 11.0, 22.0) - 11.0;
    p.y = mod(p.y + 6.0, 12.0) - 6.0;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float depth = clamp(90.0 / max(1.0, -mv.z), 0.65, 1.35);
    gl_PointSize = clamp(aScale * depth * uPixelRatio, 1.6, 6.5 * uPixelRatio);
    vKind = aKind;
    vTwinkle = 0.72 + 0.28 * sin(uTime * 0.7 + position.x * 3.0 + position.y);
  }
`;

const fragmentShader = /* glsl */ `
  precision highp float;
  uniform vec3 uPlatinum;
  uniform vec3 uIce;
  varying float vKind;
  varying float vTwinkle;

  void main() {
    vec2 c = gl_PointCoord - vec2(0.5);
    float d = length(c);
    if (d > 0.5) discard;
    float alpha = smoothstep(0.5, 0.28, d) * vTwinkle * (0.55 + 0.45 * vKind);
    vec3 color = mix(uPlatinum, uIce, smoothstep(0.35, 1.0, vKind));
    gl_FragColor = vec4(color, alpha);
  }
`;

function buildStars(count: number) {
  const position: number[] = [];
  const scale: number[] = [];
  const kind: number[] = [];
  let h = 2166136261;
  const rand = () => {
    h ^= h << 13;
    h ^= h >>> 17;
    h ^= h << 5;
    return ((h >>> 0) % 10000) / 10000;
  };
  for (let i = 0; i < count; i++) {
    position.push((rand() - 0.5) * 22, (rand() - 0.5) * 12, (rand() - 0.5) * 14);
    const bright = rand() > 0.94;
    scale.push(bright ? 3.4 + rand() * 1.4 : 1.8 + rand() * 1.1);
    kind.push(bright ? 0.8 + rand() * 0.2 : rand() * 0.35);
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(position, 3));
  geometry.setAttribute("aScale", new Float32BufferAttribute(scale, 1));
  geometry.setAttribute("aKind", new Float32BufferAttribute(kind, 1));
  return geometry;
}

export interface StarfieldHandle {
  dispose(): void;
}

/** A depth field of stars filling the host. Pauses off-screen and when the tab is hidden. */
export function mountStarfield(host: HTMLElement): StarfieldHandle {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  const canvas = renderer.domElement;
  canvas.setAttribute("aria-hidden", "true");
  canvas.className = "sculpture-canvas";
  host.appendChild(canvas);

  const scene = new Scene();
  const camera = new PerspectiveCamera(48, 1, 0.1, 40);
  camera.position.set(0, 0, 9);

  const token = (name: string, fallback: string) =>
    new Color(getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback);

  const uniforms = {
    uTime: { value: 0 },
    uFlow: { value: new Vector2() },
    uPixelRatio: { value: renderer.getPixelRatio() },
    uPlatinum: { value: token("--platinum", "#eeede8") },
    uIce: { value: token("--ice", "#abc8f5") },
  };

  const syncPalette = () => {
    uniforms.uPlatinum.value.copy(token("--platinum", "#eeede8"));
    uniforms.uIce.value.copy(token("--ice", "#abc8f5"));
    renderer.render(scene, camera);
  };

  const material = new ShaderMaterial({
    uniforms,
    vertexShader,
    fragmentShader,
    transparent: true,
    depthTest: false,
    depthWrite: false,
  });

  const geometry = buildStars(1100);
  const points = new Points(geometry, material);
  scene.add(points);

  const resize = () => {
    const { width, height } = host.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    uniforms.uPixelRatio.value = renderer.getPixelRatio();
  };
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(host);
  resize();

  const pointer = { x: 0, y: 0 };
  const previous = { x: 0, y: 0 };
  const flow = { x: 0, y: 0 };
  let activity = 0;
  const onPointer = (event: PointerEvent) => {
    pointer.x = Math.max(-1, Math.min(1, (event.clientX / window.innerWidth) * 2 - 1));
    pointer.y = Math.max(-1, Math.min(1, (event.clientY / window.innerHeight) * 2 - 1));
  };
  window.addEventListener("pointermove", onPointer, { passive: true });
  document.addEventListener("ei:theme", syncPalette);

  let visible = true;
  let frame = 0;
  let last = performance.now();
  let clock = 0;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) start();
  });
  io.observe(host);

  const onVisibility = () => {
    if (!document.hidden) start();
  };
  document.addEventListener("visibilitychange", onVisibility);

  const tick = (now: number) => {
    frame = 0;
    if (!visible || document.hidden) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!reduce) clock += dt;
    uniforms.uTime.value = clock;
    const dx = pointer.x - previous.x;
    const dy = pointer.y - previous.y;
    previous.x = pointer.x;
    previous.y = pointer.y;
    const travel = Math.hypot(dx, dy) / Math.max(dt, 1 / 120);
    const target = Math.min(1, travel / 1.8);
    activity += (target - activity) * Math.min(1, dt * 3);
    const speed = 0.22 * (1 + activity * 0.85);
    flow.x += speed * dt + dx * 0.2;
    flow.y += speed * 0.14 * dt - dy * 0.12;
    points.rotation.set(0, 0, 0);
    uniforms.uFlow.value.set(flow.x, flow.y);
    renderer.render(scene, camera);
    if (!reduce) frame = requestAnimationFrame(tick);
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
      host.classList.remove("is-webgl");
    },
  };
}
