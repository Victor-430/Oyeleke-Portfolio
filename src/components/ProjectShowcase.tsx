import { useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight, Monitor } from "lucide-react";
import { FlipCard } from "@/components/ui/flip-card";
import laptopFrame from "@/assets/laptop-front.webp";
import stockwiseDesktop from "@/assets/stockwise-desktop.png";

interface ShowcaseProject {
  name: string;
  description: string;
  desktopImage: string;
  desktopAlt: string;
  liveUrl: string;
}

const stockwise: ShowcaseProject = {
  name: "Stockwise",
  description:
    "Know your stock. Trust your credit. A clear, focused interface for keeping track of inventory and credit.",
  desktopImage: stockwiseDesktop,
  desktopAlt:
    "Stockwise desktop homepage, with bold white lettering and a lime-green naira coin",
  liveUrl: "https://stockwise-smoky.vercel.app/",
};

function LaptopMockup({ image, alt }: { image: string; alt: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useLayoutEffect(() => {
    if (!host.current) return;
    const update = () => setScale((host.current?.clientWidth ?? 0) / 1000);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(host.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={host}
      className="relative mx-auto w-full max-w-5xl"
      style={{ aspectRatio: "3539 / 2650" }}
    >
      {/* The frame and screen share the PSD's coordinate space, so they resize together. */}
      <div
        className="absolute left-0 top-0 origin-top-left"
        style={{ width: 1000, height: 748.7991, transform: `scale(${scale})` }}
      >
        <img
          src={laptopFrame}
          alt=""
          aria-hidden="true"
          width={1800}
          height={1348}
          draggable={false}
          className="absolute inset-0 h-full w-full"
        />
        <img
          src={image}
          alt={alt}
          width={1366}
          height={853}
          draggable={false}
          className="absolute left-0 top-0 max-w-none origin-top-left rounded-[22px] bg-[#090a08] object-fill"
          style={{
            width: 1366,
            height: 853,
            // Perspective from the Change This smart-object corners in src/assets/001.psd.
            transform:
              "matrix3d(0.453104212645,-0.031573845605,0,-0.000033815797,-0.016111232722,0.582224262872,0,-0.000006694937,0,0,1,0,323.033544183422,52.864041174779,0,1)",
          }}
        />
      </div>
    </div>
  );
}

export default function ProjectShowcase({
  project = stockwise,
}: {
  project?: ShowcaseProject;
}) {
  return (
    <section
      aria-labelledby="showcase-heading"
      className="border-t border-slate-100 px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col gap-6 sm:mb-16 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-teal-800">
              Project spotlight
            </p>
            <h2
              id="showcase-heading"
              className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl"
            >
              {project.name}
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
              {project.description}
            </p>
          </div>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 shrink-0 items-center gap-2 self-start rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition-colors hover:border-teal-800 hover:text-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-800"
          >
            Visit project <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white px-3 pb-5 pt-8 sm:rounded-[2rem] sm:px-10 sm:pb-8 sm:pt-12">
          <FlipCard
            tiltMax={3}
            front={
              <LaptopMockup
                image={project.desktopImage}
                alt={project.desktopAlt}
              />
            }
          />
          <div className="mt-6 flex items-center justify-center gap-2 text-xs font-medium tracking-wide text-slate-500 sm:text-sm">
            <Monitor aria-hidden="true" className="size-4" /> Desktop preview
          </div>
        </div>
      </div>
    </section>
  );
}
