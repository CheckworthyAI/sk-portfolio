import { Section } from "@/components/section"
import { technologies } from "@/lib/portfolio-data"

export function TechnologiesSection() {
  return (
    <Section label="Technologies">
      <div className="divide-y divide-border/40">
        {technologies.map((group) => (
          <div
            key={group.title}
            className="grid gap-3 py-4 sm:grid-cols-[11rem_1fr] sm:gap-4"
          >
            <h3 className="text-sm font-medium text-foreground">{group.title}</h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-border/70 px-3 py-1 text-xs text-muted-foreground"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
