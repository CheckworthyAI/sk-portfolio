import { Section } from "@/components/section"
import { projects } from "@/lib/portfolio-data"

export function MiscSection() {
  return (
    <Section label="Projects">
      <ul>
        {projects.map((item, i) => (
          <li key={i} className="py-3 text-sm">
            <a
              href={item.href ?? "#"}
              className="group grid gap-x-4 gap-y-1 sm:grid-cols-[3.5rem_1fr] sm:items-baseline"
            >
              <span className="tabular-nums text-muted-foreground/70">{item.year}</span>
              <span className="leading-relaxed">
                <span className="mr-2 text-foreground underline-offset-4 group-hover:underline">
                  {item.title}
                </span>
                <span className="text-muted-foreground/70">{item.source}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
