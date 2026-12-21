import { resumeData } from "../../data/resume";

export function About() {
  return (
    <>
      {resumeData.experience.map(({ heading, role, details, achievements }) => (
        <section key={heading} id={role ? "experience" : "independent"} className="space-y-3">
          <h2 className="text-xl font-bold tracking-wide text-primary">{heading}</h2>
          {role && <h3 className="text-lg font-bold">{role}</h3>}
          <p className="text-sm text-neutral-foreground">{details}</p>
          <ul className="space-y-3">
            {achievements.map(achievement => (
              <li key={achievement} className="flex gap-3">
                <span aria-hidden="true" className="text-primary">●</span>
                <span>{achievement}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <section id="education" className="space-y-2">
        <h2 className="text-xl font-bold tracking-wide text-primary">EDUCATION</h2>
        <p className="font-semibold">{resumeData.education.degree}</p>
        <p>{resumeData.education.school}</p>
      </section>
    </>
  );
}
