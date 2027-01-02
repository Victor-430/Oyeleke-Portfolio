import { useState } from "react";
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
import { LaptopMockup, PhoneMockup } from "./DeviceMockups";
import { stockwiseProject, type ShowcaseProject } from "@/data/projects";

export default function ProjectShowcase({
  project = stockwiseProject,
}: {
  project?: ShowcaseProject;
}) {
  const [flipped, setFlipped] = useState(false);
  const hasMobile = Boolean(project.mobileImage);
  const showingMobile = hasMobile && flipped;
  const reduceMotion = useReducedMotion();
  const angle = useMotionValue(0);

  // Narrow the card around the phone, only while the phone side is facing.
  const cardWidth = (progress: number) =>
    `calc(100% - max(0px, 100% - 28rem) * ${progress})`;
  const turningWidth = useTransform(angle, (a) =>
    cardWidth(Math.min(Math.max((a - 90) / 90, 0), 1)),
  );

  return (
    <section
      id="spotlight"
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
          <div className="flex flex-nowrap items-center gap-4 sm:gap-x-6">
            {project.caseStudyPath && (
              <Link
                to={project.caseStudyPath}
                className="inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-md text-sm font-semibold text-teal-800 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-800 sm:min-h-12"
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
              className="min-h-10 shrink-0 !px-3.5 !py-2 !text-xs sm:min-h-12 sm:!px-5 sm:!py-2.5 sm:!text-sm"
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
            <div className="mt-5 flex flex-nowrap items-center justify-center gap-3 text-xs font-medium tracking-wide text-slate-500 sm:gap-x-5 sm:text-sm">
              <span
                aria-live="polite"
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap"
              >
                {showingMobile ? (
                  <Smartphone aria-hidden="true" className="size-4 shrink-0" />
                ) : (
                  <Monitor aria-hidden="true" className="size-4 shrink-0" />
                )}
                {showingMobile ? "Mobile preview" : "Desktop preview"}
              </span>
              {hasMobile && (
                <ActionButton
                  variant="light"
                  size="sm"
                  onClick={() => setFlipped(!showingMobile)}
                  className="min-h-10 shrink-0 !px-3.5 !py-2 !text-xs sm:min-h-12 sm:!px-5 sm:!py-2.5 sm:!text-sm"
                >
                  <RotateCw aria-hidden="true" className="size-4" />
                  {showingMobile ? "Show laptop" : "Show phone"}
                </ActionButton>
              )}
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
