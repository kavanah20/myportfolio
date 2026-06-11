import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div
      className={`project-card-wrap group ${project.featured ? "project-card-wrap--featured" : ""}`}
    >
      <div className="project-card-glow" aria-hidden />
      <article
        className={`relative z-10 flex h-full flex-col rounded-xl border bg-[#0a0e12]/90 p-6 backdrop-blur-sm transition duration-300 hover:border-cyan-500/45 ${
          project.featured
            ? "border-cyan-500/40 shadow-[0_0_24px_rgba(34,211,238,0.12)]"
            : "border-white/10 shadow-[0_0_16px_rgba(34,211,238,0.06)] group-hover:shadow-[0_0_28px_rgba(34,211,238,0.14)]"
        }`}
      >
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <h3 className="text-lg font-bold text-white sm:text-xl">
            {project.title}
          </h3>
          {project.featured && (
            <span className="shrink-0 rounded-full border border-cyan-500/40 bg-cyan-500/10 px-3 py-0.5 text-xs font-medium text-cyan-300">
              Featured
            </span>
          )}
        </div>

        <p className="mb-5 flex-1 text-sm leading-relaxed text-cyan-100/75 sm:text-base">
          {project.description}
        </p>

        <div className="mb-5">
          <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-cyan-300/90">
            Highlights
          </h4>
          <ul className="space-y-1.5 text-sm text-cyan-100/70">
            {project.highlights.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cyan-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {project.techStack && (
          <div className="mb-5 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-1 text-xs font-medium text-cyan-200/90"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-flex w-fit items-center justify-center rounded-lg border border-cyan-500/40 px-4 py-2 text-sm font-medium text-cyan-300 transition hover:border-cyan-400 hover:bg-cyan-500/10"
          >
            Visit {project.liveUrl.replace(/^https?:\/\//, "")}
          </a>
        )}
      </article>
    </div>
  );
}
