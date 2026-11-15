import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { SonarGrid } from "@/components/ui/sonar-grid";

const Hero = () => {
  const reduceMotion = useReducedMotion();
  return (
    <section aria-labelledby="hero-heading">
      <SonarGrid
        pingEvery={0}
        seedPing={false}
        color="#1B4242"
        baseOpacity={0.1}
        amplitude={1.5}
        className="flex min-h-[100svh] w-full items-center justify-center bg-white"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,white_0%,rgba(255,255,255,0.9)_35%,transparent_80%)]"
        />
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto w-full max-w-5xl px-6 py-28 text-center sm:px-8 sm:py-36"
        >
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.16em] text-teal-800">
            Oyeleke Victor
          </p>
          <p className="mb-8 text-base font-medium text-slate-600 sm:text-lg">
            Software Engineer (React)
          </p>
          <h1
            id="hero-heading"
            className="text-balance text-4xl font-semibold leading-[1.1] tracking-tight text-slate-950 sm:text-6xl lg:text-7xl"
          >
            Your designs, built into fast, intuitive web experiences.
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-pretty text-base leading-8 text-slate-600 sm:text-lg">
            I help businesses and product teams turn ideas and Figma designs
            into responsive, accessible React applications that are easy to use
            and maintain.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-8">
            <a
              href="mailto:oluwatobivictor430@gmail.com?subject=Let%27s%20discuss%20a%20project"
              className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-teal-900 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-800 sm:w-auto"
            >
              Let's discuss your project{" "}
              <ArrowRight aria-hidden="true" className="size-4" />
            </a>
            <a
              href="#projects"
              className="inline-flex min-h-12 items-center gap-2 font-medium text-slate-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-800"
            >
              View my work <ArrowRight aria-hidden="true" className="size-4" />
            </a>
          </div>
        </motion.div>
      </SonarGrid>
    </section>
  );
};
export default Hero;
