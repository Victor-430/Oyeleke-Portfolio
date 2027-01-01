import { Suspense } from "react";
import Cubes from "@/components/ui/Cubes";
import Hero from "../components/Hero";
import ProjectShowcase from "../components/ProjectShowcase";
import TechStack from "../components/TechStack";
import Workflow from "../components/Workflow";
import Projects from "../components/Projects";
import About from "../components/About";
import Footer from "../components/Footer";

const HomePage = () => {
  return (
    <div className="relative isolate min-h-screen bg-white text-slate-900">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
      >
        <Cubes
          cover
          gridSize={10}
          faceColor="#ffffff"
          edgeColor="#1B4242"
          rippleColor="#0f766e"
          shading={0.45}
          maxAngle={45}
          radius={3}
          edgeStyle="none"
        />
      </div>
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
        <Workflow />
        <About />
        <Footer />
      </Suspense>
    </div>
  );
};

export default HomePage;
