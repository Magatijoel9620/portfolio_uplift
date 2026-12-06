"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "motion/react";
import { useRef } from "react";

export default function PortfolioHero() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 110, damping: 22 });
  const sy = useSpring(py, { stiffness: 110, damping: 22 });
  const rotateY = useTransform(sx, [-1, 1], [-7, 7]);
  const rotateX = useTransform(sy, [-1, 1], [5, -5]);

  const move = (event: React.PointerEvent<HTMLElement>) => {
    if (reduceMotion || event.pointerType === "touch") return;
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds) return;
    px.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 2);
    py.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 2);
  };

  const reset = () => { px.set(0); py.set(0); };

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={move}
      onPointerLeave={reset}
      className="relative min-h-[calc(100svh-5.5rem)] overflow-hidden border-b border-white/10 hero-grid"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_74%_43%,rgba(215,255,101,.09),transparent_25%),radial-gradient(circle_at_12%_80%,rgba(255,255,255,.05),transparent_25%)]" />
      <div className="container relative z-10 flex min-h-[calc(100svh-5.5rem)] flex-col py-5 md:py-7">
        <div className="grid flex-1 items-center gap-10 py-12 lg:grid-cols-[1.08fr_.92fr] lg:py-10">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="eyebrow">HEMPON GROUP · Founder-led digital studio</p>
            <h1 className="display mt-6 max-w-4xl text-[clamp(3.25rem,8.5vw,8.2rem)] font-semibold leading-[.86]">
              BUILDING<br />
              <span className="text-white/72">USEFUL</span><br />
              <span className="text-white/24">DIGITAL WORK.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-white/60 md:text-lg">
              I&apos;m Magati Joel, founder of Hempon Group. I lead the work behind our digital portfolio — from websites and business systems to mobile products, automation and AI integrations — turning practical ideas into useful technology.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#work" className="ui-btn-primary group inline-flex items-center gap-3 rounded-full bg-[#f1f2ed] px-5 py-3 text-sm font-medium text-[#111]">
                Explore Hempon&apos;s work
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">↗</span>
              </a>
              <a href="/contact" className="ui-btn-secondary inline-flex items-center gap-3 rounded-full border border-white/15 px-5 py-3 text-sm text-white/80">
                Work with us ↗
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-xs text-white/40">
              <span><i aria-hidden="true" className="status-ripple mr-2 inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />Open to selected projects</span>
              <span>Founded and led from Kenya</span>
            </div>
          </motion.div>

          <div className="relative mx-auto flex w-full max-w-[560px] items-center justify-center [perspective:1400px]">
            <motion.div
              style={reduceMotion ? undefined : { rotateX, rotateY }}
              className="relative aspect-[.92] w-full max-w-[440px] [transform-style:preserve-3d]"
            >
              <div className="absolute inset-[7%_8%] overflow-hidden rounded-[2.3rem] border border-white/12 bg-[#111315] shadow-2xl shadow-black/50" style={{ transform: "translateZ(20px)" }}>
                <Image src="/profile.png" alt="Magati Joel, founder of Hempon Group" fill priority sizes="(max-width:1024px) 88vw, 46vw" className="object-cover object-top grayscale-[.18]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-white/5" />
                <div className="absolute inset-x-5 bottom-5 flex items-end justify-between">
                  <div>
                    <p className="mono text-[9px] uppercase tracking-[.25em] text-white/45">Magati Joel</p>
                    <p className="mt-1 text-sm font-medium">Founder · Hempon Group</p>
                  </div>
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-black/30 text-xs">HG</span>
                </div>
              </div>
              <div aria-hidden="true" className="pointer-events-none absolute -right-1 top-[12%] hidden rounded-full border border-[#d7ff65]/20 bg-[#08090a]/80 px-4 py-2 font-mono text-[9px] uppercase tracking-[.18em] text-[#d7ff65]/75 backdrop-blur md:block">Ideas → Useful systems</div>
            </motion.div>
          </div>
        </div>
        <div className="flex items-center gap-3 pb-2 text-[10px] uppercase tracking-[.28em] text-white/30">
          <span className="h-px w-10 bg-white/15" />Explore the Hempon portfolio
        </div>
      </div>
    </section>
  );
}
