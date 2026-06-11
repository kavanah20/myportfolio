import HeroEntrance from "@/components/hero-entrance";
import Link from "next/link";

const developer = {
  name: "Kavana H",
  role: "Frontend Developer",
  skills: ["React", "Next.js", "Tailwind"],
};

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-4rem)] w-full scroll-mt-20 items-center overflow-x-hidden"
    >
      

      <HeroEntrance className="relative z-10 grid w-full h-full gap-12 lg:grid-cols-2 lg:gap-20 items-center px-6 sm:px-10 lg:px-16 xl:px-24 py-8 lg:py-0 max-w-[1600px] mx-auto">
        {/* Left — intro + buttons */}
        <div className="lg:pr-6" data-hero-intro>
          <p className="font-mono text-sm text-cyan-400 mb-3">
            <span className="text-cyan-200/50">{">"}</span> hello world
            <span className="cursor-blink" aria-hidden />
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
            Hi, I&apos;m{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-teal-400">
              {developer.name}
            </span>
          </h1>
          <p className="text-xl lg:text-2xl text-cyan-100/80 mb-2">
            {developer.role}
          </p>
          {/* <p className="text-cyan-200/60 max-w-lg mb-8 leading-relaxed text-base lg:text-lg">
            I craft responsive, accessible web experiences with modern tools.
            Focused on clean UI, performance, and shipping products that feel
            great to use.
          </p> */}
          <div className="flex flex-wrap gap-4">
            <Link
              href="/#projects"
              className="px-6 py-3 rounded-lg font-medium text-[#0a1214] bg-gradient-to-r from-cyan-300 to-teal-400 hover:from-cyan-200 hover:to-teal-300 transition-all shadow-md shadow-cyan-500/20"
            >
              View Projects
            </Link>
            <Link
              href="/#contact"
              className="px-6 py-3 rounded-lg font-medium text-cyan-300 border border-cyan-500/40 hover:border-cyan-400 hover:bg-cyan-500/10 transition-all"
            >
              Contact Me
            </Link>
          </div>
        </div>

        {/* Right — 3D code block with glow */}
        <div className="flex justify-center lg:justify-start lg:pl-6" data-hero-visual>
          <div className="code-block-perspective w-full max-w-xs sm:max-w-sm lg:max-w-md py-4 overflow-visible">
            <div className="code-block-3d relative w-full min-h-[340px] sm:min-h-[380px] lg:min-h-[420px]">
              <div
                className="code-block-glow-layer pointer-events-none"
                aria-hidden
              />
              <div className="code-block-editor relative z-10 flex min-h-[inherit] flex-col rounded-lg border border-white/10 bg-[#0a0e12] backdrop-blur-md">
              <pre className="flex-1 px-6 sm:px-8 py-10 sm:py-14 text-base sm:text-lg leading-loose font-mono text-gray-300 overflow-x-auto">
                  <code>
                    <span>
                      <span className="text-violet-400">const</span>{" "}
                      <span className="text-gray-100">developer</span>{" "}
                      <span className="text-gray-500">=</span>{" "}
                      <span className="text-gray-400">{"{"}</span>
                      {"\n"}
                      {"  "}
                      <span className="text-gray-400">name</span>
                      <span className="text-gray-500">: </span>
                      <span className="text-gray-300">
                        &quot;{developer.name}&quot;
                      </span>
                      <span className="text-gray-500">,</span>
                      {"\n"}
                      {"  "}
                      <span className="text-gray-400">role</span>
                      <span className="text-gray-500">: </span>
                      <span className="text-gray-300">
                        &quot;{developer.role}&quot;
                      </span>
                      <span className="text-gray-500">,</span>
                      {"\n"}
                      {"  "}
                      <span className="text-gray-400">skills</span>
                      <span className="text-gray-500">: [</span>
                      {"\n"}
                      {developer.skills.map((skill, i) => (
                        <span key={skill}>
                          {"    "}
                          <span className="text-gray-300">
                            &quot;{skill}&quot;
                          </span>
                          {i < developer.skills.length - 1 && (
                            <span className="text-gray-500">,</span>
                          )}
                          {"\n"}
                        </span>
                      ))}
                      {"  "}
                      <span className="text-gray-500">]</span>
                      {"\n"}
                      <span className="text-gray-400">{"}"}</span>
                      <span className="cursor-blink" aria-hidden />
                    </span>
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </HeroEntrance>
    </section>
  );
}
