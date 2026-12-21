import { Fragment } from "react";
import { Download } from "lucide-react";
import { Section } from "../components/common/Section";
import { About } from "../components/layout/About";
import { TechStack } from "../components/layout/TechStack";
import { additionalExperience, resumeData } from "../data/resume";

const profiles = [resumeData.website, resumeData.linkedin, resumeData.github, resumeData.medium];

export function ResumePage() {
  return (
    <Section containerClassName="max-w-4xl">
      <div className="pt-20 space-y-10">
        <div className="flex justify-end print:hidden">
          <a href="/angelo-arcillas-resume.pdf" download className="button button-primary">
            <Download size={16} /> Download PDF resume
          </a>
        </div>
        <article id="resume" className="space-y-9 leading-relaxed">
          <header className="space-y-4">
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">{resumeData.name}</h1>
            <div className="space-y-1 text-sm leading-6">
              <p>
                {resumeData.location} | <a className="text-primary hover:underline" href={`mailto:${resumeData.email}`}>{resumeData.email}</a>
                {" | "}<a className="text-primary hover:underline whitespace-nowrap" href={`tel:${resumeData.phone.replace(/[ -]/g, "")}`}>{resumeData.phone}</a>
              </p>
              <p>
                {profiles.map((url, index) => (
                  <Fragment key={url}>
                    {index > 0 && " | "}
                    <a href={url} className="text-primary hover:underline wrap-anywhere">{url.replace("https://", "")}</a>
                  </Fragment>
                ))}
              </p>
            </div>
            <p className="text-xl font-semibold">{resumeData.title}</p>
            <p>{resumeData.summary}</p>
          </header>
          <TechStack />
          <About />
        </article>
        <aside className="card p-6 space-y-4 print:hidden">
          <h2 className="text-xl font-bold">Additional engineering experience</h2>
          {additionalExperience.map(({ title, detail }) => (
            <div key={title}>
              <h3 className="font-semibold">{title}</h3>
              <p className="text-sm leading-relaxed">{detail}</p>
            </div>
          ))}
        </aside>
      </div>
    </Section>
  );
}
