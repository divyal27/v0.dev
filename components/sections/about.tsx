'use client'

import { Reveal, SectionHeading } from '@/components/reveal'
import { Counter } from '@/components/counter'
import { PROFILE, STATS } from '@/lib/data'
import { ShieldCheck, GitBranch, Activity, Cloud } from 'lucide-react'

const PILLARS = [
  { icon: Cloud, label: 'Cloud-Native', color: 'text-brand-blue' },
  { icon: GitBranch, label: 'Automation', color: 'text-brand-green' },
  { icon: Activity, label: 'Reliability', color: 'text-brand-orange' },
  { icon: ShieldCheck, label: 'Security', color: 'text-brand-blue' },
]

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="About"
          title="Engineering reliability into every layer"
        />

        <div className="grid gap-10 lg:grid-cols-5 lg:gap-12">
          <Reveal className="lg:col-span-3">
            <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
              {PROFILE.summary}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {PILLARS.map((p) => (
                <span
                  key={p.label}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground"
                >
                  <p.icon className={`h-4 w-4 ${p.color}`} />
                  {p.label}
                </span>
              ))}
            </div>
          </Reveal>

          <div className="grid grid-cols-2 gap-4 lg:col-span-2">
            {STATS.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.08}>
                <div className="group h-full rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40">
                  <div className="font-heading text-3xl font-bold text-gradient-pipeline sm:text-4xl">
                    <Counter to={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="mt-2 text-sm font-medium text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
