"use client";

const disciplines = [
  "Digital products",
  "Business systems",
  "Mobile applications",
  "Web experiences",
  "Workflow automation",
  "AI integrations",
];

export default function DisciplineMarquee() {
  return (
    <section aria-label="Hempon areas of work" className="overflow-hidden border-b border-white/10 bg-white/[.018] py-5">
      <div className="container mb-3 flex items-center justify-between">
        <p className="eyebrow !text-[9px]">What we build</p>
        <p className="mono text-[9px] uppercase tracking-[.16em] text-white/25">Across the product lifecycle</p>
      </div>
      <div className="marquee-mask">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div key={copy} aria-hidden={copy === 1} className="marquee-group">
              {disciplines.map((item) => (
                <span key={item} className="marquee-item">
                  <i aria-hidden="true" />{item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
