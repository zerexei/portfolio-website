import { resumeData } from "./data/resume";

export interface PageInfo {
  title: string;
  description: string;
  date?: string;
}

export const pages: Record<string, PageInfo> = {
  "/": {
    title: "Angelo Arcillas | Freelance Software Engineer",
    description: "Independent software engineer in the Philippines building SaaS products, web applications, API integrations and real-time systems.",
  },
  "/services": {
    title: "Freelance Software Development Services | Angelo Arcillas",
    description: "Explore starting prices for web development, API integrations, workflow automation, performance improvements and application support.",
  },
  "/resume": {
    title: "Angelo Dave F. Arcillas | Software Engineer Resume",
    description: "Review my engineering experience, technical skills and work on production SaaS applications. Download my resume as a PDF.",
  },
  "/articles": {
    title: "Software Engineering Articles | Angelo Arcillas",
    description: "Practical notes on SaaS development, database performance, WebSockets, API integrations and production reliability.",
  },
  "/system-design": {
    title: "Software Architecture & System Design | Angelo Arcillas",
    description: "Explore architecture diagrams, engineering decisions and trade-offs for real-time, multi-tenant and event-driven software.",
  },
};

export function metadata(path: string, page?: PageInfo) {
  const url = resumeData.website + path;
  const title = page?.title ?? "Page not found | Angelo Arcillas";
  const description = page?.description ?? "The requested portfolio page could not be found.";
  const person = {
    "@type": "Person", name: resumeData.name, url: resumeData.website,
    jobTitle: "Independent Software Engineer", sameAs: [resumeData.github, resumeData.linkedin],
  };
  const structured = page?.date
    ? { "@type": "Article", headline: title.split(" | Angelo Arcillas")[0], datePublished: page.date, url, author: person, description }
    : path === "/" || path === "/resume" ? person : { "@type": "WebPage", url, name: title, description, author: person };
  return {
    title, url,
    names: {
      description, robots: page ? "index, follow" : "noindex",
      "twitter:card": "summary_large_image", "twitter:title": title,
      "twitter:description": description, "twitter:image": resumeData.website + "/share.png",
    },
    properties: {
      "og:type": page?.date ? "article" : "website", "og:url": url,
      "og:title": title, "og:description": description, "og:image": resumeData.website + "/share.png",
    },
    schema: JSON.stringify({ "@context": "https://schema.org", ...structured }).replace(/</g, "\\u003c"),
  };
}
