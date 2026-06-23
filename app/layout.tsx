import type { Metadata } from 'next'
import Link from 'next/link'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import './globals.css'

export const metadata: Metadata = {
  title: 'TaskFlow',
  description: 'Task manager',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`dark ${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="font-sans bg-zinc-950 text-zinc-50 min-h-screen">
        <nav className="border-b border-zinc-800 px-6 py-3 flex gap-6 items-center">
          <span className="text-white font-semibold text-sm mr-4">TaskFlow</span>
          {/* Bug 12: <a> tags caused full page reload; Next.js <Link> does client-side navigation */}
          <Link href="/" className="text-sm text-zinc-400 hover:text-white transition-colors">Tasks</Link>
          <Link href="/stats" className="text-sm text-zinc-400 hover:text-white transition-colors">Stats</Link>
        </nav>
        {children}
      </body>
    </html>
  )
}
