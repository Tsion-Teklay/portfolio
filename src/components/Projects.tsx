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
    name: "ATS Lite",
    description:
      "Multi-tenant applicant tracking system for small teams: organizations post jobs, get a public career page, collect résumés, and move candidates through a Kanban pipeline. Strict per-org data isolation, JWT auth with role-based access, and MongoDB aggregation pipelines behind every dashboard metric — tested, Dockerised, and CI-checked.",
    tech: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "Docker"],
    github: "https://github.com/Tsion-Teklay/ats-lite",
    demo: "https://ats-lite-client.vercel.app",
  },
  {
    name: "Medhanet-AI",
    description:
      "Pharmacy platform that helps patients find medicine that is actually in stock nearby. Pharmacy portal with inventory CRUD, prescription requests, reservations and analytics, plus geolocation-based availability search and admin verification of pharmacies.",
    tech: ["React", "TypeScript", "Node.js", "Express", "Prisma", "MySQL"],
    github: "https://github.com/Tsion-Teklay/medhanet-ai",
  },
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
      "CNN-based tool that classifies real vs. fake videos using hybrid frame and face analysis, with full preprocessing, augmentation, fine-tuning and evaluation pipelines (accuracy, precision/recall, confusion matrix plots).",
    tech: ["Python", "PyTorch", "CNN", "Computer Vision"],
    github: "https://github.com/Tsion-Teklay/deepfake-detection",
  },
  {
    name: "Architect Portfolio",
    description:
      "Editorial one-page site for an architecture studio — selected works, services and recognition sections — built from mockup to deployment with a focus on typography, motion and responsive layout.",
    tech: ["React", "Vite", "Tailwind CSS"],
    github: "https://github.com/Tsion-Teklay/architect-portfolio",
    demo: "https://architect-portfolio-gules.vercel.app",
  },
  {
    name: "AI gRPC Inference Microservice",
    description:
      "Inference service exposing all four gRPC modes (unary sentiment, server-streamed generation, client-streamed summarization, bidirectional chat) across three backend containers behind an Nginx HTTP/2 load balancer.",
    tech: ["Python", "gRPC", "Protobuf", "Docker Compose", "Nginx"],
    github: "https://github.com/Tsion-Teklay/ai-grpc-inference",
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
