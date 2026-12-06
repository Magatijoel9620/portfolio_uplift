"use client";

import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { services } from "@/lib/services";

gsap.registerPlugin(ScrollTrigger);

export default function ServiceCapabilityStack() {
  const stackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const stack = stackRef.current;
    if (!stack) return;
    const media = gsap.matchMedia();
    media.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const cards = gsap.utils.toArray<HTMLElement>(".service-stack-card", stack);
      cards.forEach((card) => {
        const inner = card.querySelector<HTMLElement>(".service-stack-card-inner");
        if (!inner) return;
        gsap.to(inner, {
          scale: 0.955,
          y: -12,
          filter: "brightness(0.78)",
          ease: "none",
          scrollTrigger: { trigger: card, start: "top 12%", end: "bottom 12%", scrub: 0.7 },
        });
      });
    });
    return () => media.revert();
  }, []);

  return (
    <section aria-labelledby="capability-stack-title" className="service-capabilities">
      <div className="container py-20 md:py-28">
        <div className="grid gap-8 border-b border-white/10 pb-9 md:grid-cols-[.85fr_1.15fr] md:items-end md:gap-16">
          <div>
            <p className="eyebrow">Capabilities, connected</p>
            <h2 id="capability-stack-title" className="display mt-4 max-w-2xl text-4xl font-semibold leading-[.94] sm:text-5xl md:text-6xl">
              Start with the work. <span className="text-white/30">Choose the right tools after.</span>
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-white/48 md:justify-self-end md:text-base">
            Websites, software, mobile applications and automation often overlap. Explore each area to understand the kind of problem it can address, then open the service details for a more complete view.
          </p>
        </div>

        <div ref={stackRef} className="service-stack-desktop mt-10" aria-label="Service capabilities">
          {services.map((service, index) => (
            <article
              key={service.slug}
              className="service-stack-card"
              style={{ "--stack-index": index, "--stack-offset": `${index * 0.72}rem`, zIndex: 10 + index } as CSSProperties}
            >
              <div className="service-stack-card-inner">
                <div className="min-w-0">
                  <p className="eyebrow">Capability</p>
                  <h3 className="display mt-5 max-w-2xl text-3xl font-semibold leading-[.98] sm:text-4xl md:text-5xl">{service.title}</h3>
                  <p className="mt-5 max-w-2xl text-sm leading-7 text-white/55 md:text-base">{service.short}</p>
                </div>
                <div className="service-stack-aside">
                  <p className="mono text-[10px] uppercase tracking-[.16em] text-white/35">A useful outcome</p>
                  <p className="mt-3 text-sm leading-6 text-white/65">{service.outcomes[0]}</p>
                  <Link href={`/services/${service.slug}`} className="ui-btn-text mt-7 inline-flex min-h-11 items-center gap-3 border-b border-white/20 pb-2 text-sm text-white/80">
                    Explore this service <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="service-stack-mobile mt-8 divide-y divide-white/10 border-y border-white/10">
          {services.map((service, index) => (
            <details key={service.slug} className="service-accordion-row" open={index === 0}>
              <summary>
                <span className="min-w-0">
                  <span className="block text-lg font-medium tracking-tight text-white">{service.title}</span>
                  <span className="mt-1 block text-xs leading-5 text-white/40">{service.short}</span>
                </span>
                <span className="service-accordion-icon" aria-hidden="true">+</span>
              </summary>
              <div className="pb-6 pr-10">
                <p className="text-xs uppercase tracking-[.14em] text-white/35">A useful outcome</p>
                <p className="mt-2 text-sm leading-6 text-white/65">{service.outcomes[0]}</p>
                <Link href={`/services/${service.slug}`} className="ui-btn-text mt-5 inline-flex min-h-11 items-center gap-2 text-sm text-[var(--accent)]">
                  Explore this service <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
