import { useLayoutEffect, useRef, useState } from "react";
import {
  m,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { Link } from "react-router";
import { ArrowUpRight, Monitor, Smartphone, RotateCw } from "lucide-react";
import ActionButton from "@/components/ui/action-button";
import { FlipCard } from "@/components/ui/flip-card";
import laptopFrame from "@/assets/laptop-front.webp";
import iphoneFrame from "@/assets/iphone-front.webp";
import iphoneScreenMask from "@/assets/iphone-screen-mask.png";
import genieDesktop from "@/assets/genie-desktop.webp";
import genieMobile from "@/assets/genie-mobile.webp";
import stockwiseDesktop from "@/assets/stockwise-desktop.webp";
import stockwiseMobile from "@/assets/stockwise-mobile.webp";

export interface ShowcaseProject {
  id: string;
  label: string;
  name: string;
  description: string;
  desktopImage: string;
  desktopAlt: string;
  mobileImage?: string;
  mobileAlt?: string;
  liveUrl: string;
  caseStudyPath?: string;
}

const showcaseProjects: ShowcaseProject[] = [
  {
    id: "genie",
    label: "Project spotlight · 01",
    name: "Genie",
    description:
      "Close the loop on every repair. Facility maintenance tracking from reported fault to verified repair, with cost approvals and an immutable audit trail.",
    desktopImage: genieDesktop,
    desktopAlt:
      "Genie desktop homepage with glowing yellow-lime Genie wordmark and Close the loop on every repair headline",
    mobileImage: genieMobile,
    mobileAlt: "Genie mobile homepage displayed on an iPhone 15 Pro",
    liveUrl: "https://genie-sigma-two.vercel.app",
    caseStudyPath: "/projects/genie",
  },
  {
    id: "stockwise",
    label: "Project spotlight · 02",
    name: "Stockwise",
    description:
      "Know your stock. Trust your credit. A clear, focused interface for keeping track of inventory and credit.",
    desktopImage: stockwiseDesktop,
    desktopAlt:
      "Stockwise desktop homepage, with bold white lettering and a lime-green naira coin",
    mobileImage: stockwiseMobile,
    mobileAlt: "Stockwise mobile homepage displayed on an iPhone 15 Pro",
    liveUrl: "https://stockwise-smoky.vercel.app/",
    caseStudyPath: "/projects/stockwise",
  },
];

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
      className="relative mx-auto w-full"
      style={{
        aspectRatio: "3539 / 2650",
        // Keep the laptop inside short 16:9 laptop viewports as well as tall monitors.
        maxWidth: "min(100%, 59rem, calc(64svh * 3539 / 2650))",
      }}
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
          loading="lazy"
          decoding="async"
          draggable={false}
          className="absolute inset-0 h-full w-full"
        />
        <img
          src={image}
          alt={alt}
          width={1366}
          height={853}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="absolute left-0 top-0 max-w-none origin-top-left rounded-[22px] bg-[#090a08] object-fill"
          style={{
            width: 1366,
            height: 853,
            // Perspective mapped from the supplied MacBook mockup.
            transform:
              "matrix3d(0.453104212645,-0.031573845605,0,-0.000033815797,-0.016111232722,0.582224262872,0,-0.000006694937,0,0,1,0,323.033544183422,52.864041174779,0,1)",
          }}
        />
      </div>
    </div>
  );
}

function PhoneMockup({ image, alt }: { image: string; alt: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useLayoutEffect(() => {
    const update = () => setScale((host.current?.clientWidth ?? 0) / 871);
    update();
    const observer = new ResizeObserver(update);
    if (host.current) observer.observe(host.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex w-full items-start justify-center py-2">
      <div
        ref={host}
        className="relative shrink-0"
        style={{
          aspectRatio: "871 / 2214",
          // Match the laptop's viewport-height cap so the flipped phone also fits on short screens.
          width:
            "max(150px, min(clamp(200px, 27.5vw, 240px), calc(64svh * 871 / 2214)))",
        }}
      >
        {/* Lay out at display size: a full-size 871x2214 layer exceeds the 4096px
            texture limit of many mobile GPUs at 2x density and gets cut off. */}
        <img
          src={iphoneFrame}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          draggable={false}
          className="absolute inset-0 h-full w-full"
        />
        {/* The PSD mask preserves the curved screen edge and camera cutout. */}
        <div
          className="absolute inset-0"
          style={{
            maskImage: `url(${iphoneScreenMask})`,
            maskMode: "luminance",
            maskSize: "100% 100%",
            maskRepeat: "no-repeat",
          }}
        >
          <div
            className="absolute left-0 top-0 origin-top-left bg-[#090a08]"
            style={{
              width: 390,
              height: 844,
              // Screen corners mapped from the supplied iPhone mockup.
              transform: `scale(${scale}) matrix3d(1.933006208649,-0.192394089916,0,0.000045129484,0,2.460697148345,0,0,0,0,1,0,106,114.591750634125,0,1)`,
            }}
          >
            <img
              src={image}
              alt={alt}
              width={780}
              height={1540}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="absolute left-0 top-[60px] h-[770px] w-[390px] object-contain"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-1.5 left-1/2 h-1 w-28 -translate-x-1/2 rounded-full bg-white/70"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function SpotlightItem({ project }: { project: ShowcaseProject }) {
  const [flipped, setFlipped] = useState(false);
  const hasMobile = Boolean(project.mobileImage);
  const showingMobile = hasMobile && flipped;
  const reduceMotion = useReducedMotion();
  const angle = useMotionValue(0);
  const headingId = `showcase-heading-${project.id}`;

  // Narrow the card around the phone, only while the phone side is facing.
  const cardWidth = (progress: number) =>
    `calc(100% - max(0px, 100% - 28rem) * ${progress})`;
  const turningWidth = useTransform(angle, (a) =>
    cardWidth(Math.min(Math.max((a - 90) / 90, 0), 1)),
  );

  return (
    <article
      aria-labelledby={headingId}
      className="border-t border-slate-100 px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col gap-6 sm:mb-16 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-teal-800">
              {project.label}
            </p>
            <h2
              id={headingId}
              className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl"
            >
              {project.name}
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
              {project.description}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {project.caseStudyPath && (
              <Link
                to={project.caseStudyPath}
                className="inline-flex min-h-12 items-center rounded-md text-sm font-semibold text-teal-800 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-800"
              >
                See how it's built
              </Link>
            )}
            <ActionButton
              variant="light"
              size="sm"
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit project
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </ActionButton>
          </div>
        </div>
        <div
          className="mx-auto w-full"
          style={{
            // Hug the height-scaled laptop instead of leaving excess horizontal whitespace.
            maxWidth: "min(100%, 64rem, calc(64svh * 3539 / 2650 + 5rem))",
          }}
        >
          <m.div
            className="mx-auto rounded-2xl border border-slate-200 bg-white px-3 pb-5 pt-6 sm:rounded-[2rem] sm:px-10 sm:pb-7 sm:pt-9"
            style={{
              width: reduceMotion
                ? cardWidth(showingMobile ? 1 : 0)
                : turningWidth,
            }}
          >
            <FlipCard
              tiltMax={3}
              angle={angle}
              flipped={showingMobile}
              onFlipChange={setFlipped}
              ariaLabel={`Swipe or tap to flip ${project.name} preview between laptop and phone`}
              front={
                <LaptopMockup
                  image={project.desktopImage}
                  alt={project.desktopAlt}
                />
              }
              back={
                project.mobileImage ? (
                  <PhoneMockup
                    image={project.mobileImage}
                    alt={project.mobileAlt ?? `${project.name} mobile preview`}
                  />
                ) : undefined
              }
            />
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-xs font-medium tracking-wide text-slate-500 sm:text-sm">
              <span
                aria-live="polite"
                className="inline-flex items-center gap-2"
              >
                {showingMobile ? (
                  <Smartphone aria-hidden="true" className="size-4" />
                ) : (
                  <Monitor aria-hidden="true" className="size-4" />
                )}
                {showingMobile
                  ? "Mobile preview · Swipe or tap"
                  : "Desktop preview · Swipe or tap"}
              </span>
              {hasMobile && (
                <ActionButton
                  variant="light"
                  size="sm"
                  onClick={() => setFlipped(!showingMobile)}
                >
                  <RotateCw aria-hidden="true" className="size-4" />
                  {showingMobile ? "Show laptop" : "Show phone"}
                </ActionButton>
              )}
            </div>
          </m.div>
        </div>
      </div>
    </article>
  );
}

export default function ProjectShowcase({
  projects = showcaseProjects,
}: {
  projects?: ShowcaseProject[];
}) {
  return (
    <section id="projects" aria-label="Featured projects">
      {projects.map((project) => (
        <SpotlightItem key={project.id} project={project} />
      ))}
    </section>
  );
}
