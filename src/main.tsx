import "./index.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { domAnimation, LazyMotion } from "motion/react";
import { RouterProvider } from "react-router/dom";
import MainLayout from "./routes/MainLayout.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LazyMotion features={domAnimation} strict>
      <RouterProvider router={MainLayout} />
    </LazyMotion>
  </StrictMode>,
);
