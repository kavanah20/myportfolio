import ProjectCard from "@/components/projectcard";
import { ScrollReveal, ScrollRevealStagger } from "@/components/scroll-reveal";
import { projects } from "@/data/projects";

export default function ProjectsSection() {
  return (
    <section id="projects" className="w-full scroll-mt-20 py-16 sm:py-20">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-16 xl:px-24">
        <ScrollReveal as="h2" className="mb-12 text-left text-3xl font-bold tracking-tight text-white sm:text-4xl">
          My Projects
        </ScrollReveal>

        <ScrollRevealStagger
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
          childSelector=".project-card-wrap"
          stagger={0.14}
        >
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </ScrollRevealStagger>
      </div>
    </section>
  );
}
