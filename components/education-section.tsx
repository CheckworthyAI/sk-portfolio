import { Section } from "@/components/section"
import { education } from "@/lib/portfolio-data"

export function EducationSection() {
  return (
    <Section label="Education">
      <ul>
        {education.map((item, i) => (
          <li
            key={i}
            className="grid gap-2 border-b border-border/40 py-4 last:border-b-0 md:grid-cols-[1fr_auto]"
          >
            <span className="flex flex-col gap-1">
              <span className="text-sm font-medium text-foreground">{item.school}</span>
              <span className="text-sm text-muted-foreground">{item.degree}</span>
              <span className="text-xs text-muted-foreground/70">{item.location}</span>
            </span>
            <span className="text-sm tabular-nums text-muted-foreground">{item.date}</span>
          </li>
        ))}
      </ul>
    </Section>
  )
}
