"use client";

import { useLayoutEffect, useRef } from "react";
import type { ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ContactMotion({ children, className = "" }: { children: ReactNode; className?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const media = gsap.matchMedia();
    const setup = (mobile: boolean) => {
      const context = gsap.context(() => {
        const items = gsap.utils.toArray<HTMLElement>("[data-contact-reveal]", root);
        if (!items.length) return;
        gsap.fromTo(items, { autoAlpha: 0, y: mobile ? 12 : 26 }, {
          autoAlpha: 1,
          y: 0,
          duration: mobile ? 0.48 : 0.72,
          stagger: mobile ? 0.045 : 0.1,
          ease: "power3.out",
          clearProps: "opacity,visibility,transform",
          scrollTrigger: { trigger: root, start: mobile ? "top 90%" : "top 82%", once: true },
        });
      }, root);
      return () => context.revert();
    };

    media.add("(prefers-reduced-motion: no-preference) and (min-width: 768px)", () => setup(false));
    media.add("(prefers-reduced-motion: no-preference) and (max-width: 767px)", () => setup(true));
    return () => media.revert();
  }, []);

  return <div ref={rootRef} className={className}>{children}</div>;
}
