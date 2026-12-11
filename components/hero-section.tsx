"use client"

import dynamic from "next/dynamic"
import { motion, useReducedMotion } from "motion/react"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { stats } from "@/lib/content"

const KnowledgeGraph = dynamic(() => import("@/components/hero/knowledge-graph"), { ssr: false })

const ease = [0.22, 1, 0.36, 1] as const

export function HeroSection() {
  const reduce = useReducedMotion() ?? false
  const sceneRef = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(true)

  useEffect(() => {
    const el = sceneRef.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting))
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const enter = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 20, filter: "blur(6px)" },
          animate: { opacity: 1, y: 0, filter: "blur(0px)" },
          transition: { duration: 0.9, delay, ease },
        }

  return (
    <section className="relative isolate overflow-hidden pt-28 pb-16 sm:pt-36 lg:min-h-[100svh] lg:pb-20">
      <div
        aria-hidden
        className="bg-grid absolute inset-0 -z-20 [mask-image:radial-gradient(ellipse_70%_60%_at_60%_40%,#000_30%,transparent_80%)]"
      />
      <div
        aria-hidden
        className="absolute -top-40 right-[-10%] -z-20 h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle,rgb(6_182_212/0.14),transparent_65%)] blur-2xl"
      />
      <div
        aria-hidden
        className="absolute top-1/3 left-[-20%] -z-20 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgb(99_102_241/0.10),transparent_65%)] blur-2xl"
      />

      <motion.div
        ref={sceneRef}
        aria-hidden
        className="absolute inset-x-0 top-16 -z-10 h-[520px] opacity-35 sm:opacity-60 lg:left-auto lg:right-[-6%] lg:top-0 lg:h-[min(100svh,920px)] lg:w-[56%] lg:opacity-100"
        initial={reduce ? false : { opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.8, delay: 0.3, ease }}
      >
        <KnowledgeGraph active={inView} reduced={reduce} />
      </motion.div>

      <div className="shell">
        <div className="max-w-[760px]">
          <motion.div {...enter(0.05)} className="mb-8 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card/70 px-3.5 py-1.5 font-mono text-micro uppercase tracking-[0.16em] text-muted-foreground backdrop-blur">
              <span className="relative h-1.5 w-1.5 animate-pulse-dot rounded-full bg-emerald-400" />
              Open to remote roles
            </span>
            <span className="font-mono text-micro uppercase tracking-[0.16em] text-subtle">Cancún, MX</span>
          </motion.div>

          <h1 className="mb-4 font-mono text-caption text-accent">
            Edgar Pech <span className="text-accent/70">(Edgar Osvaldo Pech García)</span> — Full-Stack & AI
            Software Engineer
          </h1>

          <motion.p {...enter(0.25)} className="text-display font-semibold text-balance">
            I build data products and <span className="text-gradient">AI agents</span> people actually use.
          </motion.p>

          <motion.p {...enter(0.4)} className="mt-8 max-w-[560px] text-body text-muted-foreground text-pretty">
            Full-stack engineer with a product mindset. From discovery with clients to multi-tenant SaaS, LLM
            pipelines and the dashboards that run operations across Latin America.
          </motion.p>

          <motion.div {...enter(0.5)} className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-small font-medium text-background transition-transform duration-300 hover:-translate-y-0.5"
            >
              See selected work
              <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="group inline-flex h-12 items-center gap-2 rounded-full border border-border bg-background/40 px-6 text-small font-medium text-muted-foreground backdrop-blur transition-colors duration-300 hover:border-accent/50 hover:text-foreground"
            >
              Get in touch
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </motion.div>
        </div>

        <motion.dl
          {...enter(0.7)}
          className="mt-20 grid grid-cols-2 overflow-hidden rounded-[20px] border border-border bg-card/60 backdrop-blur-md lg:mt-28 lg:grid-cols-4"
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`p-5 sm:p-6 ${i % 2 === 1 ? "border-l" : ""} ${i > 1 ? "border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-mono text-h3 font-medium tracking-tight text-foreground">{stat.value}</dd>
              <dd className="mt-1 text-caption text-muted-foreground">{stat.label}</dd>
              <dd className="mt-3 font-mono text-micro uppercase tracking-[0.14em] text-subtle">{stat.context}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  )
}
