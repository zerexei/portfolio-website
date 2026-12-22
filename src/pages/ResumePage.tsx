import { linkUnderline } from "@/components/common/linkStyles";
import { Download, Github, Globe, Linkedin, Mail, MapPin, PenLine, Phone } from "lucide-react";
import { Section } from "../components/common/Section";
import { About } from "../components/layout/About";
import { TechStack } from "../components/layout/TechStack";
import { resumeData } from "../data/resume";

const contactLink = `inline-flex items-center gap-2 hover:text-primary focus-visible:text-primary print:inline ${linkUnderline}`;

const profiles = [
  { icon: Globe, label: "Portfolio", url: resumeData.website },
  { icon: Linkedin, label: "LinkedIn", url: resumeData.linkedin },
  { icon: Github, label: "GitHub", url: resumeData.github },
  { icon: PenLine, label: "Medium", url: resumeData.medium },
];

export function ResumePage() {
  return (
    <article id="resume" className="flex flex-col print:block">
      <Section className="border-b border-border print:border-0">
        <header className="space-y-5 pt-20 print:pt-0">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest font-semibold text-primary mb-2 print:hidden">
                Engineering Resume
              </p>
              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">{resumeData.name}</h1>
            </div>
            <a href="/angelo-arcillas-resume.pdf" download className="button button-primary print:hidden">
              <Download size={16} /> Download PDF resume
            </a>
          </div>
          <div className="space-y-3 border-y border-border py-4 text-sm text-neutral-foreground print:border-0 print:py-0">
            <p className="flex flex-wrap gap-x-5 gap-y-2 print:block">
              <span className="inline-flex items-center gap-2 print:inline"><MapPin size={15} className="print:hidden" />{resumeData.location}</span>
              <span className="hidden print:inline"> | </span>
              <a className={contactLink} href={`mailto:${resumeData.email}`}>
                <Mail size={15} className="print:hidden" />{resumeData.email}
              </a>
              <span className="hidden print:inline"> | </span>
              <a className={contactLink} href={`tel:${resumeData.phone.replace(/[ -]/g, "")}`}>
                <Phone size={15} className="print:hidden" />{resumeData.phone}
              </a>
            </p>
            <p className="flex flex-wrap gap-x-5 gap-y-2 print:block">
              {profiles.map(({ icon: Icon, label, url }, index) => (
                <span key={url}>
                  {index > 0 && <span className="hidden print:inline"> | </span>}
                  <a href={url} className={contactLink}>
                    <Icon size={15} className="print:hidden" />
                    <span className="print:hidden">{label}</span>
                    <span className="hidden print:inline">{url.replace("https://", "")}</span>
                  </a>
                </span>
              ))}
            </p>
          </div>
          <p className="text-xl font-semibold">{resumeData.title}</p>
          <p className="max-w-3xl leading-relaxed text-neutral-foreground">{resumeData.summary}</p>
        </header>
      </Section>
      <Section id="skills" className="order-last border-t border-border print:border-0">
        <TechStack />
      </Section>
      <Section className="bg-card/40">
        <About />
      </Section>
    </article>
  );
}
