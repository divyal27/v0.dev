import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono, Space_Grotesk } from 'next/font/google'
import './globals.css'
import { SmoothScroll } from '@/components/smooth-scroll'
import { BlobCursor } from '@/components/blob-cursor'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})
const spaceGrotesk = Space_Grotesk({
  variable: '--font-space',
  subsets: ['latin'],
  weight: ['500', '600', '700'],
})

export const metadata: Metadata = {
  title: 'Divyal Padalkar — DevOps | SRE | DevSecOps Engineer',
  description:
    'Portfolio of Divyal Padalkar, a final-year B.E. Computer Engineering student building reliable, automated, and secure infrastructure across DevOps, SRE, and DevSecOps.',
  generator: 'v0.app',
  keywords: [
    'Divyal Padalkar',
    'DevOps',
    'SRE',
    'DevSecOps',
    'Kubernetes',
    'AWS',
    'CI/CD',
    'Terraform',
    'Observability',
  ],
  authors: [{ name: 'Divyal Padalkar' }],
  openGraph: {
    title: 'Divyal Padalkar — DevOps | SRE | DevSecOps Engineer',
    description:
      'Building reliable, automated, and secure infrastructure. Explore projects across DevOps, SRE, and DevSecOps.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#0a84ff',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        <SmoothScroll />
        <BlobCursor />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
