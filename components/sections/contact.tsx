'use client'

import { useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Mail,
  Phone,
  Send,
  CircleCheck as CheckCircle2,
  LoaderCircle as Loader2,
} from 'lucide-react'
import { Github, Linkedin } from '@/components/brand-icons'
import { Reveal, SectionHeading } from '@/components/reveal'
import { SoftAurora } from '@/components/backgrounds'
import { PROFILE } from '@/lib/data'

const CONTACTS = [
  { icon: Mail, label: 'Email', value: PROFILE.email, href: `mailto:${PROFILE.email}` },
  { icon: Phone, label: 'Phone', value: PROFILE.phone, href: `tel:${PROFILE.phone}` },
  { icon: Github, label: 'GitHub', value: 'divyal27', href: PROFILE.github },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'divyal-padalkar',
    href: PROFILE.linkedin,
  },
]

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (status !== 'idle') return
    setStatus('sending')
    // Simulated submission (no backend wired)
    setTimeout(() => {
      setStatus('sent')
      setTimeout(() => {
        setStatus('idle')
        ;(e.target as HTMLFormElement).reset()
      }, 3200)
    }, 1100)
  }

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-28">
      <SoftAurora className="opacity-60" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something reliable"
          description="Have a role, project, or idea? I'd love to hear about it."
        />

        <div className="grid gap-8 lg:grid-cols-5">
          {/* contact cards */}
          <Reveal className="lg:col-span-2">
            <div className="flex h-full flex-col gap-4">
              {CONTACTS.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary/40"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <c.icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      {c.label}
                    </p>
                    <p className="truncate text-sm font-medium text-foreground">
                      {c.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </Reveal>

          {/* form */}
          <Reveal delay={0.1} className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="relative h-full rounded-2xl border border-border bg-card p-6 sm:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Name" htmlFor="name">
                  <input
                    id="name"
                    name="name"
                    required
                    placeholder="Jane Doe"
                    className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </Field>
                <Field label="Email" htmlFor="email">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="jane@company.com"
                    className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </Field>
              </div>
              <div className="mt-4">
                <Field label="Message" htmlFor="message">
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell me about your team or project..."
                    className="w-full resize-none rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </Field>
              </div>

              <button
                type="submit"
                disabled={status !== 'idle'}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02] disabled:opacity-80 sm:w-auto"
              >
                {status === 'sending' && (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Sending…
                  </>
                )}
                {status === 'idle' && (
                  <>
                    <Send className="h-4 w-4" /> Send Message
                  </>
                )}
                {status === 'sent' && (
                  <>
                    <CheckCircle2 className="h-4 w-4" /> Message Sent
                  </>
                )}
              </button>

              {/* success overlay */}
              <AnimatePresence>
                {status === 'sent' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-card/95 backdrop-blur"
                  >
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                      className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary/15 text-secondary"
                    >
                      <CheckCircle2 className="h-8 w-8" />
                    </motion.span>
                    <p className="mt-4 font-heading text-lg font-bold text-foreground">
                      Thanks for reaching out!
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      I&apos;ll get back to you shortly.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string
  htmlFor: string
  children: React.ReactNode
}) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        {label}
      </span>
      {children}
    </label>
  )
}
