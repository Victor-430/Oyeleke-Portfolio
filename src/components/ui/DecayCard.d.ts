import type { CSSProperties, ReactElement, ReactNode } from "react";

export interface DecayCardProps {
  /** Image URL. It fills the card like a cover. */
  image?: string;
  /** Content shown over the bottom of the image. */
  children?: ReactNode;
  width?: number;
  height?: number;
  intensity?: number;
  sensitivity?: number;
  hoverDecay?: number;
  recovery?: number;
  idle?: number;
  grain?: number;
  detail?: number;
  pattern?: number;
  flow?: number;
  chroma?: number;
  travel?: number;
  tilt?: number;
  scope?: "window" | "card";
  radius?: number;
  grayscale?: boolean;
  className?: string;
  style?: CSSProperties;
}

export default function DecayCard(props: DecayCardProps): ReactElement;
