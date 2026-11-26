import SectionWrapper from "./SectionWrapper";

type Item = {
  role: string;
  org: string;
  period: string;
  points: string[];
};

  const items: Item[] = [
    {
      role: "Full-Stack Software Developer — Guba Technologies",
      org: "Guba Technologies",
      period: "Sep 2026 – Present",
      points: [
        "Design, develop, and maintain robust full-stack web and mobile applications using modern JavaScript/TypeScript frameworks.",
        "Implement scalable backend REST APIs, configure database security and access controls, and optimize end-to-end user workflows.",
      ],
    },
    {
      role: "AI Intern — AGI Researcher",
      org: "iCog Labs",
      period: "Feb 2026 – Aug 2026",
      points: [
        "Contributed to research and development initiatives focused on artificial general intelligence and automated reasoning systems.",
        "Collaborated with researchers on AI-assisted mathematical theorem proving and symbolic logic modules.",
      ],
    },
    {
      role: "Web Developer — Intern & Contract",
      org: "Dart Digital Technologies",
      period: "Jun 2024 – Apr 2025",
      points: [
        "Designed and managed modern responsive websites with HTML, CSS, JavaScript, and PHP.",
        "Built dynamic UI components with real-time feedback and form validation.",
        "Partnered with developers and designers to deliver client-focused features.",
        "Gained hands-on experience with Git, Figma, and performance best practices.",
      ],
    },
    {
      role: "B.Sc. Computer Science",
      org: "Addis Ababa University",
      period: "2023 – 2026",
      points: [
        "GPA 3.72 / 4.0.",
        "Coursework: Data Structures & Algorithms, OOP (Java), Databases, Computer Architecture, Software Engineering, Web Development, Operating Systems, Networking & System Administration.",
      ],
    },
    {
      role: "Competitive Programming — A2SV Community Education",
      org: "A2SV",
      period: "2024",
      points: [
        "Focused on Python programming and mastering algorithmic problem solving.",
      ],
    },
  ];

export default function Experience() {
  return (
    <SectionWrapper id="experience">
      <h2 className="mb-12 text-3xl font-bold sm:text-4xl">
        <span className="font-mono text-accent">03.</span> Experience &amp; Education
      </h2>

      <ol className="relative border-l border-white/10">
        {items.map((it) => (
          <li key={it.role + it.org} className="mb-10 ml-6">
            <span className="absolute -left-[7px] mt-1.5 h-3 w-3 rounded-full bg-accent" />
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-semibold text-foreground">
                {it.role} <span className="text-accent-2">@ {it.org}</span>
              </h3>
              <span className="font-mono text-xs text-muted">{it.period}</span>
            </div>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted">
              {it.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </SectionWrapper>
  );
}
