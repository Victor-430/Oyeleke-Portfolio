import type { HTMLAttributes, ReactElement } from "react";

export interface CubesProps extends HTMLAttributes<HTMLDivElement> {
  /** Number of cubes on each side of the grid (or along the shorter axis when cover is true). */
  gridSize?: number;
  /** Fill the entire rectangular container with square cubes instead of a square grid. */
  cover?: boolean;
  gap?: number;
  faceColor?: string;
  edgeColor?: string;
  edgeWidth?: number;
  edgeStyle?: "solid" | "dashed" | "dotted" | "none";
  faceOpacity?: number;
  shading?: number;
  maxAngle?: number;
  radius?: number;
  speed?: number;
  bounce?: number;
  brush?: number;
  perspective?: number;
  autoAnimate?: boolean;
  rippleOnClick?: boolean;
  rippleColor?: string;
  rippleSpeed?: number;
  intro?: boolean;
  paused?: boolean;
  dpr?: number;
  className?: string;
}

export function Cubes(props: CubesProps): ReactElement;
export default Cubes;
