import { createBrowserRouter } from "react-router";
import Root from "./pages/Root";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import Reels from "./pages/Reels";
import Messages from "./pages/Messages";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "explore", Component: Explore },
      { path: "reels", Component: Reels },
      { path: "messages", Component: Messages },
      { path: "profile/:username", Component: Profile },
      { path: "*", Component: NotFound },
    ],
  },
]);
