import { Suspense } from "react";
import Hero from "../components/Hero";
import TechStack from "../components/TechStack";
import DevelopmentApproach from "../components/DevelopmentApproach";
import Collaborations from "../components/Collaborations";
import Projects from "../components/Projects";
import SoftSkills from "../components/SoftSkills";
import About from "../components/About";
import Footer from "../components/Footer";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center bg-white text-slate-900">
            Loading...
          </div>
        }
      >
        <Hero />
        <Projects />
        <TechStack />
        <DevelopmentApproach />
        <Collaborations />
        <SoftSkills />
        <About />
        <Footer />
      </Suspense>
    </div>
  );
};

export default HomePage;
