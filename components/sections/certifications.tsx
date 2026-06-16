'use client'

import { motion } from 'framer-motion'
import { Award, ExternalLink } from 'lucide-react'
import { Reveal, SectionHeading } from '@/components/reveal'
import { CERTIFICATIONS } from '@/lib/data'

export function Certifications() {
  return (
    <section id="certifications" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Certifications"
          title="Verified credentials"
          description="Continuous learning across cloud testing, AI tooling, and modern development practices."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {CERTIFICATIONS.map((cert, i) => (
            <Reveal key={cert.title} delay={i * 0.08}>
              <motion.a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-lg"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                    <Award className="h-5 w-5" />
                  </span>
                  <ExternalLink className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary" />
                </div>
                <h3 className="text-balance font-heading text-base font-bold leading-snug text-foreground">
                  {cert.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-muted-foreground">
                  {cert.issuer}
                </p>
              </motion.a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
