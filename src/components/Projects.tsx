import { ExternalLink } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import { GithubIcon } from "./icons";

type Project = {
  name: string;
  description: string;
  tech: string[];
  github?: string;
  demo?: string;
};

const projects: Project[] = [
  {
    name: "School Recommendation System",
    description:
      "AI-powered, full-stack web & mobile platform that helps parents discover schools matching their profile and preferences, powered by a personalized recommendation engine.",
    tech: ["Node.js", "Express.js", "Prisma", "MySQL", "Flutter"],
    github: "https://github.com/Tsion-Teklay/School-Recommendation-System",
  },
  {
    name: "Deepfake Detection System",
    description:
      "CNN-based tool that classifies real vs. fake videos using frame and face analysis, with full data preprocessing, training, and evaluation pipelines.",
    tech: ["Python", "CNN", "Computer Vision"],
    github: "https://github.com/Tsion-Teklay/deepfake-detection",
  },
  {
    name: "MHRP — Health Campaign Platform",
    description:
      "Team project promoting rabies-prevention awareness and public-health practices. Led the frontend UI and built backend features like contact forms and content pages.",
    tech: ["HTML", "CSS", "JavaScript", "PHP"],
    github: "https://github.com/Tsion-Teklay/mhrp",
  },
];

export default function Projects() {
  return (
    <SectionWrapper id="projects">
      <h2 className="mb-12 text-3xl font-bold sm:text-4xl">
        <span className="font-mono text-accent">02.</span> Projects
      </h2>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <div
            key={p.name}
            className="flex flex-col rounded-2xl p-6 glass transition-transform hover:-translate-y-1"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-foreground">{p.name}</h3>
              <div className="flex gap-3">
                {p.github && (
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${p.name} GitHub`}
                    className="text-muted hover:text-accent"
                  >
                    <GithubIcon size={18} />
                  </a>
                )}
                {p.demo && (
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${p.name} live demo`}
                    className="text-muted hover:text-accent-2"
                  >
                    <ExternalLink size={18} />
                  </a>
                )}
              </div>
            </div>

            <p className="flex-1 text-sm leading-relaxed text-muted">
              {p.description}
            </p>

            <ul className="mt-4 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-accent/30 px-3 py-1 font-mono text-xs text-accent"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
