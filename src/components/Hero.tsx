import type { MouseEvent } from "react";
import { ArrowRight } from "lucide-react";
import { m, useReducedMotion } from "motion/react";
import ActionButton from "@/components/ui/action-button";
import TrueFocus from "@/components/ui/TrueFocus";
import { smoothScrollToId } from "@/lib/smoothScroll";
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
        <m.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto w-full max-w-3xl self-center px-6 pb-20 text-center sm:px-8 lg:py-16 lg:text-left"
        >
          <h1
            id="hero-heading"
            className="whitespace-nowrap text-[clamp(1.25rem,7.3vw,3.5rem)] font-semibold leading-[1.1] tracking-tight text-slate-950 [--focus-gap:0.4em] lg:text-[clamp(2.5rem,4.15vw,3.35rem)] lg:[--focus-justify:flex-start]"
          >
            <TrueFocus
              sentence="Architect.|Design.|Build."
              separator="|"
              borderColor="#0f766e"
              blurAmount={1.4}
              cornerSize={9}
              borderWidth={2}
              frameGap={6}
              pauseBetweenAnimations={1.2}
            />
          </h1>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
            <ActionButton
              href="mailto:oluwatobivictor430@gmail.com?subject=Let%27s%20discuss%20a%20project"
              className="w-full sm:w-auto"
            >
              Let's discuss your project
              <ArrowRight aria-hidden="true" className="size-4" />
            </ActionButton>
            <ActionButton
              variant="light"
              href="#projects"
              onClick={(event: MouseEvent<HTMLAnchorElement>) => {
                if (
                  smoothScrollToId("projects", {
                    reducedMotion: Boolean(reduceMotion),
                  })
                ) {
                  event.preventDefault();
                }
              }}
              className="w-full sm:w-auto"
            >
              View my work
              <ArrowRight aria-hidden="true" className="size-4" />
            </ActionButton>
          </div>
        </m.div>
      </div>
    </section>
  );
};
export default Hero;
