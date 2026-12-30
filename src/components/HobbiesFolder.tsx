import { lazy, Suspense } from "react";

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

/** A folder whose hobbies float out. The height leaves room for them above it. */
export default function HobbiesFolder({ load }: { load: boolean }) {
  return (
    <div className="flex h-80 items-end justify-center pb-4">
      {load && (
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
            width={220}
            height={150}
            spread={140}
          />
        </Suspense>
      )}
    </div>
  );
}
