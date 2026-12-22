import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import routes from "@/routes";
import { Section } from "./Section";
import { actionLink } from "./linkStyles";

export function NotFound({ title = "Page not found", parent = routes.home }: {
  title?: string;
  parent?: { path: string; title: string };
}) {
  return (
    <Section className="py-32 text-center">
      <h1 className="mb-6 text-3xl font-bold">{title}</h1>
      <Link to={parent.path} className={actionLink}>
        <ArrowLeft size={16} aria-hidden /> Back to {parent.title}
      </Link>
    </Section>
  );
}
