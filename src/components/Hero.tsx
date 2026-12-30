import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import IdBadge from "./IdBadge";

const Hero = () => {
  const reduceMotion = useReducedMotion();
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      data-lanyard-stage
      className="relative w-full"
    >
      <div className="mx-auto grid min-h-[100svh] w-full max-w-[76rem] lg:grid-cols-[1.25fr_1fr]">
        {/* Hangs from the top of the page: above the headline on phones, beside it on desktop. */}
        <IdBadge className="h-[26rem] sm:h-[30rem] lg:order-last lg:h-full lg:max-h-[60rem]" />
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto w-full max-w-3xl self-center px-6 pb-20 text-center sm:px-8 lg:py-16 lg:text-left"
        >
          <h1
            id="hero-heading"
            className="text-balance text-4xl font-semibold leading-[1.1] tracking-tight text-slate-950 sm:text-6xl xl:text-7xl"
          >
            Your designs, built into fast, intuitive web experiences.
          </h1>
          <div className="mt-10 flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-8 lg:justify-start">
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
      </div>
    </section>
  );
};
export default Hero;
