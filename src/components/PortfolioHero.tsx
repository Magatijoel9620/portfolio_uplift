"use client";

import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "motion/react";
import { useRef } from "react";

export default function PortfolioHero() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 110, damping: 22 });
  const sy = useSpring(py, { stiffness: 110, damping: 22 });
  const rotateY = useTransform(sx, [-1, 1], [-6, 6]);
  const rotateX = useTransform(sy, [-1, 1], [4, -4]);

  const move = (event: React.PointerEvent<HTMLElement>) => {
    if (reduceMotion || event.pointerType === "touch") return;
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds) return;
    px.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 2);
    py.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 2);
  };

  const reset = () => {
    px.set(0);
    py.set(0);
  };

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
            <p className="eyebrow">HEMPON GROUP · Digital products & systems</p>
            <h1 className="display mt-6 max-w-4xl text-[clamp(3.25rem,8.5vw,8.2rem)] font-semibold leading-[.86]">
              MAKE DIGITAL
              <br />
              <span className="text-white/72">WORK HARDER</span>
              <br />
              <span className="text-white/24">FOR BUSINESS.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-white/60 md:text-lg">
              We turn real business needs into useful digital products. From
              websites and mobile apps to custom systems, automation and AI
              integrations, we build practical technology that solves problems,
              streamlines work and helps businesses move forward.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#work"
                className="ui-btn-primary group inline-flex items-center gap-3 rounded-full bg-[#f1f2ed] px-5 py-3 text-sm font-medium text-[#111]"
              >
                Explore our work
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                >
                  ↗
                </span>
              </a>
              <a
                href="/contact"
                className="ui-btn-secondary inline-flex items-center gap-3 rounded-full border border-white/15 px-5 py-3 text-sm text-white/80"
              >
                Start a project ↗
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-xs text-white/40">
              <span>
                <i
                  aria-hidden="true"
                  className="status-ripple mr-2 inline-block h-1.5 w-1.5 rounded-full bg-emerald-400"
                />
                Open to selected projects
              </span>
              <span>Built in Kenya · Working everywhere</span>
            </div>
          </motion.div>

          <div className="hempon-hero-visual-wrap relative mx-auto flex w-full max-w-[560px] items-center justify-center [perspective:1400px]">
            <motion.div
              style={reduceMotion ? undefined : { rotateX, rotateY }}
              className="hempon-hero-visual relative aspect-square w-full max-w-[500px] [transform-style:preserve-3d]"
            >
              <div aria-hidden="true" className="hempon-hero-aura" />
              <div
                aria-hidden="true"
                className="hempon-hero-orbit hempon-hero-orbit-outer"
              >
                <span />
              </div>
              <div
                aria-hidden="true"
                className="hempon-hero-orbit hempon-hero-orbit-inner"
              >
                <span />
              </div>
              <div
                className="hempon-hero-core absolute inset-[16%] grid place-items-center rounded-full border border-white/10 bg-[#0b0d0d]/80 shadow-[0_30px_100px_rgba(0,0,0,.55)] backdrop-blur-sm"
                style={{ transform: "translateZ(24px)" }}
              >
                <div className="hempon-hero-logo-halo absolute inset-[8%] rounded-full" />
                <Image
                  src="/logo/logo_round.png"
                  alt="Hempon Group HG monogram"
                  width={4096}
                  height={4096}
                  priority
                  sizes="(max-width: 640px) 62vw, (max-width: 1024px) 42vw, 360px"
                  className="hempon-hero-logo relative z-10 h-[72%] w-[72%] object-contain"
                />
              </div>
              <div className="hempon-hero-label hempon-hero-label-top">
                <span className="hempon-hero-label-dot" /> DIGITAL PRODUCTS &
                SYSTEMS <span className="hempon-hero-label-line" />
              </div>
              <div className="hempon-hero-label hempon-hero-label-bottom">
                <span className="hempon-hero-label-line" /> BUILT FOR REAL
                BUSINESS <span className="hempon-hero-label-dot" />
              </div>
              <div className="hempon-hero-coordinate hempon-hero-coordinate-left">
                HG <span> - </span> DIGITAL
              </div>
              <div className="hempon-hero-coordinate hempon-hero-coordinate-right">
                KENYA · WORKING EVERYWHERE
              </div>
              <div
                aria-hidden="true"
                className="hempon-hero-spark hempon-hero-spark-one"
              />
              <div
                aria-hidden="true"
                className="hempon-hero-spark hempon-hero-spark-two"
              />
            </motion.div>
          </div>
        </div>
        <div className="flex items-center gap-3 pb-2 text-[10px] uppercase tracking-[.28em] text-white/30">
          <span className="h-px w-10 bg-white/15" />
          See what we build
        </div>
      </div>
    </section>
  );
}
