import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { useOptimole } from "@/utils/useOptimole";
import OptimoleImage from "./OptimoleImage";

const Collaborations = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useOptimole({
    apiKey: import.meta.env.REACT_APP_OPTIMOLE_KEY || "",

    quality: "85",
  });

  const roles = [
    "UI/UX Designer",
    "Backend Developer",
    "Product Designer",
    "AI/ML Engineer",
    "Cyber Security",
    "Data Science",
    "Cloud Computing",
  ];

  const imgUrl =
    "https://mlskg9hbc4ct.i.optimole.com/w:auto/h:auto/q:auto/id:d3b9980d55a1abd36d949c6a125030db/directUpload/Screenshot_2-7-2025_42144_hospital-management-app-web.vercel.app_.jpeg";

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
            Collaborations
          </h2>
          <p className="mx-auto max-w-3xl text-lg text-slate-600">
            Worked on a Hospital Management System as part of 3MTT Internship
          </p>
        </motion.div>

        <div className="grid items-start gap-12 lg:grid-cols-2">
          {/* Project Description */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="rounded-2xl border border-slate-200 bg-white p-8"
          >
            <OptimoleImage
              src={imgUrl}
              width={800}
              height={600}
              alt="hospital management system"
              className="h-[21rem] w-full bg-gray-300"
            />

            <h3 className="my-6 text-2xl font-bold text-teal-800">
              Hospital Management System
            </h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <span className="text-teal-800">✓</span>
                <span className="text-slate-600">
                  Role-based authentication system
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-teal-800">✓</span>
                <span className="text-slate-600">
                  Patient appointment booking
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-teal-800">✓</span>
                <span className="text-slate-600">
                  Doctor appointment tracking
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-teal-800">✓</span>
                <span className="text-slate-600">
                  Nurse vitals & lab results management
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-teal-800">✓</span>
                <span className="text-slate-600">
                  Admin & Super Admin dashboards
                </span>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-6 space-y-3 rounded-lg bg-white p-4 tracking-wider"
          >
            <h3 className="text-center font-medium tracking-wider">
              Tech Stack
            </h3>
            <p className="text-sm text-slate-600">
              <strong className="text-teal-800">Frontend:</strong> Git & GitHub
              for version control and collaboration, Next.js,
              Typescript,Tailwind Css.
            </p>
            <p className="text-sm text-slate-600">
              <strong className="mr-1 text-teal-800">Backend:</strong>
              MongoDb for database, Express.js.
            </p>
            <p className="text-sm text-slate-600">
              <strong className="mr-1 text-teal-800">Deployment:</strong>
              Vercel for Frontend and Render for Backend
            </p>
          </motion.div>

          {/* Team Collaboration */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="space-y-6"
          >
            <h3 className="mb-6 text-2xl font-bold text-teal-800">
              Collaborated With
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {roles.map((role, index) => (
                <motion.div
                  key={role}
                  initial={{ opacity: 0, y: 20 }}
                  animate={
                    isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                  }
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                  className="rounded-lg border border-slate-200 bg-white p-4 font-medium text-slate-900"
                >
                  {role}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Collaborations;
