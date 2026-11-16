"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

export interface SonarGridProps extends React.ComponentProps<"div"> {
  /** Keep the canvas viewport-sized when wrapping a long page. */
  fixedBackground?: boolean;
  /** Restrict waves to a descendant matching this selector. */
  interactionSelector?: string;
  spacing?: number;
  dotRadius?: number;
  baseOpacity?: number;
  color?: string;
  /** Seconds between automatic pings. Disabled by default. */
  pingEvery?: number;
  speed?: number;
  ringWidth?: number;
  amplitude?: number;
  /** Respond to pointer movement, clicks and touch. */
  interactive?: boolean;
  maxRings?: number;
  seedPing?: boolean;
  pingArea?: [number, number, number, number];
}
interface Ring {
  x: number;
  y: number;
  born: number;
}
const AREA: [number, number, number, number] = [0.15, 0.2, 0.85, 0.8];
const TAU = Math.PI * 2;

/** Pointer-driven sonar waves, with no automatic pings or recentering by default. */
export function SonarGrid({
  fixedBackground = false,
  interactionSelector,
  spacing = 26,
  dotRadius = 1.4,
  baseOpacity = 0.28,
  color,
  pingEvery = 0,
  speed = 260,
  ringWidth = 90,
  amplitude = 2.2,
  interactive = true,
  maxRings = 6,
  seedPing = false,
  pingArea = AREA,
  className,
  children,
  ref,
  ...rest
}: SonarGridProps) {
  const hostRef = React.useRef<HTMLDivElement | null>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const refreshRef = React.useRef(() => {});
  const opts = React.useRef({
    spacing,
    dotRadius,
    baseOpacity,
    pingEvery,
    speed,
    ringWidth,
    amplitude,
    interactive,
    maxRings,
    seedPing,
    pingArea,
  });
  const setHost = React.useCallback(
    (node: HTMLDivElement | null) => {
      hostRef.current = node;
      if (typeof ref === "function") return ref(node);
      if (ref) ref.current = node;
    },
    [ref],
  );
  React.useEffect(() => {
    opts.current = {
      spacing,
      dotRadius,
      baseOpacity,
      pingEvery,
      speed,
      ringWidth,
      amplitude,
      interactive,
      maxRings,
      seedPing,
      pingArea,
    };
    refreshRef.current();
  }, [
    spacing,
    dotRadius,
    baseOpacity,
    color,
    pingEvery,
    speed,
    ringWidth,
    amplitude,
    interactive,
    maxRings,
    seedPing,
    pingArea,
  ]);

  React.useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!host || !canvas || !ctx) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rings: Ring[] = [];
    let width = 1,
      height = 1,
      raf = 0,
      timer = 0;
    let visible = true,
      seeded = false;
    let stroke = getComputedStyle(canvas).color;
    let lastMove = -Infinity;
    let nextPing = performance.now() + opts.current.pingEvery * 1000;
    const addRing = (x: number, y: number, born: number) => {
      rings.push({ x, y, born });
      rings = rings.slice(-Math.max(1, Math.floor(opts.current.maxRings)));
    };
    const draw = (now: number) => {
      const o = opts.current;
      const interactionBounds = interactionSelector
        ? host.querySelector(interactionSelector)?.getBoundingClientRect()
        : undefined;
      const origin = fixedBackground
        ? { left: 0, top: 0 }
        : host.getBoundingClientRect();
      const step = Math.max(8, o.spacing),
        velocity = Math.max(1, o.speed);
      const band = Math.max(1, o.ringWidth),
        radius = Math.max(0.1, o.dotRadius);
      const opacity = Math.max(0, Math.min(1, o.baseOpacity));
      const lifetime = (Math.hypot(width, height) + band) / velocity;
      rings = rings.filter((r) => (now - r.born) / 1000 < lifetime);
      const live = rings.map((r) => ({
        ...r,
        radius: ((now - r.born) / 1000) * velocity,
        fade: 1 - (now - r.born) / 1000 / lifetime,
      }));
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = stroke;
      const cols = Math.ceil(width / step) + 1,
        rows = Math.ceil(height / step) + 1;
      const offsetX = (width - (cols - 1) * step) / 2,
        offsetY = (height - (rows - 1) * step) / 2;
      const hot: number[] = [];
      ctx.globalAlpha = opacity;
      ctx.beginPath();
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = offsetX + i * step,
            y = offsetY + j * step;
          let energy = 0;
          for (const ring of live) {
            if (
              interactionSelector &&
              (!interactionBounds ||
                x + origin.left < interactionBounds.left ||
                x + origin.left > interactionBounds.right ||
                y + origin.top < interactionBounds.top ||
                y + origin.top > interactionBounds.bottom)
            )
              continue;
            const distance = Math.abs(
              Math.hypot(x - ring.x, y - ring.y) - ring.radius,
            );
            if (distance >= band) continue;
            const t = 1 - distance / band;
            energy = Math.max(energy, t * t * (3 - 2 * t) * ring.fade);
          }
          if (energy < 0.01) {
            ctx.moveTo(x + radius, y);
            ctx.arc(x, y, radius, 0, TAU);
          } else hot.push(x, y, energy);
        }
      }
      ctx.fill();
      for (let k = 0; k < hot.length; k += 3) {
        const energy = hot[k + 2];
        ctx.globalAlpha = opacity + (1 - opacity) * energy;
        ctx.beginPath();
        ctx.arc(
          hot[k],
          hot[k + 1],
          radius * (1 + Math.max(0, o.amplitude) * energy),
          0,
          TAU,
        );
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      raf = 0;
    };
    const tick = (now: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      const o = opts.current;
      if (reduceMotion.matches) {
        rings = [];
        draw(now);
        return;
      }
      if (o.pingEvery > 0 && now >= nextPing) {
        const [x0, y0, x1, y1] = o.pingArea;
        addRing(
          width * (x0 + Math.random() * (x1 - x0)),
          height * (y0 + Math.random() * (y1 - y0)),
          now,
        );
        nextPing = now + o.pingEvery * 1000;
      }
      draw(now);
      if (rings.length) raf = requestAnimationFrame(tick);
      else if (o.pingEvery > 0)
        timer = window.setTimeout(
          () => tick(performance.now()),
          Math.max(16, nextPing - now),
        );
    };
    const wake = () => {
      if (!raf && visible && !document.hidden) {
        window.clearTimeout(timer);
        raf = requestAnimationFrame(tick);
      }
    };
    const resize = () => {
      const rect = fixedBackground
        ? { width: window.innerWidth, height: window.innerHeight }
        : host.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!seeded && opts.current.seedPing && !reduceMotion.matches) {
        const [x0, y0, x1, y1] = opts.current.pingArea;
        addRing(
          width * (x0 + (x1 - x0) * 0.68),
          height * (y0 + (y1 - y0) * 0.34),
          performance.now() - 500,
        );
      }
      seeded = true;
      if (reduceMotion.matches) rings = [];
      draw(performance.now());
      wake();
    };
    const onPointer = (event: PointerEvent) => {
      if (!opts.current.interactive || reduceMotion.matches) return;
      if (
        interactionSelector &&
        (!(event.target instanceof Element) ||
          !event.target.closest(interactionSelector))
      )
        return;
      const now = performance.now();
      // Bound wave density; origins always use actual pointer coordinates.
      if (event.type === "pointermove" && now - lastMove < 100) return;
      lastMove = now;
      const rect = fixedBackground
        ? { left: 0, top: 0 }
        : host.getBoundingClientRect();
      addRing(event.clientX - rect.left, event.clientY - rect.top, now);
      wake();
    };
    const onScroll = () => {
      if (!interactionSelector) return;
      // Do not carry hero waves into the static sections as the page scrolls.
      rings = [];
      wake();
    };
    const onVisibility = () => {
      if (document.hidden) stop();
      else wake();
    };
    refreshRef.current = () => {
      stroke = getComputedStyle(canvas).color;
      nextPing = performance.now() + opts.current.pingEvery * 1000;
      wake();
    };
    const ro = new ResizeObserver(resize);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      if (visible) wake();
      else stop();
    });
    const mo = new MutationObserver(() => refreshRef.current());
    resize();
    ro.observe(host);
    io.observe(host);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "style", "data-theme"],
    });
    host.addEventListener("pointermove", onPointer);
    host.addEventListener("pointerdown", onPointer);
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    reduceMotion.addEventListener("change", wake);
    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
      host.removeEventListener("pointermove", onPointer);
      host.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      reduceMotion.removeEventListener("change", wake);
      refreshRef.current = () => {};
    };
  }, [fixedBackground, interactionSelector]);
  return (
    <div
      ref={setHost}
      data-slot="sonar-grid"
      className={cn("relative isolate overflow-hidden", className)}
      {...rest}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={cn(
          "pointer-events-none inset-0 -z-10 size-full text-primary",
          fixedBackground ? "fixed" : "absolute",
        )}
        style={color ? { color } : undefined}
      />
      {children}
    </div>
  );
}
export default SonarGrid;
