import { resumeData } from "../../data/resume";

export function TechStack() {
  return (
    <section id="skills" className="space-y-3">
      <h2 className="text-xl font-bold tracking-wide text-primary">TECHNICAL SKILLS</h2>
      {resumeData.skills.map(({ label, skills }) => (
        <p key={label}><strong>{label}:</strong> {skills}</p>
      ))}
    </section>
  );
}
