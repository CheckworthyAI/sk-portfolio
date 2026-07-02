import { FileText, Mail } from "lucide-react"
import { profile, socials } from "@/lib/portfolio-data"

export function SiteFooter() {
  return (
    <footer className="mt-16 flex flex-col gap-6 pt-2 text-sm sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
      <nav className="flex flex-wrap items-center gap-x-5 gap-y-3" aria-label="Social links">
        {socials.map((social) => (
          <a
            key={social.label}
            href={social.href}
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            {social.label}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-5 text-muted-foreground">
        <a
          href={profile.pdf}
          className="flex items-center gap-1.5 transition-colors hover:text-foreground"
        >
          <FileText aria-hidden="true" className="h-4 w-4" />
          PDF
        </a>
        <a
          href={`mailto:${profile.email}`}
          aria-label="Contact"
          className="transition-colors hover:text-foreground"
        >
          <Mail aria-hidden="true" className="h-4 w-4" />
        </a>
      </div>
    </footer>
  )
}
