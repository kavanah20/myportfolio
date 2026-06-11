"use client";

import {
  useLayoutEffect,
  useRef,
  type ElementType,
  type ReactNode,
  type Ref,
} from "react";
import gsap from "gsap";
import { prefersReducedMotion, registerGsapPlugins } from "@/lib/gsap";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  delay?: number;
  duration?: number;
  y?: number;
  x?: number;
  start?: string;
  once?: boolean;
};

export function ScrollReveal({
  children,
  className,
  as: Tag = "div",
  delay = 0,
  duration = 0.9,
  y = 40,
  x = 0,
  start = "top 88%",
  once = true,
}: ScrollRevealProps) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    registerGsapPlugins();

    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from(el, {
        y,
        x,
        opacity: 0,
        duration,
        delay,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start,
          once,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [delay, duration, x, y, start, once]);

  return (
    <Tag ref={ref as Ref<HTMLElement>} className={className}>
      {children}
    </Tag>
  );
}

type ScrollRevealStaggerProps = {
  children: ReactNode;
  className?: string;
  childSelector?: string;
  stagger?: number;
  duration?: number;
  y?: number;
  start?: string;
  once?: boolean;
};

export function ScrollRevealStagger({
  children,
  className,
  childSelector = ":scope > *",
  stagger = 0.12,
  duration = 0.75,
  y = 48,
  start = "top 85%",
  once = true,
}: ScrollRevealStaggerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    registerGsapPlugins();

    const container = ref.current;
    if (!container || prefersReducedMotion()) return;

    const targets = container.querySelectorAll(childSelector);
    if (!targets.length) return;

    const ctx = gsap.context(() => {
      gsap.from(targets, {
        y,
        opacity: 0,
        duration,
        stagger,
        ease: "power3.out",
        scrollTrigger: {
          trigger: container,
          start,
          once,
        },
      });
    }, container);

    return () => ctx.revert();
  }, [childSelector, duration, stagger, y, start, once]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
