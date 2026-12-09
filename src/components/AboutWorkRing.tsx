"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { projects } from "@/lib/data";

const ringSlugs = [
  "farmora",
  "landlord-ledger",
  "flutter-invoice-app",
  "hempon-group-website",
  "kanyi-j-advocates-website",
  "building-devpilot-personal-productivity-app",
];

const ringProjects = ringSlugs
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter((project): project is (typeof projects)[number] => Boolean(project));

export default function AboutWorkRing() {
  const stageRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ring = ringRef.current;
    const stage = stageRef.current;
    if (!ring || !stage) return;

    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)", () => {
      const rotation = gsap.to(ring, {
        rotationY: 360,
        duration: 42,
        ease: "none",
        repeat: -1,
      });
      const pause = () => rotation.pause();
      const resume = () => rotation.play();

      stage.addEventListener("pointerenter", pause);
      stage.addEventListener("pointerleave", resume);
      stage.addEventListener("focusin", pause);
      stage.addEventListener("focusout", resume);

      return () => {
        stage.removeEventListener("pointerenter", pause);
        stage.removeEventListener("pointerleave", resume);
        stage.removeEventListener("focusin", pause);
        stage.removeEventListener("focusout", resume);
        rotation.kill();
      };
    });

    media.add("(prefers-reduced-motion: no-preference) and (hover: none), (prefers-reduced-motion: no-preference) and (pointer: coarse)", () => {
      const rotation = gsap.to(ring, {
        rotationY: 360,
        duration: 58,
        ease: "none",
        repeat: -1,
      });
      const pause = () => rotation.pause();
      const resume = () => rotation.play();

      stage.addEventListener("pointerdown", pause, { passive: true });
      window.addEventListener("pointerup", resume, { passive: true });
      window.addEventListener("pointercancel", resume, { passive: true });
      stage.addEventListener("pointerdown", pause, { passive: true });

      return () => {
        stage.removeEventListener("pointerdown", pause);
        window.removeEventListener("pointerup", resume);
        window.removeEventListener("pointercancel", resume);
        rotation.kill();
      };
    });

    media.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(ring, { rotationY: -18 });
    });

    return () => media.revert();
  }, []);

  if (!ringProjects.length) return null;

  return (
    <section className="about-work-ring-section" aria-labelledby="about-work-ring-heading">
      <div className="about-work-ring-copy">
        <p className="eyebrow">A view across the work</p>
        <h2 id="about-work-ring-heading" className="display mt-3 text-3xl font-semibold sm:text-4xl">
          Different problems.<br />Connected disciplines.
        </h2>
        <p className="mt-4 max-w-md text-sm leading-7 text-white/50">
          From business applications to digital experiences, each project brings together
          problem-solving, design and practical engineering.
        </p>
      </div>

      <div ref={stageRef} className="about-work-ring-stage" aria-hidden="true">
        <div ref={ringRef} className="about-work-ring">
          {ringProjects.map((project, index) => (
            <div
              key={project.slug}
              className="about-work-ring-card"
              style={{
                transform: `rotateY(${(360 / ringProjects.length) * index}deg) translateZ(var(--ring-depth))`,
              }}
            >
              <div className="about-work-ring-card-inner">
                <div className="about-work-ring-media">
                  <Image
                    src={project.imageUrl}
                    alt=""
                    fill
                    sizes="(max-width: 767px) 192px, 240px"
                    className="about-work-ring-image"
                  />
                </div>
                <div className="about-work-ring-caption">
                  <span>{project.title}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
