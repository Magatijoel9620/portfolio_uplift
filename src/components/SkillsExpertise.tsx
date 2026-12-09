import Image from "next/image";

const skillGroups = [
  {
    number: "01",
    title: "Frontend & Web",
    description: "Building responsive, accessible interfaces and web experiences.",
    direction: "forward",
    skills: [
      { name: "React", icon: "react.svg" },
      { name: "Next.js", icon: "nextjs.svg" },
      { name: "TypeScript", icon: "typescript.svg" },
      { name: "JavaScript", icon: "javascript.svg" },
      { name: "Tailwind CSS", icon: "tailwindcss.svg" },
      { name: "SvelteKit", icon: "sveltekit.svg" },
    ],
  },
  {
    number: "02",
    title: "Backend & Data",
    description: "Connecting applications, services and the data behind them.",
    direction: "reverse",
    skills: [
      { name: "Node.js", icon: "nodejs.svg" },
      { name: "Python", icon: "python.svg" },
      { name: "Django", icon: "django.svg" },
      { name: "REST APIs", icon: "rest-api.svg" },
      { name: "GraphQL", icon: "graphql.svg" },
      { name: "PostgreSQL", icon: "postgresql.svg" },
    ],
  },
  {
    number: "03",
    title: "Mobile & Automation",
    description: "Creating practical tools that simplify work across devices and workflows.",
    direction: "forward",
    skills: [
      { name: "Flutter", icon: "flutter.svg" },
      { name: "Google Apps Script", icon: "google-apps-script.svg" },
      { name: "AI Integration", icon: "ai-integration.svg" },
      { name: "Data Automation", icon: "data-automation.svg" },
    ],
  },
  {
    number: "04",
    title: "Tools & Design",
    description: "Working across implementation, collaboration and product experience.",
    direction: "reverse",
    skills: [
      { name: "Docker", icon: "docker.svg" },
      { name: "Git", icon: "git.svg" },
      { name: "Figma", icon: "figma.svg" },
      { name: "UI/UX", icon: "ui-ux.svg" },
    ],
  },
];

type Skill = (typeof skillGroups)[number]["skills"][number];

function SkillItems({ skills, duplicate = false }: { skills: readonly Skill[]; duplicate?: boolean }) {
  return (
    <div className="skills-marquee-group" aria-hidden={duplicate ? true : undefined}>
      {skills.map((skill) => (
        <span className="skills-marquee-item" key={skill.name}>
          <Image
            src={`/icons/skills/${skill.icon}`}
            alt=""
            aria-hidden="true"
            width={28}
            height={28}
            className={`skills-marquee-icon${skill.icon === "nextjs.svg" ? " skills-marquee-icon-nextjs" : ""}`}
            unoptimized
          />
          <span>{skill.name}</span>
        </span>
      ))}
    </div>
  );
}

export default function SkillsExpertise() {
  return (
    <section className="skills-expertise-section mt-20 md:mt-24" aria-labelledby="skills-heading">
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

      <div className="skills-marquee-list">
        {skillGroups.map((group) => (
          <section className="skills-marquee-row" key={group.number} aria-label={group.title}>
            <div className="skills-marquee-copy">
              <span className="skills-expertise-number">{group.number}</span>
              <div>
                <h3 className="skills-expertise-title">{group.title}</h3>
                <p className="skills-expertise-description">{group.description}</p>
              </div>
            </div>
            <div
              className={`skills-marquee-viewport skills-marquee-${group.direction}`}
              role="group"
              aria-label={`${group.title} technologies. Hover, touch, or focus to pause the marquee.`}
              tabIndex={0}
            >
              <div className="skills-marquee-track">
                <SkillItems skills={group.skills} />
                <SkillItems skills={group.skills} duplicate />
              </div>
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
