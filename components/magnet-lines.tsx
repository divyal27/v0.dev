'use client'

import { useEffect, useRef } from 'react'

/** Grid of small lines that rotate toward the pointer (Magnet Lines effect) */
export function MagnetLines({
  rows = 7,
  cols = 12,
  className = '',
}: {
  rows?: number
  cols?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (prefersReduced) return

    const spans = Array.from(el.querySelectorAll<HTMLSpanElement>('span'))

    function onMove(e: MouseEvent) {
      spans.forEach((span) => {
        const rect = span.getBoundingClientRect()
        const cx = rect.left + rect.width / 2
        const cy = rect.top + rect.height / 2
        const angle =
          (Math.atan2(e.clientY - cy, e.clientX - cx) * 180) / Math.PI
        span.style.transform = `rotate(${angle}deg)`
      })
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden
      className={`pointer-events-none grid ${className}`}
      style={{
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        gridTemplateRows: `repeat(${rows}, 1fr)`,
      }}
    >
      {Array.from({ length: rows * cols }).map((_, i) => (
        <span
          key={i}
          className="mx-auto h-4 w-0.5 rounded-full bg-primary/20 transition-transform duration-300 ease-out"
        />
      ))}
    </div>
  )
}
