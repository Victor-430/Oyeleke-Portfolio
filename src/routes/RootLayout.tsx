import { Outlet, ScrollRestoration } from "react-router";

/** Opens new pages at the top and restores the scroll position on back. */
const RootLayout = () => (
  <>
    <Outlet />
    <ScrollRestoration />
  </>
);

export default RootLayout;
