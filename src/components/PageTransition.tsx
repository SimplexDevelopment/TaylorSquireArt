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
};

const FADE_OUT = 380;
const TOTAL = 1100;
const SPAWN_WINDOW = 250;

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
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const dpr = window.devicePixelRatio || 1;
  const w = window.innerWidth;
  const h = window.innerHeight;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  canvas.style.width = w + "px";
  canvas.style.height = h + "px";
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const particles: Particle[] = [];
  const start = performance.now();
  let lastFrame = start;

  const initial = Math.floor((w * h) / 3500);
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
      p.x += p.vx * (dt / 16);
      p.y += p.vy * (dt / 16);
      // gentle turbulence
      p.vx += (Math.random() - 0.5) * 0.03 * (dt / 16);
      p.vy -= 0.008 * (dt / 16);
      p.vx *= 0.992;
      p.r += 0.35 * (dt / 16);

      const t = p.life / p.maxLife;
      if (t >= 1) {
        particles.splice(i, 1);
        continue;
      }

      const alpha = Math.sin(t * Math.PI) * (0.4 + Math.random() * 0.05) * 1.1;
      const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
      grad.addColorStop(0, `hsla(${p.hue}, 14%, 9%, ${alpha})`);
      grad.addColorStop(0.5, `hsla(${p.hue}, 12%, 6%, ${alpha * 0.5})`);
      grad.addColorStop(1, `hsla(${p.hue}, 10%, 4%, 0)`);

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }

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
  const speed = 0.15 + Math.pow(Math.random(), 2) * 1.6;
  // Mostly drift up, but allow a few rebels to drift sideways or down slightly
  const drift = Math.random();
  const vy =
    drift < 0.85
      ? -0.05 - Math.random() * 0.55
      : (Math.random() - 0.5) * 0.4;

  return {
    x: px,
    y: py,
    vx: Math.cos(angle) * speed,
    vy,
    r: 15 + Math.pow(Math.random(), 1.5) * 130,
    life: -Math.random() * 800, // wider stagger so particles bloom across the whole transition
    maxLife: 675 + Math.pow(Math.random(), 0.6) * 2400, // long-tail distribution: most short, some linger
    hue: 230 + Math.random() * 80,
  };
}
