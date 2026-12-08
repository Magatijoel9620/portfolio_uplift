const skillGroups = [
  {
    number: "01",
    title: "Frontend & Web",
    description: "Building responsive, accessible interfaces and web experiences.",
    direction: "forward",
    skills: [
      { name: "React", mark: "⚛", tone: "react" },
      { name: "Next.js", mark: "N", tone: "next" },
      { name: "TypeScript", mark: "TS", tone: "typescript" },
      { name: "JavaScript", mark: "JS", tone: "javascript" },
      { name: "Tailwind CSS", mark: "≋", tone: "tailwind" },
      { name: "SvelteKit", mark: "S", tone: "svelte" },
    ],
  },
  {
    number: "02",
    title: "Backend & Data",
    description: "Connecting applications, services and the data behind them.",
    direction: "reverse",
    skills: [
      { name: "Node.js", mark: "JS", tone: "node" },
      { name: "Python", mark: "Py", tone: "python" },
      { name: "Django", mark: "Dj", tone: "django" },
      { name: "REST APIs", mark: "API", tone: "api" },
      { name: "GraphQL", mark: "◇", tone: "graphql" },
      { name: "PostgreSQL", mark: "PG", tone: "postgres" },
    ],
  },
  {
    number: "03",
    title: "Mobile & Automation",
    description: "Creating practical tools that simplify work across devices and workflows.",
    direction: "forward",
    skills: [
      { name: "Flutter", mark: "F", tone: "flutter" },
      { name: "Google Apps Script", mark: "G", tone: "google" },
      { name: "AI Integration", mark: "AI", tone: "ai" },
      { name: "Data Automation", mark: "↗", tone: "automation" },
    ],
  },
  {
    number: "04",
    title: "Tools & Design",
    description: "Working across implementation, collaboration and product experience.",
    direction: "reverse",
    skills: [
      { name: "Docker", mark: "▰", tone: "docker" },
      { name: "Git", mark: "⌘", tone: "git" },
      { name: "Figma", mark: "◉", tone: "figma" },
      { name: "UI/UX", mark: "✳", tone: "design" },
    ],
  },
];

type Skill = (typeof skillGroups)[number]["skills"][number];

function SkillItems({ skills }: { skills: readonly Skill[] }) {
  return (
    <div className="skills-marquee-group">
      {skills.map((skill) => (
        <span className="skills-marquee-item" key={skill.name}>
          <span className={`skills-marquee-icon skills-marquee-icon-${skill.tone}`} aria-hidden="true">
            {skill.mark}
          </span>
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
              aria-label={`${group.title} technologies. Focus this area to pause its movement.`}
              tabIndex={0}
            >
              <div className="skills-marquee-track">
                <SkillItems skills={group.skills} />
                <div className="skills-marquee-group" aria-hidden="true">
                  {group.skills.map((skill) => (
                    <span className="skills-marquee-item" key={skill.name}>
                      <span className={`skills-marquee-icon skills-marquee-icon-${skill.tone}`}>
                        {skill.mark}
                      </span>
                      <span>{skill.name}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
