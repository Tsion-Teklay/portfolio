"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import HireMeBadge from "./HireMeBadge";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center gap-12 px-6 pt-24 md:flex-row md:gap-16"
    >
      {/* left: portrait */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="relative w-full max-w-sm"
      >
        <div className="relative aspect-square w-full overflow-hidden rounded-3xl glass">
          <Image
            src="/profile.jpg"
            alt="Tsion Teklay"
            fill
            priority
            className="object-cover"
          />
        </div>
      </motion.div>

      {/* right: copy */}
      <div className="flex-1 text-center md:text-left">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-4 font-mono text-sm text-accent"
        >
          Hi, I&apos;m Tsion Teklay
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl font-black leading-[1.05] tracking-tight sm:text-6xl"
        >
          Turning Ideas Into Reality With{" "}
          <span className="text-accent">Code</span> &amp;{" "}
          <span className="text-accent-2">AI</span>.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mx-auto mt-6 max-w-xl text-muted md:mx-0"
        >
          Full-stack developer and AI &amp; AGI researcher, building responsive
          web &amp; mobile apps and exploring intelligent systems. A Computer Science
          Graduate from Addis Ababa University and AI Intern at iCog Labs.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4 md:justify-start"
        >
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 font-medium text-background transition-transform hover:scale-105"
          >
            Resume <ArrowUpRight size={18} />
          </a>
          <a
            href="#contact"
            className="font-medium text-foreground underline-offset-4 hover:text-accent hover:underline"
          >
            Contact
          </a>
        </motion.div>
      </div>

      {/* rotating badge (desktop) */}
      <div className="pointer-events-none absolute bottom-8 left-6 hidden lg:block">
        <div className="pointer-events-auto">
          <HireMeBadge />
        </div>
      </div>
    </section>
  );
}
