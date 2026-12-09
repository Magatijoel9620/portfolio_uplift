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

    const setupReveals = (mobile: boolean) => {
      const context = gsap.context(() => {
        const sections = root.querySelectorAll<HTMLElement>("[data-about-reveal]");
        const travel = mobile ? 10 : 18;
        const duration = mobile ? 0.46 : 0.68;
        const stagger = mobile ? 0.055 : 0.11;

        sections.forEach((section) => {
          const items = section.querySelectorAll<HTMLElement>(
            ":scope > [data-about-reveal-item], :scope > div > [data-about-reveal-item]",
          );

          if (items.length) {
            gsap.fromTo(
              items,
              { autoAlpha: 0, y: travel },
              {
                autoAlpha: 1,
                y: 0,
                duration,
                stagger,
                ease: "power2.out",
                clearProps: "transform",
                scrollTrigger: {
                  trigger: section,
                  start: mobile ? "top 91%" : "top 84%",
                  once: true,
                },
              },
            );
          } else {
            gsap.fromTo(
              section,
              { autoAlpha: 0, y: mobile ? 12 : 20 },
              {
                autoAlpha: 1,
                y: 0,
                duration: mobile ? 0.5 : 0.72,
                ease: "power2.out",
                clearProps: "transform",
                scrollTrigger: {
                  trigger: section,
                  start: mobile ? "top 91%" : "top 86%",
                  once: true,
                },
              },
            );
          }
        });
      }, root);

      return () => context.revert();
    };

    media.add("(prefers-reduced-motion: no-preference) and (min-width: 768px)", () => setupReveals(false));
    media.add("(prefers-reduced-motion: no-preference) and (max-width: 767px)", () => setupReveals(true));

    return () => media.revert();
  }, []);

  return <div ref={rootRef} className="about-scroll-reveals">{children}</div>;
}
