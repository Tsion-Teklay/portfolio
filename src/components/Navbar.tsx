"use client";

import { useState } from "react";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";

const links = [
  { href: "#hero", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

const socials = [
  { href: "https://github.com/Tsion-Teklay", label: "GitHub", Icon: GithubIcon },
  { href: "https://linkedin.com/in/tsion-teklay", label: "LinkedIn", Icon: LinkedinIcon },
  { href: "mailto:tsionteklay18@gmail.com", label: "Email", Icon: Mail },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 glass">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* left: nav links (desktop) */}
        <ul className="hidden gap-7 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm text-muted transition-colors hover:text-foreground"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* center: monogram */}
        <a
          href="#hero"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-accent font-mono text-sm font-bold text-accent"
        >
          TT
        </a>

        {/* right: socials (desktop) */}
        <ul className="hidden items-center gap-5 md:flex">
          {socials.map(({ href, label, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-muted transition-colors hover:text-accent"
              >
                <Icon size={20} />
              </a>
            </li>
          ))}
        </ul>

        {/* mobile toggle */}
        <button
          className="text-foreground md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? "✕" : "☰"}
        </button>
      </nav>

      {open && (
        <div className="flex flex-col gap-4 px-6 pb-5 md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-sm text-muted hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
          <div className="flex gap-5 pt-2">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-muted hover:text-accent"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
