'use client'

import { motion } from 'framer-motion'
import {
  Cloud,
  Boxes,
  GitMerge,
  FileCode as FileCode2,
  ChartLine as LineChart,
  ShieldCheck,
  Terminal,
} from 'lucide-react'
import { Reveal, SectionHeading } from '@/components/reveal'
import { MagnetLines } from '@/components/magnet-lines'
import { SKILLS } from '@/lib/data'

const ICONS = [Cloud, Boxes, GitMerge, FileCode2, LineChart, ShieldCheck, Terminal]

export function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden py-24 sm:py-28">
      <MagnetLines
        rows={9}
        cols={16}
        className="absolute inset-0 opacity-50"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Skills"
          title="The toolchain I build with"
          description="A full-stack DevOps toolkit spanning cloud, orchestration, automation, observability, and security."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map((group, i) => {
            const Icon = ICONS[i % ICONS.length]
            return (
              <Reveal key={group.category} delay={i * 0.06}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="group h-full rounded-2xl border border-border bg-card/90 p-6 backdrop-blur transition-colors hover:border-primary/40"
                >
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-heading text-base font-bold text-foreground">
                      {group.category}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <motion.span
                        key={skill}
                        whileHover={{ y: -3, scale: 1.05 }}
                        className="rounded-lg border border-border bg-muted/60 px-3 py-1.5 text-xs font-medium text-foreground"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
