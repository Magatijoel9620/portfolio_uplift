"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type AboutScrollRevealsProps = {
  children: ReactNode;
};

/**
 * One restrained reveal system for the About page.
 * Sections reveal as coherent groups; only explicitly marked children stagger.
 */
export default function AboutScrollReveals({ children }: AboutScrollRevealsProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        const sections = root.querySelectorAll<HTMLElement>("[data-about-reveal]");

        sections.forEach((section) => {
          const items = section.querySelectorAll<HTMLElement>(
            ":scope > [data-about-reveal-item], :scope > div > [data-about-reveal-item]",
          );

          if (items.length) {
            gsap.fromTo(
              items,
              { autoAlpha: 0, y: 18 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.68,
                stagger: 0.11,
                ease: "power2.out",
                clearProps: "transform",
                scrollTrigger: {
                  trigger: section,
                  start: "top 84%",
                  once: true,
                },
              },
            );
          } else {
            gsap.fromTo(
              section,
              { autoAlpha: 0, y: 20 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.72,
                ease: "power2.out",
                clearProps: "transform",
                scrollTrigger: {
                  trigger: section,
                  start: "top 86%",
                  once: true,
                },
              },
            );
          }
        });
      }, root);

      return () => context.revert();
    });

    return () => media.revert();
  }, []);

  return <div ref={rootRef} className="about-scroll-reveals">{children}</div>;
}
