"use client"

import { useEffect, useRef } from "react"

type Point = { x: number; y: number }

/**
 * A fluid "string" cursor trail, inspired by aryank.space.
 * A single round-capped SVG path follows the mouse like a whip and
 * smoothly retracts toward the cursor when the pointer stops moving.
 * Pointer-only: disabled on touch devices and when reduced motion is preferred.
 */
export function StringCursor() {
  const pathRef = useRef<SVGPathElement>(null)

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (!finePointer || reducedMotion) return

    const path = pathRef.current
    if (!path) return

    // The real mouse target.
    const target: Point = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    // The head of the string eases toward the target for a whippy feel.
    const head: Point = { ...target }
    // Trail of recent positions — this is the visible string.
    const TRAIL_LENGTH = 10
    const MAX_HEAD_DISTANCE = 28
    const trail: Point[] = Array.from({ length: TRAIL_LENGTH }, () => ({ ...head }))

    let started = false
    let raf = 0

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX
      target.y = e.clientY
      if (!started) {
        // Snap everything to the first real position to avoid a line flying in.
        head.x = target.x
        head.y = target.y
        for (const p of trail) {
          p.x = target.x
          p.y = target.y
        }
        started = true
      }
    }

    // Build a smooth path through the trail points using quadratic midpoints.
    const buildPath = (pts: Point[]) => {
      let d = `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`
      for (let i = 1; i < pts.length - 1; i++) {
        const midX = (pts[i].x + pts[i + 1].x) / 2
        const midY = (pts[i].y + pts[i + 1].y) / 2
        d += ` Q ${pts[i].x.toFixed(2)} ${pts[i].y.toFixed(2)} ${midX.toFixed(2)} ${midY.toFixed(2)}`
      }
      const last = pts[pts.length - 1]
      d += ` L ${last.x.toFixed(2)} ${last.y.toFixed(2)}`
      return d
    }

    const tick = () => {
      const dx = target.x - head.x
      const dy = target.y - head.y
      const distance = Math.hypot(dx, dy)

      if (distance > MAX_HEAD_DISTANCE) {
        const ratio = (distance - MAX_HEAD_DISTANCE) / distance
        head.x += dx * ratio
        head.y += dy * ratio
      }

      // Ease the head toward the mouse.
      head.x += (target.x - head.x) * 0.45
      head.y += (target.y - head.y) * 0.45

      // Each node chases the one ahead of it, creating the elastic string.
      trail[0].x = head.x
      trail[0].y = head.y
      for (let i = 1; i < trail.length; i++) {
        trail[i].x += (trail[i - 1].x - trail[i].x) * 0.7
        trail[i].y += (trail[i - 1].y - trail[i].y) * 0.7
      }

      path.setAttribute("d", buildPath(trail))
      raf = requestAnimationFrame(tick)
    }

    window.addEventListener("pointermove", onMove, { passive: true })
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("pointermove", onMove)
    }
  }, [])

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] h-full w-full text-foreground"
    >
      <path
        ref={pathRef}
        d=""
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}
