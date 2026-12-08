"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

export default function AboutHero() {
  const heroRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        const intro = hero.querySelectorAll<HTMLElement>("[data-about-hero-intro]");
        const portrait = hero.querySelector<HTMLElement>("[data-about-hero-portrait]");
        gsap.fromTo(
          intro,
          { autoAlpha: 0, y: 22 },
          { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power3.out", delay: 0.08 },
        );
        if (portrait) {
          gsap.fromTo(
            portrait,
            { autoAlpha: 0, y: 18, scale: 0.975 },
            { autoAlpha: 1, y: 0, scale: 1, duration: 1, ease: "power3.out", delay: 0.22 },
          );
        }
      }, hero);
      return () => context.revert();
    });

    return () => media.revert();
  }, []);

  return (
    <header ref={heroRef} className="about-hero" aria-labelledby="about-hero-title">
      <div className="about-hero-topline" data-about-hero-intro>
        <span className="about-hero-index">ABOUT / 01</span>
        <span className="about-hero-location"><span aria-hidden="true" /> Mombasa, Kenya</span>
      </div>

      <div className="about-hero-grid">
        <div className="about-hero-copy">
          <p className="eyebrow" data-about-hero-intro>The person behind the work</p>
          <h1 id="about-hero-title" className="about-hero-title display" data-about-hero-intro>
            Magati Joel<span className="accent">.</span>
          </h1>
          <p className="about-hero-role" data-about-hero-intro>
            Full-Stack Developer <span aria-hidden="true">&amp;</span> IT Solutions Specialist
          </p>
          <div className="about-hero-description" data-about-hero-intro>
            <p>
              I’m a developer and IT professional based in Mombasa, Kenya. Through my work with
              Hempon Group, I design and build websites, business systems, mobile applications,
              automation tools and AI-enabled experiences — with a focus on solving practical
              problems and making technology easier to use.
            </p>
            <p>
              My work sits at the intersection of software development and hands-on IT. I enjoy
              understanding how an organisation works, identifying where technology can help,
              and carrying an idea from an initial problem through to a working product.
            </p>
          </div>
          <div className="about-hero-actions" data-about-hero-intro>
            <Link
              href="/contact"
              className="ui-btn-primary ui-btn-jelly inline-flex min-h-11 items-center justify-center rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[#08090a]"
            >
              Let’s work together <span aria-hidden="true" className="ml-2">↗</span>
            </Link>
            <a
              href="mailto:magatijoel@gmail.com"
              className="ui-btn-secondary ui-btn-neon inline-flex min-h-11 items-center justify-center rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white/85"
            >
              Email me
            </a>
            <a
              href="https://github.com/Magatijoel9620"
              target="_blank"
              rel="noreferrer"
              className="ui-btn-secondary inline-flex min-h-11 items-center justify-center rounded-full border border-white/10 px-4 py-2.5 text-sm text-white/65"
            >
              GitHub ↗
            </a>
            <a
              href="https://www.linkedin.com/in/joel-magati-973972422/"
              target="_blank"
              rel="noreferrer"
              className="ui-btn-secondary inline-flex min-h-11 items-center justify-center rounded-full border border-white/10 px-4 py-2.5 text-sm text-white/65"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        <div className="about-hero-visual" data-about-hero-portrait>
          <div className="about-hero-portrait-frame">
            <Image
              src="/profile.png"
              alt="Portrait of Magati Joel"
              fill
              priority
              sizes="(max-width: 767px) 72vw, (max-width: 1023px) 38vw, 420px"
              className="about-hero-portrait-image"
            />
            <span className="about-hero-portrait-index" aria-hidden="true">MJ / 01</span>
          </div>
          <div className="about-hero-caption">
            <span className="about-hero-caption-line" aria-hidden="true" />
            <div>
              <span className="about-hero-caption-label">Working across</span>
              <span className="about-hero-caption-value">Software · Systems · IT</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
