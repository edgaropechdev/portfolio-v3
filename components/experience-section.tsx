"use client"

import { motion, useScroll, useSpring } from "motion/react"
import { useRef } from "react"
import { Reveal } from "@/components/motion/reveal"
import { SectionHeading } from "@/components/section-heading"
import { experience } from "@/lib/content"

export function ExperienceSection() {
  const listRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "end 60%"] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })

  return (
    <section id="experience" className="border-t border-border py-24 sm:py-32">
      <div className="shell">
        <SectionHeading
          index="03"
          label="Experience"
          title="Startups, enterprise and the work in between."
          description="Insurtech, CPG analytics for Coca-Cola's bottler, AI SaaS, and now the web platform of a real-estate group."
        />

        <ol ref={listRef} className="relative ml-1 md:ml-0">
          <span aria-hidden className="absolute top-2 bottom-2 left-0 w-px bg-border md:left-[calc(25%+0.5px)]" />
          <motion.span
            aria-hidden
            style={{ scaleY: progress }}
            className="absolute top-2 bottom-2 left-0 w-px origin-top bg-gradient-to-b from-accent via-accent to-indigo md:left-[calc(25%+0.5px)]"
          />

          {experience.map((job) => (
            <Reveal
              as="li"
              key={`${job.company}-${job.role}`}
              className="relative grid gap-4 pb-16 pl-8 last:pb-0 md:grid-cols-4 md:gap-12 md:pl-0"
            >
              <span
                aria-hidden
                className="absolute top-2 left-[-4px] h-[9px] w-[9px] rounded-full border border-accent bg-background md:left-[calc(25%-4px)]"
              />
              <div className="md:pr-10 md:text-right">
                <p className="font-mono text-caption text-accent">{job.period}</p>
                <p className="mt-1 font-mono text-micro uppercase tracking-[0.14em] text-subtle">{job.location}</p>
              </div>
              <div className="md:col-span-3">
                <h3 className="text-h3 font-semibold tracking-tight">{job.role}</h3>
                <p className="mt-1 text-small text-muted-foreground">{job.company}</p>
                <ul className="mt-6 max-w-[72ch] space-y-2.5">
                  {job.highlights.map((item) => (
                    <li key={item} className="flex gap-3 text-caption text-muted-foreground text-pretty">
                      <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-subtle" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 font-mono text-micro text-subtle">{job.stack.join(" · ")}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
