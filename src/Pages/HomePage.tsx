import { lazy, Suspense } from "react";
import Cubes from "@/components/ui/Cubes";
import GlassNav from "../components/GlassNav";
import Hero from "../components/Hero";

// Below-the-fold sections load as separate chunks so Hero parses and paints faster.
const ProjectShowcase = lazy(() => import("../components/ProjectShowcase"));
const Projects = lazy(() => import("../components/Projects"));
const TechStack = lazy(() => import("../components/TechStack"));
const Workflow = lazy(() => import("../components/Workflow"));
const About = lazy(() => import("../components/About"));
const Footer = lazy(() => import("../components/Footer"));

const HomePage = () => {
  return (
    <div className="relative isolate min-h-screen overflow-x-clip bg-white text-slate-900">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
      >
        <Cubes
          cover
          gridSize={10}
          faceColor="#ffffff"
          edgeColor="#c7d6d6"
          rippleColor="#0f766e"
          shading={0.75}
          maxAngle={45}
          radius={3}
          dpr={1.5}
        />
      </div>
      <Hero />
      <GlassNav />
      <Suspense fallback={null}>
        <ProjectShowcase />
        <Projects />
        <Workflow />
        <TechStack />
        <About />
        <Footer />
      </Suspense>
    </div>
  );
};

export default HomePage;
