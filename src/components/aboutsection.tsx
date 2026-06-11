import { ScrollReveal, ScrollRevealStagger } from "@/components/scroll-reveal";

const skillColumns = [
  {
    title: "Development Skills",
    skills: ["HTML5 & CSS3", "JavaScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Tools & Workflow",
    skills: ["Git & GitHub", "VS Code", "Figma", "Responsive Design"],
  },
  {
    title: "Focus Areas",
    skills: [
      "Performance",
      "Accessibility",
      "UI polish",
      "Scalable interfaces",
    ],
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="w-full scroll-mt-20 py-16 sm:py-20">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-16 xl:px-24 ">
        <ScrollReveal as="h1" className="mb-6 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          Skillset
        </ScrollReveal>

        <ScrollReveal
          className="mb-14 max-w-3xl space-y-4 text-base leading-relaxed text-cyan-100/85 sm:mb-16 sm:text-lg"
          delay={0.1}
        >
          <p>
            Build modern web experiences that are fast, intuitive, and visually
            engaging.
          </p>
          <p>
            As a frontend developer with 3 years of experience, I focus on
            creating scalable interfaces and seamless user experiences using
            React, Next.js, and modern UI practices.
          </p>
          <p>
            I care deeply about details—from performance and responsiveness to
            the small interactions that make products feel polished.
          </p>
        </ScrollReveal>

        <ScrollRevealStagger className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {skillColumns.map((column) => (
            <div key={column.title}>
              <h2 className="skill-column-title mb-6 text-lg font-semibold text-white sm:text-xl">
                {column.title}
              </h2>
              <ul className="skill-list space-y-4">
                {column.skills.map((skill) => (
                  <li
                    key={skill}
                    className="text-sm text-cyan-100/80 sm:text-base"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </ScrollRevealStagger>
      </div>
    </section>
  );
}
