'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export function BlobCursor() {
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpringValue(x)
  const ringY = useSpringValue(y)
  const dotRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (!isFinePointer || prefersReduced) return
    setEnabled(true)

    function move(e: MouseEvent) {
      x.set(e.clientX)
      y.set(e.clientY)
      const el = e.target as HTMLElement
      setHovering(
        !!el.closest('a, button, [data-cursor-hover], input, textarea'),
      )
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [x, y])

  if (!enabled) return null

  return (
    <>
      <motion.div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary mix-blend-multiply"
        style={{ x, y }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/40 bg-primary/5 backdrop-blur-[1px]"
        style={{
          x: ringX,
          y: ringY,
          width: hovering ? 56 : 30,
          height: hovering ? 56 : 30,
        }}
        animate={{ width: hovering ? 56 : 30, height: hovering ? 56 : 30 }}
        transition={{ type: 'spring', stiffness: 250, damping: 20 }}
      />
    </>
  )
}

function useSpringValue(source: ReturnType<typeof useMotionValue<number>>) {
  return useSpring(source, { stiffness: 180, damping: 18, mass: 0.4 })
}
