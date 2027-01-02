import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import HobbiesFolder from "./HobbiesFolder";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      ref={ref}
      className="border-t border-slate-100 bg-transparent px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 50 }}
          animate={
            isInView || reduceMotion
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 50 }
          }
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2
            id="about-heading"
            className="mb-6 text-4xl font-bold text-slate-950 md:text-5xl"
          >
            About Me
          </h2>
        </motion.div>

        <div className="grid items-center gap-12 md:grid-cols-2">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: -50 }}
            animate={
              isInView || reduceMotion
                ? { opacity: 1, x: 0 }
                : { opacity: 0, x: -50 }
            }
            transition={{ duration: 0.8, delay: 0.2 }}
            className="min-w-0"
          >
            <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-7 text-base leading-relaxed text-slate-600 shadow-[0_18px_40px_-24px_rgba(15,23,42,0.18)] sm:p-9 sm:text-lg">
              <p>
                I'm a software engineer who takes products from an idea to
                something people can use. I start with what the product needs to
                do, plan how it should hold up when things go wrong, then build
                an interface that feels simple.
              </p>
              <p>
                Frontend is where I feel most at home. I love turning a visual
                design into a product people can interact with, and it's how I
                share my creativity with a wider audience. I'm curious, fun to
                work with and always eager to learn, including how to use AI
                agents to work faster without cutting corners.
              </p>
              <p>
                Away from the keyboard, I read to expand my knowledge and play
                the guitar to unwind. Both keep me balanced and often inspire
                how I build.
              </p>
            </div>
          </motion.div>

          {/* Hobbies */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: 50 }}
            animate={
              isInView || reduceMotion
                ? { opacity: 1, x: 0 }
                : { opacity: 0, x: 50 }
            }
            transition={{ duration: 0.8, delay: 0.4 }}
            className="min-w-0"
          >
            <HobbiesFolder load={isInView} />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
