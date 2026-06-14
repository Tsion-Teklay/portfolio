import SectionWrapper from "./SectionWrapper";

const skills = {
  Languages: ["Python", "Java", "C++", "C#", "JavaScript", "PHP"],
  Frameworks: ["React", "Next.js", "Node.js", "Express.js", "Bootstrap"],
  Tools: ["MySQL", "MongoDB", "Prisma", "Git", "Figma", "PlantUML"],
};

export default function About() {
  return (
    <SectionWrapper id="about">
      <h2 className="mb-12 text-3xl font-bold sm:text-4xl">
        <span className="font-mono text-accent">01.</span> About Me
      </h2>

      <div className="grid gap-10 md:grid-cols-3">
        <div className="md:col-span-2">
          <p className="leading-relaxed text-muted">
            I&apos;m a Computer Science student at Addis Ababa University
            (GPA 3.72) and a full-stack developer who enjoys building responsive
            web &amp; mobile applications end-to-end. I&apos;m currently an AI
            Intern / AGI Researcher at iCog Labs, exploring the intersection of
            software engineering and artificial general intelligence. I love
            turning ideas into clean, intuitive products.
          </p>

          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {Object.entries(skills).map(([group, items]) => (
              <div key={group}>
                <h3 className="mb-3 font-mono text-sm font-semibold text-accent-2">
                  {group}
                </h3>
                <ul className="space-y-1 text-sm text-muted">
                  {items.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="rounded-2xl p-6 glass">
            <p className="font-mono text-3xl font-bold text-accent">3.72</p>
            <p className="mt-1 text-sm text-muted">GPA · CS @ AAU</p>
          </div>
          <div className="rounded-2xl p-6 glass">
            <p className="font-mono text-3xl font-bold text-accent-2">10+</p>
            <p className="mt-1 text-sm text-muted">Technologies &amp; tools</p>
          </div>
          <div className="rounded-2xl p-6 glass">
            <p className="font-mono text-3xl font-bold text-accent">2+ yrs</p>
            <p className="mt-1 text-sm text-muted">Building real-world apps</p>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
