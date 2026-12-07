"use client"

import { motion, useInView, useReducedMotion } from "motion/react"
import { useRef } from "react"
import { Reveal } from "@/components/motion/reveal"
import { Spotlight } from "@/components/motion/spotlight"
import { SectionHeading } from "@/components/section-heading"
import { capabilities, principles } from "@/lib/content"

function PrinciplesTerminal() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" })
  const reduce = useReducedMotion()
  const show = inView || reduce

  return (
    <div ref={ref} className="overflow-hidden rounded-[20px] border border-border bg-[#0c0c0e]">
      <div className="flex h-10 items-center justify-between border-b border-border px-4">
        <div className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
        </div>
        <span className="font-mono text-micro text-subtle">~/edgar — zsh</span>
        <span className="w-10" aria-hidden />
      </div>
      <div className="space-y-4 p-5 font-mono text-caption sm:p-6">
        <p>
          <span className="text-accent">❯</span> <span className="text-foreground">cat how-i-build.md</span>
        </p>
        <ol className="space-y-3">
          {principles.map(([key, text], i) => (
            <motion.li
              key={key}
              initial={reduce ? false : { opacity: 0, x: -6 }}
              animate={show ? { opacity: 1, x: 0 } : undefined}
              transition={{ duration: 0.4, delay: 0.35 + i * 0.35 }}
              className="grid gap-x-3 sm:grid-cols-[11ch_1fr]"
            >
              <span className="text-indigo">{key}:</span>
              <span className="text-muted-foreground">{text}</span>
            </motion.li>
          ))}
        </ol>
        <p aria-hidden>
          <span className="text-accent">❯</span>{" "}
          <span className="inline-block h-4 w-2 translate-y-0.5 animate-blink bg-accent/80" />
        </p>
      </div>
    </div>
  )
}

export function CapabilitiesSection() {
  return (
    <section id="capabilities" className="relative border-t border-border py-24 sm:py-32">
      <div className="shell">
        <SectionHeading
          index="02"
          label="Expertise"
          title="Where product, data and AI meet."
          description="Four areas I've been paid to own in production — and the working rules I bring to each of them."
        />

        <div className="grid gap-5 lg:grid-cols-12">
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {capabilities.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06} className="h-full">
                <Spotlight className="flex h-full flex-col rounded-[20px] border border-border bg-card p-6">
                  <span className="font-mono text-micro text-accent">0{i + 1}</span>
                  <h3 className="mt-6 text-small font-semibold">{item.title}</h3>
                  <p className="mt-3 flex-1 text-caption text-muted-foreground text-pretty">{item.body}</p>
                  <ul className="mt-6 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-border px-2.5 py-0.5 font-mono text-micro text-subtle"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </Spotlight>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.15} className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <PrinciplesTerminal />
              <p className="mt-5 text-caption text-muted-foreground text-pretty">
                I work with AI agents every day. The leverage comes from the context you give them and the review you
                do after — not from the prompt.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
