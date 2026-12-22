import { useEffect, useRef } from "react";
import { useMotionProfile } from "../../hooks/useMotionProfile";
import { makeSphere } from "./sphere";
import { requestSphere, retainRenderer } from "./sphereQueue";
import { randomSequence, worlds } from "./worlds";

const tau = Math.PI * 2;

// A ring is a circle viewed at a changing inclination. Rasterize its
// bands once, then project the two halves behind and in front of the globe.
function makeRings(index: number, unit: number, compact: boolean) {
  const { colors, ring } = worlds[index];
  if (!ring) return;
  const rand = randomSequence(index + 11);
  const rings = document.createElement("canvas");
  const half = Math.ceil(unit * ring);
  rings.width = 2 * half;
  rings.height = 2 * Math.ceil(half * .55);
  const ctx = rings.getContext("2d")!;
  ctx.translate(half, rings.height / 2);
  ctx.scale(half / ring, rings.height / (2 * ring));
  const light = ctx.createLinearGradient(-ring, 0, ring, 0);
  light.addColorStop(0, colors[3]);
  light.addColorStop(.4, colors[2]);
  light.addColorStop(.68, colors[1]);
  light.addColorStop(1, colors[3]);
  ctx.strokeStyle = light;
  const steps = compact ? 38 : 158;
  ctx.lineWidth = (ring - 1.18) / steps * 1.28;
  for (let i = 0; i < steps; i++) {
    const f = i / steps;
    if ((f > .67 && f < .72) || (f > .87 && f < .89)) continue;
    ctx.globalAlpha = (.2 + .76 * rand()) * Math.min(1, f * 4) * (f > .9 ? .45 : 1);
    ctx.beginPath();
    ctx.arc(0, 0, 1.18 + (ring - 1.18) * f, 0, tau);
    ctx.stroke();
  }
  return rings;
}

function paint(ctx: CanvasRenderingContext2D, index: number, globe: HTMLCanvasElement, rings: HTMLCanvasElement | undefined, phase: number, pitch: number, compact: boolean) {
  const { colors, tilt, ring } = worlds[index];
  const radius = ring ? 1 : 1.15;
  const slope = .29 + .09 * Math.sin(phase * .45) + pitch;
  ctx.save();
  ctx.rotate(tilt + pitch * .6);
  const halo = ctx.createRadialGradient(0, 0, radius * .96, 0, 0, 1.95);
  halo.addColorStop(0, colors[2] + "b0");
  halo.addColorStop(.08, colors[1] + "66");
  halo.addColorStop(1, colors[0] + "00");
  ctx.fillStyle = halo;
  ctx.fillRect(-2,-2,4,4);

  function arc(r: number, front: boolean) {
    ctx.beginPath();
    ctx.ellipse(0, 0, r, r * slope, 0, front ? 0 : Math.PI, front ? Math.PI : tau);
    ctx.stroke();
  }

  function orbit(front: boolean) {
    ctx.strokeStyle = colors[2] + "66";
    ctx.lineWidth = .004;
    arc(2.12, front);
    if (!compact) {
      ctx.setLineDash([.012, .04]);
      arc(2.24, front);
      ctx.setLineDash([]);
    }
    if (rings) {
      const half = rings.height / 2;
      ctx.drawImage(rings, 0, front ? half : 0, rings.width, half,
        -ring, front ? 0 : -ring * slope, ring * 2, ring * slope);
    }
    if (compact) return;
    for (let i = 0; i < 3; i++) {
      const angle = phase * (.38 + i * .12) + i * 2.2 + .56;
      const z = Math.sin(angle);
      if ((z > 0) !== front) continue;
      const x = 2.12 * Math.cos(angle), y = 2.12 * slope * z;
      const r = [.085, .047, .13][i] * (1 + z * .23);
      const moon = ctx.createRadialGradient(x-r*.48, y-r*.65, 0, x, y, r);
      moon.addColorStop(0, "#ffffff");
      moon.addColorStop(.45, colors[2]);
      moon.addColorStop(.8, colors[0]);
      moon.addColorStop(1, "#06091a");
      ctx.fillStyle = moon;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, tau);
      ctx.fill();
    }
  }

  orbit(false);
  ctx.drawImage(globe, -radius, -radius, radius * 2, radius * 2);
  orbit(true);
  ctx.restore();
}

export default function Planet({ index, compact = false }: { index: number; compact?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const { level, saveData } = useMotionProfile();
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const animated = !compact && level !== "static" && !saveData;
    const release = retainRenderer();
    let cancelJob: (() => void) | undefined;
    let rings: HTMLCanvasElement | undefined;
    let sphere: ReturnType<typeof makeSphere> | undefined;
    let frame = 0, previous = 0, phase = index, pitch = 0, aim = 0, turn = 0, target = 0;
    let visible = false;
    let paused = animated && !!document.querySelector(".orbit-map[open]");
    let requestedWidth = 0, requestedHeight = 0;
    function onDialogToggle(event: Event) {
      if (!(event.target instanceof HTMLDialogElement) || !event.target.matches(".orbit-map")) return;
      paused = event.target.open;
      cancelAnimationFrame(frame);
      if (!paused && visible && sphere) frame = requestAnimationFrame(draw);
    }
    if (animated) window.addEventListener("toggle", onDialogToggle, true);
    function draw(now: number) {
      if (!visible || !ctx || !sphere) return;
      if (animated && !paused) frame = requestAnimationFrame(draw);
      const elapsed = now - previous;
      if (previous && elapsed < (level === "full" ? 32 : 48)) return;
      previous = now;
      if (animated) phase += Math.min(elapsed, 80) * .00042;
      pitch += (aim - pitch) * .1;
      turn += (target - turn) * .09;
      const unit = canvas.width / 4.8;
      ctx.setTransform(unit, 0, 0, unit, canvas.width / 2, canvas.height / 2);
      ctx.clearRect(-2.5,-2.5,5,5);
      paint(ctx, index, sphere(phase * .26 + turn), rings, phase + turn, pitch, compact);
    }
    const resize = () => {
      if (!visible) return;
      const scale = Math.min(devicePixelRatio, compact ? 1.25 : level === "full" ? 2 : 1.5);
      const width = Math.round(canvas.clientWidth * scale);
      const height = Math.round(canvas.clientHeight * scale);
      if (!width || !height) return;
      if (cancelJob && width === requestedWidth && height === requestedHeight) return;
      requestedWidth = width;
      requestedHeight = height;
      sphere = undefined;
      previous = 0;
      cancelAnimationFrame(frame);
      cancelJob?.();
      const unit = width / 4.8;
      const size = Math.min(compact ? 128 : 640, Math.ceil(unit * 2.3 / 16) * 16);
      cancelJob = requestSphere({ index, size, ready(data) {
        // Preserve the last frame during resize until the replacement is ready.
        canvas.width = width;
        canvas.height = height;
        sphere = makeSphere(data);
        rings = makeRings(index, unit, compact);
        draw(performance.now());
        canvas.toggleAttribute("data-visible", true);
      } });
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) canvas.removeAttribute("data-visible");
      if (visible) {
        if (animated) window.addEventListener("pointermove", move, { passive: true });
        resize();
      } else {
        window.removeEventListener("pointermove", move);
        cancelAnimationFrame(frame);
        cancelJob?.();
        cancelJob = undefined;
        sphere = undefined;
        rings = undefined;
      }
    });
    observer.observe(canvas);
    const sizes = new ResizeObserver(resize);
    sizes.observe(canvas);
    function move(event: PointerEvent) {
      aim = (event.clientY / innerHeight - .5) * .22;
      target = (event.clientX / innerWidth - .5) * 1.3;
    }

    return () => {
      cancelAnimationFrame(frame);
      cancelJob?.();
      release();
      window.removeEventListener("toggle", onDialogToggle, true);
      observer.disconnect();
      sizes.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, [index, compact, level, saveData]);
  return <canvas aria-hidden="true" ref={ref} className="orbit-planet" />;
}
