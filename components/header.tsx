"use client"

import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { id: "work", label: "Work" },
  { id: "capabilities", label: "Expertise" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
]

function useLocalTime(timeZone: string) {
  const [time, setTime] = useState<string | null>(null)
  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone }).format(new Date())
    setTime(format())
    const id = window.setInterval(() => setTime(format()), 30_000)
    return () => window.clearInterval(id)
  }, [timeZone])
  return time
}

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string | null>(null)
  const time = useLocalTime("America/Cancun")

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const sections = navItems.map((item) => document.getElementById(item.id)).filter(Boolean) as HTMLElement[]
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length) setActive(visible[0].target.id)
      },
      { rootMargin: "-45% 0px -50% 0px" },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <div
        className={cn(
          "mx-auto flex h-14 max-w-[1200px] items-center justify-between rounded-full border px-3 pl-5 transition-all duration-500",
          scrolled || open
            ? "border-border bg-background/70 backdrop-blur-xl"
            : "border-transparent bg-transparent",
        )}
      >
        <a href="#" className="flex items-center gap-2.5 text-small font-medium tracking-tight" aria-label="Edgar Pech, home">
          <span className="grid h-7 w-7 place-items-center rounded-full border border-border bg-card font-mono text-micro text-accent">
            EP
          </span>
          <span className="hidden sm:inline">Edgar Pech</span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {navItems.map((item, i) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={active === item.id ? "true" : undefined}
              className={cn(
                "relative rounded-full px-4 py-2 text-caption transition-colors duration-300",
                active === item.id ? "bg-card text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              <span className="mr-1.5 font-mono text-micro text-subtle">0{i + 1}</span>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {time && (
            <span className="hidden font-mono text-micro text-subtle lg:inline" title="Local time in Cancún">
              CUN {time}
            </span>
          )}
          <a
            href="#contact"
            className="hidden h-9 items-center rounded-full bg-foreground px-4 text-caption font-medium text-background transition-opacity hover:opacity-90 md:inline-flex"
          >
            Contact
          </a>
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-full text-foreground md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="mx-auto mt-2 flex max-w-[1200px] flex-col rounded-[20px] border border-border bg-background/90 p-2 backdrop-blur-xl md:hidden"
        >
          {[...navItems, { id: "contact", label: "Contact" }].map((item, i) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setOpen(false)}
              className="rounded-[12px] px-4 py-3 text-small text-muted-foreground hover:bg-card hover:text-foreground"
            >
              <span className="mr-3 font-mono text-micro text-accent">0{i + 1}</span>
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
