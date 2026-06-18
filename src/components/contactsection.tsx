import {
  FloatingInput,
  FloatingSelect,
  FloatingTextarea,
} from "@/components/contact/floating-field";
import { ScrollReveal } from "@/components/scroll-reveal";
import { ArrowRight, Mail, MapPin } from "lucide-react";

function GitHubMark({ size = 20 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LinkedInMark({ size = 20 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 container mx-auto px-6 py-16 text-cyan-100/90 sm:py-24"
    >
      <ScrollReveal className="mb-12" x={0} y={0}>
        <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1 text-sm text-cyan-300">
          <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
          Open to Freelance & Full-Time Roles
        </span>

        <h2 className="mt-6 text-5xl font-bold text-white">
          Let&apos;s Build Something Great
        </h2>

        <p className="mt-4 max-w-2xl text-lg text-cyan-100/70">
          Whether you need a modern web application, responsive website, or
          frontend expertise, I&apos;d love to hear about your project.
        </p>
      </ScrollReveal>

      <div className="grid gap-8 lg:grid-cols-[400px_1fr]">
        <ScrollReveal
          className="rounded-3xl border border-cyan-500/20 bg-white/5 p-8 text-cyan-100/85 backdrop-blur-lg transition-all duration-300 hover:border-cyan-400/40"
          x={0}
          y={0}
          delay={0.1}
        >
          <div className="flex flex-col items-center text-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 text-3xl font-bold text-white">
              KH
            </div>

            <h3 className="mt-5 text-2xl font-semibold text-white">Kavana H</h3>

            <p className="mt-1 text-cyan-300">Frontend Developer</p>
          </div>

          <div className="mt-8 space-y-5 text-cyan-100/80">
            <div className="flex items-center gap-3 text-cyan-200/90">
              <MapPin size={18} className="shrink-0 text-cyan-400" />
              <span>Banglaore, Karnataka</span>
            </div>

            <div className="flex items-center gap-3 text-cyan-200/90">
              <Mail size={18} className="shrink-0 text-cyan-400" />
              <span>hkavanakumar11997@gmail.com</span>
            </div>
          </div>

          <div className="mt-8 flex gap-4 text-cyan-300">
            <a
              href="#"
              className="rounded-full border border-cyan-500/30 p-3 transition hover:bg-cyan-500/10 hover:text-cyan-200"
              aria-label="LinkedIn"
            >
              <LinkedInMark size={20} />
            </a>

            <a
              href="#"
              className="rounded-full border border-cyan-500/30 p-3 transition hover:bg-cyan-500/10 hover:text-cyan-200"
              aria-label="GitHub"
            >
              <GitHubMark size={20} />
            </a>

            <a
              href="mailto:hkavanakumar11997@gmail.com"
              className="rounded-full border border-cyan-500/30 p-3 transition hover:bg-cyan-500/10 hover:text-cyan-200"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </div>

          <div className="mt-10">
            <p className="mb-3 text-sm text-cyan-200/60">Interested In</p>

            <div className="flex flex-wrap gap-2">
              {["Website", "Dashboard", "SaaS", "Frontend", "Consultation"].map(
                (item) => (
                  <span
                    key={item}
                    className="rounded-full border border-cyan-500/20 px-3 py-1 text-sm text-cyan-300"
                  >
                    {item}
                  </span>
                )
              )}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal
          className="overflow-visible rounded-3xl border border-cyan-500/20 bg-white/5 p-8 backdrop-blur-lg transition-all duration-300 hover:border-cyan-400/40"
          x={0}
          y={0}
          delay={0.2}
        >
          <form className="space-y-6 overflow-visible">
            <FloatingInput id="name" label="Your Name" />
            <FloatingInput id="email" label="Your Email" type="email" />
            <FloatingSelect
              id="projectType"
              label="Project Type"
              options={[
                { value: "website", label: "Website" },
                { value: "dashboard", label: "Dashboard" },
                { value: "frontend", label: "Frontend Development" },
                { value: "uiux", label: "UI/UX Implementation" },
              ]}
            />
            <FloatingTextarea
              id="message"
              label="Tell me about your project..."
            />

            <button
              type="submit"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl border border-cyan-400/30 bg-gradient-to-r from-cyan-500/90 to-teal-500/90 px-8 py-4 font-medium text-white shadow-lg shadow-cyan-500/20 transition duration-300 hover:from-cyan-400 hover:to-teal-400 hover:shadow-cyan-400/30"
            >
              Let&apos;s Talk
              <ArrowRight
                size={18}
                className="transition-transform duration-300 ease-out group-hover:translate-x-1"
                aria-hidden
              />
            </button>
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
}
