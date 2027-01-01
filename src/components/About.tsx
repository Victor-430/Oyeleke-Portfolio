import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import HobbiesFolder from "./HobbiesFolder";
import DecayCard from "@/components/ui/DecayCard";

// Placeholder photo: swap for your own image (a local import works too).
const ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1778849097774-0ab2a873a858?w=900&q=80&auto=format&fit=crop";

/*
 * DecayCard draws its photo at 5/6 of its box (the rest is room for the tears),
 * so the box is 120% wide and pulled in 10% on each side. That way the photo
 * lines up with the column. It keeps the 4:5 shape the shader expects.
 * The story text is stretched over the whole photo instead of only the bottom.
 */
const storyCardClass = [
  "!-mx-[10%] !h-auto !w-[120%] aspect-[4/5]",
  "[&_.decay-card__content]:top-[8.33%] [&_.decay-card__content]:isolate",
  "[&_.decay-card__content]:flex [&_.decay-card__content]:flex-col",
  "[&_.decay-card__content]:justify-end [&_.decay-card__content]:p-5 sm:[&_.decay-card__content]:p-7",
].join(" ");

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="overflow-x-clip border-t border-slate-100 bg-transparent px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-6 text-4xl font-bold text-slate-950 md:text-5xl">
            About Me
          </h2>
        </motion.div>

        <div className="grid items-center gap-12 md:grid-cols-2">
          {/* My Story, written over the DecayCard photo */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mx-auto w-full max-w-md"
          >
            <DecayCard
              image={ABOUT_IMAGE}
              intensity={0.5}
              sensitivity={0.5}
              hoverDecay={0.05}
              recovery={0.6}
              idle={0.35}
              grain={0.25}
              detail={5}
              pattern={4}
              travel={20}
              tilt={4}
              scope="window"
              radius={16}
              className={storyCardClass}
            >
              {/* Soft dark wash behind the text so it reads on any photo */}
              <div
                aria-hidden="true"
                className="absolute inset-4 -z-10 rounded-2xl bg-slate-950/60 shadow-[0_0_40px_28px_rgba(2,6,23,0.6)]"
              />
              <h3 className="mb-3 text-xl font-bold text-teal-300 sm:mb-5 sm:text-2xl">
                My Story
              </h3>
              <div className="space-y-3 text-[0.8125rem] leading-relaxed text-slate-100 sm:space-y-4 sm:text-base">
                <p>
                  I'm a software engineer who takes products from an idea to
                  something people can use. I start with what the product needs
                  to do, plan how it should hold up when things go wrong, then
                  build an interface that feels simple.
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
            </DecayCard>
          </motion.div>

          {/* Hobbies */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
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
