import { metadata } from "./metadata";
import { useEffect } from "react";
import { createBrowserRouter, RouterProvider, useLocation, Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import routes from "@/routes";

const RouteEffects = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const path = pathname.replace(/\/+$/, "") || "/";
    const { title, url, names, properties, schema } = metadata(path, __PAGES__[path]);
    document.title = title;
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", url);
    for (const [key, value] of Object.entries({ ...names, ...properties })) {
      document.querySelector(`meta[name="${key}"], meta[property="${key}"]`)?.setAttribute("content", value);
    }
    const data = document.querySelector('script[type="application/ld+json"]');
    if (data) data.textContent = schema;
  }, [pathname]);

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    // Route modules have mounted by the time the location effect runs.
    const target = document.getElementById(hash.slice(1));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target?.scrollIntoView({ behavior: reduced ? "instant" : "smooth" });
  }, [pathname, hash]);

  return null;
};

const LayoutWrapper = () => {
  return (
    <>
      <RouteEffects />
      <Layout />
    </>
  );
};

const router = createBrowserRouter([
  {
    path: routes.home.path,
    element: <LayoutWrapper />,
    children: [
      {
        index: true,
        lazy: async () => {
          const { Home } = await import("@/pages/Home");
          return { Component: Home };
        },
      },
      {
        path: routes.services.path,
        lazy: async () => {
          const { ServicesPage } = await import("@/pages/ServicesPage");
          return { Component: ServicesPage };
        },
      },
      {
        path: routes.systemDesign.path,
        lazy: async () => {
          const { SystemDesign } = await import("@/pages/SystemDesign");
          return { Component: SystemDesign };
        },
      },
      {
        path: routes.systemDesignDetail.path,
        lazy: async () => {
          const { SystemDesignDetail } = await import("@/pages/SystemDesignDetail");
          return { Component: SystemDesignDetail };
        },
      },
      {
        path: routes.articles.path,
        lazy: async () => {
          const { Articles } = await import("@/pages/Articles");
          return { Component: Articles };
        },
      },
      {
        path: routes.articleDetail.path,
        lazy: async () => {
          const { ArticleDetail } = await import("@/pages/ArticleDetail");
          return { Component: ArticleDetail };
        },
      },
      {
        path: routes.resume.path,
        lazy: async () => {
          const { ResumePage } = await import("@/pages/ResumePage");
          return { Component: ResumePage };
        },
      },
      {
        path: "*",
        element: <div className="section-container mt-24"><h1 className="text-3xl font-bold">Page not found</h1><Link className="text-primary" to="/">Return home</Link></div>,
      },
    ],
  },
]);

export function App() {
  return <RouterProvider router={router} />;
}

export default App;
