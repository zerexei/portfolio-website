import React from "react";
import { resumeData } from "../../data/resume";
import { Server, Database, Cloud, Target } from "lucide-react";

export const TechStack: React.FC = () => {
  const categories = [
    { name: "Languages & Core", icon: Server, skills: resumeData.skills.languages },
    { name: "Databases", icon: Database, skills: resumeData.skills.databases },
    { name: "Cloud & DevOps", icon: Cloud, skills: resumeData.skills.cloudDevops },
    { name: "Engineering", icon: Target, skills: resumeData.skills.engineering },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold tracking-tight">Technical skills</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {categories.map(({ name, icon: Icon, skills }) => (
          <div key={name} className="space-y-2">
            <h3 className="flex items-center gap-2 text-lg font-semibold">
              <Icon size={18} className="text-primary" /> {name}
            </h3>
            <p className="text-sm leading-relaxed">{skills.join(" · ")}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
