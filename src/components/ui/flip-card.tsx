"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
  type PointerEvent,
} from "react";
import {
  animate,
  m,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { cn } from "@/lib/utils";
import "./flip-card.css";

export interface FlipCardProps {
  front: ReactNode;
  back?: ReactNode;
  flipped?: boolean;
  defaultFlipped?: boolean;
  onFlipChange?: (flipped: boolean) => void;
  axis?: "x" | "y";
  tilt?: boolean;
  tiltMax?: number;
  perspective?: number;
  stiffness?: number;
  damping?: number;
  ariaLabel?: string;
  /** Pass a motion value to animate surrounding layout with the flip (0–180). */
  angle?: MotionValue<number>;
  className?: string;
}

/** Adapted from the supplied React Bits card for responsive project mockups. */
export function FlipCard({
  front,
  back,
  flipped,
  defaultFlipped = false,
  onFlipChange,
  axis = "y",
  tilt = true,
  tiltMax = 4,
  perspective = 1400,
  stiffness = 170,
  damping = 24,
  ariaLabel = "Show mobile project preview",
  angle: externalAngle,
  className,
}: FlipCardProps) {
  const reduceMotion = useReducedMotion();
  const [inner, setInner] = useState(defaultFlipped);
  const canFlip = back !== undefined && back !== null;
  const shown = canFlip && (flipped ?? inner);
  const tiltX = useSpring(0, { stiffness: 240, damping: 24 });
  const tiltY = useSpring(0, { stiffness: 240, damping: 24 });
  const ownAngle = useMotionValue(shown ? 180 : 0);
  const angle = externalAngle ?? ownAngle;
  const rotorTransform = useTransform(angle, (a) =>
    axis === "x" ? `rotateX(${a}deg)` : `rotateY(${a}deg)`,
  );
  // Each side gets its own height. The back is never shorter than the front, so
  // the card only grows when a tall back needs the room.
  const frontContent = useRef<HTMLDivElement>(null);
  const backContent = useRef<HTMLDivElement>(null);
  const [heights, setHeights] = useState<{ front: number; back: number }>();
  useLayoutEffect(() => {
    const frontEl = frontContent.current;
    const backEl = backContent.current;
    if (!canFlip || !frontEl || !backEl) {
      setHeights(undefined);
      return;
    }
    const measure = () => {
      const front = frontEl.offsetHeight;
      const back = Math.max(front, backEl.offsetHeight);
      setHeights((prev) =>
        prev?.front === front && prev.back === back ? prev : { front, back },
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(frontEl);
    observer.observe(backEl);
    return () => observer.disconnect();
  }, [canFlip]);
  // Resize only while the front is facing, so the back always fits when visible.
  const turningHeight = useTransform(angle, (a) => {
    if (!heights) return "auto";
    const progress = Math.min(Math.max(a / 90, 0), 1);
    return `${heights.front + (heights.back - heights.front) * progress}px`;
  });
  const restingHeight = shown ? heights?.back : heights?.front;
  // 3D is only needed while turning. At rest on the back, both rotations
  // cancel out, so render it flat: mobile GPUs can clip a resting 3D layer.
  const [settledOnBack, setSettledOnBack] = useState(shown);
  const flatBack = shown && settledOnBack;

  useEffect(() => {
    const target = !reduceMotion && shown ? 180 : 0;
    if (!shown) setSettledOnBack(false);
    if (angle.get() === target || reduceMotion) {
      angle.set(target);
      if (shown) setSettledOnBack(true);
      return;
    }
    const controls = animate(angle, target, {
      type: "spring",
      stiffness,
      damping,
      onComplete: () => {
        if (shown) setSettledOnBack(true);
      },
    });
    return () => controls.stop();
  }, [angle, shown, reduceMotion, stiffness, damping]);

  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const swipedRef = useRef(false);

  const resetTilt = () => {
    tiltX.set(0);
    tiltY.set(0);
  };
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!canFlip) return;
    swipedRef.current = false;
    swipeStart.current = { x: event.clientX, y: event.clientY };
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!tilt || reduceMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    tiltX.set((0.5 - (event.clientY - rect.top) / rect.height) * 2 * tiltMax);
    tiltY.set(((event.clientX - rect.left) / rect.width - 0.5) * 2 * tiltMax);
  };
  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start || !canFlip) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) >= 36 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      swipedRef.current = true;
      flip();
      window.setTimeout(() => {
        swipedRef.current = false;
      }, 0);
    }
  };
  const onPointerCancel = () => {
    swipeStart.current = null;
  };
  const flip = () => {
    const next = !shown;
    if (flipped === undefined) setInner(next);
    onFlipChange?.(next);
    resetTilt();
  };
  const handleTriggerClick = () => {
    if (swipedRef.current) {
      swipedRef.current = false;
      return;
    }
    flip();
  };

  return (
    <div
      className={cn(
        "project-flip-card",
        flatBack && "project-flip-card--flat",
        className,
      )}
      style={{ perspective }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerCancel}
      onPointerLeave={resetTilt}
    >
      <m.div
        className="project-flip-card__tilt"
        style={reduceMotion ? undefined : { rotateX: tiltX, rotateY: tiltY }}
      >
        <m.div
          className="project-flip-card__rotor"
          style={{
            height: reduceMotion ? (restingHeight ?? "auto") : turningHeight,
            transform: reduceMotion || flatBack ? "none" : rotorTransform,
          }}
        >
          <div
            className="project-flip-card__face"
            aria-hidden={shown}
            inert={shown}
            style={
              (reduceMotion || flatBack) && shown
                ? { visibility: "hidden" }
                : undefined
            }
          >
            <div ref={frontContent} className="min-w-0">
              {front}
            </div>
          </div>
          {canFlip && (
            <div
              className="project-flip-card__face project-flip-card__back"
              aria-hidden={!shown}
              inert={!shown}
              style={{
                transform:
                  reduceMotion || flatBack
                    ? "none"
                    : `rotate${axis.toUpperCase()}(180deg)`,
                visibility: reduceMotion && !shown ? "hidden" : undefined,
              }}
            >
              <div ref={backContent} className="min-w-0">
                {back}
              </div>
            </div>
          )}
        </m.div>
      </m.div>
      {canFlip && (
        <button
          type="button"
          className="project-flip-card__trigger"
          aria-label={ariaLabel}
          aria-pressed={shown}
          onClick={handleTriggerClick}
        />
      )}
    </div>
  );
}
