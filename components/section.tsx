import type { ReactNode } from "react"

export function Section({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  return (
    <section className="mb-12">
      <h2 className="mb-3 text-sm text-muted-foreground/70">{label}</h2>
      <div className="border-t border-border/70">{children}</div>
    </section>
  )
}
