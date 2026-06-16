'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Github } from '@/components/brand-icons'
import { SectionHeading } from '@/components/reveal'
import { TiltCard } from '@/components/tilt-card'
import { PROJECTS, type ProjectCategory } from '@/lib/data'

const TABS: (ProjectCategory | 'All')[] = ['All', 'DevOps', 'SRE', 'DevSecOps']

const ACCENT: Record<ProjectCategory, string> = {
  DevOps: 'var(--brand-blue)',
  SRE: 'var(--brand-green)',
  DevSecOps: 'var(--brand-orange)',
}

export function Projects() {
  const [active, setActive] = useState<(typeof TABS)[number]>('All')
  const filtered =
    active === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === active)

  return (
    <section id="projects" className="relative bg-muted/40 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Projects"
          title="Platforms, pipelines & guardrails"
          description="Selected work across DevOps delivery, site reliability, and security engineering."
        />

        {/* tabs */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActive(tab)}
              className={`relative rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                active === tab
                  ? 'text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {active === tab && (
                <motion.span
                  layoutId="tab-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-primary"
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                />
              )}
              {tab}
            </button>
          ))}
        </div>

        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35 }}
              >
                <TiltCard className="h-full">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-xl"
                  >
                    <div
                      className="mb-4 inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide"
                      style={{
                        color: ACCENT[project.category],
                        backgroundColor: `color-mix(in srgb, ${ACCENT[project.category]} 12%, transparent)`,
                      }}
                    >
                      {project.category}
                    </div>

                    <h3 className="text-balance font-heading text-lg font-bold leading-snug text-foreground">
                      {project.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-muted px-2 py-1 text-[11px] font-medium text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-foreground">
                        <Github className="h-4 w-4" />
                        View Source
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                    </div>
                  </a>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
