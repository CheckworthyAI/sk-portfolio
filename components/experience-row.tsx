"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import type { Experience } from "@/lib/portfolio-data"

function Logo({ short }: { short: string }) {
  return (
    <span
      aria-hidden="true"
      className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[5px] bg-muted text-[9px] font-medium leading-none text-muted-foreground"
    >
      {short}
    </span>
  )
}

function Dates({ start, end }: { start: string; end?: string }) {
  return (
    <span className="tabular-nums text-muted-foreground">
      {start}
      {end !== undefined && (
        <>
          {" "}
          <span className="text-muted-foreground/60">–</span> {end}
        </>
      )}
      {end === undefined && start && (
        <>
          {" "}
          <span className="text-muted-foreground/60">–</span>
        </>
      )}
    </span>
  )
}

export function ExperienceRow({ item }: { item: Experience }) {
  const [open, setOpen] = useState(false)
  const hasDescriptions = item.roles.some((role) => role.description)

  return (
    <div className="border-b border-border/40 last:border-b-0">
      <button
        type="button"
        onClick={() => hasDescriptions && setOpen((v) => !v)}
        aria-expanded={hasDescriptions ? open : undefined}
        disabled={!hasDescriptions}
        className="group grid w-full grid-cols-[1fr_auto] gap-x-3 gap-y-3 py-4 text-left text-sm disabled:cursor-default md:grid-cols-[16rem_minmax(0,1fr)_2rem_14rem_1rem] md:items-start md:gap-x-6 md:gap-y-0 md:py-3"
      >
        {/* Company */}
        <span className="col-span-2 flex min-w-0 items-center gap-2 font-medium text-foreground md:col-span-1 md:flex-nowrap md:whitespace-nowrap">
          <Logo short={item.short} />
          {item.company}
        </span>

        {/* Roles */}
        <span className="min-w-0 flex flex-col justify-center gap-1 md:col-start-2 md:row-start-1">
          {item.roles.map((role, i) => (
            <span key={i} className="flex min-w-0 items-baseline gap-x-2">
              <span className="text-foreground underline-offset-4 group-hover:underline md:whitespace-nowrap">
                {role.title}
              </span>
              {role.note && <span className="text-muted-foreground/70">{role.note}</span>}
            </span>
          ))}
        </span>

        <span aria-hidden="true" className="hidden md:block" />

        {/* Dates + chevron */}
        <span className="flex flex-col gap-1 text-left md:col-start-4 md:row-start-1 md:justify-self-start">
          {item.roles.map((role, i) => (
            <span key={i} className="whitespace-nowrap">
              <Dates start={role.start} end={role.end} />
            </span>
          ))}
        </span>
        <span className="justify-self-end pt-0.5 md:col-start-5 md:row-start-1">
          {hasDescriptions && (
            <ChevronDown
              aria-hidden="true"
              className={`h-3.5 w-3.5 text-muted-foreground/50 transition-transform duration-200 group-hover:text-muted-foreground ${
                open ? "rotate-180" : ""
              }`}
            />
          )}
        </span>
      </button>

      {/* Expandable descriptions */}
      {hasDescriptions && (
        <div
          className={`grid transition-all duration-300 ease-out ${
            open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <div className="grid grid-cols-1 pb-4 md:grid-cols-[16rem_minmax(0,1fr)_2rem_14rem_1rem] md:gap-x-6">
              <span aria-hidden="true" className="hidden md:block" />
              <div className="flex flex-col gap-4 pt-1 md:col-span-4 md:pr-4">
                {item.roles.map((role, i) => (
                  <div key={i} className="flex flex-col gap-1">
                    {item.roles.length > 1 && (
                      <span className="text-xs font-medium text-foreground">{role.title}</span>
                    )}
                    <p className="max-w-3xl text-pretty text-[13px] leading-7 text-muted-foreground">
                      {role.description}
                    </p>
                    {item.href && (
                      <a
                        href={item.href}
                        className="w-fit text-[13px] text-foreground underline underline-offset-4 hover:text-muted-foreground"
                      >
                        Visit site
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
