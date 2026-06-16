'use client'

import { Mail, Download } from 'lucide-react'
import { Github, Linkedin } from '@/components/brand-icons'
import { NAV_LINKS, PROFILE } from '@/lib/data'

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row">
          <div className="max-w-sm">
            <a
              href="#home"
              className="font-heading text-lg font-bold tracking-tight text-foreground"
            >
              Divyal<span className="text-primary">.</span>Padalkar
            </a>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {PROFILE.role}. Building reliable, automated, and secure
              infrastructure.
            </p>
            <div className="mt-5 flex gap-2">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="rounded-full border border-border p-2 text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="rounded-full border border-border p-2 text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email"
                className="rounded-full border border-border p-2 text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <nav className="grid grid-cols-2 gap-x-12 gap-y-2 sm:grid-cols-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href={PROFILE.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105"
          >
            <Download className="h-4 w-4" />
            Resume
          </a>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Divyal Padalkar. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Built with Next.js, Three.js &amp; Framer Motion.
          </p>
        </div>
      </div>
    </footer>
  )
}
