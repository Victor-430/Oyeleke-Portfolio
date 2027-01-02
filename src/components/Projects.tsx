import { useRef, useState } from "react";
import { m, useInView, useReducedMotion } from "motion/react";
import { Link } from "react-router";
import { ArrowUpRight, Monitor, RotateCw, Smartphone } from "lucide-react";
import ActionButton from "@/components/ui/action-button";
import { FlipCard } from "@/components/ui/flip-card";
import { LaptopMockup, PhoneMockup } from "./DeviceMockups";
import {
  genieProject,
  stockwiseProject,
  type ShowcaseProject,
} from "@/data/projects";

const featuredProjects: ShowcaseProject[] = [genieProject, stockwiseProject];

function ProjectCard({
  project,
  index,
  isInView,
  reduceMotion,
}: {
  project: ShowcaseProject;
  index: number;
  isInView: boolean;
  reduceMotion: boolean | null;
}) {
  const [flipped, setFlipped] = useState(false);
  const hasMobile = Boolean(project.mobileImage);
  const showingMobile = hasMobile && flipped;

  return (
    <m.article
      initial={reduceMotion ? false : { opacity: 0, y: 40 }}
      animate={
        isInView || reduceMotion
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: 40 }
      }
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="flex min-w-0 flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 sm:rounded-[2rem] sm:p-8"
    >
      <div>
        <div className="rounded-xl bg-slate-50/70 px-1.5 pb-4 pt-5 sm:px-4">
          <FlipCard
            tiltMax={3}
            flipped={showingMobile}
            onFlipChange={setFlipped}
            ariaLabel={`Swipe or tap to flip ${project.name} preview between laptop and phone`}
            front={
              <LaptopMockup
                image={project.desktopImage}
                alt={project.desktopAlt}
                compact
              />
            }
            back={
              project.mobileImage ? (
                <PhoneMockup
                  image={project.mobileImage}
                  alt={project.mobileAlt ?? `${project.name} mobile preview`}
                  compact
                />
              ) : undefined
            }
          />
          <div className="mt-4 flex flex-nowrap items-center justify-center gap-2 text-[11px] font-medium text-slate-500 sm:gap-x-4 sm:text-xs sm:tracking-wide">
            <span
              aria-live="polite"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap"
            >
              {showingMobile ? (
                <Smartphone aria-hidden="true" className="size-3.5 shrink-0" />
              ) : (
                <Monitor aria-hidden="true" className="size-3.5 shrink-0" />
              )}
              {showingMobile
                ? "Mobile · Swipe or tap"
                : "Desktop · Swipe or tap"}
            </span>
            {hasMobile && (
              <ActionButton
                variant="light"
                size="sm"
                onClick={() => setFlipped(!showingMobile)}
                className="min-h-10 shrink-0 !px-3 !py-2 !text-xs sm:min-h-12 sm:!px-5 sm:!py-2.5 sm:!text-sm"
              >
                <RotateCw aria-hidden="true" className="size-3.5" />
                {showingMobile ? "Show laptop" : "Show phone"}
              </ActionButton>
            )}
          </div>
        </div>

        <h3 className="mt-6 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
          {project.name}
        </h3>
        <p className="mt-3 text-base leading-7 text-slate-600">
          {project.description}
        </p>
      </div>

      <div className="mt-7 flex flex-nowrap items-center gap-4 border-t border-slate-100 pt-5 sm:gap-x-6">
        {project.caseStudyPath && (
          <Link
            to={project.caseStudyPath}
            className="inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-md text-sm font-semibold text-teal-800 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-800"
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
    </m.article>
  );
}

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      ref={ref}
      className="border-t border-slate-100 bg-transparent px-4 py-24 sm:px-6 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <m.div
          initial={reduceMotion ? false : { opacity: 0, y: 40 }}
          animate={
            isInView || reduceMotion
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 40 }
          }
          transition={{ duration: 0.8 }}
          className="mb-14 text-center"
        >
          <h2
            id="projects-heading"
            className="mb-4 text-4xl font-bold text-slate-950 md:text-5xl"
          >
            Projects
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-600">
            A showcase of my recent work and contributions
          </p>
        </m.div>

        <div className="grid gap-8 lg:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              isInView={isInView}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
