import { m, useReducedMotion } from "motion/react";

const ATTEMPTS = 8;
const WINNER = 2;

/** Parallel manager assignments race on one open fault: one succeeds (200), the rest are refused (409). */
export default function AssignmentRace() {
  const reduceMotion = useReducedMotion();
  return (
    <div
      role="img"
      aria-label="Eight parallel manager requests attempt to assign the same open fault at once. One receives 200 Assigned and seven receive 409 Already Assigned."
      className="grid grid-cols-4 gap-3 sm:grid-cols-8"
    >
      {Array.from({ length: ATTEMPTS }, (_, index) => {
        const won = index === WINNER;
        return (
          <m.div
            key={index}
            initial={reduceMotion ? false : { opacity: 0.25 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.35, delay: won ? 0.15 : 0.55 }}
            className={`flex flex-col items-center justify-between gap-3 rounded-xl border px-2 py-4 font-mono text-xs sm:text-sm ${
              won
                ? "border-[#E1EE04] bg-[#E1EE04] font-semibold text-[#0D0D0D]"
                : "border-white/20 text-[#A8A8A8]"
            }`}
          >
            <span className="text-[10px] uppercase tracking-wider opacity-75">
              Mgr {index + 1}
            </span>
            <span className="text-base font-bold sm:text-lg">
              {won ? "200" : "409"}
            </span>
            <span className="text-[10px] opacity-80">
              {won ? "Assigned" : "Refused"}
            </span>
          </m.div>
        );
      })}
    </div>
  );
}
