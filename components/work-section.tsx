import { ArrowUpRight, Github } from "lucide-react"
import { Reveal } from "@/components/motion/reveal"
import { Spotlight } from "@/components/motion/spotlight"
import { SectionHeading } from "@/components/section-heading"
import { earlierProjects, featuredProjects, projects, type ProjectLink } from "@/lib/content"
import { cn } from "@/lib/utils"

function LinkPill({ link, title }: { link: ProjectLink; title: string }) {
  const Icon = link.kind === "code" ? Github : ArrowUpRight
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${link.label}: ${title} (opens in a new tab)`}
      className="group/link inline-flex h-9 items-center gap-1.5 rounded-full border border-border px-4 text-caption text-muted-foreground transition-colors duration-300 hover:border-accent/50 hover:text-foreground"
    >
      {link.label}
      <Icon className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:-translate-y-px group-hover/link:translate-x-px" />
    </a>
  )
}

function BrowserFrame({ src, alt, url }: { src: string; alt: string; url?: string }) {
  const host = url ? new URL(url).host : undefined
  return (
    <div className="overflow-hidden rounded-[16px] border border-border bg-background">
      <div className="flex h-9 items-center gap-3 border-b border-border px-4">
        <div className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
        </div>
        {host && <span className="truncate font-mono text-micro text-subtle">{host}</span>}
      </div>
      <div className="aspect-[16/10] overflow-hidden">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]"
        />
      </div>
    </div>
  )
}

export function WorkSection() {
  return (
    <section id="work" className="relative py-24 sm:py-32">
      <div className="shell">
        <SectionHeading
          index="01"
          label="Selected work"
          title="Products shipped end to end, from schema to interface."
          description="Each project lists the decisions that mattered, not just the stack. The interesting part of software is usually the trade-off."
        />

        <div className="space-y-24 sm:space-y-32">
          {featuredProjects.map((project, i) => (
            <article key={project.slug} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
              <Reveal className={cn("lg:col-span-7", i % 2 === 1 && "lg:order-2")}>
                <Spotlight className="group rounded-[20px] border border-border bg-card p-3 transition-transform duration-700 ease-out [transform:perspective(1400px)] hover:[transform:perspective(1400px)_rotateX(1.5deg)_rotateY(-2deg)]">
                  <BrowserFrame
                    src={project.image}
                    alt={`${project.title} interface`}
                    url={project.links[0]?.href}
                  />
                </Spotlight>
              </Reveal>

              <Reveal delay={0.1} className={cn("lg:col-span-5", i % 2 === 1 && "lg:order-1")}>
                <p className="mb-4 font-mono text-micro uppercase tracking-[0.16em] text-accent">{project.kicker}</p>
                <h3 className="text-h1 font-semibold tracking-tight">{project.title}</h3>
                <p className="mt-5 text-small text-muted-foreground text-pretty">{project.summary}</p>

                <ul className="mt-8 space-y-3 border-l border-border pl-5">
                  {project.decisions.map((decision) => (
                    <li key={decision} className="relative text-caption text-muted-foreground text-pretty">
                      <span
                        aria-hidden
                        className="absolute top-[0.6em] -left-[23px] h-[5px] w-[5px] rounded-full bg-accent"
                      />
                      {decision}
                    </li>
                  ))}
                </ul>

                <ul className="mt-8 flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-micro text-subtle" aria-label="Stack">
                  {project.stack.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap gap-2">
                  {project.links.map((link) => (
                    <LinkPill key={link.href} link={link} title={project.title} />
                  ))}
                </div>
                {project.note && <p className="mt-4 text-micro text-subtle">{project.note}</p>}
              </Reveal>
            </article>
          ))}
        </div>

        <Reveal className="mt-32 mb-10 flex items-center gap-4">
          <h3 className="font-mono text-micro uppercase tracking-[0.2em] text-muted-foreground">More work</h3>
          <span className="h-px flex-1 bg-border" aria-hidden />
        </Reveal>

        <div className="grid gap-5 md:grid-cols-3">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={i * 0.08} className="h-full">
              <Spotlight className="group flex h-full flex-col rounded-[20px] border border-border bg-card p-3">
                <div className="aspect-[16/10] overflow-hidden rounded-[14px] border border-border bg-background">
                  <img
                    src={project.image}
                    alt={`${project.title} interface`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-3 pt-5">
                  <p className="font-mono text-micro uppercase tracking-[0.14em] text-subtle">{project.kicker}</p>
                  <h4 className="mt-2 text-small font-semibold">{project.title}</h4>
                  <p className="mt-2 flex-1 text-caption text-muted-foreground text-pretty">{project.summary}</p>
                  <p className="mt-4 font-mono text-micro text-subtle">{project.stack.join(" · ")}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.links.map((link) => (
                      <LinkPill key={link.href} link={link} title={project.title} />
                    ))}
                  </div>
                </div>
              </Spotlight>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-5 divide-y divide-border rounded-[20px] border border-border">
          {earlierProjects.map((project) => (
            <div key={project.title} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                <span className="text-small font-medium">{project.title}</span>
                <span className="text-caption text-muted-foreground">{project.summary}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="hidden font-mono text-micro text-subtle lg:inline">{project.stack.join(" · ")}</span>
                {project.links.map((link) => (
                  <LinkPill key={link.href} link={link} title={project.title} />
                ))}
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
