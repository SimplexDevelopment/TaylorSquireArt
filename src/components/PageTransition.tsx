import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useLocation } from "react-router-dom";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  maxLife: number;
  hue: number;
  opacity: number;
  growth: number;
  drag: number;
  kind: "micro" | "mist";
  seed: number;
  wobble: number;
  spin: number;
  angle: number;
  stretch: number;
};

const FADE_OUT = 313;
const TOTAL = 925;
const SPAWN_WINDOW = 213;

export function PageTransition({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const [displayChildren, setDisplayChildren] = useState(children);
  const [phase, setPhase] = useState<"idle" | "out" | "in">("idle");
  const [smokeActive, setSmokeActive] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      setDisplayChildren(children);
      return;
    }
    setPhase("out");
    setSmokeActive(true);
    const stop = runSmoke(canvasRef.current, () => setSmokeActive(false));
    const swap = setTimeout(() => {
      setDisplayChildren(children);
      setPhase("in");
    }, FADE_OUT);
    const done = setTimeout(() => {
      setPhase("idle");
    }, TOTAL);
    return () => {
      clearTimeout(swap);
      clearTimeout(done);
      stop?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  const overlay =
    typeof document !== "undefined"
      ? createPortal(
          <canvas
            ref={canvasRef}
            className={`smoke-canvas${smokeActive ? " is-active" : ""}`}
            aria-hidden="true"
          />,
          document.body,
        )
      : null;

  return (
    <>
      <div
        className={`page-content ${
          phase === "out" ? "is-fading-out" : phase === "in" ? "is-fading-in" : ""
        }`}
      >
        {displayChildren}
      </div>
      {overlay}
    </>
  );
}

function runSmoke(canvas: HTMLCanvasElement | null, onComplete?: () => void) {
  if (!canvas) return;
  const ctx =
    (canvas.getContext("2d", {
      alpha: true,
      desynchronized: true,
      colorSpace: "display-p3",
    } as unknown as CanvasRenderingContext2DSettings) as CanvasRenderingContext2D | null) ??
    canvas.getContext("2d");
  if (!ctx) return;

  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = window.innerWidth;
  const h = window.innerHeight;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  canvas.style.width = w + "px";
  canvas.style.height = h + "px";
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  const sprites = createSmokeSprites();

  const particles: Particle[] = [];
  const start = performance.now();
  let lastFrame = start;

  const initial = Math.floor((w * h) / 2200);
  for (let i = 0; i < initial; i++) particles.push(spawn(w, h, true));

  let raf = 0;
  let stopped = false;

  const step = (now: number) => {
    if (stopped) return;
    const elapsed = now - start;
    const dt = Math.min(48, now - lastFrame);
    lastFrame = now;

    if (elapsed < SPAWN_WINDOW) {
      // small trickle on top of the initial burst, just to soften the edge
      const burst = 1 + Math.floor(Math.random() * 2);
      for (let i = 0; i < burst; i++) particles.push(spawn(w, h, false));
    }

    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = "source-over";

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life += dt;
      if (p.life < 0) continue; // not yet started
      const tt = now * 0.001;
      p.x += p.vx * (dt / 16);
      p.y += p.vy * (dt / 16);
      // gentle turbulence
      p.vx += (Math.random() - 0.5) * 0.03 * (dt / 16);
      p.vy -= 0.008 * (dt / 16);
      p.vx *= p.drag;
      p.r += p.growth * (dt / 16);
      // Seeded wobble removes circular, uniform movement.
      p.x += Math.sin(tt * p.wobble + p.seed * 11.3) * 0.12;
      p.y += Math.cos(tt * (p.wobble * 0.9) + p.seed * 8.7) * 0.1;
      p.angle += p.spin * (dt / 1000);

      const t = p.life / p.maxLife;
      if (t >= 1) {
        particles.splice(i, 1);
        continue;
      }

      const alpha = Math.sin(t * Math.PI) * p.opacity;
      if (p.kind === "micro") {
        const size = Math.max(1.2, p.r * 2.2);
        ctx.globalAlpha = alpha * 0.45;
        ctx.drawImage(sprites.micro, p.x - size * 0.5, p.y - size * 0.5, size, size);
      } else {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.scale(p.stretch, 1 / p.stretch);
        ctx.globalAlpha = alpha * 0.72;
        const size = p.r * 2.2;
        const mistSprite = p.seed > 0.5 ? sprites.mistA : sprites.mistB;
        ctx.drawImage(mistSprite, -size * 0.5, -size * 0.5, size, size);
        ctx.restore();
      }
    }
    ctx.globalAlpha = 1;

    if (elapsed < TOTAL + 400 || particles.length > 0) {
      raf = requestAnimationFrame(step);
    } else {
      ctx.clearRect(0, 0, w, h);
      onComplete?.();
    }
  };
  raf = requestAnimationFrame(step);

  return () => {
    stopped = true;
    cancelAnimationFrame(raf);
    ctx.clearRect(0, 0, w, h);
    onComplete?.();
  };
}

function createSmokeSprites() {
  const micro = document.createElement("canvas");
  micro.width = 48;
  micro.height = 48;
  const mCtx = micro.getContext("2d");
  if (mCtx) {
    const supportsP3 =
      typeof CSS !== "undefined" &&
      typeof CSS.supports === "function" &&
      CSS.supports("color", "color(display-p3 0.82 0.8 0.86 / 1)");
    const g = mCtx.createRadialGradient(24, 24, 1, 24, 24, 22);
    g.addColorStop(
      0,
      supportsP3
        ? "color(display-p3 0.82 0.8 0.86 / 0.95)"
        : "rgba(210, 205, 210, 0.95)",
    );
    g.addColorStop(
      0.5,
      supportsP3
        ? "color(display-p3 0.7 0.66 0.75 / 0.4)"
        : "rgba(180, 170, 190, 0.4)",
    );
    mCtx.fillStyle = g;
    mCtx.beginPath();
    mCtx.arc(24, 24, 22, 0, Math.PI * 2);
    mCtx.fill();
  }

  const mistA = createMistTexture(256, 0.13);
  const mistB = createMistTexture(256, 0.67);

  return { micro, mistA, mistB };
}

function createMistTexture(size: number, seed: number) {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  const supportsP3 =
    typeof CSS !== "undefined" &&
    typeof CSS.supports === "function" &&
    CSS.supports("color", "color(display-p3 0.12 0.1 0.16 / 1)");

  const image = ctx.createImageData(size, size);
  const data = image.data;
  const half = size * 0.5;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const nx = (x - half) / half;
      const ny = (y - half) / half;
      const r = Math.hypot(nx, ny);
      const radial = smoothstep(1.05, 0.1, r);
      if (radial <= 0.001) continue;

      const n1 = fbm((x + seed * 193) * 0.028, (y + seed * 317) * 0.028, seed);
      const n2 = fbm((x - seed * 211) * 0.051, (y + seed * 127) * 0.051, seed * 1.9);
      const noise = clamp(0.58 * n1 + 0.42 * n2, 0, 1);
      const alpha = Math.pow(radial, 1.8) * (0.12 + noise * 0.48);

      const i = (y * size + x) * 4;
      if (supportsP3) {
        data[i] = 34;
        data[i + 1] = 30;
        data[i + 2] = 40;
      } else {
        data[i] = 32;
        data[i + 1] = 28;
        data[i + 2] = 38;
      }
      data[i + 3] = Math.round(clamp(alpha * 255, 0, 255));
    }
  }

  ctx.putImageData(image, 0, 0);
  ctx.filter = "blur(1.2px)";
  ctx.drawImage(canvas, 0, 0);
  ctx.filter = "none";

  return canvas;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function fract(value: number) {
  return value - Math.floor(value);
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function hash2(x: number, y: number, seed: number) {
  return fract(Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453123);
}

function valueNoise(x: number, y: number, seed: number) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = fract(x);
  const fy = fract(y);

  const a = hash2(ix, iy, seed);
  const b = hash2(ix + 1, iy, seed);
  const c = hash2(ix, iy + 1, seed);
  const d = hash2(ix + 1, iy + 1, seed);

  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);

  return lerp(lerp(a, b, ux), lerp(c, d, ux), uy);
}

function fbm(x: number, y: number, seed: number) {
  let value = 0;
  let amplitude = 0.55;
  let frequency = 1;
  for (let octave = 0; octave < 4; octave++) {
    value += valueNoise(x * frequency, y * frequency, seed + octave * 0.37) * amplitude;
    amplitude *= 0.5;
    frequency *= 2;
  }
  return clamp(value, 0, 1);
}

function spawn(w: number, h: number, initial: boolean): Particle {
  // Bias toward chaotic placement: mix uniform distribution with clustered hotspots
  const useCluster = Math.random() < 0.35;
  const cx = Math.random() * w;
  const cy = Math.random() * h;
  const px = useCluster ? cx + (Math.random() - 0.5) * 320 : Math.random() * w;
  const py = useCluster
    ? cy + (Math.random() - 0.5) * 320
    : initial
    ? Math.random() * h
    : Math.random() * h * 1.15 - h * 0.05;

  const angle = Math.random() * Math.PI * 2;
  const speed = 0.18 + Math.pow(Math.random(), 2) * 1.55;
  // Mostly drift up, but allow a few rebels to drift sideways or down slightly
  const drift = Math.random();
  const vy =
    drift < 0.85
      ? -0.05 - Math.random() * 0.55
      : (Math.random() - 0.5) * 0.4;

  const kind: Particle["kind"] = Math.random() < 0.8 ? "micro" : "mist";

  return {
    x: px,
    y: py,
    vx: Math.cos(angle) * speed,
    vy,
    r:
      kind === "micro"
        ? 0.6 + Math.pow(Math.random(), 1.8) * 2.4
        : 4 + Math.pow(Math.random(), 1.3) * 26,
    life: -Math.random() * 240, // keep starts tighter to avoid second-wave pulse
    maxLife:
      kind === "micro"
        ? 260 + Math.pow(Math.random(), 0.8) * 720
        : 420 + Math.pow(Math.random(), 0.7) * 1200,
    hue: 230 + Math.random() * 80,
    opacity:
      kind === "micro"
        ? 0.2 + Math.random() * 0.24
        : 0.24 + Math.random() * 0.2,
    growth:
      kind === "micro"
        ? 0.015 + Math.random() * 0.06
        : 0.1 + Math.random() * 0.2,
    drag: kind === "micro" ? 0.982 + Math.random() * 0.012 : 0.988 + Math.random() * 0.009,
    kind,
    seed: Math.random(),
    wobble: 0.9 + Math.random() * 1.7,
    spin: (Math.random() - 0.5) * 0.8,
    angle: Math.random() * Math.PI * 2,
    stretch: 1 + Math.random() * 0.7,
  };
}
