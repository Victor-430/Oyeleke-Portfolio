import { m, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { tools } from "@/data/tools";

const TechStack = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="tools"
      aria-labelledby="tools-heading"
      ref={ref}
      className="border-t border-slate-100 bg-transparent px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <m.div
          initial={reduceMotion ? false : { opacity: 0, y: 36 }}
          animate={
            isInView || reduceMotion
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 36 }
          }
          transition={{ duration: 0.7 }}
          className="mb-12 text-center sm:mb-14"
        >
          <h2
            id="tools-heading"
            className="mb-3 text-4xl font-bold text-slate-950 md:text-5xl"
          >
            Technologies & Tools
          </h2>
          <p className="mx-auto max-w-2xl text-base text-slate-600 sm:text-lg">
            The stack behind my projects, APIs, databases, and agentic coding
            workflow
          </p>
        </m.div>

        <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3.5 lg:grid-cols-4">
          {tools.map((tool, index) => (
            <m.li
              key={tool.name}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={
                isInView || reduceMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 16 }
              }
              transition={{ duration: 0.45, delay: index * 0.035 }}
              whileHover={reduceMotion ? undefined : { y: -3 }}
              className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3 py-3 transition-colors duration-200 hover:border-teal-700 sm:gap-3 sm:px-4 sm:py-3.5"
            >
              <svg
                viewBox="0 0 24 24"
                fill={tool.color}
                aria-hidden="true"
                className="size-5 shrink-0 sm:size-6"
              >
                <path d={tool.path} />
              </svg>
              <span className="truncate text-xs font-semibold text-slate-900 sm:text-sm">
                {tool.name}
              </span>
            </m.li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default TechStack;
