import { lazy, Suspense, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import badgeFront from "@/assets/badge-front.webp";
import badgeBack from "@/assets/badge-back.webp";

// If the 3D code can't download, show the flat badge instead of breaking the page.
const Lanyard = lazy(() =>
  import("@/components/ui/Lanyard").catch(() => ({ default: FlatBadge })),
);

function FlatBadge() {
  return (
    <div className="flex h-full items-center justify-center">
      <img src={badgeFront} alt="" className="h-1/2 rounded-2xl" />
    </div>
  );
}

/** True once the page has loaded, so three.js never competes with the headline. */
function usePageLoaded() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    let timer = 0;
    const onLoad = () => {
      timer = window.setTimeout(() => setLoaded(true), 200);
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
  const loaded = usePageLoaded();

  return (
    <div
      role="img"
      aria-label="ID badge on a lanyard with a photo of Oyeleke Victor, Software Engineer (React), Lagos, Nigeria. On the back: I help businesses and product teams turn ideas and Figma designs into responsive, accessible React applications that are easy to use and maintain."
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
