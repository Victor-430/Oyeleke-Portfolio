import { lazy, Suspense, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import badgeFront from "@/assets/badge-front.webp";
import badgeBack from "@/assets/badge-back.webp";

// If the 3D code can't download, show the flat badge instead of breaking the page.
const loadLanyard = () => import("@/components/ui/Lanyard");
const Lanyard = lazy(() =>
  loadLanyard().catch(() => ({ default: FlatBadge })),
);

function FlatBadge() {
  return (
    <div className="flex h-full items-center justify-center">
      <img src={badgeFront} alt="" className="h-1/2 rounded-2xl" />
    </div>
  );
}

/**
 * Prefetches Lanyard on load, then mounts Three.js after the brief background
 * cubes intro finishes so shader compilation doesn't freeze the cubes mid-scale.
 */
function useLanyardReady() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    let timer = 0;
    const mountedAt = performance.now();
    const reduce =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const introEndMs = reduce ? 200 : 1000;
    const onLoad = () => {
      loadLanyard().catch(() => {});
      const remaining = Math.max(
        200,
        Math.round(introEndMs - (performance.now() - mountedAt)),
      );
      timer = window.setTimeout(() => setLoaded(true), remaining);
    };
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", onLoad);
    };
  }, []);
  return loaded;
}

export default function IdBadge({ className }: { className?: string }) {
  const loaded = useLanyardReady();

  return (
    <div
      role="img"
      aria-label="ID badge on a lanyard with a photo of Victor Oyeleke, Software Engineer (React), Lagos, Nigeria. On the back: I turn ideas into digital experiences, leaving a lasting impression and a seamless product experience."
      className={cn("relative", className)}
    >
      <div className="absolute inset-0">
        {loaded && (
          <Suspense fallback={null}>
            <Lanyard
              frontImage={badgeFront}
              backImage={badgeBack}
              strapColor="#134e4a"
              cardColor="#134e4a"
              finish="matte"
              size={0.58}
              strapLength={0.4}
            />
          </Suspense>
        )}
      </div>
    </div>
  );
}
