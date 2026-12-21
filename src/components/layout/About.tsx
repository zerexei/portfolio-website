import { Briefcase, GraduationCap } from "lucide-react";
import { resumeData } from "../../data/resume";
import { Tag } from "../common/Tag";

export function About() {
  return (
    <div className="space-y-8">
      <h2 className="flex items-center gap-2 text-3xl font-bold tracking-tight print:hidden">
        <Briefcase className="text-primary" size={24} /> Experience
      </h2>
      <div>
        {resumeData.experience.map(job => (
          <section key={job.heading} id={job.role ? "experience" : "independent"}
            className="group grid grid-cols-[12px_1fr] gap-x-4 md:grid-cols-[180px_12px_1fr] md:gap-x-8 print:block">
            <div className="hidden md:block print:hidden pt-1 text-right text-xs font-mono uppercase tracking-wide text-neutral-foreground">
              {job.period}
            </div>
            <div aria-hidden="true" className="relative flex justify-center print:hidden">
              <div className="absolute top-2 -bottom-2 w-px bg-border" />
              <div className="relative mt-1.5 size-3 rounded-full border-2 border-primary bg-card group-hover:bg-primary" />
            </div>
            <div className="min-w-0 space-y-4 pb-10 print:pb-0">
              <div className="space-y-2">
                <h3 className="font-mono text-xs font-semibold tracking-widest text-primary">{job.heading}</h3>
                {job.role && (
                  <h4 className="text-xl font-bold tracking-tight">
                    {job.role}<span className="hidden print:inline"> | {job.company}</span>
                  </h4>
                )}
                {job.company && (
                  <p className="flex flex-wrap gap-x-3 text-sm text-neutral-foreground print:hidden">
                    <strong className="text-foreground">{job.company}</strong>
                    <span>{job.location}</span>
                  </p>
                )}
                <p className="md:hidden print:block text-sm text-neutral-foreground">
                  {job.location && <span className="hidden print:inline">{job.location} | </span>}
                  {job.period}<span className="hidden print:inline"> | {job.technologies.join(" / ")}</span>
                </p>
              </div>
              <ul className="space-y-3 text-sm leading-relaxed">
                {[...job.achievements, job.portfolioHighlight].map(text => (
                  <li key={text} className={`flex gap-3 ${text === job.portfolioHighlight ? "print:hidden" : ""}`}>
                    <span aria-hidden="true" className="text-xs text-primary">●</span>
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2 print:hidden">
                {job.technologies.map(tech => <Tag key={tech}>{tech}</Tag>)}
              </div>
            </div>
          </section>
        ))}
      </div>
      <section id="education" className="space-y-4">
        <h2 className="flex items-center gap-2 text-3xl font-bold tracking-tight">
          <GraduationCap className="text-primary print:hidden" size={24} /> Education
        </h2>
        <div className="ml-1.5 border-l-2 border-border pl-5 md:pl-8 space-y-2 print:border-0 print:pl-0">
          <h3 className="text-lg font-bold">{resumeData.education.degree}</h3>
          <p className="text-neutral-foreground">{resumeData.education.school}</p>
        </div>
      </section>
    </div>
  );
}
