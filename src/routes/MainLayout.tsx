import { createBrowserRouter } from "react-router";
import NotFound from "../components/NotFound";
import HomePage from "../Pages/HomePage";
import RootLayout from "./RootLayout";

const MainLayout = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    HydrateFallback: () => null,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "projects/genie",
        lazy: async () => ({
          Component: (await import("../Pages/GeniePage")).default,
        }),
      },
      {
        path: "projects/stockwise",
        lazy: async () => ({
          Component: (await import("../Pages/StockwisePage")).default,
        }),
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

export default MainLayout;
