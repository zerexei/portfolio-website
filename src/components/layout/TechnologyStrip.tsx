import marks from "../../assets/technologies.svg";

const technologies = [
  ["php", "PHP"],
  ["laravel", "Laravel"],
  ["python", "Python"],
  ["fastapi", "FastAPI"],
  ["react", "React"],
  ["vuedotjs", "Vue.js"],
  ["typescript", "TypeScript"],
  ["postgresql", "PostgreSQL"],
  ["mysql", "MySQL"],
  ["redis", "Redis"],
  ["amazonaws", "AWS"],
  ["docker", "Docker"],
];

export function TechnologyStrip() {
  return (
    <div className="mt-10 space-y-5 border-t border-border pt-6">
      <h2 className="text-center text-sm font-semibold md:text-left">Technologies I work with</h2>
      <ul className="grid grid-cols-2 gap-y-4 text-xs font-medium text-neutral-foreground min-[375px]:grid-cols-3 sm:text-sm md:grid-cols-6">
        {technologies.map(([mark, label]) => (
          <li key={mark} className="flex items-center gap-1.5 sm:gap-2">
            <svg aria-hidden="true" className="size-5 shrink-0 fill-current">
              <use href={`${marks}#${mark}`} />
            </svg>
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}
