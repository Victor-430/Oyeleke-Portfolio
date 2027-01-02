import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import badgeFront from "@/assets/badge-front.webp";
import badgeBack from "@/assets/badge-back.webp";

// If the 3D code can't download, keep showing the static hanging badge.
const loadLanyard = () => import("@/components/ui/Lanyard");
const Lanyard = lazy(() =>
  loadLanyard().catch(() => ({ default: () => <></> })),
);

/**
 * Static hanging badge shown on frame 1 so mobile & desktop heroes never leave a
 * blank gap while Three.js loads, and badge-front.webp is already decoded in cache.
 * Positioned to match Lanyard's resting hang (size=0.58, strapLength=0.4, aspect=1.6/2.25).
 */
function StaticBadge({ hidden }: { hidden: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-200",
        hidden ? "opacity-0" : "opacity-100",
      )}
    >
      {/* Strap from top edge down to the card */}
      <div className="absolute left-1/2 top-0 h-[24%] w-6 -translate-x-1/2 bg-[#134e4a] shadow-sm sm:w-7" />
      {/* Card resting at top: 24%, height: 58%, matching Lanyard's geometry */}
      <div className="absolute left-1/2 top-[24%] flex h-[58%] max-w-[72%] -translate-x-1/2 items-start justify-center">
        <img
          src={badgeFront}
          alt=""
          fetchPriority="high"
          decoding="async"
          draggable={false}
          className="h-full max-w-full rounded-2xl object-contain shadow-[0_14px_30px_-10px_rgba(2,6,23,0.32)]"
        />
      </div>
    </div>
  );
}

/**
 * Prefetches Lanyard right away without blocking on below-the-fold images, then
 * mounts Three.js once the brief background Cubes intro settles (~750ms).
 */
function useLanyardReady() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const reduce =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    loadLanyard().catch(() => {});
    const timer = window.setTimeout(() => setLoaded(true), reduce ? 0 : 750);
    return () => window.clearTimeout(timer);
  }, []);
  return loaded;
}

export default function IdBadge({ className }: { className?: string }) {
  const shouldMount = useLanyardReady();
  const [ready, setReady] = useState(false);
  const handleReady = useCallback(() => setReady(true), []);

  return (
    <div
      role="img"
      aria-label="ID badge on a lanyard with a photo of Victor Oyeleke, Software Engineer (React), Lagos, Nigeria. On the back: I turn ideas into digital experiences, leaving a lasting impression and a seamless product experience."
      className={cn("relative", className)}
    >
      <StaticBadge hidden={ready} />
      <div className="absolute inset-0">
        {shouldMount && (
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
              onReady={handleReady}
            />
          </Suspense>
        )}
      </div>
    </div>
  );
}
