import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import HobbiesFolder from "./HobbiesFolder";
import DecayCard from "@/components/ui/DecayCard";

// Placeholder photo: swap for your own image (a local import works too).
const ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1778849097774-0ab2a873a858?w=900&q=80&auto=format&fit=crop";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="border-t border-slate-100 bg-transparent px-6 py-24 sm:py-32"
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
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="rounded-2xl border border-slate-200 bg-white p-8">
              <h3 className="mb-6 text-2xl font-bold text-teal-800">
                My Story
              </h3>
              <p className="mb-6 text-lg leading-relaxed text-slate-600">
                I'm a software engineer who takes products from an idea to
                something people can use. I start with what the product needs to
                do, plan how it should hold up when things go wrong, then build
                an interface that feels simple.
              </p>
              <p className="mb-6 text-lg leading-relaxed text-slate-600">
                Frontend is where I feel most at home. I love turning a visual
                design into a product people can interact with, and it's how I
                share my creativity with a wider audience. I'm curious, fun to
                work with and always eager to learn, including how to use AI
                agents to work faster without cutting corners.
              </p>
              <p className="text-lg leading-relaxed text-slate-600">
                Away from the keyboard, I read to expand my knowledge and play
                the guitar to unwind. Both keep me balanced and often inspire
                how I build.
              </p>
            </div>
          </motion.div>

          {/* Hobbies */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col items-center gap-4"
          >
            <DecayCard
              image={ABOUT_IMAGE}
              width={300}
              height={400}
              intensity={0.5}
              sensitivity={0.5}
              hoverDecay={0.05}
              recovery={0.6}
              idle={0.35}
              grain={0.25}
              detail={5}
              pattern={4}
              travel={30}
              tilt={8}
              scope="window"
              radius={16}
            >
              <h3 className="text-xl font-semibold drop-shadow">
                Builder, reader, guitarist
              </h3>
            </DecayCard>
            <HobbiesFolder load={isInView} />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
