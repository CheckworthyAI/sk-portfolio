import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { StringCursor } from '@/components/string-cursor'
import './globals.css'

export const metadata: Metadata = {
  title: 'Siddhartha Kosuri — Founder, AI Builder, Product Operator',
  description: 'Portfolio and resume for Siddhartha Kosuri.',
  icons: {
    icon: '/icon.svg',
    apple: '/icon.svg',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className="font-sans antialiased">
        {children}
        <StringCursor />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
