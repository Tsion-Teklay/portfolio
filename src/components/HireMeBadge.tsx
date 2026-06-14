"use client";

import { motion } from "framer-motion";

export default function HireMeBadge() {
  return (
    <a href="#contact" className="group relative block h-36 w-36">
      <motion.svg
        viewBox="0 0 200 200"
        className="h-full w-full"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 14, ease: "linear" }}
      >
        <defs>
          <path
            id="circlePath"
            d="M 100, 100 m -75, 0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0"
          />
        </defs>
        <text className="fill-muted font-mono text-[15px] uppercase tracking-[0.25em]">
          <textPath href="#circlePath" startOffset="0%">
            Full-Stack Developer • AI Researcher •
          </textPath>
        </text>
      </motion.svg>

      <span className="absolute inset-0 m-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent text-sm font-semibold text-background transition-transform group-hover:scale-110">
        Hire&nbsp;Me
      </span>
    </a>
  );
}
