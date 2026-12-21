import { Cloud, Database, Server, Target } from "lucide-react";
import { resumeData } from "../../data/resume";
import { Tag } from "../common/Tag";

const icons = { Languages: Server, Databases: Database, "Cloud & DevOps": Cloud, Engineering: Target };

export function TechStack() {
  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold tracking-tight">Technical skills</h2>
      <div className="relative">
        {resumeData.skills.map(({ label, skills }, index) => {
          const Icon = icons[label];
          return (
            <div key={label} className="relative grid grid-cols-[2rem_1fr] gap-x-4 gap-y-3 pb-7 last:pb-0 md:grid-cols-[2rem_11rem_1fr] print:block print:pb-0">
              {index < resumeData.skills.length - 1 && (
                <div aria-hidden="true" className="absolute left-4 top-4 -bottom-4 w-px bg-border print:hidden" />
              )}
              <div className="icon-box relative print:hidden"><Icon size={18} /></div>
              <h3 className="text-lg font-bold tracking-tight print:inline">{label}<span className="hidden print:inline">: </span></h3>
              <div className="col-start-2 md:col-start-3 flex flex-wrap gap-2 print:hidden">
                {skills.map(skill => <Tag key={skill} className="max-w-full">{skill}</Tag>)}
              </div>
              <span className="hidden print:inline">{skills.join(", ")}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
