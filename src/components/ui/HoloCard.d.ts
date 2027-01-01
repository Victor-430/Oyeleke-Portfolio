import type { CSSProperties, ReactElement, ReactNode } from "react";

export interface HoloCardProps {
  /** Front of the card. Same-origin or CORS-enabled URL. */
  image?: string;
  /** Back of the card. When set, a click or Enter flips the card over. */
  backImage?: string;
  alt?: string;
  preset?:
    | "bursts"
    | "stars"
    | "shards"
    | "cosmos"
    | "rainbow"
    | "swirl"
    | "glitter"
    | "gold";
  foilColor?: string;
  intensity?: number;
  scale?: number;
  edgeSparkle?: number;
  frame?: number;
  glare?: number;
  tiltMax?: number;
  hoverScale?: number;
  radius?: number;
  width?: number;
  idle?: boolean;
  shadow?: boolean;
  /** Content laid over the front face. It tilts with the card. */
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export default function HoloCard(props: HoloCardProps): ReactElement;
