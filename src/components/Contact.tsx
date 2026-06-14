"use client";

import { useState } from "react";
import { Mail } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import { GithubIcon, LinkedinIcon } from "./icons";

export default function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = data.get("name");
    const message = data.get("message");
    window.location.href = `mailto:tsionteklay18@gmail.com?subject=Portfolio contact from ${name}&body=${message}`;
    setSent(true);
  }

  return (
    <SectionWrapper id="contact" className="text-center">
      <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
        <span className="font-mono text-accent">04.</span> Get In Touch
      </h2>
      <p className="mx-auto mb-8 max-w-md text-muted">
        I&apos;m open to new opportunities and collaborations. Drop me a message!
      </p>

      <div className="mb-8 flex justify-center gap-6">
        <a
          href="mailto:tsionteklay18@gmail.com"
          aria-label="Email"
          className="text-muted hover:text-accent"
        >
          <Mail size={22} />
        </a>
        <a
          href="https://github.com/Tsion-Teklay"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="text-muted hover:text-accent"
        >
          <GithubIcon size={22} />
        </a>
        <a
          href="https://linkedin.com/in/tsion-teklay"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="text-muted hover:text-accent-2"
        >
          <LinkedinIcon size={22} />
        </a>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mx-auto flex max-w-md flex-col gap-4 rounded-2xl p-6 glass text-left"
      >
        <input
          name="name"
          required
          placeholder="Your name"
          className="rounded-lg bg-white/5 px-4 py-3 text-sm outline-none ring-1 ring-white/10 focus:ring-accent"
        />
        <input
          name="email"
          type="email"
          required
          placeholder="Your email"
          className="rounded-lg bg-white/5 px-4 py-3 text-sm outline-none ring-1 ring-white/10 focus:ring-accent"
        />
        <textarea
          name="message"
          required
          rows={4}
          placeholder="Your message"
          className="rounded-lg bg-white/5 px-4 py-3 text-sm outline-none ring-1 ring-white/10 focus:ring-accent"
        />
        <button
          type="submit"
          className="rounded-lg bg-accent px-6 py-3 font-medium text-background transition-transform hover:scale-105"
        >
          {sent ? "Thanks! Opening your mail app…" : "Send Message"}
        </button>
      </form>

      <p className="mt-16 font-mono text-xs text-muted">
        Built with Next.js, Tailwind &amp; Framer Motion · Addis Ababa, Ethiopia
      </p>
    </SectionWrapper>
  );
}
