import { motion, useReducedMotion } from "motion/react";

const DEVICES = 10;
const WINNER = 3;

/** Ten devices sell the last unit at once: one sale is recorded, nine are refused. */
export default function LastUnitRace() {
  const reduceMotion = useReducedMotion();
  return (
    <div
      role="img"
      aria-label="Ten phones send a sale for the last unit. One gets 201 Created and nine get 409 Conflict."
      className="grid grid-cols-5 gap-3 sm:grid-cols-10"
    >
      {Array.from({ length: DEVICES }, (_, index) => {
        const won = index === WINNER;
        return (
          <motion.div
            key={index}
            initial={reduceMotion ? false : { opacity: 0.25 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.35, delay: won ? 0.15 : 0.55 }}
            className={`flex aspect-[1/2] flex-col items-center justify-between rounded-[10px] border py-2 font-mono text-xs sm:text-sm ${
              won
                ? "border-[#b7e737] bg-[#b7e737] font-semibold text-[#0b0b0a]"
                : "border-[#4a4a47] text-[#b4b4b0]"
            }`}
          >
            <span className="h-1 w-4 rounded-full bg-current opacity-60" />
            <span>{won ? "201" : "409"}</span>
            <span className="h-0.5 w-5 rounded-full bg-current opacity-60" />
          </motion.div>
        );
      })}
    </div>
  );
}
