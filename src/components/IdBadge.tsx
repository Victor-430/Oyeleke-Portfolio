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

const DESKTOP_MEDIA = "(min-width: 1024px) and (hover: hover) and (pointer: fine)";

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

/**
 * Interactive CSS 3D badge shown on frame 1 (and kept permanently on mobile so phones
 * never download the 595 KB Three.js bundle). Positioned to match Lanyard's resting hang
 * (size=0.58, strapLength=0.4, aspect=1.6/2.25) for a seamless desktop handoff.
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
        {/* Strap from top edge down to the metal clasp */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[23%] w-6 -translate-x-1/2 bg-[#134e4a] shadow-sm sm:w-7"
        />
        {/* Metallic clasp & ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[21%] z-10 flex -translate-x-1/2 flex-col items-center"
        >
          <span className="h-3.5 w-7 rounded-sm bg-gradient-to-b from-slate-200 via-slate-400 to-slate-200 shadow-sm sm:w-8" />
          <span className="-mt-1 h-2.5 w-3.5 rounded-full border-2 border-slate-300 bg-transparent" />
        </div>
        {/* Flippable ID card resting at top: 24%, height: 58%, aspect 1.6 / 2.25 */}
        <div className="css-badge__card absolute left-1/2 top-[24%] h-[58%] max-w-[72%] -translate-x-1/2 aspect-[160/225]">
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
            className="css-badge__rotor relative block h-full w-full cursor-pointer rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700"
            data-flipped={flipped ? "" : undefined}
          >
            <span className="css-badge__face absolute inset-0 overflow-hidden rounded-2xl shadow-[0_14px_30px_-10px_rgba(2,6,23,0.32)]">
              <img
                src={badgeFront}
                alt=""
                fetchPriority="high"
                decoding="async"
                draggable={false}
                className="h-full w-full object-cover"
              />
            </span>
            <span className="css-badge__face css-badge__face--back absolute inset-0 overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200 shadow-[0_14px_30px_-10px_rgba(2,6,23,0.28)]">
              <img
                src={badgeBack}
                alt=""
                decoding="async"
                draggable={false}
                className="h-full w-full object-cover"
              />
            </span>
          </button>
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
