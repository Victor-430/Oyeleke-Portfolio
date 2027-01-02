import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import badgeFront from "@/assets/badge-front.webp";
import badgeBack from "@/assets/badge-back.webp";
import "./IdBadge.css";

// If the 3D code can't download, keep showing the interactive CSS 3D badge.
const loadLanyard = () => import("@/components/ui/Lanyard");
const Lanyard = lazy(() =>
  loadLanyard().catch(() => ({ default: () => <></> })),
);

const DESKTOP_MEDIA =
  "(min-width: 1024px) and (hover: hover) and (pointer: fine)";

// Matches Lanyard.jsx's cardLayout(portrait, 0.3) scaled 100x (160 x 225) with the
// pill-shaped perforation slot punched cleanly through both faces of the card.
const CARD_SLOT_MASK = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 225">' +
    '<path fill="#fff" fill-rule="evenodd" d="M11.7 0H148.3A11.7 11.7 0 0 1 160 11.7V213.3A11.7 11.7 0 0 1 148.3 225H11.7A11.7 11.7 0 0 1 0 213.3V11.7A11.7 11.7 0 0 1 11.7 0ZM66.5 8.8H93.5A4.2 4.2 0 0 1 97.7 13A4.2 4.2 0 0 1 93.5 17.2H66.5A4.2 4.2 0 0 1 62.3 13A4.2 4.2 0 0 1 66.5 8.8Z"/>' +
    "</svg>",
)}")`;

const cardFaceMaskStyle = {
  maskImage: CARD_SLOT_MASK,
  WebkitMaskImage: CARD_SLOT_MASK,
  maskSize: "100% 100%",
  WebkitMaskSize: "100% 100%",
  maskRepeat: "no-repeat",
  WebkitMaskRepeat: "no-repeat",
} as const;

function useIsDesktopLanyard() {
  const [desktop, setDesktop] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia(DESKTOP_MEDIA).matches
      : false,
  );
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_MEDIA);
    const update = () => setDesktop(mq.matches);
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return desktop;
}

/** Subtle inner bevel around the punched perforation slot on each card face. */
function SlotBevel() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 160 225"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <rect
        x="62.3"
        y="8.8"
        width="35.4"
        height="8.4"
        rx="4.2"
        fill="none"
        stroke="rgba(15, 23, 42, 0.28)"
        strokeWidth="1.2"
      />
    </svg>
  );
}

/**
 * Interactive CSS 3D badge shown on frame 1 (and kept permanently on mobile so phones
 * never download the 595 KB Three.js bundle). Mirrors Lanyard's exact geometry
 * (strap, metallic clamp, eyelet, ring looping through the card's perforation slot)
 * for a seamless desktop handoff.
 */
function CssBadge({
  flipped,
  onToggle,
  sway,
  hidden,
}: {
  flipped: boolean;
  onToggle: () => void;
  sway: boolean;
  hidden: boolean;
}) {
  return (
    <div
      aria-hidden={hidden || undefined}
      className={cn(
        "absolute inset-0 overflow-hidden transition-opacity duration-200",
        hidden ? "pointer-events-none opacity-0" : "opacity-100",
      )}
    >
      <div
        className={cn(
          "css-badge__rig relative h-full w-full",
          sway && "css-badge__rig--sway",
        )}
      >
        {/* Flippable ID card resting at top: 24%, height: 58%, aspect 1.6 / 2.25 */}
        <div className="css-badge__card absolute left-1/2 top-[24%] aspect-[160/225] h-[58%] max-w-[72%] -translate-x-1/2">
          {/* Woven-tone lanyard strap running from the top edge down into the metal clamp */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[107%] left-1/2 h-[120%] w-[14.6%] -translate-x-1/2 bg-gradient-to-r from-[#0f3d3a] via-[#134e4a] to-[#0f3d3a] shadow-sm"
          />

          {/* Back half of the ring (behind the card, visible above the edge & through the slot) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 160 225"
            className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
          >
            <ellipse
              cx="80"
              cy="4.6"
              rx="4.8"
              ry="9.6"
              fill="none"
              stroke="#94a3b8"
              strokeWidth="2.5"
            />
          </svg>

          {/* Flippable card with real cut-out perforation slot */}
          <button
            type="button"
            tabIndex={hidden ? -1 : 0}
            aria-pressed={flipped}
            aria-label={
              flipped
                ? "Back of Victor Oyeleke's ID badge: I turn ideas into digital experiences, leaving a lasting impression and a seamless product experience. Tap to flip to front."
                : "ID badge with a photo of Victor Oyeleke, Software Engineer (React), Lagos, Nigeria. Tap to flip."
            }
            onClick={onToggle}
            className="css-badge__rotor relative block h-full w-full cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700"
            data-flipped={flipped ? "" : undefined}
          >
            <span className="css-badge__face css-badge__face--front absolute inset-0">
              <span
                className="block h-full w-full overflow-hidden"
                style={cardFaceMaskStyle}
              >
                <img
                  src={badgeFront}
                  alt=""
                  fetchPriority="high"
                  decoding="async"
                  draggable={false}
                  className="h-full w-full object-cover"
                />
                <SlotBevel />
              </span>
            </span>
            <span className="css-badge__face css-badge__face--back absolute inset-0">
              <span
                className="block h-full w-full overflow-hidden bg-white"
                style={cardFaceMaskStyle}
              >
                <img
                  src={badgeBack}
                  alt=""
                  decoding="async"
                  draggable={false}
                  className="h-full w-full object-cover"
                />
                <SlotBevel />
              </span>
            </span>
          </button>

          {/* Metallic clamp, eyelet, and ring looping through the card's perforation slot */}
          <svg
            aria-hidden="true"
            viewBox="0 0 160 225"
            className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
          >
            <defs>
              <linearGradient
                id="badge-metal-clamp"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#f1f5f9" />
                <stop offset="45%" stopColor="#cbd5e1" />
                <stop offset="78%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#e2e8f0" />
              </linearGradient>
              <linearGradient
                id="badge-metal-ring"
                x1="0"
                y1="0"
                x2="1"
                y2="1"
              >
                <stop offset="0%" stopColor="#f8fafc" />
                <stop offset="50%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#e2e8f0" />
              </linearGradient>
            </defs>
            {/* Clamp gripping the strap */}
            <rect
              x="66.2"
              y="-22.5"
              width="27.6"
              height="15.2"
              rx="3"
              fill="url(#badge-metal-clamp)"
              stroke="#94a3b8"
              strokeWidth="0.9"
            />
            <rect
              x="67.8"
              y="-20.8"
              width="24.4"
              height="2.2"
              rx="1.1"
              fill="rgba(255,255,255,0.65)"
            />
            {/* Small eyelet below the clamp */}
            <circle
              cx="80"
              cy="-5.2"
              r="3.2"
              fill="none"
              stroke="url(#badge-metal-ring)"
              strokeWidth="2.1"
            />
            {/* Front half of the ring looping over the top edge and into the perforation slot */}
            <path
              d="M 80 -5 A 4.8 9.6 0 0 0 80 14.2"
              fill="none"
              stroke="rgba(15,23,42,0.24)"
              strokeWidth="3.3"
              strokeLinecap="round"
            />
            <path
              d="M 80 -5 A 4.8 9.6 0 0 0 80 14.2"
              fill="none"
              stroke="url(#badge-metal-ring)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

/**
 * On desktop only, prefetches Lanyard immediately and mounts Three.js once the brief
 * background Cubes intro settles (~750ms). Mobile stays on the lightweight CSS 3D badge.
 */
function useLanyardReady(enabled: boolean) {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    if (!enabled) {
      setLoaded(false);
      return;
    }
    const reduce =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    loadLanyard().catch(() => {});
    const timer = window.setTimeout(() => setLoaded(true), reduce ? 0 : 750);
    return () => window.clearTimeout(timer);
  }, [enabled]);
  return enabled && loaded;
}

export default function IdBadge({ className }: { className?: string }) {
  const isDesktop = useIsDesktopLanyard();
  const shouldMountLanyard = useLanyardReady(isDesktop);
  const [flipped, setFlipped] = useState(false);
  const [lanyardReady, setLanyardReady] = useState(false);

  const toggleFlip = useCallback(() => setFlipped((prev) => !prev), []);
  const handleReady = useCallback(() => setLanyardReady(true), []);

  useEffect(() => {
    if (!isDesktop) setLanyardReady(false);
  }, [isDesktop]);

  const showLanyard = isDesktop && lanyardReady;

  return (
    <div
      role={showLanyard ? "img" : undefined}
      aria-label={
        showLanyard
          ? "ID badge on a lanyard with a photo of Victor Oyeleke, Software Engineer (React), Lagos, Nigeria. On the back: I turn ideas into digital experiences, leaving a lasting impression and a seamless product experience."
          : undefined
      }
      className={cn("relative", className)}
    >
      <CssBadge
        flipped={flipped}
        onToggle={toggleFlip}
        sway={!isDesktop}
        hidden={showLanyard}
      />
      {shouldMountLanyard && (
        <div className="pointer-events-none absolute inset-0">
          <Suspense fallback={null}>
            <Lanyard
              frontImage={badgeFront}
              backImage={badgeBack}
              strapColor="#134e4a"
              cardColor="#134e4a"
              finish="matte"
              size={0.58}
              strapLength={0.4}
              intro={false}
              initialFlipped={flipped}
              onReady={handleReady}
            />
          </Suspense>
        </div>
      )}
    </div>
  );
}
