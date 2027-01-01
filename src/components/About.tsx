import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import aboutCardBg from "@/assets/about-card-bg.png";
import HoloCard from "@/components/ui/HoloCard";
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
          {/* My Story inside the interactive holographic card */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: -50 }}
            animate={
              isInView || reduceMotion
                ? { opacity: 1, x: 0 }
                : { opacity: 0, x: -50 }
            }
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mx-auto w-full max-w-lg"
          >
            <HoloCard
              image={aboutCardBg}
              preset="shards"
              foilColor="#ccfbf1"
              intensity={0.45}
              scale={1}
              edgeSparkle={0.85}
              frame={2.5}
              glare={0.45}
              tiltMax={8}
              hoverScale={1.02}
              radius={18}
              width={512}
              idle
              shadow
              className="mx-auto"
            >
              <div className="p-7 sm:p-9">
                <h3 className="mb-5 text-2xl font-bold text-teal-200 drop-shadow-sm">
                  My Story
                </h3>
                <div className="space-y-4 text-base leading-relaxed text-slate-100 drop-shadow-sm sm:text-lg">
                  <p>
                    I'm a software engineer who takes products from an idea to
                    something people can use. I start with what the product
                    needs to do, plan how it should hold up when things go
                    wrong, then build an interface that feels simple.
                  </p>
                  <p>
                    Frontend is where I feel most at home. I love turning a
                    visual design into a product people can interact with, and
                    it's how I share my creativity with a wider audience. I'm
                    curious, fun to work with and always eager to learn,
                    including how to use AI agents to work faster without
                    cutting corners.
                  </p>
                  <p>
                    Away from the keyboard, I read to expand my knowledge and
                    play the guitar to unwind. Both keep me balanced and often
                    inspire how I build.
                  </p>
                </div>
              </div>
            </HoloCard>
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
          >
            <HobbiesFolder load={isInView} />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
