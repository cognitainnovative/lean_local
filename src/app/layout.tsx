import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { LangProvider } from '@/context/LangContext'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Constructiebeurzen.nl — Alle vakbeurzen voor de bouwsector',
    template: '%s | Constructiebeurzen.nl',
  },
  description:
    'Dé gids voor vakbeurzen in de bouw- en installatiesector. Ontdek evenementen, exposanten en categorieën.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" suppressHydrationWarning className={inter.variable}>
      <body>
        <LangProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </LangProvider>
      </body>
    </html>
  )
}
