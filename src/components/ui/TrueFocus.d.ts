import type { ReactElement } from "react";

export interface TrueFocusProps {
  sentence?: string;
  separator?: string;
  focusStyle?: "brackets" | "box" | "underline" | "highlight";
  borderColor?: string;
  highlightColor?: string;
  glowColor?: string;
  focusScale?: number;
  blurAmount?: number;
  unfocusedOpacity?: number;
  easing?: "smooth" | "spring";
  order?: "sequential" | "random";
  manualMode?: boolean;
  animationDuration?: number;
  pauseBetweenAnimations?: number;
  cornerSize?: number;
  borderWidth?: number;
  /** Space between the word and its frame, in px. */
  frameGap?: number;
}

export default function TrueFocus(props: TrueFocusProps): ReactElement;
