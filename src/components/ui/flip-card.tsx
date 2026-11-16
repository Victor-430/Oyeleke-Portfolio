"use client";

import { useState, type ReactNode, type PointerEvent } from "react";
import { motion, useReducedMotion, useSpring } from "motion/react";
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
  className,
}: FlipCardProps) {
  const reduceMotion = useReducedMotion();
  const [inner, setInner] = useState(defaultFlipped);
  const canFlip = back !== undefined && back !== null;
  const shown = canFlip && (flipped ?? inner);
  const tiltX = useSpring(0, { stiffness: 240, damping: 24 });
  const tiltY = useSpring(0, { stiffness: 240, damping: 24 });

  const resetTilt = () => {
    tiltX.set(0);
    tiltY.set(0);
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!tilt || reduceMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    tiltX.set((0.5 - (event.clientY - rect.top) / rect.height) * 2 * tiltMax);
    tiltY.set(((event.clientX - rect.left) / rect.width - 0.5) * 2 * tiltMax);
  };
  const flip = () => {
    const next = !shown;
    if (flipped === undefined) setInner(next);
    onFlipChange?.(next);
    resetTilt();
  };

  return (
    <div
      className={cn("project-flip-card", className)}
      style={{ perspective }}
      onPointerMove={onPointerMove}
      onPointerLeave={resetTilt}
    >
      <motion.div
        className="project-flip-card__tilt"
        style={reduceMotion ? undefined : { rotateX: tiltX, rotateY: tiltY }}
      >
        <motion.div
          className="project-flip-card__rotor"
          initial={false}
          animate={{
            rotateX: !reduceMotion && axis === "x" && shown ? 180 : 0,
            rotateY: !reduceMotion && axis === "y" && shown ? 180 : 0,
          }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { type: "spring", stiffness, damping }
          }
        >
          <div
            className="project-flip-card__face"
            aria-hidden={shown}
            inert={shown}
            style={reduceMotion && shown ? { visibility: "hidden" } : undefined}
          >
            {front}
          </div>
          {canFlip && (
            <div
              className="project-flip-card__face project-flip-card__back"
              aria-hidden={!shown}
              inert={!shown}
              style={{
                transform: reduceMotion
                  ? "none"
                  : `rotate${axis.toUpperCase()}(180deg)`,
                visibility: reduceMotion && !shown ? "hidden" : undefined,
              }}
            >
              {back}
            </div>
          )}
        </motion.div>
      </motion.div>
      {canFlip && (
        <button
          type="button"
          className="project-flip-card__trigger"
          aria-label={ariaLabel}
          aria-pressed={shown}
          onClick={flip}
        />
      )}
    </div>
  );
}
