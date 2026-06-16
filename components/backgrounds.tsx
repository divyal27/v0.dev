'use client'

import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'

/** Soft animated aurora blobs in blue / green tones */
export function SoftAurora({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <motion.div
        className="absolute -left-1/4 top-[-10%] h-[55vw] w-[55vw] rounded-full opacity-40 blur-3xl"
        style={{ background: 'var(--brand-blue)' }}
        animate={{ x: [0, 60, 0], y: [0, 40, 0], scale: [1, 1.12, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute right-[-15%] top-[20%] h-[45vw] w-[45vw] rounded-full opacity-30 blur-3xl"
        style={{ background: 'var(--brand-green)' }}
        animate={{ x: [0, -50, 0], y: [0, 50, 0], scale: [1, 1.18, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-[-20%] left-[30%] h-[40vw] w-[40vw] rounded-full opacity-20 blur-3xl"
        style={{ background: 'var(--brand-orange)' }}
        animate={{ x: [0, 40, 0], y: [0, -30, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}

/** Subtle dotted grid */
export function DotField({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{
        backgroundImage:
          'radial-gradient(circle, color-mix(in srgb, var(--brand-blue) 30%, transparent) 1px, transparent 1px)',
        backgroundSize: '26px 26px',
        maskImage:
          'radial-gradient(ellipse 70% 60% at 50% 40%, black 30%, transparent 75%)',
        WebkitMaskImage:
          'radial-gradient(ellipse 70% 60% at 50% 40%, black 30%, transparent 75%)',
      }}
    />
  )
}

/** Animated wave lines (used for scroll prompt / CI-CD flow) */
export function LineWaves({
  className = '',
  count = 3,
}: {
  className?: string
  count?: number
}) {
  return (
    <svg
      aria-hidden
      className={`pointer-events-none ${className}`}
      viewBox="0 0 1200 120"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="waveGrad" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="var(--brand-blue)" />
          <stop offset="55%" stopColor="var(--brand-green)" />
          <stop offset="100%" stopColor="var(--brand-orange)" />
        </linearGradient>
      </defs>
      {Array.from({ length: count }).map((_, i) => (
        <motion.path
          key={i}
          d="M0 60 Q 150 20 300 60 T 600 60 T 900 60 T 1200 60"
          fill="none"
          stroke="url(#waveGrad)"
          strokeWidth={2}
          strokeOpacity={0.5 - i * 0.12}
          animate={{
            d: [
              'M0 60 Q 150 20 300 60 T 600 60 T 900 60 T 1200 60',
              'M0 60 Q 150 100 300 60 T 600 60 T 900 60 T 1200 60',
              'M0 60 Q 150 20 300 60 T 600 60 T 900 60 T 1200 60',
            ],
          }}
          transition={{
            duration: 6 + i * 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </svg>
  )
}

/** Rotating radar sweep (SRE metrics backdrop) */
export function Radar({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    let raf = 0
    let angle = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    function resize() {
      const size = 360
      canvas.width = size * dpr
      canvas.height = size * dpr
      canvas.style.width = size + 'px'
      canvas.style.height = size + 'px'
      ctx.scale(dpr, dpr)
    }
    resize()

    const size = 360
    const cx = size / 2
    const cy = size / 2

    function draw() {
      ctx.clearRect(0, 0, size, size)
      // rings
      ctx.strokeStyle = 'rgba(10,132,255,0.18)'
      ctx.lineWidth = 1
      for (let r = 40; r <= 160; r += 40) {
        ctx.beginPath()
        ctx.arc(cx, cy, r, 0, Math.PI * 2)
        ctx.stroke()
      }
      // cross hairs
      ctx.beginPath()
      ctx.moveTo(cx - 160, cy)
      ctx.lineTo(cx + 160, cy)
      ctx.moveTo(cx, cy - 160)
      ctx.lineTo(cx, cy + 160)
      ctx.stroke()
      // sweep
      const grad = ctx.createConicGradient(angle, cx, cy)
      grad.addColorStop(0, 'rgba(0,200,83,0.45)')
      grad.addColorStop(0.08, 'rgba(0,200,83,0.0)')
      grad.addColorStop(1, 'rgba(0,200,83,0.0)')
      ctx.beginPath()
      ctx.moveTo(cx, cy)
      ctx.arc(cx, cy, 160, 0, Math.PI * 2)
      ctx.fillStyle = grad
      ctx.fill()

      angle += 0.018
      raf = requestAnimationFrame(draw)
    }

    if (prefersReduced) {
      draw()
      cancelAnimationFrame(raf)
    } else {
      draw()
    }

    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={`pointer-events-none ${className}`}
    />
  )
}
