import { ViteReactSSG } from "vite-react-ssg";
import { routes } from "./routes";
import "./index.css";

// GitHub Pages also serves /about.html and /about/index.html directly.
// Match the SSG route on hydration and retain query parameters and fragment links.
if (!import.meta.env.SSR && location.pathname.endsWith(".html") && !location.pathname.endsWith("/404.html")) {
  const url = new URL(location.href);
  url.pathname = url.pathname.replace(/\/index\.html$/, "/").replace(/\.html$/, "/");
  history.replaceState(history.state, "", url);
}

export const createRoot = ViteReactSSG(
  { routes, basename: import.meta.env.BASE_URL },
  ({ app, router, routes, isClient, initialState }) => {
    // SSG 初始化 callback
    // helmetContext 會透過 App props 傳遞，由 vite-react-ssg 自動處理
  }
);
