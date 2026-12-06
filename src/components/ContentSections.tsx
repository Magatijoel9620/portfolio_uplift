"use client";

import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";

const capabilities = [
  { label: "Product interfaces", slug: "digital-product-design", note: "Clear flows, useful interactions and considered product experiences.", span: "md:col-span-2" },
  { label: "Business systems", slug: "custom-software", note: "Purpose-built tools for the work behind a business.", span: "" },
  { label: "Mobile applications", slug: "mobile-app-development", note: "Cross-platform products designed around real workflows.", span: "" },
  { label: "Automation & workflows", slug: "business-automation", note: "Reduce repetitive work and connect the steps between systems.", span: "md:col-span-2" },
  { label: "AI-powered experiences", slug: "ai-solutions", note: "Practical AI integrations shaped around a clear use case.", span: "" },
  { label: "Responsive websites", slug: "website-development", note: "Fast, accessible websites that make the next step clear.", span: "" },
];

const stack = ["Flutter", "Dart", "Next.js", "TypeScript", "Supabase", "PostgreSQL", "Riverpod", "Tailwind CSS"];

export function Capabilities() {
  const reduceMotion = useReducedMotion();
  return (
    <section id="capabilities" className="border-y border-white/10">
      <div className="container py-24 md:py-32">
        <div className="grid gap-8 border-b border-white/10 pb-10 md:grid-cols-[.8fr_1.2fr] md:items-end">
          <div>
            <p className="eyebrow">Capabilities</p>
            <h2 className="display mt-4 text-4xl font-semibold leading-[.95] md:text-6xl">From interface<br />to infrastructure.</h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-white/48 md:justify-self-end md:text-lg">
            My work spans product interfaces, backend systems, data workflows and cross-platform applications. The common thread is turning a real operational need into something people can actually use.
          </p>
        </div>
        <div className="magic-bento-grid mt-8">
          {capabilities.map((item, index) => (
            <motion.div
              key={item.slug}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8%" }}
              transition={{ duration: 0.45, delay: index * 0.045 }}
              whileHover={reduceMotion ? undefined : { y: -4 }}
              className={item.span}
            >
              <Link href={`/services/${item.slug}`} className="magic-bento-card group">
                <div className="flex items-center justify-between">
                  <span className="mono text-[10px] tracking-[.2em] text-white/35">Explore service</span>
                  <span aria-hidden="true" className="magic-bento-arrow">↗</span>
                </div>
                <div className="mt-10">
                  <h3 className="text-xl font-medium tracking-tight sm:text-2xl">{item.label}</h3>
                  <p className="mt-2 max-w-md text-sm leading-6 text-white/42">{item.note}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
        <div className="mt-9 flex flex-wrap gap-2" aria-label="Technology experience">
          {stack.map((item) => <span key={item} className="rounded-full border border-white/10 px-3 py-2 text-[10px] uppercase tracking-[.12em] text-white/38">{item}</span>)}
        </div>
      </div>
    </section>
  );
}

export function About() {
  return <section id="about" className="container py-24 md:py-36"><div className="grid gap-12 lg:grid-cols-[1fr_.85fr]"><div><p className="eyebrow">The approach</p><h2 className="display mt-4 max-w-4xl text-5xl font-semibold leading-[.9] md:text-7xl">Good software should make the next decision easier.</h2></div><div className="space-y-6 text-base leading-7 text-white/48"><p>I&apos;m Magati Joel, a full-stack developer and IT solutions builder based in Kenya. I care about useful outcomes, clear interfaces and systems that hold up beyond the demo.</p><p>That means thinking across the whole product: what people need, how data moves, how the interface behaves, and how the system stays maintainable when the real work begins.</p><div className="pt-4"><a href="https://hempongroup.co.ke/" target="_blank" rel="noreferrer" className="ui-btn-text inline-flex items-center gap-3 border-b border-transparent pb-2 text-sm text-white">Explore Hempon Group ↗</a></div></div></div></section>;
}

export function Contact() {
  return <section id="contact" className="container pb-24 md:pb-36"><div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#101213] p-7 sm:p-10 md:p-16"><div aria-hidden="true" className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-[#d7ff65]/10"/><div className="relative max-w-4xl"><p className="eyebrow">Start something useful</p><h2 className="display mt-4 text-5xl font-semibold leading-[.88] md:text-8xl">Have a problem worth building around?</h2><p className="mt-7 max-w-xl text-base leading-7 text-white/45">Share the challenge, the people it affects and what a useful outcome would look like. We can work out the right next step together.</p><div className="mt-9 flex flex-wrap gap-3"><Link href="/contact" className="ui-btn-primary rounded-full bg-[#d7ff65] px-6 py-3 text-sm font-semibold text-[#08090a]">Tell us about your project ↗</Link><a href="mailto:hempongroup@gmail.com?subject=Project%20enquiry%20%E2%80%94%20Hempon.dev" className="ui-btn-secondary rounded-full border border-white/15 px-6 py-3 text-sm text-white/75">Email the team ↗</a><a href="mailto:magatijoel@gmail.com" className="ui-btn-secondary rounded-full border border-white/15 px-6 py-3 text-sm text-white/75">Contact the founder ↗</a></div></div></div></section>;
}
