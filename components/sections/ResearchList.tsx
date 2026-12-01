import { Icon } from "@/components/ui/Icon";
import type { ResearchProject } from "@/lib/data/research";

export function ResearchList({ projects }: { projects: ResearchProject[] }) {
  return (
    <ul className="flex flex-col">
      {projects.map((project) => (
        <li key={project.title} className="flex flex-col gap-2 border-t-2 border-line py-6 last:border-b-2">
          <h3 className="text-xl sm:text-2xl">{project.title}</h3>
          {project.meta ? <p className="font-bold text-muted">{project.meta}</p> : null}
          {project.summary ? <p className="max-w-reading">{project.summary}</p> : null}
          {project.link ? (
            <a
              href={project.link.href}
              className="inline-flex items-center gap-2 self-start font-bold text-brand underline"
            >
              <span>{project.link.label}</span>
              <Icon name="external" className="size-5" />
              <span className="sr-only">(opens PubMed)</span>
            </a>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
