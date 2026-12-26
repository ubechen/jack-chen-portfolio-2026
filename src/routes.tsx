import { lazy, Suspense, useEffect } from "react";
import { useRouteError } from "react-router-dom";
import { isModuleLoadError } from "./lib/pageRecovery";
import type { RouteRecord } from "vite-react-ssg";
import App from "./App";
import ScrollToTop from "./components/ScrollToTop";

// Lazy load all pages for code splitting
const Index = lazy(() => import("./pages/Index"));       // 正式版（原 IndexV2）
const IndexV1 = lazy(() => import("./pages/IndexV1"));   // 舊版備份
const About = lazy(() => import("./pages/About"));       // 新版 V2 內容
const AboutV1 = lazy(() => import("./pages/AboutV1"));   // 舊版備份
const ExhibitPreview = lazy(() => import("./pages/ExhibitPreview"));
const Campus = lazy(() => import("./pages/Campus"));
const StudioPage = lazy(() => import("./pages/StudioPage"));
const Resume = lazy(() => import("./pages/Resume"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));
const NotFound = lazy(() => import("./pages/NotFound"));

// Loading fallback for Suspense
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="animate-pulse text-muted-foreground">Loading...</div>
  </div>
);

function PageError() {
  const error = useRouteError();
  useEffect(() => {
    console.error("Page unavailable", error);
    window.showPageRecovery(isModuleLoadError(error));
  }, [error]);
  return <PageLoader />;
}

// Wrap component with Suspense for lazy loading
const withSuspense = (Component: React.ComponentType) => (
  <Suspense fallback={<PageLoader />}>
    <Component />
    {/* Resolve fragment links only once the lazy page has mounted. */}
    <ScrollToTop />
  </Suspense>
);

// Define all routes for SSG pre-rendering
// App is the layout wrapper with providers, child routes render via Outlet
export const routes: RouteRecord[] = [
  {
    path: "/",
    element: <App />,
    errorElement: <PageError />,
    children: [
      {
        index: true,
        // Include the campus stylesheet in the initial HTML, before React.lazy resolves.
        entry: "src/pages/Campus.tsx",
        element: withSuspense(Campus),
      },
      {
        path: "index-backup",
        element: withSuspense(Index),
      },
      {
        path: "campus-preview",
        entry: "src/pages/Campus.tsx",
        element: withSuspense(Campus),
      },
      {
        path: "cinematic",
        element: withSuspense(ExhibitPreview),
      },
      {
        path: "archive/gallery-2026-v1",
        element: withSuspense(ExhibitPreview),
      },
      {
        path: "exhibit-preview",
        element: withSuspense(ExhibitPreview),
      },
      {
        path: "about",
        element: withSuspense(About),      // 新版內容
      },
      {
        path: "index-v1",
        element: withSuspense(IndexV1),    // 舊版備份
      },
      {
        path: "about-v1",
        element: withSuspense(AboutV1),    // 舊版備份
      },
      ...["studio", "workshop", "workshop/resources", "workshop/services", "workshop/services/contact"].map(path => ({
        path,
        element: withSuspense(StudioPage),
      })),
      {
        path: "resume",
        element: withSuspense(Resume),
      },
      {
        path: "project/:projectId",
        element: withSuspense(ProjectDetail),
        // Define which paths to pre-render for this dynamic route
        // Must return full paths (including parent route prefix) per vite-react-ssg docs
        getStaticPaths: () => [
          'project/ai-pc',
          'project/drone',
          'project/amr-robot',
          'project/esg-board-game',
          'project/moldmage',
          'project/angleasy',
        ],
      },
      // Pages also serves the generated files directly. Match those URLs on
      // hydration without asking the static generator for a second .html suffix.
      ...(import.meta.env.SSR ? [] : [
        { path: "index.html", element: withSuspense(Campus) },
        { path: "archive/gallery-2026-v1.html", element: withSuspense(ExhibitPreview) },
      ]),
      {
        path: "*",
        element: withSuspense(NotFound),
      },
    ],
  },
];
