"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { prefersReducedMotion, registerGsapPlugins } from "@/lib/gsap";

type HeroEntranceProps = {
  children: ReactNode;
  className?: string;
};

export default function HeroEntrance({ children, className }: HeroEntranceProps) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    registerGsapPlugins();

    const root = ref.current;
    if (!root || prefersReducedMotion()) return;

    const intro = root.querySelector("[data-hero-intro]");
    const visual = root.querySelector("[data-hero-visual]");

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });

      if (intro) {
        timeline.from(intro, { y: 36, opacity: 0, duration: 1 }, 0);
      }

      if (visual) {
        timeline.from(visual, { x: 40, opacity: 0, duration: 1.1 }, 0.15);
      }
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
