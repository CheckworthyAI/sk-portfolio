import { ExperienceRow } from "@/components/experience-row"
import { EducationSection } from "@/components/education-section"
import { Section } from "@/components/section"
import { MiscSection } from "@/components/misc-section"
import { SiteFooter } from "@/components/site-footer"
import { TechnologiesSection } from "@/components/technologies-section"
import { profile, latest, earlier } from "@/lib/portfolio-data"

export default function Page() {
  return (
    <main className="mx-auto min-h-screen max-w-5xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
      <header className="mb-16">
        <h1 className="text-3xl font-medium tracking-tight text-foreground text-balance sm:text-4xl">
          {profile.name}
        </h1>
        <p className="mt-1 text-base text-muted-foreground sm:text-lg">{profile.tagline}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {profile.location} · {profile.email} ·{" "}
          <span className="whitespace-nowrap">{profile.phone}</span>
        </p>
      </header>

      <Section label="Latest">
        {latest.map((item, i) => (
          <ExperienceRow key={i} item={item} />
        ))}
      </Section>

      <Section label="Earlier">
        {earlier.map((item, i) => (
          <ExperienceRow key={i} item={item} />
        ))}
      </Section>

      <TechnologiesSection />

      <EducationSection />

      <MiscSection />

      <SiteFooter />
    </main>
  )
}
