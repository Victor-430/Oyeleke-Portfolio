import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import AgentRelay from "@/components/ui/AgentRelay";
import { cn } from "@/lib/utils";

const steps = [
  {
    id: "requirements",
    title: "Understand product requirements",
    points: [
      "Understand the project concept",
      "Find out who will use it and what they need",
      "Agree on what to build first, then decide on the trade-offs",
    ],
  },
  {
    id: "architecture",
    title: "System design and architecture",
    points: [
      "Plan reusable components from the design",
      "Plan for network failures, so no work is lost",
      "Make retries safe, so nothing is saved or charged twice (idempotency)",
      "Keep data consistent when several people order the last item in stock",
    ],
  },
  {
    id: "testing",
    title: "Testing and rules",
    points: [
      "Test every product requirement and functional rule",
      "Catch problems before they can break in production",
      "Make sure the product stays reliable as it changes",
    ],
  },
  {
    id: "data",
    title: "Data modelling",
    points: [
      "Work out what data each screen needs",
      "Decide what lives on the server and what stays in the browser",
      "Describe the data with TypeScript types",
    ],
  },
  {
    id: "interface",
    title: "Interface design and implementation",
    points: [
      "Turn UI/UX mockups into responsive pages",
      "Use semantic HTML and proper ARIA labels",
      "Make sure everything works with a keyboard",
    ],
  },
  {
    id: "optimizations",
    title: "Optimizations",
    points: [
      "Improve load times and compress images",
      "Split code so each page loads only what it needs",
      "Refine the details based on feedback",
    ],
  },
  {
    id: "agents",
    title: "Agent workflow",
    points: [
      "Use AI agents to speed up the work",
      "Review and test what they write, so the project keeps its integrity",
      "Protect security by keeping secrets and private data away from them",
    ],
  },
];

const relaySteps = steps.map((step, index) => ({
  id: step.id,
  name: step.title,
  color: "#0f766e",
  icon: <span className="text-lg font-semibold">{index + 1}</span>,
}));

const Workflow = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(steps[0].id);
  const reveal = {
    initial: reduceMotion ? false : { opacity: 0, y: 40 },
    animate: isInView || reduceMotion ? { opacity: 1, y: 0 } : undefined,
  } as const;

  return (
    <section
      ref={ref}
      id="workflow"
      aria-labelledby="workflow-heading"
      className="border-t border-slate-100 bg-transparent px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <motion.h2
          {...reveal}
          transition={{ duration: 0.8 }}
          id="workflow-heading"
          className="mb-16 text-center text-4xl font-bold text-slate-950 md:text-5xl"
        >
          My Workflow
        </motion.h2>

        <motion.div
          {...reveal}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16"
        >
          <AgentRelay
            agents={relaySteps}
            value={active}
            onChange={setActive}
            label="Project"
            ariaLabel="Workflow steps"
            width="100%"
            optionHeight={58}
            showTasks={false}
          />

          {/* Every step shares one grid cell, so the height never jumps between them. */}
          <div
            aria-live="polite"
            className="grid rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
          >
            {steps.map((step, index) => (
              <div
                key={step.id}
                className={cn(
                  "transition-opacity duration-300 [grid-area:1/1]",
                  step.id === active ? "opacity-100" : "invisible opacity-0",
                )}
              >
                <p className="text-sm font-semibold text-teal-800">
                  Step {index + 1} of {steps.length}
                </p>
                <h3 className="mt-2 text-balance text-2xl font-bold text-slate-900">
                  {step.title}
                </h3>
                <ul className="mt-5 space-y-3">
                  {step.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-3 leading-relaxed text-slate-600"
                    >
                      <span aria-hidden="true" className="text-teal-800">
                        •
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Workflow;
