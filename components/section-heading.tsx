import { Reveal } from "@/components/motion/reveal"

type SectionHeadingProps = {
  index: string
  label: string
  title: string
  description?: string
}

export function SectionHeading({ index, label, title, description }: SectionHeadingProps) {
  return (
    <Reveal className="mb-14 grid gap-6 md:mb-20 md:grid-cols-12 md:items-end">
      <div className="md:col-span-7">
        <p className="mb-5 flex items-center gap-3 font-mono text-micro uppercase tracking-[0.2em] text-muted-foreground">
          <span className="text-accent">{index}</span>
          <span className="h-px w-8 bg-border" aria-hidden />
          {label}
        </p>
        <h2 className="text-h2 font-semibold tracking-tight text-balance">{title}</h2>
      </div>
      {description && (
        <p className="text-small text-muted-foreground text-pretty md:col-span-5 md:pb-1">{description}</p>
      )}
    </Reveal>
  )
}
