import type { AllHTMLAttributes, ReactElement } from "react";

export interface SpecularButtonProps
  extends Omit<AllHTMLAttributes<HTMLElement>, "size" | "type"> {
  size?: "sm" | "md" | "lg";
  radius?: number;
  tint?: string;
  tintOpacity?: number;
  blur?: number;
  textColor?: string;
  lineColor?: string;
  baseColor?: string;
  intensity?: number;
  idleIntensity?: number;
  shineSize?: number;
  shineFade?: number;
  thickness?: number;
  glow?: number;
  speed?: number;
  followMouse?: boolean;
  proximity?: number;
  autoAnimate?: boolean;
  type?: "button" | "submit" | "reset";
}

/** Renders a link when `href` is set, otherwise a button. */
export default function SpecularButton(props: SpecularButtonProps): ReactElement;
