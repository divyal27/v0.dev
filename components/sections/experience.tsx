'use client'

import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { CircleCheck as CheckCircle2 } from 'lucide-react'
import { SectionHeading } from '@/components/reveal'
import { EXPERIENCE } from '@/lib/data'

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 70%', 'end 60%'],
  })
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <section id="experience" className="relative bg-muted/40 py-24 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've shipped reliable systems"
        />

        <div ref={containerRef} className="relative pl-10 sm:pl-14">
          {/* track */}
          <div className="absolute left-[14px] top-2 h-full w-0.5 rounded-full bg-border sm:left-[22px]" />
          {/* animated pipeline fill */}
          <motion.div
            style={{ scaleY: progress }}
            className="bg-pipeline absolute left-[14px] top-2 h-full w-0.5 origin-top rounded-full sm:left-[22px]"
          />

          <div className="flex flex-col gap-12">
            {EXPERIENCE.map((exp, i) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.55, delay: i * 0.05 }}
                className="relative"
              >
                {/* node */}
                <span className="absolute -left-10 top-1 flex h-7 w-7 items-center justify-center rounded-full border border-border bg-card shadow-sm sm:-left-[3.25rem]">
                  <CheckCircle2 className="h-4 w-4 text-secondary" />
                </span>

                <div className="rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-lg sm:p-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-heading text-xl font-bold text-foreground">
                      {exp.role}
                    </h3>
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                      {exp.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-secondary">
                    {exp.company}
                  </p>
                  <ul className="mt-4 flex flex-col gap-3">
                    {exp.points.map((point, j) => (
                      <li
                        key={j}
                        className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
