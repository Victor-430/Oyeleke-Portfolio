import type { CSSProperties } from "react";
import SpecularButton, { type SpecularButtonProps } from "./SpecularButton";
import { cn } from "@/lib/utils";

const variants = {
  /** Main action on the white pages. */
  solid: {
    tint: "#134e4a",
    textColor: "#ffffff",
    lineColor: "#ffffff",
    baseColor: "#2f7f77",
    focus: "#115e59",
  },
  /** Secondary action on the white pages. */
  light: {
    tint: "#ffffff",
    textColor: "#0f172a",
    lineColor: "#0f766e",
    baseColor: "#94a3b8",
    focus: "#115e59",
  },
  /** Main action on the dark Stockwise page. */
  lime: {
    tint: "#b7e737",
    textColor: "#0b0b0a",
    lineColor: "#ffffff",
    baseColor: "#d9f58a",
    focus: "#b7e737",
  },
  /** Main action on the dark Genie page. */
  genie: {
    tint: "#E1EE04",
    textColor: "#0D0D0D",
    lineColor: "#ffffff",
    baseColor: "#f3f87a",
    focus: "#E1EE04",
  },
};

interface ActionButtonProps extends SpecularButtonProps {
  variant?: keyof typeof variants;
}

/** The site's button: a solid pill with a light on its edge that follows the cursor. */
export default function ActionButton({
  variant = "solid",
  size = "md",
  className,
  style,
  ...props
}: ActionButtonProps) {
  const { focus, ...colors } = variants[variant];
  return (
    <SpecularButton
      {...colors}
      size={size}
      radius={999}
      tintOpacity={1}
      thickness={1.6}
      className={cn("min-h-12 whitespace-nowrap", className)}
      style={
        {
          "--sb-focus": focus,
          fontWeight: 600,
          // Keeps the outline visible where WebGL is unavailable.
          ...(variant === "light" && {
            boxShadow: "inset 0 0 0 1px #cbd5e1",
          }),
          ...style,
        } as CSSProperties
      }
      {...props}
    />
  );
}
