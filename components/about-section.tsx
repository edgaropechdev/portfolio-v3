import { Reveal } from "@/components/motion/reveal"
import { SectionHeading } from "@/components/section-heading"
import { stack } from "@/lib/content"

export function AboutSection() {
  return (
    <section id="about" className="border-t border-border py-24 sm:py-32">
      <div className="shell">
        <SectionHeading index="04" label="About" title="Engineer by trade, product person by habit." />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <figure className="group relative mx-auto max-w-sm lg:sticky lg:top-28 overflow-hidden rounded-[20px] border border-border bg-card p-2">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[14px]">
                <img
                  src="/me.jpg"
                  alt="Portrait of Edgar Osvaldo Pech García"
                  loading="lazy"
                  className="h-full w-full object-cover grayscale-[35%] transition-[filter,transform] duration-700 group-hover:scale-[1.02] group-hover:grayscale-0"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent"
                />
              </div>
              <figcaption className="absolute inset-x-6 bottom-6 flex items-center justify-between font-mono text-micro text-muted-foreground">
                <span>Cancún, MX</span>
                <span>ES · EN</span>
              </figcaption>
            </figure>
          </Reveal>

          <div className="lg:col-span-8">
            <Reveal className="max-w-[640px] space-y-5 text-body text-muted-foreground text-pretty">
              <p>
                I started in insurtech, moved into enterprise dashboards for Coca-Cola&apos;s bottler, and then spent two
                years building an AI-powered analytics platform from an empty repository.
              </p>
              <p>
                What I care about is the stretch between a client&apos;s problem and code in production: understanding the
                business, cutting the MVP to what matters, and leaving behind systems — and conventions — that the next
                engineer or agent can extend without fear.
              </p>
              <p className="text-small">
                Spanish is my first language; I work daily in English.
              </p>
            </Reveal>

            <div className="mt-14 grid gap-px overflow-hidden rounded-[20px] border border-border bg-border sm:grid-cols-2">
              {stack.map((group, i) => (
                <Reveal key={group.group} delay={i * 0.06} className="bg-background p-6">
                  <h3 className="font-mono text-micro uppercase tracking-[0.18em] text-accent">{group.group}</h3>
                  <ul className="mt-4 flex flex-wrap gap-x-2 gap-y-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-border bg-card px-3 py-1 text-caption text-muted-foreground transition-colors duration-300 hover:border-accent/40 hover:text-foreground"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
