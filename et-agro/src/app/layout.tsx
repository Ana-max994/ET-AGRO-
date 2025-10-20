import type { Metadata } from 'next'
import './globals.css'
import Providers from './providers'
import Nav from '@/components/Nav'

export const metadata: Metadata = {
  title: 'ET-AGRO',
  description: 'Ethiopian Agricultural AI Platform',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="am">
      <body className="font-ethiopic text-primary-fg bg-gradient-to-b from-emerald-900 via-emerald-950 to-black">
        <Providers>
          <header className="border-b border-emerald-800/50">
            <Nav />
          </header>
          <main className="container py-8">{children}</main>
          <footer className="border-t border-emerald-800/50">
            <div className="container py-6 text-xs opacity-70">© {new Date().getFullYear()} ET-AGRO</div>
          </footer>
        </Providers>
      </body>
    </html>
  )
}
