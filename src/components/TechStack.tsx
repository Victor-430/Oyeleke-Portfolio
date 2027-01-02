import { m, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";

const TechStack = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const reduceMotion = useReducedMotion();

  const technologies = [
    {
      name: "React",
      icon: "https://mlskg9hbc4ct.i.optimole.com/w:128/h:128/q:auto/id:1fb71c509c8fe73c4bb52a4beef439aa/directUpload/React.png",
    },
    {
      name: "Tailwind CSS",
      icon: "https://mlskg9hbc4ct.i.optimole.com/w:128/h:128/q:auto/id:8f60c50e90eefb37a24bc1529c8a0ccb/directUpload/Tailwind.png",
    },
    {
      name: "TypeScript",
      icon: "https://mlskg9hbc4ct.i.optimole.com/w:128/h:128/q:auto/id:d46858007aff22c805b0e36b8abfd30b/directUpload/typescript.png",
    },
    {
      name: "Next.js",
      icon: "https://mlskg9hbc4ct.i.optimole.com/w:128/h:128/q:auto/id:aeefbb42b7e54c9b4d119b27569bc36e/directUpload/Next.js_.png",
    },
    {
      name: "Postman",
      icon: "https://mlskg9hbc4ct.i.optimole.com/w:128/h:128/q:auto/id:75d209ba20c822d6b6a94fddf7303d9b/directUpload/postman.png",
    },
    {
      name: "Git",
      icon: "https://mlskg9hbc4ct.i.optimole.com/w:128/h:128/q:auto/id:74049a502a3e449609ce1a23bb2f5b4a/directUpload/github.png",
    },
    {
      name: "Figma",
      icon: "https://mlskg9hbc4ct.i.optimole.com/w:128/h:128/q:auto/id:9ebe878db1993a8fbdadf05de49e4588/directUpload/figma.png",
    },
    {
      name: "Firebase",
      icon: "https://mlskg9hbc4ct.i.optimole.com/w:128/h:128/q:auto/id:eafb9372b0c4f8f987856780b6e6548b/directUpload/firebase.png",
    },
  ];

  return (
    <section
      ref={ref}
      className="border-t border-slate-100 bg-transparent px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <m.div
          initial={reduceMotion ? false : { opacity: 0, y: 50 }}
          animate={
            isInView || reduceMotion
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 50 }
          }
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-6 text-4xl font-bold text-slate-950 md:text-5xl">
            Technologies & Tools
          </h2>
        </m.div>

        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {technologies.map((tech, index) => (
            <m.div
              key={tech.name}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.5 }}
              animate={
                isInView || reduceMotion
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.5 }
              }
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={reduceMotion ? undefined : { scale: 1.1, y: -10 }}
              className="rounded-xl border border-slate-200 bg-white p-6 text-center transition-all duration-300 hover:border-teal-700"
            >
              <img
                className="mx-auto mb-5 h-16 w-16 object-contain"
                src={tech.icon}
                width={64}
                height={64}
                loading="lazy"
                decoding="async"
                alt={tech.name}
              />
              <h3 className="font-semibold text-slate-900">{tech.name}</h3>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
