import { resumeData } from "../../data/resume";
import { projectEmail } from "../../utils/brief";

export function Hero() {
  return (
    <div className="flex flex-col md:flex-row items-center gap-10 pt-20">
      <div className="flex-1 space-y-6 text-center md:text-left">
        <p className="text-primary text-sm font-semibold">{resumeData.name} · Product Engineer</p>
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
          I build web applications and <span className="text-primary">automate business workflows.</span>
        </h1>
        <p className="text-base md:text-lg leading-relaxed">
          I help founders and teams launch products, connect their tools, and improve existing software.
          I work across frontend, backend, and cloud infrastructure, with a focus on reliable, scalable applications.
        </p>
        <div className="flex flex-wrap gap-3 items-center justify-center md:justify-start">
          <a href="#contact" className="button button-primary">Discuss your project</a>
          <a href="#case-studies" className="button button-secondary">View selected work</a>
          <a href={projectEmail()} className="text-primary font-semibold text-sm">Email me</a>
        </div>
        <p className="border-t border-border pt-5 text-sm leading-relaxed">
          <strong>4+ years in software engineering.</strong> Smicos, the platform I helped build, supported
          10K+ concurrent connections and processed 50K+ events a day.
        </p>
      </div>
      <img src="https://github.com/zerexei.png" alt="" width="224" height="224"
        className="hidden md:block rounded-full border border-border" />
    </div>
  );
}
