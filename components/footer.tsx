"use client"

import { ArrowUpRight, Check, Copy, Github, Linkedin } from "lucide-react"
import { useState } from "react"
import { Reveal } from "@/components/motion/reveal"
import { socials } from "@/lib/content"

export function Footer() {
  const [copied, setCopied] = useState(false)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(socials.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${socials.email}`
    }
  }

  return (
    <footer id="contact" className="relative isolate overflow-hidden border-t border-border pt-24 pb-10 sm:pt-32">
      <div
        aria-hidden
        className="absolute bottom-[-30%] left-1/2 -z-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgb(6_182_212/0.12),rgb(99_102_241/0.06)_40%,transparent_70%)] blur-2xl"
      />
      <div className="shell">
        <Reveal>
          <p className="mb-6 flex items-center gap-3 font-mono text-micro uppercase tracking-[0.2em] text-muted-foreground">
            <span className="text-accent">05</span>
            <span className="h-px w-8 bg-border" aria-hidden />
            Contact
          </p>
          <h2 className="max-w-[900px] text-display font-semibold text-balance">
            Have a product that needs to <span className="text-gradient">ship</span>?
          </h2>
          <p className="mt-8 max-w-[560px] text-body text-muted-foreground text-pretty">
            Open to full-time remote roles and focused contracts — especially AI-native products, data platforms and
            multi-tenant SaaS.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${socials.email}`}
            className="group inline-flex h-14 items-center gap-3 rounded-full bg-foreground pr-3 pl-6 text-small font-medium text-background transition-transform duration-300 hover:-translate-y-0.5"
          >
            {socials.email}
            <span className="grid h-8 w-8 place-items-center rounded-full bg-background text-foreground transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex h-14 items-center gap-2 rounded-full border border-border px-5 text-caption text-muted-foreground transition-colors hover:border-accent/50 hover:text-foreground"
          >
            {copied ? <Check className="h-4 w-4 text-accent" /> : <Copy className="h-4 w-4" />}
            <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
          </button>
          <a
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn (opens in a new tab)"
            className="grid h-14 w-14 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-accent/50 hover:text-foreground"
          >
            <Linkedin className="h-5 w-5" />
          </a>
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub (opens in a new tab)"
            className="grid h-14 w-14 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-accent/50 hover:text-foreground"
          >
            <Github className="h-5 w-5" />
          </a>
        </Reveal>

        <div className="mt-28 flex flex-col gap-3 border-t border-border pt-8 font-mono text-micro text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Edgar Osvaldo Pech García</p>
          <p>Next.js · Tailwind · Three.js · Geist</p>
        </div>
      </div>
    </footer>
  )
}
