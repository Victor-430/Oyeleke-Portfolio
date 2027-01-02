import { lazy, Suspense, useLayoutEffect, useRef, useState } from "react";

const hobbies = ["📚 Reading books", "🎸 Playing guitar", "🎬 Movies"];

// If the physics code can't download, list the hobbies instead of breaking the page.
const FolderFloat = lazy(() =>
  import("@/components/ui/FolderFloat").catch(() => ({ default: HobbyList })),
);

function HobbyList() {
  return (
    <ul className="space-y-3 text-lg text-slate-600">
      {hobbies.map((hobby) => (
        <li key={hobby}>{hobby}</li>
      ))}
    </ul>
  );
}

/** A folder whose hobbies float out. Scales its spread to the container so it never overflows on mobile. */
export default function HobbiesFolder({ load }: { load: boolean }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);

  useLayoutEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    const measure = () => setContainerWidth(el.clientWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Keep the physics zone (2 * spread + 16px) and folder inside the column on narrow screens.
  const folderWidth =
    containerWidth > 0
      ? Math.min(220, Math.max(176, Math.floor(containerWidth - 32)))
      : 200;
  const folderHeight = Math.round((folderWidth / 220) * 150);
  const spread =
    containerWidth > 0
      ? Math.min(140, Math.max(76, Math.floor(containerWidth / 2 - 24)))
      : 100;

  return (
    <div
      ref={hostRef}
      className="flex h-80 w-full min-w-0 max-w-full items-end justify-center overflow-x-clip pb-4"
    >
      {load && containerWidth > 0 && (
        <Suspense fallback={null}>
          <FolderFloat
            items={hobbies}
            label="Hobbies"
            sublabel="Books, guitar and movies"
            openInView
            closeOnSelect={false}
            folderColor="#0f3d3a"
            frontColor="#134e4a"
            paperColor="#f0fdfa"
            itemColor="#ccfbf1"
            itemTextColor="#134e4a"
            labelColor="#ffffff"
            width={folderWidth}
            height={folderHeight}
            spread={spread}
          />
        </Suspense>
      )}
    </div>
  );
}
