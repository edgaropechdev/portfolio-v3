"use client"

import { useRef, type ComponentPropsWithoutRef, type PointerEvent } from "react"
import { cn } from "@/lib/utils"

export function Spotlight({ className, onPointerMove, ...props }: ComponentPropsWithoutRef<"div">) {
  const ref = useRef<HTMLDivElement>(null)

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    const el = ref.current
    if (el) {
      const rect = el.getBoundingClientRect()
      el.style.setProperty("--mx", `${event.clientX - rect.left}px`)
      el.style.setProperty("--my", `${event.clientY - rect.top}px`)
    }
    onPointerMove?.(event)
  }

  return <div ref={ref} onPointerMove={handleMove} className={cn("spotlight", className)} {...props} />
}
