import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const SoftSkills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skills = [
    {
      name: "Team Work",
      icon: "🤝",
      description: "Collaborative mindset with excellent interpersonal skills",
    },
    {
      name: "Communication",
      icon: "💬",
      description:
        "I speak and communicate clearly ensuring the message i pass across is clearly understood.",
    },
    {
      name: "Problem Solving",
      icon: "🧩",
      description: "Analytical thinking and creative solution.",
    },
  ];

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
            Soft Skills
          </h2>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-3">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={
                isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }
              }
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="group text-center"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className={`mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full border border-slate-200 bg-white text-4xl transition-shadow duration-300 group-hover:shadow-2xl`}
              >
                {skill.icon}
              </motion.div>

              <h3 className="mb-4 text-2xl font-bold text-slate-900 transition-colors duration-300 group-hover:text-teal-800">
                {skill.name}
              </h3>

              <p className="leading-relaxed text-slate-600">
                {skill.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SoftSkills;
