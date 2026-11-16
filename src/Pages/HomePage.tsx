import { Suspense } from "react";
import { SonarGrid } from "@/components/ui/sonar-grid";
import Hero from "../components/Hero";
import ProjectShowcase from "../components/ProjectShowcase";
import TechStack from "../components/TechStack";
import DevelopmentApproach from "../components/DevelopmentApproach";
import Collaborations from "../components/Collaborations";
import Projects from "../components/Projects";
import SoftSkills from "../components/SoftSkills";
import About from "../components/About";
import Footer from "../components/Footer";

const HomePage = () => {
  return (
    <SonarGrid
      fixedBackground
      interactionSelector="#hero"
      pingEvery={0}
      seedPing={false}
      color="#1B4242"
      baseOpacity={0.1}
      amplitude={1.5}
      className="min-h-screen bg-white text-slate-900"
    >
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center bg-white text-slate-900">
            Loading...
          </div>
        }
      >
        <Hero />
        <ProjectShowcase />
        <Projects />
        <TechStack />
        <DevelopmentApproach />
        <Collaborations />
        <SoftSkills />
        <About />
        <Footer />
      </Suspense>
    </SonarGrid>
  );
};

export default HomePage;
