"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const skillGroups = [
  {
    number: "01",
    title: "Frontend & Web",
    description: "Building responsive, accessible interfaces and web experiences.",
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "SvelteKit"],
  },
  {
    number: "02",
    title: "Backend & Data",
    description: "Connecting applications, services and the data behind them.",
    skills: ["Node.js", "Python", "Django", "REST APIs", "GraphQL", "PostgreSQL"],
  },
  {
    number: "03",
    title: "Mobile & Automation",
    description: "Creating practical tools that simplify work across devices and workflows.",
    skills: ["Flutter", "Google Apps Script", "AI Integration", "Data Automation"],
  },
  {
    number: "04",
    title: "Tools & Design",
    description: "Working across implementation, collaboration and product experience.",
    skills: ["Docker", "Git", "Figma", "UI/UX"],
  },
];

export default function SkillsExpertise() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const cards = section.querySelectorAll<HTMLElement>(".skills-expertise-card");
      gsap.fromTo(
        cards,
        { autoAlpha: 0, y: 28 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            once: true,
          },
        },
      );
    });

    return () => media.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="skills-expertise-section mt-20 md:mt-24"
      aria-labelledby="skills-heading"
    >
      <div className="skills-expertise-heading mb-8 max-w-2xl">
        <p className="eyebrow">Tools I work with</p>
        <h2 id="skills-heading" className="display mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          Skills &amp; expertise<span className="accent">.</span>
        </h2>
        <p className="mt-3 text-sm leading-6 text-white/55">
          Technologies are tools, not the destination. I keep learning and choose the stack
          that best fits the product, its users and its operating needs.
        </p>
      </div>

      <div className="skills-expertise-grid">
        {skillGroups.map((group) => (
          <article key={group.number} className="skills-expertise-card">
            <div className="skills-expertise-card-top">
              <span className="skills-expertise-number">{group.number}</span>
              <span aria-hidden="true" className="skills-expertise-mark" />
            </div>
            <h3 className="skills-expertise-title">{group.title}</h3>
            <p className="skills-expertise-description">{group.description}</p>
            <div className="skills-expertise-tags" aria-label={`${group.title} technologies`}>
              {group.skills.map((skill) => (
                <span key={skill} className="skills-expertise-tag">{skill}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
